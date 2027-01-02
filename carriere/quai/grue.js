var kh=0,Ul=1,Vh=2;var er=1,Hh=2,Zr=3,Fi=0,Xt=1,jt=2,xi=0,$r=1,vi=2,Fl=3,Ol=4,Wh=5;var tr=100,qh=101,Xh=102,Yh=103,Zh=104,$h=200,Jh=201,Kh=202,Qh=203,Bl=204,zl=205,jh=206,ef=207,tf=208,nf=209,rf=210,sf=211,of=212,af=213,cf=214,sa=0,oa=1,aa=2,Cr=3,ca=4,la=5,ua=6,ha=7,za=0,lf=1,uf=2,ei=0,Gl=1,kl=2,Vl=3,Hl=4,Wl=5,Js=6,ql=7,bl="attached",hf="detached",Xl=300,_i=301,Oi=302,Ks=303,Qs=304,Sn=1e3,Pn=1001,an=1002,Ut=1003,Ga=1004;var Yl=1005;var Bt=1006,ff=1007;var yi=1008;var en=1009,Zl=1010,$l=1011,Jr=1012,ka=1013,Wn=1014,ln=1015,Tn=1016,Va=1017,Ha=1018,nr=1020,Jl=35902,Kl=35899,Ql=1021,jl=1022,_n=1023,Jn=1026,ti=1027,Kr=1028,Wa=1029,Bi=1030,qa=1031;var Xa=1033,js=33776,eo=33777,to=33778,no=33779,Ya=35840,Za=35841,$a=35842,Ja=35843,Ka=36196,Qa=37492,ja=37496,ec=37488,tc=37489,io=37490,nc=37491,ic=37808,rc=37809,sc=37810,oc=37811,ac=37812,cc=37813,lc=37814,uc=37815,hc=37816,fc=37817,dc=37818,pc=37819,mc=37820,gc=37821,xc=36492,vc=36494,_c=36495,yc=36283,Mc=36284,ro=36285,Sc=36286;var ws=2300,fa=2301,na=2302,wl=2303,Al=2400,Tl=2401,El=2402;var df=3200;var so=0,pf=1,Vt="",Lt="srgb",As="srgb-linear",Ts="linear",Mt="srgb";var ia=7680;var mf=519,gf=512,xf=513,vf=514,eu=515,_f=516,yf=517,tu=518,nu=519,Mf=35044;var iu="300 es",In=2e3,Pr=2001;function ep(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var tp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(tp.Float16Array=Float16Array);function np(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=Ir("canvas");return i.style.display="block",i}var ju={},Lr=null;function ru(...i){let e="THREE."+i.shift();Lr?Lr("log",e,...i):console.log(e,...i)}function bf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=bf(i);let e="THREE."+i.shift();if(Lr)Lr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=bf(i);let e="THREE."+i.shift();if(Lr)Lr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function $n(...i){let e=i.join(" ");e in ju||(ju[e]=!0,et(...i))}function wf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Af={[sa]:sa,[aa]:ua,[ca]:ca,[Cr]:la,[oa]:oa,[ua]:aa,[ha]:ha,[la]:Cr},Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zc=Math.PI/180,da=180/Math.PI;function ir(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function ip(i,e){return(i%e+e)%e}function $c(i,e,t){return(1-t)*i+t*e}function bc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function su(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=su(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function sp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=su(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],d=n[r+3],h=s[o+0],f=s[o+1],m=s[o+2],A=s[o+3];if(d!==A||c!==h||l!==f||u!==m){let x=c*h+l*f+u*m+d*A;x<0&&(h=-h,f=-f,m=-m,A=-A,x=-x);let p=1-a;if(x<.9995){let _=Math.acos(x),w=Math.sin(_);p=Math.sin(p*_)/w,a=Math.sin(a*_)/w,c=c*p+h*a,l=l*p+f*a,u=u*p+m*a,d=d*p+A*a}else{c=c*p+h*a,l=l*p+f*a,u=u*p+m*a,d=d*p+A*a;let _=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=_,l*=_,u*=_,d*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=s[o],h=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+u*d+c*f-l*h,e[t+1]=c*m+u*h+l*d-a*f,e[t+2]=l*m+u*f+a*h-c*d,e[t+3]=u*m-a*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),d=a(s/2),h=c(n/2),f=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=h*u*d+l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d+h*f*m;break;case"YZX":this._x=h*u*d+l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d-h*f*m;break;case"XZY":this._x=h*u*d-l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d+h*f*m;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+c*l+o*d-a*u,this.y=n+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jc.copy(this).projectOnVector(e),this.sub(Jc)}reflect(e){return this.sub(Jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jc=new W,eh=new bt,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],A=r[0],x=r[3],p=r[6],_=r[1],w=r[4],v=r[7],I=r[2],E=r[5],g=r[8];return s[0]=o*A+a*_+c*I,s[3]=o*x+a*w+c*E,s[6]=o*p+a*v+c*g,s[1]=l*A+u*_+d*I,s[4]=l*x+u*w+d*E,s[7]=l*p+u*v+d*g,s[2]=h*A+f*_+m*I,s[5]=h*x+f*w+m*E,s[8]=h*p+f*v+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*s,f=l*s-o*c,m=t*d+n*h+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/m;return e[0]=d*A,e[1]=(r*l-u*n)*A,e[2]=(a*n-r*o)*A,e[3]=h*A,e[4]=(u*t-r*c)*A,e[5]=(r*s-a*t)*A,e[6]=f*A,e[7]=(n*c-l*t)*A,e[8]=(o*t-n*s)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kc.makeScale(e,t)),this}rotate(e){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kc.makeRotation(-e)),this}translate(e,t){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kc=new at,th=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nh=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function op(){let i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Mt&&(r.r=fi(r.r),r.g=fi(r.g),r.b=fi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(r.r=Rr(r.r),r.g=Rr(r.g),r.b=Rr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Vt?Ts:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:e,whitePoint:n,transfer:Ts,toXYZ:th,fromXYZ:nh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:th,fromXYZ:nh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}var mt=op();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dr,pa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dr===void 0&&(dr=Ir("canvas")),dr.width=e.width,dr.height=e.height;let r=dr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=fi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ap=0,Dr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Qc(r[o].image)):s.push(Qc(r[o]))}else s=Qc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var cp=0,jc=new W,cn=class i extends Kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Pn,r=Pn,s=Bt,o=yi,a=_n,c=en,l=i.DEFAULT_ANISOTROPY,u=Vt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=ir(),this.name="",this.source=new Dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sn:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case an:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sn:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case an:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Xl;cn.DEFAULT_ANISOTROPY=1;var vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],m=c[9],A=c[2],x=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-A)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+A)<.1&&Math.abs(m+x)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,v=(f+1)/2,I=(p+1)/2,E=(u+h)/4,g=(d+A)/4,T=(m+x)/4;return w>v&&w>I?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=E/n,s=g/n):v>I?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=E/r,s=T/r):I<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),n=g/s,r=T/s),this.set(n,r,s,t),this}let _=Math.sqrt((x-m)*(x-m)+(d-A)*(d-A)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(d-A)/_,this.z=(h-u)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ma=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new cn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Dr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends ma{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ki=class extends cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nr=class extends cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var st=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,a,c,l,u,d,h,f,m,A,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,d,h,f,m,A,x)}set(e,t,n,r,s,o,a,c,l,u,d,h,f,m,A,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=A,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),s=1/pr.setFromMatrixColumn(e,1).length(),o=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,m=a*u,A=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+m*l,t[5]=h-A*l,t[9]=-a*c,t[2]=A-h*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,m=l*u,A=l*d;t[0]=h+A*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=A+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,m=l*u,A=l*d;t[0]=h-A*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=A-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,f=o*d,m=a*u,A=a*d;t[0]=c*u,t[4]=m*l-f,t[8]=h*l+A,t[1]=c*d,t[5]=A*l+h,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,f=o*l,m=a*c,A=a*l;t[0]=c*u,t[4]=A-h*d,t[8]=m*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+m,t[10]=h-A*d}else if(e.order==="XZY"){let h=o*c,f=o*l,m=a*c,A=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+A,t[5]=o*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*u,t[10]=A*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lp,e,up)}lookAt(e,t,n){let r=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ti.crossVectors(n,yn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ti.crossVectors(n,yn)),Ti.normalize(),Ao.crossVectors(yn,Ti),r[0]=Ti.x,r[4]=Ao.x,r[8]=yn.x,r[1]=Ti.y,r[5]=Ao.y,r[9]=yn.y,r[2]=Ti.z,r[6]=Ao.z,r[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],A=n[6],x=n[10],p=n[14],_=n[3],w=n[7],v=n[11],I=n[15],E=r[0],g=r[4],T=r[8],R=r[12],C=r[1],F=r[5],Z=r[9],q=r[13],$=r[2],L=r[6],Y=r[10],H=r[14],U=r[3],G=r[7],X=r[11],oe=r[15];return s[0]=o*E+a*C+c*$+l*U,s[4]=o*g+a*F+c*L+l*G,s[8]=o*T+a*Z+c*Y+l*X,s[12]=o*R+a*q+c*H+l*oe,s[1]=u*E+d*C+h*$+f*U,s[5]=u*g+d*F+h*L+f*G,s[9]=u*T+d*Z+h*Y+f*X,s[13]=u*R+d*q+h*H+f*oe,s[2]=m*E+A*C+x*$+p*U,s[6]=m*g+A*F+x*L+p*G,s[10]=m*T+A*Z+x*Y+p*X,s[14]=m*R+A*q+x*H+p*oe,s[3]=_*E+w*C+v*$+I*U,s[7]=_*g+w*F+v*L+I*G,s[11]=_*T+w*Z+v*Y+I*X,s[15]=_*R+w*q+v*H+I*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],A=e[7],x=e[11],p=e[15],_=c*f-l*h,w=a*f-l*d,v=a*h-c*d,I=o*f-l*u,E=o*h-c*u,g=o*d-a*u;return t*(A*_-x*w+p*v)-n*(m*_-x*I+p*E)+r*(m*w-A*I+p*g)-s*(m*v-A*E+x*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(s*u-a*c)+r*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],A=e[13],x=e[14],p=e[15],_=t*a-n*o,w=t*c-r*o,v=t*l-s*o,I=n*c-r*a,E=n*l-s*a,g=r*l-s*c,T=u*A-d*m,R=u*x-h*m,C=u*p-f*m,F=d*x-h*A,Z=d*p-f*A,q=h*p-f*x,$=_*q-w*Z+v*F+I*C-E*R+g*T;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/$;return e[0]=(a*q-c*Z+l*F)*L,e[1]=(r*Z-n*q-s*F)*L,e[2]=(A*g-x*E+p*I)*L,e[3]=(h*E-d*g-f*I)*L,e[4]=(c*C-o*q-l*R)*L,e[5]=(t*q-r*C+s*R)*L,e[6]=(x*v-m*g-p*w)*L,e[7]=(u*g-h*v+f*w)*L,e[8]=(o*Z-a*C+l*T)*L,e[9]=(n*C-t*Z-s*T)*L,e[10]=(m*E-A*v+p*_)*L,e[11]=(d*v-u*E-f*_)*L,e[12]=(a*R-o*F-c*T)*L,e[13]=(t*F-n*R+r*T)*L,e[14]=(A*w-m*I-x*_)*L,e[15]=(u*I-d*w+h*_)*L,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,h=s*l,f=s*u,m=s*d,A=o*u,x=o*d,p=a*d,_=c*l,w=c*u,v=c*d,I=n.x,E=n.y,g=n.z;return r[0]=(1-(A+p))*I,r[1]=(f+v)*I,r[2]=(m-w)*I,r[3]=0,r[4]=(f-v)*E,r[5]=(1-(h+p))*E,r[6]=(x+_)*E,r[7]=0,r[8]=(m+w)*g,r[9]=(x-_)*g,r[10]=(1-(h+A))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=pr.set(r[0],r[1],r[2]).length(),a=pr.set(r[4],r[5],r[6]).length(),c=pr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),On.copy(this);let l=1/o,u=1/a,d=1/c;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=u,On.elements[5]*=u,On.elements[6]*=u,On.elements[8]*=d,On.elements[9]*=d,On.elements[10]*=d,t.setFromRotationMatrix(On),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,r,s,o,a=In,c=!1){let l=this.elements,u=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),m,A;if(c)m=s/(o-s),A=o*s/(o-s);else if(a===In)m=-(o+s)/(o-s),A=-2*o*s/(o-s);else if(a===Pr)m=-o/(o-s),A=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=A,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=In,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),f=-(n+r)/(n-r),m,A;if(c)m=1/(o-s),A=o/(o-s);else if(a===In)m=-2/(o-s),A=-(o+s)/(o-s);else if(a===Pr)m=-1/(o-s),A=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=A,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new W,On=new st,lp=new W(0,0,0),up=new W(1,1,1),Ti=new W,Ao=new W,yn=new W,ih=new st,rh=new bt,Ln=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ih,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rh.setFromEuler(this),this.setFromQuaternion(rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hp=0,sh=new W,mr=new bt,oi=new st,To=new W,ds=new W,fp=new W,dp=new bt,oh=new W(1,0,0),ah=new W(0,1,0),ch=new W(0,0,1),lh={type:"added"},pp={type:"removed"},gr={type:"childadded",child:null},el={type:"childremoved",child:null},tl=!0,nl=!0,pn=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new Ln,n=new bt,r=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new st},normalMatrix:{value:new at}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=tl,this.matrixWorldAutoUpdate=nl,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(oh,e)}rotateY(e){return this.rotateOnAxis(ah,e)}rotateZ(e){return this.rotateOnAxis(ch,e)}translateOnAxis(e,t){return sh.copy(e).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oh,e)}translateY(e){return this.translateOnAxis(ah,e)}translateZ(e){return this.translateOnAxis(ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?To.copy(e):To.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(ds,To,this.up):oi.lookAt(To,ds,this.up),this.quaternion.setFromRotationMatrix(oi),r&&(oi.extractRotation(r.matrixWorld),mr.setFromRotationMatrix(oi),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lh),gr.child=e,this.dispatchEvent(gr),gr.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pp),el.child=e,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lh),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,fp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,dp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nl=e}};pn.DEFAULT_UP=new W(0,1,0);var yt=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},mp={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let A of e.hand.values()){let x=t.getJointPose(A,n),p=this._getHandJoint(l,A);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&h>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mp)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},qi={h:0,s:0,l:0};function il(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mt.workingColorSpace){if(e=ip(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=il(o,s,e+1/3),this.g=il(o,s,e),this.b=il(o,s,e-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(e,t=Lt){function n(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=Tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return mt.workingToColorSpace(on.copy(this),e),Math.round(ht(on.r*255,0,255))*65536+Math.round(ht(on.g*255,0,255))*256+Math.round(ht(on.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(on.copy(this),t);let n=on.r,r=on.g,s=on.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Lt){mt.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,r=on.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(qi),Bn.s===0&&(Bn.h=qi.h),qi.s===0&&(qi.h=Bn.h);let n=$c(Bn.h,qi.h,t),r=$c(Bn.s,qi.s,t),s=$c(Bn.l,qi.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Je;Je.NAMES=Tf;var Rs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var di=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new W,ai=new W,rl=new W,ci=new W,xr=new W,vr=new W,uh=new W,sl=new W,ol=new W,al=new W,cl=new vt,ll=new vt,ul=new vt,Cs=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),zn.subVectors(e,t),r.cross(zn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){zn.subVectors(r,t),ai.subVectors(n,t),rl.subVectors(e,t);let o=zn.dot(zn),a=zn.dot(ai),c=zn.dot(rl),l=ai.dot(ai),u=ai.dot(rl),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(l*c-a*u)*h,m=(o*u-a*c)*h;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ci.x),c.addScaledVector(o,ci.y),c.addScaledVector(a,ci.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return cl.setScalar(0),ll.setScalar(0),ul.setScalar(0),cl.fromBufferAttribute(e,t),ll.fromBufferAttribute(e,n),ul.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(cl,s.x),o.addScaledVector(ll,s.y),o.addScaledVector(ul,s.z),o}static isFrontFacing(e,t,n,r){return zn.subVectors(n,t),ai.subVectors(e,t),zn.cross(ai).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),zn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;xr.subVectors(r,n),vr.subVectors(s,n),sl.subVectors(e,n);let c=xr.dot(sl),l=vr.dot(sl);if(c<=0&&l<=0)return t.copy(n);ol.subVectors(e,r);let u=xr.dot(ol),d=vr.dot(ol);if(u>=0&&d<=u)return t.copy(r);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(xr,o);al.subVectors(e,s);let f=xr.dot(al),m=vr.dot(al);if(m>=0&&f<=m)return t.copy(s);let A=f*l-c*m;if(A<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(vr,a);let x=u*m-f*d;if(x<=0&&d-u>=0&&f-m>=0)return uh.subVectors(s,r),a=(d-u)/(d-u+(f-m)),t.copy(r).addScaledVector(uh,a);let p=1/(x+A+h);return o=A*p,a=h*p,t.copy(n).addScaledVector(xr,o).addScaledVector(vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(s,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ps),Ro.subVectors(this.max,ps),_r.subVectors(e.a,ps),yr.subVectors(e.b,ps),Mr.subVectors(e.c,ps),!hl(gp,_r,yr,Mr,Ro)))return!1;Ei.subVectors(yr,_r),Ri.subVectors(Mr,yr),Xi.subVectors(_r,Mr);let t=[0,-Ei.z,Ei.y,0,-Ri.z,Ri.y,0,-Xi.z,Xi.y,Ei.z,0,-Ei.x,Ri.z,0,-Ri.x,Xi.z,0,-Xi.x,-Ei.y,Ei.x,0,-Ri.y,Ri.x,0,-Xi.y,Xi.x,0];return hl(t,_r,yr,Mr,Ro)?(Co.crossVectors(Ei,Ri),t=[Co.x,Co.y,Co.z],hl(t,_r,yr,Mr,Ro)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new W,new W,new W,new W,new W,new W,new W,new W],Gn=new W,Eo=new Vn,_r=new W,yr=new W,Mr=new W,Ei=new W,Ri=new W,Xi=new W,ps=new W,Ro=new W,Co=new W,Yi=new W,gp=[1,0,0,0,1,0,0,0,1];function hl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Yi.fromArray(i,s);let a=r.x*Math.abs(Yi.x)+r.y*Math.abs(Yi.y)+r.z*Math.abs(Yi.z),c=e.dot(Yi),l=t.dot(Yi),u=n.dot(Yi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var qt=new W,Po=new Pe,xp=0,nt=class extends Kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mf,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=e!==void 0?su(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Po.fromBufferAttribute(this,t),Po.applyMatrix3(e),this.setXY(t,Po.x,Po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sp(e,this.array)}};var Fr=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Or=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},vp=new Vn,ms=new W,fl=new W,Hn=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ms.subVectors(e,this.center);let t=ms.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ms,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ms.copy(e.center).add(fl)),this.expandByPoint(ms.copy(e.center).sub(fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_p=0,Cn=new st,dl=new pn,Sr=new W,Mn=new Vn,gs=new Vn,Yn=new W,Io=new W,Lo=new W,dt=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ep(e)?Or:Fr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new at().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return dl.lookAt(e),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Io.addVectors(this.boundingBox.min,Mn.min),Lo.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Io),this.boundingBox.expandByPoint(Lo)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Io.addVectors(Mn.min,gs.min),Lo.addVectors(Mn.max,gs.max),Mn.expandByPoint(Io),Mn.expandByPoint(Lo)):(Mn.expandByPoint(gs.min),Mn.expandByPoint(gs.max))}Mn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Yn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Yn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Yn.fromBufferAttribute(a,l),c&&(Sr.fromBufferAttribute(e,l),Yn.add(Sr)),r=Math.max(r,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new W,c[R]=new W;let u=new W,d=new W,h=new W,f=new Pe,m=new Pe,A=new Pe,x=new W,p=new W;function _(R,C,F){l[R]=l[C]=l[F]=1,u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,C),h.fromBufferAttribute(n,F),f.fromBufferAttribute(s,R),m.fromBufferAttribute(s,C),A.fromBufferAttribute(s,F),d.sub(u),h.sub(u),m.sub(f),A.sub(f);let Z=1/(m.x*A.y-A.x*m.y);isFinite(Z)&&(x.copy(d).multiplyScalar(A.y).addScaledVector(h,-m.y).multiplyScalar(Z),p.copy(h).multiplyScalar(m.x).addScaledVector(d,-A.x).multiplyScalar(Z),a[R].add(x),a[C].add(x),a[F].add(x),c[R].add(p),c[C].add(p),c[F].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let R=0,C=w.length;R<C;++R){let F=w[R],Z=F.start,q=F.count;for(let $=Z,L=Math.min(e.count,Z+q);$<L;$+=3)_(e.getX($+0),e.getX($+1),e.getX($+2))}let v=new W,I=new W,E=new W,g=new W;function T(R){E.fromBufferAttribute(r,R),g.copy(E);let C=a[R];v.copy(C),v.sub(E.multiplyScalar(E.dot(C))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),I.crossVectors(g,C);let Z=I.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,Z)}for(let R=0,C=n.count;R<C;++R)l[R]&&T(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let r=new W,s=new W,o=new W,a=new W,c=new W,l=new W,u=new W,d=new W;if(e)for(let h=0,f=e.count;h<f;h+=3){let m=e.getX(h+0),A=e.getX(h+1),x=e.getX(h+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,A),o.fromBufferAttribute(t,x),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,A),l.fromBufferAttribute(n,x),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yn.fromBufferAttribute(e,t),Yn.normalize(),e.setXYZ(t,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),f=0,m=0;for(let A=0,x=c.length;A<x;A++){a.isInterleavedBufferAttribute?f=c[A]*a.data.stride+a.offset:f=c[A]*u;for(let p=0;p<u;p++)h[m++]=l[f++]}return new nt(h,u,d)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pl=new W,yp=new W,Mp=new at,kn=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=pl.subVectors(n,t).cross(yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(pl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Mp.getNormalMatrix(e),r=this.coplanarPoint(pl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sp=0,Qn=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=$r,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=zl,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ui=new W,ml=new W,Do=new W,No=new W,Br=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ml.copy(e).add(t).multiplyScalar(.5),Do.copy(t).sub(e).normalize(),No.copy(this.origin).sub(ml);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Do),a=No.dot(this.direction),c=-No.dot(Do),l=No.lengthSq(),u=Math.abs(1-o*o),d,h,f,m;if(u>0)if(d=o*c-a,h=o*a-c,m=s*u,d>=0)if(h>=-m)if(h<=m){let A=1/u;d*=A,h*=A,f=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-m?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l):h<=m?(d=0,h=Math.min(Math.max(-s,-c),s),f=h*(h+2*c)+l):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ml).addScaledVector(Do,h),f}intersectSphere(e,t){if(e.radius<0)return null;ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),r=ui.dot(ui)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,m=t.x-o.x,A=t.y-o.y,x=t.z-o.z,p=n.x-o.x,_=n.y-o.y,w=n.z-o.z,v=Math.abs(c),I=Math.abs(l),E=Math.abs(u),g,T,R,C,F,Z,q,$,L,Y,H,U;if(v>=I&&v>=E?(R=c,Z=d,L=m,U=p,c>=0?(g=l,T=u,C=h,F=f,q=A,$=x,Y=_,H=w):(g=u,T=l,C=f,F=h,q=x,$=A,Y=w,H=_)):I>=E?(R=l,Z=h,L=A,U=_,l>=0?(g=u,T=c,C=f,F=d,q=x,$=m,Y=w,H=p):(g=c,T=u,C=d,F=f,q=m,$=x,Y=p,H=w)):(R=u,Z=f,L=x,U=w,u>=0?(g=c,T=l,C=d,F=h,q=m,$=A,Y=p,H=_):(g=l,T=c,C=h,F=d,q=A,$=m,Y=_,H=p)),R===0)return null;let G=g/R,X=T/R,oe=1/R,le=C-G*Z,ue=F-X*Z,B=q-G*L,fe=$-X*L,we=Y-G*U,Oe=H-X*U,Le=we*fe-Oe*B,z=le*Oe-ue*we,de=B*ue-fe*le;if(r){if(Le<0||z<0||de<0)return null}else if((Le<0||z<0||de<0)&&(Le>0||z>0||de>0))return null;let ne=Le+z+de;if(ne===0)return null;let K=oe*(Le*Z+z*L+de*U);return(ne>0?K<0:K>0)?null:this.at(K/ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hh=new st,Zi=new Br,Uo=new Hn,fh=new W,Fo=new W,Oo=new W,Bo=new W,dh=new W,ph=new W,mh=new W,zo=new Pe,Go=new Pe,ko=new Pe,gl=new vt,Vo=new vt,gh=new W,Ho=new W,Ye=class extends pn{constructor(e=new dt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(o&&c){Vo.setScalar(0);for(let l=0,u=o.length;l<u;l++){let d=c[l];d!==0&&(gl.fromBufferAttribute(o[l],t),a?Vo.addScaledVector(gl,d):Vo.addScaledVector(gl.sub(n),d))}n.add(Vo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),Zi.copy(e.ray).recast(e.near),!(Uo.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Uo,fh)===null||Zi.origin.distanceToSquared(fh)>(e.far-e.near)**2))&&(hh.copy(s).invert(),Zi.copy(e.ray).applyMatrix4(hh),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,A=h.length;m<A;m++){let x=h[m],p=o[x.materialIndex],_=Math.max(x.start,f.start),w=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let v=_,I=w;v<I;v+=3){let E=a.getX(v),g=a.getX(v+1),T=a.getX(v+2);r=Wo(this,p,e,n,l,u,d,E,g,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),A=Math.min(a.count,f.start+f.count);for(let x=m,p=A;x<p;x+=3){let _=a.getX(x),w=a.getX(x+1),v=a.getX(x+2);r=Wo(this,o,e,n,l,u,d,_,w,v),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,A=h.length;m<A;m++){let x=h[m],p=o[x.materialIndex],_=Math.max(x.start,f.start),w=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let v=_,I=w;v<I;v+=3){let E=v,g=v+1,T=v+2;r=Wo(this,p,e,n,l,u,d,E,g,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),A=Math.min(c.count,f.start+f.count);for(let x=m,p=A;x<p;x+=3){let _=x,w=x+1,v=x+2;r=Wo(this,o,e,n,l,u,d,_,w,v),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function bp(i,e,t,n,r,s,o,a){let c;if(e.side===Xt?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Fi,a),c===null)return null;Ho.copy(a),Ho.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ho);return l<t.near||l>t.far?null:{distance:l,point:Ho.clone(),object:i}}function Wo(i,e,t,n,r,s,o,a,c,l){i.getVertexAttribute("position",a,Fo),i.getVertexAttribute("position",c,Oo),i.getVertexAttribute("position",l,Bo);let u=bp(i,e,t,n,Fo,Oo,Bo,gh);if(u){let d=new W;Cs.getBarycoord(gh,Fo,Oo,Bo,d),r&&(i.getVertexAttribute("uv",a,zo),i.getVertexAttribute("uv",c,Go),i.getVertexAttribute("uv",l,ko),u.uv=new Pe().addScaledVector(zo,d.x).addScaledVector(Go,d.y).addScaledVector(ko,d.z)),s&&(i.getVertexAttribute("uv1",a,zo),i.getVertexAttribute("uv1",c,Go),i.getVertexAttribute("uv1",l,ko),u.uv1=new Pe().addScaledVector(zo,d.x).addScaledVector(Go,d.y).addScaledVector(ko,d.z)),o&&(i.getVertexAttribute("normal",a,dh),i.getVertexAttribute("normal",c,ph),i.getVertexAttribute("normal",l,mh),u.normal=new W().addScaledVector(dh,d.x).addScaledVector(ph,d.y).addScaledVector(mh,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new W,materialIndex:0};Cs.getNormal(Fo,Oo,Bo,h.normal),u.face=h,u.barycoord=d}return u}var xs=new vt,xh=new vt,vh=new vt,_h=new vt,vs=new vt,qo=new W,xl=new Hn,yh=new st,vl=new Br,Ps=class extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bl,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qo),this.boundingBox.expandByPoint(qo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qo),this.boundingSphere.expandByPoint(qo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xl.copy(this.boundingSphere),xl.applyMatrix4(r),e.ray.intersectsSphere(xl)!==!1&&(yh.copy(r).invert(),vl.copy(e.ray).applyMatrix4(yh),!(this.boundingBox!==null&&vl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vl)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(vs.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,vs),n.x=vs.x,n.y=vs.y,n.z=vs.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hf?this.bindMatrixInverse.copy(this.bindMatrix).invert():et("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;xh.fromBufferAttribute(r.attributes.skinIndex,e),vh.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(xs.copy(t),t.set(0,0,0,0)):(xs.set(t.x,t.y,t.z,1),t.set(0,0,0)),xs.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=vh.getComponent(s);if(o!==0){let a=xh.getComponent(s);_h.copy(xs).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(_h,o)}}return t.isVector4&&(t.w=xs.w),t.applyMatrix4(this.bindMatrixInverse)}},zr=class extends pn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Gr=class extends cn{constructor(e=null,t=1,n=1,r,s,o,a,c,l=Ut,u=Ut,d,h){super(null,o,a,c,l,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mh=new st,wp=new st,Is=class i{constructor(e=[],t=[]){this.uuid=ir(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){et("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new st;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:wp;Mh.multiplyMatrices(a,t[s]),Mh.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Gr(t,e,e,_n,ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(et("Skeleton: No bone found with UUID:",s),o=new zr),this.bones.push(o),this.boneInverses.push(new st().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},pi=class extends nt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new st,Sh=new st,Xo=[],bh=new Vn,Ap=new st,_s=new Ye,ys=new Hn,mn=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ap)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),bh.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(bh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),ys.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(n),e.ray.intersectsSphere(ys)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,br),Sh.multiplyMatrices(n,br),_s.matrixWorld=Sh,_s.raycast(e,Xo);for(let o=0,a=Xo.length;o<a;o++){let c=Xo[o];c.instanceId=s,c.object=this,t.push(c)}Xo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gr(new Float32Array(r*this.count),r,this.count,Kr,ln));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;return s[c]=a,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$i=new Hn,Tp=new Pe(.5,.5),Yo=new W,Pi=class{constructor(e=new kn,t=new kn,n=new kn,r=new kn,s=new kn,o=new kn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],d=s[5],h=s[6],f=s[7],m=s[8],A=s[9],x=s[10],p=s[11],_=s[12],w=s[13],v=s[14],I=s[15];if(r[0].setComponents(l-o,f-u,p-m,I-_).normalize(),r[1].setComponents(l+o,f+u,p+m,I+_).normalize(),r[2].setComponents(l+a,f+d,p+A,I+w).normalize(),r[3].setComponents(l-a,f-d,p-A,I-w).normalize(),n)r[4].setComponents(c,h,x,v).normalize(),r[5].setComponents(l-c,f-h,p-x,I-v).normalize();else if(r[4].setComponents(l-c,f-h,p-x,I-v).normalize(),t===In)r[5].setComponents(l+c,f+h,p+x,I+v).normalize();else if(t===Pr)r[5].setComponents(c,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=Tp.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Yo.x=r.normal.x>0?e.max.x:e.min.x,Yo.y=r.normal.y>0?e.max.y:e.min.y,Yo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wh=new st,ga=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];wh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Pi),n[r].setFromProjectionMatrix(wh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Pi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var kr=class extends Qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ah=new st,Rl=new Br,Zo=new Hn,$o=new W,Ls=class extends pn{constructor(e=new dt,t=new kr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),Zo.radius+=s,e.ray.intersectsSphere(Zo)===!1)return;Ah.copy(r).invert(),Rl.copy(e.ray).applyMatrix4(Ah);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=h,A=f;m<A;m++){let x=l.getX(m);$o.fromBufferAttribute(d,x),Th($o,x,c,r,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=h,A=f;m<A;m++)$o.fromBufferAttribute(d,m),Th($o,m,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Th(i,e,t,n,r,s,o){let a=Rl.distanceSqToPoint(i);if(a<t){let c=new W;Rl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ds=class extends cn{constructor(e=[],t=_i,n,r,s,o,a,c,l,u){super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bn=class extends cn{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends cn{constructor(e,t,n=Wn,r,s,o,a=Ut,c=Ut,l,u=Jn,d=1){if(u!==Jn&&u!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ns=class extends mi{constructor(e,t=Wn,n=_i,r,s,o=Ut,a=Ut,c,l=Jn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Us=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zt=class i extends dt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(d,2));function m(A,x,p,_,w,v,I,E,g,T,R){let C=v/g,F=I/T,Z=v/2,q=I/2,$=E/2,L=g+1,Y=T+1,H=0,U=0,G=new W;for(let X=0;X<Y;X++){let oe=X*F-q;for(let le=0;le<L;le++){let ue=le*C-Z;G[A]=ue*_,G[x]=oe*w,G[p]=$,l.push(G.x,G.y,G.z),G[A]=0,G[x]=0,G[p]=E>0?1:-1,u.push(G.x,G.y,G.z),d.push(le/g),d.push(1-X/T),H+=1}}for(let X=0;X<T;X++)for(let oe=0;oe<g;oe++){let le=h+oe+L*X,ue=h+oe+L*(X+1),B=h+(oe+1)+L*(X+1),fe=h+(oe+1)+L*X;c.push(le,ue,fe),c.push(ue,B,fe),U+=6}a.addGroup(f,U,R),f+=U,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var it=class i extends dt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],f=[],m=0,A=[],x=n/2,p=0;_(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new xt(d,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(f,2));function _(){let v=new W,I=new W,E=0,g=(t-e)/n;for(let T=0;T<=s;T++){let R=[],C=T/s,F=C*(t-e)+e;for(let Z=0;Z<=r;Z++){let q=Z/r,$=q*c+a,L=Math.sin($),Y=Math.cos($);I.x=F*L,I.y=-C*n+x,I.z=F*Y,d.push(I.x,I.y,I.z),v.set(L,g,Y).normalize(),h.push(v.x,v.y,v.z),f.push(q,1-C),R.push(m++)}A.push(R)}for(let T=0;T<r;T++)for(let R=0;R<s;R++){let C=A[R][T],F=A[R+1][T],Z=A[R+1][T+1],q=A[R][T+1];(e>0||R!==0)&&(u.push(C,F,q),E+=3),(t>0||R!==s-1)&&(u.push(F,Z,q),E+=3)}l.addGroup(p,E,0),p+=E}function w(v){let I=m,E=new Pe,g=new W,T=0,R=v===!0?e:t,C=v===!0?1:-1;for(let Z=1;Z<=r;Z++)d.push(0,x*C,0),h.push(0,C,0),f.push(.5,.5),m++;let F=m;for(let Z=0;Z<=r;Z++){let $=Z/r*c+a,L=Math.cos($),Y=Math.sin($);g.x=R*Y,g.y=x*C,g.z=R*L,d.push(g.x,g.y,g.z),h.push(0,C,0),E.x=L*.5+.5,E.y=Y*.5*C+.5,f.push(E.x,E.y),m++}for(let Z=0;Z<r;Z++){let q=I+Z,$=F+Z;v===!0?u.push($,$+1,q):u.push($+1,$,q),T+=3}l.addGroup(p,T,v===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xa=class i extends dt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(s.slice(),3)),this.setAttribute("uv",new xt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let w=new W,v=new W,I=new W;for(let E=0;E<t.length;E+=3)f(t[E+0],w),f(t[E+1],v),f(t[E+2],I),c(w,v,I,_)}function c(_,w,v,I){let E=I+1,g=[];for(let T=0;T<=E;T++){g[T]=[];let R=_.clone().lerp(v,T/E),C=w.clone().lerp(v,T/E),F=E-T;for(let Z=0;Z<=F;Z++)Z===0&&T===E?g[T][Z]=R:g[T][Z]=R.clone().lerp(C,Z/F)}for(let T=0;T<E;T++)for(let R=0;R<2*(E-T)-1;R++){let C=Math.floor(R/2);R%2===0?(h(g[T][C+1]),h(g[T+1][C]),h(g[T][C])):(h(g[T][C+1]),h(g[T+1][C+1]),h(g[T+1][C]))}}function l(_){let w=new W;for(let v=0;v<s.length;v+=3)w.x=s[v+0],w.y=s[v+1],w.z=s[v+2],w.normalize().multiplyScalar(_),s[v+0]=w.x,s[v+1]=w.y,s[v+2]=w.z}function u(){let _=new W;for(let w=0;w<s.length;w+=3){_.x=s[w+0],_.y=s[w+1],_.z=s[w+2];let v=x(_)/2/Math.PI+.5,I=p(_)/Math.PI+.5;o.push(v,1-I)}m(),d()}function d(){for(let _=0;_<o.length;_+=6){let w=o[_+0],v=o[_+2],I=o[_+4],E=Math.max(w,v,I),g=Math.min(w,v,I);E>.9&&g<.1&&(w<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),I<.2&&(o[_+4]+=1))}}function h(_){s.push(_.x,_.y,_.z)}function f(_,w){let v=_*3;w.x=e[v+0],w.y=e[v+1],w.z=e[v+2]}function m(){let _=new W,w=new W,v=new W,I=new W,E=new Pe,g=new Pe,T=new Pe;for(let R=0,C=0;R<s.length;R+=9,C+=6){_.set(s[R+0],s[R+1],s[R+2]),w.set(s[R+3],s[R+4],s[R+5]),v.set(s[R+6],s[R+7],s[R+8]),E.set(o[C+0],o[C+1]),g.set(o[C+2],o[C+3]),T.set(o[C+4],o[C+5]),I.copy(_).add(w).add(v).divideScalar(3);let F=x(I);A(E,C+0,_,F),A(g,C+2,w,F),A(T,C+4,v,F)}}function A(_,w,v,I){I<0&&_.x===1&&(o[w]=_.x-1),v.x===0&&v.z===0&&(o[w]=I/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Pe:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],s=[],o=[],a=new W,c=new st;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new W)}s[0]=new W,o[0]=new W;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ht(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(ht(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],f*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Vr=class extends wn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Pe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},va=class extends Vr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ou(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,d){let h=(o-s)/l-(a-s)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+d)+(c-a)/d;h*=u,f*=u,r(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Eh=new W,Rh=new W,_l=new ou,yl=new ou,Ml=new ou,jn=class extends wn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Rh.subVectors(r[0],r[1]).add(r[0]),l=Rh);let d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Eh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Eh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),f),A=Math.pow(d.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(u),f);A<1e-4&&(A=1),m<1e-4&&(m=A),x<1e-4&&(x=A),_l.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,m,A,x),yl.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,m,A,x),Ml.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,m,A,x)}else this.curveType==="catmullrom"&&(_l.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),yl.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Ml.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(_l.calc(c),yl.calc(c),Ml.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new W().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ch(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Ep(i,e){let t=1-i;return t*t*e}function Rp(i,e){return 2*(1-i)*i*e}function Cp(i,e){return i*i*e}function Ss(i,e,t,n){return Ep(i,e)+Rp(i,t)+Cp(i,n)}function Pp(i,e){let t=1-i;return t*t*t*e}function Ip(i,e){let t=1-i;return 3*t*t*i*e}function Lp(i,e){return 3*(1-i)*i*i*e}function Dp(i,e){return i*i*i*e}function bs(i,e,t,n,r){return Pp(i,e)+Ip(i,t)+Lp(i,n)+Dp(i,r)}var Fs=class extends wn{constructor(e=new Pe,t=new Pe,n=new Pe,r=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(bs(e,r.x,s.x,o.x,a.x),bs(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends wn{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(bs(e,r.x,s.x,o.x,a.x),bs(e,r.y,s.y,o.y,a.y),bs(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Os=class extends wn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends wn{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bs=class extends wn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ss(e,r.x,s.x,o.x),Ss(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zs=class extends wn{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ss(e,r.x,s.x,o.x),Ss(e,r.y,s.y,o.y),Ss(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gs=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(Ch(a,c.x,l.x,u.x,d.x),Ch(a,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Pe().fromArray(r))}return this}},Ma=Object.freeze({__proto__:null,ArcCurve:va,CatmullRomCurve3:jn,CubicBezierCurve:Fs,CubicBezierCurve3:_a,EllipseCurve:Vr,LineCurve:Os,LineCurve3:ya,QuadraticBezierCurve:Bs,QuadraticBezierCurve3:zs,SplineCurve:Gs}),Sa=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ma[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Ma[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},ks=class extends Sa{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Os(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Bs(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Fs(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r),new Pe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Gs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){let l=new Vr(e,t,n,r,s,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hr=class extends ks{constructor(e){super(e),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new ks().fromJSON(r))}return this}};function Np(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Ef(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=zp(i,e,s,t)),i.length>80*t){a=i[0],c=i[1];let u=a,d=c;for(let h=t;h<r;h+=t){let f=i[h],m=i[h+1];f<a&&(a=f),m<c&&(c=m),f>u&&(u=f),m>d&&(d=m)}l=Math.max(u-a,d-c),l=l!==0?32767/l:0}return Vs(s,o,t,a,c,l,0),o}function Ef(i,e,t,n,r){let s;if(r===Jp(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Ph(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Ph(o/n|0,i[o],i[o+1],s);return s&&Wr(s,s.next)&&(Ws(s),s=s.next),s}function Qi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Wr(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Ws(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Vs(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Wp(i,n,r,s);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?Fp(i,n,r,s):Up(i)){e.push(c.i,i.i,l.i),Ws(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Op(Qi(i),e),Vs(i,e,t,n,r,s,2)):o===2&&Bp(i,e,t,n,r,s):Vs(Qi(i),e,t,n,r,s,1);break}}}function Up(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(r,s,o),d=Math.min(a,c,l),h=Math.max(r,s,o),f=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=f&&Ms(r,a,s,c,o,l,m.x,m.y)&&Nt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Fp(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Nt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,d=s.y,h=o.y,f=Math.min(a,c,l),m=Math.min(u,d,h),A=Math.max(a,c,l),x=Math.max(u,d,h),p=Cl(f,m,e,t,n),_=Cl(A,x,e,t,n),w=i.prevZ,v=i.nextZ;for(;w&&w.z>=p&&v&&v.z<=_;){if(w.x>=f&&w.x<=A&&w.y>=m&&w.y<=x&&w!==r&&w!==o&&Ms(a,u,c,d,l,h,w.x,w.y)&&Nt(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=f&&v.x<=A&&v.y>=m&&v.y<=x&&v!==r&&v!==o&&Ms(a,u,c,d,l,h,v.x,v.y)&&Nt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=A&&w.y>=m&&w.y<=x&&w!==r&&w!==o&&Ms(a,u,c,d,l,h,w.x,w.y)&&Nt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=A&&v.y>=m&&v.y<=x&&v!==r&&v!==o&&Ms(a,u,c,d,l,h,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Op(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Wr(n,r)&&Cf(n,t,t.next,r)&&Hs(n,r)&&Hs(r,n)&&(e.push(n.i,t.i,r.i),Ws(t),Ws(t.next),t=i=r),t=t.next}while(t!==i);return Qi(t)}function Bp(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Yp(o,a)){let c=Pf(o,a);o=Qi(o,o.next),c=Qi(c,c.next),Vs(o,e,t,n,r,s,0),Vs(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function zp(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=Ef(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Xp(l))}r.sort(Gp);for(let s=0;s<r.length;s++)t=kp(r[s],t);return t}function Gp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function kp(i,e){let t=Vp(i,e);if(!t)return e;let n=Pf(t,i);return Qi(n,n.next),Qi(t,t.next)}function Vp(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Wr(i,t))return t;do{if(Wr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Rf(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){let d=Math.abs(r-t.y)/(n-t.x);Hs(t,i)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&Hp(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function Hp(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function Wp(i,e,t,n){let r=i;do r.z===0&&(r.z=Cl(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,qp(r)}function qp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Cl(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Xp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rf(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Ms(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Rf(i,e,t,n,r,s,o,a)}function Yp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Zp(i,e)&&(Hs(i,e)&&Hs(e,i)&&$p(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Wr(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Wr(i,e){return i.x===e.x&&i.y===e.y}function Cf(i,e,t,n){let r=Ko(Nt(i,e,t)),s=Ko(Nt(i,e,n)),o=Ko(Nt(t,n,i)),a=Ko(Nt(t,n,e));return!!(r!==s&&o!==a||r===0&&Jo(i,t,e)||s===0&&Jo(i,n,e)||o===0&&Jo(t,i,n)||a===0&&Jo(t,e,n))}function Jo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ko(i){return i>0?1:i<0?-1:0}function Zp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Hs(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function $p(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pf(i,e){let t=Pl(i.i,i.x,i.y),n=Pl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Ph(i,e,t,n){let r=Pl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jp(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Il=class{static triangulate(e,t,n=2){return Np(e,t,n)}},Ji=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Ih(e),Lh(n,e);let o=e.length;t.forEach(Ih);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Lh(n,t[c]);let a=Il.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Ih(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Lh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var qs=class i extends dt{constructor(e=new Hr([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new xt(r,3)),this.setAttribute("uv",new xt(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Kp,w,v=!1,I,E,g,T;if(p){w=p.getSpacedPoints(u),v=!0,h=!1;let ee=p.isCatmullRomCurve3?p.closed:!1;I=p.computeFrenetFrames(u,ee),E=new W,g=new W,T=new W}h||(x=0,f=0,m=0,A=0);let R=a.extractPoints(l),C=R.shape,F=R.holes;!Ji.isClockWise(C)&&(C=C.reverse());for(let ee=0,re=F.length;ee<re;ee++){let ye=F[ee];Ji.isClockWise(ye)&&(F[ee]=ye.reverse())}function q(ee){let ye=10000000000000001e-36,Te=ee[0];for(let Me=1;Me<=ee.length;Me++){let be=Me%ee.length,S=ee[be],D=S.x-Te.x,N=S.y-Te.y,te=D*D+N*N,b=Math.max(Math.abs(S.x),Math.abs(S.y),Math.abs(Te.x),Math.abs(Te.y)),J=ye*b*b;if(te<=J){ee.splice(be,1),Me--;continue}Te=S}}q(C),F.forEach(q);let $=F.length,L=C;for(let ee=0;ee<$;ee++){let re=F[ee];C=C.concat(re)}function Y(ee,re,ye){return re||rt("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(re,ye)}let H=C.length;function U(ee,re,ye){let Te,Me,be,S=ee.x-re.x,D=ee.y-re.y,N=ye.x-ee.x,te=ye.y-ee.y,b=S*S+D*D,J=S*te-D*N;if(Math.abs(J)>Number.EPSILON){let ae=Math.sqrt(b),Ie=Math.sqrt(N*N+te*te),xe=re.x-D/ae,ze=re.y+S/ae,he=ye.x-te/Ie,Ee=ye.y+N/Ie,M=((he-xe)*te-(Ee-ze)*N)/(S*te-D*N);Te=xe+S*M-ee.x,Me=ze+D*M-ee.y;let y=Te*Te+Me*Me;if(y<=2)return new Pe(Te,Me);be=Math.sqrt(y/2)}else{let ae=!1;S>Number.EPSILON?N>Number.EPSILON&&(ae=!0):S<-Number.EPSILON?N<-Number.EPSILON&&(ae=!0):Math.sign(D)===Math.sign(te)&&(ae=!0),ae?(Te=-D,Me=S,be=Math.sqrt(b)):(Te=S,Me=D,be=Math.sqrt(b/2))}return new Pe(Te/be,Me/be)}let G=[];for(let ee=0,re=L.length,ye=re-1,Te=ee+1;ee<re;ee++,ye++,Te++)ye===re&&(ye=0),Te===re&&(Te=0),G[ee]=U(L[ee],L[ye],L[Te]);let X=[],oe,le=G.concat();for(let ee=0,re=$;ee<re;ee++){let ye=F[ee];oe=[];for(let Te=0,Me=ye.length,be=Me-1,S=Te+1;Te<Me;Te++,be++,S++)be===Me&&(be=0),S===Me&&(S=0),oe[Te]=U(ye[Te],ye[be],ye[S]);X.push(oe),le=le.concat(oe)}let ue;if(x===0)ue=Ji.triangulateShape(L,F);else{let ee=[],re=[];for(let ye=0;ye<x;ye++){let Te=ye/x,Me=f*Math.cos(Te*Math.PI/2),be=m*Math.sin(Te*Math.PI/2)+A;for(let S=0,D=L.length;S<D;S++){let N=Y(L[S],G[S],be);z(N.x,N.y,-Me),Te===0&&ee.push(N)}for(let S=0,D=$;S<D;S++){let N=F[S];oe=X[S];let te=[];for(let b=0,J=N.length;b<J;b++){let ae=Y(N[b],oe[b],be);z(ae.x,ae.y,-Me),Te===0&&te.push(ae)}Te===0&&re.push(te)}}ue=Ji.triangulateShape(ee,re)}let B=ue.length,fe=m+A;for(let ee=0;ee<H;ee++){let re=h?Y(C[ee],le[ee],fe):C[ee];v?(g.copy(I.normals[0]).multiplyScalar(re.x),E.copy(I.binormals[0]).multiplyScalar(re.y),T.copy(w[0]).add(g).add(E),z(T.x,T.y,T.z)):z(re.x,re.y,0)}for(let ee=1;ee<=u;ee++)for(let re=0;re<H;re++){let ye=h?Y(C[re],le[re],fe):C[re];v?(g.copy(I.normals[ee]).multiplyScalar(ye.x),E.copy(I.binormals[ee]).multiplyScalar(ye.y),T.copy(w[ee]).add(g).add(E),z(T.x,T.y,T.z)):z(ye.x,ye.y,d/u*ee)}for(let ee=x-1;ee>=0;ee--){let re=ee/x,ye=f*Math.cos(re*Math.PI/2),Te=m*Math.sin(re*Math.PI/2)+A;for(let Me=0,be=L.length;Me<be;Me++){let S=Y(L[Me],G[Me],Te);z(S.x,S.y,d+ye)}for(let Me=0,be=F.length;Me<be;Me++){let S=F[Me];oe=X[Me];for(let D=0,N=S.length;D<N;D++){let te=Y(S[D],oe[D],Te);v?z(te.x,te.y+w[u-1].y,w[u-1].x+ye):z(te.x,te.y,d+ye)}}}we(),Oe();function we(){let ee=r.length/3;if(h){let re=0,ye=H*re;for(let Te=0;Te<B;Te++){let Me=ue[Te];de(Me[2]+ye,Me[1]+ye,Me[0]+ye)}re=u+x*2,ye=H*re;for(let Te=0;Te<B;Te++){let Me=ue[Te];de(Me[0]+ye,Me[1]+ye,Me[2]+ye)}}else{for(let re=0;re<B;re++){let ye=ue[re];de(ye[2],ye[1],ye[0])}for(let re=0;re<B;re++){let ye=ue[re];de(ye[0]+H*u,ye[1]+H*u,ye[2]+H*u)}}n.addGroup(ee,r.length/3-ee,0)}function Oe(){let ee=r.length/3,re=0;Le(L,re),re+=L.length;for(let ye=0,Te=F.length;ye<Te;ye++){let Me=F[ye];Le(Me,re),re+=Me.length}n.addGroup(ee,r.length/3-ee,1)}function Le(ee,re){let ye=ee.length;for(;--ye>=0;){let Te=ye,Me=ye-1;Me<0&&(Me=ee.length-1);for(let be=0,S=u+x*2;be<S;be++){let D=H*be,N=H*(be+1),te=re+Te+D,b=re+Me+D,J=re+Me+N,ae=re+Te+N;ne(te,b,J,ae)}}}function z(ee,re,ye){c.push(ee),c.push(re),c.push(ye)}function de(ee,re,ye){K(ee),K(re),K(ye);let Te=r.length/3,Me=_.generateTopUV(n,r,Te-3,Te-2,Te-1);Ae(Me[0]),Ae(Me[1]),Ae(Me[2])}function ne(ee,re,ye,Te){K(ee),K(re),K(Te),K(re),K(ye),K(Te);let Me=r.length/3,be=_.generateSideWallUV(n,r,Me-6,Me-3,Me-2,Me-1);Ae(be[0]),Ae(be[1]),Ae(be[3]),Ae(be[1]),Ae(be[2]),Ae(be[3])}function K(ee){r.push(c[ee*3+0]),r.push(c[ee*3+1]),r.push(c[ee*3+2])}function Ae(ee){s.push(ee.x),s.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Qp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ma[r.type]().fromJSON(r)),new i(n,e.options)}},Kp={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new Pe(s,o),new Pe(a,c),new Pe(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[r*3],f=e[r*3+1],m=e[r*3+2],A=e[s*3],x=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Pe(o,1-c),new Pe(l,1-d),new Pe(h,1-m),new Pe(A,1-p)]:[new Pe(a,1-c),new Pe(u,1-d),new Pe(f,1-m),new Pe(x,1-p)]}};function Qp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Xs=class i extends xa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ii=class i extends dt{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ht(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,d=new W,h=new Pe,f=new W,m=new W,A=new W,x=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:x=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-x,f.z=p*0,A.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:A.normalize(),c.push(A.x,A.y,A.z);break;default:x=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-x,f.z=p*0,m.copy(f),f.x+=A.x,f.y+=A.y,f.z+=A.z,f.normalize(),c.push(f.x,f.y,f.z),A.copy(m)}for(let _=0;_<=t;_++){let w=n+_*u*r,v=Math.sin(w),I=Math.cos(w);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*v,d.y=e[E].y,d.z=e[E].x*I,o.push(d.x,d.y,d.z),h.x=_/t,h.y=E/(e.length-1),a.push(h.x,h.y);let g=c[3*E+0]*v,T=c[3*E+1],R=c[3*E+0]*I;l.push(g,T,R)}}for(let _=0;_<t;_++)for(let w=0;w<e.length-1;w++){let v=w+_*e.length,I=v,E=v+e.length,g=v+e.length+1,T=v+1;s.push(I,E,T),s.push(g,T,E)}this.setIndex(s),this.setAttribute("position",new xt(o,3)),this.setAttribute("uv",new xt(a,2)),this.setAttribute("normal",new xt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var St=class i extends dt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,d=e/a,h=t/c,f=[],m=[],A=[],x=[];for(let p=0;p<u;p++){let _=p*h-o;for(let w=0;w<l;w++){let v=w*d-s;m.push(v,-_,0),A.push(0,0,1),x.push(w/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let w=_+l*p,v=_+l*(p+1),I=_+1+l*(p+1),E=_+1+l*p;f.push(w,v,E),f.push(v,I,E)}this.setIndex(f),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(A,3)),this.setAttribute("uv",new xt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gt=class i extends dt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new W,h=new W,f=[],m=[],A=[],x=[];for(let p=0;p<=n;p++){let _=[],w=p/n,v=o+w*a,I=e*Math.cos(v),E=Math.sqrt(e*e-I*I),g=0;p===0&&o===0?g=.5/t:p===n&&c===Math.PI&&(g=-.5/t);for(let T=0;T<=t;T++){let R=T/t,C=r+R*s;d.x=-E*Math.cos(C),d.y=I,d.z=E*Math.sin(C),m.push(d.x,d.y,d.z),h.copy(d).normalize(),A.push(h.x,h.y,h.z),x.push(R+g,1-w),_.push(l++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let w=u[p][_+1],v=u[p][_],I=u[p+1][_],E=u[p+1][_+1];(p!==0||o>0)&&f.push(w,v,E),(p!==n-1||c<Math.PI)&&f.push(v,I,E)}this.setIndex(f),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(A,3)),this.setAttribute("uv",new xt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qr=class i extends dt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);let c=[],l=[],u=[],d=[],h=new W,f=new W,m=new W;for(let A=0;A<=n;A++){let x=o+A/n*a;for(let p=0;p<=r;p++){let _=p/r*s;f.x=(e+t*Math.cos(x))*Math.cos(_),f.y=(e+t*Math.cos(x))*Math.sin(_),f.z=t*Math.sin(x),l.push(f.x,f.y,f.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),m.subVectors(f,h).normalize(),u.push(m.x,m.y,m.z),d.push(p/r),d.push(A/n)}}for(let A=1;A<=n;A++)for(let x=1;x<=r;x++){let p=(r+1)*A+x-1,_=(r+1)*(A-1)+x-1,w=(r+1)*(A-1)+x,v=(r+1)*A+x;c.push(p,_,v),c.push(_,w,v)}this.setIndex(c),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var gi=class i extends dt{constructor(e=new zs(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,c=new W,l=new Pe,u=new W,d=[],h=[],f=[],m=[];A(),this.setIndex(m),this.setAttribute("position",new xt(d,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(f,2));function A(){for(let w=0;w<t;w++)x(w);x(s===!1?t:0),_(),p()}function x(w){u=e.getPointAt(w/t,u);let v=o.normals[w],I=o.binormals[w];for(let E=0;E<=r;E++){let g=E/r*Math.PI*2,T=Math.sin(g),R=-Math.cos(g);c.x=R*v.x+T*I.x,c.y=R*v.y+T*I.y,c.z=R*v.z+T*I.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let w=1;w<=t;w++)for(let v=1;v<=r;v++){let I=(r+1)*(w-1)+(v-1),E=(r+1)*w+(v-1),g=(r+1)*w+v,T=(r+1)*(w-1)+v;m.push(I,E,T),m.push(E,g,T)}}function _(){for(let w=0;w<=t;w++)for(let v=0;v<=r;v++)l.x=w/t,l.y=v/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ma[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function rr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Dh(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Dh(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=rr(i[t]);for(let r in n)e[r]=n[r]}return e}function Dh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function au(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var If={clone:rr,merge:un},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=jp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(r.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new W().fromArray(r.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new at().fromArray(r.value);break;case"m4":this.uniforms[n].value=new st().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ba=class extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kt=class extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var gn=class extends Qn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=za,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wa=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Qo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Li=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ta=class extends Li{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tl:s=e,a=2*t-n;break;case El:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tl:o=e,c=2*n-t;break;case El:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-t)/(r-t),A=m*m,x=A*m,p=-h*x+2*h*A-h*m,_=(1+h)*x+(-1.5-2*h)*A+(-.5+h)*m+1,w=(-1-f)*x+(1.5+f)*A+.5*m,v=f*x-f*A;for(let I=0;I!==a;++I)s[I]=p*o[u+I]+_*o[l+I]+w*o[c+I]+v*o[d+I];return s}},Ea=class extends Li{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*d+o[c+h]*u;return s}},Ra=class extends Li{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ca=class extends Li{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(n-t)/(r-t),A=1-m;for(let x=0;x!==a;++x)s[x]=o[l+x]*A+o[c+x]*m;return s}let h=a*2,f=e-1;for(let m=0;m!==a;++m){let A=o[l+m],x=o[c+m],p=f*h+m*2,_=d[p],w=d[p+1],v=e*h+m*2,I=u[v],E=u[v+1],g=im(n,t,_,I,r);s[m]=Lf(g,A,w,E,x)}return s}};function Lf(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function nm(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function im(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let a=Lf(s,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;let c=nm(s,e,t,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var An=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wr(t,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wr(e.times,Array),values:wr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Qo(e.settings)&&(n.settings={inTangents:wr(e.settings.inTangents,Array),outTangents:wr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ca(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ws:t=this.InterpolantFactoryMethodDiscrete;break;case fa:t=this.InterpolantFactoryMethodLinear;break;case na:t=this.InterpolantFactoryMethodSmooth;break;case wl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return na;case this.InterpolantFactoryMethodBezier:return wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Qo(this.settings)&&(Nh(this.settings.inTangents,e),Nh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Qo(this.settings)&&(Uh(this.settings.inTangents,e),Uh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){rt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){rt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&np(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){rt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===na,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){let A=t[d+m];if(A!==t[h+m]||A!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Qo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Nh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Uh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=fa;var Di=class extends An{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=ws;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends An{constructor(e,t,n,r){super(e,t,n,r)}};Pa.prototype.ValueTypeName="color";var Ia=class extends An{constructor(e,t,n,r){super(e,t,n,r)}};Ia.prototype.ValueTypeName="number";var La=class extends Li{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)bt.slerpFlat(s,0,o,l-a,o,l,c);return s}},Ys=class extends An{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}};Ys.prototype.ValueTypeName="quaternion";Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends An{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=ws;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends An{constructor(e,t,n,r){super(e,t,n,r)}};Da.prototype.ValueTypeName="vector";var ra={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Fh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Fh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Fh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Na=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new Na,Xr=class{constructor(e){this.manager=e!==void 0?e:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=new WeakMap,Ua=class extends Xr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ra.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=Ar.get(o);d===void 0&&(d=[],Ar.set(o,d)),d.push({onLoad:t,onError:r})}return o}let a=Ir("img");function c(){u(),t&&t(this);let d=Ar.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Ar.delete(this),s.manager.itemEnd(e)}function l(d){u(),r&&r(d),ra.remove(`image:${e}`);let h=Ar.get(this)||[];for(let f=0;f<h.length;f++){let m=h[f];m.onError&&m.onError(d)}Ar.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ra.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var tn=class extends Xr{constructor(e){super(e)}load(e,t,n,r){let s=new cn,o=new Ua(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Fa=class extends pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Sl=new st,Oh=new W,Bh=new W,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Oh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oh),Bh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sl,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Pr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jo=new W,ea=new bt,Zn=new W,Zs=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jo,ea,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,ea,Zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(jo,ea,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,ea,Zn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ci=new W,zh=new Pe,Gh=new Pe,fn=class extends Zs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return da*2*Math.atan(Math.tan(Zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,zh,Gh),t.subVectors(Gh,zh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ji=class extends Zs{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ll=class extends Oa{constructor(){super(new ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends Fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Ll}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Tr=-90,Er=1,Yr=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fn(Tr,Er,e,t);r.layers=this.layers,this.add(r);let s=new fn(Tr,Er,e,t);s.layers=this.layers,this.add(s);let o=new fn(Tr,Er,e,t);o.layers=this.layers,this.add(o);let a=new fn(Tr,Er,e,t);a.layers=this.layers,this.add(a);let c=new fn(Tr,Er,e,t);c.layers=this.layers,this.add(c);let l=new fn(Tr,Er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=A,e.setRenderTarget(n,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ba=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cu="\\[\\]\\.:\\/",rm=new RegExp("["+cu+"]","g"),lu="[^"+cu+"]",sm="[^"+cu.replace("\\.","")+"]",om=/((?:WC+[\/:])*)/.source.replace("WC",lu),am=/(WCOD+)?/.source.replace("WCOD",sm),cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lu),lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lu),um=new RegExp("^"+om+am+cm+lm+"$"),hm=["material","materials","bones","map"],ta=["__proto__","constructor","prototype"],Dl=class{constructor(e,t,n){let r=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rm,"")}static parseTrackName(e){let t=um.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);hm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(ta.includes(n)||ta.includes(t.objectIndex)||ta.includes(r)||ta.includes(s)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Dl;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yv=new Float32Array(1);var Nl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};var hi=fm();function fm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function dm(i){Math.abs(i)>65504&&et("DataUtils.toHalfFloat(): Value out of range."),i=ht(i,-65504,65504),hi.floatView[0]=i;let e=hi.uint32View[0],t=e>>23&511;return hi.baseTable[t]+((e&8388607)>>hi.shiftTable[t])}function pm(i){let e=i>>10;return hi.uint32View[0]=hi.mantissaTable[hi.offsetTable[e]+(i&1023)]+hi.exponentTable[e],hi.floatView[0]}var Ui=class{static toHalfFloat(e){return dm(e)}static fromHalfFloat(e){return pm(e)}};function uu(i,e,t,n){let r=mm(n);switch(t){case Ql:return i*e;case Kr:return i*e/r.components*r.byteLength;case Wa:return i*e/r.components*r.byteLength;case Bi:return i*e*2/r.components*r.byteLength;case qa:return i*e*2/r.components*r.byteLength;case jl:return i*e*3/r.components*r.byteLength;case _n:return i*e*4/r.components*r.byteLength;case Xa:return i*e*4/r.components*r.byteLength;case js:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:case Ja:return Math.max(i,16)*Math.max(e,8)/4;case Ya:case $a:return Math.max(i,8)*Math.max(e,8)/2;case Ka:case Qa:case ec:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:case io:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xc:case vc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yc:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ro:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mm(i){switch(i){case en:case Zl:return{byteLength:1,components:1};case Jr:case $l:case Tn:return{byteLength:2,components:1};case Va:case Ha:return{byteLength:2,components:4};case Wn:case ka:case ln:return{byteLength:4,components:1};case Jl:case Kl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function td(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function bm(i){let e=new WeakMap;function t(c,l){let u=c.array,d=c.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,u,d),c.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,l,u){let d=l.array,h=l.updateRanges;if(i.bindBuffer(u,c),h.length===0)i.bufferSubData(u,0,d);else{h.sort(r);let f=0;for(let m=1;m<h.length;m++){let A=h[f],x=h[m];x.start<=A.start+A.count+1?A.count=Math.max(A.count,x.start+x.count-A.start):(++f,h[f]=x)}h.length=f+1;for(let m=0,A=h.length;m<A;m++){let x=h[m];i.bufferSubData(u,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:s,remove:o,update:a}}var wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Am=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
#endif`,Bm=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ym=`#define PI 3.141592653589793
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
} // validated`,Zm=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",e0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u0=`#ifdef USE_GRADIENTMAP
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
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,m0=`#ifdef USE_ANISOTROPY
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
#endif`,g0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y0=`PhysicalMaterial material;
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
#endif`,M0=`uniform sampler2D dfgLUT;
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D0=`#if defined( USE_POINTS_UV )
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
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F0=`#ifdef USE_INSTANCING_MORPH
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
#endif`,B0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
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
#endif`,G0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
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
#endif`,Y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cg=`float getShadowMask() {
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
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform float backgroundBlurriness;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`#include <common>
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
}`,Pg=`#if DEPTH_PACKING == 3200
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
}`,Ig=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,zg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,Vg=`#define MATCAP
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
}`,Hg=`#define NORMAL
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
}`,Wg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Xg=`#define PHONG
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
}`,Yg=`#define STANDARD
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
}`,Zg=`#define STANDARD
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
}`,$g=`#define TOON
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
}`,Jg=`#define TOON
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
}`,Kg=`uniform float size;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,e1=`uniform vec3 color;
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
}`,t1=`uniform float rotation;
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
}`,n1=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:wm,alphahash_pars_fragment:Am,alphamap_fragment:Tm,alphamap_pars_fragment:Em,alphatest_fragment:Rm,alphatest_pars_fragment:Cm,aomap_fragment:Pm,aomap_pars_fragment:Im,batching_pars_vertex:Lm,batching_vertex:Dm,begin_vertex:Nm,beginnormal_vertex:Um,bsdfs:Fm,iridescence_fragment:Om,bumpmap_pars_fragment:Bm,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:km,clipping_planes_vertex:Vm,color_fragment:Hm,color_pars_fragment:Wm,color_pars_vertex:qm,color_vertex:Xm,common:Ym,defaultnormal_vertex:Zm,displacementmap_pars_vertex:$m,displacementmap_vertex:Jm,emissivemap_fragment:Km,emissivemap_pars_fragment:Qm,colorspace_fragment:jm,colorspace_pars_fragment:e0,envmap_fragment:t0,envmap_common_pars_fragment:n0,envmap_pars_fragment:i0,envmap_pars_vertex:r0,envmap_physical_pars_fragment:m0,envmap_vertex:s0,fog_vertex:o0,fog_pars_vertex:a0,fog_fragment:c0,fog_pars_fragment:l0,gradientmap_pars_fragment:u0,lightmap_pars_fragment:h0,lights_lambert_fragment:f0,lights_lambert_pars_fragment:d0,lights_pars_begin:p0,lights_toon_fragment:g0,lights_toon_pars_fragment:x0,lights_phong_fragment:v0,lights_phong_pars_fragment:_0,lights_physical_fragment:y0,lights_physical_pars_fragment:M0,lights_fragment_begin:S0,lights_fragment_maps:b0,lights_fragment_end:w0,lightprobes_pars_fragment:A0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:E0,logdepthbuf_pars_vertex:R0,logdepthbuf_vertex:C0,map_fragment:P0,map_pars_fragment:I0,map_particle_fragment:L0,map_particle_pars_fragment:D0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:U0,morphinstance_vertex:F0,morphcolor_vertex:O0,morphnormal_vertex:B0,morphtarget_pars_vertex:z0,morphtarget_vertex:G0,normal_fragment_begin:k0,normal_fragment_maps:V0,normal_pars_fragment:H0,normal_pars_vertex:W0,normal_vertex:q0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:Y0,clearcoat_normal_fragment_maps:Z0,clearcoat_pars_fragment:$0,iridescence_pars_fragment:J0,opaque_fragment:K0,packing:Q0,premultiplied_alpha_fragment:j0,project_vertex:eg,dithering_fragment:tg,dithering_pars_fragment:ng,roughnessmap_fragment:ig,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:og,shadowmap_vertex:ag,shadowmask_pars_fragment:cg,skinbase_vertex:lg,skinning_pars_vertex:ug,skinning_vertex:hg,skinnormal_vertex:fg,specularmap_fragment:dg,specularmap_pars_fragment:pg,tonemapping_fragment:mg,tonemapping_pars_fragment:gg,transmission_fragment:xg,transmission_pars_fragment:vg,uv_pars_fragment:_g,uv_pars_vertex:yg,uv_vertex:Mg,worldpos_vertex:Sg,background_vert:bg,background_frag:wg,backgroundCube_vert:Ag,backgroundCube_frag:Tg,cube_vert:Eg,cube_frag:Rg,depth_vert:Cg,depth_frag:Pg,distance_vert:Ig,distance_frag:Lg,equirect_vert:Dg,equirect_frag:Ng,linedashed_vert:Ug,linedashed_frag:Fg,meshbasic_vert:Og,meshbasic_frag:Bg,meshlambert_vert:zg,meshlambert_frag:Gg,meshmatcap_vert:kg,meshmatcap_frag:Vg,meshnormal_vert:Hg,meshnormal_frag:Wg,meshphong_vert:qg,meshphong_frag:Xg,meshphysical_vert:Yg,meshphysical_frag:Zg,meshtoon_vert:$g,meshtoon_frag:Jg,points_vert:Kg,points_frag:Qg,shadow_vert:jg,shadow_frag:e1,sprite_vert:t1,sprite_frag:n1},co=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ds(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zt(5,5,5),s=new Qt({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:xi});s.uniforms.tEquirect.value=t;let o=new Ye(r,s),a=t.minFilter;return t.minFilter===yi&&(t.minFilter=Bt),new Yr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Tc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new Ye(new zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===_i||e.mapping===Oi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ec(i,e,t){return new co(i,{minFilter:yi,generateMipmaps:e,type:Tn,colorSpace:As,depthBuffer:t})}function jr(i,e,t){return new Qt({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Xt,blending:xi,depthTest:!1,depthWrite:!1})}function Nf(i){return jr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uf(i){return jr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var i1=256,Ff=256,r1=512,du=class{constructor(e){this._cubeMapGenerator=new Tc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(bc(6/s),16),i1),a=Math.min(2*o,Ff),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ec(o,!1,!1),n.texture.minFilter=Bt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=s1());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===_i||e.mapping===Oi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(bc(r),Ff),r1);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ec(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function s1(){return jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ii={basic:{uniforms:un([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:un([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:un([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:un([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:un([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Je(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:un([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:un([qe.points,qe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:un([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:un([qe.common,qe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:un([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:un([qe.sprite,qe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:un([qe.common,qe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:un([qe.lights,qe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ii.physical={uniforms:un([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var wc={r:0,b:0,g:0},o1=new st,nd=new at;nd.set(-1,0,0,0,1,0,0,0,1);function a1(i,e,t,n,r,s){let o=new Je(0),a=r===!0?0:1,c,l,u=null,d=0,h=null,f=new WeakMap,m=null;function A(I){let E=I.isScene===!0?I.background:null;if(E&&E.isTexture){let g=E.mapping;(g===_i||g===Oi||g===Ks||g===Qs)&&I.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=x(I):E=e.get(E)}return E}function x(I){let E=I.background,g=f.get(I);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(I,g));let T=I.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==T){let R=E.image;if(!(R&&(E.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new du(i)),g.renderTarget=m.fromTexture(E,T,g.renderTarget),g.texture!==E&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),E.addEventListener("dispose",g.onTextureDispose),g.texture=E),g.version=E.pmremVersion,g.blurriness=T}return g.renderTarget.texture}function p(I){let E=!1,g=A(I);g===null?w(o,a):g&&g.isColor&&(w(g,1),E=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(I,E){let g=A(E);g&&g.isCubeTexture?(l===void 0&&(l=new Ye(new zt(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:rr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(o1.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nd),l.material.toneMapped=mt.getTransfer(g.colorSpace)!==Mt,(u!==g||d!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,h=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Ye(new St(2,2),new Qt({name:"BackgroundMaterial",uniforms:rr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=mt.getTransfer(g.colorSpace)!==Mt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,h=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null))}function w(I,E){I.getRGB(wc,au(i)),t.buffers.color.setClear(wc.r,wc.g,wc.b,E,s)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(I,E=1){o.set(I),a=E,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(I){a=I,w(o,a)},render:p,addToRenderList:_,dispose:v}}function c1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function a(F,Z,q,$,L){let Y=!1,H=d(F,$,q,Z);s!==H&&(s=H,l(s.object)),Y=f(F,$,q,L),Y&&m(F,$,q,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(F,Z,q,$),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function d(F,Z,q,$){let L=$.wireframe===!0,Y=n[Z.id];Y===void 0&&(Y={},n[Z.id]=Y);let H=F.isInstancedMesh===!0?F.id:0,U=Y[H];U===void 0&&(U={},Y[H]=U);let G=U[q.id];G===void 0&&(G={},U[q.id]=G);let X=G[L];return X===void 0&&(X=h(c()),G[L]=X),X}function h(F){let Z=[],q=[],$=[];for(let L=0;L<t;L++)Z[L]=0,q[L]=0,$[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:q,attributeDivisors:$,object:F,attributes:{},index:null}}function f(F,Z,q,$){let L=s.attributes,Y=Z.attributes,H=0,U=q.getAttributes();for(let G in U)if(U[G].location>=0){let oe=L[G],le=Y[G];if(le===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(le=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(le=F.instanceColor)),oe===void 0||oe.attribute!==le||le&&oe.data!==le.data)return!0;H++}return s.attributesNum!==H||s.index!==$}function m(F,Z,q,$){let L={},Y=Z.attributes,H=0,U=q.getAttributes();for(let G in U)if(U[G].location>=0){let oe=Y[G];oe===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(oe=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(oe=F.instanceColor));let le={};le.attribute=oe,oe&&oe.data&&(le.data=oe.data),L[G]=le,H++}s.attributes=L,s.attributesNum=H,s.index=$}function A(){let F=s.newAttributes;for(let Z=0,q=F.length;Z<q;Z++)F[Z]=0}function x(F){p(F,0)}function p(F,Z){let q=s.newAttributes,$=s.enabledAttributes,L=s.attributeDivisors;q[F]=1,$[F]===0&&(i.enableVertexAttribArray(F),$[F]=1),L[F]!==Z&&(i.vertexAttribDivisor(F,Z),L[F]=Z)}function _(){let F=s.newAttributes,Z=s.enabledAttributes;for(let q=0,$=Z.length;q<$;q++)Z[q]!==F[q]&&(i.disableVertexAttribArray(q),Z[q]=0)}function w(F,Z,q,$,L,Y,H){H===!0?i.vertexAttribIPointer(F,Z,q,L,Y):i.vertexAttribPointer(F,Z,q,$,L,Y)}function v(F,Z,q,$){A();let L=$.attributes,Y=q.getAttributes(),H=Z.defaultAttributeValues;for(let U in Y){let G=Y[U];if(G.location>=0){let X=L[U];if(X===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(X=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(X=F.instanceColor)),X!==void 0){let oe=X.normalized,le=X.itemSize,ue=e.get(X);if(ue===void 0)continue;let B=ue.buffer,fe=ue.type,we=ue.bytesPerElement,Oe=fe===i.INT||fe===i.UNSIGNED_INT||X.gpuType===ka;if(X.isInterleavedBufferAttribute){let Le=X.data,z=Le.isInterleavedBuffer===!0?Le.stride:Le.itemSize,de=X.offset;if(Le.isInstancedInterleavedBuffer||Le.isInstancedBufferAttribute){for(let ne=0;ne<G.locationSize;ne++)p(G.location+ne,Le.meshPerAttribute);F.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let ne=0;ne<G.locationSize;ne++)x(G.location+ne);i.bindBuffer(i.ARRAY_BUFFER,B);for(let ne=0;ne<G.locationSize;ne++)w(G.location+ne,le/G.locationSize,fe,oe,z*we,(de+le/G.locationSize*ne)*we,Oe)}else{if(X.isInstancedBufferAttribute){for(let Le=0;Le<G.locationSize;Le++)p(G.location+Le,X.meshPerAttribute);F.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Le=0;Le<G.locationSize;Le++)x(G.location+Le);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Le=0;Le<G.locationSize;Le++)w(G.location+Le,le/G.locationSize,fe,oe,le*we,le/G.locationSize*Le*we,Oe)}}else if(H!==void 0){let oe=H[U];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(G.location,oe);break;case 3:i.vertexAttrib3fv(G.location,oe);break;case 4:i.vertexAttrib4fv(G.location,oe);break;default:i.vertexAttrib1fv(G.location,oe)}}}}_()}function I(){R();for(let F in n){let Z=n[F];for(let q in Z){let $=Z[q];for(let L in $){let Y=$[L];for(let H in Y)u(Y[H].object),delete Y[H];delete $[L]}}delete n[F]}}function E(F){if(n[F.id]===void 0)return;let Z=n[F.id];for(let q in Z){let $=Z[q];for(let L in $){let Y=$[L];for(let H in Y)u(Y[H].object),delete Y[H];delete $[L]}}delete n[F.id]}function g(F){for(let Z in n){let q=n[Z];for(let $ in q){let L=q[$];if(L[F.id]===void 0)continue;let Y=L[F.id];for(let H in Y)u(Y[H].object),delete Y[H];delete L[F.id]}}}function T(F){for(let Z in n){let q=n[Z],$=F.isInstancedMesh===!0?F.id:0,L=q[$];if(L!==void 0){for(let Y in L){let H=L[Y];for(let U in H)u(H[U].object),delete H[U];delete L[Y]}delete q[$],Object.keys(q).length===0&&delete n[Z]}}}function R(){C(),o=!0,s!==r&&(s=r,l(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:C,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:A,enableAttribute:x,disableUnusedAttributes:_}}function l1(i,e,t){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function u1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(g){return!(g!==_n&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let T=g===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==en&&g!==ln&&!T&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(et("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:A,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:v,maxSamples:I,samples:E}}function h1(i){let e=this,t=null,n=0,r=!1,s=!1,o=new kn,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||r;return r=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,A=d.clipIntersection,x=d.clipShadows,p=i.get(d);if(!r||m===null||m.length===0||s&&!x)s?u(null):l();else{let _=s?0:n,w=_*4,v=p.clippingState||null;c.value=v,v=u(m,h,w,f);for(let I=0;I!==w;++I)v[I]=t[I];p.clippingState=v,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,m){let A=d!==null?d.length:0,x=null;if(A!==0){if(x=c.value,m!==!0||x===null){let p=f+A*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<p)&&(x=new Float32Array(p));for(let w=0,v=f;w!==A;++w,v+=4)o.copy(d[w]).applyMatrix4(_,a),o.normal.toArray(x,v),x[v+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,x}}var Of=256,f1=3,d1=20,id=256,rd=16,p1=3,m1=new W,g1=new Je,sr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=m1}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,A=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,A===null&&(e.background=c.getClearColor(g1));let x=new Yr(n,r,u);return x.position.copy(a),x.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=m,e.background=A,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Of,bc(e))}_fromTexture(e,t){e.mapping===_i||e.mapping===Oi?this._setSize(e.image.length===0?Of:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ec(e,!1,!1),n=Math.log2(e)-f1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ec(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=x1(),this._integrationMaterial=v1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/rd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-p1)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(id*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_1());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function x1(){return jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function v1(){return jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rd}},`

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
	`)}function _1(){return jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d1}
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
	`)}function y1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===Ks||f===Qs)if(e.has(h)){let m=e.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let A=new co(m.height);return A.fromEquirectangularTexture(i,h),e.set(h,A),h.addEventListener("dispose",l),a(A.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===Ks||f===Qs,A=f===_i||f===Oi;if(m||A){let x=t.get(h),p=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new sr(i)),x=m?n.fromEquirectangular(h,x):n.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),x.texture;if(x!==void 0)return x.texture;{let _=h.image;return m&&_&&_.height>0||A&&_&&c(_)?(n===null&&(n=new sr(i)),x=m?n.fromEquirectangular(h):n.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),h.addEventListener("dispose",u),x.texture):null}}}return h}function a(h,f){return f===Ks?h.mapping=_i:f===Qs&&(h.mapping=Oi),h}function c(h){let f=0,m=6;for(let A=0;A<m;A++)h[A]!==void 0&&f++;return f===m}function l(h){let f=h.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function M1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&$n("WebGLRenderer: "+n+" extension not supported."),r}}}function S1(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);let A=s.get(m);A&&(e.remove(A),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,A){return r[A.id]!==void 0||(A.addEventListener("dispose",a),r[A.id]=new WeakRef(A),o.register(A,A.id,A),t.memory.geometries++),A}function u(m){let A=m.attributes;for(let x in A)e.update(A[x],i.ARRAY_BUFFER)}function d(m){let A=m.index,x=m.attributes.position,p=0;if(x===void 0)return;let _=A!==null?A.count:x.count-1,w=x.count>=65535?Or:Fr,v=new w(Math.ceil(_/3)*6,1),I=v.array;if(A!==null){let g=A.array;p=A.version;for(let T=0,R=0;T<_;T+=3){let C=g[T+0],F=g[T+1],Z=g[T+2];I[R++]=C,I[R++]=F,I[R++]=F,I[R++]=Z,I[R++]=Z,I[R++]=C}}else{p=x.version;for(let g=0,T=0;g<_;g+=3){let R=g+0,C=g+1,F=g+2;I[T++]=R,I[T++]=C,I[T++]=C,I[T++]=F,I[T++]=F,I[T++]=R}}v.version=p;let E=s.get(m);E&&e.remove(E),s.set(m,v)}function h(m){let A=s.get(m);if(A){let x=m.index;x!==null&&A.version<x.version&&d(m)}else d(m);return s.get(m)}function f(){for(let m in r){let A=r[m].deref();A!==void 0&&c(A)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function b1(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,h){i.drawElements(n,h,s,d*o),t.update(h,n,1)}function l(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,s,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,f);let A=0;for(let x=0;x<f;x++)A+=h[x];t.update(A,n,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function w1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function A1(i,e,t){let n=new WeakMap,r=new vt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let R=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),A===!0&&(w=3);let v=a.attributes.position.count*w,I=1;v>e.maxTextureSize&&(I=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*I*4*d),g=new Ki(E,v,I,d);g.type=ln,g.needsUpdate=!0;let T=w*4;for(let C=0;C<d;C++){let F=x[C],Z=p[C],q=_[C],$=v*I*4*C;for(let L=0;L<F.count;L++){let Y=L*T;f===!0&&(r.fromBufferAttribute(F,L),E[$+Y+0]=r.x,E[$+Y+1]=r.y,E[$+Y+2]=r.z,E[$+Y+3]=0),m===!0&&(r.fromBufferAttribute(Z,L),E[$+Y+4]=r.x,E[$+Y+5]=r.y,E[$+Y+6]=r.z,E[$+Y+7]=0),A===!0&&(r.fromBufferAttribute(q,L),E[$+Y+8]=r.x,E[$+Y+9]=r.y,E[$+Y+10]=r.z,E[$+Y+11]=q.itemSize===4?r.w:1)}}h={count:d,texture:g,size:new Pe(v,I)},n.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let A=0;A<l.length;A++)f+=l[A];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function T1(i,e,t,n,r){let s=new WeakMap;function o(l){let u=r.render.frame,d=l.geometry,h=e.get(l,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var E1={[Gl]:"LINEAR_TONE_MAPPING",[kl]:"REINHARD_TONE_MAPPING",[Vl]:"CINEON_TONE_MAPPING",[Hl]:"ACES_FILMIC_TONE_MAPPING",[Js]:"AGX_TONE_MAPPING",[ql]:"NEUTRAL_TONE_MAPPING",[Wl]:"CUSTOM_TONE_MAPPING"};function R1(i,e,t,n,r,s){let o=new dn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new dt;u.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xt([0,2,0,0,2,0],2));let d=new ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ye(u,d),f=new ji(-1,1,1,-1,0,1),m=null,A=null,x=!1,p,_=null,w=[],v=!1,I=performance.now();this.setSize=function(E,g){o.setSize(E,g),a!==null&&a.setSize(E,g),c!==null&&c.setSize(E,g);for(let T=0;T<w.length;T++){let R=w[T];R.setSize&&R.setSize(E,g)}},this.setEffects=function(E){w=E,v=w.length>0&&w[0].isRenderPass===!0;let g=o.width,T=o.height;w.length>0&&a===null&&(a=new dn(g,T,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),c=new dn(g,T,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let R=r===!0&&w.some(C=>C.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&l===null&&(l=new mi(g,T),s===!0&&(l.format=ti,l.type=nr)),o.dispose(),o.depthTexture=R?l:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let C=0;C<w.length;C++){let F=w[C];F.setSize&&F.setSize(g,T),R&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(l)}},this.begin=function(E,g){if(x||E.toneMapping===ei&&w.length===0)return!1;if(_=g,g!==null){let T=g.width,R=g.height;(o.width!==T||o.height!==R)&&this.setSize(T,R)}return v===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=ei,!0},this.hasRenderPass=function(){return v},this.end=function(E){E.toneMapping=p,x=!0;let g=performance.now(),T=(g-I)/1e3;I=g;let R=o,C=a;for(let F=0;F<w.length;F++){let Z=w[F];Z.enabled!==!1&&(Z.render(E,C,R,T),Z.needsSwap!==!1&&(R=C,C=C===a?c:a))}if(m!==E.outputColorSpace||A!==E.toneMapping){m=E.outputColorSpace,A=E.toneMapping,d.defines={},mt.getTransfer(m)===Mt&&(d.defines.SRGB_TRANSFER="");let F=E1[A];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(_),E.render(h,f),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var sd=new cn,od=new mi(1,1),ad=new Ns(1),cd=new Ki,ld=new Nr,ud=new Ds,Bf=[],zf=[],Gf=new Float32Array(16),kf=new Float32Array(9),Vf=new Float32Array(4);function es(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Bf[r];if(s===void 0&&(s=new Float32Array(r),Bf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cc(i,e){let t=zf[e];t===void 0&&(t=new Int32Array(e),zf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function C1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function P1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function D1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;Vf.set(n),i.uniformMatrix2fv(this.addr,!1,Vf),Jt(t,n)}}function N1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),Jt(t,n)}}function U1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;Gf.set(n),i.uniformMatrix4fv(this.addr,!1,Gf),Jt(t,n)}}function F1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function O1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function B1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function G1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function k1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function Pc(i){return i.version===0&&(i.compareFunction=nu,i.needsUpdate=!0),i}function W1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Pc(od):s=sd,t.setTexture2D(e||s,r)}function q1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ld,r)}function X1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Pc(ad):s=ud,t.setTextureCube(e||s,r)}function Y1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||cd,r)}function Z1(i){switch(i){case 5126:return C1;case 35664:return P1;case 35665:return I1;case 35666:return L1;case 35674:return D1;case 35675:return N1;case 35676:return U1;case 5124:case 35670:return F1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return z1;case 5125:return G1;case 36294:return k1;case 36295:return V1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return Y1}}function $1(i,e){i.uniform1fv(this.addr,e)}function J1(i,e){let t=es(e,this.size,2);i.uniform2fv(this.addr,t)}function K1(i,e){let t=es(e,this.size,3);i.uniform3fv(this.addr,t)}function Q1(i,e){let t=es(e,this.size,4);i.uniform4fv(this.addr,t)}function j1(i,e){let t=es(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ex(i,e){let t=es(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tx(i,e){let t=es(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nx(i,e){i.uniform1iv(this.addr,e)}function ix(i,e){i.uniform2iv(this.addr,e)}function rx(i,e){i.uniform3iv(this.addr,e)}function sx(i,e){i.uniform4iv(this.addr,e)}function ox(i,e){i.uniform1uiv(this.addr,e)}function ax(i,e){i.uniform2uiv(this.addr,e)}function cx(i,e){i.uniform3uiv(this.addr,e)}function lx(i,e){i.uniform4uiv(this.addr,e)}function ux(i,e,t){let n=this.cache,r=e.length,s=Cc(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Pc(od):o=sd;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function hx(i,e,t){let n=this.cache,r=e.length,s=Cc(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ld,s[o])}function fx(i,e,t){let n=this.cache,r=e.length,s=Cc(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Pc(ad):o=ud;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function dx(i,e,t){let n=this.cache,r=e.length,s=Cc(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||cd,s[o])}function px(i){switch(i){case 5126:return $1;case 35664:return J1;case 35665:return K1;case 35666:return Q1;case 35674:return j1;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return rx;case 35669:case 35673:return sx;case 5125:return ox;case 36294:return ax;case 36295:return cx;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}var pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z1(t.type)}},mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=px(t.type)}},gu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},hu=/(\w+)(\])?(\[|\.)?/g;function Hf(i,e){i.seq.push(e),i.map[e.id]=e}function mx(i,e,t){let n=i.name,r=n.length;for(hu.lastIndex=0;;){let s=hu.exec(n),o=hu.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Hf(t,l===void 0?new pu(a,i,e):new mu(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new gu(a),Hf(t,d)),t=d}}}var Qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);mx(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Wf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gx=37297,xx=0;function vx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var qf=new at;function _x(i){mt._getMatrix(qf,mt.workingColorSpace,i);let e=`mat3( ${qf.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Ts:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+vx(i.getShaderSource(e),a)}else return s}function yx(i,e){let t=_x(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mx={[Gl]:"Linear",[kl]:"Reinhard",[Vl]:"Cineon",[Hl]:"ACESFilmic",[Js]:"AgX",[ql]:"Neutral",[Wl]:"Custom"};function Sx(i,e){let t=Mx[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ac=new W;function bx(){mt.getLuminanceCoefficients(Ac);let i=Ac.x.toFixed(4),e=Ac.y.toFixed(4),t=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function Ax(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ao(i){return i!==""}function Yf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(i){return i.replace(Ex,Rx)}function Rx(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xu(t)}var Cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(Cx,Px)}function Px(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Jf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ix={[er]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function Lx(i){return Ix[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dx={[Oi]:"ENVMAP_MODE_REFRACTION"};function Nx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ux={[za]:"ENVMAP_BLENDING_MULTIPLY",[lf]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};function Fx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ux[i.combine]||"ENVMAP_BLENDING_NONE"}function Ox(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Lx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Nx(t),d=Fx(t),h=wx(t),f=Ax(s),m=r.createProgram(),A,x,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ao).join(`
`),A.length>0&&(A+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ao).join(`
`),x.length>0&&(x+=`
`)):(A=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),x=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?lt.tonemapping_pars_fragment:"",t.toneMapping!==ei?Sx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,yx("linearToOutputTexel",t.outputColorSpace),bx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ao).join(`
`)),o=xu(o),o=Yf(o,t),o=Zf(o,t),a=xu(a),a=Yf(a,t),a=Zf(a,t),o=$f(o),a=$f(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,A=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,x=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=p+A+o,w=p+x+a,v=Wf(r,r.VERTEX_SHADER,_),I=Wf(r,r.FRAGMENT_SHADER,w);r.attachShader(m,v),r.attachShader(m,I),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function E(C){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(m)||"",Z=r.getShaderInfoLog(v)||"",q=r.getShaderInfoLog(I)||"",$=F.trim(),L=Z.trim(),Y=q.trim(),H=!0,U=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,v,I);else{let G=Xf(r,v,"vertex"),X=Xf(r,I,"fragment");rt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+$+`
`+G+`
`+X)}else $!==""?et("WebGLProgram: Program Info Log:",$):(L===""||Y==="")&&(U=!1);U&&(C.diagnostics={runnable:H,programLog:$,vertexShader:{log:L,prefix:A},fragmentShader:{log:Y,prefix:x}})}r.deleteShader(v),r.deleteShader(I),g=new Qr(r,m),T=Tx(r,m)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,gx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=I,this}var Bx=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _u(e),t.set(e,n)),n}},_u=class{constructor(e){this.id=Bx++,this.code=e,this.usedTimes=0}};function zx(i){return i===Bi||i===io||i===ro}function Gx(i,e,t,n,r,s){let o=new Es,a=new vu,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return c.add(g),g===0?"uv":`uv${g}`}function m(g,T,R,C,F,Z){let q=C.fog,$=F.geometry,L=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=e.get(g.envMap||L,Y),U=h[g.type],G=n.precision;g.precision!==null&&(G=n.getMaxPrecision(g.precision),G!==g.precision&&et("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));let X=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,oe=X!==void 0?X.length:0,le=0;$.morphAttributes.position!==void 0&&(le=1),$.morphAttributes.normal!==void 0&&(le=2),$.morphAttributes.color!==void 0&&(le=3);let ue,B,fe,we;if(U){let Fe=ii[U];ue=Fe.vertexShader,B=Fe.fragmentShader}else{ue=g.vertexShader,B=g.fragmentShader;let Fe=a.getVertexShaderStage(g),tt=a.getFragmentShaderStage(g);a.update(g,Fe,tt),fe=Fe.id,we=tt.id}let Oe=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),z=F.isInstancedMesh===!0,de=F.isBatchedMesh===!0,ne=!!g.map,K=!!g.matcap,Ae=!!H,ee=Ae&&H.isPMREMTexture===!0,re=!!g.aoMap,ye=!!g.lightMap,Te=!!g.bumpMap&&g.wireframe===!1,Me=!!g.normalMap,be=!!g.displacementMap,S=!!g.emissiveMap,D=!!g.metalnessMap,N=!!g.roughnessMap,te=g.anisotropy>0,b=g.clearcoat>0,J=g.diffuseRoughness>0,ae=g.dispersion>0,Ie=g.retroreflectivity>0,xe=g.iridescence>0,ze=g.sheen>0,he=g.transmission>0,Ee=te&&!!g.anisotropyMap,M=b&&!!g.clearcoatMap,y=b&&!!g.clearcoatNormalMap,O=b&&!!g.clearcoatRoughnessMap,se=J&&!!g.diffuseRoughnessMap,j=xe&&!!g.iridescenceMap,Se=xe&&!!g.iridescenceThicknessMap,ve=ze&&!!g.sheenColorMap,ie=ze&&!!g.sheenRoughnessMap,ce=!!g.specularMap,De=!!g.specularColorMap,Be=!!g.specularIntensityMap,V=he&&!!g.transmissionMap,ge=he&&!!g.thicknessMap,Re=!!g.gradientMap,Ue=!!g.alphaMap,Ge=g.alphaTest>0,We=!!g.alphaHash,Qe=!!g.extensions,Ce=ei;g.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let ct=ee?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,He={shaderID:U,shaderType:g.type,shaderName:g.name,vertexShader:ue,fragmentShader:B,defines:g.defines,customVertexShaderID:fe,customFragmentShaderID:we,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:de,batchingColor:de&&F._colorsTexture!==null,instancing:z,instancingColor:z&&F.instanceColor!==null,instancingMorph:z&&F.morphTexture!==null,outputColorSpace:Oe===null?i.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ne,matcap:K,envMap:Ae,envMapMode:Ae&&H.mapping,envMapPMREM:ee,envMapMaxLod:ee?ct.length-1:null,envMapSize:ee?ct[0].width:null,aoMap:re,lightMap:ye,bumpMap:Te,normalMap:Me,displacementMap:be,emissiveMap:S,normalMapObjectSpace:Me&&g.normalMapType===pf,normalMapTangentSpace:Me&&g.normalMapType===so,packedNormalMap:Me&&g.normalMapType===so&&zx(g.normalMap.format),metalnessMap:D,roughnessMap:N,anisotropy:te,anisotropyMap:Ee,clearcoat:b,clearcoatMap:M,clearcoatNormalMap:y,clearcoatRoughnessMap:O,diffuseRoughness:J,diffuseRoughnessMap:se,dispersion:ae,retroreflection:Ie,iridescence:xe,iridescenceMap:j,iridescenceThicknessMap:Se,sheen:ze,sheenColorMap:ve,sheenRoughnessMap:ie,specularMap:ce,specularColorMap:De,specularIntensityMap:Be,transmission:he,transmissionMap:V,thicknessMap:ge,gradientMap:Re,opaque:g.transparent===!1&&g.blending===$r&&g.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Ge,alphaHash:We,combine:g.combine,mapUv:ne&&f(g.map.channel),aoMapUv:re&&f(g.aoMap.channel),lightMapUv:ye&&f(g.lightMap.channel),bumpMapUv:Te&&f(g.bumpMap.channel),normalMapUv:Me&&f(g.normalMap.channel),displacementMapUv:be&&f(g.displacementMap.channel),emissiveMapUv:S&&f(g.emissiveMap.channel),metalnessMapUv:D&&f(g.metalnessMap.channel),roughnessMapUv:N&&f(g.roughnessMap.channel),anisotropyMapUv:Ee&&f(g.anisotropyMap.channel),clearcoatMapUv:M&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(g.sheenRoughnessMap.channel),specularMapUv:ce&&f(g.specularMap.channel),specularColorMapUv:De&&f(g.specularColorMap.channel),specularIntensityMapUv:Be&&f(g.specularIntensityMap.channel),transmissionMapUv:V&&f(g.transmissionMap.channel),thicknessMapUv:ge&&f(g.thicknessMap.channel),alphaMapUv:Ue&&f(g.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Me||te),vertexNormals:!!$.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!$.attributes.uv&&(ne||Ue),fog:!!q,useFog:g.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||$.attributes.normal===void 0&&Me===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Le,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:le,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:ne&&g.map.isVideoTexture===!0&&mt.getTransfer(g.map.colorSpace)===Mt,decodeVideoTextureEmissive:S&&g.emissiveMap.isVideoTexture===!0&&mt.getTransfer(g.emissiveMap.colorSpace)===Mt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===jt,flipSided:g.side===Xt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Qe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&g.extensions.multiDraw===!0||de)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function A(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)T.push(R),T.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(x(T,g),p(T,g)),T.push(g.customProgramCacheKey),T.join()}function x(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function p(g,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function _(g){let T=h[g.type],R;if(T){let C=ii[T];R=If.clone(C.uniforms)}else R=g.uniforms;return R}function w(g,T){let R=u.get(T);return R!==void 0?++R.usedTimes:(R=new Ox(i,T,g,r),l.push(R),u.set(T,R)),R}function v(g){if(--g.usedTimes===0){let T=l.indexOf(g);l[T]=l[l.length-1],l.pop(),u.delete(g.cacheKey),g.destroy()}}function I(g){a.remove(g)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:A,getUniforms:_,acquireProgram:w,releaseProgram:v,releaseShaderCache:I,programs:l,dispose:E}}function kx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Vx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Kf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,m,A,x,p){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:f,material:m,materialVariant:o(h),groupOrder:A,renderOrder:h.renderOrder,z:x,group:p},i[e]=_):(_.id=h.id,_.object=h,_.geometry=f,_.material=m,_.materialVariant=o(h),_.groupOrder=A,_.renderOrder=h.renderOrder,_.z=x,_.group=p),e++,_}function c(h,f,m,A,x,p,_){_.reversedDepth===!0&&(x=-x);let w=a(h,f,m,A,x,p);m.transmission>0?n.push(w):m.transparent===!0?r.push(w):t.push(w)}function l(h,f,m,A,x,p){let _=a(h,f,m,A,x,p);m.transmission>0?n.unshift(_):m.transparent===!0?r.unshift(_):t.unshift(_)}function u(h,f){t.length>1&&t.sort(h||Vx),n.length>1&&n.sort(f||Kf),r.length>1&&r.sort(f||Kf)}function d(){for(let h=e,f=i.length;h<f;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:d,sort:u}}function Hx(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Qf,i.set(n,[o])):r>=s.length?(o=new Qf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Je};break;case"SpotLight":t={position:new W,direction:new W,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function qx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Xx=0;function Yx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zx(i){let e=new Wx,t=qx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new W,s=new st,o=new st;function a(l){let u=0,d=0,h=0,f=0,m=0,A=0,x=0,p=0,_=0,w=0,v=0,I=0,E=0,g=0,T=0,R=0;l.sort(Yx);for(let F=0,Z=l.length;F<Z;F++){let q=l[F],$=q.color,L=q.intensity,Y=q.distance,H=null;if(q.shadow&&q.shadow.map&&(q.shadow.map.texture.format===Bi?H=q.shadow.map.texture:H=q.shadow.map.depthTexture||q.shadow.map.texture),q.isAmbientLight)u+=$.r*L,d+=$.g*L,h+=$.b*L;else if(q.isSunLight){let U=e.get(q);if(U.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let G=q.shadow,X=t.get(q);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=X,n.sunShadowMap[m]=H;let oe=G.getViewportCount();for(let le=0;le<oe;le++)n.sunShadowMatrix[A+le]=G.getMatrix(le),n.sunShadowCascade[A+le]=G._cascadeData[le];A+=oe,m++}n.sun[f]=U,f++}else if(q.isDirectionalLight){let U=e.get(q);if(U.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let G=q.shadow,X=t.get(q);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,n.directionalShadow[x]=X,n.directionalShadowMap[x]=H,n.directionalShadowMatrix[x]=q.shadow.matrix,I++}n.directional[x]=U,x++}else if(q.isSpotLight){let U=e.get(q);U.position.setFromMatrixPosition(q.matrixWorld),U.color.copy($).multiplyScalar(L),U.distance=Y,U.coneCos=Math.cos(q.angle),U.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),U.decay=q.decay,n.spot[_]=U;let G=q.shadow;if(q.map&&(n.spotLightMap[T]=q.map,T++,G.updateMatrices(q),q.castShadow&&R++),n.spotLightMatrix[_]=G.matrix,q.castShadow){let X=t.get(q);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=H,g++}_++}else if(q.isRectAreaLight){let U=e.get(q);U.color.copy($).multiplyScalar(L),U.halfWidth.set(q.width*.5,0,0),U.halfHeight.set(0,q.height*.5,0),n.rectArea[w]=U,w++}else if(q.isPointLight){let U=e.get(q);if(U.color.copy(q.color).multiplyScalar(q.intensity),U.distance=q.distance,U.decay=q.decay,q.castShadow){let G=q.shadow,X=t.get(q);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=q.shadow.matrix,E++}n.point[p]=U,p++}else if(q.isHemisphereLight){let U=e.get(q);U.skyColor.copy(q.color).multiplyScalar(L),U.groundColor.copy(q.groundColor).multiplyScalar(L),n.hemi[v]=U,v++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let C=n.hash;(C.sunLength!==f||C.directionalLength!==x||C.pointLength!==p||C.spotLength!==_||C.rectAreaLength!==w||C.hemiLength!==v||C.numSunShadows!==m||C.numDirectionalShadows!==I||C.numPointShadows!==E||C.numSpotShadows!==g||C.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=x,n.spot.length=_,n.rectArea.length=w,n.point.length=p,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+T-R,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=R,C.sunLength=f,C.directionalLength=x,C.pointLength=p,C.spotLength=_,C.rectAreaLength=w,C.hemiLength=v,C.numSunShadows=m,C.numDirectionalShadows=I,C.numPointShadows=E,C.numSpotShadows=g,C.numSpotMaps=T,n.version=Xx++)}function c(l,u){let d=0,h=0,f=0,m=0,A=0,x=0,p=u.matrixWorldInverse;for(let _=0,w=l.length;_<w;_++){let v=l[_];if(v.isSunLight){let I=n.sun[d];I.direction.setFromMatrixPosition(v.matrixWorld),I.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let I=n.directional[h];I.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(p),h++}else if(v.isSpotLight){let I=n.spot[m];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let I=n.rectArea[A];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(p),o.identity(),s.copy(v.matrixWorld),s.premultiply(p),o.extractRotation(s),I.halfWidth.set(v.width*.5,0,0),I.halfHeight.set(0,v.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),A++}else if(v.isPointLight){let I=n.point[f];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let I=n.hemi[x];I.direction.setFromMatrixPosition(v.matrixWorld),I.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function jf(i){let e=new Zx(i),t=[],n=[],r=[];function s(d){u.camera=d,t.length=0,n.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){n.push(d)}function c(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function $x(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new jf(i),e.set(r,[a])):s>=o.length?(a=new jf(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kx=`uniform sampler2D shadow_pass;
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
}`,Qx=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],jx=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],ed=new st,oo=new W,fu=new W;function ev(i,e,t){let n=new Pi,r=new Pe,s=new Pe,o=new vt,a=new wa,c=new Aa,l={},u=t.maxTextureSize,d={[Fi]:Xt,[Xt]:Fi,[jt]:jt},h=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Jx,fragmentShader:Kx}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new dt;m.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Ye(m,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let p=this.type;this.render=function(E,g,T){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===Hh&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(xi),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let q=p!==this.type;q&&g.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(L=>L.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,L=E.length;$<L;$++){let Y=E[$],H=Y.shadow;if(H===void 0){et("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let U=H.getFrameExtents();r.multiply(U),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/U.x),r.x=s.x*U.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/U.y),r.y=s.y*U.y,H.mapSize.y=s.y));let G=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=G,H.map===null||q===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Zr){if(Y.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new dn(r.x,r.y,{format:Bi,type:Tn,minFilter:Bt,magFilter:Bt,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new mi(r.x,r.y,ln),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=Jn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ut,H.map.depthTexture.magFilter=Ut}else Y.isPointLight?(H.map=new co(r.x),H.map.depthTexture=new Ns(r.x,Wn)):(H.map=new dn(r.x,r.y),H.map.depthTexture=new mi(r.x,r.y,Wn)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=Jn,this.type===er?(H.map.depthTexture.compareFunction=G?tu:eu,H.map.depthTexture.minFilter=Bt,H.map.depthTexture.magFilter=Bt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ut,H.map.depthTexture.magFilter=Ut);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);let X=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,T);let oe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:T.layers;for(let le=0;le<X;le++){let ue=H.getCamera(le);if(Y.isPointLight){let B=H.camera,fe=H.matrix,we=Y.distance||B.far;we!==B.far&&(B.far=we,B.updateProjectionMatrix()),oo.setFromMatrixPosition(Y.matrixWorld),B.position.copy(oo),fu.copy(B.position),fu.add(Qx[le]),B.up.copy(jx[le]),B.lookAt(fu),B.updateMatrixWorld(),fe.makeTranslation(-oo.x,-oo.y,-oo.z),ed.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),H._frustum.setFromProjectionMatrix(ed,B.coordinateSystem,B.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,le),i.clear();else{le===0&&(i.setRenderTarget(H.map),i.clear());let B=H.getViewport(le);o.set(s.x*B.x,s.y*B.y,s.x*B.z,s.y*B.w),Z.viewport(o)}n=H.getFrustum(le),v(g,T,ue,Y,oe,this.type)}H.isPointLightShadow!==!0&&this.type===Zr&&_(H,T),H.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(R,C,F)};function _(E,g){let T=e.update(A);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new dn(r.x,r.y,{format:Bi,type:Tn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,T,h,A,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,T,f,A,null)}function w(E,g,T,R){let C=null,F=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)C=F;else if(C=T.isPointLight===!0?c:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let Z=C.uuid,q=g.uuid,$=l[Z];$===void 0&&($={},l[Z]=$);let L=$[q];L===void 0&&(L=C.clone(),$[q]=L,g.addEventListener("dispose",I)),C=L}if(C.visible=g.visible,C.wireframe=g.wireframe,R===Zr?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:d[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let Z=i.properties.get(C);Z.light=T}return C}function v(E,g,T,R,C,F){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===Zr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let $=e.update(E),L=E.material;if(Array.isArray(L)){let Y=$.groups;for(let H=0,U=Y.length;H<U;H++){let G=Y[H],X=L[G.materialIndex];if(X&&X.visible){let oe=w(E,X,R,F);E.onBeforeShadow(i,E,g,T,$,oe,G),i.renderBufferDirect(T,null,$,oe,E,G),E.onAfterShadow(i,E,g,T,$,oe,G)}}}else if(L.visible){let Y=w(E,L,R,F);E.onBeforeShadow(i,E,g,T,$,Y,null),i.renderBufferDirect(T,null,$,Y,E,null),E.onAfterShadow(i,E,g,T,$,Y,null)}}let q=E.children;for(let $=0,L=q.length;$<L;$++)v(q[$],g,T,R,C,F)}function I(E){E.target.removeEventListener("dispose",I);for(let T in l){let R=l[T],C=E.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function tv(i,e){function t(){let V=!1,ge=new vt,Re=null,Ue=new vt(0,0,0,0);return{setMask:function(Ge){Re!==Ge&&!V&&(i.colorMask(Ge,Ge,Ge,Ge),Re=Ge)},setLocked:function(Ge){V=Ge},setClear:function(Ge,We,Qe,Ce,ct){ct===!0&&(Ge*=Ce,We*=Ce,Qe*=Ce),ge.set(Ge,We,Qe,Ce),Ue.equals(ge)===!1&&(i.clearColor(Ge,We,Qe,Ce),Ue.copy(ge))},reset:function(){V=!1,Re=null,Ue.set(-1,0,0,0)}}}function n(){let V=!1,ge=!1,Re=null,Ue=null,Ge=null;return{setReversed:function(We){if(ge!==We){let Qe=e.get("EXT_clip_control");We?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),ge=We;let Ce=Ge;Ge=null,this.setClear(Ce)}},getReversed:function(){return ge},setTest:function(We){We?Le(i.DEPTH_TEST):z(i.DEPTH_TEST)},setMask:function(We){Re!==We&&!V&&(i.depthMask(We),Re=We)},setFunc:function(We){if(ge&&(We=Af[We]),Ue!==We){switch(We){case sa:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case Cr:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=We}},setLocked:function(We){V=We},setClear:function(We){Ge!==We&&(Ge=We,ge&&(We=1-We),i.clearDepth(We))},reset:function(){V=!1,Re=null,Ue=null,Ge=null,ge=!1}}}function r(){let V=!1,ge=null,Re=null,Ue=null,Ge=null,We=null,Qe=null,Ce=null,ct=null;return{setTest:function(He){V||(He?Le(i.STENCIL_TEST):z(i.STENCIL_TEST))},setMask:function(He){ge!==He&&!V&&(i.stencilMask(He),ge=He)},setFunc:function(He,Fe,tt){(Re!==He||Ue!==Fe||Ge!==tt)&&(i.stencilFunc(He,Fe,tt),Re=He,Ue=Fe,Ge=tt)},setOp:function(He,Fe,tt){(We!==He||Qe!==Fe||Ce!==tt)&&(i.stencilOp(He,Fe,tt),We=He,Qe=Fe,Ce=tt)},setLocked:function(He){V=He},setClear:function(He){ct!==He&&(i.clearStencil(He),ct=He)},reset:function(){V=!1,ge=null,Re=null,Ue=null,Ge=null,We=null,Qe=null,Ce=null,ct=null}}}let s=new t,o=new n,a=new r,c={},l=new WeakMap,u={},d={},h={},f=new WeakMap,m=[],A=null,x=!1,p=null,_=null,w=null,v=null,I=null,E=null,g=null,T=new Je(0,0,0),R=0,C=!1,F=null,Z=null,q=null,$=null,L=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,U=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=U>=1):G.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=U>=2);let X=null,oe={},le=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),B=new vt().fromArray(le),fe=new vt().fromArray(ue);function we(V,ge,Re,Ue){let Ge=new Uint8Array(4),We=i.createTexture();i.bindTexture(V,We),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<Re;Qe++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,Ge):i.texImage2D(ge+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ge);return We}let Oe={};Oe[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Oe[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Oe[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Le(i.DEPTH_TEST),o.setFunc(Cr),Me(!1),be(Ul),Le(i.CULL_FACE),ye(xi);function Le(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function z(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function de(V,ge){return V===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===ge&&h[i.READ_FRAMEBUFFER]===ge?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ge),h[i.DRAW_FRAMEBUFFER]=ge,h[i.READ_FRAMEBUFFER]=ge,!0):h[V]===ge?!1:(i.bindFramebuffer(V,ge),h[V]=ge,!0)}function ne(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),h[V]||null}function K(V,ge){let Re=m,Ue=!1;if(V){Re=f.get(ge),Re===void 0&&(Re=[],f.set(ge,Re));let Ge=V.textures;if(Re.length!==Ge.length||Re[0]!==i.COLOR_ATTACHMENT0){for(let We=0,Qe=Ge.length;We<Qe;We++)Re[We]=i.COLOR_ATTACHMENT0+We;Re.length=Ge.length,Ue=!0}}else Re[0]!==i.BACK&&(Re[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(Re)}function Ae(V){return A!==V?(i.useProgram(V),A=V,!0):!1}let ee={[tr]:i.FUNC_ADD,[qh]:i.FUNC_SUBTRACT,[Xh]:i.FUNC_REVERSE_SUBTRACT};ee[Yh]=i.MIN,ee[Zh]=i.MAX;let re={[$h]:i.ZERO,[Jh]:i.ONE,[Kh]:i.SRC_COLOR,[Bl]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[tf]:i.DST_COLOR,[jh]:i.DST_ALPHA,[Qh]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[nf]:i.ONE_MINUS_DST_COLOR,[ef]:i.ONE_MINUS_DST_ALPHA,[sf]:i.CONSTANT_COLOR,[of]:i.ONE_MINUS_CONSTANT_COLOR,[af]:i.CONSTANT_ALPHA,[cf]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(V,ge,Re,Ue,Ge,We,Qe,Ce,ct,He){if(V===xi){x===!0&&(z(i.BLEND),x=!1);return}if(x===!1&&(Le(i.BLEND),x=!0),V!==Wh){if(V!==p||He!==C){if((_!==tr||I!==tr)&&(i.blendEquation(i.FUNC_ADD),_=tr,I=tr),He)switch(V){case $r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vi:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",V);break}else switch(V){case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fl:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",V);break}w=null,v=null,E=null,g=null,T.set(0,0,0),R=0,p=V,C=He}return}Ge=Ge||ge,We=We||Re,Qe=Qe||Ue,(ge!==_||Ge!==I)&&(i.blendEquationSeparate(ee[ge],ee[Ge]),_=ge,I=Ge),(Re!==w||Ue!==v||We!==E||Qe!==g)&&(i.blendFuncSeparate(re[Re],re[Ue],re[We],re[Qe]),w=Re,v=Ue,E=We,g=Qe),(Ce.equals(T)===!1||ct!==R)&&(i.blendColor(Ce.r,Ce.g,Ce.b,ct),T.copy(Ce),R=ct),p=V,C=!1}function Te(V,ge){V.side===jt?z(i.CULL_FACE):Le(i.CULL_FACE);let Re=V.side===Xt;ge&&(Re=!Re),Me(Re),V.blending===$r&&V.transparent===!1?ye(xi):ye(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let Ue=V.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),D(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Le(i.SAMPLE_ALPHA_TO_COVERAGE):z(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(V){F!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),F=V)}function be(V){V!==kh?(Le(i.CULL_FACE),V!==Z&&(V===Ul?i.cullFace(i.BACK):V===Vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):z(i.CULL_FACE),Z=V}function S(V){V!==q&&(H&&i.lineWidth(V),q=V)}function D(V,ge,Re){V?(Le(i.POLYGON_OFFSET_FILL),($!==ge||L!==Re)&&($=ge,L=Re,o.getReversed()&&(ge=-ge,Re=-Re),i.polygonOffset(ge,Re))):z(i.POLYGON_OFFSET_FILL)}function N(V){V?Le(i.SCISSOR_TEST):z(i.SCISSOR_TEST)}function te(V){V===void 0&&(V=i.TEXTURE0+Y-1),X!==V&&(i.activeTexture(V),X=V)}function b(V,ge,Re){Re===void 0&&(X===null?Re=i.TEXTURE0+Y-1:Re=X);let Ue=oe[Re];Ue===void 0&&(Ue={type:void 0,texture:void 0},oe[Re]=Ue),(Ue.type!==V||Ue.texture!==ge)&&(X!==Re&&(i.activeTexture(Re),X=Re),i.bindTexture(V,ge||Oe[V]),Ue.type=V,Ue.texture=ge)}function J(){let V=oe[X];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ae(){try{i.compressedTexImage2D(...arguments)}catch(V){rt("WebGLState:",V)}}function Ie(){try{i.compressedTexImage3D(...arguments)}catch(V){rt("WebGLState:",V)}}function xe(){try{i.texSubImage2D(...arguments)}catch(V){rt("WebGLState:",V)}}function ze(){try{i.texSubImage3D(...arguments)}catch(V){rt("WebGLState:",V)}}function he(){try{i.compressedTexSubImage2D(...arguments)}catch(V){rt("WebGLState:",V)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(V){rt("WebGLState:",V)}}function M(){try{i.texStorage2D(...arguments)}catch(V){rt("WebGLState:",V)}}function y(){try{i.texStorage3D(...arguments)}catch(V){rt("WebGLState:",V)}}function O(){try{i.texImage2D(...arguments)}catch(V){rt("WebGLState:",V)}}function se(){try{i.texImage3D(...arguments)}catch(V){rt("WebGLState:",V)}}function j(V){return d[V]!==void 0?d[V]:i.getParameter(V)}function Se(V,ge){d[V]!==ge&&(i.pixelStorei(V,ge),d[V]=ge)}function ve(V){B.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),B.copy(V))}function ie(V){fe.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),fe.copy(V))}function ce(V,ge){let Re=l.get(ge);Re===void 0&&(Re=new WeakMap,l.set(ge,Re));let Ue=Re.get(V);Ue===void 0&&(Ue=i.getUniformBlockIndex(ge,V.name),i.uniformBlockBinding(ge,Ue,Ue),Re.set(V,Ue))}function De(V,ge,Re){let Ge=l.get(ge).get(V);c[Ge]!==Re&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ge,Re),c[Ge]=Re)}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},X=null,oe={},h={},c={},f=new WeakMap,m=[],A=null,x=!1,p=null,_=null,w=null,v=null,I=null,E=null,g=null,T=new Je(0,0,0),R=0,C=!1,F=null,Z=null,q=null,$=null,L=null,B.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Le,disable:z,bindFramebuffer:de,getBoundFramebuffer:ne,drawBuffers:K,useProgram:Ae,setBlending:ye,setMaterial:Te,setFlipSided:Me,setCullFace:be,setLineWidth:S,setPolygonOffset:D,setScissorTest:N,activeTexture:te,bindTexture:b,unbindTexture:J,compressedTexImage2D:ae,compressedTexImage3D:Ie,texImage2D:O,texImage3D:se,pixelStorei:Se,getParameter:j,updateUBOMapping:ce,uniformBlockBinding:De,texStorage2D:M,texStorage3D:y,texSubImage2D:xe,texSubImage3D:ze,compressedTexSubImage2D:he,compressedTexSubImage3D:Ee,scissor:ve,viewport:ie,reset:Be}}function nv(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,u=new WeakMap,d=new Set,h,f=new WeakMap,m=new Set,A=new FinalizationRegistry(M=>m.delete(M)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(M,y){return x?new OffscreenCanvas(M,y):Ir("canvas")}function _(M,y,O){let se=1,j=Ee(M);if((j.width>O||j.height>O)&&(se=O/Math.max(j.width,j.height)),se<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let Se=Math.floor(se*j.width),ve=Math.floor(se*j.height);h===void 0&&(h=p(Se,ve));let ie=y?p(Se,ve):h;return ie.width=Se,ie.height=ve,ie.getContext("2d").drawImage(M,0,0,Se,ve),et("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Se+"x"+ve+")."),ie}else return"data"in M&&et("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),M;return M}function w(M){return M.type===ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function v(M){i.generateMipmap(M)}function I(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(M,y,O,se,j,Se=!1){if(M!==null){if(i[M]!==void 0)return i[M];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let ve;se&&(ve=e.get("EXT_texture_norm16"),ve||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=y;if(y===i.RED&&(O===i.FLOAT&&(ie=i.R32F),O===i.HALF_FLOAT&&(ie=i.R16F),O===i.UNSIGNED_BYTE&&(ie=i.R8),O===i.UNSIGNED_SHORT&&ve&&(ie=ve.R16_EXT),O===i.SHORT&&ve&&(ie=ve.R16_SNORM_EXT)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(ie=i.R8UI),O===i.UNSIGNED_SHORT&&(ie=i.R16UI),O===i.UNSIGNED_INT&&(ie=i.R32UI),O===i.BYTE&&(ie=i.R8I),O===i.SHORT&&(ie=i.R16I),O===i.INT&&(ie=i.R32I)),y===i.RG&&(O===i.FLOAT&&(ie=i.RG32F),O===i.HALF_FLOAT&&(ie=i.RG16F),O===i.UNSIGNED_BYTE&&(ie=i.RG8),O===i.UNSIGNED_SHORT&&ve&&(ie=ve.RG16_EXT),O===i.SHORT&&ve&&(ie=ve.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(ie=i.RG8UI),O===i.UNSIGNED_SHORT&&(ie=i.RG16UI),O===i.UNSIGNED_INT&&(ie=i.RG32UI),O===i.BYTE&&(ie=i.RG8I),O===i.SHORT&&(ie=i.RG16I),O===i.INT&&(ie=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),O===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),O===i.UNSIGNED_INT&&(ie=i.RGB32UI),O===i.BYTE&&(ie=i.RGB8I),O===i.SHORT&&(ie=i.RGB16I),O===i.INT&&(ie=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),O===i.UNSIGNED_INT&&(ie=i.RGBA32UI),O===i.BYTE&&(ie=i.RGBA8I),O===i.SHORT&&(ie=i.RGBA16I),O===i.INT&&(ie=i.RGBA32I)),y===i.RGB&&(O===i.UNSIGNED_SHORT&&ve&&(ie=ve.RGB16_EXT),O===i.SHORT&&ve&&(ie=ve.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),y===i.RGBA){let ce=Se?Ts:mt.getTransfer(j);O===i.FLOAT&&(ie=i.RGBA32F),O===i.HALF_FLOAT&&(ie=i.RGBA16F),O===i.UNSIGNED_BYTE&&(ie=ce===Mt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ve&&(ie=ve.RGBA16_EXT),O===i.SHORT&&ve&&(ie=ve.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function g(M,y){let O;return M?y===null||y===Wn||y===nr?O=i.DEPTH24_STENCIL8:y===ln?O=i.DEPTH32F_STENCIL8:y===Jr&&(O=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Wn||y===nr?O=i.DEPTH_COMPONENT24:y===ln?O=i.DEPTH_COMPONENT32F:y===Jr&&(O=i.DEPTH_COMPONENT16),O}function T(M,y){return w(M)===!0||M.isFramebufferTexture&&M.minFilter!==Ut&&M.minFilter!==Bt?Math.log2(Math.max(y.width,y.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?y.mipmaps.length:1}function R(M){let y=new WeakRef(M);n.get(M).__ref=y,m.add(y),A.register(M,y,y)}function C(M){let y=n.get(M).__ref;y!==void 0&&(m.delete(y),A.unregister(y))}function F(M){q(M.target)}function Z(M){$(M.target)}function q(M){M.removeEventListener("dispose",F),C(M),Y(M),M.isVideoTexture&&u.delete(M),M.isHTMLTexture&&d.delete(M)}function $(M){M.removeEventListener("dispose",Z),C(M),U(M)}function L(){for(let M of m){let y=M.deref();y!==void 0&&(y.isRenderTarget===!0?$(y):q(y))}m.clear(),d.clear()}function Y(M){let y=n.get(M);if(y.__webglInit===void 0)return;let O=M.source,se=f.get(O);if(se){let j=se[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&H(M),Object.keys(se).length===0&&f.delete(O)}n.remove(M)}function H(M){let y=n.get(M);i.deleteTexture(y.__webglTexture);let O=M.source,se=f.get(O);delete se[y.__cacheKey],o.memory.textures--}function U(M){let y=n.get(M);y.__depthDisposeCallback&&y.__depthDisposeCallback();let O=M.depthTexture;if(O&&O.renderTarget===M&&q(O),M.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let Se=0;Se<y.__webglFramebuffer[j].length;Se++)i.deleteFramebuffer(y.__webglFramebuffer[j][Se]);else i.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)i.deleteFramebuffer(y.__webglFramebuffer[j]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let se=M.textures;for(let j=0,Se=se.length;j<Se;j++){let ve=n.get(se[j]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(se[j])}n.remove(M)}let G=0;function X(){G=0}function oe(){return G}function le(M){G=M}function ue(){let M=G;return M>=r.maxTextures&&et("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,M}function B(M){let y=[];return y.push(M.wrapS),y.push(M.wrapT),y.push(M.wrapR||0),y.push(M.magFilter),y.push(M.minFilter),y.push(M.anisotropy),y.push(M.internalFormat),y.push(M.format),y.push(M.type),y.push(M.generateMipmaps),y.push(M.mipmapsAutoUpdate),y.push(M.premultiplyAlpha),y.push(M.flipY),y.push(M.unpackAlignment),y.push(M.colorSpace),y.join()}function fe(M,y){let O=n.get(M);if(M.isVideoTexture&&ze(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&O.__version!==M.version){let se=M.image;if(se===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(O,M,y);return}}else M.isExternalTexture&&(O.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function we(M,y){let O=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&O.__version!==M.version){ye(O,M,y);return}else M.isExternalTexture&&(O.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function Oe(M,y){let O=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&O.__version!==M.version){ye(O,M,y);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function Le(M,y){let O=n.get(M);if(M.version>0&&O.__version!==M.version){Te(O,M,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}let z={[Sn]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[an]:i.MIRRORED_REPEAT},de={[Ut]:i.NEAREST,[Ga]:i.NEAREST_MIPMAP_NEAREST,[Yl]:i.NEAREST_MIPMAP_LINEAR,[Bt]:i.LINEAR,[ff]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},ne={[gf]:i.NEVER,[nu]:i.ALWAYS,[xf]:i.LESS,[eu]:i.LEQUAL,[vf]:i.EQUAL,[tu]:i.GEQUAL,[_f]:i.GREATER,[yf]:i.NOTEQUAL};function K(M,y){let O=y.magFilter,se=y.minFilter;if(y.type===ln&&y.format!==Jn&&y.format!==ti&&e.has("OES_texture_float_linear")===!1&&((O!==Ut||se!==Ut&&se!==Ga)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Ut,se=se!==Ut&&se!==Bt&&y.mipmaps.length>0?Ga:Ut),i.texParameteri(M,i.TEXTURE_WRAP_S,z[y.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,z[y.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,z[y.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,de[O]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,de[se]),y.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,ne[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ut||y.minFilter!==Yl&&y.minFilter!==yi||y.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ae(M,y){let O=!1;M.__webglInit===void 0&&(M.__webglInit=!0,y.addEventListener("dispose",F),R(y));let se=y.source,j=f.get(se);j===void 0&&(j={},f.set(se,j));let Se=B(y);if(Se!==M.__cacheKey){j[Se]===void 0&&(j[Se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),j[Se].usedTimes++;let ve=j[M.__cacheKey];ve!==void 0&&(j[M.__cacheKey].usedTimes--,ve.usedTimes===0&&H(y)),M.__cacheKey=Se,M.__webglTexture=j[Se].texture}return O}function ee(M,y,O){return Math.floor(Math.floor(M/O)/y)}function re(M,y,O,se){let Se=M.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,O,se,y.data);else{Se.sort((Be,V)=>Be.start-V.start);let ve=0;for(let Be=1;Be<Se.length;Be++){let V=Se[ve],ge=Se[Be],Re=V.start+V.count,Ue=ee(ge.start,y.width,4),Ge=ee(V.start,y.width,4);ge.start<=Re+1&&Ue===Ge&&ee(ge.start+ge.count-1,y.width,4)===Ue?V.count=Math.max(V.count,ge.start+ge.count-V.start):(++ve,Se[ve]=ge)}Se.length=ve+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),De=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Be=0,V=Se.length;Be<V;Be++){let ge=Se[Be],Re=Math.floor(ge.start/4),Ue=Math.ceil(ge.count/4),Ge=Re%y.width,We=Math.floor(Re/y.width),Qe=Ue,Ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,Ge,We,Qe,Ce,O,se,y.data)}M.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function ye(M,y,O){let se=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(se=i.TEXTURE_3D);let j=Ae(M,y),Se=y.source;t.bindTexture(se,M.__webglTexture,i.TEXTURE0+O);let ve=n.get(Se);if(Se.version!==ve.__version||j===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let Ce=mt.getPrimaries(mt.workingColorSpace),ct=y.colorSpace===Vt?null:mt.getPrimaries(y.colorSpace),He=y.colorSpace===Vt||Ce===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let ce=_(y.image,!1,r.maxTextureSize);ce=he(y,ce);let De=s.convert(y.format,y.colorSpace),Be=s.convert(y.type),V=E(y.internalFormat,De,Be,y.normalized,y.colorSpace,y.isVideoTexture);K(se,y);let ge,Re=y.mipmaps,Ue=y.isVideoTexture!==!0,Ge=ve.__version===void 0||j===!0,We=Se.dataReady,Qe=T(y,ce);if(y.isDepthTexture)V=g(y.format===ti,y.type),Ge&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,V,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,V,ce.width,ce.height,0,De,Be,null));else if(y.isDataTexture)if(Re.length>0){Ue&&Ge&&t.texStorage2D(i.TEXTURE_2D,Qe,V,Re[0].width,Re[0].height);for(let Ce=0,ct=Re.length;Ce<ct;Ce++)ge=Re[Ce],Ue?We&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,ge.width,ge.height,De,Be,ge.data):t.texImage2D(i.TEXTURE_2D,Ce,V,ge.width,ge.height,0,De,Be,ge.data);y.generateMipmaps=!1}else Ue?(Ge&&t.texStorage2D(i.TEXTURE_2D,Qe,V,ce.width,ce.height),We&&re(y,ce,De,Be)):t.texImage2D(i.TEXTURE_2D,0,V,ce.width,ce.height,0,De,Be,ce.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ue&&Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,V,Re[0].width,Re[0].height,ce.depth);for(let Ce=0,ct=Re.length;Ce<ct;Ce++)if(ge=Re[Ce],y.format!==_n)if(De!==null)if(Ue){if(We)if(y.layerUpdates.size>0){let He=uu(ge.width,ge.height,y.format,y.type);for(let Fe of y.layerUpdates){let tt=ge.data.subarray(Fe*He/ge.data.BYTES_PER_ELEMENT,(Fe+1)*He/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,Fe,ge.width,ge.height,1,De,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,ge.width,ge.height,ce.depth,De,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,V,ge.width,ge.height,ce.depth,0,ge.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,ge.width,ge.height,ce.depth,De,Be,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,V,ge.width,ge.height,ce.depth,0,De,Be,ge.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Ue&&Ge&&t.texStorage2D(i.TEXTURE_2D,Qe,V,Re[0].width,Re[0].height);for(let Ce=0,ct=Re.length;Ce<ct;Ce++)ge=Re[Ce],y.format!==_n?De!==null?Ue?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,ge.width,ge.height,De,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,V,ge.width,ge.height,0,ge.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?We&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,ge.width,ge.height,De,Be,ge.data):t.texImage2D(i.TEXTURE_2D,Ce,V,ge.width,ge.height,0,De,Be,ge.data)}else if(y.isDataArrayTexture)if(Ue){if(Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,V,ce.width,ce.height,ce.depth),We)if(y.layerUpdates.size>0){let Ce=uu(ce.width,ce.height,y.format,y.type);for(let ct of y.layerUpdates){let He=ce.data.subarray(ct*Ce/ce.data.BYTES_PER_ELEMENT,(ct+1)*Ce/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,ce.width,ce.height,1,De,Be,He)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,De,Be,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,V,ce.width,ce.height,ce.depth,0,De,Be,ce.data);else if(y.isData3DTexture)Ue?(Ge&&t.texStorage3D(i.TEXTURE_3D,Qe,V,ce.width,ce.height,ce.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,De,Be,ce.data)):t.texImage3D(i.TEXTURE_3D,0,V,ce.width,ce.height,ce.depth,0,De,Be,ce.data);else if(y.isFramebufferTexture){if(Ge)if(Ue)t.texStorage2D(i.TEXTURE_2D,Qe,V,ce.width,ce.height);else{let Ce=ce.width,ct=ce.height;for(let He=0;He<Qe;He++)t.texImage2D(i.TEXTURE_2D,He,V,Ce,ct,0,De,Be,null),Ce>>=1,ct>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ce=i.canvas;if(Ce.getAttribute("content")!=="drawable"&&Ce.setAttribute("content","drawable"),ce.hasAttribute("drawable")||ce.setAttribute("drawable",""),ce.parentNode!==Ce){Ce.appendChild(ce),d.add(y),Ce.onpaint=tt=>{let Ct=tt.changedElements;for(let Yt of d)Ct.includes(Yt.image)&&(Yt.needsUpdate=!0)},Ce.requestPaint();return}let ct;try{ct=Ce.getElementImageDefaultSize(ce)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;Ce.requestPaint();return}let He=Math.ceil(ct.width),Fe=Math.ceil(ct.height);if(He===0||Fe===0)return;(Ge||M.__width!==He||M.__height!==Fe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,He,Fe,0,i.RGBA,i.UNSIGNED_BYTE,null),M.__width=He,M.__height=Fe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ce,{width:He,height:Fe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Ue&&Ge){let Ce=Ee(Re[0]);t.texStorage2D(i.TEXTURE_2D,Qe,V,Ce.width,Ce.height)}for(let Ce=0,ct=Re.length;Ce<ct;Ce++)ge=Re[Ce],Ue?We&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,De,Be,ge):t.texImage2D(i.TEXTURE_2D,Ce,V,De,Be,ge);y.generateMipmaps=!1}else if(Ue){if(Ge){let Ce=Ee(ce);t.texStorage2D(i.TEXTURE_2D,Qe,V,Ce.width,Ce.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,Be,ce)}else t.texImage2D(i.TEXTURE_2D,0,V,De,Be,ce);w(y)&&y.mipmapsAutoUpdate===!0&&v(se),ve.__version=Se.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function Te(M,y,O){if(y.image.length!==6)return;let se=Ae(M,y),j=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+O);let Se=n.get(j);if(j.version!==Se.__version||se===!0){t.activeTexture(i.TEXTURE0+O);let ve=mt.getPrimaries(mt.workingColorSpace),ie=y.colorSpace===Vt?null:mt.getPrimaries(y.colorSpace),ce=y.colorSpace===Vt||ve===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let De=y.isCompressedTexture||y.image[0].isCompressedTexture,Be=y.image[0]&&y.image[0].isDataTexture,V=[];for(let Fe=0;Fe<6;Fe++)!De&&!Be?V[Fe]=_(y.image[Fe],!0,r.maxCubemapSize):V[Fe]=Be?y.image[Fe].image:y.image[Fe],V[Fe]=he(y,V[Fe]);let ge=V[0],Re=s.convert(y.format,y.colorSpace),Ue=s.convert(y.type),Ge=E(y.internalFormat,Re,Ue,y.normalized,y.colorSpace),We=y.isVideoTexture!==!0,Qe=Se.__version===void 0||se===!0,Ce=j.dataReady,ct=T(y,ge);K(i.TEXTURE_CUBE_MAP,y);let He;if(y.isDepthTexture){if(Ge=g(y.format===ti,y.type),Qe)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ge,ge.width,ge.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ge,ge.width,ge.height,0,Re,Ue,null)}else if(De){We&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Ge,ge.width,ge.height);for(let Fe=0;Fe<6;Fe++){He=V[Fe].mipmaps;for(let tt=0;tt<He.length;tt++){let Ct=He[tt];y.format!==_n?Re!==null?We?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt,0,0,Ct.width,Ct.height,Re,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt,Ge,Ct.width,Ct.height,0,Ct.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt,0,0,Ct.width,Ct.height,Re,Ue,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt,Ge,Ct.width,Ct.height,0,Re,Ue,Ct.data)}}}else{if(He=y.mipmaps,We&&Qe){He.length>0&&ct++;let Fe=Ee(V[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Ge,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(Be){We?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,V[Fe].width,V[Fe].height,Re,Ue,V[Fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ge,V[Fe].width,V[Fe].height,0,Re,Ue,V[Fe].data);for(let tt=0;tt<He.length;tt++){let Yt=He[tt].image[Fe].image;We?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt+1,0,0,Yt.width,Yt.height,Re,Ue,Yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt+1,Ge,Yt.width,Yt.height,0,Re,Ue,Yt.data)}}else{We?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Re,Ue,V[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ge,Re,Ue,V[Fe]);for(let tt=0;tt<He.length;tt++){let Ct=He[tt];We?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt+1,0,0,Re,Ue,Ct.image[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,tt+1,Ge,Re,Ue,Ct.image[Fe])}}}w(y)&&y.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Se.__version=j.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function Me(M,y,O,se,j,Se){let ve=s.convert(O.format,O.colorSpace),ie=s.convert(O.type),ce=E(O.internalFormat,ve,ie,O.normalized,O.colorSpace),De=n.get(y),Be=n.get(O);if(Be.__renderTarget=y,!De.__hasExternalTextures){let V=Math.max(1,y.width>>Se),ge=Math.max(1,y.height>>Se);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,Se,ce,V,ge,y.depth,0,ve,ie,null):t.texImage2D(j,Se,ce,V,ge,0,ve,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),xe(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,j,Be.__webglTexture,0,Ie(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,j,Be.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(M,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,M),y.depthBuffer){let se=y.depthTexture,j=se&&se.isDepthTexture?se.type:null,Se=g(y.stencilBuffer,j),ve=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(y),Se,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(y),Se,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Se,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,M)}else{let se=y.textures;for(let j=0;j<se.length;j++){let Se=se[j],ve=s.convert(Se.format,Se.colorSpace),ie=s.convert(Se.type),ce=E(Se.internalFormat,ve,ie,Se.normalized,Se.colorSpace);xe(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(y),ce,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(y),ce,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ce,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function S(M,y,O){let se=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(y.depthTexture);j.__renderTarget=y;let Se=se?y.depthTexture.image[0]:y.depthTexture.image;(!j.__webglTexture||Se.width!==y.width||Se.height!==y.height)&&(Se.width=y.width,Se.height=y.height,y.depthTexture.needsUpdate=!0),se?Le(y.depthTexture,0):fe(y.depthTexture,0);let ve=j.__webglTexture,ie=Ie(y),ce=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,De=y.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Jn)xe(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,ce,ve,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,De,ce,ve,0);else if(y.depthTexture.format===ti)xe(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,ce,ve,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,De,ce,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function D(M){let y=n.get(M),O=M.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==M.depthTexture){let se=M.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),se){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,se.removeEventListener("dispose",j)};se.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=se}if(M.depthTexture&&!y.__autoAllocateDepthBuffer)if(O)for(let se=0;se<6;se++)S(y.__webglFramebuffer[se],M,se);else M.texture.mipmaps.length>0?S(y.__webglFramebuffer[0],M,0):S(y.__webglFramebuffer,M,0);else if(O){y.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[se]),y.__webglDepthbuffer[se]===void 0)y.__webglDepthbuffer[se]=i.createRenderbuffer(),be(y.__webglDepthbuffer[se],M,!1);else{let j=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=y.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Se)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),be(y.__webglDepthbuffer,M,!1);else{let j=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function N(M,y,O){let se=n.get(M);y!==void 0&&Me(se.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&D(M)}function te(M){let y=M.texture,O=n.get(M),se=n.get(y);M.addEventListener("dispose",Z),R(M);let j=M.textures,Se=M.isWebGLCubeRenderTarget===!0,ve=j.length>1;if(ve||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=y.version,o.memory.textures++),Se){O.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(y.mipmaps.length>0){O.__webglFramebuffer[ie]=[];for(let ce=0;ce<y.mipmaps.length;ce++)O.__webglFramebuffer[ie][ce]=i.createFramebuffer()}else O.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(y.mipmaps.length>0){O.__webglFramebuffer=[];for(let ie=0;ie<y.mipmaps.length;ie++)O.__webglFramebuffer[ie]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ie=0,ce=j.length;ie<ce;ie++){let De=n.get(j[ie]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),o.memory.textures++)}if(M.samples>0&&xe(M)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ie=0;ie<j.length;ie++){let ce=j[ie];O.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ie]);let De=s.convert(ce.format,ce.colorSpace),Be=s.convert(ce.type),V=E(ce.internalFormat,De,Be,ce.normalized,ce.colorSpace,M.isXRRenderTarget===!0),ge=Ie(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,V,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,O.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),be(O.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),K(i.TEXTURE_CUBE_MAP,y);for(let ie=0;ie<6;ie++)if(y.mipmaps.length>0)for(let ce=0;ce<y.mipmaps.length;ce++)Me(O.__webglFramebuffer[ie][ce],M,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ce);else Me(O.__webglFramebuffer[ie],M,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);w(y)?v(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ie=0,ce=j.length;ie<ce;ie++){let De=j[ie],Be=n.get(De),V=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(V=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,Be.__webglTexture),K(V,De),Me(O.__webglFramebuffer,M,De,i.COLOR_ATTACHMENT0+ie,V,0),w(De)&&v(V)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(ie=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,se.__webglTexture),K(ie,y),y.mipmaps.length>0)for(let ce=0;ce<y.mipmaps.length;ce++)Me(O.__webglFramebuffer[ce],M,y,i.COLOR_ATTACHMENT0,ie,ce);else Me(O.__webglFramebuffer,M,y,i.COLOR_ATTACHMENT0,ie,0);w(y)?v(ie):y.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&D(M)}function b(M){let y=M.textures;for(let O=0,se=y.length;O<se;O++){let j=y[O];if(w(j)&&j.mipmapsAutoUpdate===!0){let Se=I(M),ve=n.get(j).__webglTexture;t.bindTexture(Se,ve),v(Se),t.unbindTexture()}}}let J=[];function ae(M){if(M.samples>0){if(xe(M)===!1){let y=M.textures,O=M.width,se=M.height,j=i.COLOR_BUFFER_BIT,Se=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(M),ie=y.length>1;if(ie)for(let De=0;De<y.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let De=0;De<y.length;De++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[De]);let Be=n.get(y[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,O,se,0,0,O,se,j,i.NEAREST),c===!0&&(J.length=0,J.push(i.COLOR_ATTACHMENT0+De),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&J.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let De=0;De<y.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,ve.__webglColorRenderbuffer[De]);let Be=n.get(y[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&c){let y=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ie(M){return Math.min(r.maxSamples,M.samples)}function xe(M){let y=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ze(M){let y=o.render.frame;u.get(M)!==y&&(u.set(M,y),M.update())}function he(M,y){let O=M.colorSpace,se=M.format,j=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||O!==As&&O!==Vt&&(mt.getTransfer(O)===Mt?(se!==_n||j!==en)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",O)),y}function Ee(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=ue,this.resetTextureUnits=X,this.getTextureUnits=oe,this.setTextureUnits=le,this.setTexture2D=fe,this.setTexture2DArray=we,this.setTexture3D=Oe,this.setTextureCube=Le,this.rebindTextures=N,this.setupRenderTarget=te,this.updateRenderTargetMipmap=b,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=D,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=xe,this.dispose=L}function iv(i,e){function t(n,r=Vt){let s,o=mt.getTransfer(r);if(n===en)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zl)return i.BYTE;if(n===$l)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===ka)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===Ql)return i.ALPHA;if(n===jl)return i.RGB;if(n===_n)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===Kr)return i.RED;if(n===Wa)return i.RED_INTEGER;if(n===Bi)return i.RG;if(n===qa)return i.RG_INTEGER;if(n===Xa)return i.RGBA_INTEGER;if(n===js||n===eo||n===to||n===no)if(o===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===js)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===js)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Za||n===$a||n===Ja)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ya)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===Qa||n===ja||n===ec||n===tc||n===io||n===nc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ka||n===Qa)return o===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ja)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===ec)return s.COMPRESSED_R11_EAC;if(n===tc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===io)return s.COMPRESSED_RG11_EAC;if(n===nc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ic||n===rc||n===sc||n===oc||n===ac||n===cc||n===lc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc||n===gc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ic)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===vc||n===_c)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===xc)return o===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===Mc||n===ro||n===Sc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===yc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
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

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Us(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:rv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new St(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mu=class extends Kn{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,m=null,A=typeof XRWebGLBinding<"u",x=new yu,p={},_=t.getContextAttributes(),w=null,v=null,I=[],E=[],g=new Pe,T=null,R=null,C=new fn;C.viewport=new vt;let F=new fn;F.viewport=new vt;let Z=[C,F],q=new Ba,$=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let fe=I[B];return fe===void 0&&(fe=new Ur,I[B]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(B){let fe=I[B];return fe===void 0&&(fe=new Ur,I[B]=fe),fe.getGripSpace()},this.getHand=function(B){let fe=I[B];return fe===void 0&&(fe=new Ur,I[B]=fe),fe.getHandSpace()};function Y(B){let fe=E.indexOf(B.inputSource);if(fe===-1)return;let we=I[fe];we!==void 0&&(we.update(B.inputSource,B.frame,l||o),we.dispatchEvent({type:B.type,data:B.inputSource}))}function H(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",U);for(let B=0;B<I.length;B++){let fe=E[B];fe!==null&&(E[B]=null,I[B].disconnect(fe))}$=null,L=null,x.reset();for(let B in p)delete p[B];if(e.setRenderTarget(w),f=null,h=null,d=null,r=null,v=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(g.width,g.height,!1),R!==null){let B=R.camera;B.fov=R.fov,B.zoom=R.zoom,B.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&A&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(B){if(r=B,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",H),r.addEventListener("inputsourceschange",U),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(g),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Oe=null,Le=null;_.depth&&(Le=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=_.stencil?ti:Jn,Oe=_.stencil?nr:Wn);let z={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(z),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new dn(h.textureWidth,h.textureHeight,{format:_n,type:en,depthTexture:new mi(h.textureWidth,h.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let we={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,we),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new dn(f.framebufferWidth,f.framebufferHeight,{format:_n,type:en,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(B){for(let fe=0;fe<B.removed.length;fe++){let we=B.removed[fe],Oe=E.indexOf(we);Oe>=0&&(E[Oe]=null,I[Oe].disconnect(we))}for(let fe=0;fe<B.added.length;fe++){let we=B.added[fe],Oe=E.indexOf(we);if(Oe===-1){for(let z=0;z<I.length;z++)if(z>=E.length){E.push(we),Oe=z;break}else if(E[z]===null){E[z]=we,Oe=z;break}if(Oe===-1)break}let Le=I[Oe];Le&&Le.connect(we)}}function G(B,fe){fe===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(fe.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(r===null)return;let fe=B.near,we=B.far;x.texture!==null&&(x.depthNear>0&&(fe=x.depthNear),x.depthFar>0&&(we=x.depthFar)),q.near=F.near=C.near=fe,q.far=F.far=C.far=we,($!==q.near||L!==q.far)&&(r.updateRenderState({depthNear:q.near,depthFar:q.far}),$=q.near,L=q.far),q.layers.mask=B.layers.mask|6,C.layers.mask=q.layers.mask&-5,F.layers.mask=q.layers.mask&-3;let Oe=B.parent,Le=q.cameras;G(q,Oe);for(let z=0;z<Le.length;z++)G(Le[z],Oe);q.projectionMatrix.copy(C.projectionMatrix),q.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&B.isPerspectiveCamera&&(R={camera:B,fov:B.fov,zoom:B.zoom}),X(B,q,Oe)};function X(B,fe,we){we===null?B.matrix.copy(fe.matrixWorld):(B.matrix.copy(we.matrixWorld),B.matrix.invert(),B.matrix.multiply(fe.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(fe.projectionMatrix),B.projectionMatrixInverse.copy(fe.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=da*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(B){c=B,h!==null&&(h.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(q)},this.getCameraTexture=function(B){return p[B]};let oe=null;function le(B,fe){if(u=fe.getViewerPose(l||o),m=fe,u!==null){let we=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Oe=!1;we.length!==q.cameras.length&&(q.cameras.length=0,Oe=!0);for(let ne=0;ne<we.length;ne++){let K=we[ne],Ae=null;if(f!==null)Ae=f.getViewport(K);else{let re=d.getViewSubImage(h,K);Ae=re.viewport,ne===0&&(e.setRenderTargetTextures(v,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(v))}let ee=Z[ne];ee===void 0&&(ee=new fn,ee.layers.enable(ne),ee.viewport=new vt,Z[ne]=ee),ee.matrix.fromArray(K.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(K.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),ne===0&&(q.matrix.copy(ee.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Oe===!0&&q.cameras.push(ee)}let Le=r.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&A){d=n.getBinding();let ne=d.getDepthInformation(we[0]);ne&&ne.isValid&&ne.texture&&x.init(ne,r.renderState)}if(Le&&Le.includes("camera-access")&&A){e.state.unbindTexture(),d=n.getBinding();for(let ne=0;ne<we.length;ne++){let K=we[ne].camera;if(K){let Ae=p[K];Ae||(Ae=new Us,p[K]=Ae);let ee=d.getCameraImage(K);Ae.sourceTexture=ee}}}}for(let we=0;we<I.length;we++){let Oe=E[we],Le=I[we];Oe!==null&&Le!==void 0&&Le.update(Oe,fe,l||o)}oe&&oe(B,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),m=null}let ue=new td;ue.setAnimationLoop(le),this.setAnimationLoop=function(B){oe=B},this.dispose=function(){}}},ov=new st,hd=new at;hd.set(-1,0,0,0,1,0,0,0,1);function av(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,au(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function r(x,p,_,w,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(x,p):p.isMeshLambertMaterial?(s(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(x,p),d(x,p)):p.isMeshPhongMaterial?(s(x,p),u(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(x,p),h(x,p),p.isMeshPhysicalMaterial&&f(x,p,v)):p.isMeshMatcapMaterial?(s(x,p),m(x,p)):p.isMeshDepthMaterial?s(x,p):p.isMeshDistanceMaterial?(s(x,p),A(x,p)):p.isMeshNormalMaterial?s(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,_,w):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Xt&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Xt&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let _=e.get(p),w=_.envMap,v=_.envMapRotation;w&&(x.envMap.value=w,x.envMapRotation.value.setFromMatrix4(ov.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(hd),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,_,w){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*_,x.scale.value=w*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function d(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function h(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,_){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function A(x,p){let _=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function cv(i,e,t,n){let r={},s={};function o(_,w){let v=w.program;n.uniformBlockBinding(_,v,r[_.id])}function a(_,w){let v=r[_.id];v===void 0&&(m(_),v=c(_),r[_.id]=v,_.addEventListener("dispose",x));let I=w.program;n.updateUBOMapping(_,I);let E=e.render.frame;s[_.id]!==E&&(l(_),s[_.id]=E)}function c(_){let w=i.createBuffer(),v=_.__size,I=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,v,I),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(_){let w=r[_.id],v=_.uniforms,I=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,g=v.length;E<g;E++){let T=v[E];if(Array.isArray(T))for(let R=0,C=T.length;R<C;R++)u(T[R],E,R,I);else u(T,E,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,w,v,I){if(h(_,w,v,I)===!0){let E=_.__offset,g=_.value;if(Array.isArray(g)){let T=0;for(let R=0;R<g.length;R++){let C=g[R],F=A(C,!0);d(C,_.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function d(_,w,v){typeof _=="number"||typeof _=="boolean"?w[v]=_:_.isMatrix3?(w[v]=_.elements[0],w[v+1]=_.elements[1],w[v+2]=_.elements[2],w[v+3]=0,w[v+4]=_.elements[3],w[v+5]=_.elements[4],w[v+6]=_.elements[5],w[v+7]=0,w[v+8]=_.elements[6],w[v+9]=_.elements[7],w[v+10]=_.elements[8],w[v+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-v),v):_.toArray(w,v)}function h(_,w,v,I){let E=_.value,g=w+"_"+v;if(Array.isArray(E)){I[g]===void 0&&(I[g]=[]);let T=I[g],R=!1;for(let C=0;C<E.length;C++)f(E[C],T,C)===!0&&(R=!0);return R}return f(E,I,g)}function f(_,w,v){if(w[v]===void 0)return typeof _=="number"||typeof _=="boolean"?w[v]=_:ArrayBuffer.isView(_)?w[v]=_.slice():w[v]=_.clone(),!0;{let I=w[v];if(typeof _=="number"||typeof _=="boolean"){if(I!==_)return w[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(I.equals(_)===!1)return I.copy(_),!0}}return!1}function m(_){let w=_.uniforms,v=0,I=16;for(let g=0,T=w.length;g<T;g++){let R=Array.isArray(w[g])?w[g]:[w[g]];for(let C=0,F=R.length;C<F;C++){let Z=R[C],q=Array.isArray(Z.value)?Z.value:[Z.value],$=Array.isArray(w[g])||Array.isArray(Z.value),L=v;for(let H=0,U=q.length;H<U;H++){let G=q[H],X=A(G,$),oe=v%I,le=oe%X.boundary,ue=oe+le;v+=le,ue!==0&&I-ue<X.storage&&(v+=I-ue),H===0&&(L=v),v+=X.storage}let Y=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new Y((v-L)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=L}}let E=v%I;return E>0&&(v+=I-E),_.__size=v,_.__cache={},this}function A(_,w){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):et("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function x(_){let w=_.target;w.removeEventListener("dispose",x),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function p(){for(let _ in r)i.deleteBuffer(r[_]);r={},s={}}return{bind:o,update:a,dispose:p}}var lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function uv(){return ni===null&&(ni=new Gr(lv,16,16,Bi,Tn),ni.name="DFG_LUT",ni.minFilter=Bt,ni.magFilter=Bt,ni.wrapS=Pn,ni.wrapT=Pn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Rc=class{constructor(e={}){let{canvas:t=Sf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=en}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let A=f,x=new Set([Xa,qa,Wa]),p=new Set([en,Wn,Jr,nr,Va,Ha]),_=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,E=null,g=[],T=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,Z=null,q=null,$=null,L=null;this._outputColorSpace=Lt;let Y=0,H=0,U=null,G=-1,X=null,oe=new vt,le=new vt,ue=null,B=new Je(0),fe=0,we=t.width,Oe=t.height,Le=1,z=null,de=null,ne=new vt(0,0,we,Oe),K=new vt(0,0,we,Oe),Ae=!1,ee=new Pi,re=new ga,ye=!1,Te=!1,Me=new st,be=new W,S=new vt,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N=!1;function te(){return U===null?Le:1}let b=n;function J(P,Q){return t.getContext(P,Q)}let ae,Ie,xe,ze,he,Ee,M,y,O,se,j,Se,ve,ie,ce,De,Be,V,ge,Re,Ue,Ge,We;try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),b===null){let Q="webgl2";if(b=J(Q,P),b===null)throw J(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(P){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),rt("WebGLRenderer: "+P.message),P}function Qe(){ae=new M1(b),ae.init(),Ue=new iv(b,ae),Ie=new u1(b,ae,e,Ue),xe=new tv(b,ae),Ie.reversedDepthBuffer&&h&&xe.buffers.depth.setReversed(!0),q=b.createFramebuffer(),$=b.createFramebuffer(),L=b.createFramebuffer(),ze=new w1(b),he=new kx,Ee=new nv(b,ae,xe,he,Ie,Ue,ze),M=new y1(C),y=new bm(b),Ge=new c1(b,y),O=new S1(b,y,ze,Ge),se=new T1(b,O,y,Ge,ze),V=new A1(b,Ie,Ee),ce=new h1(he),j=new Gx(C,M,ae,Ie,Ge,ce),Se=new av(C,he),ve=new Hx,ie=new $x(ae),Be=new a1(C,M,xe,se,m,c),De=new ev(C,se,Ie),We=new cv(b,ze,Ie,xe),ge=new l1(b,ae,ze),Re=new b1(b,ae,ze),ze.programs=j.programs,C.capabilities=Ie,C.extensions=ae,C.properties=he,C.renderLists=ve,C.shadowMap=De,C.state=xe,C.info=ze}A!==en&&(R=new R1(A,t.width,t.height,a,r,s));let Ce=new Mu(C,b);this.xr=Ce,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let P=ae.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ae.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(P){P===void 0||P===Le||(Le=P,this.setSize(we,Oe,!1))},this.getSize=function(P){return P.set(we,Oe)},this.setSize=function(P,Q,_e=!0){if(Ce.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}we=P,Oe=Q,t.width=Math.floor(P*Le),t.height=Math.floor(Q*Le),_e===!0&&(t.style.width=P+"px",t.style.height=Q+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,P,Q)},this.getDrawingBufferSize=function(P){return P.set(we*Le,Oe*Le).floor()},this.setDrawingBufferSize=function(P,Q,_e){we=P,Oe=Q,Le=_e,t.width=Math.floor(P*_e),t.height=Math.floor(Q*_e),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,P,Q)},this.setEffects=function(P){if(A===en){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let Q=0;Q<P.length;Q++)if(P[Q].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(oe)},this.getViewport=function(P){return P.copy(ne)},this.setViewport=function(P,Q,_e,pe){P.isVector4?ne.set(P.x,P.y,P.z,P.w):ne.set(P,Q,_e,pe),xe.viewport(oe.copy(ne).multiplyScalar(te()).round())},this.getScissor=function(P){return P.copy(K)},this.setScissor=function(P,Q,_e,pe){P.isVector4?K.set(P.x,P.y,P.z,P.w):K.set(P,Q,_e,pe),xe.scissor(le.copy(K).multiplyScalar(te()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(P){xe.setScissorTest(Ae=P)},this.setOpaqueSort=function(P){z=P},this.setTransparentSort=function(P){de=P},this.getClearColor=function(P){return P.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(P=!0,Q=!0,_e=!0){let pe=0;if(P){let me=!1;if(U!==null){let ke=U.texture.format;me=x.has(ke)}if(me){let ke=U.texture.type,Ze=p.has(ke),Ve=Be.getClearColor(),Xe=Be.getClearAlpha(),je=Ve.r,ot=Ve.g,pt=Ve.b;Ze?(_[0]=je,_[1]=ot,_[2]=pt,_[3]=Xe,b.clearBufferuiv(b.COLOR,0,_)):(w[0]=je,w[1]=ot,w[2]=pt,w[3]=Xe,b.clearBufferiv(b.COLOR,0,w))}else pe|=b.COLOR_BUFFER_BIT}Q&&(pe|=b.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_e&&(pe|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),pe!==0&&b.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),Z=P},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),R!==null&&R.dispose(),Be.dispose(),ve.dispose(),ie.dispose(),Ee.dispose(),he.dispose(),M.dispose(),se.dispose(),O.dispose(),Ge.dispose(),We.dispose(),j.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",Hu),Ce.removeEventListener("sessionend",Wu),Vi.stop()};function ct(P){P.preventDefault(),ru("WebGLRenderer: Context Lost."),F=!0}function He(){ru("WebGLRenderer: Context Restored."),F=!1;let P=ze.autoReset,Q=De.enabled,_e=De.autoUpdate,pe=De.needsUpdate,me=De.type;Qe(),ze.autoReset=P,De.enabled=Q,De.autoUpdate=_e,De.needsUpdate=pe,De.type=me}function Fe(P){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function tt(P){let Q=P.target;Q.removeEventListener("dispose",tt),Ct(Q)}function Ct(P){Yt(P),he.remove(P)}function Yt(P){let Q=he.get(P).programs;Q!==void 0&&(Q.forEach(function(_e){j.releaseProgram(_e)}),(P.isShaderMaterial||P.isNodeMaterial)&&j.releaseShaderCache(P))}this.renderBufferDirect=function(P,Q,_e,pe,me,ke){Q===null&&(Q=D);let Ze=me.isMesh&&me.matrixWorld.determinantAffine()<0,Ve=Kd(P,Q,_e,pe,me);xe.setMaterial(pe,Ze);let Xe=_e.index,je=1;if(pe.wireframe===!0){if(Xe=O.getWireframeAttribute(_e),Xe===void 0)return;je=2}let ot=_e.drawRange,pt=_e.attributes.position,Ke=ot.start*je,ft=(ot.start+ot.count)*je;ke!==null&&(Ke=Math.max(Ke,ke.start*je),ft=Math.min(ft,(ke.start+ke.count)*je)),Xe!==null?(Ke=Math.max(Ke,0),ft=Math.min(ft,Xe.count)):pt!=null&&(Ke=Math.max(Ke,0),ft=Math.min(ft,pt.count));let Ot=ft-Ke;if(Ot<0||Ot===1/0)return;Ge.setup(me,pe,Ve,_e,Xe);let Rt,At=ge;if(Xe!==null&&(Rt=y.get(Xe),At=Re,At.setIndex(Rt)),me.isMesh)pe.wireframe===!0?(xe.setLineWidth(pe.wireframeLinewidth*te()),At.setMode(b.LINES)):At.setMode(b.TRIANGLES);else if(me.isLine){let nn=pe.linewidth;nn===void 0&&(nn=1),xe.setLineWidth(nn*te()),me.isLineSegments?At.setMode(b.LINES):me.isLineLoop?At.setMode(b.LINE_LOOP):At.setMode(b.LINE_STRIP)}else me.isPoints?At.setMode(b.POINTS):me.isSprite&&At.setMode(b.TRIANGLES);if(me.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))At.renderMultiDraw(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount);else{let nn=me._multiDrawStarts,$e=me._multiDrawCounts,hn=me._multiDrawCount,_t=Xe?y.get(Xe).bytesPerElement:1,Hi=he.get(pe).currentProgram.getUniforms();for(let rn=0;rn<hn;rn++)Hi.setValue(b,"_gl_DrawID",rn),At.render(nn[rn]/_t,$e[rn])}else if(me.isInstancedMesh)At.renderInstances(Ke,Ot,me.count);else if(_e.isInstancedBufferGeometry){let nn=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,$e=Math.min(_e.instanceCount,nn);At.renderInstances(Ke,Ot,$e)}else At.render(Ke,Ot)};function Vu(P,Q,_e,pe){Z!==null&&P.isNodeMaterial&&Z.setObject(pe,P),ye===!0&&ce.setState(P,_e,!1),P.transparent===!0&&P.side===jt&&P.forceSinglePass===!1?(P.side=Xt,P.needsUpdate=!0,fs(P,Q,pe),P.side=Fi,P.needsUpdate=!0,fs(P,Q,pe),P.side=jt):fs(P,Q,pe)}this.compile=function(P,Q,_e=null){_e===null&&(_e=P),Z!==null&&Z.renderStart(P,Q,_e),E=ie.get(_e),E.init(Q),T.push(E),_e.traverseVisible(function(me){me.isLight&&me.layers.test(Q.layers)&&(E.pushLight(me),me.castShadow&&E.pushShadow(me))}),P!==_e&&P.traverseVisible(function(me){me.isLight&&me.layers.test(Q.layers)&&(E.pushLight(me),me.castShadow&&E.pushShadow(me))}),E.setupLights(),Z!==null&&Z.updateLights(E.state.lightsArray),Te=this.localClippingEnabled,ye=ce.init(this.clippingPlanes,Te),ye===!0&&ce.setGlobalState(this.clippingPlanes,Q),Z!==null&&De.render(E.state.shadowsArray,_e,Q);let pe=new Set;return P.traverse(function(me){if(!(me.isMesh||me.isPoints||me.isLine||me.isSprite))return;let ke=me.material;if(ke)if(Array.isArray(ke))for(let Ze=0;Ze<ke.length;Ze++){let Ve=ke[Ze];Vu(Ve,_e,Q,me),pe.add(Ve)}else Vu(ke,_e,Q,me),pe.add(ke)}),E=T.pop(),Z!==null&&Z.renderEnd(),pe},this.compileAsync=function(P,Q,_e=null){let pe=this.compile(P,Q,_e);return new Promise(me=>{function ke(){if(pe.forEach(function(Ze){let Xe=he.get(Ze).currentProgram;(Xe===void 0||Xe.isReady())&&pe.delete(Ze)}),pe.size===0){me(P);return}setTimeout(ke,10)}ae.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let Xc=null;function $d(P){Xc&&Xc(P)}function Hu(){Vi.stop()}function Wu(){Vi.start()}let Vi=new td;Vi.setAnimationLoop($d),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(P){Xc=P,Ce.setAnimationLoop(P),P===null?Vi.stop():Vi.start()},Ce.addEventListener("sessionstart",Hu),Ce.addEventListener("sessionend",Wu),this.render=function(P,Q){if(Q!==void 0&&Q.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;Z!==null&&Z.renderStart(P,Q);let _e=Ce.enabled===!0&&Ce.isPresenting===!0,pe=R!==null&&(U===null||_e)&&R.begin(C,U);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(Q),Q=Ce.getCamera()),P.isScene===!0&&P.onBeforeRender(C,P,Q,U),E=ie.get(P,T.length),E.init(Q),E.state.textureUnits=Ee.getTextureUnits(),T.push(E),Me.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?re.setFromArrayCamera(Q):ee.setFromProjectionMatrix(Me,In,Q.reversedDepth),Te=this.localClippingEnabled,ye=ce.init(this.clippingPlanes,Te),I=ve.get(P,g.length),I.init(),g.push(I),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let Ze=C.xr.getDepthSensingMesh();Ze!==null&&Yc(Ze,Q,-1/0,C.sortObjects)}Yc(P,Q,0,C.sortObjects),I.finish(),Z!==null&&Z.updateLights(E.state.lightsArray),C.sortObjects===!0&&I.sort(z,de),N=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,N&&Be.addToRenderList(I,P),this.info.autoReset===!0&&this.info.reset(),ye===!0&&ce.beginShadows();let me=E.state.shadowsArray;if(De.render(me,P,Q),ye===!0&&ce.endShadows(),(pe&&R.hasRenderPass())===!1){let Ze=I.opaque,Ve=I.transmissive;if(E.setupLights(),Q.isArrayCamera){let Xe=Q.cameras;if(Ve.length>0)for(let je=0,ot=Xe.length;je<ot;je++){let pt=Xe[je];Xu(Ze,Ve,P,pt)}N&&Be.render(P);for(let je=0,ot=Xe.length;je<ot;je++){let pt=Xe[je];qu(I,P,pt,pt.viewport)}}else Ve.length>0&&Xu(Ze,Ve,P,Q),N&&Be.render(P),qu(I,P,Q)}U!==null&&H===0&&(Ee.updateMultisampleRenderTarget(U),Ee.updateRenderTargetMipmap(U)),pe&&R.end(C),P.isScene===!0&&P.onAfterRender(C,P,Q),Ge.resetDefaultState(),G=-1,X=null,T.pop(),T.length>0?(E=T[T.length-1],Ee.setTextureUnits(E.state.textureUnits),ye===!0&&ce.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?I=g[g.length-1]:I=null,Z!==null&&Z.renderEnd()};function Yc(P,Q,_e,pe){if(P.visible===!1)return;if(P.layers.test(Q.layers)){if(P.isGroup)_e=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Q);else if(P.isLight)E.pushLight(P),P.castShadow&&E.pushShadow(P);else if(P.isSprite){let Ze=Q.isArrayCamera?re:ee;if(!P.frustumCulled||P.intersectsFrustum(Ze)){pe&&S.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Me);let Ve=se.update(P),Xe=P.material;Xe.visible&&I.push(P,Ve,Xe,_e,S.z,null,Q)}}else if(P.isMesh||P.isLine||P.isPoints){let Ze=Q.isArrayCamera?re:ee;if(!P.frustumCulled||P.intersectsFrustum(Ze)){let Ve=se.update(P),Xe=P.material;if(pe&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),S.copy(P.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),S.copy(Ve.boundingSphere.center)),S.applyMatrix4(P.matrixWorld).applyMatrix4(Me)),Array.isArray(Xe)){let je=Ve.groups;for(let ot=0,pt=je.length;ot<pt;ot++){let Ke=je[ot],ft=Xe[Ke.materialIndex];ft&&ft.visible&&I.push(P,Ve,ft,_e,S.z,Ke,Q)}}else Xe.visible&&I.push(P,Ve,Xe,_e,S.z,null,Q)}}}let ke=P.children;for(let Ze=0,Ve=ke.length;Ze<Ve;Ze++)Yc(ke[Ze],Q,_e,pe)}function qu(P,Q,_e,pe){let{opaque:me,transmissive:ke,transparent:Ze}=P;E.setupLightsView(_e),ye===!0&&ce.setGlobalState(C.clippingPlanes,_e),pe&&xe.viewport(oe.copy(pe)),me.length>0&&bo(me,Q,_e),ke.length>0&&bo(ke,Q,_e),Ze.length>0&&bo(Ze,Q,_e),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Xu(P,Q,_e,pe){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[pe.id]===void 0){let Ke=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[pe.id]=new dn(1,1,{generateMipmaps:!0,type:Ke?Tn:en,minFilter:yi,samples:Math.max(4,Ie.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let ke=E.state.transmissionRenderTarget[pe.id],Ze=pe.viewport||oe;ke.setSize(Ze.z*C.transmissionResolutionScale,Ze.w*C.transmissionResolutionScale);let Ve=C.getRenderTarget(),Xe=C.getActiveCubeFace(),je=C.getActiveMipmapLevel();C.setRenderTarget(ke),C.getClearColor(B),fe=C.getClearAlpha(),fe<1&&C.setClearColor(16777215,.5),C.clear(),N&&Be.render(_e);let ot=C.toneMapping;C.toneMapping=ei;let pt=pe.viewport;if(pe.viewport!==void 0&&(pe.viewport=void 0),E.setupLightsView(pe),ye===!0&&ce.setGlobalState(C.clippingPlanes,pe),bo(P,_e,pe),Ee.updateMultisampleRenderTarget(ke),Ee.updateRenderTargetMipmap(ke),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let ft=0,Ot=Q.length;ft<Ot;ft++){let Rt=Q[ft],{object:At,geometry:nn,material:$e,group:hn}=Rt;if($e.side===jt&&At.layers.test(pe.layers)){let _t=$e.side;$e.side=Xt,$e.needsUpdate=!0,Yu(At,_e,pe,nn,$e,hn),$e.side=_t,$e.needsUpdate=!0,Ke=!0}}Ke===!0&&(Ee.updateMultisampleRenderTarget(ke),Ee.updateRenderTargetMipmap(ke))}C.setRenderTarget(Ve,Xe,je),C.setClearColor(B,fe),pt!==void 0&&(pe.viewport=pt),C.toneMapping=ot}function bo(P,Q,_e){let pe=Q.isScene===!0?Q.overrideMaterial:null;for(let me=0,ke=P.length;me<ke;me++){let Ze=P[me],{object:Ve,geometry:Xe,group:je}=Ze,ot=Ze.material;ot.allowOverride===!0&&pe!==null&&(ot=pe),Ve.layers.test(_e.layers)&&Yu(Ve,Q,_e,Xe,ot,je)}}function Yu(P,Q,_e,pe,me,ke){Z!==null&&me.isNodeMaterial&&Z.setObject(P,me),P.onBeforeRender(C,Q,_e,pe,me,ke),P.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),me.onBeforeRender(C,Q,_e,pe,P,ke),me.transparent===!0&&me.side===jt&&me.forceSinglePass===!1?(me.side=Xt,me.needsUpdate=!0,C.renderBufferDirect(_e,Q,pe,me,P,ke),me.side=Fi,me.needsUpdate=!0,C.renderBufferDirect(_e,Q,pe,me,P,ke),me.side=jt):C.renderBufferDirect(_e,Q,pe,me,P,ke),P.onAfterRender(C,Q,_e,pe,me,ke)}function Zu(P){let Q=0;for(let _e of P)_e.texture!==null&&Q++;return Q}function fs(P,Q,_e){Q.isScene!==!0&&(Q=D);let pe=he.get(P),me=E.state.lights,ke=E.state.shadowsArray,Ze=me.state.version,Ve=j.getParameters(P,me.state,ke,Q,_e,E.state.lightProbeGridArray),Xe=j.getProgramCacheKey(Ve),je=pe.programs;pe.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?Q.environment:null,pe.fog=Q.fog;let ot=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;pe.envMap=M.get(P.envMap||pe.environment,ot),pe.envMapRotation=pe.environment!==null&&P.envMap===null?Q.environmentRotation:P.envMapRotation,je===void 0&&(P.addEventListener("dispose",tt),je=new Map,pe.programs=je,pe.programVariants=new Map);let pt=je.get(Xe);if(pt!==void 0){if(pe.currentProgram===pt&&pe.lightsStateVersion===Ze)return Ju(P,Ve),pt}else Ve.uniforms=j.getUniforms(P),Z!==null&&P.isNodeMaterial&&Z.build(P,_e,Ve),P.onBeforeCompile(Ve,C),pt=j.acquireProgram(Ve,Xe),je.set(Xe,pt),pe.uniforms=Ve.uniforms;let Ke=pe.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ke.clippingPlanes=ce.uniform),Ju(P,Ve),pe.needsLights=jd(P),pe.lightsStateVersion=Ze,pe.needsLights&&(Ke.ambientLightColor.value=me.state.ambient,Ke.sunLights.value=me.state.sun,Ke.sunLightShadows.value=me.state.sunShadow,Ke.directionalLights.value=me.state.directional,Ke.directionalLightShadows.value=me.state.directionalShadow,Ke.spotLights.value=me.state.spot,Ke.spotLightShadows.value=me.state.spotShadow,Ke.rectAreaLights.value=me.state.rectArea,Ke.ltc_1.value=me.state.rectAreaLTC1,Ke.ltc_2.value=me.state.rectAreaLTC2,Ke.pointLights.value=me.state.point,Ke.pointLightShadows.value=me.state.pointShadow,Ke.hemisphereLights.value=me.state.hemi,Ke.sunShadowMatrix.value=me.state.sunShadowMatrix,Ke.sunShadowCascade.value=me.state.sunShadowCascade,Ke.directionalShadowMatrix.value=me.state.directionalShadowMatrix,Ke.spotLightMatrix.value=me.state.spotLightMatrix,Ke.spotLightMap.value=me.state.spotLightMap,Ke.pointShadowMatrix.value=me.state.pointShadowMatrix),pe.numLightProbeGrids=Zu(E.state.lightProbeGridArray),pe.currentProgram=pt,pe.uniformsList=null,pt}function Jd(P,Q,_e,pe,me){let ke=he.get(P),Ze=ke.currentProgram.id+","+pe+","+me,Ve=ke.programVariants.get(Ze);return Ve===void 0?(Ve=fs(P,Q,_e),ke.programVariants.set(Ze,Ve)):(ke.currentProgram=Ve,ke.uniformsList=null,ke.outputColorSpace=pe,ke.toneMapping=me),Ve}function $u(P){if(P.uniformsList===null){let Q=P.currentProgram.getUniforms();P.uniformsList=Qr.seqWithValue(Q.seq,P.uniforms)}return P.uniformsList}function Ju(P,Q){let _e=he.get(P);_e.outputColorSpace=Q.outputColorSpace,_e.batching=Q.batching,_e.batchingColor=Q.batchingColor,_e.instancing=Q.instancing,_e.instancingColor=Q.instancingColor,_e.instancingMorph=Q.instancingMorph,_e.skinning=Q.skinning,_e.morphTargets=Q.morphTargets,_e.morphNormals=Q.morphNormals,_e.morphColors=Q.morphColors,_e.morphTargetsCount=Q.morphTargetsCount,_e.numClippingPlanes=Q.numClippingPlanes,_e.numIntersection=Q.numClipIntersection,_e.vertexAlphas=Q.vertexAlphas,_e.vertexTangents=Q.vertexTangents,_e.toneMapping=Q.toneMapping}function Kd(P,Q,_e,pe,me){Q.isScene!==!0&&(Q=D),Ee.resetTextureUnits();let ke=Q.fog,Ze=pe.isMeshStandardMaterial||pe.isMeshLambertMaterial||pe.isMeshPhongMaterial?Q.environment:null,Ve=U===null?C.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:mt.workingColorSpace,Xe=pe.isMeshStandardMaterial||pe.isMeshLambertMaterial&&!pe.envMap||pe.isMeshPhongMaterial&&!pe.envMap,je=M.get(pe.envMap||Ze,Xe),ot=pe.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,pt=!!_e.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),Ke=!!_e.morphAttributes.position,ft=!!_e.morphAttributes.normal,Ot=!!_e.morphAttributes.color,Rt=ei;pe.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Rt=C.toneMapping);let At=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,nn=At!==void 0?At.length:0,$e=he.get(pe),hn=E.state.lights;if(ye===!0&&(Te===!0||P!==X)){let Pt=P===X&&pe.id===G;ce.setState(pe,P,Pt)}let _t=!1,Hi=!1;pe.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==hn.state.version||me.isBatchedMesh&&$e.batching===!1||!me.isBatchedMesh&&$e.batching===!0||me.isBatchedMesh&&$e.batchingColor===!0&&me._colorsTexture===null||me.isBatchedMesh&&$e.batchingColor===!1&&me._colorsTexture!==null||me.isInstancedMesh&&$e.instancing===!1||!me.isInstancedMesh&&$e.instancing===!0||me.isSkinnedMesh&&$e.skinning===!1||!me.isSkinnedMesh&&$e.skinning===!0||me.isInstancedMesh&&$e.instancingColor===!0&&me.instanceColor===null||me.isInstancedMesh&&$e.instancingColor===!1&&me.instanceColor!==null||me.isInstancedMesh&&$e.instancingMorph===!0&&me.morphTexture===null||me.isInstancedMesh&&$e.instancingMorph===!1&&me.morphTexture!==null||$e.envMap!==je||pe.fog===!0&&$e.fog!==ke||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ce.numPlanes||$e.numIntersection!==ce.numIntersection)||$e.vertexAlphas!==ot||$e.vertexTangents!==pt||$e.morphTargets!==Ke||$e.morphNormals!==ft||$e.morphColors!==Ot||$e.morphTargetsCount!==nn||$e.numLightProbeGrids!==Zu(E.state.lightProbeGridArray)?_t=!0:($e.outputColorSpace!==Ve||$e.toneMapping!==Rt)&&(Hi=!0):(_t=!0,$e.__version=pe.version);let rn=$e.currentProgram;(_t===!0||Hi===!0)&&(rn=Hi===!0?Jd(pe,Q,me,Ve,Rt):fs(pe,Q,me),Z&&pe.isNodeMaterial&&Z.onUpdateProgram(pe,rn,$e));let wo=!1,Ai=!1,Wi=!1,gt=rn.getUniforms(),Kt=$e.uniforms;if(xe.useProgram(rn.program)&&(wo=!0,Ai=!0,Wi=!0),pe.id!==G&&(G=pe.id,Ai=!0),wo||X!==P){xe.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),gt.setValue(b,"projectionMatrix",P.projectionMatrix),gt.setValue(b,"viewMatrix",P.matrixWorldInverse);let Zt=gt.map.cameraPosition;Zt!==void 0&&Zt.setValue(b,be.setFromMatrixPosition(P.matrixWorld)),Ie.logarithmicDepthBuffer&&gt.setValue(b,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&gt.setValue(b,"isOrthographic",P.isOrthographicCamera===!0),X!==P&&(X=P,Ai=!0,Wi=!0)}if($e.needsLights&&(hn.state.sunShadowMap.length>0&&gt.setValue(b,"sunShadowMap",hn.state.sunShadowMap,Ee),hn.state.directionalShadowMap.length>0&&gt.setValue(b,"directionalShadowMap",hn.state.directionalShadowMap,Ee),hn.state.spotShadowMap.length>0&&gt.setValue(b,"spotShadowMap",hn.state.spotShadowMap,Ee),hn.state.pointShadowMap.length>0&&gt.setValue(b,"pointShadowMap",hn.state.pointShadowMap,Ee)),me.isSkinnedMesh){gt.setOptional(b,me,"bindMatrix"),gt.setOptional(b,me,"bindMatrixInverse");let Pt=me.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),gt.setValue(b,"boneTexture",Pt.boneTexture,Ee))}me.isBatchedMesh&&(gt.setOptional(b,me,"batchingTexture"),gt.setValue(b,"batchingTexture",me._matricesTexture,Ee),gt.setOptional(b,me,"batchingIdTexture"),gt.setValue(b,"batchingIdTexture",me._indirectTexture,Ee),gt.setOptional(b,me,"batchingColorTexture"),me._colorsTexture!==null&&gt.setValue(b,"batchingColorTexture",me._colorsTexture,Ee));let Fn=_e.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&V.update(me,_e,rn),(Ai||$e.receiveShadow!==me.receiveShadow)&&($e.receiveShadow=me.receiveShadow,gt.setValue(b,"receiveShadow",me.receiveShadow)),(pe.isMeshStandardMaterial||pe.isMeshLambertMaterial||pe.isMeshPhongMaterial)&&pe.envMap===null&&Q.environment!==null&&(Kt.envMapIntensity.value=Q.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=uv()),Ai){if(gt.setValue(b,"toneMappingExposure",C.toneMappingExposure),$e.needsLights&&Qd(Kt,Wi),ke&&pe.fog===!0&&Se.refreshFogUniforms(Kt,ke),Se.refreshMaterialUniforms(Kt,pe,Le,Oe,E.state.transmissionRenderTarget[P.id]),$e.needsLights&&$e.numLightProbeGrids>0){let Pt=v,Zt=0;for(let Xn of E.state.lightProbeGridArray)Xn.texture!==null&&(Pt.textures[Zt]=Xn.texture,Pt.min[Zt]=Xn.boundingBox.min,Pt.max[Zt]=Xn.boundingBox.max,Pt.resolution[Zt]=Xn.resolution,Pt.intensity[Zt]=Xn.intensity,Zt++);for(let Xn in Pt)Pt[Xn].length=Zt;Kt.probesSH.value=Pt.textures,Kt.probesMin.value=Pt.min,Kt.probesMax.value=Pt.max,Kt.probesResolution.value=Pt.resolution,Kt.probesIntensity.value=Pt.intensity}Qr.upload(b,$u($e),Kt,Ee)}if(pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(Qr.upload(b,$u($e),Kt,Ee),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&gt.setValue(b,"center",me.center),gt.setValue(b,"modelViewMatrix",me.modelViewMatrix),gt.setValue(b,"normalMatrix",me.normalMatrix),gt.setValue(b,"modelMatrix",me.matrixWorld),pe.uniformsGroups!==void 0){let Pt=pe.uniformsGroups;for(let Zt=0,Xn=Pt.length;Zt<Xn;Zt++){let Qu=Pt[Zt];We.update(Qu,rn),We.bind(Qu,rn)}}return rn}function Qd(P,Q){P.ambientLightColor.needsUpdate=Q,P.sunLights.needsUpdate=Q,P.sunLightShadows.needsUpdate=Q,P.directionalLights.needsUpdate=Q,P.directionalLightShadows.needsUpdate=Q,P.pointLights.needsUpdate=Q,P.pointLightShadows.needsUpdate=Q,P.spotLights.needsUpdate=Q,P.spotLightShadows.needsUpdate=Q,P.rectAreaLights.needsUpdate=Q,P.hemisphereLights.needsUpdate=Q}function jd(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(P,Q,_e){let pe=he.get(P);pe.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,pe.__autoAllocateDepthBuffer===!1&&(pe.__useRenderToTexture=!1),he.get(P.texture).__webglTexture=Q,he.get(P.depthTexture).__webglTexture=pe.__autoAllocateDepthBuffer?void 0:_e,pe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Q){let _e=he.get(P);_e.__webglFramebuffer=Q,_e.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(P,Q=0,_e=0){U=P,Y=Q,H=_e;let pe=null,me=!1,ke=!1;if(P){let Ve=he.get(P);if(Ve.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(b.FRAMEBUFFER,Ve.__webglFramebuffer),oe.copy(P.viewport),le.copy(P.scissor),ue=P.scissorTest,xe.viewport(oe),xe.scissor(le),xe.setScissorTest(ue),G=-1;return}else if(Ve.__webglFramebuffer===void 0)Ee.setupRenderTarget(P);else if(Ve.__hasExternalTextures)Ee.rebindTextures(P,he.get(P.texture).__webglTexture,he.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ot=P.depthTexture;if(Ve.__boundDepthTexture!==ot){if(ot!==null&&he.has(ot)&&(P.width!==ot.image.width||P.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(P)}}let Xe=P.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(ke=!0);let je=he.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(je[Q])?pe=je[Q][_e]:pe=je[Q],me=!0):P.samples>0&&Ee.useMultisampledRTT(P)===!1?pe=he.get(P).__webglMultisampledFramebuffer:Array.isArray(je)?pe=je[_e]:pe=je,oe.copy(P.viewport),le.copy(P.scissor),ue=P.scissorTest}else oe.copy(ne).multiplyScalar(Le).round(),le.copy(K).multiplyScalar(Le).round(),ue=Ae;if(_e!==0&&(pe=q),xe.bindFramebuffer(b.FRAMEBUFFER,pe)&&xe.drawBuffers(P,pe),xe.viewport(oe),xe.scissor(le),xe.setScissorTest(ue),me){let Ve=he.get(P.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ve.__webglTexture,_e)}else if(ke){let Ve=Q;for(let Xe=0;Xe<P.textures.length;Xe++){let je=he.get(P.textures[Xe]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+Xe,je.__webglTexture,_e,Ve)}}else if(P!==null&&_e!==0){let Ve=he.get(P.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Ve.__webglTexture,_e)}G=-1};function Ku(P){let Q=he.get(P);return(Q.__readFormat!==P.format||Q.__readType!==P.type)&&(Q.__readFormat=P.format,Q.__readType=P.type,Q.__formatReadable=Ie.textureFormatReadable(P.format),Q.__typeReadable=Ie.textureTypeReadable(P.type)),Q}this.readRenderTargetPixels=function(P,Q,_e,pe,me,ke,Ze,Ve=0){if(!(P&&P.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=he.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ze!==void 0&&(Xe=Xe[Ze]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe){let je=xe.getBoundFramebuffer(b.READ_FRAMEBUFFER);xe.bindFramebuffer(b.READ_FRAMEBUFFER,Xe);try{let ot=P.textures[Ve],pt=ot.format,Ke=ot.type;P.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+Ve);let ft=Ku(ot);if(ft.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=P.width-pe&&_e>=0&&_e<=P.height-me&&b.readPixels(Q,_e,pe,me,Ue.convert(pt),Ue.convert(Ke),ke)}finally{xe.bindFramebuffer(b.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(P,Q,_e,pe,me,ke,Ze,Ve=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=he.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ze!==void 0&&(Xe=Xe[Ze]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe)if(Q>=0&&Q<=P.width-pe&&_e>=0&&_e<=P.height-me){let je=xe.getBoundFramebuffer(b.READ_FRAMEBUFFER);xe.bindFramebuffer(b.READ_FRAMEBUFFER,Xe);let ot=P.textures[Ve],pt=ot.format,Ke=ot.type;P.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+Ve);let ft=Ku(ot);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Ot),b.bufferData(b.PIXEL_PACK_BUFFER,ke.byteLength,b.STREAM_READ),b.readPixels(Q,_e,pe,me,Ue.convert(pt),Ue.convert(Ke),0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(b.READ_FRAMEBUFFER,je);let Rt=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await wf(b,Rt,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Ot),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,ke),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),b.deleteBuffer(Ot),b.deleteSync(Rt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Q=null,_e=0){let pe=Math.pow(2,-_e),me=Math.floor(P.image.width*pe),ke=Math.floor(P.image.height*pe),Ze=Q!==null?Q.x:0,Ve=Q!==null?Q.y:0;Ee.setTexture2D(P,0),xe.activeTexture(b.TEXTURE0),b.copyTexSubImage2D(b.TEXTURE_2D,_e,0,0,Ze,Ve,me,ke),xe.unbindTexture()},this.copyTextureToTexture=function(P,Q,_e=null,pe=null,me=0,ke=0){let Ze,Ve,Xe,je,ot,pt,Ke,ft,Ot,Rt=P.isCompressedTexture?P.mipmaps[ke]:P.image;if(_e!==null)Ze=_e.max.x-_e.min.x,Ve=_e.max.y-_e.min.y,Xe=_e.isBox3?_e.max.z-_e.min.z:1,je=_e.min.x,ot=_e.min.y,pt=_e.isBox3?_e.min.z:0;else{let gt=Math.pow(2,-me);Ze=Math.floor(P.width*gt),Ve=Math.floor(P.height*gt),P.isDataArrayTexture?Xe=Rt.depth:P.isData3DTexture?Xe=Math.floor(Rt.depth*gt):Xe=1,je=0,ot=0,pt=0}pe!==null?(Ke=pe.x,ft=pe.y,Ot=pe.z):(Ke=0,ft=0,Ot=0);let At=Ue.convert(Q.format),nn=Ue.convert(Q.type),$e;Q.isData3DTexture?(Ee.setTexture3D(Q,0),$e=b.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Ee.setTexture2DArray(Q,0),$e=b.TEXTURE_2D_ARRAY):(Ee.setTexture2D(Q,0),$e=b.TEXTURE_2D),xe.activeTexture(b.TEXTURE0),xe.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,Q.flipY),xe.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),xe.pixelStorei(b.UNPACK_ALIGNMENT,Q.unpackAlignment);let hn=xe.getParameter(b.UNPACK_ROW_LENGTH),_t=xe.getParameter(b.UNPACK_IMAGE_HEIGHT),Hi=xe.getParameter(b.UNPACK_SKIP_PIXELS),rn=xe.getParameter(b.UNPACK_SKIP_ROWS),wo=xe.getParameter(b.UNPACK_SKIP_IMAGES);xe.pixelStorei(b.UNPACK_ROW_LENGTH,Rt.width),xe.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Rt.height),xe.pixelStorei(b.UNPACK_SKIP_PIXELS,je),xe.pixelStorei(b.UNPACK_SKIP_ROWS,ot),xe.pixelStorei(b.UNPACK_SKIP_IMAGES,pt);let Ai=P.isDataArrayTexture||P.isData3DTexture,Wi=Q.isDataArrayTexture||Q.isData3DTexture;if(P.isDepthTexture){let gt=he.get(P),Kt=he.get(Q),Fn=he.get(gt.__renderTarget),Pt=he.get(Kt.__renderTarget);xe.bindFramebuffer(b.READ_FRAMEBUFFER,Fn.__webglFramebuffer),xe.bindFramebuffer(b.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Zt=0;Zt<Xe;Zt++)Ai&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,he.get(P).__webglTexture,me,pt+Zt),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,he.get(Q).__webglTexture,ke,Ot+Zt)),b.blitFramebuffer(je,ot,je+Ze,ot+Ve,Ke,ft,Ke+Ze,ft+Ve,b.DEPTH_BUFFER_BIT,b.NEAREST);xe.bindFramebuffer(b.READ_FRAMEBUFFER,null),xe.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(me!==0||P.isRenderTargetTexture||he.has(P)){let gt=he.get(P),Kt=he.get(Q);xe.bindFramebuffer(b.READ_FRAMEBUFFER,$),xe.bindFramebuffer(b.DRAW_FRAMEBUFFER,L);for(let Fn=0;Fn<Xe;Fn++)Ai?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,gt.__webglTexture,me,pt+Fn):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,gt.__webglTexture,me),Wi?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Kt.__webglTexture,ke,Ot+Fn):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Kt.__webglTexture,ke),me!==0?b.blitFramebuffer(je,ot,je+Ze,ot+Ve,Ke,ft,Ke+Ze,ft+Ve,b.COLOR_BUFFER_BIT,b.NEAREST):Wi?b.copyTexSubImage3D($e,ke,Ke,ft,Ot+Fn,je,ot,Ze,Ve):b.copyTexSubImage2D($e,ke,Ke,ft,je,ot,Ze,Ve);xe.bindFramebuffer(b.READ_FRAMEBUFFER,null),xe.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else Wi?P.isDataTexture||P.isData3DTexture?b.texSubImage3D($e,ke,Ke,ft,Ot,Ze,Ve,Xe,At,nn,Rt.data):Q.isCompressedArrayTexture?b.compressedTexSubImage3D($e,ke,Ke,ft,Ot,Rt.width,Rt.height,Xe,At,Rt.data):b.texSubImage3D($e,ke,Ke,ft,Ot,Ze,Ve,Xe,At,nn,Rt):P.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,ke,Ke,ft,Ze,Ve,At,nn,Rt.data):P.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,ke,Ke,ft,Rt.width,Rt.height,At,Rt.data):b.texSubImage2D(b.TEXTURE_2D,ke,Ke,ft,Ze,Ve,At,nn,Rt);xe.pixelStorei(b.UNPACK_ROW_LENGTH,hn),xe.pixelStorei(b.UNPACK_IMAGE_HEIGHT,_t),xe.pixelStorei(b.UNPACK_SKIP_PIXELS,Hi),xe.pixelStorei(b.UNPACK_SKIP_ROWS,rn),xe.pixelStorei(b.UNPACK_SKIP_IMAGES,wo),ke===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&b.generateMipmap($e),xe.unbindTexture()},this.initRenderTarget=function(P){he.get(P).__webglFramebuffer===void 0&&Ee.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ee.setTextureCube(P,0):P.isData3DTexture?Ee.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ee.setTexture2DArray(P,0):Ee.setTexture2D(P,0),xe.unbindTexture()},this.resetState=function(){Y=0,H=0,U=null,xe.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var Su=2560,bu=896,ts=32,Ic=8,hv=`const float RT=6371.,RA=6471.;const vec3 BR=vec3(5.8e-3,13.6e-3,33.1e-3);const float BM=5.5e-3;
vec2 sph(vec3 o,vec3 d,float r){float b=dot(o,d),c=dot(o,o)-r*r,h=b*b-c;if(h<0.)return vec2(1e9,-1e9);h=sqrt(h);return vec2(-b-h,-b+h);}
// epaisseur d'air traversee vers une direction (formule de Chapman approchee)
vec2 ep(vec3 p,vec3 d){float h=length(p)-RT,c=dot(normalize(p),d);vec2 K=vec2(8.,1.2);vec2 x=vec2(RT+h)/K;vec2 q=sqrt(1.5708*x);vec2 k=q/((q-1.)*max(c,0.)+1.);if(c<0.)k=q*(1.+ -c*6.);return K*exp(-max(h,0.)/K)*k;}
vec3 tr(vec2 o){return exp(-(BR*o.x*1.+vec3(.00065,.00188,.00008)*o.x*.9+BM*1.11*o.y*uBr));}
vec3 air(vec3 d,vec3 s,float mx,out vec3 T){vec3 p=vec3(0.,RT+.03,0.);float t=min(sph(p,d,RA).y,mx),c=dot(d,s);vec3 R=vec3(0.),M=vec3(0.);vec2 o=vec2(0.);float a=0.;const int N=18;
for(int i=0;i<N;i++){float b=t*pow(float(i+1)/float(N),2.),dt=b-a;vec3 x=p+d*(a+b)*.5;a=b;float h=length(x)-RT;vec2 e=exp(-max(h,0.)/vec2(8.,1.2))*dt;vec3 w=tr(o+e*.5+ep(x,s));R+=w*e.x;M+=w*e.y;o+=e;}T=tr(o);
float pr=.0597*(1.+c*c),g=.76,pm=.1194*((1.-g*g)*(1.+c*c))/((2.+g*g)*pow(1.+g*g-2.*g*c,1.5));vec3 ms=(R*BR*.055+M*BM*.05)*vec3(1.,1.,1.1);return 20.*(R*BR*pr+M*BM*pm*uBr+ms);}`,fv=`precision highp float;precision highp sampler3D;varying vec2 v;uniform sampler3D N;uniform sampler2D av;uniform vec3 s;uniform float t,gr,mel,uBr,couv;uniform vec2 dec;
${hv}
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
 vec3 fi=(ciel*tv+C)*.40;fi=max(mix(vec3(dot(fi,vec3(.25,.6,.15))),fi,1.10),0.);vec4 r=vec4(fi,tv*(1.-ci*.8));vec4 b=texture2D(av,v);gl_FragColor=mix(b,r,mel);}`;async function fd(i,e,t){let n=await new Promise((C,F)=>{let Z=new Image;Z.onload=()=>C(Z),Z.onerror=F,Z.src=t}),r=96,s=document.createElement("canvas");s.width=n.width,s.height=n.height;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0);let a=o.getImageData(0,0,s.width,s.height).data,c=new Uint8Array(r*r*r);for(let C=0;C<r;C++){let F=C%12*r,Z=(C/12|0)*r;for(let q=0;q<r;q++)for(let $=0;$<r;$++)c[C*r*r+q*r+$]=a[((Z+q)*s.width+F+$)*4]}let l=new Nr(c,r,r,r);l.format=Kr,l.type=en,l.minFilter=l.magFilter=Bt,l.wrapS=l.wrapT=l.wrapR=Sn,l.unpackAlignment=1,l.needsUpdate=!0;let u=()=>{let C=new dn(Su,bu,{type:Tn,minFilter:Bt,magFilter:Bt,depthBuffer:!1,generateMipmaps:!1});return C.texture.wrapS=Sn,C.texture.wrapT=Pn,C},d=u(),h=u(),f=u(),m=0,A=0,x=0,p=0,_=new Qt({depthTest:!1,depthWrite:!1,blending:xi,uniforms:{N:{value:l},av:{value:h.texture},s:{value:e},t:{value:0},gr:{value:0},mel:{value:1},uBr:{value:1.5},couv:{value:.385},dec:{value:{x:3.1,y:7.4}}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:fv}),w=new di,v=new ji(-1,1,1,-1,0,1),I=new Ye(new St(2,2),_);I.frustumCulled=!1,w.add(I);let E=new Qt({side:Xt,depthWrite:!1,uniforms:{a:{value:h.texture},b:{value:f.texture},f:{value:1},s:{value:e},bas:{value:null}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform sampler2D a,b;uniform vec3 s;uniform float f;float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 v=normalize(d);float e=asin(clamp(v.y,0.,1.));vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,sqrt(e/1.5707963));u.y=max(u.y,.006);vec4 c=mix(texture2D(a,u),texture2D(b,u),f);vec3 k=c.rgb;float m=dot(v,s),an=acos(clamp(m,-1.,1.));
 #ifndef SANS_SOLEIL
 k+=c.a*c.a*vec3(1.,.58,.27)*(60.*smoothstep(.0062,.0050,an)+1.1*exp(-an*26.)+.22*exp(-an*7.));
 #endif
 gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),g=new Ye(new Gt(500,64,32),E);g.frustumCulled=!1,g.renderOrder=10;function T(){let C=m%ts,F=m/ts|0,Z=Su/ts,q=bu/Ic,$=i.getRenderTarget(),L=i.autoClear;if(i.autoClear=!1,f.scissorTest=!0,f.scissor.set(C*Z,F*q,Z,q),f.viewport.set(0,0,Su,bu),_.uniforms.av.value=h.texture,_.uniforms.t.value=p,_.uniforms.gr.value=A%8,_.uniforms.mel.value=A?.34:1,i.setRenderTarget(f),i.render(w,v),i.setRenderTarget($),i.autoClear=L,++m===ts*Ic){m=0,A++;let Y=d;return d=A>1?h:f,h=f,f=Y,A===1&&(d=u()),p=x,E.uniforms.b.value=h.texture,E.uniforms.a.value=A>1?d.texture:h.texture,E.uniforms.f.value=0,!0}return E.uniforms.f.value=m/(ts*Ic),!1}let R=null;return{voute:g,dome:E,m:_,carreau:T,get carte(){return h.texture},get cible(){return h},get cycles(){return A},avance(C){x+=C},temps(C){x=p=C},total:ts*Ic}}var wu=4.627578119180662,dv=-1.25,Au={calme:{a:[.01,.022,.0016],prof:[.01,.04,.046],clair:[.05,.17,.15],ecume:0,voir:0,bord:.45,vit:.8},clapot:{a:[.009,.013,.0012],prof:[.006,.034,.034],clair:[.05,.2,.15],ecume:0,voir:0,bord:.3,vit:.28},mistral:{a:[.07,.2,.007],prof:[.005,.026,.05],clair:[.05,.21,.23],ecume:1,voir:0,bord:1.5,vit:1.25},calanque:{a:[.018,.03,.0022],prof:[.006,.08,.1],clair:[.06,.34,.32],ecume:0,voir:1,bord:.35,vit:.85}},dd=`uniform sampler2DArray W;uniform float t,vit;uniform vec3 am;
// une echelle de vagues : pente (xy) et hauteur (z), lissee entre deux instants
vec3 va(vec2 p,float L,float a,float c,float s,float dec){vec2 q=mat2(c,s,-s,c)*p/L;float f=fract(t*vit*sqrt(14./L)/4.8+dec)*24.,i=floor(f);vec3 v=mix(texture(W,vec3(q,i)).xyz,texture(W,vec3(q,mod(i+1.,24.))).xyz,f-i);v=vec3((v.xy-.5)*7.5*${wu.toFixed(4)}*14./L,(v.z-.5)*8.)*a;v.xy=mat2(c,-s,s,c)*v.xy;return v;}`;async function pd(i,e,t,n="clapot"){let r=await new Promise((_,w)=>{let v=new Image;v.onload=()=>_(v),v.onerror=w,v.src=i}),s=256,o=document.createElement("canvas");o.width=r.width,o.height=r.height;let a=o.getContext("2d",{willReadFrequently:!0});a.drawImage(r,0,0);let c=new Uint8Array(s*s*4*24);for(let _=0;_<24;_++)c.set(a.getImageData(_%6*s,(_/6|0)*s,s,s).data,_*s*s*4);let l=new Ki(c,s,s,24);l.format=_n,l.type=en,l.magFilter=Bt,l.minFilter=yi,l.generateMipmaps=!0,l.wrapS=l.wrapT=Sn,l.anisotropy=2,l.needsUpdate=!0;let u=150,d=130,h=[],f=[];for(let _=0;_<=d;_++)for(let w=0;w<=u;w++){let v=w/u*2-1,I=_/d;h.push(Math.sign(v)*(Math.abs(v)*34+Math.pow(Math.abs(v),5)*2400),0,-.02-I*42-Math.pow(I,5)*2600)}for(let _=0;_<d;_++)for(let w=0;w<u;w++){let v=_*(u+1)+w,I=v+u+1;f.push(v,v+1,I,I,v+1,I+1)}let m=new dt;m.setAttribute("position",new nt(new Float32Array(h),3)),m.setIndex(f);let A=new Qt({uniforms:{W:{value:l},t:{value:0},vit:{value:1},am:{value:new W},ca:t.dome.uniforms.a,cb:t.dome.uniforms.b,cf:t.dome.uniforms.f,sol:{value:e},prof:{value:new Je},clair:{value:new Je},ecume:{value:0},voir:{value:0},bord:{value:1},bat:{value:0},gau:{value:0},dig:{value:[new Pe,new Pe,new Pe]}},vertexShader:`${dd}varying vec3 w;void main(){vec3 p=position;float d=length(p-cameraPosition),k=exp(-d*.03);if(k>.02)p.y+=(va(p.xz,14.,am.x,1.,0.,0.).z+va(p.xz,61.,am.y,.83,.557,.37).z)*k;p.y+=${dv.toFixed(2)};w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`precision highp sampler2DArray;${dd}varying vec3 w;uniform sampler2D ca,cb;uniform float cf,ecume,voir,bord;uniform vec3 sol,prof,clair;uniform float bat,gau;uniform vec2 dig[3];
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
 vec2 S=a.xy*wi.x+b.xy*wi.y+c.xy*wi.z;if(bat>.5&&w.z>-9.&&w.x>-12.&&D<45.){float ge=smoothstep(-12.,2.,w.x)*smoothstep(-9.,-1.2,w.z);vec3 e=va(p*vec2(1.,1.35),2.3,.0021,.35,.937,.13);S+=(e.xy*1.25+c.xy*2.6*wi.z)*ge*exp(-fw*9.);}vec3 vv=${(wu*wu).toFixed(4)}*vec3(am.x*am.x,am.y*am.y*.0527,am.z*am.z*12.9);float al=sqrt(.0030+2.*dot(vv,1.-wi*wi)),per=1.-wi.x;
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
 gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),x=_=>{let w=Au[_],v=A.uniforms;v.am.value.set(...w.a),v.prof.value.setRGB(...w.prof),v.clair.value.setRGB(...w.clair);for(let I of["ecume","voir","bord","vit"])v[I].value=w[I]};x(n);let p=new Ye(m,A);return p.frustumCulled=!1,p.renderOrder=1,{mer:p,m:A,choix:x}}function Tt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new dt;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(d.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+u);u+=i[h].attributes.position.count}c.setIndex(d)}for(let u in s){let d=md(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let A=0;A<o[u].length;++A)f.push(o[u][A][h]);let m=md(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}}return c}function md(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?ln:u.gpuType;if(r===-1&&(r=d),r!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new nt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let h=0,f=u.count;h<f;h++)for(let m=0;m<t;m++){let A=u.getComponent(h,m);a.setComponent(h+d,m,A)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var pv=new Float64Array(1),ZM=new Int32Array(pv.buffer);var gd={nuit:["#21405f","#7a2a20","#e9e4d8"],rouge:["#8a2a1e","#3a3f45","#efe9dc"],vert:["#17473f","#7c2d22","#efe9dc"],noir:["#2a2d31","#8c2f22","#e9e4d8"]},ns=-1.15,Tu=8.1,Ne=ns-Tu,xd=-1.25,Dn=5.2,Eu=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),mv=i=>Dn+2.9*(1-Eu(-2.2,1.2,i))+.5*(1-Eu(-12,-3,i)),lo=i=>{let e=Math.max(0,(i-xd)/9.9);return-7.2-4.6*Math.pow(e,1.15)};function or(i,e){let t=Math.min(1,Math.max(0,(e-xd)/9)),n=21-9*t,r=Math.min(1,Math.max(0,(i-lo(e))/n)),s=1.55+1.25*t,o=Tu*(1-Math.pow(1-r,s));o=Math.sqrt(o*o+.02);let a=Eu(60,74,i);return Math.min(Tu,o)*(1-a*(.34-.26*t))}var vd=(i=>{let e=i.indexOf("getDirectionalLightInfo(");return i.slice(0,e)+i.slice(e).replace("( directLight.visible && receiveShadow ) ? getShadow(","( directLight.visible && receiveShadow && dot(geometryNormal,directLight.direction)>0. ) ? getShadow(").replace("RE_Direct( directLight,","if(dot(geometryNormal,directLight.direction)>0.)RE_Direct( directLight,")})(lt.lights_fragment_begin),ar=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",vd).replace("#include <lights_fragment_maps>","{vec3 nm=inverseTransformDirection(geometryNormal,viewMatrix),rm=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);irradiance+=cube_(nm);radiance+=cube_(rm)*.3183;}")},uo=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",vd).replace("#include <lights_fragment_maps>","irradiance+=cube_(inverseTransformDirection(geometryNormal,viewMatrix));")};async function _d(i,e,t={}){let n=new tn,r=M=>new Promise((y,O)=>n.load("quai/"+M+".webp?v=1",se=>{se.colorSpace=Vt,se.anisotropy=Math.min(M.endsWith("_r")?1:4,i.capabilities.getMaxAnisotropy()),y(se)},0,O)),[s,o,a,c]=await Promise.all(["coque","coque_r","boite","boite_r"].map(r)),l=new yt,u="vec3 rou(float r,float g){return mix(vec3(.16,.052,.019),vec3(.055,.021,.012),g)*(.7+.6*r);}",d=t.cube,h={c1:{value:new Je},c2:{value:new Je},c3:{value:new Je}},f=M=>{let y=gd[M]||gd.rouge;h.c1.value.set(y[0]),h.c2.value.set(y[1]),h.c3.value.set(y[2])};f(t.coque||"rouge");let m=96,A=16,x=[],p=[],_=[],w=M=>{let y=x.length/3;for(let O=0;O<=m;O++){let se=O/m,j=se<.55?.24*se/.55:.24+.76*(se-.55)/.45;for(let Se=0;Se<=A;Se++){let ve=Se/A,ie=-2.4+(Dn+2.4)*ve,ce;ce=lo(ie)+(74-lo(ie))*j,ie=-2.4+(mv(ce)+2.4)*ve,ce=lo(ie)+(74+.07*(ie-2)-lo(ie))*j,x.push(ce,ie,Ne+M*or(ce,ie)),p.push((ce+12)/86,(ie+2.5)/11.5)}}for(let O=0;O<m;O++)for(let se=0;se<A;se++){let j=y+O*(A+1)+se,Se=j+A+1;M>0?_.push(j,Se,j+1,j+1,Se,Se+1):_.push(j,j+1,Se,j+1,Se+1,Se)}};w(1),w(-1);{let M=x.length/3;for(let y=0;y<=A;y++){let O=-2.4+(Dn+2.4)*y/A,se=74+.07*(O-2),j=or(74,O);for(let Se of[1,-1])x.push(se,O,Ne+Se*j),p.push((60+Se*j)/86,(O+2.5)/11.5)}for(let y=0;y<A;y++){let O=M+y*2;_.push(O,O+1,O+2,O+2,O+1,O+3)}}let v=new dt;v.setAttribute("position",new nt(new Float32Array(x),3)),v.setAttribute("uv",new nt(new Float32Array(p),2)),v.setIndex(_),v.computeVertexNormals();let I=new kt({map:s,normalMap:o,normalScale:new Pe(.3,.3),roughness:.5,side:jt});I.onBeforeCompile=M=>{Object.assign(M.uniforms,h),M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;uniform vec3 c1,c2,c3;float rgB;${u}`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(map,vMapUv*vec2(9.3,4.1)+.37).rgb;float d2=exp(-length(vViewPosition)*.07);float lg=smoothstep(-.14,-.10,pB.y+.05*(K.g-.5));
vec3 c=mix(c2,c1,lg);c*=.62+.76*K.g;c=mix(c,c*1.6+.012,smoothstep(.55,.95,K.g)*.35);c*=1.+(K2.g-.5)*.5*d2;
c=mix(c,c3*(.72+.5*K.g),K.b*.92);float r=clamp(K.r+(K2.r-.1)*.35*d2*smoothstep(.08,.4,K.r),0.,1.);c=mix(c,rou(r,K2.g),smoothstep(.16,.75,r));
float al=smoothstep(.15,-.15,pB.y+1.0+.35*(K.g-.5));c=mix(c,vec3(.018,.026,.012),al*.85);c*=mix(1.,.55,smoothstep(-.55,-1.0,pB.y));
if(!gl_FrontFacing)c=vec3(.05,.10,.075);rgB=mix(mix(.44,.62,1.-K.g),.92,smoothstep(.15,.6,r));rgB=mix(rgB,.22,smoothstep(-.6,-1.,pB.y));diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),ar(M,d)};let E=new Ye(v,I);l.add(E);let g=[],T=[],R=new Je,C=(M,y)=>{let O=M.attributes.position.count,se=new Float32Array(O*3);R.set(y);for(let j=0;j<O;j++)se.set([R.r,R.g,R.b],j*3);return M.setAttribute("color",new nt(se,3)),M.deleteAttribute("uv"),M.index?M.toNonIndexed():M},F=(M,y,O,se,j,Se,ve,ie=g)=>{let ce=new zt(y-M,se-O,Se-j);ce.translate((M+y)/2,(O+se)/2,(j+Se)/2),ie.push(C(ce,ve))},Z=new bt,q=new W(0,1,0),$=(M,y,O,se,j=6)=>{let Se=new W(...M),ve=new W(...y).sub(Se),ie=ve.length(),ce=new it(O,O,ie,j,1);ce.applyQuaternion(Z.setFromUnitVectors(q,ve.normalize())),ce.translate((M[0]+y[0])/2,(M[1]+y[1])/2,(M[2]+y[2])/2),g.push(C(ce,se))},L="#d9d4c6",Y="#5c6266",H="#5a2c22",U="#17191b",G="#c08a1e",X=(M,y,O=L,se=1.5,j=1.05)=>{for(let Se=0;Se<M.length-1;Se++){let[ve,ie]=M[Se],[ce,De]=M[Se+1],Be=Math.hypot(ce-ve,De-ie),V=Math.max(1,Math.round(Be/se));for(let ge=0;ge<=V;ge++){let Re=ve+(ce-ve)*ge/V,Ue=ie+(De-ie)*ge/V;$([Re,y,Ue],[Re,y+j,Ue],.022,O,4)}for(let ge of[.38,.72,1.05])$([ve,y+ge*j,ie],[ce,y+ge*j,De],ge>1?.026:.016,O,4)}};{let M=[],y=[],O=(j,Se,ve,ie,ce)=>{let De=M.length/3;for(let Be=0;Be<=ie;Be++){let V=j+(Se-j)*Be/ie,ge=or(V,ve)-.05;M.push(V,ve,Ne+ge,V,ve,Ne-ge)}for(let Be=0;Be<ie;Be++){let V=De+Be*2;y.push(V,V+2,V+1,V+1,V+2,V+3)}};O(-11.1,-2.3,7,26),O(-2.6,74,Dn,44);let se=new dt;se.setAttribute("position",new nt(new Float32Array(M),3)),se.setIndex(y),se.computeVertexNormals(),g.push(C(se.toNonIndexed(),H))}F(-2.4,-2.25,Dn,7.02,Ne-or(-2.45,5.2)+.12,Ne+or(-2.45,5.2)-.12,L),F(2.4,55.2,Dn,6.5,Ne-6.4,Ne+6.4,"#3c4246");let oe=[2.9,16,29.1,42.2],le=12.19,ue=2.59;for(let M of oe){for(let y of[M+.15,M+le-.15])for(let O of[1,-1])F(y-.16,y+.16,Dn,6.6,Ne+O*7.35-.16,Ne+O*7.35+.16,Y),$([y,Dn,Ne+O*6.5],[y,6.5,Ne+O*7.3],.05,Y,4);F(M,M+le,6.48,6.6,Ne-7.5,Ne+7.5,Y)}for(let M of[15.1,28.2,41.3]){for(let y=0;y<=6;y++)F(M+.38,M+.52,Dn,11.6,Ne-7.5+y*2.5-.07,Ne-7.5+y*2.5+.07,Y);for(let y of[6.6,9.1,11.6])F(M+.12,M+.78,y-.08,y,Ne-7.6,Ne+7.6,Y);X([[M+.45,Ne+7.6],[M+.45,Ne-7.6]],11.6,G,2.5)}X([[1.3,ns-.12],[43.4,ns-.12]],Dn,L,1.55),X([[47.2,ns-.12],[62,ns-.14],[73.6,Ne+7.2],[73.9,Ne-7.2]],Dn,L,1.55);for(let M of[1,-1]){let y=new it(.55,.55,1.2,18);y.rotateX(Math.PI/2),y.translate(-4.4,7.75,Ne+M*1.5),g.push(C(y,"#3c5a4a")),F(-5.1,-3.7,7,7.35,Ne+M*1.5-.75,Ne+M*1.5+.75,Y);for(let O of[0,.55])$([-7.6+O,7,Ne+M*2.2],[-7.6+O,7.55,Ne+M*2.2],.14,U,10)}$([-6.3,7,Ne],[-6.3,15.5,Ne],.16,L,10),$([-6.3,14.2,Ne-1],[-6.3,14.2,Ne+1],.05,L),F(-6.5,-6.1,15.4,15.75,Ne-.18,Ne+.18,U),$([-6.3,13.5,Ne],[-2.5,7,Ne],.05,L);{let O=Ne+or(-5.6,5.55),se=new it(.55,.6,.3,18);se.rotateX(Math.PI/2),se.rotateX(.42),se.rotateY(-.52),se.translate(-5.6,5.55,O-.02),g.push(C(se,"#2a2d30")),$([-5.6,5.55+.25,O+.16],[-5.6-.05,5.55-.9,O-.16],.13,U,8),$([-5.6-.75,5.55-.72,O-.24],[-5.6+.62,5.55-.85,O+.18],.17,U,8),$([-5.6-.75,5.55-.72,O-.24],[-5.6-.85,5.55-.05,O-.08],.1,U,6),$([-5.6+.62,5.55-.85,O+.18],[-5.6+.72,5.55-.15,O+.3],.1,U,6)}let B=56.2,fe=65.4,we=7.1;[[5.2,we],[7.9,we],[10.6,6.6],[13.3,6.6],[16,6.6]].forEach(([M,y],O)=>{F(B+(O>1?.5:0),fe-O*.25,M,M+2.7,Ne-y,Ne+y,L),F(B-.35+(O>1?.5:0),fe+.7-O*.25,M+2.6,M+2.74,Ne-y-.75,Ne+y+.75,"#b9b5a8"),O<4&&X([[fe+.6-O*.25,Ne+y+.7],[B-.3+(O>1?.5:0),Ne+y+.7]],M+2.74,L,1.6);for(let se=0;se<4;se++){let j=B+1.35+(O>1?.4:0)+se*1.95;F(j,j+.62,M+1.15,M+1.95,Ne+y-.02,Ne+y+.035,"#0d1216",T),F(j-.07,j+.69,M+1.08,M+2.02,Ne+y-.02,Ne+y+.022,"#9f9b8f")}for(let se=0;se<6;se++){let j=Ne-y+1+se*2.25;F(B+(O>1?.5:0)-.035,B+(O>1?.5:0)+.02,M+1.15,M+1.95,j,j+.7,"#0d1216",T)}}),F(B+.2,fe-2.6,18.7,21.5,Ne-5.6,Ne+5.6,L),F(B+.1,fe-2.5,19.75,20.75,Ne-5.65,Ne+5.65,"#0a0f13",T);for(let M=0;M<=10;M++)F(B+.05,B+.14,19.7,20.8,Ne-5.66+M*1.13-.05,Ne-5.66+M*1.13+.05,L);for(let M=0;M<=5;M++)F(B+.15+M*1.32,B+.25+M*1.32,19.7,20.8,Ne+5.6,Ne+5.69,L);F(B-.1,fe-2.2,21.5,21.66,Ne-5.9,Ne+5.9,"#b9b5a8"),F(B+.3,B+2.6,18.56,18.7,Ne-8.7,Ne+8.7,"#b9b5a8");for(let M of[1,-1])F(B+.35,B+.42,18.7,19.8,Ne+M*5.6+(M>0?0:-3.1),Ne+M*5.6+(M>0?3.1:0),L),F(B+.35,B+2.55,18.7,19.8,Ne+M*8.66-.03,Ne+M*8.66+.03,L),$([B+1.4,16,Ne+M*6.6],[B+1.4,18.56,Ne+M*8.3],.09,L);X([[fe-2.3,Ne+5.8],[B,Ne+5.8],[B,Ne-5.8]],21.66),$([B+3.2,21.6,Ne],[B+3.2,28.5,Ne],.2,L,10);for(let[M,y]of[[24.2,1.7],[26.4,1.2]])$([B+3.2,M,Ne-y],[B+3.2,M,Ne+y],.06,L),F(B+2.3,B+2.55,M+.25,M+.47,Ne-y,Ne+y,"#e9e4d8"),$([B+2.42,M,Ne],[B+2.42,M+.25,Ne],.1,Y);for(let M of[1,-1])$([B+3.2,27,Ne],[B+5.2,21.6,Ne+M*1.6],.05,L);for(let[M,y,O]of[[2,3.5,3.2],[2.4,-3.8,4.1],[5.1,4.4,2.2]])$([B+M,21.6,Ne+y],[B+M,21.6+O,Ne+y],.025,L,4);F(66.6,70.2,Dn,14.2,Ne-2.4,Ne+2.4,L),F(66.9,70,14.2,19,Ne-1.7,Ne+1.7,"#16263b"),F(66.88,70.02,15.9,17.2,Ne-1.72,Ne+1.72,"#c9782b");for(let M of[-.8,0,.8])$([68.3,19,Ne+M],[68.5,20,Ne+M],.22,U,10);{let M=new it(.95,.95,4.4,16);M.scale(1,1,1),M.rotateZ(Math.PI/2),M.translate(61,9.4,Ne+8.55);let y=C(M,"#c4561c");F(59.4,60.1,10.2,10.7,Ne+8.2,Ne+8.9,"#c4561c"),g.push(y);for(let O of[59.3,62.7])$([O,7.9,Ne+7.1],[O,11.6,Ne+8.5],.11,L),$([O,11.6,Ne+8.5],[O,10.2,Ne+8.55],.03,U,4);for(let O of[-1,1]){let se=new it(.25,.95,1,16);se.rotateZ(-O*Math.PI/2),se.translate(61+O*2.7,9.4,Ne+8.55),g.push(C(se,"#c4561c"))}}{let M=[45.6,5.1,-.55],y=[35.4,.28,.55];for(let O of[0,.8]){$([M[0],M[1],M[2]+O],[y[0],y[1],y[2]+O],.07,"#a9adb0"),$([M[0],M[1]+1,M[2]+O],[y[0],y[1]+1,y[2]+O],.03,"#a9adb0");for(let se=0;se<=8;se++){let j=se/8,Se=M[0]+(y[0]-M[0])*j,ve=M[1]+(y[1]-M[1])*j,ie=M[2]+(y[2]-M[2])*j+O;$([Se,ve,ie],[Se,ve+1,ie],.022,"#a9adb0",4)}}for(let O=0;O<30;O++){let se=(O+.5)/30,j=M[0]+(y[0]-M[0])*se,Se=M[1]+(y[1]-M[1])*se,ve=M[2]+(y[2]-M[2])*se;F(j-.13,j+.13,Se-.02,Se+.02,ve,ve+.8,"#777c80")}F(45.3,47.2,5.1,5.2,ns-.3,.3,Y)}for(let M=-15;M<70;M+=8.5)if(M>-4){let y=new it(.5,.5,2.1,16);y.rotateZ(Math.PI/2),y.translate(M,-.55,-.58),g.push(C(y,"#131313"))}let Le=[-16.5,-5.5,12.5,27.5];for(let M of Le){let y=new Ii([[0,0],[.34,0],[.34,.05],[.24,.08],[.2,.13],[.19,.35],[.2,.58],[.28,.64],[.3,.7],[.28,.77],[.2,.82],[0,.84]].map(O=>new Pe(...O)),40);y.translate(M,0,.78),g.push(C(y,"#4a4f52"));{let O=new it(.308,.3,.05,40);O.translate(M,.7,.78),g.push(C(O,"#c9921f"))}F(M-.42,M+.42,0,.035,.36,1.2,"#33302c")}let z=new kt({vertexColors:!0,roughness:.62,side:jt});z.onBeforeCompile=M=>{M.uniforms.cq={value:s},M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;nB=normal;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;uniform sampler2D cq;float rgB;${u}`).replace("#include <color_fragment>",`#include <color_fragment>
{vec2 u=vec2((pB.x+pB.z*1.3)*.031,pB.y*.083);if(abs(nB.y)>.7)u=pB.xz*.07;vec3 K=texture2D(cq,u).rgb;vec3 c=diffuseColor.rgb*(.72+.5*K.g);float r=smoothstep(.25,.9,K.r)*smoothstep(.02,.10,dot(diffuseColor.rgb,vec3(.333)));diffuseColor.rgb=mix(c,rou(K.r,K.g),r*.75);rgB=mix(mix(.97,.55,smoothstep(.01,.06,dot(c,vec3(.333)))),.9,r);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),ar(M,d)};let de=new Ye(Tt(g),z);l.add(de);let ne=new kt({vertexColors:!0,roughness:.07,metalness:0,emissive:"#ffb45e",emissiveIntensity:1});ne.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <emissivemap_fragment>","{vec3 i=floor(vec3(pB.x/1.95-.3,(pB.y-5.2)/2.7,pB.z/2.25));float h=fract(sin(dot(i,vec3(12.9,78.2,37.7)))*43758.5);totalEmissiveRadiance*=pB.y<18.?step(.72,h)*1.3:.10;}")};let K=new Ye(Tt(T),ne);l.add(K);let Ae=.036,ee=[],re=(M,y,O,se,j=1)=>{let ve=.2+Ae,ie=M[0]-y,ce=M[2]-.78,De=Math.hypot(ie,ce),Be=Math.atan2(ce,ie)+j*Math.acos(ve/De),V=[y+Math.cos(Be)*ve,O,.78+Math.sin(Be)*ve],ge=[];for(let He=0;He<=18;He++){let Fe=1-Math.pow(1-He/18,1.6);ge.push(new W(M[0]+(V[0]-M[0])*Fe,M[1]+(V[1]-M[1])*Fe-se*4*Fe*(1-Fe),M[2]+(V[2]-M[2])*Fe))}let Re=46,Ue=2.85;for(let He=1;He<=Re;He++){let Fe=He/Re,tt=Be+j*Fe*Ue*6.2832,Ct=O-Fe*Ue*Ae*2.02;ge.push(new W(y+Math.cos(tt)*ve,Ct,.78+Math.sin(tt)*ve))}let Ge=Be+j*Ue*6.2832,We=O-Ue*Ae*2.02;for(let[He,Fe,tt]of[[.25,-.02,.03],[.5,-.06,.1],[.75,-.12,.2],[1,-.2,.32]])ge.push(new W(y+Math.cos(Ge+j*He)*(ve+tt),Math.max(Ae+.02,We+Fe),.78+Math.sin(Ge+j*He)*(ve+tt)));let Qe=new gi(new jn(ge,!1,"centripetal"),230,Ae,8),Ce=Qe.attributes.uv,ct=new Float32Array(Ce.count*3);for(let He=0;He<Ce.count;He++){let Fe=.72+.28*Math.abs(Math.sin(Ce.getY(He)*12.566));ct.set([.5*Fe,.4*Fe,.25*Fe],He*3)}Qe.setAttribute("color",new nt(ct,3)),Qe.userData.l=1,ee.push(Qe.toNonIndexed());{let He=ge[ge.length-1],Fe=new Gt(Ae*1.12,10,8);Fe.translate(He.x,He.y,He.z);let tt=Fe.attributes.uv;for(let Yt=0;Yt<tt.count;Yt++)tt.setXY(Yt,0,0);let Ct=new Float32Array(tt.count*3);for(let Yt=0;Yt<tt.count;Yt++)Ct.set([.1,.085,.06],Yt*3);Fe.setAttribute("color",new nt(Ct,3)),ee.push(Fe.toNonIndexed())}},ye=M=>Ne+or(M,7.3)+.05;re([-9.2,7.25,ye(-9.2)],-16.5,.55,.55),re([-8.6,7.25,ye(-8.6)],-16.5,.325,.8),re([-3.4,7.25,ye(-3.4)],-5.5,.5,.12),re([-2.2,7.2,ye(-2.2)],12.5,.5,.6,-1);let Te=new Ye(Tt(ee),(()=>{let M=new kt({vertexColors:!0,roughness:.95});return M.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uT=uv;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <color_fragment>",`#include <color_fragment>
{float L=LONG;float a=uT.x*230.*1.;float w=fwidth(uT.y*3.+uT.x*260.);float h=abs(fract(uT.y*3.+uT.x*260.)-.5)*2.;diffuseColor.rgb*=mix(1.,.45+.75*sqrt(h),clamp(1.2-w*2.,0.,1.));}`.replace("float L=LONG;float a=uT.x*230.*1.;","")),ar(y,d)},M})());l.add(Te);let Me=new zt(le,ue,2.44),be=Me.attributes.uv,S={px:[1024,0,205,218],nx:[1024,256,205,218],py:[1024,512,1024,205],ny:[1024,512,1024,205],pz:[0,0,1024,218],nz:[0,0,1024,218]},D=new Float32Array(48);["px","nx","py","ny","pz","nz"].forEach((M,y)=>{let[O,se,j,Se]=S[M];for(let ve=0;ve<4;ve++){let ie=y*4+ve,ce=be.getX(ie),De=be.getY(ie);be.setXY(ie,(O+1+ce*(j-2))/2048,1-(se+1+(1-De)*(Se-2))/1024),y<2?D[ie*2]=256/2048:y>3&&(D[ie*2+1]=-256/1024)}}),Me.setAttribute("saut",new nt(D,2));let N=["#8a3a28","#27476b","#2f6a63","#b57d2c","#bdb6a4","#6d767c","#a84d22","#3d6244","#1f3350","#7b2a2a"],te=7,b=()=>(te=te*16807%2147483647)/2147483647,J=[],ae=[3,4,5,5];oe.forEach((M,y)=>{for(let O=0;O<6;O++){let se=ae[y]-(b()<.3?1:0);O===0&&(se=[2,4,3,5][y]),y===2&&(se=[3,3,4,5,5,5][O]);for(let j=0;j<se;j++)J.push([M,6.6+j*(ue+.012),Ne+7.5-1.25-O*2.5])}});let Ie=new kt({map:a,normalMap:c,normalScale:new Pe(1,1),roughness:.6});Ie.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 teinte;attribute vec2 saut;varying vec4 vT;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vT=teinte;vMapUv+=saut*teinte.w;vNormalMapUv+=saut*teinte.w;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vT;float rgB;${u}`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb;vec3 c=vT.rgb*(.45+1.1*K.g);c=mix(c,vec3(.62,.60,.55)*(.5+K.g),K.b*.9);c=mix(c,rou(K.r,K.g),smoothstep(.18,.8,K.r));rgB=mix(.56,.92,smoothstep(.15,.6,K.r));diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),ar(M,d)};let xe=new mn(Me,Ie,J.length),ze=new Float32Array(J.length*4),he=new st;return J.forEach(([M,y,O],se)=>{let j=b()*4|0,Se=j===0?[1,8,0][b()*3|0]:j===1?[2,6,7][b()*3|0]:b()*N.length|0;R.set(N[Se]).multiplyScalar(.8+.4*b()),ze.set([R.r,R.g,R.b,j],se*4),he.makeTranslation(M+le/2+(b()-.5)*.03,y+ue/2,O+(b()-.5)*.03),xe.setMatrixAt(se,he)}),Me.setAttribute("teinte",new pi(ze,4)),xe.frustumCulled=!1,l.add(xe),l.traverse(M=>{M.isMesh&&(M.castShadow=M.receiveShadow=!0,M.renderOrder=-1)}),K.castShadow=!1,{pile:M=>{let y=Me.clone(),O=new mn(y,Ie,M.length),se=new Float32Array(M.length*4);return M.forEach(([j,Se,ve,ie],ce)=>{let De=b()*4|0;R.set(N[b()*N.length|0]).multiplyScalar(.8+.4*b()),se.set([R.r,R.g,R.b,De],ce*4),he.makeRotationY(ie||0).setPosition(j,Se+ue/2,ve),O.setMatrixAt(ce,he)}),y.setAttribute("teinte",new pi(se,4)),O.computeBoundingSphere(),O.castShadow=O.receiveShadow=!0,O},G:l,BO:Le,vitres:K,pieces:de,cq:s,couleur:f,n:J.length,tri:()=>l.children.reduce((M,y)=>M+(y.geometry.index?y.geometry.index.count:y.geometry.attributes.position.count)/3*(y.count||1),0)}}var ut=33.6,Nn=[-11.2,-3.6];async function yd({leger:i,cube:e,usure:t,grain:n}){let r=new yt,s=[],o=[],a=new Je,c=5,l=()=>(c=c*16807%2147483647)/2147483647,u=(U,G,X=0)=>{let oe=U.attributes.position.count,le=new Float32Array(oe*4);a.set(G);for(let ue=0;ue<oe;ue++)le.set([a.r,a.g,a.b,X],ue*4);return U.setAttribute("peint",new nt(le,4)),U.deleteAttribute("uv"),U.index?U.toNonIndexed():U},d=(U,G,X,oe,le,ue,B,fe=0)=>{let we=new zt(G-U,oe-X,ue-le);we.translate((U+G)/2,(X+oe)/2,(le+ue)/2),s.push(u(we,B,fe))},h=new bt,f=new W(0,1,0),m=(U,G,X,oe,le=6,ue=0)=>{let B=new W(...U),fe=new W(...G).sub(B),we=fe.length(),Oe=new it(X,X,we,le,1);Oe.applyQuaternion(h.setFromUnitVectors(f,fe.normalize())),Oe.translate((U[0]+G[0])/2,(U[1]+G[1])/2,(U[2]+G[2])/2),s.push(u(Oe,oe,ue))},A=U=>new Promise((G,X)=>new tn().load("quai/"+U+".webp?v=1",oe=>{oe.colorSpace=Vt,oe.wrapS=an,oe.anisotropy=4,G(oe)},0,X)),[x,p]=await Promise.all([A("mur"),A("mur_r")]),_=(U,G,X,oe,le,ue,B,fe=0,we=.018)=>{let Oe=G-U,Le=oe-X,z=ue-le,de=[],ne=[],K=[],Ae=(Me,be,S,D,N,te,b)=>{let J=de.length/3;for(let[ae,Ie]of[[0,0],[1,0],[1,1],[0,1]])de.push(Me[0]+be[0]*D*ae+S[0]*N*Ie,Me[1]+be[1]*D*ae+S[1]*N*Ie,Me[2]+be[2]*D*ae+S[2]*N*Ie),ne.push(te+D*ae/18,b+N*Ie/4.6);K.push(J,J+1,J+2,J,J+2,J+3)},ee=fe*.42/4.6+5e-4,re=we;Ae([G-re,X,le],[-1,0,0],[0,1,0],Oe-2*re,Le-re,B,ee),Ae([U+re,X,ue],[1,0,0],[0,1,0],Oe-2*re,Le-re,B+.21,ee),Ae([U,X,le+re],[0,0,1],[0,1,0],z-2*re,Le-re,B+.37,ee),Ae([G,X,ue-re],[0,0,-1],[0,1,0],z-2*re,Le-re,B+.55,ee),Ae([G-re,oe,le+re],[-1,0,0],[0,0,1],Oe-2*re,z-2*re,B+.1,ee+.006);let ye=(Me,be,S,D)=>{let N=de.length/3;for(let te of[Me,be,S,D])de.push(...te),ne.push(B+(te[0]+te[2])/18,ee+Math.min(.08,(te[1]-X)/4.6));K.push(N,N+1,N+2,N,N+2,N+3)};ye([G-re,oe-re,le],[U+re,oe-re,le],[U+re,oe,le+re],[G-re,oe,le+re]),ye([U+re,X,le],[U,X,le+re],[U,oe-re,le+re],[U+re,oe-re,le]),ye([G,X,le+re],[G-re,X,le],[G-re,oe-re,le],[G,oe-re,le+re]),ye([U,oe-re,ue-re],[U,oe-re,le+re],[U+re,oe,le+re],[U+re,oe,ue-re]),ye([G,oe-re,le+re],[G,oe-re,ue-re],[G-re,oe,ue-re],[G-re,oe,le+re]);let Te=new dt;Te.setAttribute("position",new nt(new Float32Array(de),3)),Te.setAttribute("uv",new nt(new Float32Array(ne),2)),Te.setIndex(K),Te.computeVertexNormals(),o.push(Te)},w=new kt({map:x,normalMap:p,normalScale:new Pe(1.2,1.2),side:jt,roughness:.94});w.onBeforeCompile=U=>{U.uniforms.gra={value:n},U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb;vec2 g=vec2(wP.x+wP.z*.7,wP.y+wP.z*.3);vec3 A=texture2D(gra,g*1.4).rgb,B=texture2D(gra,g*.21+.3).rgb;vec3 c=mix(vec3(.165,.150,.128),vec3(.125,.118,.108),B.r);c*=(.30+1.4*K.g)*(.55+.9*A.r);
float bas=smoothstep(.55,.0,wP.y+.25*(B.r-.5)),hau=smoothstep(.15,.75,B.g*.5+A.r*.5);c=mix(c,c*vec3(.34,.33,.27),bas*.85);c=mix(c,vec3(.050,.056,.026)*(.5+A.r),bas*smoothstep(.45,.7,B.r)*.7);c=mix(c,c*.55,K.r*.5);diffuseColor.rgb=c;`),i(U,e)};let v=[[Nn[0]-.62,Nn[0]],[Nn[1],Nn[1]+.62]];v.forEach(([U,G],X)=>{d(U+.02,G-.02,.3,3.2,ut-.292,ut+.292,"#2e2a24"),_(U-.06,G+.06,0,.34,ut-.38,ut+.38,.11+X*.3,0,.03);{let oe=X?[.44,.36,.41,.35,.45,.38,.41]:[.38,.45,.36,.43,.37,.44,.37],le=.34;oe.forEach((ue,B)=>{let fe=()=>l()*.018;_(U+fe(),G-fe(),le,le+ue-.004-l()*.006,ut-.31+fe(),ut+.31-fe(),.07+B*.173+X*.41,B%3,.012+l()*.022),le+=ue})}_(U-.09,G+.09,3.14,3.27,ut-.41,ut+.41,.5+X*.2,1,.03),_(U+.03,G-.03,3.27,3.36,ut-.28,ut+.28,.8+X*.1,2,.04)});let I=[[-46,v[0][0]],[v[1][1],46]];for(let[U,G]of I){d(U,G,.02,.45,ut-.13,ut+.13,"#2e2a24");let X=Math.round((G-U)/1.5);for(let le=0;le<X;le++){let ue=U+(G-U)*le/X;_(ue+.003,ue+(G-U)/X-.003,0,.36,ut-.15+(l()-.5)*.008,ut+.15,l()*4,l()*3|0,.014)}let oe=Math.round((G-U)/1.1);for(let le=0;le<oe;le++){let ue=U+(G-U)*le/oe;_(ue+.003,ue+(G-U)/oe-.003,.36,.47,ut-.2+(l()-.5)*.008,ut+.2,l()*4,l()*3|0,.022)}}let E=new Ye(Tt(o),w);r.add(E);let g="#59626a",T="#043650",R="#14181a",C=(U,G)=>{let X=new St(G-U,2.42,Math.ceil((G-U)/.65),4),oe=X.attributes.position,le=X.attributes.uv,ue=G-U;for(let B=0;B<oe.count;B++){let fe=oe.getX(B)+(U+G)/2,we=oe.getY(B)+1.7,Oe=fe*1.31%1,Le=Math.sin(Math.PI*(we-.49)/2.42)*(.035+.03*Math.sin(fe*.83)+.02*Math.sin(fe*2.1));le.setXY(B,fe,we+.012*Math.sin(fe*1.3)),oe.setXYZ(B,fe,we,ut+Le)}return X.computeVertexNormals(),X},F=[];for(let[U,G]of I){let X=Math.round((G-U)/2.6),oe=(G-U-.1)/X;for(let le=0;le<=X;le++){let ue=U+.05+oe*le,B=(l()-.5)*.02;m([ue,.44,ut-.02],[ue+B,2.93,ut-.02],.032,g,10),m([ue+B,2.92,ut-.02],[ue+B,3.28,ut-.3],.02,g,8);let fe=new Gt(.034,10,6);fe.translate(ue+B,2.935,ut-.02),s.push(u(fe,g)),d(ue-.07,ue+.07,.47,.485,ut-.1,ut+.08,g);for(let we of[.62,1.15,1.7,2.25,2.8])d(ue-.037,ue+.037,we-.012,we+.012,ut-.057,ut+.02,"#747d84");le%4===2&&m([ue,2.5,ut],[ue+1.05,.5,ut+.02],.02,g,8)}for(let le of[.56,1.7,2.86])m([U,le,ut+.012],[G,le,ut+.012],.0065,"#7c858b",5);for(let le of[.18,.58,.98]){let ue=2.92+.36*le,B=ut-.02-.28*le;for(let fe=0;fe<X;fe++){let we=U+.05+oe*fe;for(let Oe=0;Oe<4;Oe++){let Le=z=>-.2*z*(1-z);m([we+oe*Oe/4,ue+Le(Oe/4),B],[we+oe*(Oe+1)/4,ue+Le((Oe+1)/4),B],.0045,"#6a7076",4)}if(Math.abs(we)<24)for(let Oe=0;Oe<12;Oe++){let Le=(Oe+.5)/12,z=we+oe*Le,de=ue-.05*4*Le*(1-Le);m([z-.018,de-.022,B],[z+.018,de+.022,B],.0028,"#6a7076",3),m([z+.016,de-.018,B-.014],[z-.016,de+.018,B+.014],.0028,"#6a7076",3)}}}F.push(C(U+.02,G-.02))}let Z=new kt({color:"#656e75",roughness:.5,transparent:!0,side:jt,depthWrite:!1});Z.onBeforeCompile=U=>{U.uniforms.usu={value:t},U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;uniform sampler2D usu;`).replace("#include <color_fragment>",`// fil losange de 5 cm : deux brins qui passent l'un sur l'autre ; au loin il devient un simple voile
vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.0735,w=max(fwidth(k),vec2(1e-4));vec2 c=abs(fract(k)-.5);float e=.040;vec2 l=clamp((e-(.5-c))/w+.5,0.,1.)*min(vec2(1.),1.);vec2 loin=vec2(2.*e);l=mix(l,loin,smoothstep(.30,.75,w));float a=1.-(1.-l.x)*(1.-l.y);if(a<.01)discard;
vec3 R=texture2D(usu,uG*vec2(.05,.16)).rgb;vec2 s=(fract(k)-.5);float cr=clamp(1.-(.5-max(c.x,c.y))/e,0.,1.);diffuseColor.rgb*=mix(1.,.45+.9*cr,1.-smoothstep(.2,.5,w.x));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.045,.020),clamp(R.r*1.1+smoothstep(.95,.55,uG.y)*.5*R.g,0.,1.));diffuseColor.a=a;`),i(U,e)};let q=new Ye(Tt(F),Z);q.renderOrder=20,r.add(q);{let U=Nn[0]+.06,G=Nn[1]-.06,X=ut-.02,oe=.16,le=2.72;d(U-7,G,0,.022,X-.03,X+.03,"#3a3330"),d(U,G,oe,oe+.14,X-.05,X+.05,T,1),d(U,G,le-.08,le,X-.04,X+.04,T,1),d(U,G,1.18,1.24,X-.03,X+.03,T,1);for(let B of[U,U+(G-U)/3,U+(G-U)*2/3,G-.08])d(B,B+.08,oe+.14,le-.08,X-.04,X+.04,T,1);let ue=Math.round((G-U)/.125);for(let B=1;B<ue;B++){let fe=U+.04+(G-U-.08)*B/ue;d(fe-.011,fe+.011,oe+.14,le+.17,X-.011,X+.011,T,1);let we=new it(.001,.0165,.08,4);we.rotateY(Math.PI/4),we.translate(fe,le+.21,X),s.push(u(we,T,1))}for(let B=0;B<3;B++){let fe=U+(G-U)*B/3+.08,we=U+(G-U)*(B+1)/3;m([fe,oe+.14,X+.035],[we,1.18,X+.035],.014,T,6,1)}for(let B of[U+.9,G-.9]){let fe=new it(.085,.085,.05,20);fe.rotateX(Math.PI/2),fe.translate(B,.105,X),s.push(u(fe,R)),d(B-.13,B+.13,.13,.2,X-.045,X+.045,T,1)}d(G-.3,G-.06,1.02,1.4,X-.07,X+.07,"#20282c",1),m([G-.2,1.28,X-.07],[G-.2,1.28,X-.13],.011,"#8a8f92",8),m([G-.2,1.28,X-.125],[G-.33,1.28,X-.125],.011,"#8a8f92",8);for(let B of[2.45])d(Nn[1]-.02,Nn[1]+0,B-.2,B+.2,X-.1,X+.1,g);for(let[B,fe]of v){let we=(B+fe)/2;m([we,2.62,ut-.31],[we,2.62,ut-.47],.016,R,8),d(we-.03,we+.03,2.54,2.7,ut-.325,ut-.305,R);let Oe=new it(.03,.15,.11,18);Oe.translate(we,2.66,ut-.5),s.push(u(Oe,R))}}let $=new kt({roughness:.5});$.onBeforeCompile=U=>{U.uniforms.usu={value:t},U.uniforms.gra={value:n},U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>",`vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,B=texture2D(gra,u*.43+.2).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.8+.4*A.r);
float ec=smoothstep(.60,.66,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y)),ha=smoothstep(.53,.60,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y));vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r)*(.7+.6*B.g);c=mix(c,c*1.5+.03,(ha-ec)*vC.a*.8);float r=mix(smoothstep(.35,.9,R.r+.35*smoothstep(.8,.1,wP.y)*A.r)*.75,ec,vC.a);c=mix(c,ro,r);rgM=mix(mix(.48,.85,vC.a)+.2*(A.r-.5),.93,r);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(U,e)};let L=new Ye(Tt(s),$);r.add(L);try{await document.fonts.load("700 40px Oswald")}catch{}let Y=(U,G,X,oe,le,ue)=>{let B=document.createElement("canvas");B.width=640,B.height=Math.round(640*G/U);let fe=B.getContext("2d"),we=B.width,Oe=B.height;ue(fe,we,Oe);let Le=3,z=()=>(Le=Le*16807%2147483647)/2147483647;for(let Ae=0;Ae<46;Ae++){let ee=z()*we,re=20+z()*Oe*.5,ye=fe.createLinearGradient(0,0,0,re);ye.addColorStop(0,`rgba(60,38,22,${.05+.14*z()})`),ye.addColorStop(1,"rgba(60,38,22,0)"),fe.save(),fe.translate(ee,z()<.6?0:z()*Oe*.6),fe.fillStyle=ye,fe.fillRect(0,0,1+z()*5,re),fe.restore()}for(let[Ae,ee]of[[22,22],[we-22,22],[22,Oe-22],[we-22,Oe-22]]){let re=fe.createRadialGradient(Ae,ee+4,3,Ae,ee+6,26);re.addColorStop(0,"rgba(74,30,12,.95)"),re.addColorStop(1,"rgba(74,30,12,0)"),fe.fillStyle=re,fe.fillRect(Ae-28,ee-22,56,60),fe.fillStyle="#4a4f52",fe.beginPath(),fe.arc(Ae,ee,8,0,7),fe.fill()}for(let Ae=0;Ae<9;Ae++){let ee=z()<.5?z()*14:we-z()*14,re=z()*Oe;fe.fillStyle="#3b2115",fe.beginPath(),fe.ellipse(ee,re,3+z()*9,2+z()*7,z()*3,0,7),fe.fill()}let de=new bn(B);de.colorSpace=Lt,de.anisotropy=8;let ne=new kt({map:de,color:"#8c8c8c",roughness:.8});ne.onBeforeCompile=Ae=>i(Ae,e);let K=new Ye(new St(U,G),ne);K.rotation.y=Math.PI,K.position.set(X,oe,le),K.receiveShadow=!0,r.add(K)},H=(U,G,X,oe,le,ue,B=2)=>{U.fillStyle=ue,U.font=`700 ${le}px Oswald`,U.letterSpacing=B+"px",U.textAlign="center",U.textBaseline="middle",U.fillText(G,X+B/2,oe)};Y(1.35,.9,(Nn[0]+Nn[1])/2,1.82,ut-.075,(U,G,X)=>{U.fillStyle="#d9d3c2",U.fillRect(0,0,G,X),U.fillStyle="#7c2018",U.fillRect(0,0,G,X*.4),U.strokeStyle="#22282c",U.lineWidth=7,U.strokeRect(9,9,G-18,X-18),H(U,"QUAI 3",G/2,X*.22,128,"#ece5d3",6),H(U,"ACC\xC8S R\xC9SERV\xC9",G/2,X*.56,70,"#22282c",3),H(U,"AUX DOCKERS",G/2,X*.79,70,"#22282c",3)}),Y(.46,.46,v[1][0]+.31,1.72,ut-.322,(U,G,X)=>{U.fillStyle="#b7862a",U.fillRect(0,0,G,X),U.strokeStyle="#1c1e1f",U.lineWidth=18,U.strokeRect(20,20,G-40,X-40),H(U,"DANGER",G/2,X*.27,128,"#1c1e1f",4),H(U,"ENGINS EN",G/2,X*.55,92,"#1c1e1f",3),H(U,"MAN\u0152UVRE",G/2,X*.76,92,"#1c1e1f",3)});{let U=v.map(([G,X])=>{let oe=new Gt(.052,12,8);return oe.translate((G+X)/2,2.575,ut-.5),oe});r.add(new Ye(Tt(U),new Ft({color:new Je(7,4.2,1.8)})))}{let U=new St(92,.9);U.rotateX(-Math.PI/2),U.translate(0,.012,ut-.42);let G=new Ft({color:"#0c0906",transparent:!0,depthWrite:!1});G.onBeforeCompile=oe=>{oe.vertexShader=oe.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),oe.fragmentShader=oe.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <color_fragment>",`float d=${(ut-.15).toFixed(2)}-wP.z;diffuseColor.a=.62*exp(-max(d,0.)*7.)*mix(1.,.25,step(${Nn[0].toFixed(2)},wP.x)*step(wP.x,${Nn[1].toFixed(2)}));`)};let X=new Ye(U,G);X.renderOrder=12,r.add(X)}return E.castShadow=E.receiveShadow=L.castShadow=L.receiveShadow=q.receiveShadow=!0,r}var Lc=[[-45.5,1],[-29.5,1],[-13.5,1],[2.5,1],[18.5,1],[34.5,1],[-37.5,-1],[-21.5,-1],[-5.5,-1],[10.5,-1],[26.5,-1],[42.5,-1]],Dc=33.75,gv=38.9,ri=39.2,is=55.4,Nc=6.9,Md=i=>i>0?38.35:56.15,Sd=1.75;async function bd({leger:i,cube:e,brume:t,usure:n,grain:r}){let s=new yt,o=[],a=[],c=new Je,l=17,u=()=>(l=l*16807%2147483647)/2147483647,d=(L,Y,H=0)=>{let U=L.attributes.position.count,G=new Float32Array(U*4);c.set(Y);for(let X=0;X<U;X++)G.set([c.r,c.g,c.b,H],X*4);return L.setAttribute("peint",new nt(G,4)),L.deleteAttribute("uv"),L.index?L.toNonIndexed():L},h=(L,Y,H,U,G,X,oe,le=0,ue=o)=>{let B=new zt(Y-L,U-H,X-G);B.translate((L+Y)/2,(H+U)/2,(G+X)/2),ue.push(d(B,oe,le))},f=new bt,m=new W(0,1,0),A=(L,Y,H,U,G=8,X=0,oe=H)=>{let le=new W(...L),ue=new W(...Y).sub(le),B=ue.length(),fe=new it(oe,H,B,G,1);fe.applyQuaternion(f.setFromUnitVectors(m,ue.normalize())),fe.translate((L[0]+Y[0])/2,(L[1]+Y[1])/2,(L[2]+Y[2])/2),o.push(d(fe,U,X))},x=await new Promise((L,Y)=>new tn().load("quai/route.webp?v=1",H=>{H.colorSpace=Vt,H.wrapS=H.wrapT=an,H.anisotropy=4,L(H)},0,Y)),p=new St(900,110);p.rotateX(-Math.PI/2),p.translate(0,0,Dc+55);let _=new kt({map:r,roughness:.9});_.onBeforeCompile=L=>{L.uniforms.rou={value:x},L.uniforms.lam={value:Lc.map(([Y,H])=>new Pe(Y,Md(H)+H*Sd))},L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D rou;uniform vec2 lam[${Lc.length}];float rgS;vec3 nS;float hr(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`float x=wP.x,z=wP.z,D=length(vViewPosition),pr=1.-smoothstep(16.,34.,D);vec2 w=fwidth(wP.xz)+.002;
vec3 A=texture2D(map,wP.xz*.9).rgb,B=texture2D(map,wP.xz*.083+.3).rgb,R=texture2D(rou,wP.xz/14.).rgb,R2=texture2D(rou,wP.xz/53.+.37).rgb;A=mix(vec3(.5),A,pr);
float ro=smoothstep(${ri.toFixed(2)},${ri.toFixed(2)}+w.y,z)*smoothstep(${is.toFixed(2)}+w.y,${is.toFixed(2)},z),en=smoothstep(.06,-.06,abs(x+7.4)-4.2)*step(z,${ri.toFixed(2)});
// chaussee : enrobe use, plus clair dans les traces de roues, fissures et joints de goudron
float zc=z-${((ri+is)/2).toFixed(2)},vo=abs(abs(zc)-3.9),pn=exp(-pow((vo-.85)/.34,2.));vec3 c=vec3(.040,.039,.040)*(.45+1.1*R.r)*(.62+.76*A.r)*(.75+.5*R2.r);c=mix(c,c*1.45+.006,pn*.55);c*=1.-.30*exp(-vo*vo*6.)*R2.r;
float gou=R.g,fis=R.b*pr;c=mix(c,vec3(.010),gou*.85);c*=1.-.72*fis;float rg=mix(.90,.52,gou);
// caniveau sale et marquages uses
float cnv=exp(-max(0.,z-${ri.toFixed(2)})*3.2)+exp(-max(0.,${is.toFixed(2)}-z)*3.2);c=mix(c,vec3(.048,.040,.030)*(.5+A.r),clamp(cnv,0.,1.)*.7);
#define TR(a,l,e) (smoothstep((l)+(e),(l)-(e),abs(a)))
float ma=TR(zc,.06,w.y*.6)*TR(abs(fract(x/9.)-.5)*9.,1.5,w.x)+TR(abs(zc)-7.35,.055,w.y*.6);float pas=step(3.3,x)*step(x,7.9);ma=mix(ma,TR(abs(fract((zc+.05)/1.)-.5)*1.,.25,w.y*.6)*step(abs(zc),7.),pas);
float us=smoothstep(.30,.62,A.r*.45+B.r*.35+R.r*.25-.22*pn+.06);c=mix(c,vec3(.34,.325,.29)*(.65+.6*A.r),clamp(ma,0.,1.)*us*(1.-.6*gou)*(1.-.5*fis));
// trottoir : dalles de beton 1,2 m x 0,9 m, joints, entree d'engins en enrobe
vec2 d=vec2(x/1.2+.5*mod(floor(z/.9),2.),z/.9),f=(abs(fract(d)-.5)-.5)*vec2(1.2,.9);vec2 jw=w*.7;float jo=max(smoothstep(-.011-jw.x,-.006,f.x)*min(1.,.02/w.x),smoothstep(-.011-jw.y,-.006,f.y)*min(1.,.02/w.y));float hd=hr(floor(d)+3.);
vec3 t=vec3(.135,.125,.110)*(.72+.42*hd)*(.55+.9*A.r)*(.70+.6*B.r);t=mix(t,t*.5,smoothstep(.56,.72,B.r*.6+R2.r*.4)*.6);t=mix(t,vec3(.022,.021,.014)*(.6+A.r),jo*.9);t*=1.-.45*R.b*pr*step(.7,hd);t=mix(t,vec3(.040,.046,.020)*(.5+A.r),smoothstep(.55,.0,z-${Dc.toFixed(2)}+.5*(B.r-.5))*.8);
vec3 e=vec3(.046,.044,.043)*(.6+.8*A.r)*(.6+.8*R.r);e=mix(e,vec3(.30,.20,.05)*(.5+A.r),step(.5,fract((x+z)*.55))*smoothstep(1.,.9,(z-${(Dc+.35).toFixed(2)})*1.9)*step(${(Dc+.35).toFixed(2)},z)*us*.8);t=mix(t,e,en);
c=mix(t,c,ro);rgS=mix(.93,rg,ro);vec2 n=(A.gb-.5)*mix(.9,1.5,ro)*pr;n.y+=0.;nS=normalize(vec3(n.y,1.,n.x));diffuseColor.rgb=c;vec3 lu=vec3(0.);for(int i=0;i<${Lc.length};i++){vec2 k=wP.xz-lam[i];float r2=dot(k,k);if(r2<90.)lu+=vec3(1.,.55,.22)*pow(${(Nc*Nc).toFixed(1)}/(r2+${(Nc*Nc).toFixed(1)}),2.)*(1.-r2/90.);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgS;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nS,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*lu*1.1;"),i(L,e),t(L,6e4)};let w=new Ye(p,_);s.add(w);let v="#4f4a42",I=(L,Y)=>{for(let H=-90;H<90;H+=1){let U=L<45&&H>-12&&H<-3,G=U?.035:.15;if(Math.abs(H)>46&&H%2)continue;let X=Math.abs(H)>46?2:1;h(H+.004,H+X-.004,-.02,G+(u()-.5)*.008,L+(u()-.5)*.012,Y,c.set(v).multiplyScalar(.8+.4*u()).getStyle())}};I(gv,ri),I(is,is+.3);let E=(L,Y,H)=>{let U=new it(H,H,.012,28);U.translate(L,.004,Y),o.push(d(U,"#1b1c1d"));let G=new it(H*.82,H*.82,.004,28);G.translate(L,.012,Y),o.push(d(G,"#2c2e2f"));for(let X=-3;X<4;X++)h(L-H*.72,L+H*.72,.012,.018,Y+X*H*.2-.012,Y+X*H*.2+.012,"#1a1b1c")};E(-1.4,43.2,.36),E(12.2,50.8,.36),E(-17,45,.36);for(let L of[-2.2,15.5,-20.5]){h(L,L+.75,0,.01,ri+.02,ri+.4,"#151617");for(let Y=0;Y<9;Y++)h(L+.04+Y*.08,L+.065+Y*.08,.008,.02,ri+.05,ri+.37,"#2e3031")}let g="#1d3a36",T=[],R=[];Lc.forEach(([L,Y])=>{let H=Md(Y),U=0;A([L,U,H],[L,U+.14,H],.17,g,14,1,.15),A([L,.14,H],[L,1.1,H],.105,g,14,1,.098),A([L,1.1,H],[L,1.16,H],.115,g,14,1,.1),A([L,1.16,H],[L,6.2,H],.078,g,12,1,.05);for(let fe of[2.9,6.1])A([L,fe,H],[L,fe+.05,H],.082,g,12,1);h(L-.055,L+.055,.42,.78,H-.108*Y-.012,H-.108*Y+.012,"#16302c",1);let G=new jn([[0,6.15],[.02,6.75],[.28,7.22],[.85,7.38],[1.45,7.28]].map(([fe,we])=>new W(L,we,H+Y*fe))),X=new gi(G,18,.036,8);o.push(d(X,g,1)),A([L,6.45,H+Y*.03],[L,7.24,H+Y*.62],.014,g,6,1);let oe=H+Y*Sd,le=new it(.07,.23,.2,18);le.scale(.9,1,1.35),le.translate(L,7.24,oe),o.push(d(le,g,1));let ue=new it(.24,.24,.03,18);ue.scale(.9,1,1.35),ue.translate(L,7.13,oe),o.push(d(ue,"#12211f",1));let B=new Gt(.17,16,8);B.scale(.9,.42,1.35),B.translate(L,7.11,oe),R.push(B),T.push([L,7.08,oe])});{let G="#625c4d",X="#0a3a52";h(-1.9-.12,.9+.12,0,.13,35-.12,37.3+.12,"#57524a"),h(-1.9,.9,.13,1.02,35,37.3,G,1),h(-1.9-.02,.9+.02,1,1.06,35-.03,37.3+.03,"#6e6858",1),h(-1.9-.015,.9+.015,.13,.36,35-.015,37.3+.015,X,1);for(let le of[-1.9,(-1.9+.9)/2-.035,.9-.07])for(let ue of[35,37.3-.07])h(le,le+.07,1.06,2.3,ue,ue+.07,G,1);for(let le of[-1.9,.9-.07])h(le,le+.07,1.06,2.3,(35+37.3)/2-.035,(35+37.3)/2+.035,G,1);h(-1.9,.9,2.22,2.42,35,37.3,G,1),h(-1.9-.32,.9+.32,2.42,2.5,35-.34,37.3+.3,X,1),h(-1.9-.26,.9+.26,2.5,2.56,35-.28,37.3+.24,"#4b4a45");for(let le=0;le<14;le++)h(-1.9-.25+le*.245,-1.9-.2+le*.245,2.56,2.585,35-.28,37.3+.24,"#55534d");A([.9+.03,2.42,35-.04],[.9+.03,.15,35-.04],.028,"#4d5558"),h(-1.9+.35,-1.9+1,2.58,2.9,37.3-.9,37.3-.35,"#77776f"),h(-1.9+.02,.9-.02,1.03,2.24,37.3-.06,37.3-.04,"#6b6350"),h(-1.9+.08,.9-.08,1,1.05,35+.1,35+.62,"#4a3524"),h(-1.9+.5,-1.9+.92,1.05,1.36,35+.3,35+.34,"#15181a"),h(-1.9+.68,-1.9+.74,1.05,1.1,35+.28,35+.4,"#15181a"),h(.9-1,.9-.45,1.35,1.95,37.3-.075,37.3-.06,"#a8a08a"),h(-1.9+1.4,-1.9+1.85,1.02,1.62,35+1.3,35+1.36,"#3a2018");for(let[le,ue,B,fe]of[[-1.9+.07,.9-.07,35+.03,35+.036],[-1.9+.07,.9-.07,37.3-.036,37.3-.03]])h(le,ue,1.06,2.22,B,fe,"#ffffff",0,a);for(let le of[-1.9+.03,.9-.036])h(le,le+.006,1.06,2.22,35+.07,37.3-.07,"#ffffff",0,a);let oe=new Gt(.07,10,6);oe.scale(1.6,.5,1),oe.translate((-1.9+.9)/2,2.18,(35+37.3)/2),R.push(oe)}{h(-2.75-.19,-2.75+.19,0,.05,37.9-.19,37.9+.19,"#2b2e30"),h(-2.75-.15,-2.75+.15,.05,1.02,37.9-.13,37.9+.13,"#a3640e",1),h(-2.75-.17,-2.75+.17,1.02,1.06,37.9-.15,37.9+.15,"#1f2223"),h(-2.75-.11,-2.75+.11,.62,.8,37.9-.136,37.9-.13,"#1f2223"),h(-2.75-.06,-2.75+.62,.84,1,37.9-.21,37.9-.15,"#1f2223",1),h(-2.75+.42,-2.75+.78,.78,1.06,37.9-.24,37.9-.12,"#33383b",1);for(let U=0;U<16;U++)h(-2.75-.1-(U+1)*.5,-2.75-.1-U*.5,.87,.97,37.9-.2,37.9-.16,U%2?"#a39f92":"#7d160d",1);let H=-2.75-8.2;A([H,0,37.9-.18],[H,.84,37.9-.18],.03,"#2b2e30");for(let U of[1,-1])A([H,.84,37.9-.18],[H,1,37.9-.18+U*.07],.014,"#2b2e30")}for(let L=-26;L<27;L+=1.9){if(L>-13&&L<-2.2||Math.abs(L-2.5)<.8||Math.abs(L+13.5)<.8||Math.abs(L-18.5)<.8)continue;A([L,0,38.62],[L,.86,38.62],.04,"#14191b",10,1),A([L,.86,38.62],[L,.9,38.62],.052,"#14191b",10,1);let Y=new Gt(.05,10,6);Y.translate(L,.92,38.62),o.push(d(Y,"#14191b",1)),A([L,.7,38.62],[L,.745,38.62],.042,"#8f8b80",10)}let C=new kt({roughness:.5});C.onBeforeCompile=L=>{L.uniforms.usu={value:n},L.uniforms.gra={value:r},L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>","vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.72+.56*A.r);float e=C.r*.66+A.r*.16+R.r*.3+.12*smoothstep(.9,.05,wP.y),ec=smoothstep(.70,.75,e)*vC.a;vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r);c=mix(c,ro,ec);c*=mix(.62,1.,smoothstep(0.,.35,wP.y));rgM=mix(mix(.85,.62,vC.a),.93,ec);diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(L,e),t(L,6e4)};let F=new Ye(Tt(o),C);s.add(F);let Z=new kt({color:"#05090b",roughness:.06,transparent:!0,opacity:.34,depthWrite:!1});Z.onBeforeCompile=L=>i(L,e);let q=new Ye(Tt(a),Z);q.renderOrder=15,s.add(q);let $=L=>Tt(L.map(Y=>(Y=Y.index?Y.toNonIndexed():Y,Y.deleteAttribute("uv"),Y)));s.add(new Ye($(R),new Ft({color:new Je(7,4.1,1.7)})));{let L=T.map(([U,G,X])=>{let oe=new St(2.6,2.6);return oe.rotateY(Math.PI),oe.translate(U,G,X-.25),oe}),Y=new Ft({color:new Je(1,.5,.18),transparent:!0,depthWrite:!1,blending:vi,toneMapped:!1});Y.onBeforeCompile=U=>{U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=.34*pow(1.-r,2.6)+.25*exp(-r*r*90.);")};let H=new Ye(Tt(L),Y);H.renderOrder=16,s.add(H)}return w.receiveShadow=F.receiveShadow=F.castShadow=!0,s}async function wd({mat:i,cube:e,brume:t,grain:n}){let r=new yt,s=[],o=[],a=[],c=[],l=[],u=new Je,d=await new Promise((p,_)=>new tn().load("quai/mur.webp?v=1",w=>{w.colorSpace=Vt,w.wrapS=w.wrapT=an,p(w)},0,_)),h=(p,_,w)=>{let v=s.length/3,I=p.attributes.position,E=p.attributes.normal;u.set(_);for(let g=0;g<I.count;g++)s.push(I.getX(g),I.getY(g),I.getZ(g)),o.push(E.getX(g),E.getY(g),E.getZ(g)),a.push(u.r,u.g,u.b),c.push(w);for(let g of p.index.array)l.push(v+g)},f=(p,_,w,v,I,E,g,T)=>{let R=new zt(Math.abs(_-p),v-w,E-I);R.translate((p+_)/2,(w+v)/2,(I+E)/2),h(R,g,T)};for(let p of[-1,1]){let _=v=>p*v;f(_(112),_(140),0,21,30,118,"#7f6a4c",1),f(_(111.5),_(112),20.4,21.4,29.6,118,"#8a7c64",0),f(_(111.6),_(112),4.9,5.3,30,118,"#8a7c64",0);for(let v=30;v<=118;v+=11)f(_(111.5),_(112),0,21,v-.5,v+.5,"#8a7c64",0);f(_(111.8),_(116),21.4,24.6,58,80,"#7f6a4c",1),f(_(111.4),_(116.4),24.6,25.3,57.5,80.5,"#8a7c64",0),f(_(93.5),_(110),0,8.2,57.5,84,"#6d6a5f",2),f(_(93.1),_(110.4),8.2,8.7,57.1,84.4,"#4a4d4c",0);let w=86;for(let v=36.5;v<130;v+=18.5){for(let I of[-3.1,3.1]){let E=new it(.75,.85,8.4,14);E.translate(_(w+I),4.2,v),h(E,"#77705f",0)}f(_(w-5),_(w+5),8.3,9.5,v-.9,v+.9,"#77705f",0)}f(_(w-6),_(w+6),9.5,11,27,135,"#7d7665",0),f(_(w-6.3),_(w-5.9),11,11.9,27,135,"#8a8372",0),f(_(w+5.9),_(w+6.3),11,11.9,27,135,"#8a8372",0);for(let v=30;v<135;v+=21){let I=new it(.07,.12,8,6);I.translate(_(w-6.1),15.5,v),h(I,"#3e4648",0),f(_(w-6.1),_(w-3.9),19.3,19.45,v-.06,v+.06,"#3e4648",0),f(_(w-4.4),_(w-3.7),19.2,19.32,v-.14,v+.14,"#ffffff",3)}}let m=new dt;for(let[p,_,w]of[["position",s,3],["normal",o,3],["teinte",a,3],["genre",c,1]])m.setAttribute(p,new nt(new Float32Array(_),w));m.setIndex(l);let A=new gn({map:n});A.onBeforeCompile=p=>{p.uniforms.mur={value:d},p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;uniform sampler2D mur;vec3 fe=vec3(0.);float hb(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`vec3 c=vT;vec2 q=abs(wN.x)>.5?wP.zy:abs(wN.y)>.5?wP.xz:wP.xy;float A=texture2D(map,q*.5).r;vec3 M=texture2D(mur,vec2(q.x/21.,.35+q.y/26.)).rgb;c*=(.5+.75*M.g)*(.75+.5*A);c=mix(c,c*.5,M.r*.5);
if(vG>.5&&vG<1.5&&abs(wN.y)<.5){vec2 v=vec2(q.x/2.75,wP.y<5.?wP.y/5.:(wP.y-5.3)/3.0),f=vec2(fract(v.x),fract(v.y)),w=fwidth(v)*.7;bool b=wP.y<5.;float l=b?.34:.21,h0=b?.0:.18,h1=b?.62:.60,r=b?.22:.14;float x=abs(f.x-.5),d=f.y<h1?l-x:l-length(vec2(x,(f.y-h1)*l/r));float o=smoothstep(-w.x,w.x,d)*(b?1.:smoothstep(h0-w.y,h0+w.y,f.y)),d2=f.y<h1?l+.07-x:l+.07-length(vec2(x,(f.y-h1)*(l+.07)/(r+.05)));float e=smoothstep(-w.x,w.x,d2)*(b?1.:smoothstep(h0-.07-w.y,h0-.07+w.y,f.y));c=mix(c,vec3(.19,.085,.055)*(.6+.7*A),step(5.3,wP.y)*.45*(1.-e));c=mix(c,vec3(.27,.24,.19)*(.6+.6*A),e);float h=hb(floor(v)+(b?7.:0.));c=mix(c,vec3(.035,.042,.05)+.03*h,o);fe=vec3(1.,.5,.16)*o*step(.86,h)*.32;}
else if(vG>1.5&&vG<2.5&&abs(wN.y)<.5){float k=.5+.5*sin(q.x*20.);c*=mix(.75+.4*k,.95,smoothstep(.1,.4,fwidth(q.x)*3.));vec2 v=vec2(q.x/6.5,wP.y/8.2),f=fract(v);float p=step(abs(f.x-.5),.28)*step(f.y,.60);c=mix(c,vec3(.075,.12,.14)*(.7+.5*A),p);}
else if(vG>2.5)fe=vec3(1.,.6,.25)*2.;
c*=mix(.6,1.,smoothstep(0.,2.5,wP.y));diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(p,e),t(p,46e3,45)};let x=new Ye(m,A);return x.renderOrder=4,r.add(x),r}var Uc=()=>{};var Mi={os:[["racine",null,[0,89.518,-0],[-.5,-.5,-.5,.5]],["Pelvis","racine",[0,0,0],[-.5,-.5,-.5,.5]],["Spine","Pelvis",[12.026,-.163,0],[-0,-0,-.0223,.9998]],["L_Thigh","Spine",[-12.021,-.372,8.837],[.0019,.9901,.138,-.0265]],["L_Calf","L_Thigh",[39.904,0,0],[-0,-0,-.0617,.9981]],["L_Foot","L_Calf",[39.669,0,-0],[.0149,-.0197,.0439,.9987]],["L_Toe0","L_Foot",[10.162,13.63,-0],[-0,0,.7071,.7071]],["R_Thigh","Spine",[-12.021,-.372,-8.837],[.0019,.9901,-.138,.0265]],["R_Calf","R_Thigh",[39.904,0,0],[-0,0,-.0617,.9981]],["R_Foot","R_Calf",[39.669,0,-0],[-.0149,.0197,.0439,.9987]],["R_Toe0","R_Foot",[10.162,13.63,0],[-0,0,.7071,.7071]],["Spine1","Spine",[15.317,-.012,-0],[0,0,-.0137,.9999]],["Spine2","Spine1",[15.318,-.012,-0],[-0,-0,.0156,.9999]],["Neck","Spine2",[19.914,1.563,0],[0,-0,.1685,.9857]],["Head","Neck",[6.927,0,-0],[-0,0,-.0729,.9973]],["R_Clavicle","Neck",[-6.207,.709,-7.282],[-.6135,.114,.7713,.1251]],["R_UpperArm","R_Clavicle",[14.108,-0,0],[-.09,-.267,-.0297,.959]],["R_Forearm","R_UpperArm",[28.58,0,0],[0,0,-.1794,.9838]],["R_Hand","R_Forearm",[27.092,0,-0],[.7148,-.0124,.036,.6983]],["L_Clavicle","Neck",[-6.207,.709,7.282],[.6135,-.114,.7713,.1251]],["L_UpperArm","L_Clavicle",[14.108,-0,-0],[.09,.267,-.0297,.959]],["L_Forearm","L_UpperArm",[28.58,-0,-0],[0,-0,-.1794,.9838]],["L_Hand","L_Forearm",[27.092,-0,0],[-.7148,.0124,.036,.6983]]],C:{repos:[2.7333333492279053,41,0],marche:[1.2000000476837158,18,3936],travail:[11.633333206176758,174,5664]},m:[[3418,14316,0,103828],[3146,14124,103828,97460]],g:201288};var si=new bt,rs=new bt,Ru=new bt,Cu=new W,vv=new W,Oc=Mi.os.length,Fc=Oc*4+4,ho=Object.fromEntries(Mi.os.map((i,e)=>[i[0],e])),Ad=async()=>{let[i,e,t]=await Promise.all([fetch("quai/dockers.bin?v=1").then(n=>{if(!n.ok)throw Error("dockers");return n.arrayBuffer()}),...[1,2].map(n=>new tn().loadAsync("quai/docker"+n+".webp?v=1"))]);for(let n of[e,t])n.colorSpace=Lt,n.anisotropy=2;return{b:i,t:[e,t],g:new Int16Array(i.slice(Mi.g))}},Pu=null,fo=(i,e,t)=>{if(!Pu){let r=document.createElement("canvas");r.width=r.height=64;let s=r.getContext("2d"),o=s.createRadialGradient(32,32,2,32,32,32);o.addColorStop(0,"rgba(0,0,0,1)"),o.addColorStop(.45,"rgba(0,0,0,.62)"),o.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=o,s.fillRect(0,0,64,64),Pu=new bn(r)}let n=new Ye(new St(i,e).rotateX(-Math.PI/2),new Ft({map:Pu,color:0,transparent:!0,opacity:t,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));return n.renderOrder=12,n};function Td(i,e,{mat:t,cube:n}){let[r,s,o]=Mi.m[e],a=new Int16Array(i.b.slice(o,o+r*6)),c=new Uint16Array(i.b.slice(o+r*6,o+r*10)),l=new Uint16Array(i.b.slice(o+r*10,o+r*10+s*2)),u=o+r*10+s*2,d=new dt,h=new Float32Array(r*3);for(let v=0;v<r*3;v++)h[v]=a[v]/150;d.setAttribute("position",new nt(h,3)),d.setAttribute("uv",new nt(c,2,!0)),d.setAttribute("normal",new nt(new Int8Array(i.b.slice(u,u+r*4)),4,!0)),d.setAttribute("skinIndex",new nt(new Uint8Array(i.b.slice(u+r*4,u+r*8)),4)),d.setAttribute("skinWeight",new nt(new Uint8Array(i.b.slice(u+r*8,u+r*12)),4,!0)),d.setIndex(new nt(l,1));let f=Mi.os.map(([v,,I,E])=>{let g=new zr;return g.name=v,g.position.fromArray(I),g.quaternion.fromArray(E),g});Mi.os.forEach(([,v],I)=>{v&&f[ho[v]].add(f[I])});let m=new gn({map:i.t[e]});m.onBeforeCompile=v=>t(v,n);let A=new Ps(d,m);A.add(f[0]),A.updateMatrixWorld(!0),A.bind(new Is(f)),A.frustumCulled=!1,A.receiveShadow=!0;let x=new yt;A.scale.setScalar(.01),x.add(A);let p=fo(1.15,1.15,.55);p.position.y=.022,x.add(p);let _=(v,I,E,g)=>{let[T,R,C]=Mi.C[v],F=(I/T%1+1)%1*R,Z=F|0,q=C+Z*Fc,$=C+(Z+1)%R*Fc,L=E*4,Y=i.g;return g.set(Y[q+L],Y[q+L+1],Y[q+L+2],Y[q+L+3]).normalize(),Ru.set(Y[$+L],Y[$+L+1],Y[$+L+2],Y[$+L+3]).normalize(),g.slerp(Ru,F-Z)},w=(v,I,E)=>{let[g,T,R]=Mi.C[v],C=(I/g%1+1)%1*T,F=C|0,Z=i.g;return(Z[R+F*Fc+Oc*4+E]*(1-C+F)+Z[R+(F+1)%T*Fc+Oc*4+E]*(C-F))/100};return{G:x,os:ho,mesh:A,bone:v=>f[ho[v]],pose(v,I,E,g,T){for(let R=0;R<Oc;R++)_(E,g,R,si),T<1&&(_(v,I,R,rs),si.copy(rs.slerp(si,T))),f[R].quaternion.copy(si);for(let R=0;R<3;R++){let C=w(E,g,R),F=T<1?w(v,I,R)*(1-T)+C*T:C;f[0].position.setComponent(R,F)}},plie(v,I){f[ho[v]].quaternion.multiply(si.setFromAxisAngle(Cu.set(0,0,1),I))},vise(v,I,E,g,T=1){if(T<=0)return;let R=f[ho[v]];x.updateMatrixWorld(!0),R.getWorldQuaternion(si),Cu.set(1,0,0).applyQuaternion(si),rs.setFromUnitVectors(Cu,vv.set(I,E,g).normalize()),rs.slerp(Ru.identity(),1-T),rs.multiply(si),R.parent.getWorldQuaternion(si),R.quaternion.copy(si.invert().multiply(rs))}}}async function Ed({X:i,YH:e,mat:t,cube:n,pile:r,met:s,bo:o,M:a,chariot:c}){let l=new yt,u="#4a5054",d="#22272a",h=new Ye(Tt(c),a);l.add(h);let f=[],m=(...C)=>o(...C,f);m(-5.9,5.9,.1,.42,-.35,.35,"#b0591a",13);for(let C of[-1,1]){m(C*5.95-.16,C*5.95+.16,.02,.4,-1.22,1.22,"#b0591a",13);for(let F of[-1.16,1.16])m(C*6.02-.12,C*6.02+.12,-.16,.25,F-.1,F+.1,d,13),m(C*5.6-.3,C*5.6+.3,.05,.34,F*1.06-.04,F*1.06+.04,"#c9a13a",13)}m(-1.9,1.9,.42,.95,-1,1,"#a8690f",13),m(-1.5,1.5,.95,1.25,-.8,.8,u,13);for(let C of[-1.36,1.36])for(let F of[-.85,.85]){let Z=new it(.34,.34,.14,16);Z.rotateX(Math.PI/2),Z.translate(C,1.35,F),s(Z,d,5,f)}let A=new Ye(Tt(f),a);l.add(A);let x=new mn(new it(.022,.022,1,4,1,!0),new gn({color:"#15181a"}),8);x.frustumCulled=!1,l.add(x);let p=new st,_=new bt,w=new W(0,1,0),v=new W,I=new W,E=new W,g=new W(1,1,1),T=fo(14.5,4.6,.5);l.add(T);let R=await Ad();return l.userData.D=R,l.userData.vit=()=>{},l.userData.hommes=[],l.userData.pose=(C,F,Z,q,$,L)=>{h.position.z=C,A.position.set(i,Z,F),A.rotation.x=q;let Y=0;for(let H of[-1.36,1.36])for(let U of[-.85,.85])for(let G of[-.3,.3]){v.set(i+H*1.9+G,e-.4,C+U*2.1),I.set(i+H+G,Z+1.35,F+U),E.copy(v).sub(I);let X=E.length();_.setFromUnitVectors(w,E.multiplyScalar(1/X)),g.set(1,X,1),p.compose(v.add(I).multiplyScalar(.5),_,g),x.setMatrixAt(Y++,p)}x.instanceMatrix.needsUpdate=!0,T.position.set(i,L+.03,F),T.material.opacity=.25+.5*Math.exp(-($-L)/4)},l}async function Rd({mat:i,cube:e,temps:t,pile:n,outils:r}){let{L:s,met:o,bo:a,tige:c,M:l,MP:u,tracteur:d,ROUES:h,formeRoue:f,profil:m}=r,A=new yt,x=[],p=3,_=21.3,w="#a8721a",v="#8f6118",I="#4a5054",E="#22272a",g="#b9b3a4",T="#6d675c",R=(...z)=>a(...z,x),C=(z,de,ne,K,Ae=13,ee=8,re)=>c(z,de,ne,K,Ae,ee,x,re),F=(z,de,ne="#a8790f")=>{let K=Math.hypot(de[0]-z[0],de[1]-z[1],de[2]-z[2]),Ae=Math.max(1,Math.round(K/2));for(let ee of[.55,1.05])C([z[0],z[1]+ee,z[2]],[de[0],de[1]+ee,de[2]],.022,ne,13,4);for(let ee=0;ee<=Ae;ee++){let re=ee/Ae,ye=z[0]+(de[0]-z[0])*re,Te=z[1]+(de[1]-z[1])*re,Me=z[2]+(de[2]-z[2])*re;C([ye,Te,Me],[ye,Te+1.05,Me],.022,ne,13,4)}},Z=29,q=46,$=(z,de,ne,K=w,Ae=v)=>{let re=[z-8.4,z+8.4];for(let be of re)for(let S of[p,_]){R(be-.65,be+.65,2.3,Z+1.6,S-.75,S+.75,K,13.4),R(be-.95,be+.95,2.1,3.1,S-.9,S+.9,Ae,13.4);for(let D of[9,15.5,22.5])R(be-.7,be+.7,D,D+.18,S-.8,S+.8,Ae,13.4)}for(let be of[p,_]){R(z-8.4,z+8.4,2.5,3.9,be-.55,be+.55,K,13.4),R(z-8.4,z+8.4,Z-.2,Z+1.5,be-.6,be+.6,K,13.4);for(let S of re){R(S-2.9,S+2.9,1.45,2.15,be-.42,be+.42,Ae,13.4);for(let D of[-1,1]){R(S+D*1.5-1.15,S+D*1.5+1.15,.62,1.5,be-.36,be+.36,"#000000",16);for(let N of ne?[-.62,.62]:[0]){let te=new it(.4,.4,.2,ne?18:8);if(te.rotateX(Math.PI/2),te.translate(S+D*1.5+N,.41,be),o(te,"#6a6c6a",5,x),ne){let b=new it(.47,.47,.05,18);b.rotateX(Math.PI/2),b.translate(S+D*1.5+N,.41,be+.11),o(b,I,5,x);let J=new it(.15,.15,.52,10);J.rotateX(Math.PI/2),J.translate(S+D*1.5+N,.41,be),o(J,E,5,x)}}}}if(ne)for(let S of[-1,1])C([z+S*(8.4+2.9),.95,be],[z+S*(8.4+3.5),.95,be],.13,E,9,12),R(z+S*(8.4+2.75)-.1,z+S*(8.4+2.75)+.1,.5,1.45,be-.4,be+.4,"#8a1c10",13)}for(let be of re)R(be-.55,be+.55,12.6,14.1,p,_,K,13.4),R(be-.5,be+.5,Z-.2,Z+1.3,p,_,K,13.4),C([be,14,p+.5],[be,Z-.2,(p+_)/2],.34,K,13.4,12),C([be,14,_-.5],[be,Z-.2,(p+_)/2],.34,K,13.4,12);let ye=Z+1.5,Te=ye+1.9;for(let be of[-1,1]){let S=z+be*2.9;R(S-.45,S+.45,ye,Te,0,34,K,13.4),de?C([S,Te-.9,0],[S,Te+24.6,-5.2],.62,K,13.4,8):R(S-.45,S+.45,ye,Te-.1,-25,-.25,K,13.4)}if(!de)for(let be of[-25,-17,-8,-1.5])R(z-2.9,z+2.9,ye+.3,Te-.3,be,be+.6,Ae,13.4);for(let be of[9,26,33.3])R(z-2.9,z+2.9,ye+.3,Te-.3,be,be+.6,Ae,13.4);let Me=5.2;for(let be of[-1,1]){let S=z+be*2.7;C([z+be*8.4,Z+1.4,p],[S,q,Me],.42,K,13.4,12,.34),C([S,q,Me],[z+be*8.4,Z+1.4,_],.24,K,13.4,10),C([S,q,Me],[z+be*2.9,Te,32],.1,Ae,13.4,6),de?C([S,q,Me],[z+be*2.9,Te+20,-4.3],.1,Ae,13.4,6):(C([S,q,Me],[z+be*2.9,Te,-11],.1,Ae,13.4,6),C([S,q,Me],[z+be*2.9,Te,-23],.1,Ae,13.4,6))}R(z-3.2,z+3.2,q-.35,q+.45,Me-.5,Me+.5,K,13.4),R(z-4.9,z+4.9,38.6,39.2,p+.9,p+1.5,Ae,13.4),R(z-3.5,z+3.5,Te,Te+.25,15,29,I,13),R(z-3.2,z+3.2,Te+.25,Te+4.4,16,28,g,13),R(z-3.4,z+3.4,Te+4.4,Te+4.65,15.8,28.2,"#1c4a5c",13)},L=35.2,Y=8.4,H=Z+1.5,U=H+1.9;$(L,!1,!0);{for(let z of[-1,1])F([L+z*3.75,U,-24.5],[L+z*3.75,U,14.6]),R(L+z*3.35,L+z*3.35+.9*(z>0?1:0)+(z<0?-0:0)+.02,U-.08,U,-24.6,15,I,13);F([L-3.9,U+.25,15],[L-3.9,U+.25,29]);for(let z=17.5;z<27;z+=2.2)R(L-3.23,L-3.19,U+2,U+3.1,z,z+1.3,"#000000",14);for(let z=0;z<7;z++)R(L-3.24,L-3.19,U+.7+z*.13,U+.77+z*.13,20,24,E,13);F([L-Y-.55,14.1,p+.9],[L-Y-.55,14.1,_-.9]),F([L+Y+.55,14.1,p+.9],[L+Y+.55,14.1,_-.9]);{let z=L-Y-1.55,de=_-5.6,ne=_-1.1,K=3.1,Ae=1,ee=6,re=(Z-3.1+.6)/ee;R(z-.5,z+.9,K-.08,K,ne-.1,ne+1.1,I,13);for(let ye=0;ye<ee;ye++){let Te=Ae>0?ne:de,Me=Ae>0?de:ne,be=z+(ye%2?.42:-.42);for(let D of[-.34,.34])C([be+D,K,Te],[be+D,K+re,Me],.07,v,13,5);for(let D=1;D<15;D++){let N=D/15,te=Te+(Me-Te)*N;R(be-.34,be+.34,K+re*N-.02,K+re*N+.02,te-.13,te+.13,I,13)}F([be+(ye%2?.36:-.36),K,Te],[be+(ye%2?.36:-.36),K+re,Me]),K+=re;let S=Ae>0?de-1.1:ne;R(z-.85,z+.85,K-.08,K,S,S+1.1,I,13),F([z-.85,K,S],[z-.85,K,S+1.1]),C([z+.85,K-.06,S+.5],[L-Y,K-.06,S+.5],.06,v,13,5),Ae=-Ae}}{let z=[L-Y+4.4,5.9,p+.95];for(let ne of[-.22,.22]){let K=new qr(1.75,.06,6,36);K.translate(z[0],z[1],z[2]+ne),o(K,v,13,x);for(let Ae=0;Ae<5;Ae++){let ee=Ae*.6283;C([z[0]-Math.cos(ee)*1.72,z[1]-Math.sin(ee)*1.72,z[2]+ne],[z[0]+Math.cos(ee)*1.72,z[1]+Math.sin(ee)*1.72,z[2]+ne],.035,v,13,4)}}let de=new it(1.25,1.25,.34,28);de.rotateX(Math.PI/2),de.translate(...z),o(de,"#17191b",9,x),R(z[0]-.3,z[0]+.3,3.9,5.8,p+.5,p+.75,v,13),C([z[0]-1.25,z[1],z[2]],[z[0]-1.25,.05,z[2]+.1],.04,"#17191b",9,6)}R(L-Y+.66,L-Y+1.3,3.9,5.7,_-.5,_+.4,"#8f8a7c",13);for(let z of[-1,1])for(let de of[6.5,17.5])R(L+z*(Y-.7)-.25,L+z*(Y-.7)+.25,12.15,12.6,de-.4,de+.4,E,13),R(L+z*(Y-.7)-.2,L+z*(Y-.7)+.2,12.1,12.16,de-.34,de+.34,"#f0dcae",15);for(let z of[-20,-5,26])for(let de of[-1,1])R(L+de*2.9-.3,L+de*2.9+.3,H-.45,H,z-.4,z+.4,E,13),R(L+de*2.9-.25,L+de*2.9+.25,H-.5,H-.44,z-.34,z+.34,"#f0dcae",15);for(let z of[-2.7,2.7]){let de=new Gt(.22,12,8);de.translate(L+z,q+.75,5.2),o(de,"#d0200f",15,x)}for(let z of[L-Y,L+Y])for(let de of[p,_])R(z-.67,z+.67,3.9,5.3,de-.77,de+.77,"#000000",16)}function G(z){return z}let X=13.4,oe=[];{let z=(...ne)=>a(...ne,oe);z(L-3.3,L+3.3,H-.55,H-.1,0-2.6,0+2.6,I,13);for(let ne of[-1,1])for(let K of[-2,2])z(L+ne*2.9-.5,L+ne*2.9+.5,H-.1,H+0,0+K-.3,0+K+.3,E,5)}let le=await Ed({X:L,YH:H,mat:i,cube:e,pile:n,met:o,bo:a,tige:c,M:l,chariot:oe});A.add(le),A.userData.man=le,R(22.2,170,-.02,.012,_-.16,_+.16,"#1d1b19",9),R(22.2,170,0,.045,_-.035,_+.035,"#8b8a86",5);for(let z of[p,_])R(22.3,22.75,0,1.25,z-.45,z+.45,"#000000",16),C([22.75,1,z],[23,1,z],.16,E,9,12),R(21.5,22.4,0,.5,z-.35,z+.35,T,17);let ue=21;for(let z=1;z<33;z+=2.06){if(z>10.1&&z<16.2)continue;let de=s.length;m(z,z+1.98,ue),x.push(...s.splice(de))}{R(ue-.22,ue+.22,0,1.05,10-.22,10+.18,"#a8690f",13),R(ue-.25,ue+.25,1.05,1.12,10-.25,10+.21,E,13);for(let de=0;de<13;de++)R(ue-.04,ue+.04,.9,1.02,10+.25+de*.48,10+.25+(de+1)*.48,de%2?"#9d978a":"#8a1c10",13);C([ue,0,10+6.5],[ue,.9,10+6.5],.035,"#2b3134",5)}for(let z of[3.3,5.3,26.6,28.9])C([ue+.02,0,z],[ue+.02,3.3,z],.045,"#7b8080",5,8);{let z=[];for(let de=0;de<2;de++)for(let ne=0;ne<2;ne++)for(let K=0;K<[[4,3],[3,4]][de][ne];K++)z.push([88+de*2.62,K*2.602,12+ne*12.8,-Math.PI/2]);A.add(n(z))}$(118,!0,!1,"#5f6c72","#525e63");{let z=(de,ne,K,Ae,ee="#9a8433")=>R(de,ne,.004,.011,K,Ae,ee,5);for(let de of[11.55,15.25])for(let ne=22;ne<84;ne+=4.2)z(ne,ne+2.6,de-.07,de+.07);for(let de of[26.5,64]){z(de,de+2.2,X-.09,X+.09,"#a8a294");for(let ne of[-1,1])for(let K=0;K<7;K++)z(de-.62+K*.12,de-.48+K*.12,X+ne*(.06+K*.07)-.05,X+ne*(.06+K*.07)+.05,"#a8a294")}for(let de of[_-2.3,_+1.9])z(L-Y-3.6,L+Y+3.6,de-.06,de+.06);for(let de=L-Y-3.4;de<L+Y+3;de+=1.5)for(let ne of[_-2.1,_+1.05])for(let K=0;K<5;K++)z(de+K*.16,de+.3+K*.16,ne+K*.16,ne+.17+K*.16)}{let z=(ne,K,Ae)=>{R(ne-.62,ne+.62,.14,.2,K-.42,K+.42,Ae,13);for(let ee of[-1,1])R(ne+ee*.6-.03,ne+ee*.6+.03,.14,.86,K-.42,K+.42,Ae,13),R(ne-.62,ne+.62,.14,.86,K+ee*.4-.03,K+ee*.4+.03,Ae,13),R(ne+ee*.45-.08,ne+ee*.45+.08,0,.14,K-.42,K+.42,E,13);for(let ee=0;ee<16;ee++){let re=ee*37%16/16-.5,ye=ee*53%16/16-.5;R(ne+re*1-.07,ne+re*1+.07,.68+ee%3*.05,.8+ee%3*.05,K+ye*.62-.05,K+ye*.62+.05,ee%4?"#8a6a2a":"#5c5f5e",5)}};z(23.1,26.2,"#2c5a78"),z(24.6,26.25,"#8a1c10"),z(L-8,17.6,"#2c5a78"),z(L+8,17.6,"#2c5a78");let de=(ne,K,Ae=0)=>{for(let ee of[-.5,0,.5])R(ne-.6,ne+.6,Ae+.02,Ae+.1,K+ee-.05,K+ee+.05,"#6a4c2c",9);for(let ee=0;ee<6;ee++)R(ne-.6+ee*.21,ne-.45+ee*.21,Ae+.1,Ae+.13,K-.5,K+.5,"#8a6a42",9)};de(23.2,29.2),de(23.2,29.2,.13),de(23.25,29.15,.26),de(25.1,29.3);for(let[ne,K,Ae,ee]of[[-.55,0,-.45,.45],[.04,.56,-.45,.02],[.04,.56,.06,.46]])R(25.1+ne,25.1+K,.13,.13+(ne<0?.78:Ae<0?.55:.62),29.3+Ae,29.3+ee,ne<0?"#7d6038":"#8f7045",9);for(let ne of[.35,.72])R(24.54,25.11,0+ne,ne+.05,28.84,29.76,"#4a3a22",9);for(let ne=0;ne<4;ne++){let K=new qr(.38,.15,8,20);K.rotateX(Math.PI/2),K.translate(27+ne%2*.05,.15+ne*.28,29.1+ne%3*.04),o(K,"#17191b",9,x)}R(28.6,31,.16,.24,27.9,29.5,I,13),R(28.8,29,0,.16,27.9,29.5,E,13),R(30.6,30.8,0,.16,27.9,29.5,E,13);for(let[ne,K,Ae,ee]of[[28.6,27.9,31,27.9],[28.6,29.5,31,29.5],[28.6,27.9,28.6,29.5],[31,27.9,31,29.5]])F([ne,.24,K],[Ae,.24,ee],"#b8860f");for(let[ne,K]of[[28.6,27.9],[31,27.9],[28.6,29.5],[31,29.5]])C([ne,.2,K],[29.8,2.5,28.7],.03,E,5,6);for(let ne=0;ne<6;ne++)C([28.9+ne*.12,.27,28.9],[30.9,.27+ne*.02,28.3+ne*.1],.02,"#7d8282",5,5);for(let[ne,K]of[[23.4,16.3],[26.2,16.5],[30.9,16.5],[24.6,10.5],[28.2,10.4]])R(ne-.19,ne+.19,0,.04,K-.19,K+.19,E,9),C([ne,.04,K],[ne,.66,K],.14,"#b5401a",9,12,.03),C([ne,.3,K],[ne,.43,K],.098,"#c9c2b0",9,12,.073);{let K=24.099999999999998;R(25.2-1.15,25.2+1.15,0,.15,K-1.05,K+1.05,T,17),R(25.2-1.05,25.2+1.05,.15,2.55,K-.95,K+.95,"#8f8a7c",13),R(25.2-1.07,25.2+.4,1.15,2.1,K-.97,K+.97,"#000000",14);for(let[Ae,ee]of[[-.8,-.29],[-.25,.26],[.3,.8]])R(25.2-1.076,25.2-1.068,1.25,2,K+Ae,K+ee,"#8a5a24",15);for(let Ae=0;Ae<5;Ae++)R(25.2-1.084,25.2-1.077,1.8+Ae*.04,1.825+Ae*.04,K-.8,K-.29,"#8a8272",13);R(25.2-1.084,25.2-1.077,1.25,1.34,K-.8,K+.8,"#1a1511",9),R(25.2-1.084,25.2-1.077,1.34,1.44,K+.42,K+.5,"#1a1511",9),R(25.2-1.084,25.2-1.077,1.34,1.6,K-.16,K+.1,"#1a1511",9),R(25.2-1.084,25.2-1.077,1.34,1.52,K+.6,K+.72,"#8a1c10",13),R(25.2-1.12,25.2-1.05,1.1,1.15,K-.97,K+.97,"#6d7274",13),R(25.2-1.25,25.2+1.25,2.55,2.67,K-1.15,K+1.15,"#1c4a5c",13),R(25.2+.55,25.2+1,.2,2.2,K-.975,K-.955,"#1c4a5c",13),C([25.2+.2,2.67,K+.5],[25.2+.2,4,K+.5],.009,E,5,5),R(25.2-.9,25.2-.4,2.67,3,K-.3,K+.2,"#8a8f90",13)}}{let z=[];for(let ne of[-1,1])for(let K of[6.5,17.5])z.push([L+ne*(Y-.7),12,K,1,.72,.38]);for(let ne of[-20,-5,26])for(let K of[-1,1])z.push([L+K*2.9,H-.6,ne,1,.72,.38]);for(let[ne,K]of[[-36.7,33],[-59.5,14.5]])for(let Ae of[-1.1,-.4,.4,1.1])z.push([ne+Ae,14.9,K-.2,1,.72,.38]);let de=(ne,K,Ae)=>{let ee=new dt;ee.setAttribute("position",new nt(new Float32Array(ne.flatMap(S=>S.slice(0,3))),3)),ee.setAttribute("color",new nt(new Float32Array(ne.flatMap(S=>S.slice(3))),3));let re=document.createElement("canvas");re.width=re.height=64;let ye=re.getContext("2d"),Te=ye.createRadialGradient(32,32,0,32,32,32);Te.addColorStop(0,"rgba(255,255,255,1)"),Te.addColorStop(.12,"rgba(255,255,255,.55)"),Te.addColorStop(.4,"rgba(255,255,255,.13)"),Te.addColorStop(1,"rgba(255,255,255,0)"),ye.fillStyle=Te,ye.fillRect(0,0,64,64);let Me=new kr({size:K,vertexColors:!0,map:new bn(re),transparent:!0,depthWrite:!1,blending:vi,opacity:Ae,fog:!1}),be=new Ls(ee,Me);return be.renderOrder=18,A.add(be),be};de(z,2.6,.55),A.userData.rouge=de([[L-2.7,q+.8,5.2,1,.1,.05],[L+2.7,q+.8,5.2,1,.1,.05],[118-2.7,q+.8,5.2,1,.1,.05],[118+2.7,q+.8,5.2,1,.1,.05]],4.2,1)}{let z=[],de=[],ne=(Me,be,S,D)=>{for(let N of[Me,be,S])z.push(...N),de.push(D,D,D*.97)};ne([-.07,0,-.02],[.07,0,-.02],[0,.05,.34],.62),ne([-.07,0,-.02],[0,-.06,.05],[.07,0,-.02],.42),ne([-.07,0,-.02],[.07,0,-.02],[0,.02,-.34],.6),ne([-.1,0,-.32],[.1,0,-.32],[0,.02,-.12],.62);for(let Me of[-1,1])ne([Me*.05,.02,.14],[Me*.05,.02,-.08],[Me*.36,.07,.12],.55),ne([Me*.05,.02,-.08],[Me*.36,.07,-.05],[Me*.36,.07,.12],.55),ne([Me*.36,.07,.12],[Me*.36,.07,-.05],[Me*.66,.03,-.06],.36),ne([Me*.66,.03,-.06],[Me*.6,.04,.02],[Me*.36,.07,.12],.2);let K=new dt;K.setAttribute("position",new nt(new Float32Array(z),3)),K.setAttribute("color",new nt(new Float32Array(de),3));let Ae=9,ee=new Ft({vertexColors:!0,side:jt}),re=new mn(K,ee,Ae),ye=new st;[[30,17,-14,13,.21],[34,20,-10,17,-.17],[24,14,-22,10,.26],[6,24,-26,20,.14],[-34,13,-12,12,-.22],[-44,19,2,18,.15],[46,38,2,15,.19],[14,11.5,-30,9,.28],[60,27,12,22,-.13]].forEach(([Me,be,S,D,N],te)=>{ye.set(Me,D,N,0,be,te*1.7,0,0,S,0,0,0,0,0,0,1),re.setMatrixAt(te,ye)}),ee.onBeforeCompile=Me=>{Me.uniforms.tps=t,Me.vertexShader=Me.vertexShader.replace("#include <common>",`#include <common>
uniform float tps;`).replace("#include <begin_vertex>",`vec3 C=instanceMatrix[0].xyz;float R=instanceMatrix[1].x,W=instanceMatrix[2].x,F=instanceMatrix[1].y,a=F+tps*W,sg=sign(W);
vec3 transformed=position*1.35;float ba=smoothstep(.1,.5,sin(tps*.55+F*2.3))*sin(tps*9.+F)*.45+.10;transformed.y+=abs(position.x)*ba*1.35;transformed.x*=1.-.12*abs(ba);
float ro=-.35*sg;transformed.xy=mat2(cos(ro),sin(ro),-sin(ro),cos(ro))*transformed.xy;vec2 av=vec2(-sin(a),cos(a))*sg,co=vec2(av.y,-av.x);transformed=vec3(C.x,C.y+sin(tps*.3+F)*1.2,C.z)+vec3(cos(a)*R+co.x*transformed.x+av.x*transformed.z,transformed.y,sin(a)*R+co.y*transformed.x+av.y*transformed.z);`).replace("#include <project_vertex>","vec4 mvPosition=viewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;")},re.frustumCulled=!1,A.add(re)}let B=[0,1].map(z=>{let de=new Ye(Tt(x.filter(ne=>{let K=ne.attributes.peint.array[3];return(K<4.5||K>16.5)==!!z})),z?u:l);return de.castShadow=de.receiveShadow=!0,A.add(de),de}),fe=(z,de,ne,K,Ae,ee,re)=>{let ye=document.createElement("canvas");ye.width=1024,ye.height=Math.round(1024*de/z);let Te=ye.getContext("2d");re(Te,ye.width,ye.height,(D,N,te,b,J)=>{Te.fillStyle=J,Te.font=`700 ${b}px Oswald`,Te.letterSpacing="4px",Te.textAlign="center",Te.textBaseline="middle",Te.fillText(D,N,te)});let Me=new bn(ye);Me.colorSpace=Lt,Me.anisotropy=4;let be=new gn({map:Me,color:"#c4c4c4",alphaTest:.5});be.onBeforeCompile=D=>i(D,e);let S=new Ye(new St(z,de),be);S.position.set(ne,K,Ae),S.rotation.y=ee,S.receiveShadow=!0,A.add(S)},we="#b7962e",Oe="#1b1d1f",Le="#e6dfcc";return fe(2.5,1.02,ue-.05,2.2,4.3,-Math.PI/2,(z,de,ne,K)=>{z.fillStyle=we,z.fillRect(0,0,de,ne),z.strokeStyle=Oe,z.lineWidth=14,z.strokeRect(18,18,de-36,ne-36),K("ZONE DE LEVAGE",de/2,ne*.36,122,Oe),K("ON NE PASSE PAS SOUS LA CHARGE",de/2,ne*.72,56,Oe)}),fe(9,1.1,L-Y-.56,13.35,(p+_)/2,-Math.PI/2,(z,de,ne,K)=>{z.fillStyle=w,z.clearRect(0,0,de,ne),K("PORTIQUE 3",de*.36,ne*.53,96,"#1b1d1f"),K("45 T",de*.8,ne*.53,96,"#1b1d1f")}),fe(2.7,1.9,ue-.05,2.25,27.75,-Math.PI/2,(z,de,ne,K)=>{z.fillStyle="#d8d2c0",z.fillRect(0,0,de,ne),z.fillStyle="#1f5a45",z.fillRect(0,0,de,ne*.24),z.strokeStyle="#1f5a45",z.lineWidth=14,z.strokeRect(7,7,de-14,ne-14),K("S\xC9CURIT\xC9",de/2,ne*.13,118,Le),K("JOURS SANS ACCIDENT",de*.36,ne*.39,62,Oe),K("RECORD \xC0 BATTRE",de*.36,ne*.62,62,Oe),K("JOURS SANS PASTIS",de*.36,ne*.84,62,Oe),[["3",.39],["4",.62],["0",.84]].forEach(([Ae,ee])=>{z.fillStyle="#1b1d1f",z.fillRect(de*.74,ne*(ee-.095),de*.17,ne*.19),K(Ae,de*.825,ne*ee,110,"#e8c23a")})}),A.userData.allege=()=>B.forEach(z=>Uc(z)),A.userData.vit=z=>{A.userData.rouge.material.opacity=.25+.75*Math.pow(.5+.5*Math.sin(z*2.1),3),le.userData.vit(A.userData.fige??z)},A}var zi=[[-96,-1],[-97,-44],[-62,-70]],Cd={value:1};async function Pd({mat:i,cube:e,brume:t,grain:n,temps:r,pile:s}){let o=new yt,a=83,c=()=>(a=a*16807%2147483647)/2147483647,l=()=>c()*2-1,u=new Je,d=S=>new Promise((D,N)=>new tn().load("quai/"+S+".webp?v=1",te=>{te.colorSpace=Vt,te.wrapS=te.wrapT=an,te.anisotropy=4,D(te)},0,N)),h=await d("mur"),f=(S,D,N)=>{let te=new gn({map:n});return te.onBeforeCompile=b=>{b.uniforms.mur={value:h},b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP,wN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;vec4 wq=vec4(transformed,1.);vec3 nq=normal;
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;nq=mat3(instanceMatrix)*nq;
#endif
wq=modelMatrix*wq;wP=wq.xyz;wN=mat3(modelMatrix)*nq;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP,wN;uniform sampler2D mur;vec3 fe=vec3(0.);`).replace("#include <map_fragment>","float ty=vC.a;vec3 c=vC.rgb,an=abs(wN);vec2 q=an.y>.6*length(wN)?wP.xz:an.x>an.z?wP.zy:wP.xy;"+(S?m:A)+"diffuseColor.rgb=c;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),S&&(b.fragmentShader=b.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
{vec3 a=abs(normalize(wN));vec2 q=a.y>.6?wP.xz:a.x>a.z?wP.zy:wP.xy;float k=(vC.a<.5?1.5:vC.a<2.5?1.:.9)*exp(-length(vViewPosition)*.03);if(k>.1){vec3 g=texture2D(map,q*(vC.a<.5?.55:1.1)).rgb-.5;normal=normalize(normal+(viewMatrix*vec4(g.y*k,(g.y+g.z)*.3*k,g.z*k,0.)).xyz);}}`)),i(b,D||e),N&&(b.fragmentShader=b.fragmentShader.replaceAll("RE_Direct( directLight,","if(false)RE_Direct( directLight,")),t(b,9e4,40)},te.customProgramCacheKey=()=>"terminal"+S+(N||0),te},m=`float D=length(vViewPosition),A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r,hE=wP.y+1.25+(B-.5)*.5;
if(ty<.5){c*=(.45+1.1*B)*(.62+.76*A);c=mix(c,c*vec3(.34,.36,.30),smoothstep(.75,.15,hE));c=mix(c,vec3(.030,.042,.014)*(.5+A),smoothstep(.45,.05,hE)*.85);c=mix(c,c*1.25,smoothstep(.55,.95,normalize(wN).y)*.5);} else if(ty<1.5){c*=(.55+.9*A)*(.6+.8*B);float j=min(abs(fract(wP.z/3.1)-.5)*3.1,9.);c*=1.-.5*smoothstep(.03,.0,.0+abs(j-1.55)*1.)*step(.6,an.y);} else if(ty<2.5){vec3 M=texture2D(mur,vec2(q.x/18.,(wP.y+3.3)/4.6*.27)).rgb;c*=(.35+1.25*M.g)*(.6+.8*A);c=mix(c,c*vec3(.45,.47,.42),smoothstep(1.1,.35,hE));c=mix(c,vec3(.030,.045,.014)*(.5+A),smoothstep(.55,.12,hE)*.9);} else {vec3 M2=texture2D(mur,vec2(q.x/15.,.34+wP.y/22.)).rgb;c*=(.50+.8*M2.g)*(.65+.7*A);c=mix(c,c*.5,M2.r*.5);float pr=1.-smoothstep(5.,16.,D);if(pr>0.){float F=texture2D(map,q*4.7).r,E=texture2D(map,q*2.9+.4).g;c*=1.+pr*(F-.5)*.75;c*=1.-pr*.55*smoothstep(.66,.74,E);c=mix(c,vec3(.30,.285,.25)*(.6+.8*F),pr*.5*smoothstep(.74,.83,wP.y+(A-.5)*.14)*step(wP.y,.9));}c=mix(c,vec3(.03,.045,.014)*(.5+A),smoothstep(.45,.1,hE)*.85);}`,A=`if(ty<13.5){float A=texture2D(map,q*1.3).r;if(ty<11.)c*=.7+(ty<7.?.5:.6)*A;else{float B=texture2D(map,q*.19+.3).r;
if(ty<12.5){float a=an.x>an.z?wP.z:wP.x,f=.5+.5*sin(a*11.5+sin(wP.y*2.3+a)*.7),sg=smoothstep(.47,.49,abs(fract(a/.62)-.5));c*=(.62+.34*f)*(.78+.4*B);c=mix(c,c*.45,sg*.6);c=mix(c,vec3(.11,.095,.075)*(.6+.7*A),smoothstep(2.3,1.1,wP.y+(B-.5)*1.2)*.45);float bo=sg*smoothstep(1.52,1.50,wP.y)*smoothstep(1.30,1.32,wP.y);c=mix(c,vec3(.30,.29,.27),bo);c*=mix(.72,1.,smoothstep(3.95,3.70,wP.y));} else {float r=texture2D(map,vec2(q.x*.5,q.y*.07)).r;c*=.66+.5*B+.25*(A-.5);c=mix(c,c*vec3(.55,.48,.42),smoothstep(.48,.75,r)*.6);if(ty>13.2){vec3 h=texture2D(mur,vec2(q.x/17.+.21,wP.y/13.+.1)).rgb;float e=texture2D(map,q*.37).r;c*=.80+.4*e;c=mix(c,vec3(.13,.05,.02)*(.6+.8*A),clamp(smoothstep(.22,.80,h.r)*.8+smoothstep(.475,.53,B*.55+e*.45)*.75,0.,.85));c=mix(c,c*vec3(.5,.45,.42),smoothstep(6.,1.5,wP.y+(B-.5)*3.)*.6);}c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.635,.69,B*.62+A*.38));} c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.74)+.006;}if(ty<7.){float B=texture2D(map,q*.19+.3).r;c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.50,.62,B*.6+A*.4));}}
else if(ty<14.5)c=vec3(.03,.038,.045);
else if(ty<15.5){fe=c*mix(.10,.55,smoothstep(.25,.5,max(c.g,c.b)));c*=.8;}
else{float A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r;float b=step(.5,fract((q.x+q.y)*1.15));c=mix(vec3(.022),vec3(.44,.255,.022),b)*(.6+.6*A);c=mix(c,vec3(.12,.11,.10),smoothstep(.60,.68,B*.6+A*.4)*.7);}`,x=f(0),p=f(1),_=[],w=(S,D,N,te=_)=>{S.index&&(S=S.toNonIndexed()),S.deleteAttribute("uv");let b=S.attributes.position.count,J=new Float32Array(b*4);u.set(D);for(let ae=0;ae<b;ae++)J.set([u.r,u.g,u.b,N],ae*4);return S.setAttribute("peint",new nt(J,4)),te.push(S),S},v=(S,D,N,te,b,J,ae,Ie,xe)=>{let ze=new zt(D-S,te-N,J-b);ze.translate((S+D)/2,(N+te)/2,(b+J)/2),w(ze,ae,Ie,xe)},I=(S,D,N,te,b,J,ae=.03,Ie)=>{let xe=new qs(new Hr(S.map(ze=>new Pe(...ze))),{depth:N-D-2*ae,bevelEnabled:ae>0,bevelSize:ae,bevelThickness:ae,bevelOffset:-ae,bevelSegments:1,curveSegments:1});xe.rotateY(-Math.PI/2),xe.translate(N-ae,0,te),w(xe,b,J,Ie)},E=new bt,g=new W(0,1,0),T=(S,D,N,te,b,J=8,ae,Ie=N)=>{let xe=new W(...S),ze=new W(...D).sub(xe),he=ze.length(),Ee=new it(Ie,N,he,J,1);Ee.applyQuaternion(E.setFromUnitVectors(g,ze.normalize())),Ee.translate((S[0]+D[0])/2,(S[1]+D[1])/2,(S[2]+D[2])/2),w(Ee,te,b,ae)},R=(S,D,N,te,b=24)=>w(new gi(new jn(S.map(J=>new W(...J))),b,D,6),N,4,te);for(let S of[13,15.6])T([-20.95,0,S],[-20.95,3.2,S],.05,"#6f7678",5);let C="#6d675c",F=-20.9,Z=(S,D,N)=>{let te=[[-.3,0],[-.3,.1],[-.15,.3],[-.09,.82],[.09,.82],[.15,.3],[.3,.1],[.3,0]],b=[];for(let ae=0;ae<7;ae++){let[Ie,xe]=te[ae],[ze,he]=te[ae+1];b.push(Ie,xe,S,Ie,xe,D,ze,he,D,Ie,xe,S,ze,he,D,ze,he,S)}for(let[ae,Ie]of[[S,1],[D,-1]])for(let xe=1;xe<7;xe++){let ze=[...te[0],ae],he=[...te[xe],ae],Ee=[...te[xe+1],ae];Ie>0?b.push(...ze,...he,...Ee):b.push(...ze,...Ee,...he)}let J=new dt;J.setAttribute("position",new nt(new Float32Array(b),3)),J.computeVertexNormals(),J.translate(N,0,0),w(J,C,17)};for(let S=1;S<33;S+=2.06)if(!(S>6.4&&S<12.4)&&(Z(S,S+1.98,F+l()*.05),c()<.45)){let D=S+1;v(F-.055,F+.055,.82,.845,D-.1,D+.1,"#3a3f42",5),v(F-.045,F+.045,.845,.915,D-.075,D+.075,"#a8890f",13),T([F,.915,D],[F,.935,D],.048,"#1d2023",5,14);let N=new Gt(.046,14,7,0,6.2832,0,1.5708);N.scale(1,1.25,1),N.translate(F,.935,D),w(N,"#b8640f",15)}{v(F-.22,F+.22,0,1.05,6.1-.22,6.1+.18,"#a8690f",13),v(F-.25,F+.25,1.05,1.12,6.1-.25,6.1+.21,"#1f2426",13);for(let D=0;D<13;D++)v(F-.04,F+.04,.9,1.02,6.1+.25+D*.48,6.1+.25+(D+1)*.48,D%2?"#9d978a":"#8a1c10",13);T([F,0,6.1+6.5],[F,.9,6.1+6.5],.035,"#2b3134",5)}let q=[],$=(S,D,N,te,b)=>q.push([S,D,N,te,b,S]),L=()=>{let S=[],D=(N,te,b,J)=>{let ae=new Ii(N.map(Ie=>new Pe(...Ie)),J);ae.rotateZ(-Math.PI/2),w(ae,te,b,S)};D([[.6,-.5],[.9,-.5],[.97,-.42],[1,-.3],[1,-.08],[.965,-.06],[.965,.06],[1,.08],[1,.3],[.97,.42],[.9,.5],[.6,.5]],"#17181b",9,20),D([[0,.2],[.16,.2],[.2,.3],[.34,.3],[.4,.14],[.52,.2],[.6,.44],[.63,.5]].reverse(),"#85877f",5,18);for(let N of[1])for(let te=0;te<8;te++){let b=te/8*6.283,J=new it(.035,.035,.06,6);J.rotateZ(Math.PI/2),J.translate(N*.32,Math.cos(b)*.27,Math.sin(b)*.27),w(J,"#43474a",5,S)}return Tt(S)},Y=["#234c6d","#7c2a1d","#a39c8b","#2e5646","#9a6a1f","#3d4348","#5d2c3f"],H=null,U=[],G=(S,D,N,te=1,b=0)=>{U.push([S,D,b]);let J=13.6,ae=D+J,Ie=1.26,xe=1.18,ze=3.96;v(S-Ie,S+Ie,xe+.02,ze-.06,D+.05,ae-.05,N,12),v(S-Ie-.02,S+Ie+.02,ze-.1,ze,D,ae,"#8c8a82",13),v(S-Ie-.02,S+Ie+.02,xe-.1,xe+.06,D,ae,"#4a4f52",13),v(S-Ie,S+Ie,xe,ze-.05,D-.03,D+.06,"#9b978c",13);for(let he of[-1,1])v(S+he*Ie-.05,S+he*Ie+.05,xe,ze,D-.02,D+.08,"#8c8a82",13);v(S-Ie,S+Ie,xe,ze-.05,ae-.06,ae+.03,"#99958a",13),v(S-.012,S+.012,xe+.05,ze-.1,ae+.03,ae+.035,"#17191b",5);for(let he of[-.85,-.35,.35,.85])T([S+he,xe+.05,ae+.05],[S+he,ze-.1,ae+.05],.018,"#6d7274",5,6);for(let he of[-.45,.45])v(S+he-.06,S+he+.06,.78,1.08,D+.3,ae-.2,"#2b3033",13);for(let he of[0,1,2])for(let Ee of[-1,1])$(S+Ee*.98,.5,ae-1.7-he*1.32,.5,.4);if(te)for(let he of[-.8,.8])v(S+he-.06,S+he+.06,.05,1.08,D+3.3,D+3.42,"#6b7073",5),v(S+he-.16,S+he+.16,0,.06,D+3.2,D+3.52,"#4a4f52",5);for(let he of[-1,1])v(S+he*1.2-.02,S+he*1.2+.02,.48,.6,D+4.4,ae-5.2,"#8d918f",5),v(S+he*1.2-.02,S+he*1.2+.02,.76,.88,D+4.4,ae-5.2,"#8d918f",5);v(S-1.2,S+1.2,.45,.6,ae-.12,ae-.02,"#3a3f42",13);for(let he of[-1,1]){v(S+he*1-.2,S+he*1+.2,.64,.82,ae-.03,ae+.015,"#22262a",13),v(S+he*1.08-.09,S+he*1.08+.09,.67,.79,ae+.01,ae+.03,"#9c1a12",15),v(S+he*.9-.06,S+he*.9+.06,.67,.79,ae+.01,ae+.03,"#a8590f",15),v(S+he*.95-.3,S+he*.95+.3,.12,.62,ae-.52,ae-.5,"#15171a",9);for(let Ee of[0,1,2]){let M=ae-1.7-Ee*1.32;v(S+he*.98-.24,S+he*.98+.24,1.03,1.06,M-.56,M+.56,"#1d2023",9),v(S+he*.98-.24,S+he*.98+.24,.86,1.06,M+.55,M+.57,"#1d2023",9)}for(let Ee=0;Ee<7;Ee++)v(S+he*1.285-.004,S+he*1.285+.004,1.12,1.17,D+.5+Ee*1.9,D+1.5+Ee*1.9,"#9a8a3a",5);v(S+he*1.285-.006,S+he*1.285+.006,1,1.07,D+6,D+6.14,"#b8640f",15)}v(S-.27,S+.27,.68,.79,ae+.01,ae+.03,"#b3ac98",5);for(let he of[-1,1])for(let Ee=0;Ee<3;Ee++)v(S+he*(.72+Ee*.14)-.055,S+he*(.72+Ee*.14)+.055,1.22,1.72,ae+.032,ae+.036,Ee%2?"#a39d8f":"#8a1c10",13);for(let he of[-.85,-.35,.35,.85]){v(S+he-.05,S+he+.11,1.75,1.8,ae+.05,ae+.09,"#8a8f90",5);for(let Ee of[1.3,2.5,3.7])v(S+he-.045,S+he+.045,Ee-.04,Ee+.04,ae+.03,ae+.07,"#5d6264",5)}if(te)for(let he of[-1,1])I([[0,0],[.34,0],[.1,.24],[0,.24]],S+he*.98-.12,S+he*.98+.12,ae-1.14,"#a8690f",13,0)},X=(S,D,N,te)=>I(S,D,N,te,"#000000",14,0),oe=(S,D,N,te)=>{{let b=new it(.48,.52,.1,20);b.translate(S,1.06,D),w(b,"#202427",5)}if(te){let b=D-4;v(S-.5,S+.5,.52,.92,D-4.5,D+1.15,"#2b3033",13),I([[.1,.92],[0,1.05],[.02,1.62],[.16,2.86],[1.62,2.86],[1.7,1.62],[1.7,.92]],S-1.22,S+.12,b,N,13,.035),X([[-.015,1.66],[.125,2.72],[.16,2.72],[.03,1.66]],S-1.12,S+.02,b),X([[1.69,1.72],[1.64,2.66],[1.66,2.66],[1.71,1.72]],S-1.1,S+0,b);for(let J of[S-1.228,S+.113])X([[.22,1.68],[.32,2.66],[.86,2.66],[.86,1.68]],J,J+.015,b),X([[.94,1.68],[.94,2.66],[1.52,2.66],[1.56,1.68]],J,J+.015,b);v(S-1.28,S+.18,2.86,2.93,b-.06,b+1.76,"#b9b3a4",13),I([[0,.92],[0,1.42],[.18,1.62],[2,1.62],[2,.92]],S+.2,S+1.2,b-.35,N,13,.04);for(let J=0;J<6;J++)v(S+.34,S+1.06,1+J*.085,1.04+J*.085,b-.375,b-.34,"#191c1e",9);v(S-1.24,S+1.24,.5,.92,b-.62,b-.3,"#000000",16);for(let J of[-.95,.95]){let ae=new it(.11,.11,.06,14);ae.rotateX(Math.PI/2),ae.translate(S+J,1.06,b-.33),w(ae,"#e8d9b0",15)}{let J=new it(.08,.09,.17,12);J.translate(S-.5,3.02,b+.5),w(J,"#d8761a",15)}T([S+1,1.55,b+1.85],[S+1,3.2,b+1.85],.065,"#777b7b",5,12),T([S+1,3.2,b+1.85],[S+1,3.32,b+2],.065,"#3a3d3e",5,12);for(let J of[0,1,2])v(S-1.34,S-1.06,.4+J*.26,.43+J*.26,b+.95,b+1.5,"#3a4043",5);T([S-1.3,1.05,b+1.6],[S-1.3,2.5,b+1.55],.018,"#a8790f",13,6);for(let J of[-1,1])v(S+J*.95-.32,S+J*.95+.32,1.1,1.14,D-.62,D+.62,"#1d2023",9),$(S+J*1,.52,D-3.35,.52,.34),$(S+J*.93,.52,D,.52,.56)}else{let b=D-4.35;I([[.04,.6],[0,.95],[0,1.86],[.2,2.95],[.42,3.46],[2.15,3.52],[2.15,1.02],[1.52,1.02],[1.36,1.17],[.9,1.27],[.44,1.17],[.33,.95],[.33,.6]],S-1.24,S+1.24,b,N,13,.045),I([[.62,3.5],[1.8,3.99],[2.15,3.99],[2.15,3.5]],S-1.12,S+1.12,b,N,13,.04),X([[-.02,1.94],[.17,2.9],[.21,2.9],[.03,1.94]],S-1.12,S+1.12,b),I([[.08,2.96],[-.1,2.9],[-.1,2.94],[.1,3.06]],S-1.16,S+1.16,b,"#1b1f22",13,0);for(let J of[S-1.248,S+1.233])X([[.34,1.98],[.48,2.8],[1.3,2.8],[1.3,1.98]],J,J+.015,b);for(let J of[S-1.246,S+1.238]){for(let ae of[.3,1.4])v(J,J+.008,1.3,2.92,b+ae,b+ae+.018,"#120f0e",9);v(J-.012,J+.02,1.78,1.83,b+1.12,b+1.32,"#1b1f22",5)}v(S-.98,S+.98,1.02,1.72,b-.02,b+.02,"#15181a",9);for(let J=0;J<6;J++)v(S-.94,S+.94,1.06+J*.11,1.11+J*.11,b-.05,b+0,"#7b7f7d",5);v(S-1.25,S+1.25,.36,.96,b-.1,b+.24,"#24292c",13),v(S-.3,S+.3,.5,.62,b-.12,b-.09,"#b3ac98",5);for(let J of[-1,1]){v(S+J*.93-.24,S+J*.93+.24,.66,.88,b-.13,b-.09,"#ece0bd",15),v(S+J*1.18-.05,S+J*1.18+.05,.68,.86,b-.125,b-.085,"#b8641a",15),T([S+J*1.24,2.85,b+.28],[S+J*1.46,2.8,b+.1],.016,"#1b1f22",5,6),T([S+J*1.24,2.1,b+.25],[S+J*1.46,2.15,b+.1],.016,"#1b1f22",5,6),I([[0,2.08],[0,2.86],[.12,2.86],[.12,2.08]],S+J*1.46-.12,S+J*1.46+.12,b+.02,"#1b1f22",13,.03),v(S+J*1.1-.16,S+J*1.1+.16,.42,.46,b+1.45,b+1.95,"#555b5d",5),v(S+J*1.1-.16,S+J*1.1+.16,.72,.76,b+1.45,b+1.95,"#555b5d",5);{let ae=new it(.33,.33,1.15,18);ae.rotateX(Math.PI/2),ae.translate(S+J*.86,.72,D-1.45),w(ae,"#90938f",5)}v(S+J*.95-.32,S+J*.95+.32,1.1,1.14,D-.62,D+.62,"#1d2023",9),$(S+J*1.02,.52,D-3.45,.52,.34),$(S+J*.94,.52,D,.52,.58)}v(S-.45,S+.45,.55,.98,D-4,D+1.2,"#2b3033",13),T([S-.9,1,D-2],[S-.9,3.7,D-2],.075,"#8b8e8b",5,12)}};[[-27.2,0],[-31,1],[-34.8,2],[-42.4,3],[-46.2,4],[-50,5],[-57.6,6],[-61.4,1]].forEach(([S,D],N)=>G(S+l()*.12,17.2+l()*.5,Y[D],1,[0,2,3,5,6,7,1,4][N])),G(-38.6,15.4,Y[2],0,4),oe(-38.6,16.6,"#a8690f",1),G(-44.4,1.9+3.2,Y[0],0,1),oe(-44.4,6.3,"#8f2a1c",0),oe(-54.2,11.5,"#a8690f",1);let le=(S,D,N,te,b="#8d8778")=>{let J=new St(D-S,te-N);J.rotateX(-Math.PI/2),J.translate((S+D)/2,.014,(N+te)/2),w(J,b,1)};for(let S=0;S<11;S++)le(-25.35-S*3.8,-25.23-S*3.8,16.6,31.4);for(let S of[-49.1,-39.7])for(let D=1.4;D<15;D+=2.6)le(S,S+.14,D,D+1.5,"#93680f");le(-50,-38.8,1,1.28,"#93680f");let ue=-44.4,B=5.2,fe=-.1,we=-25,Oe=.95,Le=S=>Oe*(fe-S)/(fe-we),z=(S,D,N,te,b,J,ae,Ie)=>{let xe=new zt(1,1,1),ze=xe.attributes.position;for(let Ee=0;Ee<ze.count;Ee++){let M=ze.getZ(Ee)>0?te:N;ze.setXYZ(Ee,ze.getX(Ee)>0?D:S,Le(M)+(ze.getY(Ee)>0?J:b),M)}let he=xe.toNonIndexed();he.computeVertexNormals(),w(he,ae,Ie)},de="#41606a";v(ue-B-1.6,ue+B+1.6,-3.2,.02,-2.4,0,C,17),z(ue-B,ue+B,we,fe-.3,-.16,.02,"#4a4d4c",13);for(let S=-1.2;S>we;S-=1.05)z(ue-B+.25,ue+B-.25,S-.05,S+.05,.02,.045,"#5d605e",5);for(let S of[-1,1]){z(ue+S*B-.28,ue+S*B+.28,we,fe-.5,-1,.62,de,13),z(ue+S*B-.4,ue+S*B+.4,we,fe-.5,.58,.7,de,13),z(ue+S*B-.4,ue+S*B+.4,we,fe-.5,-1.08,-.96,de,13);for(let D=-2;D>we;D-=2.1)z(ue+S*B-.38,ue+S*B+.38,D-.03,D+.03,-.96,.58,de,13);for(let D of[1.15,1.65])z(ue+S*B-.025,ue+S*B+.025,we,fe-.5,D,D+.05,"#a8790f",13);for(let D=-.8;D>we;D-=2.1)z(ue+S*B-.03,ue+S*B+.03,D-.03,D+.03,.7,1.68,"#a8790f",13)}for(let S of[-2.6,0,2.6])z(ue+S-.15,ue+S+.15,we,fe-.5,-.8,-.16,"#2e474f",13);for(let S=0;S<9;S++){let D=ue-B+.5+S*(B*2-1)/9;z(D+.03,D+(B*2-1)/9-.03,we-3.1,we-.05,-.1,0,"#000000",16)}{for(let te of[-1,1]){let b=ue+te*(B+1.5);v(b-1.25,b+1.25,-3.4,1,-21.5-1.9,-21.5+1.9,C,17);for(let J of[-1.1,1.1])v(b-.32,b+.32,1,10.2,-21.5+J-.28,-21.5+J+.28,de,13),v(b-.5,b+.5,.98,1.12,-21.5+J-.45,-21.5+J+.45,"#33393c",13);for(let J=0;J<4;J++){let ae=1.3+J*2.2;T([b,ae,-21.5-1.1],[b,ae+2.1,-21.5+1.1],.07,de,13,8),v(b-.12,b+.12,ae+2.05,ae+2.22,-21.5-1.1,-21.5+1.1,de,13)}T([b-te*.75,Le(-21.5)+.6,-21.5],[b-te*.75,5.6,-21.5],.11,"#9aa0a1",5,12),T([b-te*.75,5.4,-21.5],[b-te*.75,10.2-.2,-21.5],.19,"#a8790f",13,12);{let J=new it(.13,.15,.26,12);J.translate(b,10.2+1.03,-21.5),w(J,"#c23015",15)}for(let J of[-1.1,1.1]){v(b-.335,b+.335,1.12,2.5,-21.5+J-.295,-21.5+J+.295,"#000000",16);for(let ae of[3.2,5.4,7.6])for(let Ie of[-.33,.325])v(b+Ie,b+Ie+.01,ae-.25,ae+.25,-21.5+J-.2,-21.5+J+.2,"#35535d",13);v(b-.55,b-.35,10.2-.5,10.2-.1,-21.5+J-.3,-21.5+J+.3,"#22272a",13),v(b-.54,b-.36,10.2-.53,10.2-.49,-21.5+J-.26,-21.5+J+.26,"#f0dcae",15)}for(let J=0;J<22;J++)v(b+te*.36,b+te*.4,1.2+J*.4,1.24+J*.4,-21.5+.9,-21.5+1.3,"#a8790f",13)}v(ue-B-2.1,ue+B+2.1,10.2,10.2+.85,-21.5-1.35,-21.5-.85,de,13),v(ue-B-2.1,ue+B+2.1,10.2,10.2+.85,-21.5+.85,-21.5+1.35,de,13),v(ue-B-2.1,ue+B+2.1,10.2+.85,10.2+.9,-21.5-1.4,-21.5+1.4,"#33464d",13);for(let te of[-1.35,1.35])for(let b of[.5,1])v(ue-B-2.1,ue+B+2.1,10.2+.9+b,10.2+.94+b,-21.5+te-.02,-21.5+te+.02,"#a8790f",13);for(let te=0;te<=9;te++)for(let b of[-1.35,1.35])v(ue-B-2.1+te*1.6-.02,ue-B-2.1+te*1.6+.02,10.2+.9,10.2+1.92,-21.5+b-.02,-21.5+b+.02,"#a8790f",13);let N=ue+B+.3;v(N,N+2.3,10.2+.9,10.2+3.3,-21.5-1.1,-21.5+1.1,"#9a9586",13),v(N-.03,N+2.33,10.2+1.8,10.2+2.85,-21.5-1.13,-21.5+1.13,"#000000",14);for(let te of[N,N+1.1,N+2.24])for(let b of[-1.12,1.06])v(te-.03,te+.09,10.2+.9,10.2+3.3,-21.5+b,-21.5+b+.07,"#9a9586",13);v(N-.15,N+2.45,10.2+3.3,10.2+3.42,-21.5-1.25,-21.5+1.25,"#33464d",13)}for(let S of[-9,-20,-31]){let D=ue+B+9.5;for(let[te,b]of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]])T([D+te,-3.4,S+b],[D+te*.8,.4,S+b*.8],.34,"#33302c",5,14);v(D-1.6,D+1.6,.3,1.35,S-1.6,S+1.6,C,17);for(let te of[-.8,.8]){let b=new it(.42,.6,.7,16);b.rotateZ(Math.PI/2),b.translate(D-1.95,.2,S+te),w(b,"#15161a",9)}v(D-2.45,D-2.3,-1,1.5,S-1.4,S+1.4,"#1b1d20",9);let N=new Ii([[0,0],[.34,0],[.34,.05],[.2,.1],[.18,.45],[.28,.52],[.28,.62],[0,.68]].map(te=>new Pe(...te)),16);N.translate(D,1.35,S),w(N,"#a8790f",13),T([D+1.3,1.35,S+1.3],[D+1.3,3.1,S+1.3],.05,"#8a8f90",5),v(D+1.2,D+1.4,3.05,3.25,S+1.2,S+1.4,"#2f7d52",15)}for(let[S,D]of[[-.3,-7.4],[-10.6,-18.4],[-21.6,-29.4]]){let N=ue+B+9.9;v(N-.45,N+.45,1.22,1.34,D,S,"#4a4f52",5);for(let te of[-.45,.45]){for(let J of[.5,1])v(N+te-.018,N+te+.018,1.34+J,1.37+J,D,S,"#a8790f",13);let b=Math.ceil((S-D)/1.3);for(let J=0;J<=b;J++){let ae=D+(S-D)*J/b;v(N+te-.022,N+te+.022,1.3,2.37,ae-.022,ae+.022,"#a8790f",13)}v(N+te-.012,N+te+.012,1.34,1.46,D,S,"#a8790f",13)}for(let te=D+.3;te<S;te+=.42)v(N-.44,N+.44,1.34,1.352,te,te+.05,"#6b7073",5);v(N-.36,N-.24,.98,1.22,D,S,"#3b4246",13),v(N+.24,N+.36,.98,1.22,D,S,"#3b4246",13)}v(ue+B+9.4,ue+B+10.4,0,1.3,-.6,.3,C,17);let ne=(S,D)=>{v(S-.19,S+.19,0,.03,D-.19,D+.19,"#1b1d20",9);let N=new it(.035,.14,.62,14);N.translate(S,.34,D),w(N,"#b03d12",13);let te=new it(.078,.103,.14,14);te.translate(S,.4,D),w(te,"#b8b2a4",13)};for(let[S,D]of[[-50.6,1.2],[-38.2,1.2],[-50.6,4.6],[-38.4,7.4],[-50.6,8.2],[-38.4,11.2],[-24.2,2.2],[-25.8,2.3],[-27.6,2.2]])ne(S,D);let K=(S,D)=>{let N=new dt;N.setAttribute("position",new nt(new Float32Array([-.09,0,0,.09,0,0,.09,0,-2.2,-.09,0,0,.09,0,-2.2,-.09,0,-2.2,-.42,0,-2.1,.42,0,-2.1,0,0,-3.3]),3)),N.computeVertexNormals(),N.translate(S,.016,D),w(N,"#9a9484",1)};K(-47.2,15.4),K(-41.6,15.4),le(-49,-39.8,15.9,16.15,"#9a9484"),v(-330,-92,-3.2,0,-.05,70,C,17),[[-150,"#2c4f66"],[-188,"#8a3524"],[-232,"#2c4f66"]].forEach(([S,D],N)=>{let te=(b,J,ae,Ie,xe=1.1)=>T([S+b,ae,J],[S+b,Ie,J],xe*.6,D,13,4);for(let b of[-9,9])te(b,4,0,40),te(b,26,0,36),T([S+b,36,4],[S+b,36,26],.55,D,13,4),T([S+b,14,4],[S+b,14,26],.6,D,13,4),T([S+b,14,26],[S+b,36,4],.35,D,13,4),T([S+b*.35,58,8],[S+b,40,4],.5,D,13,4),T([S+b*.35,58,8],[S+b,36,26],.45,D,13,4);for(let b of[14,40])T([S-9,b,4],[S+9,b,4],.6,D,13,4);T([S-9,36,26],[S+9,36,26],.55,D,13,4);for(let b of[-2.6,2.6]){T([S+b,38,2],[S+b,39,46],.75,D,13,4);let J=N===1?.12:1.28,ae=42;T([S+b,38,2],[S+b,38+Math.sin(J)*ae,2-Math.cos(J)*ae],.7,D,13,4);for(let Ie=1;Ie<7;Ie++){let xe=Ie/7*ae;b>0&&T([S-2.6,38+Math.sin(J)*xe,2-Math.cos(J)*xe],[S+2.6,38+Math.sin(J)*xe,2-Math.cos(J)*xe],.3,D,13,4)}T([S+b,58,8],[S+b,38+Math.sin(J)*ae*.72,2-Math.cos(J)*ae*.72],.16,D,13,4)}v(S-3.5,S+3.5,39.5,44,32,42,"#a39d8d",13);{let b=new it(.5,.5,.8,8);b.translate(S,58.8,8),w(b,"#d03018",15)}});for(let[S,D]of[[-36.7,33],[-59.5,14.5]]){T([S,0,D],[S,15.5,D],.2,"#6f7678",5,10,void 0,.09),v(S-1.3,S+1.3,15.3,15.45,D-.06,D+.06,"#4a4f52",5);for(let N of[-1.1,-.4,.4,1.1])v(S+N-.24,S+N+.24,15,15.3,D-.3,D-.06,"#2b3033",13),v(S+N-.2,S+N+.2,14.97,15.03,D-.28,D-.08,"#f0dcae",15)}{v(-36.5-1.2,-36.5+1.2,0,.2,4.2-1.2,4.2+1.2,C,17),v(-36.5-1.1,-36.5+1.1,.2,2.7,4.2-1.1,4.2+1.1,"#8f8a7c",13),v(-36.5-1.12,-36.5+1.12,1.25,2.25,4.2-1.12,4.2+1.12,"#000000",14);for(let N of[-1.1,1])for(let te of[-1.1,1])v(-36.5+N-.03,-36.5+N+.13,.2,2.7,4.2+te-.03,4.2+te+.13,"#8f8a7c",13);v(-36.5-1.3,-36.5+1.3,2.7,2.84,4.2-1.3,4.2+1.3,"#1c4a5c",13)}{let S=[];for(let D=0;D<2;D++)for(let N=0;N<3;N++){let te=6.9+N*12.7,b=[[3,2,3],[3,3,3]][D][N];for(let J=0;J<b;J++)S.push([-68.5-D*2.62+l()*.04,J*2.602,te+l()*.05,Math.PI/2])}for(let D=0;D<2;D++)for(let N=0;N<2+D;N++)S.push([-71.2-D*.02,N*2.602,0+D*0,Math.PI/2]);o.add(s(S.filter(D=>D[2]>1)))}let Ae=S=>{let[D,N,te]=zi,b=Math.hypot(N[0]-D[0],N[1]-D[1]),J=Math.hypot(te[0]-N[0],te[1]-N[1]),ae=S*(b+J);return ae<b?[D[0]+(N[0]-D[0])*ae/b,D[1]+(N[1]-D[1])*ae/b,Math.atan2(N[0]-D[0],N[1]-D[1])]:[N[0]+(te[0]-N[0])*(ae-b)/J,N[1]+(te[1]-N[1])*(ae-b)/J,Math.atan2(te[0]-N[0],te[1]-N[1])]},ee=43+43.6;for(let S=0;S<22;S++){let[D,N,te]=Ae((S+.5)/22),b=ee/22+.5,J=(ae,Ie,xe,ze,he,Ee)=>{let M=new zt(Ie-ae,ze-xe,b);M.translate((ae+Ie)/2,(xe+ze)/2,0),M.rotateY(te),M.translate(D,l()*.012,N),w(M,he,Ee)};J(-1.5,1.5,-3,.92,"#7d7362",1),J(.95,1.55,.92,1.75,"#8b806d",2),J(.88,1.62,1.75,1.9,"#968a74",1)}{let S=[0,1].map(N=>{let te=new Xs(1,1),b=te.attributes.position;for(let J=0;J<b.count;J++){let ae=b.getX(J),Ie=b.getY(J),xe=b.getZ(J),ze=Math.max(Math.abs(ae),Math.abs(Ie),Math.abs(xe)),he=.55,Ee=.86+.24*Math.abs(Math.sin(Math.round(ae*50)*.37+Math.round(Ie*50)*.71+Math.round(xe*50)*.53+N*2));b.setXYZ(J,ae*(1-he+he/ze)*Ee,Ie*(1-he+he/ze)*Ee,xe*(1-he+he/ze)*Ee)}return te.computeVertexNormals(),te}),D=[[],[]];for(let N=0;N<300;N++){let te=c(),[b,J,ae]=Ae(te),Ie=c()<.5?1:-1,xe=c(),ze=Ie*(1.9+xe*3.1),he=.85+c()*.8,Ee=.55-xe*2.1+l()*.18;D[N%2].push([b+Math.cos(ae)*ze,Ee,J-Math.sin(ae)*ze,he])}for(let N=0;N<46;N++){let te=N/46*6.283*1,b=4.3+c()*2.2;D[N%2].push([zi[2][0]+Math.cos(te)*b,.35-(b-4.3)*.75,zi[2][1]+Math.sin(te)*b,.8+c()*.6])}S.forEach((N,te)=>{let b=N;b.deleteAttribute("uv");let J=b.attributes.position.count,ae=new Float32Array(J*4);u.set("#9a8f7c");for(let ze=0;ze<J;ze++)ae.set([u.r,u.g,u.b,0],ze*4);b.setAttribute("peint",new nt(ae,4));let Ie=new mn(b,p,D[te].length),xe=new st;D[te].forEach(([ze,he,Ee,M],y)=>{xe.compose(new W(ze,he,Ee),new bt().setFromEuler(new Ln(c()*6,c()*6,c()*6)),new W(M*(1+.3*l()),M*(.75+.25*c()),M*(1+.3*l()))),Ie.setMatrixAt(y,xe)}),Ie.computeBoundingSphere(),o.add(Ie)})}{let[S,D]=zi[2];{let N=new it(3.4,3.9,4.3,24);N.translate(S,-.95,D),w(N,C,17)}for(let N of[-.55,.55])for(let te of[-.55,.55])T([S+N*1.35,1.2,D+te*1.35],[S+N*.6,8.2,D+te*.6],.055,"#2c6b4a",13,8);for(let N=0;N<6;N++){let te=1.3+N*1.16,b=.72-N*.066,J=b-.066;for(let[ae,Ie,xe,ze]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])T([S+ae*b,te,D+Ie*b],[S+xe*J,te+1.16,D+ze*J],.028,"#2c6b4a",13,5),T([S+ae*b,te,D+Ie*b],[S+xe*b,te,D+ze*b],.028,"#2c6b4a",13,5)}v(S-.9,S+.9,8.15,8.25,D-.9,D+.9,"#2b3134",13);for(let N of[.5,1])for(let te of[-.88,.88])v(S-.9,S+.9,8.25+N,8.29+N,D+te-.02,D+te+.02,"#2c6b4a",13),v(S+te-.02,S+te+.02,8.25+N,8.29+N,D-.9,D+.9,"#2c6b4a",13);{let N=new it(.24,.24,.55,14);N.translate(S,8.75,D),w(N,"#3fd084",15)}{let N=new it(.05,.32,.22,14);N.translate(S,9.15,D),w(N,"#2b3134",13)}}{let S=L(),D=new mn(S,x,q.length),N=new st;q.forEach(([te,b,J,ae,Ie],xe)=>{N.compose(new W(te,b,J),new bt().setFromAxisAngle(new W(1,0,0),c()*6),new W(Ie,ae,ae)),D.setMatrixAt(xe,N)}),D.computeBoundingSphere(),D.castShadow=D.receiveShadow=!0,o.add(D)}let re=[0,1].map(S=>{let D=new Ye(Tt(_.filter(N=>{let te=N.attributes.peint.array[3];return(te<4.5||te>16.5)==!!S})),S?p:x);return D.castShadow=D.receiveShadow=!0,o.add(D),D});try{await document.fonts.load("700 40px Oswald")}catch{}{let S=[["GAL\xC8RE & CO","On rame pour vous","#e9dfc6","#d9912c","rame"],["FADA EXPRESS","Livr\xE9 un jour, c\u2019est promis","#f0e3c2","#d9912c","soleil"],["TRANS\u2019PIRE","Sans clim depuis 1974","#f1e4cc","#e2b23c","goutte"],["SIESTE & FILS","On livre apr\xE8s la sieste","#274a63","#a8351f","lune"],["PEUCH\xC8RE","Logistique. On fait ce qu\u2019on peut","#7c2a1d","#274a63","coeur"],["DEMAIN","SANS FAUTE. Depuis toujours","#ece2cc","#d9a63c","horloge"],["CARTON PLEIN","Fragile. Enfin, avant","#2b2118","#f0e3c2","carton"],["PAUM\xC9","Transports. On arrive, on cherche","#ece2cc","#d9912c","fleche"]],D=document.createElement("canvas");D.width=2048,D.height=1536;let N=D.getContext("2d");N.textBaseline="middle";let te=(he,Ee,M,y,O,se)=>{N.save(),N.translate(Ee,M),N.scale(y/50,y/50),N.fillStyle=N.strokeStyle=O,N.lineWidth=9,N.lineCap=N.lineJoin="round";let j=ve=>{N.beginPath(),ve.forEach((ie,ce)=>ce?N.lineTo(...ie):N.moveTo(...ie))},Se=(ve,ie,ce,De=0,Be=7)=>{N.beginPath(),N.arc(ve,ie,ce,De,Be)};if(he==="rame")for(let ve of[-1,1])j([[ve*40,-44],[-ve*22,24]]),N.stroke(),N.save(),N.translate(-ve*30,34),N.rotate(ve*.74),N.beginPath(),N.ellipse(0,0,11,21,0,0,7),N.fill(),N.restore();else if(he==="soleil"){Se(0,0,23),N.fill();for(let ve=0;ve<10;ve++){let ie=ve*.6283;j([[Math.cos(ie)*33,Math.sin(ie)*33],[Math.cos(ie)*46,Math.sin(ie)*46]]),N.stroke()}}else if(he==="goutte")for(let[ve,ie,ce]of[[-14,4,1],[26,-18,.55]])N.beginPath(),N.moveTo(ve,ie-44*ce),N.bezierCurveTo(ve+10*ce,ie-14*ce,ve+28*ce,ie,ve+28*ce,ie+14*ce),N.arc(ve,ie+14*ce,28*ce,0,Math.PI),N.bezierCurveTo(ve-28*ce,ie,ve-10*ce,ie-14*ce,ve,ie-44*ce),N.fill();else he==="lune"?(N.beginPath(),N.arc(-6,4,40,.5,5.2),N.quadraticCurveTo(-22,8,29,23),N.fill(),N.font="700 34px Oswald",N.textAlign="center",N.fillText("z",20,-4),N.font="700 24px Oswald",N.fillText("z",40,-28)):he==="coeur"?(N.beginPath(),N.moveTo(0,42),N.bezierCurveTo(-70,-4,-34,-58,0,-22),N.bezierCurveTo(34,-58,70,-4,0,42),N.fill()):he==="horloge"?(Se(0,0,40),N.stroke(),j([[0,-24],[0,0],[18,12]]),N.stroke()):he==="carton"?(N.lineWidth=8,j([[-38,-16],[0,-32],[38,-16],[38,26],[0,42],[-38,26],[-38,-16],[0,0],[38,-16]]),N.stroke(),j([[0,0],[0,42]]),N.stroke()):(j([[-40,26],[-40,-4],[14,-4],[14,-34],[-14,-34],[-14,34],[36,34]]),N.stroke(),j([[22,18],[40,34],[22,48]]),N.stroke());N.restore()},b=(he,Ee,M,y,O,se,j="left")=>{N.fillStyle=se,N.letterSpacing=y>60?"5px":"2px",N.font=`700 ${y}px Oswald`;let Se=N.measureText(he).width;Se>O&&(N.font=`700 ${Math.floor(y*O/Se)}px Oswald`),N.textAlign=j,N.fillText(he,Ee,M)};S.forEach(([he,Ee,M,y,O],se)=>{let j=se%2*1024,Se=(se>>1)*256;te(O,j+118,Se+122,84,y),b(he,j+236,Se+98,148,760,M),N.fillStyle=y,N.fillRect(j+238,Se+181,70,8),b(Ee,j+326,Se+187,46,670,M);let ve=se%4*512,ie=1024+(se>>2)*256;te(O,ve+256,ie+72,60,["#b0591a","#b86a10","#9c6a10","#a8351f","#a8351f","#9c6a10","#6d4a22","#b0591a"][se]),b(he,ve+256,ie+184,96,470,"#1d2f3d","center")}),N.globalCompositeOperation="destination-out";for(let he=0;he<1500;he++)N.globalAlpha=c()*.42,N.fillRect(c()*2048,c()*1536,1+c()*6,14+c()*70);N.globalAlpha=.22;for(let he=0;he<2048;he+=69)N.fillRect(he,0,5,1024);let J=new bn(D);J.colorSpace=Lt,J.anisotropy=4;let ae=[],Ie=(he,Ee,M,y,O,se,j,Se)=>{let ve=new St(O,se),ie=ve.attributes.uv,[ce,De,Be,V]=Se?[he%4*.25,1-(1024+(he>>2)*256+256)/1536,.25,1/6]:[he%2*.5,1-((he>>1)*256+256)/1536,.5,1/6];for(let ge=0;ge<4;ge++)ie.setXY(ge,ce+ie.getX(ge)*Be,De+ie.getY(ge)*V);ve.rotateY(j),ve.translate(Ee,M,y),ae.push(ve)};for(let[he,Ee,M]of U)Ie(M,he+1.286,2.62,Ee+6.8,9.2,2.3,Math.PI/2),Ie(M,he,2.55,Ee-.045,2.3,1.15,Math.PI,1);let xe=new gn({map:J,transparent:!0,depthWrite:!1,color:"#b4b4b4",polygonOffset:!0,polygonOffsetFactor:-2});xe.onBeforeCompile=he=>i(he,e);let ze=new Ye(Tt(ae),xe);ze.receiveShadow=!0,ze.renderOrder=3,o.add(ze),H=he=>{let Ee=ae.length;Ie(he,1.286,2.62,6.8,9.2,2.3,Math.PI/2),Ie(he,-1.286,2.62,6.8,9.2,2.3,-Math.PI/2),Ie(he,0,2.55,-.045,2.3,1.15,Math.PI,1);let M=new Ye(Tt(ae.splice(Ee)),xe);return M.renderOrder=3,M}}let ye=(S,D,N,te,b,J,ae)=>{let Ie=document.createElement("canvas");Ie.width=1024,Ie.height=Math.round(1024*D/S);let xe=Ie.getContext("2d");xe.scale(1.6,1.6),ae(xe,640,Ie.height/1.6);let ze=new bn(Ie);ze.colorSpace=Lt,ze.anisotropy=4;let he=new gn({map:ze,color:"#c4c4c4",alphaTest:.5});he.onBeforeCompile=M=>i(M,e);let Ee=new Ye(new St(S,D),he);Ee.position.set(N,te,b),Ee.rotation.y=J,Ee.receiveShadow=!0,o.add(Ee)},Te=(S,D,N,te,b,J,ae="center")=>{S.fillStyle=J,S.font=`700 ${b}px Oswald`,S.letterSpacing="3px",S.textAlign=ae,S.textBaseline="middle",S.fillText(D,N,te)};ye(3.2,1.3,-20.86,2.55,14.3,Math.PI/2,(S,D,N)=>{S.fillStyle="#2b6285",S.fillRect(0,0,D,N),S.strokeStyle="#d8d2c0",S.lineWidth=7,S.strokeRect(12,12,D-24,N-24),Te(S,"TERMINAL RO-RO",D/2,N*.37,78,"#e6dfcc"),Te(S,"ACC\xC8S R\xC9SERV\xC9 AUX CHAUFFEURS",D/2,N*.72,33,"#e6dfcc")}),ye(3,.9,ue,10.43,-20.1,0,(S,D,N)=>{S.fillStyle="#b7a13a",S.fillRect(0,0,D,N),S.strokeStyle="#1b1d1f",S.lineWidth=12,S.strokeRect(10,10,D-20,N-20),Te(S,"RAMPE 2",D/2,N*.54,128,"#1b1d1f")}),ye(.62,.62,-20.84,1.28,9.4,Math.PI/2,(S,D,N)=>{S.fillStyle="#d8d2c0",S.beginPath(),S.arc(D/2,N/2,D*.49,0,7),S.fill(),S.fillStyle="#8a1c10",S.beginPath(),S.arc(D/2,N/2,D*.46,0,7),S.fill(),S.fillStyle="#d8d2c0",S.fillRect(D*.18,N*.42,D*.64,N*.16)});let Me=new Ft({color:new Je(.25,1,.55),transparent:!0,depthWrite:!1,blending:vi,toneMapped:!1,fog:!1});Me.onBeforeCompile=S=>{S.uniforms.lu=Cd,S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;uniform float lu;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=lu*(.55*pow(1.-r,3.)+.9*exp(-r*r*120.));")};let be=new Ye(new St(6,6),Me);return be.position.set(zi[2][0],8.75,zi[2][1]),be.renderOrder=17,o.add(be),o.userData.allege=()=>re.forEach(S=>Uc(S)),o.userData.outils={L:_,met:w,bo:v,tige:T,M:x,MP:p,tracteur:oe,ROUES:q,formeRoue:L,profil:Z,remorque:G,marque:H,fab:f,RA:ue},o.userData.vit=(S,D)=>{be.quaternion.copy(D.quaternion);let N=S%4/4;Cd.value=.22+1.1*Math.exp(-Math.pow((N-.5)*9,2))},o}function Id(){let i=null,e=null,t=null,n=null,r=null,s=!0,o=()=>{try{return localStorage.getItem("bd_son")!=="0"}catch{return!0}},a=()=>e&&e.state==="running",c=(h,f,m,A=0,x=h,p="sine")=>{let _=e.currentTime+A,w=e.createOscillator(),v=e.createGain();w.type=p,w.frequency.setValueAtTime(h,_),w.frequency.exponentialRampToValueAtTime(x,_+f),v.gain.setValueAtTime(0,_),v.gain.linearRampToValueAtTime(m,_+.006),v.gain.exponentialRampToValueAtTime(5e-4,_+f),w.connect(v),v.connect(t),w.start(_),w.stop(_+f+.05)},l=(h,f,m,A=0,x=.8)=>{let p=e.currentTime+A,_=e.createBufferSource(),w=e.createBiquadFilter(),v=e.createGain();_.buffer=n,_.playbackRate.value=.9+Math.random()*.2,w.type="bandpass",w.frequency.value=h,w.Q.value=x,v.gain.setValueAtTime(0,p),v.gain.linearRampToValueAtTime(m,p+.01),v.gain.exponentialRampToValueAtTime(5e-4,p+f),_.connect(w),w.connect(v),v.connect(t),_.start(p,Math.random()),_.stop(p+f+.05)},u=()=>{let h=window.AudioContext||window.webkitAudioContext;if(!h)return;e=new h;let f=e.createDynamicsCompressor(),m=e.createBiquadFilter();f.threshold.value=-20,f.ratio.value=4,m.type="lowpass",m.frequency.value=2600,t=e.createGain(),t.gain.value=0,t.connect(m),m.connect(f),f.connect(e.destination),n=e.createBuffer(1,e.sampleRate*2.5,e.sampleRate);let A=n.getChannelData(0);for(let v=0;v<A.length;v++)A[v]=Math.random()*2-1;let x=e.createBufferSource(),p=e.createBiquadFilter(),_=e.createGain();x.buffer=n,x.loop=!0,p.type="lowpass",p.frequency.value=260,_.gain.value=.05,x.connect(p),p.connect(_),_.connect(t),x.start(),r=e.createGain(),r.gain.value=0;let w=e.createBiquadFilter();w.type="lowpass",w.frequency.value=300,r.connect(t),w.connect(r);for(let[v,I]of[[74,.5],[111,.3],[148.6,.22]]){let E=e.createOscillator(),g=e.createGain();E.type="triangle",E.frequency.value=v,g.gain.value=I,E.connect(g),g.connect(w),E.start()}},d=()=>{if(!e)return;let h=o()&&s;h&&e.state!=="running"&&e.resume().catch(()=>{}),t.gain.setTargetAtTime(h?.9:0,e.currentTime,.2)};return{reveille(){try{!e&&o()&&u(),d()}catch{}},visible(h){s=h,d(),e&&!h&&setTimeout(()=>{s||e.suspend().catch(()=>{})},700)},treuil(h){a()&&r.gain.setTargetAtTime(.22*Math.min(1,h),e.currentTime,.18)},vent(h){if(a()){if(!i){let f=e.createBufferSource(),m=e.createBiquadFilter();i=e.createGain(),i.gain.value=0,f.buffer=n,f.loop=!0,f.playbackRate.value=.6,m.type="bandpass",m.frequency.value=340,m.Q.value=.5,f.connect(m),m.connect(i),i.connect(t),f.start()}i.gain.setTargetAtTime(.02+.13*h*(.7+.3*Math.sin(e.currentTime*.9)),e.currentTime,.4)}},klaxon(){if(a())for(let h of[0,.28])c(330,.2,.09,h,330,"triangle"),c(415,.2,.06,h,415,"triangle")},clac(){a()&&(l(1500,.05,.22),c(230,.16,.2,0,120,"triangle"),c(640,.12,.05,.012,520))},cran(){a()&&l(900,.035,.07)},grince(){a()&&(l(520,.16,.16,0,5),c(170,.14,.05,0,205,"triangle"))},bac(h=0){a()&&(l(1100,.09,.22),c(175,.5,.2,0,150,"triangle"),c(392*Math.pow(1.0595,Math.min(9,h*2)),.5,.07,.05),c(588*Math.pow(1.0595,Math.min(9,h*2)),.55,.05,.11),l(1400,.05,.08,.12))},tombe(){a()&&(c(140,.25,.16,0,90,"triangle"),l(800,.08,.12),l(1e3,.06,.07,.17),l(1e3,.05,.04,.28))},pose(){a()&&(c(64,.8,.42,0,40),l(180,.5,.35,0,.5))},voix(){a()&&(c(300,.16,.05,0,250,"triangle"),c(260,.22,.05,.18,210,"triangle"))},gagne(h=0){if(a()){let f=Math.pow(1.0595,Math.min(7,h*2));[392,494,587].forEach((m,A)=>c(m*f,.55+A*.2,.055,.05+A*.13))}}}}var Ld=[{cle:"sifflet",nom:"Sifflet \xE0 bille",pour:"Placeur ro-ro",r:0,prix:160,v:[.3,.5,.7],dit:i=>`Le chauffeur r\xE9agit ${Math.round(i*100)} % plus vite`,txt:"M\xEAme les sourds se retournent."},{cle:"batons",nom:"B\xE2tons lumineux",pour:"Placeur ro-ro",r:0,prix:220,v:[.25,.4,.55],dit:i=>`Une rayure te co\xFBte ${Math.round(i*100)} % de moins`,txt:"Vol\xE9s \xE0 l\u2019a\xE9roport de Marignane, para\xEEt-il."},{cle:"visseuse",nom:"Visseuse neuve",pour:"Saisissage",r:1,prix:480,v:[.1,.2,.3],dit:i=>`Batterie jamais \xE0 plat, serre ${Math.round(i*100)} % plus vite`,txt:"Charg\xE9e. Oui, vraiment charg\xE9e."},{cle:"barre",nom:"Barre rallong\xE9e",pour:"Saisissage",r:0,prix:190,v:[.12,.22,.32],dit:i=>`Les cha\xEEnes demandent ${Math.round(i*100)} % de force en moins`,txt:"Un bout de tuyau, mais bien choisi."},{cle:"gants",nom:"Gants qui collent",pour:"Les twists",r:0,prix:200,v:[.08,.16,.24],dit:i=>`Le bac \xE0 twists pardonne ${Math.round(i*100)} cm de plus`,txt:"On les enl\xE8ve le soir, avec de la patience."},{cle:"talkie",nom:"Talkie-walkie",pour:"Les twists",r:1,prix:420,v:[.6,1.2,1.8],dit:i=>`${String(i).replace(".",",")} s de plus pour crier au portiqueur`,txt:"Canal 7. Le 8, c\u2019est la pizzeria."},{cle:"spanner",nom:"Spanner long",pour:"Les barres",r:0,prix:240,v:[.12,.22,.32],dit:i=>`Les ridoirs se serrent ${Math.round(i*100)} % plus vite`,txt:"Il ne rentre pas dans le vestiaire."},{cle:"siege",nom:"Si\xE8ge suspendu",pour:"Portiqueur",r:1,prix:650,v:[.14,.26,.38],dit:i=>`Le conteneur balance ${Math.round(i*100)} % de moins`,txt:"Ton dos te dit merci. Le conteneur aussi."},{cle:"camera",nom:"Cam\xE9ra de spreader",pour:"Portiqueur",r:1,prix:560,v:[4,8,12],dit:i=>`${i} s de plus avant de perdre des points`,txt:"On voit enfin ce qu\u2019on fait."},{cle:"thermos",nom:"Thermos de M\xE9m\xE9",pour:"Tous les postes",r:2,prix:1400,v:[.05,.08,.12],dit:i=>`Toutes tes paies, + ${Math.round(i*100)} %`,txt:"Personne ne sait ce qu\u2019il y a dedans."}],_v=[{cle:"pan",nom:"Pan bagnat",pour:"Une fois, au prochain poste",r:0,dit:()=>"Ta prochaine paie, + 30 %",txt:"L\u2019huile coule jusqu\u2019au coude."},{cle:"cafe",nom:"Caf\xE9 du foyer",pour:"Une fois, au prochain poste",r:0,dit:()=>"Tes \xE9toiles comptent double",txt:"La cuill\xE8re tient debout toute seule."}],yv=[{cle:"petrole",nom:"Gilet p\xE9trole",r:0,prix:180,c:["#12586b","#f2e3b8","#e9eef0"]},{cle:"rascasse",nom:"Gilet rascasse",r:0,prix:180,c:["#a32a1c","#ffb04a","#ece4d6"]},{cle:"minuit",nom:"Gilet minuit",r:1,prix:520,c:["#1a2140","#5fd0e6","#dff6ff"]},{cle:"calanque",nom:"Gilet calanque",r:1,prix:520,c:["#1f9d8a","#fff2d2","#f4f7f4"]},{cle:"rose",nom:"Gilet flamant",r:1,prix:620,c:["#e0558a","#ffe27a","#fff4f4"]},{cle:"or",nom:"Gilet noir et or",r:2,prix:3200,c:["#15151a","#d9a93e","#ffe39a"]}],Mv=[{cle:"chauffe",nom:"Bleu de chauffe",r:0,prix:300,txt:"Il se lave tout seul au bout de dix ans."},{cle:"virage",nom:"Virage nord",r:0,prix:450,txt:"Pour les soirs de match, et les lendemains."},{cle:"boule",nom:"Dimanche au boulodrome",r:0,prix:600,txt:"Mauvaise foi incluse."},{cle:"mistral",nom:"Coupe-vent Mistral",r:1,prix:900,txt:"Il claque au vent, mais ne l\xE2che rien."},{cle:"cuir",nom:"Blouson de Karim",r:1,prix:1500,et:20,txt:"Il jure que c\u2019est du cuir."},{cle:"capitaine",nom:"Capitaine au long cours",r:2,prix:2800,et:34,txt:"Le navire est rest\xE9 \xE0 quai. L\u2019uniforme, non."},{cle:"costume",nom:"Costume de l\u2019Estaque",r:2,prix:5e3,et:52,txt:"Pour signer des papiers sans les lire.",hors:1},{cle:"legende",nom:"La L\xE9gende",r:2,prix:15e3,et:108,txt:"On t\u2019entend arriver sans que tu parles.",hors:1},{cle:"pyjama",nom:"Pyjama de garde",r:1,prix:0,seul:1,txt:"Embauche \xE0 six heures, r\xE9veil \xE0 moins cinq."},{cle:"touriste",nom:"Touriste perdu",r:1,prix:0,seul:1,txt:"Il cherche la plage depuis mardi."},{cle:"pasteque",nom:"Past\xE8que de juillet",r:1,prix:0,seul:1,txt:"Ne reste pas trop longtemps au soleil."},{cle:"sardine",nom:"Sardine fra\xEEche",r:1,prix:0,seul:1,txt:"Celle qui a bouch\xE9 le port, c\u2019est toi."},{cle:"homard",nom:"Homard de la rade",r:2,prix:0,seul:1,txt:"On \xE9vite de te parler de cuisson."},{cle:"disco",nom:"Fi\xE8vre du samedi",r:2,prix:0,seul:1,txt:"On te voit depuis le Frioul."},{cle:"scaphandre",nom:"Scaphandrier",r:2,prix:0,seul:1,txt:"Pour chercher le t\xE9l\xE9phone tomb\xE9 \xE0 l\u2019eau."},{cle:"roi",nom:"Roi du port",r:2,prix:0,seul:1,txt:"\xC9lu par lui-m\xEAme, \xE0 l\u2019unanimit\xE9."}],Sv=[{cle:"glaciere",nom:"Glaci\xE8re",r:0,prix:150,txt:"Trois gla\xE7ons, et beaucoup d\u2019optimisme."},{cle:"chaise",nom:"Chaise de camping",r:0,prix:220,txt:"Interdite sur le quai. Donc confortable."},{cle:"poste",nom:"Poste radio",r:1,prix:700,txt:"Il ne capte que les matchs perdus."},{cle:"gabian",nom:"Gaston le gabian",r:2,prix:2600,txt:"Il ne t\u2019aime pas. Il aime ton sandwich."}],po=(i,e)=>i.map(t=>({...t,genre:e})),U2=[...po(Ld,"matos"),...po(_v,"coups"),...po(yv,"gilets"),...po(Mv,"tenues"),...po(Sv,"decos")];var bv=(i,e)=>((i||{}).matos||{})[e]||0;var mo=i=>{let e=window.COMPTE&&window.COMPTE.jeu,t=Ld.find(r=>r.cle===i),n=Math.min(3,bv(e,i));return n?t.v[n-1]:0};var Ud=[[0,"Docker occasionnel",1],[4,"Nouveau docker",1.1],[10,"Docker",1.2],[20,"Chauffeur",1.3],[34,"Pointeur",1.4],[52,"Docker mensuel",1.55],[76,"Contrema\xEEtre",1.7],[108,"Chef de service",1.9],[150,"Directeur du port",2.2],[210,"L\xE9gende du port",2.6]],Lu=12,Dd=[{cle:"placeur",nom:"Placeur ro-ro",le:"Le placeur",et:0,x:2,paie:64,page:"placeur.html?v=7",mot:"Cinq remorques \xE0 ranger dans la cale"},{cle:"saisie",nom:"Saisissage",le:"Le saisissage des remorques",et:4,x:2,paie:87,page:"saisie.html?v=4",mot:"Quatre remorques \xE0 encha\xEEner dans la cale"},{cle:"twists",nom:"Les twists",le:"Le poste des twists",et:10,x:3,paie:104,page:"twist.html?v=4",mot:"Six bo\xEEtes sous le portique"},{cle:"barres",nom:"Les barres",le:"Le saisissage des conteneurs",et:10,x:3,paie:101,page:"barres.html?v=3",mot:"Quatre croix \xE0 serrer au spanner, \xE0 bord"},{cle:"grue",nom:"Portiqueur",le:"Le portique",et:20,x:4,paie:118,page:"grue.html?v=4",mot:"Cinq conteneurs, trente m\xE8tres plus bas"}],Du=i=>((i||{}).etoiles||0)+((i||{}).xp||0)/Lu,Nu=i=>Ud.filter(e=>i>=e[0]).pop(),Fd=i=>Ud.find(e=>i<e[0]),Nd=(i,e)=>Du(i)>=e.et||!!((i||{}).records||{})[e.cle],Iu=i=>{let e=Fd(i);if(!e)return 1;let t=Nu(i);return(i-t[0])/(e[0]-t[0])},wv='<path d="M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z"/>';async function Od(i,e,t){let n=window.COMPTE,r=document.getElementById("paie");if(r.textContent="",!n)return;await n.pret;let s=n.jeu.docker||{},o=Dd.find(R=>R.cle===i),a=Du(s),c=Nu(a),l=e>=85?3:e>=65?2:e>=40?1:0,u={...n.jeu.coups},d=u.pan>0&&t>0,h=u.cafe>0&&l>0,f=Math.round(t*c[2]*(1+mo("thermos")+(d?.3:0))),m={...s.records||{}},A=m[i]||{p:0,e:0};m[i]={p:Math.max(A.p||0,f),e:Math.max(A.e||0,l)};let x=Dd.filter(R=>!Nd(s,R)),p=(s.xp||0)+l*o.x*(h?2:1),_={...s,etoiles:(s.etoiles||0)+Math.floor(p/Lu),xp:p%Lu,shifts:(s.shifts||0)+1,records:m,niveaux:s.niveaux||{}};d&&u.pan--,h&&u.cafe--,(d||h)&&(n.jeu.coups=u),n.payer(f,_),(d||h)&&n.changer(R=>{R.coups=u});let w=Du(_),v=Nu(w),I=Fd(w),E=x.filter(R=>Nd(_,R)),g=R=>Math.floor(R*100);r.innerHTML="+ "+f+" \u20AC "+[0,1,2].map(R=>`<svg viewBox="0 0 24 24" class="${R<l?"on":""}">${wv}</svg>`).join("")+(d||h?`<small>${[d?"Pan bagnat, + 30 %":"",h?"Caf\xE9 du foyer, \xE9toiles doubles":""].filter(Boolean).join(". ")}</small>`:"")+(v!==c?`<small>Tu passes ${v[1].toLowerCase()} !${E.length?" "+E.map(R=>R.le).join(", ")+" s\u2019ouvre \xE0 toi.":""}</small>`:"")+(I?`<span class="route" style="display:block;width:min(250px,76vw);margin:9px auto 0;font:400 13px/1.4 Jost,sans-serif;color:#fff"><span style="display:block;height:4px;border-radius:2px;background:rgba(255,246,230,.24);overflow:hidden;margin-bottom:5px"><span class="jus" style="display:block;height:100%;border-radius:2px;background:#f3d48e;transform-origin:left;transform:scaleX(${v===c?Iu(a):0});transition:transform 1.1s .35s ease-out"></span></span>${I[1]} \xE0 ${g(Iu(w))} %</span>`:"");let T=r.querySelector(".jus");T&&requestAnimationFrame(()=>requestAnimationFrame(()=>{T.style.transform=`scaleX(${Iu(w)})`}))}var us=new URLSearchParams(location.search),wt=i=>document.getElementById(i),vo=wt("vue"),Et=new Rc({canvas:vo,antialias:!0,powerPreference:"high-performance"});Et.toneMapping=Js;Et.toneMappingExposure=1.42;var Wt=new di,En=new fn(62,1,.05,900),hr=new W(-.4,.15,-.9).normalize(),xn=new $s("#ffb878",4.4);xn.position.copy(hr).multiplyScalar(50);Wt.add(xn,xn.target);Wt.environmentIntensity=.8;Wt.fog=new Rs("#caa081",.0052);Wt.fog.color.setRGB(.66,.55,.435);var Av=new tn,os=(i,e,t)=>new Promise((n,r)=>Av.load("quai/"+i+".webp?v=3",s=>{s.colorSpace=e?Lt:Vt,s.wrapS=s.wrapT=t,s.anisotropy=Math.min(i==="sol"?8:i[0]==="g"?2:4,Et.capabilities.getMaxAnisotropy()),n(s)},0,r)),Vd={value:new W(.5,.5,.5)},Ht=null,bi=null;async function Tv(){Ht=await fd(Et,hr,"quai/nuages.webp?v=1"),Wt.add(Ht.voute);let i=performance.now(),e=0;for(;!Ht.carreau();)(++e%6===0||performance.now()-i>24)&&(await new Promise(n=>requestAnimationFrame(n)),i=performance.now());Rv(),bi=await pd("quai/vagues.webp?v=1",hr,Ht,Au[us.get("mer")]?us.get("mer"):"clapot"),Wt.add(bi.mer),await Ev()}var Si=null,Hd=null,Wd={value:0};async function Ev(){let i=[0,1,2,3,4,5].map(()=>new W),e=new Uint16Array(2560*4),t=16;for(let p=0;p<t;p++){let _=(p+.5)/t,w=_*_*Math.PI/2,v=Math.cos(w)*_*Math.PI/t*2*Math.PI/160;Et.readRenderTargetPixels(Ht.cible,0,Math.floor(_*896),2560,1,e);for(let I=0;I<2560;I+=16){let E=(I/2560-.5)*2*Math.PI,g=[Math.sin(E)*Math.cos(w),0,Math.sin(w),0,-Math.cos(E)*Math.cos(w),0],T=[0,1,2].map(R=>Ui.fromHalfFloat(e[I*4+R])*v);g[1]=-g[0],g[5]=-g[4];for(let R=0;R<6;R++)g[R]>0&&(i[R].x+=T[0]*g[R],i[R].y+=T[1]*g[R],i[R].z+=T[2]*g[R])}}let n=new W(.17,.135,.105);for(let p of[0,1,4,5])i[p].addScaledVector(n,Math.PI/2);i[3].addScaledVector(n,Math.PI);for(let p of i)p.multiplyScalar(1.02);Si=await _d(Et,hr,{coque:us.get("coque"),cube:i}),Et.shadowMap.enabled=!0,Et.shadowMap.type=er,Et.shadowMap.autoUpdate=!1,Et.shadowMap.needsUpdate=!0;let r=new W(24,3,0);xn.target.position.copy(r),xn.position.copy(r).addScaledVector(hr,140),xn.updateMatrixWorld(),xn.target.updateMatrixWorld();let s=new st().lookAt(xn.position,r,new W(0,1,0)).setPosition(xn.position).invert(),o=new W(1e9,1e9,1e9),a=o.clone().negate(),c=new W;for(let p of[[-13,75,-1.5,22,-18,1],[as?-64:-24,46,0,5,0,35]])for(let _=0;_<8;_++)c.set(p[_&1],p[2+(_>>1&1)],p[4+(_>>2)]).applyMatrix4(s),o.min(c),a.max(c);let l=xn.shadow.camera;l.left=o.x,l.right=a.x,l.bottom=o.y,l.top=a.y,l.near=-a.z-5,l.far=-o.z+5,l.updateProjectionMatrix(),xn.shadow.mapSize.set(2048,1024),xn.shadow.bias=-6e-4,xn.shadow.normalBias=.05,xn.shadow.radius=2.2,xn.castShadow=!0,Wt.traverse(p=>{p.isMesh&&p.material.isMeshStandardMaterial&&(p.receiveShadow=!0)});let u=new di,d=new Qt({side:Xt,depthWrite:!1,vertexShader:Ht.dome.vertexShader,fragmentShader:Ht.dome.fragmentShader,defines:{SANS_SOLEIL:1},uniforms:{a:{value:Ht.carte},b:{value:Ht.carte},f:{value:1},s:{value:hr}}}),h=new Ye(Ht.voute.geometry,d);u.add(h);let f=new Ye(new St(900,900).rotateX(-Math.PI/2).translate(0,-2,0),new Ft({color:new Je().setRGB(.17,.135,.105)}));u.add(f);let m=Et.toneMapping;Et.toneMapping=0;let A=new sr(Et),x=A.fromScene(u,0,.1,900,{size:128}).texture;Si.vitres.material.envMap=x,Si.vitres.material.envMapIntensity=1.25,Wt.add(Si.G),Wd.value=1,bi&&(bi.m.uniforms.bat.value=1),Et.toneMapping=m,A.dispose();{let p=await os("grain_b",0,Sn),_=new yt;Hd=i,_.add(await bd({leger:ar,cube:i,brume:go,usure:Si.cq,grain:p})),_.add(await yd({leger:ar,cube:i,usure:Si.cq,grain:p})),Wt.add(_),_.add(await wd({mat:uo,cube:i,brume:go,grain:p})),as&&(xo=await Pd({mat:uo,cube:i,brume:go,grain:p,temps:vn,pile:Si.pile}),Wt.add(xo),us.has("sans")||(cs=await Rd({mat:uo,cube:i,temps:vn,pile:Si.pile,outils:xo.userData.outils}),Wt.add(cs)),bi&&(bi.m.uniforms.gau.value=1,bi.m.uniforms.dig.value.forEach((w,v)=>w.set(...zi[v])))),Et.shadowMap.needsUpdate=!0}}function Rv(){let i=new di,e=new Qt({side:Xt,depthWrite:!1,vertexShader:Ht.dome.vertexShader,fragmentShader:Ht.dome.fragmentShader,uniforms:{a:{},b:{},f:{value:1},s:{value:hr}}});e.defines={SANS_SOLEIL:1},e.uniforms.a.value=e.uniforms.b.value=Ht.carte;let t=new Ye(Ht.voute.geometry,e);i.add(t);let n=Et.toneMapping;Et.toneMapping=0;let r=new sr(Et),s=r.fromScene(i,0,.1,900,{size:512});Et.toneMapping=n,Wt.environment=s.texture,r.dispose();let o=new W,a=new Uint16Array(2560*4),c=10;for(let l=0;l<c;l++){let u=(l+.5)/c,d=u*u*Math.PI/2,h=Math.sin(d)*Math.cos(d)*u*Math.PI/c*2*Math.PI/160;Et.readRenderTargetPixels(Ht.cible,0,Math.floor(u*896),2560,1,a);for(let f=0;f<2560;f+=16)o.x+=Ui.fromHalfFloat(a[f*4])*h,o.y+=Ui.fromHalfFloat(a[f*4+1])*h,o.z+=Ui.fromHalfFloat(a[f*4+2])*h}Vd.value.copy(o).multiplyScalar(Wt.environmentIntensity),window.__irr=o}var Cv={get value(){return Ht?Ht.dome.uniforms.a.value:null}},Pv={get value(){return Ht?Ht.dome.uniforms.b.value:null}},Iv={get value(){return Ht?Ht.dome.uniforms.f.value:0}},go=(i,e=42e3,t=25)=>{Object.assign(i.uniforms,{ca:Cv,cb:Pv,cf:Iv}),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D ca,cb;uniform float cf;`).replace("#include <tonemapping_fragment>",`{float D=length(vViewPosition)-${t.toFixed(1)};if(D>0.){vec3 v=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,.05);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(texture2D(ca,u),texture2D(cb,u),cf).rgb,1.-exp(-D*D/${e.toFixed(1)}));}}
#include <tonemapping_fragment>`).replace("#include <fog_fragment>","")},as=!us.has("sans"),xo=null,cs=null;var Uu=(us.get("fond")||"g")>"c"?33.76:1500;async function Lv(){let[i,e,t,n,r]=await Promise.all([os("sol",1,an),os("relief",0,an),os("masque",0,an),os("grain_b",0,Sn),os("grain_c",0,Sn)]),s=as?new St(1592,Uu):new St(3e3,Uu);s.rotateX(-Math.PI/2),s.translate(as?704:0,0,Uu/2);let o=s.attributes.uv,a=s.attributes.position;for(let x=0;x<a.count;x++)o.setXY(x,(a.getX(x)+20)/40,1-a.getZ(x)/33);let c=new kt({map:i,roughness:.9,metalness:0});c.onBeforeCompile=x=>{Object.assign(x.uniforms,{tR:{value:e},tM:{value:t},tB:{value:n},tC:{value:r},tps:vn,uIrr:Vd,uBat:Wd}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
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
float oc=mix(1.,smoothstep(.0,.55,G.r+.12),.55*pl*pres);diffuseColor.rgb=c*mix(.72,1.,oc);}`).replace("#include <lights_fragment_maps>","float cac=cache_(wP);irradiance+=uIrr*cac;if(roughnessFactor<.62)radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);else radiance+=uIrr*.36*cac;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rg_;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nW,0.)).xyz);"),go(x)};{let x=new Ye(s,c);x.renderOrder=7,Wt.add(x)}let l=[],u=[],d=[],h=[[0,0],[-.018,-.006],[-.034,-.022],[-.04,-.05],[-.04,-3]];for(let x=0;x<=1;x++)for(let[p,_]of h)l.push(x?1500:as?-92:-1500,_,p),d.push(((x?1500:as?-92:-1500)+20)/40,1-Math.min(1.1,.02-_*.5)/33);let f=h.length;for(let x=0;x<f-1;x++)u.push(x,x+1,f+x,f+x,x+1,f+x+1);let m=new dt;m.setAttribute("position",new nt(new Float32Array(l),3)),m.setAttribute("uv",new nt(new Float32Array(d),2)),m.setIndex(u),m.computeVertexNormals();let A=new kt({map:i,roughness:.85,side:2});A.onBeforeCompile=x=>go(x),Wt.add(new Ye(m,A))}var wi=(i,e,t)=>Math.min(e,Math.max(i,t)),Dv=i=>(i=wi(0,1,i),i*i*(3-2*i)),vn={value:0},cr=35.2;var qn=2.602,zc=Math.min(2,devicePixelRatio||1),_o=!1,Gu=()=>{Et.setPixelRatio(zc),Et.setSize(innerWidth,innerHeight,!1),En.aspect=innerWidth/innerHeight,_o=innerWidth>innerHeight,En.fov=_o?58:76,En.updateProjectionMatrix(),window.__cabine&&__cabine()};addEventListener("resize",Gu);var Un={r0:{z:-3,y:14.406,nom:"Navire",tol:.48},r1:{z:-5.5,y:14.406,nom:"Navire",tol:.48},r2:{z:-8,y:17.008,nom:"Navire",tol:.48},sol:{z:13.4,y:0,nom:"Quai",tol:.62},cam:{z:8.2,y:1.27,nom:"Camion",tol:.45}},Nv=[14.406,14.406,17.008,19.61,19.61,19.61],ur=[{b:0,de:"r0",a:"sol",dit:"Celui-l\xE0, pose-le au sol, entre les marques."},{b:1,de:"r1",a:"cam",dit:"Le suivant part en camion. Vise le plateau.",pieton:1},{b:0,de:"sol",a:"r1",dit:"Le rouge, ils l\u2019ont oubli\xE9 \xE0 bord. Remonte-le."},{b:2,de:"r2",a:"cam",dit:"Le mistral se l\xE8ve. Calme le balancement.",vent:1},{b:3,de:"cam",a:"r0",dit:"Dernier, et il p\xE8se. Apr\xE8s, c\u2019est l\u2019ap\xE9ro.",vent:1}];var Dt=null;async function Uv(){let i=xo.userData.outils,e=cs.userData.man,t=new yt;Wt.add(t),xo.visible=!1;let n=[0,1,2,3].map(R=>{let C=Si.pile([[0,0,0,0]]);C.castShadow=!1,C.frustumCulled=!1;let F=C.geometry.attributes.teinte,Z=new Je(["#8f2f20","#2b5a7e","#3c6a4a","#b0772a"][R]);return F.setXYZW(0,Z.r,Z.g,Z.b,[0,1,3,2][R]),t.add(C),{m:C,z:0,y:0}}),r=[],s=(...R)=>i.bo(...R,r),o=[];for(let R of[-.48,.48])s(R-.07,R+.07,.86,1.14,-5.9,6.2,"#2b3033",13);for(let R of[-5.8,-2.9,0,2.9,6.05])s(-1.2,1.2,1.1,1.25,R-.12,R+.12,"#8f5a1a",13);for(let R of[-5.95,5.95])for(let C of[-1,1])s(C*1.13-.09,C*1.13+.09,1.1,1.29,R-.09,R+.09,"#c9a13a",13);s(-1.15,1.15,.5,.62,6.2,6.3,"#3a3f42",13);for(let R of[-1,1])s(R*.95-.18,R*.95+.18,.66,.82,6.28,6.33,"#9c1a12",15);for(let R of[0,1,2])for(let C of[-1,1])o.push([C*.98,.5,5.2-R*1.32,.5,.4]);let a=i.L.length,c=i.ROUES.length;i.tracteur(0,-5.1,"#1d5a68",0),r.push(...i.L.splice(a)),o.push(...i.ROUES.splice(c));let l=new yt;l.add(new Ye(Tt(r),i.M));let u=new mn(i.formeRoue(),i.M,o.length),d=new st;o.forEach(([R,C,F,Z,q],$)=>u.setMatrixAt($,d.compose(new W(R,C,F),new bt,new W(q,Z,Z)))),u.frustumCulled=!1,l.add(u);let h=fo(4,18,.6);h.position.set(0,.025,-1),l.add(h),l.rotation.y=Math.PI/2,l.position.set(cr,0,Un.cam.z),l.visible=!1,t.add(l);let f=(R,C)=>{let F=[];for(let q of[-1,1])F.push(new St(12.19+.5,R).translate(0,q*(1.22+.16),0),new St(R,2.44+.5).translate(q*(6.095+.16),0,0));let Z=new Ye(Tt(F).rotateX(-Math.PI/2),new Ft({color:C,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}));return Z.renderOrder=30,t.add(Z),Z},m=f(.17,"#ffc95a"),A=f(.07,"#ffffff"),x=new Ye(new St(12.19,2.44).rotateX(-Math.PI/2),new Ft({color:"#ffffff",transparent:!0,opacity:.13,depthWrite:!1,toneMapped:!1}));x.renderOrder=29,A.add(x);let p=Td(e.userData.D,1,{mat:uo,cube:Hd});p.G.visible=!1,t.add(p.G);let _=new yt,w=R=>new Ft({color:R}),v=w("#14171a"),I=w("#1b2023"),E=w("#2a3135"),g=(R,C,F,Z,q,$,L,Y=_)=>{let H=new Ye(new zt(R,C,F),L);return H.position.set(Z,q,$),Y.add(H),H};En.add(_),Wt.add(En);let T={};return window.__cabine=()=>{for(;_.children.length;)_.remove(_.children[0]);let R=.6,C=Math.tan(En.fov*Math.PI/360)*R,F=C*En.aspect,Z=.016;for(let $ of[-1,1]){let L=g(.03,C*2.4,.02,$*(F+.004),0,-R,v);L.rotation.z=$*-.05,g(.004,C*2.4,.02,$*(F-.013),0,-R,E).rotation.z=$*-.05}g(F*2.4,.018,.02,0,C*.97,-R,v);let q=_o?C*.16:C*.13;g(F*2.4,q*1.2,.05,0,-C-q*.05,-R,I),g(F*2.4,.004,.052,0,-C+q*.55,-R,E),T.m=[-1,1].map($=>{let L=new yt;L.position.set($*(F-(_o?.16:.055)),-C+q*.45,-R+.03),_.add(L);let Y=new Ye(new it(.017,.021,.012,18),w("#3c454a"));L.add(Y);let H=new yt;L.add(H);let U=new Ye(new it(.0045,.006,.05,10),w("#8d9498"));U.position.y=.027;let G=new Ye(new Gt(.0135,18,14),new Ft({color:"#b8451c"}));G.position.y=.058,G.scale.y=1.25;let X=new Ye(new Gt(.004,10,8),new Ft({color:"#f0a070"}));return X.position.set(-.005,.066,.01),H.add(U,G,X),H})},Gu(),{man:e,boites:n,ca:l,but:m,omb:A,plein:x,pi:p,pieces:T}}var Gc=0,kc=0,yo=(i,e=3e3)=>{wt("dit").textContent=i,wt("dit").classList.add("on"),Gc=performance.now()+e,Dt&&Dt.voix()},qc=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}},fr=(i,e)=>{let t=wt("cri");t.textContent=i,t.classList.remove("on"),t.offsetWidth,t.classList.add("on"),t.classList.toggle("fort",!!e),kc=performance.now()+(e?2600:1300)},Fv={droite:-90,gauche:90,bas:0,haut:180},Bd="";function ki(i,e,t){let n=i?i+e:"";if(n===Bd)return;Bd=n;let r=wt("guide");if(!i){r.classList.remove("on");return}wt("fleche").style.transform=`rotate(${Fv[i]}deg)`,wt("g1").textContent=e,wt("g2").textContent=t||"",r.classList.add("on")}var Vc=i=>i>=3?Math.round(i)+" m":i.toFixed(1).replace(".",",")+" m",Hc=()=>k.ca>.98,Mo=(i,e,t)=>{let n=i+e>-1.15?0:6.6;return Nv.forEach((r,s)=>{Math.abs(i-(-3-2.5*s))<e+1.2&&(n=Math.max(n,r))}),Hc()&&Math.abs(i-Un.cam.z)<e+1.1&&(n=Math.max(n,Un.cam.y)),k.S.boites.forEach((r,s)=>{s!==t&&r.la&&Math.abs(i-r.z)<e+1.2&&(n=Math.max(n,r.y+qn))}),n},Rn=()=>ur[k.i],So=()=>k.porte?Un[Rn().a]:{...Un[Rn().de],z:k.S.boites[Rn().b].z,y:k.S.boites[Rn().b].y+qn,tol:.36};function Ov(){k.S.boites.forEach((i,e)=>{i.la=e<3;let t=Un[["r0","r1","r2","cam"][e]];i.z=t.z,i.y=t.y,i.r=0,i.m.visible=e<3})}function Wc(i){i||(k.notes=[],k.gain=0,k.serie=0,wt("bourse").textContent="0 \u20AC",Ov(),Object.assign(k,{z:4,v:0,ys:21,vy:0,s:0,sv:0,porte:!1,ca:0,cs:0,vent:0,verr:0})),k.i=i,k.t=0,k.bosse=0,k.pen=0,k.pi=null,k.pq=0,k.S.pi.G.visible=!1,k.etat="jeu",wt("num").textContent=i+1+" sur "+ur.length;let e=Rn();if(e.a==="cam"&&(k.cs=1),e.de==="cam"){let t=k.S.boites[e.b];t.la=!1,t.m.visible=!0,k.cs=1}setTimeout(()=>{k.i===i&&k.etat==="jeu"&&yo(e.dit,3600)},i?900:300)}var Bv=()=>{let i=wt("bourse");i.textContent=k.gain+" \u20AC",i.classList.remove("on"),i.offsetWidth,i.classList.add("on")};function zv(i){k.porte=!0,k.S.boites[Rn().b].la=!1,k.vy=0,k.verr=.45,k.dp=Math.abs(i),k.S.boites[Rn().b].dz=0,Dt&&Dt.clac(),qc(30),fr("Verrouill\xE9"),Rn().de==="cam"&&(k.part=1.2)}function Gv(i,e){let t=Rn(),n=k.S.boites[t.b],r=Un[t.a],s=Math.abs(i);k.porte=!1,n.la=!0,n.z=t.a==="sol"?r.z+i:r.z+i*.3,n.y=r.y,k.verr=.45,k.vy=0,t.a==="cam"&&(k.part=1);let o=Math.max(0,e-1.5)*14,a=Math.round(wi(0,100,100-Math.max(0,s-.07)*95-Math.max(0,k.dp-.1)*40-k.bosse*14-o-Math.max(0,k.t-34-mo("camera"))*1.1-k.pen));k.serie=a>=80?k.serie+1:0;let c=k.serie>1?k.serie:0,l=Math.round(a*.22)+c;k.gain+=l,Bv(),k.notes.push({nom:["Navire, quai","Navire, camion","Quai, navire","Navire, camion","Camion, navire"][k.i],p:a,e:Math.round(s*100),t:Math.round(k.t),b:k.bosse}),k.secoue=.25+Math.min(.6,e*.16),Dt&&Dt.pose(),qc(e>1.7?[50,30,50]:30),fr(s<.1?"Au poil, + "+l+" \u20AC":e>2?"\xC7a secoue, + "+l+" \u20AC":"Pos\xE9, + "+l+" \u20AC"),Dt&&Dt.gagne(k.serie),a<55?yo(["En bas, ils ont sursaut\xE9.","C\u2019est pos\xE9, on va dire.","Ma grand-m\xE8re pose plus doux."][k.i%3],2400):a>=92&&yo(["Au millim\xE8tre, coll\xE8gue.","\xC7a, c\u2019est une main.","On dirait que t\u2019es n\xE9 l\xE0-haut."][k.i%3],2400),k.etat="suite",k.ts=0}var kv=i=>Od("grue",i,k.gain);function Vv(){if(k.etat==="bilan")return;k.etat="bilan",ki(),hs(null);let i=Math.round(k.notes.reduce((t,n)=>t+n.p,0)/k.notes.length),e=0;try{e=+localStorage.getItem("bd_grue")||0,i>e&&localStorage.setItem("bd_grue",i)}catch{}kv(i).catch(t=>console.warn("paie",t)),wt("total").textContent=i+" %",wt("record").textContent=i>e&&e?"Nouveau record, avant : "+e+" %":e?"Ton record : "+Math.max(e,i)+" %":"Premi\xE8re bord\xE9e l\xE0-haut",wt("liste").innerHTML=k.notes.map(t=>`<li><span>${t.nom}</span><b>${t.p} %</b><small>${t.e} cm d\u2019\xE9cart, ${t.t} secondes${t.b?", "+t.b+(t.b>1?" chocs":" choc"):""}</small></li>`).join(""),wt("fin").classList.add("on"),wt("hud").classList.add("cache")}var k=null,ls=null,lr=null,Ou=wt("geste"),Gi=84;function hs(i){k&&(k.main=i,Ou.classList.toggle("on",!!i),i||(ls=null))}function qd(i){let e=(i.clientX-lr[0])/Gi,t=(i.clientY-lr[1])/Gi,n=Math.hypot(e,t);if(n>1.1){let r=1-1.1/n;lr[0]+=e*Gi*r,lr[1]+=t*Gi*r,e*=1.1/n,t*=1.1/n}hs({x:wi(-1,1,e),y:wi(-1,1,t)}),Ou.style.transform=`translate(${lr[0]}px,${lr[1]}px)`,wt("bille").style.transform=`translate(${e*Gi}px,${t*Gi}px)`,wt("trait").setAttribute("d",`M0 0L${(e*Gi).toFixed(1)} ${(t*Gi).toFixed(1)}`),Ou.style.setProperty("--f",Math.min(1,n).toFixed(2))}vo.addEventListener("pointerdown",i=>{if(i.preventDefault(),ku(),!(!k||k.etat==="bilan"||ls!==null)){ls=i.pointerId,lr=[i.clientX,i.clientY];try{vo.setPointerCapture(ls)}catch{}qd(i)}});vo.addEventListener("pointermove",i=>{i.pointerId===ls&&qd(i)});for(let i of["pointerup","pointercancel","lostpointercapture"])vo.addEventListener(i,e=>{e.pointerId===ls&&hs(null)});addEventListener("contextmenu",i=>i.preventDefault());addEventListener("blur",()=>hs(null));function ku(){Dt||(Dt=Id()),Dt.reveille()}wt("rejoue").onclick=()=>{ku(),wt("fin").classList.remove("on"),wt("hud").classList.remove("cache"),Wc(0)};var Bu=wt("son"),Xd=()=>{try{return localStorage.getItem("bd_son")!=="0"}catch{return!0}},Yd=()=>{let i=Xd();Bu.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>'+(i?'<path d="M15.5 9a4.2 4.2 0 010 6M18 6.5a7.8 7.8 0 010 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>')+"</svg>",Bu.setAttribute("aria-label",i?"Couper le son":"Mettre le son")};Yd();Bu.onclick=()=>{try{localStorage.setItem("bd_son",Xd()?"0":"1")}catch{}Yd(),ku()};document.addEventListener("visibilitychange",()=>{document.hidden&&hs(null),Dt&&Dt.visible(!document.hidden)});var zd=i=>Math.abs(i)<.1?0:Math.sign(i)*Math.pow((Math.abs(i)-.1)/.9,1.35);function Hv(i){let e=k.main&&k.etat!=="bilan"?k.main:null,t=Rn(),n=e?zd(e.x)*4.6:0,r=e?-zd(e.y)*5.2:0,s=k.v;k.v+=wi(-2.6*i,2.6*i,n-k.v),k.vy+=wi(-7*i,7*i,r-k.vy),k.verr>0&&(k.verr-=i,k.vy=Math.max(0,k.vy)),k.z+=k.v*i,(k.z<-10.5||k.z>17)&&(k.z=wi(-10.5,17,k.z),k.v=0);let o=(k.v-s)/Math.max(i,.001),a=Math.max(3,29-k.ys),c=9.81/(5+.28*a),l=t.vent?k.vent=Math.min(1,k.vent+i*.4):k.vent=Math.max(0,k.vent-i*.5),u=l*(.16*Math.sin(vn.value*.62)+.13*Math.sin(vn.value*1.37+1));k.sv+=(-c*k.s-2*.19*Math.sqrt(c)*k.sv-(o*.3-u)*(1-mo("siege")))*i,k.s+=k.sv*i;let d=k.zl??k.z+k.s,h=k.z+k.s,f=k.porte?qn:0,m=k.ys-f,A=k.porte?t.b:-1,x=m+k.vy*i;if(k.porte){let _=Un[t.a];if(t.a[0]==="r"&&Math.abs(h-_.z)<.6&&Mo(h,1.22,A)>m+.1){let w=_.z+wi(-.22,.22,h-_.z);k.s+=w-h,k.sv*=.6,h=w}}let p=Mo(h,k.porte?.82:.35,A);if(m<p-.35){vn.value-(k.tb||-9)>1&&(k.tb=vn.value,k.bosse++,k.secoue=.5,qc(70),Dt&&Dt.pose(),fr("Boum !"),yo(["Monte avant d\u2019avancer !","C\u2019est pas un flipper.","Il \xE9tait l\xE0 avant toi, lui."][k.bosse%3],2200));let _=Math.sign(d-h)||-Math.sign(k.v)||1;k.z+=_*.1,k.v=_*.5,k.s*=.5,k.sv=_*.4,h=d+_*.05,k.s=h-k.z}else if(x<=p){let _=-k.vy;x=p;let w=So(),v=h-w.z;if(k.vy<0&&k.verr<=0)if(k.porte)if(Math.abs(p-w.y)<.02&&Math.abs(v)<=w.tol&&(t.a!=="cam"||Hc())){k.ys=p+f,k.zl=h,Gv(v,_);return}else Gd(v);else{let I=k.S.boites[t.b];I.la&&Math.abs(p-I.y-qn)<.02&&Math.abs(v)<1.25?Math.abs(v)<=w.tol&&Math.abs(k.sv)<1.1?zv(v):Gd(v):_>.5&&Dt&&Dt.cran()}k.vy=Math.max(0,k.vy)}k.zl=h,k.ys=wi(.5,22.6,x+f),k.ys>=22.6&&(k.vy=Math.min(0,k.vy))}function Gd(i){vn.value-(k.tr||-9)<2||(k.tr=vn.value,Dt&&Dt.clac(),fr(Math.abs(i)<2?Vc(Math.abs(i))+" trop \xE0 "+(i>0?"droite":"gauche"):"Pas ici",1))}function Wv(i){Rn().pieton&&!k.pq&&k.porte&&k.zl>2&&k.ys-qn<12&&(k.pq=1,k.pi={z:15.5,v:1.15,p:0},k.S.pi.G.visible=!0,fr("Un docker passe dessous !",1),Dt&&Dt.klaxon(),qc([30,40,30]));let t=k.pi;if(!t)return;t.z-=t.v*i,t.p+=t.v*i/1.42*1.2;let n=k.S.pi;n.pose("marche",t.p,"marche",t.p,1),n.G.position.set(32.6,0,t.z),n.G.rotation.y=Math.PI,k.porte&&!t.c&&k.ys-qn<4.6&&Math.abs(t.z-k.zl)<2&&(t.c=1,t.v=3.6,k.pen+=30,fr("Il a eu chaud !"),yo("Oh, l\xE0-haut ! Tu dors ?",2400)),t.z<3.2&&(t.c||fr("C\u2019est d\xE9gag\xE9"),n.G.visible=!1,k.pi=null)}function qv(){if(k.etat==="bilan"||k.etat==="suite")return ki();let i=So(),e=(k.zl??k.z)-i.z,t=k.ys-(k.porte?qn:0),n=Mo((k.z+i.z)/2,Math.abs(k.z-i.z)/2+.5,k.porte?Rn().b:-1);if(k.i>0&&k.t<22||k.main&&k.i===0&&k.t>6&&Math.abs(k.v)+Math.abs(k.vy)>.5)return ki();if(Math.abs(e)>1.2)return t<n+.6?ki("haut","Monte","Il faut passer au-dessus"):ki(e>0?"gauche":"droite",k.porte?"Vers le "+i.nom.toLowerCase():"Vers le conteneur","Glisse et garde le doigt pos\xE9");if(Math.abs(k.sv)>.55||Math.abs(e)>.34)return ki(e>0?"gauche":"droite","Mets-toi en face","Petits gestes, laisse-le se calmer");ki("bas",k.porte?"Descends, pose":"Descends dessus","Doucement sur la fin")}function Xv(){let i=So(),e=(k.zl??k.z)-i.z,t=Math.abs(e),n=t<=i.tol*.6,r=k.ys-(k.porte?qn:0)-i.y,s=k.etat!=="jeu"?k.g:t>2.5?i.nom+" \xE0 "+(e>0?"gauche":"droite")+", "+Vc(t):n?"En face":Vc(t)+" trop \xE0 "+(e>0?"droite":"gauche"),o=k.etat!=="jeu"?k.h:r>.15?"Encore "+Vc(r)+" \xE0 descendre":"";return s!==k.g&&(k.g=s,wt("haut1").textContent=s),o!==k.h&&(k.h=o,wt("haut2").textContent=o),wt("haut1").classList.toggle("ok",n&&k.etat==="jeu"),{p:i,dz:e,ok:n}}var kd=0,Fu=0,Bc=0,ss={z:4,p:-1};function zu(i){vn.value+=i;let e=k.S,t=Rn();k.etat==="jeu"&&(k.t+=i),k.etat!=="bilan"&&(Hv(i),Wv(i)),k.etat==="suite"&&(k.ts+=i,k.ts>1.1&&(k.i+1<ur.length?(!k.part||k.i+1>=ur.length||ur[k.i+1].a!=="cam"&&ur[k.i+1].de!=="cam"||k.ca===0)&&Wc(k.i+1):k.ts>2.2&&Vv())),k.part&&(k.part-=i,k.part<=0&&(k.part=0,k.cs=2)),k.cs===1?(k.ca=Math.min(1,k.ca+i/4.2),k.ca>=1&&(k.cs=0)):k.cs===2&&(k.cq=(k.cq||0)+i,k.cq>5&&(k.cs=0,k.ca=0,k.cq=0));let n=k.cs===2?cr-Math.pow(k.cq,2)*2.2:cr+62*Math.pow(1-k.ca,2.2);e.ca.visible=k.ca>0||k.cs===1,e.ca.position.x=n,k.cs===2&&k.cq>.02&&(k.ca=Math.min(k.ca,.5)),e.boites.forEach((m,A)=>{if(k.porte&&A===t.b){m.m.position.set(cr,k.ys-qn,k.zl),m.m.rotation.x=k.s*.035;return}let p=cr;Math.abs(m.z-Un.cam.z)<1&&m.y===Un.cam.y&&(p=n,A===3&&!m.la&&t.de==="cam"&&Hc()&&(m.la=!0),k.cs===2&&k.cq>4.4&&m.la&&(m.la=!1,m.m.visible=!1,m.y=-50)),m.m.rotation.x=0,m.m.position.set(p,m.y,m.z)});let r=k.ys-(k.porte?qn:0),s=Mo(k.zl,.82,k.porte?t.b:-1);e.man.userData.pose(k.z,k.zl,k.ys,k.s*.035,r,s);let o=Xv(),a=k.etat==="jeu";e.but.visible=a&&(So().z!==Un.cam.z||Hc()),e.but.position.set(cr,o.p.y+.05,o.p.z),e.but.material.opacity=.6+.35*Math.sin(vn.value*4),e.omb.visible=a&&r>s+.1,e.omb.position.set(cr,s+.07,k.zl);let c=o.ok?"#ffd98a":"#ffffff";e.omb.material.color.set(c),e.plein.material.color.set(c),qv();let l=k.main||{x:0,y:0};k.mx=(k.mx||0)+(l.x-(k.mx||0))*Math.min(1,i*14),k.my=(k.my||0)+(l.y-(k.my||0))*Math.min(1,i*14),e.pieces.m&&(e.pieces.m[0].rotation.z=-k.mx*.45,e.pieces.m[1].rotation.x=k.my*.5);let u=1-Math.exp(-i*4);ss.z+=(k.z+(k.zl-k.z)*.25-ss.z)*(1-Math.exp(-i*9));let d=(_o?-.98:-1)-.2*Dv(1-k.ys/20);ss.p+=(d-ss.p)*u,k.secoue=Math.max(0,(k.secoue||0)-i*1.6);let h=k.secoue*k.secoue*.02;En.position.set(28.3,28.6,ss.z),En.rotation.set(ss.p+Math.sin(vn.value*53)*h,-Math.PI/2+Math.sin(vn.value*41)*h,-k.v*.0025,"YXZ"),cs&&cs.userData.rouge&&(cs.userData.rouge.material.opacity=.25+.75*Math.pow(.5+.5*Math.sin(vn.value*2.1),3)),bi&&(bi.m.uniforms.t.value=vn.value),Dt&&(Dt.treuil(Math.min(1,Math.abs(k.vy)*.22+Math.abs(k.v)*.16)),Dt.vent(k.vent||0));let f=performance.now();Gc&&f>Gc&&(Gc=0,wt("dit").classList.remove("on")),kc&&f>kc&&(kc=0,wt("cri").classList.remove("on"))}function Zd(i){let e=(i-kd)/1e3||0;kd=i,zu(Math.min(.05,e)),Et.render(Wt,En),e<1&&!document.hidden&&(Fu++,Bc+=e,Bc>1.5&&(Fu/Bc<48&&zc>1&&(zc=Math.max(1,zc-.2),Gu()),Fu=Bc=0)),window.__fige||requestAnimationFrame(Zd)}Promise.all([Lv(),Tv()]).then(Uv).then(i=>{k={S:i,i:0,etat:"jeu",main:null,notes:[],gain:0,serie:0},Wc(0),zu(.016),Et.render(Wt,En),document.body.classList.add("pret"),window.__pret=1,window.__g={J:k,cam:En,gl:Et,sc:Wt,avance:zu,commence:Wc,doigt:hs,but:So,surface:Mo,TO:ur,PL:Un,KC:qn,info:Et.info,rend(){Et.render(Wt,En)}},requestAnimationFrame(Zd)}).catch(i=>{console.error(i),window.__panne&&window.__panne()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
