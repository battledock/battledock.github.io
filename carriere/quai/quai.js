var qu=0,el=1,Xu=2;var Ki=1,Yu=2,Br=3,Di=0,Wt=1,Yt=2,pi=0,Or=1,$i=2,tl=3,nl=4,Zu=5;var Qi=100,Ju=101,Ku=102,$u=103,Qu=104,ju=200,eh=201,th=202,nh=203,il=204,rl=205,ih=206,rh=207,sh=208,oh=209,ah=210,ch=211,lh=212,uh=213,hh=214,Do=0,No=1,Uo=2,br=3,Fo=4,Bo=5,Oo=6,zo=7,pa=0,fh=1,dh=2,$n=0,sl=1,ol=2,al=3,cl=4,ll=5,Ns=6,ul=7;var hl=300,mi=301,Ni=302,Us=303,Fs=304,Qt=1e3,Rn=1001,Ht=1002,Ot=1003,ma=1004;var fl=1005;var Gt=1006,ph=1007;var gi=1008;var nn=1009,dl=1010,pl=1011,zr=1012,ga=1013,Hn=1014,pn=1015,bn=1016,xa=1017,va=1018,ji=1020,ml=35902,gl=35899,xl=1021,vl=1022,wn=1023,Zn=1026,Qn=1027,Gr=1028,_a=1029,Ui=1030,ya=1031;var Ma=1033,Bs=33776,Os=33777,zs=33778,Gs=33779,Sa=35840,ba=35841,wa=35842,Aa=35843,Ta=36196,Ea=37492,Ra=37496,Ca=37488,Pa=37489,ks=37490,Ia=37491,La=37808,Da=37809,Na=37810,Ua=37811,Fa=37812,Ba=37813,Oa=37814,za=37815,Ga=37816,ka=37817,Va=37818,Ha=37819,Wa=37820,qa=37821,Xa=36492,Ya=36494,Za=36495,Ja=36283,Ka=36284,Vs=36285,$a=36286;var us=2300,Go=2301,Po=2302,Wc=2303,qc=2400,Xc=2401,Yc=2402;var mh=3200;var Hs=0,gh=1,Nt="",wt="srgb",hs="srgb-linear",fs="linear",St="srgb";var Io=7680;var xh=519,vh=512,_h=513,yh=514,_l=515,Mh=516,Sh=517,yl=518,Ml=519,bh=35044;var Sl="300 es",Cn=2e3,wr=2001;function Kf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var $f={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($f.Float16Array=Float16Array);function Qf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wh(){let i=Ar("canvas");return i.style.display="block",i}var uu={},Tr=null;function bl(...i){let e="THREE."+i.shift();Tr?Tr("log",e,...i):console.log(e,...i)}function Ah(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=Ah(i);let e="THREE."+i.shift();if(Tr)Tr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=Ah(i);let e="THREE."+i.shift();if(Tr)Tr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Yn(...i){let e=i.join(" ");e in uu||(uu[e]=!0,it(...i))}function Th(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Eh={[Do]:Do,[Uo]:Oo,[Fo]:Fo,[br]:Bo,[No]:No,[Oo]:Uo,[zo]:zo,[Bo]:br},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xc=Math.PI/180,ko=180/Math.PI;function kr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function jf(i,e){return(i%e+e)%e}function vc(i,e,t){return(1-t)*i+t*e}function Qa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ed(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function td(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,c){let a=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3],h=s[o+0],d=s[o+1],v=s[o+2],A=s[o+3];if(f!==A||a!==h||l!==d||u!==v){let x=a*h+l*d+u*v+f*A;x<0&&(h=-h,d=-d,v=-v,A=-A,x=-x);let m=1-c;if(x<.9995){let M=Math.acos(x),w=Math.sin(M);m=Math.sin(m*M)/w,c=Math.sin(c*M)/w,a=a*m+h*c,l=l*m+d*c,u=u*m+v*c,f=f*m+A*c}else{a=a*m+h*c,l=l*m+d*c,u=u*m+v*c,f=f*m+A*c;let M=1/Math.sqrt(a*a+l*l+u*u+f*f);a*=M,l*=M,u*=M,f*=M}}e[t]=a,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let c=n[r],a=n[r+1],l=n[r+2],u=n[r+3],f=s[o],h=s[o+1],d=s[o+2],v=s[o+3];return e[t]=c*v+u*f+a*d-l*h,e[t+1]=a*v+u*h+l*f-c*d,e[t+2]=l*v+u*d+c*h-a*f,e[t+3]=u*v-c*f-a*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,c=Math.cos,a=Math.sin,l=c(n/2),u=c(r/2),f=c(s/2),h=a(n/2),d=a(r/2),v=a(s/2);switch(o){case"XYZ":this._x=h*u*f+l*d*v,this._y=l*d*f-h*u*v,this._z=l*u*v+h*d*f,this._w=l*u*f-h*d*v;break;case"YXZ":this._x=h*u*f+l*d*v,this._y=l*d*f-h*u*v,this._z=l*u*v-h*d*f,this._w=l*u*f+h*d*v;break;case"ZXY":this._x=h*u*f-l*d*v,this._y=l*d*f+h*u*v,this._z=l*u*v+h*d*f,this._w=l*u*f-h*d*v;break;case"ZYX":this._x=h*u*f-l*d*v,this._y=l*d*f+h*u*v,this._z=l*u*v-h*d*f,this._w=l*u*f+h*d*v;break;case"YZX":this._x=h*u*f+l*d*v,this._y=l*d*f+h*u*v,this._z=l*u*v-h*d*f,this._w=l*u*f-h*d*v;break;case"XZY":this._x=h*u*f-l*d*v,this._y=l*d*f-h*u*v,this._z=l*u*v+h*d*f,this._w=l*u*f+h*d*v;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],c=t[5],a=t[9],l=t[2],u=t[6],f=t[10],h=n+c+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-a)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>c&&n>f){let d=2*Math.sqrt(1+n-c-f);this._w=(u-a)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(c>f){let d=2*Math.sqrt(1+c-n-f);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(a+u)/d}else{let d=2*Math.sqrt(1+f-n-c);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(a+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=t._x,a=t._y,l=t._z,u=t._w;return this._x=n*u+o*c+r*l-s*a,this._y=r*u+o*a+s*c-n*l,this._z=s*u+o*l+n*a-r*c,this._w=o*u-n*c-r*a-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,s=-s,o=-o,c=-c);let a=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);a=Math.sin(a*l)/u,t=Math.sin(t*l)/u,this._x=this._x*a+n*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ne=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,c=e.z,a=e.w,l=2*(o*r-c*n),u=2*(c*t-s*r),f=2*(s*n-o*t);return this.x=t+a*l+o*f-c*u,this.y=n+a*u+c*l-s*f,this.z=r+a*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,c=t.y,a=t.z;return this.x=r*a-s*c,this.y=s*o-n*a,this.z=n*c-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _c.copy(this).projectOnVector(e),this.sub(_c)}reflect(e){return this.sub(_c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new ne,hu=new Pt,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,a,l)}set(e,t,n,r,s,o,c,a,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=c,u[3]=t,u[4]=s,u[5]=a,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[3],a=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],v=n[8],A=r[0],x=r[3],m=r[6],M=r[1],w=r[4],g=r[7],D=r[2],R=r[5],p=r[8];return s[0]=o*A+c*M+a*D,s[3]=o*x+c*w+a*R,s[6]=o*m+c*g+a*p,s[1]=l*A+u*M+f*D,s[4]=l*x+u*w+f*R,s[7]=l*m+u*g+f*p,s[2]=h*A+d*M+v*D,s[5]=h*x+d*w+v*R,s[8]=h*m+d*g+v*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8];return t*o*u-t*c*l-n*s*u+n*c*a+r*s*l-r*o*a}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],f=u*o-c*l,h=c*a-u*s,d=l*s-o*a,v=t*f+n*h+r*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/v;return e[0]=f*A,e[1]=(r*l-u*n)*A,e[2]=(c*n-r*o)*A,e[3]=h*A,e[4]=(u*t-r*a)*A,e[5]=(r*s-c*t)*A,e[6]=d*A,e[7]=(n*a-l*t)*A,e[8]=(o*t-n*s)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,c){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*o+l*c)+o+e,-r*l,r*a,-r*(-l*o+a*c)+c+t,0,0,1),this}scale(e,t){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yc.makeScale(e,t)),this}rotate(e){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yc.makeRotation(-e)),this}translate(e,t){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yc=new st,fu=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nd(){let i={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===St&&(r.r=ci(r.r),r.g=ci(r.g),r.b=ci(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(r.r=Sr(r.r),r.g=Sr(r.g),r.b=Sr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Nt?fs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hs]:{primaries:e,whitePoint:n,transfer:fs,toXYZ:fu,fromXYZ:du,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:fu,fromXYZ:du,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),i}var pt=nd();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ar,Vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ar===void 0&&(ar=Ar("canvas")),ar.width=e.width,ar.height=e.height;let r=ar.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ci(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},id=0,Er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,c=r.length;o<c;o++)r[o].isDataTexture?s.push(Mc(r[o].image)):s.push(Mc(r[o]))}else s=Mc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var rd=0,Sc=new ne,cn=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Rn,r=Rn,s=Gt,o=gi,c=wn,a=nn,l=i.DEFAULT_ANISOTROPY,u=Nt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=kr(),this.name="",this.source=new Er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sc).x}get height(){return this.source.getSize(Sc).y}get depth(){return this.source.getSize(Sc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qt:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case Ht:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qt:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case Ht:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=hl;cn.DEFAULT_ANISOTROPY=1;var At=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,a=e.elements,l=a[0],u=a[4],f=a[8],h=a[1],d=a[5],v=a[9],A=a[2],x=a[6],m=a[10];if(Math.abs(u-h)<.01&&Math.abs(f-A)<.01&&Math.abs(v-x)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+A)<.1&&Math.abs(v+x)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,g=(d+1)/2,D=(m+1)/2,R=(u+h)/4,p=(f+A)/4,b=(v+x)/4;return w>g&&w>D?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=R/n,s=p/n):g>D?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=R/r,s=b/r):D<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),n=p/s,r=b/s),this.set(n,r,s,t),this}let M=Math.sqrt((x-v)*(x-v)+(f-A)*(f-A)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(x-v)/M,this.y=(f-A)/M,this.z=(h-u)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ho=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new cn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let c=this.textures[s],a=c.images?c.images[0]:c.image;a.width=e,a.height=t,a.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Er(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Ho{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yi=class extends cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rr=class extends cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var at=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,c,a,l,u,f,h,d,v,A,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,a,l,u,f,h,d,v,A,x)}set(e,t,n,r,s,o,c,a,l,u,f,h,d,v,A,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=c,m[13]=a,m[2]=l,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=v,m[11]=A,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),s=1/cr.setFromMatrixColumn(e,1).length(),o=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),c=Math.sin(n),a=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,d=o*f,v=c*u,A=c*f;t[0]=a*u,t[4]=-a*f,t[8]=l,t[1]=d+v*l,t[5]=h-A*l,t[9]=-c*a,t[2]=A-h*l,t[6]=v+d*l,t[10]=o*a}else if(e.order==="YXZ"){let h=a*u,d=a*f,v=l*u,A=l*f;t[0]=h+A*c,t[4]=v*c-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-c,t[2]=d*c-v,t[6]=A+h*c,t[10]=o*a}else if(e.order==="ZXY"){let h=a*u,d=a*f,v=l*u,A=l*f;t[0]=h-A*c,t[4]=-o*f,t[8]=v+d*c,t[1]=d+v*c,t[5]=o*u,t[9]=A-h*c,t[2]=-o*l,t[6]=c,t[10]=o*a}else if(e.order==="ZYX"){let h=o*u,d=o*f,v=c*u,A=c*f;t[0]=a*u,t[4]=v*l-d,t[8]=h*l+A,t[1]=a*f,t[5]=A*l+h,t[9]=d*l-v,t[2]=-l,t[6]=c*a,t[10]=o*a}else if(e.order==="YZX"){let h=o*a,d=o*l,v=c*a,A=c*l;t[0]=a*u,t[4]=A-h*f,t[8]=v*f+d,t[1]=f,t[5]=o*u,t[9]=-c*u,t[2]=-l*u,t[6]=d*f+v,t[10]=h-A*f}else if(e.order==="XZY"){let h=o*a,d=o*l,v=c*a,A=c*l;t[0]=a*u,t[4]=-f,t[8]=l*u,t[1]=h*f+A,t[5]=o*u,t[9]=d*f-v,t[2]=v*f-d,t[6]=c*u,t[10]=A*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sd,e,od)}lookAt(e,t,n){let r=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),bi.crossVectors(n,xn),bi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),bi.crossVectors(n,xn)),bi.normalize(),to.crossVectors(xn,bi),r[0]=bi.x,r[4]=to.x,r[8]=xn.x,r[1]=bi.y,r[5]=to.y,r[9]=xn.y,r[2]=bi.z,r[6]=to.z,r[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[4],a=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],v=n[2],A=n[6],x=n[10],m=n[14],M=n[3],w=n[7],g=n[11],D=n[15],R=r[0],p=r[4],b=r[8],L=r[12],P=r[1],X=r[5],oe=r[9],te=r[13],ae=r[2],F=r[6],Y=r[10],Z=r[14],U=r[3],V=r[7],G=r[11],re=r[15];return s[0]=o*R+c*P+a*ae+l*U,s[4]=o*p+c*X+a*F+l*V,s[8]=o*b+c*oe+a*Y+l*G,s[12]=o*L+c*te+a*Z+l*re,s[1]=u*R+f*P+h*ae+d*U,s[5]=u*p+f*X+h*F+d*V,s[9]=u*b+f*oe+h*Y+d*G,s[13]=u*L+f*te+h*Z+d*re,s[2]=v*R+A*P+x*ae+m*U,s[6]=v*p+A*X+x*F+m*V,s[10]=v*b+A*oe+x*Y+m*G,s[14]=v*L+A*te+x*Z+m*re,s[3]=M*R+w*P+g*ae+D*U,s[7]=M*p+w*X+g*F+D*V,s[11]=M*b+w*oe+g*Y+D*G,s[15]=M*L+w*te+g*Z+D*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],c=e[5],a=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],v=e[3],A=e[7],x=e[11],m=e[15],M=a*d-l*h,w=c*d-l*f,g=c*h-a*f,D=o*d-l*u,R=o*h-a*u,p=o*f-c*u;return t*(A*M-x*w+m*g)-n*(v*M-x*D+m*R)+r*(v*w-A*D+m*p)-s*(v*g-A*R+x*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],c=e[9],a=e[2],l=e[6],u=e[10];return t*(o*u-c*l)-n*(s*u-c*a)+r*(s*l-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],v=e[12],A=e[13],x=e[14],m=e[15],M=t*c-n*o,w=t*a-r*o,g=t*l-s*o,D=n*a-r*c,R=n*l-s*c,p=r*l-s*a,b=u*A-f*v,L=u*x-h*v,P=u*m-d*v,X=f*x-h*A,oe=f*m-d*A,te=h*m-d*x,ae=M*te-w*oe+g*X+D*P-R*L+p*b;if(ae===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/ae;return e[0]=(c*te-a*oe+l*X)*F,e[1]=(r*oe-n*te-s*X)*F,e[2]=(A*p-x*R+m*D)*F,e[3]=(h*R-f*p-d*D)*F,e[4]=(a*P-o*te-l*L)*F,e[5]=(t*te-r*P+s*L)*F,e[6]=(x*g-v*p-m*w)*F,e[7]=(u*p-h*g+d*w)*F,e[8]=(o*oe-c*P+l*b)*F,e[9]=(n*P-t*oe-s*b)*F,e[10]=(v*R-A*g+m*M)*F,e[11]=(f*g-u*R-d*M)*F,e[12]=(c*L-o*X-a*b)*F,e[13]=(t*X-n*L+r*b)*F,e[14]=(A*w-v*D-x*M)*F,e[15]=(u*D-f*w+h*M)*F,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,c=e.y,a=e.z,l=s*o,u=s*c;return this.set(l*o+n,l*c-r*a,l*a+r*c,0,l*c+r*a,u*c+n,u*a-r*o,0,l*a-r*c,u*a+r*o,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,c=t._z,a=t._w,l=s+s,u=o+o,f=c+c,h=s*l,d=s*u,v=s*f,A=o*u,x=o*f,m=c*f,M=a*l,w=a*u,g=a*f,D=n.x,R=n.y,p=n.z;return r[0]=(1-(A+m))*D,r[1]=(d+g)*D,r[2]=(v-w)*D,r[3]=0,r[4]=(d-g)*R,r[5]=(1-(h+m))*R,r[6]=(x+M)*R,r[7]=0,r[8]=(v+w)*p,r[9]=(x-M)*p,r[10]=(1-(h+A))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=cr.set(r[0],r[1],r[2]).length(),c=cr.set(r[4],r[5],r[6]).length(),a=cr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Fn.copy(this);let l=1/o,u=1/c,f=1/a;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=f,Fn.elements[9]*=f,Fn.elements[10]*=f,t.setFromRotationMatrix(Fn),n.x=o,n.y=c,n.z=a,this}makePerspective(e,t,n,r,s,o,c=Cn,a=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),v,A;if(a)v=s/(o-s),A=o*s/(o-s);else if(c===Cn)v=-(o+s)/(o-s),A=-2*o*s/(o-s);else if(c===wr)v=-o/(o-s),A=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=A,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,c=Cn,a=!1){let l=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r),v,A;if(a)v=1/(o-s),A=o/(o-s);else if(c===Cn)v=-2/(o-s),A=-(o+s)/(o-s);else if(c===wr)v=-1/(o-s),A=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=v,l[14]=A,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new ne,Fn=new at,sd=new ne(0,0,0),od=new ne(1,1,1),bi=new ne,to=new ne,xn=new ne,pu=new at,mu=new Pt,Pn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],c=r[8],a=r[1],l=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mu.setFromEuler(this),this.setFromQuaternion(mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var ds=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ad=0,gu=new ne,lr=new Pt,ni=new at,no=new ne,ts=new ne,cd=new ne,ld=new Pt,xu=new ne(1,0,0),vu=new ne(0,1,0),_u=new ne(0,0,1),yu={type:"added"},ud={type:"removed"},ur={type:"childadded",child:null},bc={type:"childremoved",child:null},wc=!0,Ac=!0,_n=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ne,t=new Pn,n=new Pt,r=new ne(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new at},normalMatrix:{value:new st}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=wc,this.matrixWorldAutoUpdate=Ac,this.matrixWorldNeedsUpdate=!1,this.layers=new ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(xu,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(_u,e)}translateOnAxis(e,t){return gu.copy(e).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xu,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(_u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?no.copy(e):no.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(ts,no,this.up):ni.lookAt(no,ts,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),lr.setFromRotationMatrix(ni),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yu),ur.child=e,this.dispatchEvent(ur),ur.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ud),bc.child=e,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yu),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,e,cd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,ld,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,u=a.length;l<u;l++){let f=a[l];s(e.shapes,f)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(s(e.materials,this.material[a]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];r.animations.push(s(e.animations,a))}}if(t){let c=o(e.geometries),a=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),v=o(e.nodes);c.length>0&&(n.geometries=c),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=r,n;function o(c){let a=[];for(let l in c){let u=c[l];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ac=e}};_n.DEFAULT_UP=new ne(0,1,0);var Mt=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},hd={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let A of e.hand.values()){let x=t.getJointPose(A,n),m=this._getHandJoint(l,A);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,v=.005;l.inputState.pinching&&h>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(hd)))}return c!==null&&(c.visible=r!==null),a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},ki={h:0,s:0,l:0};function Tc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=pt.workingColorSpace){if(e=jf(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Tc(o,s,e+1/3),this.g=Tc(o,s,e),this.b=Tc(o,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,t=wt){function n(s){s!==void 0&&parseFloat(s)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],c=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=Rh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return pt.workingToColorSpace(an.copy(this),e),Math.round(ht(an.r*255,0,255))*65536+Math.round(ht(an.g*255,0,255))*256+Math.round(ht(an.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(an.copy(this),t);let n=an.r,r=an.g,s=an.b,o=Math.max(n,r,s),c=Math.min(n,r,s),a,l,u=(c+o)/2;if(c===o)a=0,l=0;else{let f=o-c;switch(l=u<=.5?f/(o+c):f/(2-o-c),o){case n:a=(r-s)/f+(r<s?6:0);break;case r:a=(s-n)/f+2;break;case s:a=(n-r)/f+4;break}a/=6}return e.h=a,e.s=l,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=wt){pt.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,r=an.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(ki),Bn.s===0&&(Bn.h=ki.h),ki.s===0&&(ki.h=Bn.h);let n=vc(Bn.h,ki.h,t),r=vc(Bn.s,ki.s,t),s=vc(Bn.l,ki.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Xe;Xe.NAMES=Rh;var ps=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var li=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new ne,ii=new ne,Ec=new ne,ri=new ne,hr=new ne,fr=new ne,Mu=new ne,Rc=new ne,Cc=new ne,Pc=new ne,Ic=new At,Lc=new At,Dc=new At,ms=class i{constructor(e=new ne,t=new ne,n=new ne){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),On.subVectors(e,t),r.cross(On);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){On.subVectors(r,t),ii.subVectors(n,t),Ec.subVectors(e,t);let o=On.dot(On),c=On.dot(ii),a=On.dot(Ec),l=ii.dot(ii),u=ii.dot(Ec),f=o*l-c*c;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(l*a-c*u)*h,v=(o*u-c*a)*h;return s.set(1-d-v,v,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,r,s,o,c,a){return this.getBarycoord(e,t,n,r,ri)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,ri.x),a.addScaledVector(o,ri.y),a.addScaledVector(c,ri.z),a)}static getInterpolatedAttribute(e,t,n,r,s,o){return Ic.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Ic.fromBufferAttribute(e,t),Lc.fromBufferAttribute(e,n),Dc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ic,s.x),o.addScaledVector(Lc,s.y),o.addScaledVector(Dc,s.z),o}static isFrontFacing(e,t,n,r){return On.subVectors(n,t),ii.subVectors(e,t),On.cross(ii).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),On.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,c;hr.subVectors(r,n),fr.subVectors(s,n),Rc.subVectors(e,n);let a=hr.dot(Rc),l=fr.dot(Rc);if(a<=0&&l<=0)return t.copy(n);Cc.subVectors(e,r);let u=hr.dot(Cc),f=fr.dot(Cc);if(u>=0&&f<=u)return t.copy(r);let h=a*f-u*l;if(h<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),t.copy(n).addScaledVector(hr,o);Pc.subVectors(e,s);let d=hr.dot(Pc),v=fr.dot(Pc);if(v>=0&&d<=v)return t.copy(s);let A=d*l-a*v;if(A<=0&&l>=0&&v<=0)return c=l/(l-v),t.copy(n).addScaledVector(fr,c);let x=u*v-d*f;if(x<=0&&f-u>=0&&d-v>=0)return Mu.subVectors(s,r),c=(f-u)/(f-u+(d-v)),t.copy(r).addScaledVector(Mu,c);let m=1/(x+A+h);return o=A*m,c=h*m,t.copy(n).addScaledVector(hr,o).addScaledVector(fr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kn=class{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=s.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(s,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(e.matrixWorld),this.union(io)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ns),ro.subVectors(this.max,ns),dr.subVectors(e.a,ns),pr.subVectors(e.b,ns),mr.subVectors(e.c,ns),!Nc(fd,dr,pr,mr,ro)))return!1;wi.subVectors(pr,dr),Ai.subVectors(mr,pr),Vi.subVectors(dr,mr);let t=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-Vi.z,Vi.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,Vi.z,0,-Vi.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-Vi.y,Vi.x,0];return Nc(t,dr,pr,mr,ro)?(so.crossVectors(wi,Ai),t=[so.x,so.y,so.z],Nc(t,dr,pr,mr,ro)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],zn=new ne,io=new Kn,dr=new ne,pr=new ne,mr=new ne,wi=new ne,Ai=new ne,Vi=new ne,ns=new ne,ro=new ne,so=new ne,Hi=new ne,fd=[1,0,0,0,1,0,0,0,1];function Nc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Hi.fromArray(i,s);let c=r.x*Math.abs(Hi.x)+r.y*Math.abs(Hi.y)+r.z*Math.abs(Hi.z),a=e.dot(Hi),l=t.dot(Hi),u=n.dot(Hi);if(Math.max(-Math.max(a,l,u),Math.min(a,l,u))>c)return!1}return!0}var Vt=new ne,oo=new Pe,dd=0,Qe=class extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bh,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=e!==void 0?wl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ed(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):td(e,this.array)}};var Pr=class extends Qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ir=class extends Qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends Qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},pd=new Kn,is=new ne,Uc=new ne,Ei=class{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):pd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;is.subVectors(e,this.center);let t=is.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(is,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(is.copy(e.center).add(Uc)),this.expandByPoint(is.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},md=0,En=new at,Fc=new _n,gr=new ne,vn=new Kn,rs=new Kn,qn=new ne,ao=new ne,co=new ne,ct=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kf(e)?Ir:Pr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new st().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return Fc.lookAt(e),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];vn.setFromBufferAttribute(s),this.morphTargetsRelative?(ao.addVectors(this.boundingBox.min,vn.min),co.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(ao),this.boundingBox.expandByPoint(co)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let c=t[s];rs.setFromBufferAttribute(c),this.morphTargetsRelative?(ao.addVectors(vn.min,rs.min),co.addVectors(vn.max,rs.max),vn.expandByPoint(ao),vn.expandByPoint(co)):(vn.expandByPoint(rs.min),vn.expandByPoint(rs.max))}vn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)qn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(qn));if(t)for(let s=0,o=t.length;s<o;s++){let c=t[s],a=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)qn.fromBufferAttribute(c,l),a&&(gr.fromBufferAttribute(e,l),qn.add(gr)),r=Math.max(r,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],a=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)c[L]=new ne,a[L]=new ne;let u=new ne,f=new ne,h=new ne,d=new Pe,v=new Pe,A=new Pe,x=new ne,m=new ne;function M(L,P,X){l[L]=l[P]=l[X]=1,u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,P),h.fromBufferAttribute(n,X),d.fromBufferAttribute(s,L),v.fromBufferAttribute(s,P),A.fromBufferAttribute(s,X),f.sub(u),h.sub(u),v.sub(d),A.sub(d);let oe=1/(v.x*A.y-A.x*v.y);isFinite(oe)&&(x.copy(f).multiplyScalar(A.y).addScaledVector(h,-v.y).multiplyScalar(oe),m.copy(h).multiplyScalar(v.x).addScaledVector(f,-A.x).multiplyScalar(oe),c[L].add(x),c[P].add(x),c[X].add(x),a[L].add(m),a[P].add(m),a[X].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let L=0,P=w.length;L<P;++L){let X=w[L],oe=X.start,te=X.count;for(let ae=oe,F=Math.min(e.count,oe+te);ae<F;ae+=3)M(e.getX(ae+0),e.getX(ae+1),e.getX(ae+2))}let g=new ne,D=new ne,R=new ne,p=new ne;function b(L){R.fromBufferAttribute(r,L),p.copy(R);let P=c[L];g.copy(P),g.sub(R.multiplyScalar(R.dot(P))).normalize(),g.lengthSq()===0&&(Math.abs(p.x)<.9?g.set(1,0,0):g.set(0,1,0),g.crossVectors(p,g).normalize()),D.crossVectors(p,P);let oe=D.dot(a[L])<0?-1:1;o.setXYZW(L,g.x,g.y,g.z,oe)}for(let L=0,P=n.count;L<P;++L)l[L]&&b(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new ne,s=new ne,o=new ne,c=new ne,a=new ne,l=new ne,u=new ne,f=new ne;if(e)for(let h=0,d=e.count;h<d;h+=3){let v=e.getX(h+0),A=e.getX(h+1),x=e.getX(h+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,A),o.fromBufferAttribute(t,x),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),c.fromBufferAttribute(n,v),a.fromBufferAttribute(n,A),l.fromBufferAttribute(n,x),c.add(u),a.add(u),l.add(u),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(A,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qn.fromBufferAttribute(e,t),qn.normalize(),e.setXYZ(t,qn.x,qn.y,qn.z)}toNonIndexed(){function e(c,a){let l=c.array,u=c.itemSize,f=c.normalized,h=new l.constructor(a.length*u),d=0,v=0;for(let A=0,x=a.length;A<x;A++){c.isInterleavedBufferAttribute?d=a[A]*c.data.stride+c.offset:d=a[A]*u;for(let m=0;m<u;m++)h[v++]=l[d++]}return new Qe(h,u,f)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let c in r){let a=r[c],l=e(a,n);t.setAttribute(c,l)}let s=this.morphAttributes;for(let c in s){let a=[],l=s[c];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,n);a.push(d)}t.morphAttributes[c]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let r={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(r[a]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bc=new ne,gd=new ne,xd=new st,Gn=class{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Bc.subVectors(n,t).cross(gd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Bc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xd.getNormalMatrix(e),r=this.coplanarPoint(Bc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vd=0,ui=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=Or,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.blendDst=rl,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let c in s){let a=s[c];delete a.metadata,o.push(a)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var oi=new ne,Oc=new ne,lo=new ne,uo=new ne,Wo=class{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Oc.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),uo.copy(this.origin).sub(Oc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(lo),c=uo.dot(this.direction),a=-uo.dot(lo),l=uo.lengthSq(),u=Math.abs(1-o*o),f,h,d,v;if(u>0)if(f=o*a-c,h=o*c-a,v=s*u,f>=0)if(h>=-v)if(h<=v){let A=1/u;f*=A,h*=A,d=f*(f+o*h+2*c)+h*(o*f+h+2*a)+l}else h=s,f=Math.max(0,-(o*h+c)),d=-f*f+h*(h+2*a)+l;else h=-s,f=Math.max(0,-(o*h+c)),d=-f*f+h*(h+2*a)+l;else h<=-v?(f=Math.max(0,-(-o*s+c)),h=f>0?-s:Math.min(Math.max(-s,-a),s),d=-f*f+h*(h+2*a)+l):h<=v?(f=0,h=Math.min(Math.max(-s,-a),s),d=h*(h+2*a)+l):(f=Math.max(0,-(o*s+c)),h=f>0?s:Math.min(Math.max(-s,-a),s),d=-f*f+h*(h+2*a)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+c)),d=-f*f+h*(h+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Oc).addScaledVector(lo,h),d}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),r=oi.dot(oi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),c=n-o,a=n+o;return a<0?null:c<0?this.at(a,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,c,a,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(c=(e.min.z-h.z)*f,a=(e.max.z-h.z)*f):(c=(e.max.z-h.z)*f,a=(e.min.z-h.z)*f),n>a||c>r)||((c>n||n!==n)&&(n=c),(a<r||r!==r)&&(r=a),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,c=this.direction,a=c.x,l=c.y,u=c.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,v=t.x-o.x,A=t.y-o.y,x=t.z-o.z,m=n.x-o.x,M=n.y-o.y,w=n.z-o.z,g=Math.abs(a),D=Math.abs(l),R=Math.abs(u),p,b,L,P,X,oe,te,ae,F,Y,Z,U;if(g>=D&&g>=R?(L=a,oe=f,F=v,U=m,a>=0?(p=l,b=u,P=h,X=d,te=A,ae=x,Y=M,Z=w):(p=u,b=l,P=d,X=h,te=x,ae=A,Y=w,Z=M)):D>=R?(L=l,oe=h,F=A,U=M,l>=0?(p=u,b=a,P=d,X=f,te=x,ae=v,Y=w,Z=m):(p=a,b=u,P=f,X=d,te=v,ae=x,Y=m,Z=w)):(L=u,oe=d,F=x,U=w,u>=0?(p=a,b=l,P=f,X=h,te=v,ae=A,Y=m,Z=M):(p=l,b=a,P=h,X=f,te=A,ae=v,Y=M,Z=m)),L===0)return null;let V=p/L,G=b/L,re=1/L,J=P-V*oe,se=X-G*oe,z=te-V*F,O=ae-G*F,ue=Y-V*U,xe=Z-G*U,B=ue*O-xe*z,ee=J*xe-se*ue,ce=z*se-O*J;if(r){if(B<0||ee<0||ce<0)return null}else if((B<0||ee<0||ce<0)&&(B>0||ee>0||ce>0))return null;let T=B+ee+ce;if(T===0)return null;let $=re*(B*oe+ee*F+ce*U);return(T>0?$<0:$>0)?null:this.at($/T,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Su=new at,Wi=new Wo,ho=new Ei,bu=new ne,fo=new ne,po=new ne,mo=new ne,wu=new ne,Au=new ne,Tu=new ne,go=new Pe,xo=new Pe,vo=new Pe,zc=new At,_o=new At,Eu=new ne,yo=new ne,Ye=class extends _n{constructor(e=new ct,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],c=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(o&&a){_o.setScalar(0);for(let l=0,u=o.length;l<u;l++){let f=a[l];f!==0&&(zc.fromBufferAttribute(o[l],t),c?_o.addScaledVector(zc,f):_o.addScaledVector(zc.sub(n),f))}n.add(_o)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),Wi.copy(e.ray).recast(e.near),!(ho.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(ho,bu)===null||Wi.origin.distanceToSquared(bu)>(e.far-e.near)**2))&&(Su.copy(s).invert(),Wi.copy(e.ray).applyMatrix4(Su),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,c=s.index,a=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(c!==null)if(Array.isArray(o))for(let v=0,A=h.length;v<A;v++){let x=h[v],m=o[x.materialIndex],M=Math.max(x.start,d.start),w=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let g=M,D=w;g<D;g+=3){let R=c.getX(g),p=c.getX(g+1),b=c.getX(g+2);r=Mo(this,m,e,n,l,u,f,R,p,b),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),A=Math.min(c.count,d.start+d.count);for(let x=v,m=A;x<m;x+=3){let M=c.getX(x),w=c.getX(x+1),g=c.getX(x+2);r=Mo(this,o,e,n,l,u,f,M,w,g),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(a!==void 0)if(Array.isArray(o))for(let v=0,A=h.length;v<A;v++){let x=h[v],m=o[x.materialIndex],M=Math.max(x.start,d.start),w=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let g=M,D=w;g<D;g+=3){let R=g,p=g+1,b=g+2;r=Mo(this,m,e,n,l,u,f,R,p,b),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),A=Math.min(a.count,d.start+d.count);for(let x=v,m=A;x<m;x+=3){let M=x,w=x+1,g=x+2;r=Mo(this,o,e,n,l,u,f,M,w,g),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function _d(i,e,t,n,r,s,o,c){let a;if(e.side===Wt?a=n.intersectTriangle(o,s,r,!0,c):a=n.intersectTriangle(r,s,o,e.side===Di,c),a===null)return null;yo.copy(c),yo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(yo);return l<t.near||l>t.far?null:{distance:l,point:yo.clone(),object:i}}function Mo(i,e,t,n,r,s,o,c,a,l){i.getVertexAttribute("position",c,fo),i.getVertexAttribute("position",a,po),i.getVertexAttribute("position",l,mo);let u=_d(i,e,t,n,fo,po,mo,Eu);if(u){let f=new ne;ms.getBarycoord(Eu,fo,po,mo,f),r&&(i.getVertexAttribute("uv",c,go),i.getVertexAttribute("uv",a,xo),i.getVertexAttribute("uv",l,vo),u.uv=new Pe().addScaledVector(go,f.x).addScaledVector(xo,f.y).addScaledVector(vo,f.z)),s&&(i.getVertexAttribute("uv1",c,go),i.getVertexAttribute("uv1",a,xo),i.getVertexAttribute("uv1",l,vo),u.uv1=new Pe().addScaledVector(go,f.x).addScaledVector(xo,f.y).addScaledVector(vo,f.z)),o&&(i.getVertexAttribute("normal",c,wu),i.getVertexAttribute("normal",a,Au),i.getVertexAttribute("normal",l,Tu),u.normal=new ne().addScaledVector(wu,f.x).addScaledVector(Au,f.y).addScaledVector(Tu,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:c,b:a,c:l,normal:new ne,materialIndex:0};ms.getNormal(fo,po,mo,h.normal),u.face=h,u.barycoord=f}return u}var gs=class extends cn{constructor(e=null,t=1,n=1,r,s,o,c,a,l=Ot,u=Ot,f,h){super(null,o,c,a,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hi=class extends Qe{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new at,Ru=new at,So=[],Cu=new Kn,yd=new at,ss=new Ye,os=new Ei,yn=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,yd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),Cu.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(Cu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),os.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let c=0;c<n.length;c++)n[c]=r[o+c]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ss.geometry=this.geometry,ss.material=this.material,ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(n),e.ray.intersectsSphere(os)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,xr),Ru.multiplyMatrices(n,xr),ss.matrixWorld=Ru,ss.raycast(e,So);for(let o=0,c=So.length;o<c;o++){let a=So[o];a.instanceId=s,a.object=this,t.push(a)}So.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new gs(new Float32Array(r*this.count),r,this.count,Gr,pn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let c=this.geometry.morphTargetsRelative?1:1-o,a=r*e;return s[a]=c,s.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qi=new Ei,Md=new Pe(.5,.5),bo=new ne,Ri=class{constructor(e=new Gn,t=new Gn,n=new Gn,r=new Gn,s=new Gn,o=new Gn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(s),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){let r=this.planes,s=e.elements,o=s[0],c=s[1],a=s[2],l=s[3],u=s[4],f=s[5],h=s[6],d=s[7],v=s[8],A=s[9],x=s[10],m=s[11],M=s[12],w=s[13],g=s[14],D=s[15];if(r[0].setComponents(l-o,d-u,m-v,D-M).normalize(),r[1].setComponents(l+o,d+u,m+v,D+M).normalize(),r[2].setComponents(l+c,d+f,m+A,D+w).normalize(),r[3].setComponents(l-c,d-f,m-A,D-w).normalize(),n)r[4].setComponents(a,h,x,g).normalize(),r[5].setComponents(l-a,d-h,m-x,D-g).normalize();else if(r[4].setComponents(l-a,d-h,m-x,D-g).normalize(),t===Cn)r[5].setComponents(l+a,d+h,m+x,D+g).normalize();else if(t===wr)r[5].setComponents(a,h,x,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=Md.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(bo.x=r.normal.x>0?e.max.x:e.min.x,bo.y=r.normal.y>0?e.max.y:e.min.y,bo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new at,qo=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Pu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ri),n[r].setFromProjectionMatrix(Pu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ri),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var xs=class extends cn{constructor(e=[],t=mi,n,r,s,o,c,a,l,u){super(e,t,n,r,s,o,c,a,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gn=class extends cn{constructor(e,t,n,r,s,o,c,a,l){super(e,t,n,r,s,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends cn{constructor(e,t,n=Hn,r,s,o,c=Ot,a=Ot,l,u=Zn,f=1){if(u!==Zn&&u!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,o,c,a,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vs=class extends fi{constructor(e,t=Hn,n=mi,r,s,o=Ot,c=Ot,a,l=Zn){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,c,a,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_s=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tt=class i extends ct{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let c=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let a=[],l=[],u=[],f=[],h=0,d=0;v("z","y","x",-1,-1,n,t,e,o,s,0),v("z","y","x",1,-1,n,t,-e,o,s,1),v("x","z","y",1,1,e,n,t,r,o,2),v("x","z","y",1,-1,e,n,-t,r,o,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(f,2));function v(A,x,m,M,w,g,D,R,p,b,L){let P=g/p,X=D/b,oe=g/2,te=D/2,ae=R/2,F=p+1,Y=b+1,Z=0,U=0,V=new ne;for(let G=0;G<Y;G++){let re=G*X-te;for(let J=0;J<F;J++){let se=J*P-oe;V[A]=se*M,V[x]=re*w,V[m]=ae,l.push(V.x,V.y,V.z),V[A]=0,V[x]=0,V[m]=R>0?1:-1,u.push(V.x,V.y,V.z),f.push(J/p),f.push(1-G/b),Z+=1}}for(let G=0;G<b;G++)for(let re=0;re<p;re++){let J=h+re+F*G,se=h+re+F*(G+1),z=h+(re+1)+F*(G+1),O=h+(re+1)+F*G;a.push(J,se,O),a.push(se,z,O),U+=6}c.addGroup(d,U,L),d+=U,h+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var $e=class i extends ct{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,c=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:a};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],d=[],v=0,A=[],x=n/2,m=0;M(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(d,2));function M(){let g=new ne,D=new ne,R=0,p=(t-e)/n;for(let b=0;b<=s;b++){let L=[],P=b/s,X=P*(t-e)+e;for(let oe=0;oe<=r;oe++){let te=oe/r,ae=te*a+c,F=Math.sin(ae),Y=Math.cos(ae);D.x=X*F,D.y=-P*n+x,D.z=X*Y,f.push(D.x,D.y,D.z),g.set(F,p,Y).normalize(),h.push(g.x,g.y,g.z),d.push(te,1-P),L.push(v++)}A.push(L)}for(let b=0;b<r;b++)for(let L=0;L<s;L++){let P=A[L][b],X=A[L+1][b],oe=A[L+1][b+1],te=A[L][b+1];(e>0||L!==0)&&(u.push(P,X,te),R+=3),(t>0||L!==s-1)&&(u.push(X,oe,te),R+=3)}l.addGroup(m,R,0),m+=R}function w(g){let D=v,R=new Pe,p=new ne,b=0,L=g===!0?e:t,P=g===!0?1:-1;for(let oe=1;oe<=r;oe++)f.push(0,x*P,0),h.push(0,P,0),d.push(.5,.5),v++;let X=v;for(let oe=0;oe<=r;oe++){let ae=oe/r*a+c,F=Math.cos(ae),Y=Math.sin(ae);p.x=L*Y,p.y=x*P,p.z=L*F,f.push(p.x,p.y,p.z),h.push(0,P,0),R.x=F*.5+.5,R.y=Y*.5*P+.5,d.push(R.x,R.y),v++}for(let oe=0;oe<r;oe++){let te=D+oe,ae=X+oe;g===!0?u.push(ae,ae+1,te):u.push(ae+1,ae,te),b+=3}l.addGroup(m,b,g===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xo=class i extends ct{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];c(r),l(n),u(),this.setAttribute("position",new gt(s,3)),this.setAttribute("normal",new gt(s.slice(),3)),this.setAttribute("uv",new gt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(M){let w=new ne,g=new ne,D=new ne;for(let R=0;R<t.length;R+=3)d(t[R+0],w),d(t[R+1],g),d(t[R+2],D),a(w,g,D,M)}function a(M,w,g,D){let R=D+1,p=[];for(let b=0;b<=R;b++){p[b]=[];let L=M.clone().lerp(g,b/R),P=w.clone().lerp(g,b/R),X=R-b;for(let oe=0;oe<=X;oe++)oe===0&&b===R?p[b][oe]=L:p[b][oe]=L.clone().lerp(P,oe/X)}for(let b=0;b<R;b++)for(let L=0;L<2*(R-b)-1;L++){let P=Math.floor(L/2);L%2===0?(h(p[b][P+1]),h(p[b+1][P]),h(p[b][P])):(h(p[b][P+1]),h(p[b+1][P+1]),h(p[b+1][P]))}}function l(M){let w=new ne;for(let g=0;g<s.length;g+=3)w.x=s[g+0],w.y=s[g+1],w.z=s[g+2],w.normalize().multiplyScalar(M),s[g+0]=w.x,s[g+1]=w.y,s[g+2]=w.z}function u(){let M=new ne;for(let w=0;w<s.length;w+=3){M.x=s[w+0],M.y=s[w+1],M.z=s[w+2];let g=x(M)/2/Math.PI+.5,D=m(M)/Math.PI+.5;o.push(g,1-D)}v(),f()}function f(){for(let M=0;M<o.length;M+=6){let w=o[M+0],g=o[M+2],D=o[M+4],R=Math.max(w,g,D),p=Math.min(w,g,D);R>.9&&p<.1&&(w<.2&&(o[M+0]+=1),g<.2&&(o[M+2]+=1),D<.2&&(o[M+4]+=1))}}function h(M){s.push(M.x,M.y,M.z)}function d(M,w){let g=M*3;w.x=e[g+0],w.y=e[g+1],w.z=e[g+2]}function v(){let M=new ne,w=new ne,g=new ne,D=new ne,R=new Pe,p=new Pe,b=new Pe;for(let L=0,P=0;L<s.length;L+=9,P+=6){M.set(s[L+0],s[L+1],s[L+2]),w.set(s[L+3],s[L+4],s[L+5]),g.set(s[L+6],s[L+7],s[L+8]),R.set(o[P+0],o[P+1]),p.set(o[P+2],o[P+3]),b.set(o[P+4],o[P+5]),D.copy(M).add(w).add(g).divideScalar(3);let X=x(D);A(R,P+0,M,X),A(p,P+2,w,X),A(b,P+4,g,X)}}function A(M,w,g,D){D<0&&M.x===1&&(o[w]=M.x-1),g.x===0&&g.z===0&&(o[w]=D/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let c=0,a=s-1,l;for(;c<=a;)if(r=Math.floor(c+(a-c)/2),l=n[r]-o,l<0)c=r+1;else if(l>0)a=r-1;else{a=r;break}if(r=a,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,d=(o-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),c=this.getPoint(s),a=t||(o.isVector2?new Pe:new ne);return a.copy(c).sub(o).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new ne,r=[],s=[],o=[],c=new ne,a=new at;for(let d=0;d<=e;d++){let v=d/e;r[d]=this.getTangentAt(v,new ne)}s[0]=new ne,o[0]=new ne;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],c),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),c.crossVectors(r[d-1],r[d]),c.length()>Number.EPSILON){c.normalize();let v=Math.acos(ht(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(c,v))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(ht(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(c.crossVectors(s[0],s[e]))>0&&(d=-d);for(let v=1;v<=e;v++)s[v].applyMatrix4(a.makeRotationAxis(r[v],d*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends Mn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,c=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=c,this.aRotation=a}getPoint(e,t=new Pe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let c=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=a-this.aX,d=l-this.aY;a=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yo=class extends Lr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Al(){let i=0,e=0,t=0,n=0;function r(s,o,c,a){i=s,e=c,t=-3*s+3*o-2*c-a,n=2*s-2*o+c+a}return{initCatmullRom:function(s,o,c,a,l){r(o,c,l*(c-s),l*(a-o))},initNonuniformCatmullRom:function(s,o,c,a,l,u,f){let h=(o-s)/l-(c-s)/(l+u)+(c-o)/u,d=(c-o)/u-(a-o)/(u+f)+(a-c)/f;h*=u,d*=u,r(o,c,h,d)},calc:function(s){let o=s*s,c=o*s;return i+e*s+t*o+n*c}}}var Iu=new ne,Lu=new ne,Gc=new Al,kc=new Al,Vc=new Al,In=class extends Mn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new ne){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,c=Math.floor(o),a=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:a===0&&c===s-1&&(c=s-2,a=1);let l,u;this.closed||c>0?l=r[(c-1)%s]:(Lu.subVectors(r[0],r[1]).add(r[0]),l=Lu);let f=r[c%s],h=r[(c+1)%s];if(this.closed||c+2<s?u=r[(c+2)%s]:(Iu.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Iu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(f),d),A=Math.pow(f.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(u),d);A<1e-4&&(A=1),v<1e-4&&(v=A),x<1e-4&&(x=A),Gc.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,v,A,x),kc.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,v,A,x),Vc.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,v,A,x)}else this.curveType==="catmullrom"&&(Gc.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),kc.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Vc.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Gc.calc(a),kc.calc(a),Vc.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ne().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Du(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,c=i*i,a=i*c;return(2*t-2*n+s+o)*a+(-3*t+3*n-2*s-o)*c+s*i+t}function Sd(i,e){let t=1-i;return t*t*e}function bd(i,e){return 2*(1-i)*i*e}function wd(i,e){return i*i*e}function cs(i,e,t,n){return Sd(i,e)+bd(i,t)+wd(i,n)}function Ad(i,e){let t=1-i;return t*t*t*e}function Td(i,e){let t=1-i;return 3*t*t*i*e}function Ed(i,e){return 3*(1-i)*i*i*e}function Rd(i,e){return i*i*i*e}function ls(i,e,t,n,r){return Ad(i,e)+Td(i,t)+Ed(i,n)+Rd(i,r)}var ys=class extends Mn{constructor(e=new Pe,t=new Pe,n=new Pe,r=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(ls(e,r.x,s.x,o.x,c.x),ls(e,r.y,s.y,o.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends Mn{constructor(e=new ne,t=new ne,n=new ne,r=new ne){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ne){let n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(ls(e,r.x,s.x,o.x,c.x),ls(e,r.y,s.y,o.y,c.y),ls(e,r.z,s.z,o.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ms=class extends Mn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Mn{constructor(e=new ne,t=new ne){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ss=class extends Mn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(cs(e,r.x,s.x,o.x),cs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bs=class extends Mn{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(cs(e,r.x,s.x,o.x),cs(e,r.y,s.y,o.y),cs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ws=class extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),c=s-o,a=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Du(c,a.x,l.x,u.x,f.x),Du(c,a.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Pe().fromArray(r))}return this}},Ko=Object.freeze({__proto__:null,ArcCurve:Yo,CatmullRomCurve3:In,CubicBezierCurve:ys,CubicBezierCurve3:Zo,EllipseCurve:Lr,LineCurve:Ms,LineCurve3:Jo,QuadraticBezierCurve:Ss,QuadraticBezierCurve3:bs,SplineCurve:ws}),$o=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ko[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,c=this.curves[s],a=c.getLength(),l=a===0?0:1-o/a;return c.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],c=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,a=o.getPoints(c);for(let l=0;l<a.length;l++){let u=a[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Ko[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},As=class extends $o{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ms(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Ss(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let c=new ys(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r),new Pe(s,o));return this.curves.push(c),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ws(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let c=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+c,t+a,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,c,a){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,c,a),this}absellipse(e,t,n,r,s,o,c,a){let l=new Lr(e,t,n,r,s,o,c,a);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Dr=class extends As{constructor(e){super(e),this.uuid=kr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new As().fromJSON(r))}return this}};function Cd(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Ch(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let c,a,l;if(n&&(s=Nd(i,e,s,t)),i.length>80*t){c=i[0],a=i[1];let u=c,f=a;for(let h=t;h<r;h+=t){let d=i[h],v=i[h+1];d<c&&(c=d),v<a&&(a=v),d>u&&(u=d),v>f&&(f=v)}l=Math.max(u-c,f-a),l=l!==0?32767/l:0}return Ts(s,o,t,c,a,l,0),o}function Ch(i,e,t,n,r){let s;if(r===qd(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Nu(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Nu(o/n|0,i[o],i[o+1],s);return s&&Nr(s,s.next)&&(Rs(s),s=s.next),s}function Zi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Nr(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Rs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ts(i,e,t,n,r,s,o){if(!i)return;!o&&s&&zd(i,n,r,s);let c=i;for(;i.prev!==i.next;){let a=i.prev,l=i.next;if(s?Id(i,n,r,s):Pd(i)){e.push(a.i,i.i,l.i),Rs(i),i=l.next,c=l.next;continue}if(i=l,i===c){o?o===1?(i=Ld(Zi(i),e),Ts(i,e,t,n,r,s,2)):o===2&&Dd(i,e,t,n,r,s):Ts(Zi(i),e,t,n,r,s,1);break}}}function Pd(i){let e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,c=e.y,a=t.y,l=n.y,u=Math.min(r,s,o),f=Math.min(c,a,l),h=Math.max(r,s,o),d=Math.max(c,a,l),v=n.next;for(;v!==e;){if(v.x>=u&&v.x<=h&&v.y>=f&&v.y<=d&&as(r,c,s,a,o,l,v.x,v.y)&&Bt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Id(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Bt(r,s,o)>=0)return!1;let c=r.x,a=s.x,l=o.x,u=r.y,f=s.y,h=o.y,d=Math.min(c,a,l),v=Math.min(u,f,h),A=Math.max(c,a,l),x=Math.max(u,f,h),m=Zc(d,v,e,t,n),M=Zc(A,x,e,t,n),w=i.prevZ,g=i.nextZ;for(;w&&w.z>=m&&g&&g.z<=M;){if(w.x>=d&&w.x<=A&&w.y>=v&&w.y<=x&&w!==r&&w!==o&&as(c,u,a,f,l,h,w.x,w.y)&&Bt(w.prev,w,w.next)>=0||(w=w.prevZ,g.x>=d&&g.x<=A&&g.y>=v&&g.y<=x&&g!==r&&g!==o&&as(c,u,a,f,l,h,g.x,g.y)&&Bt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;w&&w.z>=m;){if(w.x>=d&&w.x<=A&&w.y>=v&&w.y<=x&&w!==r&&w!==o&&as(c,u,a,f,l,h,w.x,w.y)&&Bt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;g&&g.z<=M;){if(g.x>=d&&g.x<=A&&g.y>=v&&g.y<=x&&g!==r&&g!==o&&as(c,u,a,f,l,h,g.x,g.y)&&Bt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function Ld(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Nr(n,r)&&Ih(n,t,t.next,r)&&Es(n,r)&&Es(r,n)&&(e.push(n.i,t.i,r.i),Rs(t),Rs(t.next),t=i=r),t=t.next}while(t!==i);return Zi(t)}function Dd(i,e,t,n,r,s){let o=i;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&Vd(o,c)){let a=Lh(o,c);o=Zi(o,o.next),a=Zi(a,a.next),Ts(o,e,t,n,r,s,0),Ts(a,e,t,n,r,s,0);return}c=c.next}o=o.next}while(o!==i)}function Nd(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let c=e[s]*n,a=s<o-1?e[s+1]*n:i.length,l=Ch(i,c,a,n,!1);l===l.next&&(l.steiner=!0),r.push(kd(l))}r.sort(Ud);for(let s=0;s<r.length;s++)t=Fd(r[s],t);return t}function Ud(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Fd(i,e){let t=Bd(i,e);if(!t)return e;let n=Lh(t,i);return Zi(n,n.next),Zi(t,t.next)}function Bd(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Nr(i,t))return t;do{if(Nr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let c=o,a=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=a&&n!==t.x&&Ph(r<l?n:s,r,a,l,r<l?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);Es(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Od(o,t)))&&(o=t,u=f)}t=t.next}while(t!==c);return o}function Od(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function zd(i,e,t,n){let r=i;do r.z===0&&(r.z=Zc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Gd(r)}function Gd(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,c=0;for(let l=0;l<t&&(c++,o=o.nextZ,!!o);l++);let a=t;for(;c>0||a>0&&o;)c!==0&&(a===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,c--):(r=o,o=o.nextZ,a--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Zc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function kd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ph(i,e,t,n,r,s,o,c){return(r-o)*(e-c)>=(i-o)*(s-c)&&(i-o)*(n-c)>=(t-o)*(e-c)&&(t-o)*(s-c)>=(r-o)*(n-c)}function as(i,e,t,n,r,s,o,c){return!(i===o&&e===c)&&Ph(i,e,t,n,r,s,o,c)}function Vd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Hd(i,e)&&(Es(i,e)&&Es(e,i)&&Wd(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||Nr(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Nr(i,e){return i.x===e.x&&i.y===e.y}function Ih(i,e,t,n){let r=Ao(Bt(i,e,t)),s=Ao(Bt(i,e,n)),o=Ao(Bt(t,n,i)),c=Ao(Bt(t,n,e));return!!(r!==s&&o!==c||r===0&&wo(i,t,e)||s===0&&wo(i,n,e)||o===0&&wo(t,i,n)||c===0&&wo(t,e,n))}function wo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ao(i){return i>0?1:i<0?-1:0}function Hd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ih(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Es(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function Wd(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Lh(i,e){let t=Jc(i.i,i.x,i.y),n=Jc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Nu(i,e,t,n){let r=Jc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Rs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qd(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Kc=class{static triangulate(e,t,n=2){return Cd(e,t,n)}},Xi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Uu(e),Fu(n,e);let o=e.length;t.forEach(Uu);for(let a=0;a<t.length;a++)r.push(o),o+=t[a].length,Fu(n,t[a]);let c=Kc.triangulate(n,r);for(let a=0;a<c.length;a+=3)s.push(c.slice(a,a+3));return s}};function Uu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Fu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Cs=class i extends ct{constructor(e=new Dr([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let c=0,a=e.length;c<a;c++){let l=e[c];o(l)}this.setAttribute("position",new gt(r,3)),this.setAttribute("uv",new gt(s,2)),this.computeVertexNormals();function o(c){let a=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:d-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Xd,w,g=!1,D,R,p,b;if(m){w=m.getSpacedPoints(u),g=!0,h=!1;let q=m.isCatmullRomCurve3?m.closed:!1;D=m.computeFrenetFrames(u,q),R=new ne,p=new ne,b=new ne}h||(x=0,d=0,v=0,A=0);let L=c.extractPoints(l),P=L.shape,X=L.holes;!Xi.isClockWise(P)&&(P=P.reverse());for(let q=0,Q=X.length;q<Q;q++){let H=X[q];Xi.isClockWise(H)&&(X[q]=H.reverse())}function te(q){let H=10000000000000001e-36,j=q[0];for(let he=1;he<=q.length;he++){let _=he%q.length,I=q[_],C=I.x-j.x,k=I.y-j.y,W=C*C+k*k,E=Math.max(Math.abs(I.x),Math.abs(I.y),Math.abs(j.x),Math.abs(j.y)),ve=H*E*E;if(W<=ve){q.splice(_,1),he--;continue}j=I}}te(P),X.forEach(te);let ae=X.length,F=P;for(let q=0;q<ae;q++){let Q=X[q];P=P.concat(Q)}function Y(q,Q,H){return Q||nt("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(Q,H)}let Z=P.length;function U(q,Q,H){let j,he,_,I=q.x-Q.x,C=q.y-Q.y,k=H.x-q.x,W=H.y-q.y,E=I*I+C*C,ve=I*W-C*k;if(Math.abs(ve)>Number.EPSILON){let Ce=Math.sqrt(E),_e=Math.sqrt(k*k+W*W),ge=Q.x-C/Ce,Ae=Q.y+I/Ce,Ee=H.x-W/_e,De=H.y+k/_e,S=((Ee-ge)*W-(De-Ae)*k)/(I*W-C*k);j=ge+I*S-q.x,he=Ae+C*S-q.y;let y=j*j+he*he;if(y<=2)return new Pe(j,he);_=Math.sqrt(y/2)}else{let Ce=!1;I>Number.EPSILON?k>Number.EPSILON&&(Ce=!0):I<-Number.EPSILON?k<-Number.EPSILON&&(Ce=!0):Math.sign(C)===Math.sign(W)&&(Ce=!0),Ce?(j=-C,he=I,_=Math.sqrt(E)):(j=I,he=C,_=Math.sqrt(E/2))}return new Pe(j/_,he/_)}let V=[];for(let q=0,Q=F.length,H=Q-1,j=q+1;q<Q;q++,H++,j++)H===Q&&(H=0),j===Q&&(j=0),V[q]=U(F[q],F[H],F[j]);let G=[],re,J=V.concat();for(let q=0,Q=ae;q<Q;q++){let H=X[q];re=[];for(let j=0,he=H.length,_=he-1,I=j+1;j<he;j++,_++,I++)_===he&&(_=0),I===he&&(I=0),re[j]=U(H[j],H[_],H[I]);G.push(re),J=J.concat(re)}let se;if(x===0)se=Xi.triangulateShape(F,X);else{let q=[],Q=[];for(let H=0;H<x;H++){let j=H/x,he=d*Math.cos(j*Math.PI/2),_=v*Math.sin(j*Math.PI/2)+A;for(let I=0,C=F.length;I<C;I++){let k=Y(F[I],V[I],_);ee(k.x,k.y,-he),j===0&&q.push(k)}for(let I=0,C=ae;I<C;I++){let k=X[I];re=G[I];let W=[];for(let E=0,ve=k.length;E<ve;E++){let Ce=Y(k[E],re[E],_);ee(Ce.x,Ce.y,-he),j===0&&W.push(Ce)}j===0&&Q.push(W)}}se=Xi.triangulateShape(q,Q)}let z=se.length,O=v+A;for(let q=0;q<Z;q++){let Q=h?Y(P[q],J[q],O):P[q];g?(p.copy(D.normals[0]).multiplyScalar(Q.x),R.copy(D.binormals[0]).multiplyScalar(Q.y),b.copy(w[0]).add(p).add(R),ee(b.x,b.y,b.z)):ee(Q.x,Q.y,0)}for(let q=1;q<=u;q++)for(let Q=0;Q<Z;Q++){let H=h?Y(P[Q],J[Q],O):P[Q];g?(p.copy(D.normals[q]).multiplyScalar(H.x),R.copy(D.binormals[q]).multiplyScalar(H.y),b.copy(w[q]).add(p).add(R),ee(b.x,b.y,b.z)):ee(H.x,H.y,f/u*q)}for(let q=x-1;q>=0;q--){let Q=q/x,H=d*Math.cos(Q*Math.PI/2),j=v*Math.sin(Q*Math.PI/2)+A;for(let he=0,_=F.length;he<_;he++){let I=Y(F[he],V[he],j);ee(I.x,I.y,f+H)}for(let he=0,_=X.length;he<_;he++){let I=X[he];re=G[he];for(let C=0,k=I.length;C<k;C++){let W=Y(I[C],re[C],j);g?ee(W.x,W.y+w[u-1].y,w[u-1].x+H):ee(W.x,W.y,f+H)}}}ue(),xe();function ue(){let q=r.length/3;if(h){let Q=0,H=Z*Q;for(let j=0;j<z;j++){let he=se[j];ce(he[2]+H,he[1]+H,he[0]+H)}Q=u+x*2,H=Z*Q;for(let j=0;j<z;j++){let he=se[j];ce(he[0]+H,he[1]+H,he[2]+H)}}else{for(let Q=0;Q<z;Q++){let H=se[Q];ce(H[2],H[1],H[0])}for(let Q=0;Q<z;Q++){let H=se[Q];ce(H[0]+Z*u,H[1]+Z*u,H[2]+Z*u)}}n.addGroup(q,r.length/3-q,0)}function xe(){let q=r.length/3,Q=0;B(F,Q),Q+=F.length;for(let H=0,j=X.length;H<j;H++){let he=X[H];B(he,Q),Q+=he.length}n.addGroup(q,r.length/3-q,1)}function B(q,Q){let H=q.length;for(;--H>=0;){let j=H,he=H-1;he<0&&(he=q.length-1);for(let _=0,I=u+x*2;_<I;_++){let C=Z*_,k=Z*(_+1),W=Q+j+C,E=Q+he+C,ve=Q+he+k,Ce=Q+j+k;T(W,E,ve,Ce)}}}function ee(q,Q,H){a.push(q),a.push(Q),a.push(H)}function ce(q,Q,H){$(q),$(Q),$(H);let j=r.length/3,he=M.generateTopUV(n,r,j-3,j-2,j-1);le(he[0]),le(he[1]),le(he[2])}function T(q,Q,H,j){$(q),$(Q),$(j),$(Q),$(H),$(j);let he=r.length/3,_=M.generateSideWallUV(n,r,he-6,he-3,he-2,he-1);le(_[0]),le(_[1]),le(_[3]),le(_[1]),le(_[2]),le(_[3])}function $(q){r.push(a[q*3+0]),r.push(a[q*3+1]),r.push(a[q*3+2])}function le(q){s.push(q.x),s.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Yd(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let c=t[e.shapes[s]];n.push(c)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ko[r.type]().fromJSON(r)),new i(n,e.options)}},Xd={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],c=e[n*3],a=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new Pe(s,o),new Pe(c,a),new Pe(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],c=e[t*3+1],a=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[r*3],d=e[r*3+1],v=e[r*3+2],A=e[s*3],x=e[s*3+1],m=e[s*3+2];return Math.abs(c-u)<Math.abs(o-l)?[new Pe(o,1-a),new Pe(l,1-f),new Pe(h,1-v),new Pe(A,1-m)]:[new Pe(c,1-a),new Pe(u,1-f),new Pe(d,1-v),new Pe(x,1-m)]}};function Yd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var kn=class i extends Xo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Vn=class i extends ct{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ht(r,0,Math.PI*2);let s=[],o=[],c=[],a=[],l=[],u=1/t,f=new ne,h=new Pe,d=new ne,v=new ne,A=new ne,x=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:x=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-x,d.z=m*0,A.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case e.length-1:A.normalize(),a.push(A.x,A.y,A.z);break;default:x=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-x,d.z=m*0,v.copy(d),d.x+=A.x,d.y+=A.y,d.z+=A.z,d.normalize(),a.push(d.x,d.y,d.z),A.copy(v)}for(let M=0;M<=t;M++){let w=n+M*u*r,g=Math.sin(w),D=Math.cos(w);for(let R=0;R<=e.length-1;R++){f.x=e[R].x*g,f.y=e[R].y,f.z=e[R].x*D,o.push(f.x,f.y,f.z),h.x=M/t,h.y=R/(e.length-1),c.push(h.x,h.y);let p=a[3*R+0]*g,b=a[3*R+1],L=a[3*R+0]*D;l.push(p,b,L)}}for(let M=0;M<t;M++)for(let w=0;w<e.length-1;w++){let g=w+M*e.length,D=g,R=g+e.length,p=g+e.length+1,b=g+1;s.push(D,R,b),s.push(p,b,R)}this.setIndex(s),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(c,2)),this.setAttribute("normal",new gt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var xt=class i extends ct{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,c=Math.floor(n),a=Math.floor(r),l=c+1,u=a+1,f=e/c,h=t/a,d=[],v=[],A=[],x=[];for(let m=0;m<u;m++){let M=m*h-o;for(let w=0;w<l;w++){let g=w*f-s;v.push(g,-M,0),A.push(0,0,1),x.push(w/c),x.push(1-m/a)}}for(let m=0;m<a;m++)for(let M=0;M<c;M++){let w=M+l*m,g=M+l*(m+1),D=M+1+l*(m+1),R=M+1+l*m;d.push(w,g,R),d.push(g,D,R)}this.setIndex(d),this.setAttribute("position",new gt(v,3)),this.setAttribute("normal",new gt(A,3)),this.setAttribute("uv",new gt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ft=class i extends ct{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+c,Math.PI),l=0,u=[],f=new ne,h=new ne,d=[],v=[],A=[],x=[];for(let m=0;m<=n;m++){let M=[],w=m/n,g=o+w*c,D=e*Math.cos(g),R=Math.sqrt(e*e-D*D),p=0;m===0&&o===0?p=.5/t:m===n&&a===Math.PI&&(p=-.5/t);for(let b=0;b<=t;b++){let L=b/t,P=r+L*s;f.x=-R*Math.cos(P),f.y=D,f.z=R*Math.sin(P),v.push(f.x,f.y,f.z),h.copy(f).normalize(),A.push(h.x,h.y,h.z),x.push(L+p,1-w),M.push(l++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let w=u[m][M+1],g=u[m][M],D=u[m+1][M],R=u[m+1][M+1];(m!==0||o>0)&&d.push(w,g,R),(m!==n-1||a<Math.PI)&&d.push(g,D,R)}this.setIndex(d),this.setAttribute("position",new gt(v,3)),this.setAttribute("normal",new gt(A,3)),this.setAttribute("uv",new gt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ps=class i extends ct{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:c},n=Math.floor(n),r=Math.floor(r);let a=[],l=[],u=[],f=[],h=new ne,d=new ne,v=new ne;for(let A=0;A<=n;A++){let x=o+A/n*c;for(let m=0;m<=r;m++){let M=m/r*s;d.x=(e+t*Math.cos(x))*Math.cos(M),d.y=(e+t*Math.cos(x))*Math.sin(M),d.z=t*Math.sin(x),l.push(d.x,d.y,d.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),v.subVectors(d,h).normalize(),u.push(v.x,v.y,v.z),f.push(m/r),f.push(A/n)}}for(let A=1;A<=n;A++)for(let x=1;x<=r;x++){let m=(r+1)*A+x-1,M=(r+1)*(A-1)+x-1,w=(r+1)*(A-1)+x,g=(r+1)*A+x;a.push(m,M,g),a.push(M,w,g)}this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var di=class i extends ct{constructor(e=new bs(new ne(-1,-1,0),new ne(-1,1,0),new ne(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new ne,a=new ne,l=new Pe,u=new ne,f=[],h=[],d=[],v=[];A(),this.setIndex(v),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(d,2));function A(){for(let w=0;w<t;w++)x(w);x(s===!1?t:0),M(),m()}function x(w){u=e.getPointAt(w/t,u);let g=o.normals[w],D=o.binormals[w];for(let R=0;R<=r;R++){let p=R/r*Math.PI*2,b=Math.sin(p),L=-Math.cos(p);a.x=L*g.x+b*D.x,a.y=L*g.y+b*D.y,a.z=L*g.z+b*D.z,a.normalize(),h.push(a.x,a.y,a.z),c.x=u.x+n*a.x,c.y=u.y+n*a.y,c.z=u.z+n*a.z,f.push(c.x,c.y,c.z)}}function m(){for(let w=1;w<=t;w++)for(let g=1;g<=r;g++){let D=(r+1)*(w-1)+(g-1),R=(r+1)*w+(g-1),p=(r+1)*w+g,b=(r+1)*(w-1)+g;v.push(D,R,b),v.push(R,p,b)}}function M(){for(let w=0;w<=t;w++)for(let g=0;g<=r;g++)l.x=w/t,l.y=g/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ko[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Bu(r))r.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Bu(r[0])){let s=[];for(let o=0,c=r.length;o<c;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=er(i[t]);for(let r in n)e[r]=n[r]}return e}function Bu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Dh={clone:er,merge:ln},Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=Kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=Zd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new ne().fromArray(r.value);break;case"v4":this.uniforms[n].value=new At().fromArray(r.value);break;case"m3":this.uniforms[n].value=new st().fromArray(r.value);break;case"m4":this.uniforms[n].value=new at().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qo=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_t=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hs,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var tn=class extends ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hs,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=pa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jo=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ea=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function To(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let c=t[1];e<c&&(n=2,s=c);for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ta=class extends Ci{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,c=r[s],a=r[o];if(c===void 0)switch(this.getSettings_().endingStart){case Xc:s=e,c=2*t-n;break;case Yc:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Xc:o=e,a=2*n-t;break;case Yc:o=1,a=n+r[1]-r[0];break;default:o=e-1,a=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(a-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,v=(n-t)/(r-t),A=v*v,x=A*v,m=-h*x+2*h*A-h*v,M=(1+h)*x+(-1.5-2*h)*A+(-.5+h)*v+1,w=(-1-d)*x+(1.5+d)*A+.5*v,g=d*x-d*A;for(let D=0;D!==c;++D)s[D]=m*o[u+D]+M*o[l+D]+w*o[a+D]+g*o[f+D];return s}},na=class extends Ci{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=(n-t)/(r-t),f=1-u;for(let h=0;h!==c;++h)s[h]=o[l+h]*f+o[a+h]*u;return s}},ia=class extends Ci{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ra=class extends Ci{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this.inTangents,f=this.outTangents;if(!u||!f){let v=(n-t)/(r-t),A=1-v;for(let x=0;x!==c;++x)s[x]=o[l+x]*A+o[a+x]*v;return s}let h=c*2,d=e-1;for(let v=0;v!==c;++v){let A=o[l+v],x=o[a+v],m=d*h+v*2,M=f[m],w=f[m+1],g=e*h+v*2,D=u[g],R=u[g+1],p=Qd(n,t,M,D,r);s[v]=Nh(p,A,w,R,x)}return s}};function Nh(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function $d(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function Qd(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let c=Nh(s,e,t,n,r)-i;if(Math.abs(c)<1e-10)break;let a=$d(s,e,t,n,r);if(Math.abs(a)<1e-10)break;s=Math.max(0,Math.min(1,s-c/a))}return s}var Sn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vr(t,this.TimeBufferType),this.values=vr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vr(e.times,Array),values:vr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),To(e.settings)&&(n.settings={inTangents:vr(e.settings.inTangents,Array),outTangents:vr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ra(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case us:t=this.InterpolantFactoryMethodDiscrete;break;case Go:t=this.InterpolantFactoryMethodLinear;break;case Po:t=this.InterpolantFactoryMethodSmooth;break;case Wc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return us;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Po;case this.InterpolantFactoryMethodBezier:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;To(this.settings)&&(Ou(this.settings.inTangents,e),Ou(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;To(this.settings)&&(zu(this.settings.inTangents,e),zu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let c=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==s;c++){let a=n[c];if(typeof a=="number"&&isNaN(a)){nt("KeyframeTrack: Time is not a valid number.",this,c,a),e=!1;break}if(o!==null&&o>a){nt("KeyframeTrack: Out of order keys.",this,c,a,o),e=!1;break}o=a}if(r!==void 0&&Qf(r))for(let c=0,a=r.length;c!==a;++c){let l=r[c];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Po,s=e.length-1,o=1;for(let c=1;c<s;++c){let a=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(r)a=!0;else{let f=c*n,h=f-n,d=f+n;for(let v=0;v!==n;++v){let A=t[f+v];if(A!==t[h+v]||A!==t[d+v]){a=!0;break}}}if(a){if(c!==o){e[o]=e[c];let f=c*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let c=s*n,a=o*n,l=0;l!==n;++l)t[a+l]=t[c+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,To(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ou(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function zu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Go;var Pi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=us;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends Sn{constructor(e,t,n,r){super(e,t,n,r)}};sa.prototype.ValueTypeName="color";var oa=class extends Sn{constructor(e,t,n,r){super(e,t,n,r)}};oa.prototype.ValueTypeName="number";var aa=class extends Ci{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(n-t)/(r-t),l=e*c;for(let u=l+c;l!==u;l+=4)Pt.slerpFlat(s,0,o,l-c,o,l,a);return s}},Is=class extends Sn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new aa(this.times,this.values,this.getValueSize(),e)}};Is.prototype.ValueTypeName="quaternion";Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Sn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=us;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends Sn{constructor(e,t,n,r){super(e,t,n,r)}};ca.prototype.ValueTypeName="vector";var Lo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Gu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Gu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Gu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var la=class{constructor(e,t,n){let r=this,s=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,c),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],v=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uh=new la,Ur=class{constructor(e){this.manager=e!==void 0?e:Uh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=new WeakMap,ua=class extends Ur{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Lo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=_r.get(o);f===void 0&&(f=[],_r.set(o,f)),f.push({onLoad:t,onError:r})}return o}let c=Ar("img");function a(){u(),t&&t(this);let f=_r.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}_r.delete(this),s.manager.itemEnd(e)}function l(f){u(),r&&r(f),Lo.remove(`image:${e}`);let h=_r.get(this)||[];for(let d=0;d<h.length;d++){let v=h[d];v.onError&&v.onError(f)}_r.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){c.removeEventListener("load",a,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",a,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Lo.add(`image:${e}`,c),s.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var kt=class extends Ur{constructor(e){super(e)}load(e,t,n,r){let s=new cn,o=new ua(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){s.image=c,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},ha=class extends _n{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Hc=new at,ku=new ne,Vu=new ne,fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ku.setFromMatrixPosition(e.matrixWorld),t.position.copy(ku),Vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Hc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,c=r?r.w/s.y:1,a=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===wr||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(Hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Eo=new ne,Ro=new Pt,Xn=new ne,Ls=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Eo,Ro,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Ro,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Eo,Ro,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Ro,Xn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ti=new ne,Hu=new Pe,Wu=new Pe,fn=class extends Ls{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ko*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,Hu,Wu),t.subVectors(Wu,Hu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/a,t-=o.offsetY*n/l,r*=o.width/a,n*=o.height/l}let c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ji=class extends Ls{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,c=r+t,a=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,c-=u*this.view.offsetY,a=c-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$c=class extends fa{constructor(){super(new Ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends ha{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new $c}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var yr=-90,Mr=1,Fr=class extends _n{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fn(yr,Mr,e,t);r.layers=this.layers,this.add(r);let s=new fn(yr,Mr,e,t);s.layers=this.layers,this.add(s);let o=new fn(yr,Mr,e,t);o.layers=this.layers,this.add(o);let c=new fn(yr,Mr,e,t);c.layers=this.layers,this.add(c);let a=new fn(yr,Mr,e,t);a.layers=this.layers,this.add(a);let l=new fn(yr,Mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,c,a]=t;for(let l of t)this.remove(l);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,c,a,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=A,e.setRenderTarget(n,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},da=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var El="\\[\\]\\.:\\/",jd=new RegExp("["+El+"]","g"),Rl="[^"+El+"]",ep="[^"+El.replace("\\.","")+"]",tp=/((?:WC+[\/:])*)/.source.replace("WC",Rl),np=/(WCOD+)?/.source.replace("WCOD",ep),ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rl),rp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rl),sp=new RegExp("^"+tp+np+ip+rp+"$"),op=["material","materials","bones","map"],Co=["__proto__","constructor","prototype"],Qc=class{constructor(e,t,n){let r=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jd,"")}static parseTrackName(e){let t=sp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);op.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let c=s[o];if(c.name===t||c.uuid===t)return c;let a=n(c.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(Co.includes(n)||Co.includes(t.objectIndex)||Co.includes(r)||Co.includes(s)){nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Qc;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sx=new Float32Array(1);var jc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};var ai=ap();function ap(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let a=0;a<256;++a){let l=a-127;l<-27?(n[a]=0,n[a|256]=32768,r[a]=24,r[a|256]=24):l<-14?(n[a]=1024>>-l-14,n[a|256]=1024>>-l-14|32768,r[a]=-l-1,r[a|256]=-l-1):l<=15?(n[a]=l+15<<10,n[a|256]=l+15<<10|32768,r[a]=13,r[a|256]=13):l<128?(n[a]=31744,n[a|256]=64512,r[a]=24,r[a|256]=24):(n[a]=31744,n[a|256]=64512,r[a]=13,r[a|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),c=new Uint32Array(64);for(let a=1;a<1024;++a){let l=a<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[a]=l|u}for(let a=1024;a<2048;++a)s[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(c[a]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:c}}function cp(i){Math.abs(i)>65504&&it("DataUtils.toHalfFloat(): Value out of range."),i=ht(i,-65504,65504),ai.floatView[0]=i;let e=ai.uint32View[0],t=e>>23&511;return ai.baseTable[t]+((e&8388607)>>ai.shiftTable[t])}function lp(i){let e=i>>10;return ai.uint32View[0]=ai.mantissaTable[ai.offsetTable[e]+(i&1023)]+ai.exponentTable[e],ai.floatView[0]}var Li=class{static toHalfFloat(e){return cp(e)}static fromHalfFloat(e){return lp(e)}};function Cl(i,e,t,n){let r=up(n);switch(t){case xl:return i*e;case Gr:return i*e/r.components*r.byteLength;case _a:return i*e/r.components*r.byteLength;case Ui:return i*e*2/r.components*r.byteLength;case ya:return i*e*2/r.components*r.byteLength;case vl:return i*e*3/r.components*r.byteLength;case wn:return i*e*4/r.components*r.byteLength;case Ma:return i*e*4/r.components*r.byteLength;case Bs:case Os:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zs:case Gs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ba:case Aa:return Math.max(i,16)*Math.max(e,8)/4;case Sa:case wa:return Math.max(i,8)*Math.max(e,8)/2;case Ta:case Ea:case Ca:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ra:case ks:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xa:case Ya:case Za:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ja:case Ka:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vs:case $a:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function up(i){switch(i){case nn:case dl:return{byteLength:1,components:1};case zr:case pl:case bn:return{byteLength:2,components:1};case xa:case va:return{byteLength:2,components:4};case Hn:case ga:case pn:return{byteLength:4,components:1};case ml:case gl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rf(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function vp(i){let e=new WeakMap;function t(a,l){let u=a.array,f=a.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,f),a.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,u){let f=l.array,h=l.updateRanges;if(i.bindBuffer(u,a),h.length===0)i.bufferSubData(u,0,f);else{h.sort(r);let d=0;for(let v=1;v<h.length;v++){let A=h[d],x=h[v];x.start<=A.start+A.count+1?A.count=Math.max(A.count,x.start+x.count-A.start):(++d,h[d]=x)}h.length=d+1;for(let v=0,A=h.length;v<A;v++){let x=h[v];i.bufferSubData(u,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a,l){return a.start-l.start}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:c}}var _p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ap=`#ifdef USE_AOMAP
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
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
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
#endif`,Dp=`#ifdef USE_BUMPMAP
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vp=`#define PI 3.141592653589793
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
} // validated`,Hp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,um=`#ifdef USE_ANISOTROPY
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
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
#endif`,gm=`uniform sampler2D dfgLUT;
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
}`,xm=`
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`#ifdef USE_MORPHTARGETS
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
#endif`,Um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,r0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,o0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,c0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_0=`uniform sampler2D t2D;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`uniform float backgroundBlurriness;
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,A0=`#if DEPTH_PACKING == 3200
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
}`,T0=`#define DISTANCE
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
}`,E0=`#define DISTANCE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`uniform float scale;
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
}`,I0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 diffuse;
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
}`,N0=`#define LAMBERT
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
}`,U0=`#define LAMBERT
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
}`,F0=`#define MATCAP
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
}`,B0=`#define MATCAP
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
}`,O0=`#define NORMAL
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
}`,z0=`#define NORMAL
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
}`,G0=`#define PHONG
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
}`,k0=`#define PHONG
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
}`,V0=`#define STANDARD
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
}`,H0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,q0=`#define TOON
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
}`,X0=`uniform float size;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,J0=`uniform vec3 color;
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
}`,K0=`uniform float rotation;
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
}`,$0=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:_p,alphahash_pars_fragment:yp,alphamap_fragment:Mp,alphamap_pars_fragment:Sp,alphatest_fragment:bp,alphatest_pars_fragment:wp,aomap_fragment:Ap,aomap_pars_fragment:Tp,batching_pars_vertex:Ep,batching_vertex:Rp,begin_vertex:Cp,beginnormal_vertex:Pp,bsdfs:Ip,iridescence_fragment:Lp,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Np,clipping_planes_pars_fragment:Up,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Bp,color_fragment:Op,color_pars_fragment:zp,color_pars_vertex:Gp,color_vertex:kp,common:Vp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Wp,displacementmap_vertex:qp,emissivemap_fragment:Xp,emissivemap_pars_fragment:Yp,colorspace_fragment:Zp,colorspace_pars_fragment:Jp,envmap_fragment:Kp,envmap_common_pars_fragment:$p,envmap_pars_fragment:Qp,envmap_pars_vertex:jp,envmap_physical_pars_fragment:um,envmap_vertex:em,fog_vertex:tm,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:rm,gradientmap_pars_fragment:sm,lightmap_pars_fragment:om,lights_lambert_fragment:am,lights_lambert_pars_fragment:cm,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:fm,lights_phong_fragment:dm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:xm,lights_fragment_maps:vm,lights_fragment_end:_m,lightprobes_pars_fragment:ym,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:wm,map_fragment:Am,map_pars_fragment:Tm,map_particle_fragment:Em,map_particle_pars_fragment:Rm,metalnessmap_fragment:Cm,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Im,morphcolor_vertex:Lm,morphnormal_vertex:Dm,morphtarget_pars_vertex:Nm,morphtarget_vertex:Um,normal_fragment_begin:Fm,normal_fragment_maps:Bm,normal_pars_fragment:Om,normal_pars_vertex:zm,normal_vertex:Gm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Wm,iridescence_pars_fragment:qm,opaque_fragment:Xm,packing:Ym,premultiplied_alpha_fragment:Zm,project_vertex:Jm,dithering_fragment:Km,dithering_pars_fragment:$m,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:e0,shadowmap_pars_vertex:t0,shadowmap_vertex:n0,shadowmask_pars_fragment:i0,skinbase_vertex:r0,skinning_pars_vertex:s0,skinning_vertex:o0,skinnormal_vertex:a0,specularmap_fragment:c0,specularmap_pars_fragment:l0,tonemapping_fragment:u0,tonemapping_pars_fragment:h0,transmission_fragment:f0,transmission_pars_fragment:d0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:x0,background_vert:v0,background_frag:_0,backgroundCube_vert:y0,backgroundCube_frag:M0,cube_vert:S0,cube_frag:b0,depth_vert:w0,depth_frag:A0,distance_vert:T0,distance_frag:E0,equirect_vert:R0,equirect_frag:C0,linedashed_vert:P0,linedashed_frag:I0,meshbasic_vert:L0,meshbasic_frag:D0,meshlambert_vert:N0,meshlambert_frag:U0,meshmatcap_vert:F0,meshmatcap_frag:B0,meshnormal_vert:O0,meshnormal_frag:z0,meshphong_vert:G0,meshphong_frag:k0,meshphysical_vert:V0,meshphysical_frag:H0,meshtoon_vert:W0,meshtoon_frag:q0,points_vert:X0,points_frag:Y0,shadow_vert:Z0,shadow_frag:J0,sprite_vert:K0,sprite_frag:$0},Xs=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Tt(5,5,5),s=new en({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:pi});s.uniforms.tEquirect.value=t;let o=new Ye(r,s),c=t.minFilter;return t.minFilter===gi&&(t.minFilter=Gt),new Fr(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},tc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Fr(1,10,null),this._boxMesh=new Ye(new Tt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===mi||e.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nc(i,e,t){return new Xs(i,{minFilter:gi,generateMipmaps:e,type:bn,colorSpace:hs,depthBuffer:t})}function Hr(i,e,t){return new en({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Wt,blending:pi,depthTest:!1,depthWrite:!1})}function Fh(i){return Hr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bh(i){return Hr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Q0=256,Oh=256,j0=512,Ll=class{constructor(e){this._cubeMapGenerator=new tc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Qa(6/s),16),Q0),c=Math.min(2*o,Oh),a=2/c,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=nc(o,!1,!1),n.texture.minFilter=Gt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=eg());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/c),h.sourceSize.value=c,h.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===mi||e.mapping===Ni?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Qa(r),Oh),j0);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function eg(){return Hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var We={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ei={basic:{uniforms:ln([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:ln([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:ln([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:ln([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:ln([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Xe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:ln([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:ln([We.points,We.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:ln([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:ln([We.common,We.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:ln([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:ln([We.sprite,We.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:ln([We.common,We.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:ln([We.lights,We.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ei.physical={uniforms:ln([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var ja={r:0,b:0,g:0},tg=new at,sf=new st;sf.set(-1,0,0,0,1,0,0,0,1);function ng(i,e,t,n,r,s){let o=new Xe(0),c=r===!0?0:1,a,l,u=null,f=0,h=null,d=new WeakMap,v=null;function A(D){let R=D.isScene===!0?D.background:null;if(R&&R.isTexture){let p=R.mapping;(p===mi||p===Ni||p===Us||p===Fs)&&D.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=x(D):R=e.get(R)}return R}function x(D){let R=D.background,p=d.get(D);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(D,p));let b=D.backgroundBlurriness;if(p.texture!==R||p.version!==R.pmremVersion||p.blurriness!==b){let L=R.image;if(!(L&&(R.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;v===null&&(v=new Ll(i)),p.renderTarget=v.fromTexture(R,b,p.renderTarget),p.texture!==R&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),R.addEventListener("dispose",p.onTextureDispose),p.texture=R),p.version=R.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function m(D){let R=!1,p=A(D);p===null?w(o,c):p&&p.isColor&&(w(p,1),R=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(D,R){let p=A(R);p&&p.isCubeTexture?(l===void 0&&(l=new Ye(new Tt(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:er(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(R.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sf),l.material.toneMapped=pt.getTransfer(p.colorSpace)!==St,(u!==p||f!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(a===void 0&&(a=new Ye(new xt(2,2),new en({name:"BackgroundMaterial",uniforms:er(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=p,a.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,a.material.toneMapped=pt.getTransfer(p.colorSpace)!==St,p.matrixAutoUpdate===!0&&p.updateMatrix(),a.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||f!==p.version||h!==i.toneMapping)&&(a.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),a.layers.enableAll(),D.unshift(a,a.geometry,a.material,0,0,null))}function w(D,R){D.getRGB(ja,Tl(i)),t.buffers.color.setClear(ja.r,ja.g,ja.b,R,s)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),d=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(D,R=1){o.set(D),c=R,w(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(D){c=D,w(o,c)},render:m,addToRenderList:M,dispose:g}}function ig(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function c(X,oe,te,ae,F){let Y=!1,Z=f(X,ae,te,oe);s!==Z&&(s=Z,l(s.object)),Y=d(X,ae,te,F),Y&&v(X,ae,te,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,g(X,oe,te,ae),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function a(){return i.createVertexArray()}function l(X){return i.bindVertexArray(X)}function u(X){return i.deleteVertexArray(X)}function f(X,oe,te,ae){let F=ae.wireframe===!0,Y=n[oe.id];Y===void 0&&(Y={},n[oe.id]=Y);let Z=X.isInstancedMesh===!0?X.id:0,U=Y[Z];U===void 0&&(U={},Y[Z]=U);let V=U[te.id];V===void 0&&(V={},U[te.id]=V);let G=V[F];return G===void 0&&(G=h(a()),V[F]=G),G}function h(X){let oe=[],te=[],ae=[];for(let F=0;F<t;F++)oe[F]=0,te[F]=0,ae[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:oe,enabledAttributes:te,attributeDivisors:ae,object:X,attributes:{},index:null}}function d(X,oe,te,ae){let F=s.attributes,Y=oe.attributes,Z=0,U=te.getAttributes();for(let V in U)if(U[V].location>=0){let re=F[V],J=Y[V];if(J===void 0&&(V==="instanceMatrix"&&X.instanceMatrix&&(J=X.instanceMatrix),V==="instanceColor"&&X.instanceColor&&(J=X.instanceColor)),re===void 0||re.attribute!==J||J&&re.data!==J.data)return!0;Z++}return s.attributesNum!==Z||s.index!==ae}function v(X,oe,te,ae){let F={},Y=oe.attributes,Z=0,U=te.getAttributes();for(let V in U)if(U[V].location>=0){let re=Y[V];re===void 0&&(V==="instanceMatrix"&&X.instanceMatrix&&(re=X.instanceMatrix),V==="instanceColor"&&X.instanceColor&&(re=X.instanceColor));let J={};J.attribute=re,re&&re.data&&(J.data=re.data),F[V]=J,Z++}s.attributes=F,s.attributesNum=Z,s.index=ae}function A(){let X=s.newAttributes;for(let oe=0,te=X.length;oe<te;oe++)X[oe]=0}function x(X){m(X,0)}function m(X,oe){let te=s.newAttributes,ae=s.enabledAttributes,F=s.attributeDivisors;te[X]=1,ae[X]===0&&(i.enableVertexAttribArray(X),ae[X]=1),F[X]!==oe&&(i.vertexAttribDivisor(X,oe),F[X]=oe)}function M(){let X=s.newAttributes,oe=s.enabledAttributes;for(let te=0,ae=oe.length;te<ae;te++)oe[te]!==X[te]&&(i.disableVertexAttribArray(te),oe[te]=0)}function w(X,oe,te,ae,F,Y,Z){Z===!0?i.vertexAttribIPointer(X,oe,te,F,Y):i.vertexAttribPointer(X,oe,te,ae,F,Y)}function g(X,oe,te,ae){A();let F=ae.attributes,Y=te.getAttributes(),Z=oe.defaultAttributeValues;for(let U in Y){let V=Y[U];if(V.location>=0){let G=F[U];if(G===void 0&&(U==="instanceMatrix"&&X.instanceMatrix&&(G=X.instanceMatrix),U==="instanceColor"&&X.instanceColor&&(G=X.instanceColor)),G!==void 0){let re=G.normalized,J=G.itemSize,se=e.get(G);if(se===void 0)continue;let z=se.buffer,O=se.type,ue=se.bytesPerElement,xe=O===i.INT||O===i.UNSIGNED_INT||G.gpuType===ga;if(G.isInterleavedBufferAttribute){let B=G.data,ee=B.isInterleavedBuffer===!0?B.stride:B.itemSize,ce=G.offset;if(B.isInstancedInterleavedBuffer||B.isInstancedBufferAttribute){for(let T=0;T<V.locationSize;T++)m(V.location+T,B.meshPerAttribute);X.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let T=0;T<V.locationSize;T++)x(V.location+T);i.bindBuffer(i.ARRAY_BUFFER,z);for(let T=0;T<V.locationSize;T++)w(V.location+T,J/V.locationSize,O,re,ee*ue,(ce+J/V.locationSize*T)*ue,xe)}else{if(G.isInstancedBufferAttribute){for(let B=0;B<V.locationSize;B++)m(V.location+B,G.meshPerAttribute);X.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let B=0;B<V.locationSize;B++)x(V.location+B);i.bindBuffer(i.ARRAY_BUFFER,z);for(let B=0;B<V.locationSize;B++)w(V.location+B,J/V.locationSize,O,re,J*ue,J/V.locationSize*B*ue,xe)}}else if(Z!==void 0){let re=Z[U];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(V.location,re);break;case 3:i.vertexAttrib3fv(V.location,re);break;case 4:i.vertexAttrib4fv(V.location,re);break;default:i.vertexAttrib1fv(V.location,re)}}}}M()}function D(){L();for(let X in n){let oe=n[X];for(let te in oe){let ae=oe[te];for(let F in ae){let Y=ae[F];for(let Z in Y)u(Y[Z].object),delete Y[Z];delete ae[F]}}delete n[X]}}function R(X){if(n[X.id]===void 0)return;let oe=n[X.id];for(let te in oe){let ae=oe[te];for(let F in ae){let Y=ae[F];for(let Z in Y)u(Y[Z].object),delete Y[Z];delete ae[F]}}delete n[X.id]}function p(X){for(let oe in n){let te=n[oe];for(let ae in te){let F=te[ae];if(F[X.id]===void 0)continue;let Y=F[X.id];for(let Z in Y)u(Y[Z].object),delete Y[Z];delete F[X.id]}}}function b(X){for(let oe in n){let te=n[oe],ae=X.isInstancedMesh===!0?X.id:0,F=te[ae];if(F!==void 0){for(let Y in F){let Z=F[Y];for(let U in Z)u(Z[U].object),delete Z[U];delete F[Y]}delete te[ae],Object.keys(te).length===0&&delete n[oe]}}}function L(){P(),o=!0,s!==r&&(s=r,l(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:L,resetDefaultState:P,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:A,enableAttribute:x,disableUnusedAttributes:M}}function rg(i,e,t){let n;function r(a){n=a}function s(a,l){i.drawArrays(n,a,l),t.update(l,n,1)}function o(a,l,u){u!==0&&(i.drawArraysInstanced(n,a,l,u),t.update(l,n,u))}function c(a,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=c}function sg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(p){return!(p!==wn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(p){let b=p===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==nn&&p!==pn&&!b&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=a(l);u!==l&&(it("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:A,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:g,maxSamples:D,samples:R}}function og(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Gn,c=new st,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||r;return r=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let v=f.clippingPlanes,A=f.clipIntersection,x=f.clipShadows,m=i.get(f);if(!r||v===null||v.length===0||s&&!x)s?u(null):l();else{let M=s?0:n,w=M*4,g=m.clippingState||null;a.value=g,g=u(v,h,w,d);for(let D=0;D!==w;++D)g[D]=t[D];m.clippingState=g,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=M}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,v){let A=f!==null?f.length:0,x=null;if(A!==0){if(x=a.value,v!==!0||x===null){let m=d+A*4,M=h.matrixWorldInverse;c.getNormalMatrix(M),(x===null||x.length<m)&&(x=new Float32Array(m));for(let w=0,g=d;w!==A;++w,g+=4)o.copy(f[w]).applyMatrix4(M,c),o.normal.toArray(x,g),x[g+3]=o.constant}a.value=x,a.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,x}}var zh=256,ag=3,cg=20,of=256,af=16,lg=3,ug=new ne,hg=new Xe,tr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:c=ug}=s,a=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=a.autoClear,h=a.autoClearColor,d=a.autoClearDepth,v=a.autoClearStencil,A=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,A===null&&(e.background=a.getClearColor(hg));let x=new Fr(n,r,u);return x.position.copy(c),x.update(a,e),a.autoClear=f,a.autoClearColor=h,a.autoClearDepth=d,a.autoClearStencil=v,e.background=A,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zh,Qa(e))}_fromTexture(e,t){e.mapping===mi||e.mapping===Ni?this._setSize(e.image.length===0?zh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nc(e,!1,!1),n=Math.log2(e)-ag;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fg(),this._integrationMaterial=dg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/af);for(let o=0;o<=n;o++){let c=i.lodToRoughness(o,n);if(o>n-lg)s.roughness.value=c,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=c>0?Math.log2(t)+.5*Math.log2(6/(of*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pg());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function fg(){return Hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${of}u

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
	`)}function dg(){return Hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:af}},`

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
	`)}function pg(){return Hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cg}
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
	`)}function mg(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Us||d===Fs)if(e.has(h)){let v=e.get(h).texture;return c(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let A=new Xs(v.height);return A.fromEquirectangularTexture(i,h),e.set(h,A),h.addEventListener("dispose",l),c(A.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,v=d===Us||d===Fs,A=d===mi||d===Ni;if(v||A){let x=t.get(h),m=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new tr(i)),x=v?n.fromEquirectangular(h,x):n.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),x.texture;if(x!==void 0)return x.texture;{let M=h.image;return v&&M&&M.height>0||A&&M&&a(M)?(n===null&&(n=new tr(i)),x=v?n.fromEquirectangular(h):n.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),h.addEventListener("dispose",u),x.texture):null}}}return h}function c(h,d){return d===Us?h.mapping=mi:d===Fs&&(h.mapping=Ni),h}function a(h){let d=0,v=6;for(let A=0;A<v;A++)h[A]!==void 0&&d++;return d===v}function l(h){let d=h.target;d.removeEventListener("dispose",l);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function gg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Yn("WebGLRenderer: "+n+" extension not supported."),r}}}function xg(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(v=>delete r[v]);function c(v){a(v.target)}function a(v){v.index!==null&&e.remove(v.index);for(let x in v.attributes)e.remove(v.attributes[x]);v.removeEventListener("dispose",c),delete r[v.id],o.unregister(v);let A=s.get(v);A&&(e.remove(A),s.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,A){return r[A.id]!==void 0||(A.addEventListener("dispose",c),r[A.id]=new WeakRef(A),o.register(A,A.id,A),t.memory.geometries++),A}function u(v){let A=v.attributes;for(let x in A)e.update(A[x],i.ARRAY_BUFFER)}function f(v){let A=v.index,x=v.attributes.position,m=0;if(x===void 0)return;let M=A!==null?A.count:x.count-1,w=x.count>=65535?Ir:Pr,g=new w(Math.ceil(M/3)*6,1),D=g.array;if(A!==null){let p=A.array;m=A.version;for(let b=0,L=0;b<M;b+=3){let P=p[b+0],X=p[b+1],oe=p[b+2];D[L++]=P,D[L++]=X,D[L++]=X,D[L++]=oe,D[L++]=oe,D[L++]=P}}else{m=x.version;for(let p=0,b=0;p<M;p+=3){let L=p+0,P=p+1,X=p+2;D[b++]=L,D[b++]=P,D[b++]=P,D[b++]=X,D[b++]=X,D[b++]=L}}g.version=m;let R=s.get(v);R&&e.remove(R),s.set(v,g)}function h(v){let A=s.get(v);if(A){let x=v.index;x!==null&&A.version<x.version&&f(v)}else f(v);return s.get(v)}function d(){for(let v in r){let A=r[v].deref();A!==void 0&&a(A)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function vg(i,e,t){let n;function r(f){n=f}let s,o;function c(f){s=f.type,o=f.bytesPerElement}function a(f,h){i.drawElements(n,h,s,f*o),t.update(h,n,1)}function l(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,s,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,d);let A=0;for(let x=0;x<d;x++)A+=h[x];t.update(A,n,1)}this.setMode=r,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=u}function _g(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(s/3);break;case i.LINES:t.lines+=c*(s/2);break;case i.LINE_STRIP:t.lines+=c*(s-1);break;case i.LINE_LOOP:t.lines+=c*s;break;case i.POINTS:t.points+=c*s;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function yg(i,e,t){let n=new WeakMap,r=new At;function s(o,c,a){let l=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(c);if(h===void 0||h.count!==f){let L=function(){p.dispose(),n.delete(c),c.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let d=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,A=c.morphAttributes.color!==void 0,x=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],M=c.morphAttributes.color||[],w=0;d===!0&&(w=1),v===!0&&(w=2),A===!0&&(w=3);let g=c.attributes.position.count*w,D=1;g>e.maxTextureSize&&(D=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let R=new Float32Array(g*D*4*f),p=new Yi(R,g,D,f);p.type=pn,p.needsUpdate=!0;let b=w*4;for(let P=0;P<f;P++){let X=x[P],oe=m[P],te=M[P],ae=g*D*4*P;for(let F=0;F<X.count;F++){let Y=F*b;d===!0&&(r.fromBufferAttribute(X,F),R[ae+Y+0]=r.x,R[ae+Y+1]=r.y,R[ae+Y+2]=r.z,R[ae+Y+3]=0),v===!0&&(r.fromBufferAttribute(oe,F),R[ae+Y+4]=r.x,R[ae+Y+5]=r.y,R[ae+Y+6]=r.z,R[ae+Y+7]=0),A===!0&&(r.fromBufferAttribute(te,F),R[ae+Y+8]=r.x,R[ae+Y+9]=r.y,R[ae+Y+10]=r.z,R[ae+Y+11]=te.itemSize===4?r.w:1)}}h={count:f,texture:p,size:new Pe(g,D)},n.set(c,h),c.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let A=0;A<l.length;A++)d+=l[A];let v=c.morphTargetsRelative?1:1-d;a.getUniforms().setValue(i,"morphTargetBaseInfluence",v),a.getUniforms().setValue(i,"morphTargetInfluences",l)}a.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function Mg(i,e,t,n,r){let s=new WeakMap;function o(l){let u=r.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function c(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:c}}var Sg={[sl]:"LINEAR_TONE_MAPPING",[ol]:"REINHARD_TONE_MAPPING",[al]:"CINEON_TONE_MAPPING",[cl]:"ACES_FILMIC_TONE_MAPPING",[Ns]:"AGX_TONE_MAPPING",[ul]:"NEUTRAL_TONE_MAPPING",[ll]:"CUSTOM_TONE_MAPPING"};function bg(i,e,t,n,r,s){let o=new dn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,l=null,u=new ct;u.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gt([0,2,0,0,2,0],2));let f=new Qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ye(u,f),d=new Ji(-1,1,1,-1,0,1),v=null,A=null,x=!1,m,M=null,w=[],g=!1,D=performance.now();this.setSize=function(R,p){o.setSize(R,p),c!==null&&c.setSize(R,p),a!==null&&a.setSize(R,p);for(let b=0;b<w.length;b++){let L=w[b];L.setSize&&L.setSize(R,p)}},this.setEffects=function(R){w=R,g=w.length>0&&w[0].isRenderPass===!0;let p=o.width,b=o.height;w.length>0&&c===null&&(c=new dn(p,b,{type:bn,depthBuffer:!1,stencilBuffer:!1}),a=new dn(p,b,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let L=r===!0&&w.some(P=>P.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&l===null&&(l=new fi(p,b),s===!0&&(l.format=Qn,l.type=ji)),o.dispose(),o.depthTexture=L?l:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let P=0;P<w.length;P++){let X=w[P];X.setSize&&X.setSize(p,b),L&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(l)}},this.begin=function(R,p){if(x||R.toneMapping===$n&&w.length===0)return!1;if(M=p,p!==null){let b=p.width,L=p.height;(o.width!==b||o.height!==L)&&this.setSize(b,L)}return g===!1&&R.setRenderTarget(o),m=R.toneMapping,R.toneMapping=$n,!0},this.hasRenderPass=function(){return g},this.end=function(R){R.toneMapping=m,x=!0;let p=performance.now(),b=(p-D)/1e3;D=p;let L=o,P=c;for(let X=0;X<w.length;X++){let oe=w[X];oe.enabled!==!1&&(oe.render(R,P,L,b),oe.needsSwap!==!1&&(L=P,P=P===c?a:c))}if(v!==R.outputColorSpace||A!==R.toneMapping){v=R.outputColorSpace,A=R.toneMapping,f.defines={},pt.getTransfer(v)===St&&(f.defines.SRGB_TRANSFER="");let X=Sg[A];X&&(f.defines[X]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,R.setRenderTarget(M),R.render(h,d),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var cf=new cn,lf=new fi(1,1),uf=new vs(1),hf=new Yi,ff=new Rr,df=new xs,Gh=[],kh=[],Vh=new Float32Array(16),Hh=new Float32Array(9),Wh=new Float32Array(4);function Wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Gh[r];if(s===void 0&&(s=new Float32Array(r),Gh[r]=s),e!==0){n.toArray(s,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(s,c)}return s}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rc(i,e){let t=kh[e];t===void 0&&(t=new Int32Array(e),kh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function Rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Wh.set(n),i.uniformMatrix2fv(this.addr,!1,Wh),Jt(t,n)}}function Cg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Hh.set(n),i.uniformMatrix3fv(this.addr,!1,Hh),Jt(t,n)}}function Pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Vh.set(n),i.uniformMatrix4fv(this.addr,!1,Vh),Jt(t,n)}}function Ig(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function Ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function sc(i){return i.version===0&&(i.compareFunction=Ml,i.needsUpdate=!0),i}function zg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=sc(lf):s=cf,t.setTexture2D(e||s,r)}function Gg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ff,r)}function kg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=sc(uf):s=df,t.setTextureCube(e||s,r)}function Vg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||hf,r)}function Hg(i){switch(i){case 5126:return wg;case 35664:return Ag;case 35665:return Tg;case 35666:return Eg;case 35674:return Rg;case 35675:return Cg;case 35676:return Pg;case 5124:case 35670:return Ig;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ng;case 5125:return Ug;case 36294:return Fg;case 36295:return Bg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Vg}}function Wg(i,e){i.uniform1fv(this.addr,e)}function qg(i,e){let t=Wr(e,this.size,2);i.uniform2fv(this.addr,t)}function Xg(i,e){let t=Wr(e,this.size,3);i.uniform3fv(this.addr,t)}function Yg(i,e){let t=Wr(e,this.size,4);i.uniform4fv(this.addr,t)}function Zg(i,e){let t=Wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jg(i,e){let t=Wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kg(i,e){let t=Wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $g(i,e){i.uniform1iv(this.addr,e)}function Qg(i,e){i.uniform2iv(this.addr,e)}function jg(i,e){i.uniform3iv(this.addr,e)}function e1(i,e){i.uniform4iv(this.addr,e)}function t1(i,e){i.uniform1uiv(this.addr,e)}function n1(i,e){i.uniform2uiv(this.addr,e)}function i1(i,e){i.uniform3uiv(this.addr,e)}function r1(i,e){i.uniform4uiv(this.addr,e)}function s1(i,e,t){let n=this.cache,r=e.length,s=rc(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=sc(lf):o=cf;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||o,s[c])}function o1(i,e,t){let n=this.cache,r=e.length,s=rc(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ff,s[o])}function a1(i,e,t){let n=this.cache,r=e.length,s=rc(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=sc(uf):o=df;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||o,s[c])}function c1(i,e,t){let n=this.cache,r=e.length,s=rc(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||hf,s[o])}function l1(i){switch(i){case 5126:return Wg;case 35664:return qg;case 35665:return Xg;case 35666:return Yg;case 35674:return Zg;case 35675:return Jg;case 35676:return Kg;case 5124:case 35670:return $g;case 35667:case 35671:return Qg;case 35668:case 35672:return jg;case 35669:case 35673:return e1;case 5125:return t1;case 36294:return n1;case 36295:return i1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return c1}}var Dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hg(t.type)}},Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l1(t.type)}},Ul=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let c=r[s];c.setValue(e,t[c.id],n)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function qh(i,e){i.seq.push(e),i.map[e.id]=e}function u1(i,e,t){let n=i.name,r=n.length;for(Pl.lastIndex=0;;){let s=Pl.exec(n),o=Pl.lastIndex,c=s[1],a=s[2]==="]",l=s[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===r){qh(t,l===void 0?new Dl(c,i,e):new Nl(c,i,e));break}else{let f=t.map[c];f===void 0&&(f=new Ul(c),qh(t,f)),t=f}}}var Vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=e.getActiveUniform(t,o),a=e.getUniformLocation(t,c.name);u1(c,a,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let c=t[s],a=n[c.id];a.needsUpdate!==!1&&c.setValue(e,a.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Xh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var h1=37297,f1=0;function d1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}var Yh=new st;function p1(i){pt._getMatrix(Yh,pt.workingColorSpace,i);let e=`mat3( ${Yh.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case fs:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+d1(i.getShaderSource(e),c)}else return s}function m1(i,e){let t=p1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var g1={[sl]:"Linear",[ol]:"Reinhard",[al]:"Cineon",[cl]:"ACESFilmic",[Ns]:"AgX",[ul]:"Neutral",[ll]:"Custom"};function x1(i,e){let t=g1[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ec=new ne;function v1(){pt.getLuminanceCoefficients(ec);let i=ec.x.toFixed(4),e=ec.y.toFixed(4),t=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function y1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function M1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,c=1;s.type===i.FLOAT_MAT2&&(c=2),s.type===i.FLOAT_MAT3&&(c=3),s.type===i.FLOAT_MAT4&&(c=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:c}}return t}function qs(i){return i!==""}function Jh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var S1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(i){return i.replace(S1,b1)}function b1(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fl(t)}var w1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $h(i){return i.replace(w1,A1)}function A1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Qh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var T1={[Ki]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function E1(i){return T1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var R1={[Ni]:"ENVMAP_MODE_REFRACTION"};function C1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":R1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var P1={[pa]:"ENVMAP_BLENDING_MULTIPLY",[fh]:"ENVMAP_BLENDING_MIX",[dh]:"ENVMAP_BLENDING_ADD"};function I1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":P1[i.combine]||"ENVMAP_BLENDING_NONE"}function L1(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,c=t.fragmentShader,a=E1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=C1(t),f=I1(t),h=_1(t),d=y1(s),v=r.createProgram(),A,x,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(qs).join(`
`),A.length>0&&(A+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(qs).join(`
`),x.length>0&&(x+=`
`)):(A=[Qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),x=[Qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?lt.tonemapping_pars_fragment:"",t.toneMapping!==$n?x1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,m1("linearToOutputTexel",t.outputColorSpace),v1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qs).join(`
`)),o=Fl(o),o=Jh(o,t),o=Kh(o,t),c=Fl(c),c=Jh(c,t),c=Kh(c,t),o=$h(o),c=$h(c),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,A=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,x=["#define varying in",t.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=m+A+o,w=m+x+c,g=Xh(r,r.VERTEX_SHADER,M),D=Xh(r,r.FRAGMENT_SHADER,w);r.attachShader(v,g),r.attachShader(v,D),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function R(P){if(i.debug.checkShaderErrors){let X=r.getProgramInfoLog(v)||"",oe=r.getShaderInfoLog(g)||"",te=r.getShaderInfoLog(D)||"",ae=X.trim(),F=oe.trim(),Y=te.trim(),Z=!0,U=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,g,D);else{let V=Zh(r,g,"vertex"),G=Zh(r,D,"fragment");nt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+ae+`
`+V+`
`+G)}else ae!==""?it("WebGLProgram: Program Info Log:",ae):(F===""||Y==="")&&(U=!1);U&&(P.diagnostics={runnable:Z,programLog:ae,vertexShader:{log:F,prefix:A},fragmentShader:{log:Y,prefix:x}})}r.deleteShader(g),r.deleteShader(D),p=new Vr(r,v),b=M1(r,v)}let p;this.getUniforms=function(){return p===void 0&&R(this),p};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(v,h1)),L},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=f1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=g,this.fragmentShader=D,this}var D1=0,Bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ol(e),t.set(e,n)),n}},Ol=class{constructor(e){this.id=D1++,this.code=e,this.usedTimes=0}};function N1(i){return i===Ui||i===ks||i===Vs}function U1(i,e,t,n,r,s){let o=new ds,c=new Bl,a=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return a.add(p),p===0?"uv":`uv${p}`}function v(p,b,L,P,X,oe){let te=P.fog,ae=X.geometry,F=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?P.environment:null,Y=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,Z=e.get(p.envMap||F,Y),U=h[p.type],V=n.precision;p.precision!==null&&(V=n.getMaxPrecision(p.precision),V!==p.precision&&it("WebGLProgram.getParameters:",p.precision,"not supported, using",V,"instead."));let G=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,re=G!==void 0?G.length:0,J=0;ae.morphAttributes.position!==void 0&&(J=1),ae.morphAttributes.normal!==void 0&&(J=2),ae.morphAttributes.color!==void 0&&(J=3);let se,z,O,ue;if(U){let Be=ei[U];se=Be.vertexShader,z=Be.fragmentShader}else{se=p.vertexShader,z=p.fragmentShader;let Be=c.getVertexShaderStage(p),tt=c.getFragmentShaderStage(p);c.update(p,Be,tt),O=Be.id,ue=tt.id}let xe=i.getRenderTarget(),B=i.state.buffers.depth.getReversed(),ee=X.isInstancedMesh===!0,ce=X.isBatchedMesh===!0,T=!!p.map,$=!!p.matcap,le=!!Z,q=le&&Z.isPMREMTexture===!0,Q=!!p.aoMap,H=!!p.lightMap,j=!!p.bumpMap&&p.wireframe===!1,he=!!p.normalMap,_=!!p.displacementMap,I=!!p.emissiveMap,C=!!p.metalnessMap,k=!!p.roughnessMap,W=p.anisotropy>0,E=p.clearcoat>0,ve=p.diffuseRoughness>0,Ce=p.dispersion>0,_e=p.retroreflectivity>0,ge=p.iridescence>0,Ae=p.sheen>0,Ee=p.transmission>0,De=W&&!!p.anisotropyMap,S=E&&!!p.clearcoatMap,y=E&&!!p.clearcoatNormalMap,K=E&&!!p.clearcoatRoughnessMap,pe=ve&&!!p.diffuseRoughnessMap,de=ge&&!!p.iridescenceMap,Me=ge&&!!p.iridescenceThicknessMap,be=Ae&&!!p.sheenColorMap,me=Ae&&!!p.sheenRoughnessMap,Se=!!p.specularMap,Ne=!!p.specularColorMap,ze=!!p.specularIntensityMap,ie=Ee&&!!p.transmissionMap,Te=Ee&&!!p.thicknessMap,Ie=!!p.gradientMap,Fe=!!p.alphaMap,Oe=p.alphaTest>0,He=!!p.alphaHash,je=!!p.extensions,Le=$n;p.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Le=i.toneMapping);let ot=q?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Ve={shaderID:U,shaderType:p.type,shaderName:p.name,vertexShader:se,fragmentShader:z,defines:p.defines,customVertexShaderID:O,customFragmentShaderID:ue,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:V,batching:ce,batchingColor:ce&&X._colorsTexture!==null,instancing:ee,instancingColor:ee&&X.instanceColor!==null,instancingMorph:ee&&X.morphTexture!==null,outputColorSpace:xe===null?i.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:T,matcap:$,envMap:le,envMapMode:le&&Z.mapping,envMapPMREM:q,envMapMaxLod:q?ot.length-1:null,envMapSize:q?ot[0].width:null,aoMap:Q,lightMap:H,bumpMap:j,normalMap:he,displacementMap:_,emissiveMap:I,normalMapObjectSpace:he&&p.normalMapType===gh,normalMapTangentSpace:he&&p.normalMapType===Hs,packedNormalMap:he&&p.normalMapType===Hs&&N1(p.normalMap.format),metalnessMap:C,roughnessMap:k,anisotropy:W,anisotropyMap:De,clearcoat:E,clearcoatMap:S,clearcoatNormalMap:y,clearcoatRoughnessMap:K,diffuseRoughness:ve,diffuseRoughnessMap:pe,dispersion:Ce,retroreflection:_e,iridescence:ge,iridescenceMap:de,iridescenceThicknessMap:Me,sheen:Ae,sheenColorMap:be,sheenRoughnessMap:me,specularMap:Se,specularColorMap:Ne,specularIntensityMap:ze,transmission:Ee,transmissionMap:ie,thicknessMap:Te,gradientMap:Ie,opaque:p.transparent===!1&&p.blending===Or&&p.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Oe,alphaHash:He,combine:p.combine,mapUv:T&&d(p.map.channel),aoMapUv:Q&&d(p.aoMap.channel),lightMapUv:H&&d(p.lightMap.channel),bumpMapUv:j&&d(p.bumpMap.channel),normalMapUv:he&&d(p.normalMap.channel),displacementMapUv:_&&d(p.displacementMap.channel),emissiveMapUv:I&&d(p.emissiveMap.channel),metalnessMapUv:C&&d(p.metalnessMap.channel),roughnessMapUv:k&&d(p.roughnessMap.channel),anisotropyMapUv:De&&d(p.anisotropyMap.channel),clearcoatMapUv:S&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:de&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:be&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:me&&d(p.sheenRoughnessMap.channel),specularMapUv:Se&&d(p.specularMap.channel),specularColorMapUv:Ne&&d(p.specularColorMap.channel),specularIntensityMapUv:ze&&d(p.specularIntensityMap.channel),transmissionMapUv:ie&&d(p.transmissionMap.channel),thicknessMapUv:Te&&d(p.thicknessMap.channel),alphaMapUv:Fe&&d(p.alphaMap.channel),vertexTangents:!!ae.attributes.tangent&&(he||W),vertexNormals:!!ae.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!ae.attributes.uv&&(T||Fe),fog:!!te,useFog:p.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||ae.attributes.normal===void 0&&he===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:B,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:ae.attributes.position!==void 0,morphTargets:ae.morphAttributes.position!==void 0,morphNormals:ae.morphAttributes.normal!==void 0,morphColors:ae.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:J,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:oe.filter(Be=>Be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:T&&p.map.isVideoTexture===!0&&pt.getTransfer(p.map.colorSpace)===St,decodeVideoTextureEmissive:I&&p.emissiveMap.isVideoTexture===!0&&pt.getTransfer(p.emissiveMap.colorSpace)===St,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Yt,flipSided:p.side===Wt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:je&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&p.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ve.vertexUv1s=a.has(1),Ve.vertexUv2s=a.has(2),Ve.vertexUv3s=a.has(3),a.clear(),Ve}function A(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let L in p.defines)b.push(L),b.push(p.defines[L]);return p.isRawShaderMaterial===!1&&(x(b,p),m(b,p)),b.push(p.customProgramCacheKey),b.join()}function x(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function m(p,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function M(p){let b=h[p.type],L;if(b){let P=ei[b];L=Dh.clone(P.uniforms)}else L=p.uniforms;return L}function w(p,b){let L=u.get(b);return L!==void 0?++L.usedTimes:(L=new L1(i,b,p,r),l.push(L),u.set(b,L)),L}function g(p){if(--p.usedTimes===0){let b=l.indexOf(p);l[b]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}}function D(p){c.remove(p)}function R(){c.dispose()}return{getParameters:v,getProgramCacheKey:A,getUniforms:M,acquireProgram:w,releaseProgram:g,releaseShaderCache:D,programs:l,dispose:R}}function F1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function r(o,c,a){i.get(o)[c]=a}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function B1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function jh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ef(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function c(h,d,v,A,x,m){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:d,material:v,materialVariant:o(h),groupOrder:A,renderOrder:h.renderOrder,z:x,group:m},i[e]=M):(M.id=h.id,M.object=h,M.geometry=d,M.material=v,M.materialVariant=o(h),M.groupOrder=A,M.renderOrder=h.renderOrder,M.z=x,M.group=m),e++,M}function a(h,d,v,A,x,m,M){M.reversedDepth===!0&&(x=-x);let w=c(h,d,v,A,x,m);v.transmission>0?n.push(w):v.transparent===!0?r.push(w):t.push(w)}function l(h,d,v,A,x,m){let M=c(h,d,v,A,x,m);v.transmission>0?n.unshift(M):v.transparent===!0?r.unshift(M):t.unshift(M)}function u(h,d){t.length>1&&t.sort(h||B1),n.length>1&&n.sort(d||jh),r.length>1&&r.sort(d||jh)}function f(){for(let h=e,d=i.length;h<d;h++){let v=i[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:f,sort:u}}function O1(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new ef,i.set(n,[o])):r>=s.length?(o=new ef,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function z1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ne,color:new Xe};break;case"SpotLight":t={position:new ne,direction:new ne,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return i[e.id]=t,t}}}function G1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var k1=0;function V1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function H1(i){let e=new z1,t=G1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new ne,s=new at,o=new at;function c(l){let u=0,f=0,h=0,d=0,v=0,A=0,x=0,m=0,M=0,w=0,g=0,D=0,R=0,p=0,b=0,L=0;l.sort(V1);for(let X=0,oe=l.length;X<oe;X++){let te=l[X],ae=te.color,F=te.intensity,Y=te.distance,Z=null;if(te.shadow&&te.shadow.map&&(te.shadow.map.texture.format===Ui?Z=te.shadow.map.texture:Z=te.shadow.map.depthTexture||te.shadow.map.texture),te.isAmbientLight)u+=ae.r*F,f+=ae.g*F,h+=ae.b*F;else if(te.isSunLight){let U=e.get(te);if(U.color.copy(te.color).multiplyScalar(te.intensity),te.castShadow){let V=te.shadow,G=t.get(te);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[v]=G,n.sunShadowMap[v]=Z;let re=V.getViewportCount();for(let J=0;J<re;J++)n.sunShadowMatrix[A+J]=V.getMatrix(J),n.sunShadowCascade[A+J]=V._cascadeData[J];A+=re,v++}n.sun[d]=U,d++}else if(te.isDirectionalLight){let U=e.get(te);if(U.color.copy(te.color).multiplyScalar(te.intensity),te.castShadow){let V=te.shadow,G=t.get(te);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.directionalShadow[x]=G,n.directionalShadowMap[x]=Z,n.directionalShadowMatrix[x]=te.shadow.matrix,D++}n.directional[x]=U,x++}else if(te.isSpotLight){let U=e.get(te);U.position.setFromMatrixPosition(te.matrixWorld),U.color.copy(ae).multiplyScalar(F),U.distance=Y,U.coneCos=Math.cos(te.angle),U.penumbraCos=Math.cos(te.angle*(1-te.penumbra)),U.decay=te.decay,n.spot[M]=U;let V=te.shadow;if(te.map&&(n.spotLightMap[b]=te.map,b++,V.updateMatrices(te),te.castShadow&&L++),n.spotLightMatrix[M]=V.matrix,te.castShadow){let G=t.get(te);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.spotShadow[M]=G,n.spotShadowMap[M]=Z,p++}M++}else if(te.isRectAreaLight){let U=e.get(te);U.color.copy(ae).multiplyScalar(F),U.halfWidth.set(te.width*.5,0,0),U.halfHeight.set(0,te.height*.5,0),n.rectArea[w]=U,w++}else if(te.isPointLight){let U=e.get(te);if(U.color.copy(te.color).multiplyScalar(te.intensity),U.distance=te.distance,U.decay=te.decay,te.castShadow){let V=te.shadow,G=t.get(te);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,G.shadowCameraNear=V.camera.near,G.shadowCameraFar=V.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=te.shadow.matrix,R++}n.point[m]=U,m++}else if(te.isHemisphereLight){let U=e.get(te);U.skyColor.copy(te.color).multiplyScalar(F),U.groundColor.copy(te.groundColor).multiplyScalar(F),n.hemi[g]=U,g++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let P=n.hash;(P.sunLength!==d||P.directionalLength!==x||P.pointLength!==m||P.spotLength!==M||P.rectAreaLength!==w||P.hemiLength!==g||P.numSunShadows!==v||P.numDirectionalShadows!==D||P.numPointShadows!==R||P.numSpotShadows!==p||P.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=x,n.spot.length=M,n.rectArea.length=w,n.point.length=m,n.hemi.length=g,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,P.sunLength=d,P.directionalLength=x,P.pointLength=m,P.spotLength=M,P.rectAreaLength=w,P.hemiLength=g,P.numSunShadows=v,P.numDirectionalShadows=D,P.numPointShadows=R,P.numSpotShadows=p,P.numSpotMaps=b,n.version=k1++)}function a(l,u){let f=0,h=0,d=0,v=0,A=0,x=0,m=u.matrixWorldInverse;for(let M=0,w=l.length;M<w;M++){let g=l[M];if(g.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(g.matrixWorld),D.direction.transformDirection(m),f++}else if(g.isDirectionalLight){let D=n.directional[h];D.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(m),h++}else if(g.isSpotLight){let D=n.spot[v];D.position.setFromMatrixPosition(g.matrixWorld),D.position.applyMatrix4(m),D.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(m),v++}else if(g.isRectAreaLight){let D=n.rectArea[A];D.position.setFromMatrixPosition(g.matrixWorld),D.position.applyMatrix4(m),o.identity(),s.copy(g.matrixWorld),s.premultiply(m),o.extractRotation(s),D.halfWidth.set(g.width*.5,0,0),D.halfHeight.set(0,g.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),A++}else if(g.isPointLight){let D=n.point[d];D.position.setFromMatrixPosition(g.matrixWorld),D.position.applyMatrix4(m),d++}else if(g.isHemisphereLight){let D=n.hemi[x];D.direction.setFromMatrixPosition(g.matrixWorld),D.direction.transformDirection(m),x++}}}return{setup:c,setupView:a,state:n}}function tf(i){let e=new H1(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function c(f){n.push(f)}function a(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:c}}function W1(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),c;return o===void 0?(c=new tf(i),e.set(r,[c])):s>=o.length?(c=new tf(i),o.push(c)):c=o[s],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var q1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X1=`uniform sampler2D shadow_pass;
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
}`,Y1=[new ne(1,0,0),new ne(-1,0,0),new ne(0,1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1)],Z1=[new ne(0,-1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1),new ne(0,-1,0),new ne(0,-1,0)],nf=new at,Ws=new ne,Il=new ne;function J1(i,e,t){let n=new Ri,r=new Pe,s=new Pe,o=new At,c=new jo,a=new ea,l={},u=t.maxTextureSize,f={[Di]:Wt,[Wt]:Di,[Yt]:Yt},h=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:q1,fragmentShader:X1}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let v=new ct;v.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Ye(v,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ki;let m=this.type;this.render=function(R,p,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||R.length===0)return;this.type===Yu&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ki);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),oe=i.state;oe.setBlending(pi),oe.buffers.depth.getReversed()===!0?oe.buffers.color.setClear(0,0,0,0):oe.buffers.color.setClear(1,1,1,1),oe.buffers.depth.setTest(!0),oe.setScissorTest(!1);let te=m!==this.type;te&&p.traverse(function(ae){ae.material&&(Array.isArray(ae.material)?ae.material.forEach(F=>F.needsUpdate=!0):ae.material.needsUpdate=!0)});for(let ae=0,F=R.length;ae<F;ae++){let Y=R[ae],Z=Y.shadow;if(Z===void 0){it("WebGLShadowMap:",Y,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let U=Z.getFrameExtents();r.multiply(U),s.copy(Z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/U.x),r.x=s.x*U.x,Z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/U.y),r.y=s.y*U.y,Z.mapSize.y=s.y));let V=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=V,Z.map===null||te===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Br){if(Y.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new dn(r.x,r.y,{format:Ui,type:bn,minFilter:Gt,magFilter:Gt,generateMipmaps:!1}),Z.map.texture.name=Y.name+".shadowMap",Z.map.depthTexture=new fi(r.x,r.y,pn),Z.map.depthTexture.name=Y.name+".shadowMapDepth",Z.map.depthTexture.format=Zn,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ot,Z.map.depthTexture.magFilter=Ot}else Y.isPointLight?(Z.map=new Xs(r.x),Z.map.depthTexture=new vs(r.x,Hn)):(Z.map=new dn(r.x,r.y),Z.map.depthTexture=new fi(r.x,r.y,Hn)),Z.map.depthTexture.name=Y.name+".shadowMap",Z.map.depthTexture.format=Zn,this.type===Ki?(Z.map.depthTexture.compareFunction=V?yl:_l,Z.map.depthTexture.minFilter=Gt,Z.map.depthTexture.magFilter=Gt):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ot,Z.map.depthTexture.magFilter=Ot);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==r.x||Z.map.height!==r.y)&&Z.map.setSize(r.x,r.y);let G=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();Y.isPointLight!==!0&&Z.updateMatrices(Y,b);let re=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:b.layers;for(let J=0;J<G;J++){let se=Z.getCamera(J);if(Y.isPointLight){let z=Z.camera,O=Z.matrix,ue=Y.distance||z.far;ue!==z.far&&(z.far=ue,z.updateProjectionMatrix()),Ws.setFromMatrixPosition(Y.matrixWorld),z.position.copy(Ws),Il.copy(z.position),Il.add(Y1[J]),z.up.copy(Z1[J]),z.lookAt(Il),z.updateMatrixWorld(),O.makeTranslation(-Ws.x,-Ws.y,-Ws.z),nf.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(nf,z.coordinateSystem,z.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,J),i.clear();else{J===0&&(i.setRenderTarget(Z.map),i.clear());let z=Z.getViewport(J);o.set(s.x*z.x,s.y*z.y,s.x*z.z,s.y*z.w),oe.viewport(o)}n=Z.getFrustum(J),g(p,b,se,Y,re,this.type)}Z.isPointLightShadow!==!0&&this.type===Br&&M(Z,b),Z.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(L,P,X)};function M(R,p){let b=e.update(A);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null?R.mapPass=new dn(r.x,r.y,{format:Ui,type:bn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),h.uniforms.shadow_pass.value=R.map.depthTexture,h.uniforms.resolution.value.set(R.map.width,R.map.height),h.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(p,null,b,h,A,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(p,null,b,d,A,null)}function w(R,p,b,L){let P=null,X=b.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(X!==void 0)P=X;else if(P=b.isPointLight===!0?a:c,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let oe=P.uuid,te=p.uuid,ae=l[oe];ae===void 0&&(ae={},l[oe]=ae);let F=ae[te];F===void 0&&(F=P.clone(),ae[te]=F,p.addEventListener("dispose",D)),P=F}if(P.visible=p.visible,P.wireframe=p.wireframe,L===Br?P.side=p.shadowSide!==null?p.shadowSide:p.side:P.side=p.shadowSide!==null?p.shadowSide:f[p.side],P.alphaMap=p.alphaMap,P.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,P.map=p.map,P.clipShadows=p.clipShadows,P.clippingPlanes=p.clippingPlanes,P.clipIntersection=p.clipIntersection,P.displacementMap=p.displacementMap,P.displacementScale=p.displacementScale,P.displacementBias=p.displacementBias,P.wireframeLinewidth=p.wireframeLinewidth,P.linewidth=p.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let oe=i.properties.get(P);oe.light=b}return P}function g(R,p,b,L,P,X){if(R.visible===!1)return;if(R.layers.test(P)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&X===Br)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,R.matrixWorld);let ae=e.update(R),F=R.material;if(Array.isArray(F)){let Y=ae.groups;for(let Z=0,U=Y.length;Z<U;Z++){let V=Y[Z],G=F[V.materialIndex];if(G&&G.visible){let re=w(R,G,L,X);R.onBeforeShadow(i,R,p,b,ae,re,V),i.renderBufferDirect(b,null,ae,re,R,V),R.onAfterShadow(i,R,p,b,ae,re,V)}}}else if(F.visible){let Y=w(R,F,L,X);R.onBeforeShadow(i,R,p,b,ae,Y,null),i.renderBufferDirect(b,null,ae,Y,R,null),R.onAfterShadow(i,R,p,b,ae,Y,null)}}let te=R.children;for(let ae=0,F=te.length;ae<F;ae++)g(te[ae],p,b,L,P,X)}function D(R){R.target.removeEventListener("dispose",D);for(let b in l){let L=l[b],P=R.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function K1(i,e){function t(){let ie=!1,Te=new At,Ie=null,Fe=new At(0,0,0,0);return{setMask:function(Oe){Ie!==Oe&&!ie&&(i.colorMask(Oe,Oe,Oe,Oe),Ie=Oe)},setLocked:function(Oe){ie=Oe},setClear:function(Oe,He,je,Le,ot){ot===!0&&(Oe*=Le,He*=Le,je*=Le),Te.set(Oe,He,je,Le),Fe.equals(Te)===!1&&(i.clearColor(Oe,He,je,Le),Fe.copy(Te))},reset:function(){ie=!1,Ie=null,Fe.set(-1,0,0,0)}}}function n(){let ie=!1,Te=!1,Ie=null,Fe=null,Oe=null;return{setReversed:function(He){if(Te!==He){let je=e.get("EXT_clip_control");He?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),Te=He;let Le=Oe;Oe=null,this.setClear(Le)}},getReversed:function(){return Te},setTest:function(He){He?B(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(He){Ie!==He&&!ie&&(i.depthMask(He),Ie=He)},setFunc:function(He){if(Te&&(He=Eh[He]),Fe!==He){switch(He){case Do:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case Fo:i.depthFunc(i.EQUAL);break;case Bo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=He}},setLocked:function(He){ie=He},setClear:function(He){Oe!==He&&(Oe=He,Te&&(He=1-He),i.clearDepth(He))},reset:function(){ie=!1,Ie=null,Fe=null,Oe=null,Te=!1}}}function r(){let ie=!1,Te=null,Ie=null,Fe=null,Oe=null,He=null,je=null,Le=null,ot=null;return{setTest:function(Ve){ie||(Ve?B(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(Ve){Te!==Ve&&!ie&&(i.stencilMask(Ve),Te=Ve)},setFunc:function(Ve,Be,tt){(Ie!==Ve||Fe!==Be||Oe!==tt)&&(i.stencilFunc(Ve,Be,tt),Ie=Ve,Fe=Be,Oe=tt)},setOp:function(Ve,Be,tt){(He!==Ve||je!==Be||Le!==tt)&&(i.stencilOp(Ve,Be,tt),He=Ve,je=Be,Le=tt)},setLocked:function(Ve){ie=Ve},setClear:function(Ve){ot!==Ve&&(i.clearStencil(Ve),ot=Ve)},reset:function(){ie=!1,Te=null,Ie=null,Fe=null,Oe=null,He=null,je=null,Le=null,ot=null}}}let s=new t,o=new n,c=new r,a={},l=new WeakMap,u={},f={},h={},d=new WeakMap,v=[],A=null,x=!1,m=null,M=null,w=null,g=null,D=null,R=null,p=null,b=new Xe(0,0,0),L=0,P=!1,X=null,oe=null,te=null,ae=null,F=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,U=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(V)[1]),Z=U>=1):V.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Z=U>=2);let G=null,re={},J=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),z=new At().fromArray(J),O=new At().fromArray(se);function ue(ie,Te,Ie,Fe){let Oe=new Uint8Array(4),He=i.createTexture();i.bindTexture(ie,He),i.texParameteri(ie,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ie,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<Ie;je++)ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,Oe):i.texImage2D(Te+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Oe);return He}let xe={};xe[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),c.setClear(0),B(i.DEPTH_TEST),o.setFunc(br),he(!1),_(el),B(i.CULL_FACE),H(pi);function B(ie){u[ie]!==!0&&(i.enable(ie),u[ie]=!0)}function ee(ie){u[ie]!==!1&&(i.disable(ie),u[ie]=!1)}function ce(ie,Te){return ie===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Te&&h[i.READ_FRAMEBUFFER]===Te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Te),h[i.DRAW_FRAMEBUFFER]=Te,h[i.READ_FRAMEBUFFER]=Te,!0):h[ie]===Te?!1:(i.bindFramebuffer(ie,Te),h[ie]=Te,!0)}function T(ie){return ie===i.FRAMEBUFFER&&(ie=i.DRAW_FRAMEBUFFER),h[ie]||null}function $(ie,Te){let Ie=v,Fe=!1;if(ie){Ie=d.get(Te),Ie===void 0&&(Ie=[],d.set(Te,Ie));let Oe=ie.textures;if(Ie.length!==Oe.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let He=0,je=Oe.length;He<je;He++)Ie[He]=i.COLOR_ATTACHMENT0+He;Ie.length=Oe.length,Fe=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(Ie)}function le(ie){return A!==ie?(i.useProgram(ie),A=ie,!0):!1}let q={[Qi]:i.FUNC_ADD,[Ju]:i.FUNC_SUBTRACT,[Ku]:i.FUNC_REVERSE_SUBTRACT};q[$u]=i.MIN,q[Qu]=i.MAX;let Q={[ju]:i.ZERO,[eh]:i.ONE,[th]:i.SRC_COLOR,[il]:i.SRC_ALPHA,[ah]:i.SRC_ALPHA_SATURATE,[sh]:i.DST_COLOR,[ih]:i.DST_ALPHA,[nh]:i.ONE_MINUS_SRC_COLOR,[rl]:i.ONE_MINUS_SRC_ALPHA,[oh]:i.ONE_MINUS_DST_COLOR,[rh]:i.ONE_MINUS_DST_ALPHA,[ch]:i.CONSTANT_COLOR,[lh]:i.ONE_MINUS_CONSTANT_COLOR,[uh]:i.CONSTANT_ALPHA,[hh]:i.ONE_MINUS_CONSTANT_ALPHA};function H(ie,Te,Ie,Fe,Oe,He,je,Le,ot,Ve){if(ie===pi){x===!0&&(ee(i.BLEND),x=!1);return}if(x===!1&&(B(i.BLEND),x=!0),ie!==Zu){if(ie!==m||Ve!==P){if((M!==Qi||D!==Qi)&&(i.blendEquation(i.FUNC_ADD),M=Qi,D=Qi),Ve)switch(ie){case Or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $i:i.blendFunc(i.ONE,i.ONE);break;case tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",ie);break}else switch(ie){case Or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tl:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nl:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",ie);break}w=null,g=null,R=null,p=null,b.set(0,0,0),L=0,m=ie,P=Ve}return}Oe=Oe||Te,He=He||Ie,je=je||Fe,(Te!==M||Oe!==D)&&(i.blendEquationSeparate(q[Te],q[Oe]),M=Te,D=Oe),(Ie!==w||Fe!==g||He!==R||je!==p)&&(i.blendFuncSeparate(Q[Ie],Q[Fe],Q[He],Q[je]),w=Ie,g=Fe,R=He,p=je),(Le.equals(b)===!1||ot!==L)&&(i.blendColor(Le.r,Le.g,Le.b,ot),b.copy(Le),L=ot),m=ie,P=!1}function j(ie,Te){ie.side===Yt?ee(i.CULL_FACE):B(i.CULL_FACE);let Ie=ie.side===Wt;Te&&(Ie=!Ie),he(Ie),ie.blending===Or&&ie.transparent===!1?H(pi):H(ie.blending,ie.blendEquation,ie.blendSrc,ie.blendDst,ie.blendEquationAlpha,ie.blendSrcAlpha,ie.blendDstAlpha,ie.blendColor,ie.blendAlpha,ie.premultipliedAlpha),o.setFunc(ie.depthFunc),o.setTest(ie.depthTest),o.setMask(ie.depthWrite),s.setMask(ie.colorWrite);let Fe=ie.stencilWrite;c.setTest(Fe),Fe&&(c.setMask(ie.stencilWriteMask),c.setFunc(ie.stencilFunc,ie.stencilRef,ie.stencilFuncMask),c.setOp(ie.stencilFail,ie.stencilZFail,ie.stencilZPass)),C(ie.polygonOffset,ie.polygonOffsetFactor,ie.polygonOffsetUnits),ie.alphaToCoverage===!0?B(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(ie){X!==ie&&(ie?i.frontFace(i.CW):i.frontFace(i.CCW),X=ie)}function _(ie){ie!==qu?(B(i.CULL_FACE),ie!==oe&&(ie===el?i.cullFace(i.BACK):ie===Xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),oe=ie}function I(ie){ie!==te&&(Z&&i.lineWidth(ie),te=ie)}function C(ie,Te,Ie){ie?(B(i.POLYGON_OFFSET_FILL),(ae!==Te||F!==Ie)&&(ae=Te,F=Ie,o.getReversed()&&(Te=-Te,Ie=-Ie),i.polygonOffset(Te,Ie))):ee(i.POLYGON_OFFSET_FILL)}function k(ie){ie?B(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function W(ie){ie===void 0&&(ie=i.TEXTURE0+Y-1),G!==ie&&(i.activeTexture(ie),G=ie)}function E(ie,Te,Ie){Ie===void 0&&(G===null?Ie=i.TEXTURE0+Y-1:Ie=G);let Fe=re[Ie];Fe===void 0&&(Fe={type:void 0,texture:void 0},re[Ie]=Fe),(Fe.type!==ie||Fe.texture!==Te)&&(G!==Ie&&(i.activeTexture(Ie),G=Ie),i.bindTexture(ie,Te||xe[ie]),Fe.type=ie,Fe.texture=Te)}function ve(){let ie=re[G];ie!==void 0&&ie.type!==void 0&&(i.bindTexture(ie.type,null),ie.type=void 0,ie.texture=void 0)}function Ce(){try{i.compressedTexImage2D(...arguments)}catch(ie){nt("WebGLState:",ie)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(ie){nt("WebGLState:",ie)}}function ge(){try{i.texSubImage2D(...arguments)}catch(ie){nt("WebGLState:",ie)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(ie){nt("WebGLState:",ie)}}function Ee(){try{i.compressedTexSubImage2D(...arguments)}catch(ie){nt("WebGLState:",ie)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(ie){nt("WebGLState:",ie)}}function S(){try{i.texStorage2D(...arguments)}catch(ie){nt("WebGLState:",ie)}}function y(){try{i.texStorage3D(...arguments)}catch(ie){nt("WebGLState:",ie)}}function K(){try{i.texImage2D(...arguments)}catch(ie){nt("WebGLState:",ie)}}function pe(){try{i.texImage3D(...arguments)}catch(ie){nt("WebGLState:",ie)}}function de(ie){return f[ie]!==void 0?f[ie]:i.getParameter(ie)}function Me(ie,Te){f[ie]!==Te&&(i.pixelStorei(ie,Te),f[ie]=Te)}function be(ie){z.equals(ie)===!1&&(i.scissor(ie.x,ie.y,ie.z,ie.w),z.copy(ie))}function me(ie){O.equals(ie)===!1&&(i.viewport(ie.x,ie.y,ie.z,ie.w),O.copy(ie))}function Se(ie,Te){let Ie=l.get(Te);Ie===void 0&&(Ie=new WeakMap,l.set(Te,Ie));let Fe=Ie.get(ie);Fe===void 0&&(Fe=i.getUniformBlockIndex(Te,ie.name),i.uniformBlockBinding(Te,Fe,Fe),Ie.set(ie,Fe))}function Ne(ie,Te,Ie){let Oe=l.get(Te).get(ie);a[Oe]!==Ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,Oe,Ie),a[Oe]=Ie)}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},G=null,re={},h={},a={},d=new WeakMap,v=[],A=null,x=!1,m=null,M=null,w=null,g=null,D=null,R=null,p=null,b=new Xe(0,0,0),L=0,P=!1,X=null,oe=null,te=null,ae=null,F=null,z.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),c.reset()}return{buffers:{color:s,depth:o,stencil:c},enable:B,disable:ee,bindFramebuffer:ce,getBoundFramebuffer:T,drawBuffers:$,useProgram:le,setBlending:H,setMaterial:j,setFlipSided:he,setCullFace:_,setLineWidth:I,setPolygonOffset:C,setScissorTest:k,activeTexture:W,bindTexture:E,unbindTexture:ve,compressedTexImage2D:Ce,compressedTexImage3D:_e,texImage2D:K,texImage3D:pe,pixelStorei:Me,getParameter:de,updateUBOMapping:Se,uniformBlockBinding:Ne,texStorage2D:S,texStorage3D:y,texSubImage2D:ge,texSubImage3D:Ae,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:be,viewport:me,reset:ze}}function $1(i,e,t,n,r,s,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,u=new WeakMap,f=new Set,h,d=new WeakMap,v=new Set,A=new FinalizationRegistry(S=>v.delete(S)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,y){return x?new OffscreenCanvas(S,y):Ar("canvas")}function M(S,y,K){let pe=1,de=De(S);if((de.width>K||de.height>K)&&(pe=K/Math.max(de.width,de.height)),pe<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let Me=Math.floor(pe*de.width),be=Math.floor(pe*de.height);h===void 0&&(h=m(Me,be));let me=y?m(Me,be):h;return me.width=Me,me.height=be,me.getContext("2d").drawImage(S,0,0,Me,be),it("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Me+"x"+be+")."),me}else return"data"in S&&it("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),S;return S}function w(S){return S.type===pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function g(S){i.generateMipmap(S)}function D(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(S,y,K,pe,de,Me=!1){if(S!==null){if(i[S]!==void 0)return i[S];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let be;pe&&(be=e.get("EXT_texture_norm16"),be||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=y;if(y===i.RED&&(K===i.FLOAT&&(me=i.R32F),K===i.HALF_FLOAT&&(me=i.R16F),K===i.UNSIGNED_BYTE&&(me=i.R8),K===i.UNSIGNED_SHORT&&be&&(me=be.R16_EXT),K===i.SHORT&&be&&(me=be.R16_SNORM_EXT)),y===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(me=i.R8UI),K===i.UNSIGNED_SHORT&&(me=i.R16UI),K===i.UNSIGNED_INT&&(me=i.R32UI),K===i.BYTE&&(me=i.R8I),K===i.SHORT&&(me=i.R16I),K===i.INT&&(me=i.R32I)),y===i.RG&&(K===i.FLOAT&&(me=i.RG32F),K===i.HALF_FLOAT&&(me=i.RG16F),K===i.UNSIGNED_BYTE&&(me=i.RG8),K===i.UNSIGNED_SHORT&&be&&(me=be.RG16_EXT),K===i.SHORT&&be&&(me=be.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(me=i.RG8UI),K===i.UNSIGNED_SHORT&&(me=i.RG16UI),K===i.UNSIGNED_INT&&(me=i.RG32UI),K===i.BYTE&&(me=i.RG8I),K===i.SHORT&&(me=i.RG16I),K===i.INT&&(me=i.RG32I)),y===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(me=i.RGB8UI),K===i.UNSIGNED_SHORT&&(me=i.RGB16UI),K===i.UNSIGNED_INT&&(me=i.RGB32UI),K===i.BYTE&&(me=i.RGB8I),K===i.SHORT&&(me=i.RGB16I),K===i.INT&&(me=i.RGB32I)),y===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),K===i.UNSIGNED_INT&&(me=i.RGBA32UI),K===i.BYTE&&(me=i.RGBA8I),K===i.SHORT&&(me=i.RGBA16I),K===i.INT&&(me=i.RGBA32I)),y===i.RGB&&(K===i.UNSIGNED_SHORT&&be&&(me=be.RGB16_EXT),K===i.SHORT&&be&&(me=be.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(me=i.R11F_G11F_B10F)),y===i.RGBA){let Se=Me?fs:pt.getTransfer(de);K===i.FLOAT&&(me=i.RGBA32F),K===i.HALF_FLOAT&&(me=i.RGBA16F),K===i.UNSIGNED_BYTE&&(me=Se===St?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&be&&(me=be.RGBA16_EXT),K===i.SHORT&&be&&(me=be.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function p(S,y){let K;return S?y===null||y===Hn||y===ji?K=i.DEPTH24_STENCIL8:y===pn?K=i.DEPTH32F_STENCIL8:y===zr&&(K=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Hn||y===ji?K=i.DEPTH_COMPONENT24:y===pn?K=i.DEPTH_COMPONENT32F:y===zr&&(K=i.DEPTH_COMPONENT16),K}function b(S,y){return w(S)===!0||S.isFramebufferTexture&&S.minFilter!==Ot&&S.minFilter!==Gt?Math.log2(Math.max(y.width,y.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?y.mipmaps.length:1}function L(S){let y=new WeakRef(S);n.get(S).__ref=y,v.add(y),A.register(S,y,y)}function P(S){let y=n.get(S).__ref;y!==void 0&&(v.delete(y),A.unregister(y))}function X(S){te(S.target)}function oe(S){ae(S.target)}function te(S){S.removeEventListener("dispose",X),P(S),Y(S),S.isVideoTexture&&u.delete(S),S.isHTMLTexture&&f.delete(S)}function ae(S){S.removeEventListener("dispose",oe),P(S),U(S)}function F(){for(let S of v){let y=S.deref();y!==void 0&&(y.isRenderTarget===!0?ae(y):te(y))}v.clear(),f.clear()}function Y(S){let y=n.get(S);if(y.__webglInit===void 0)return;let K=S.source,pe=d.get(K);if(pe){let de=pe[y.__cacheKey];de.usedTimes--,de.usedTimes===0&&Z(S),Object.keys(pe).length===0&&d.delete(K)}n.remove(S)}function Z(S){let y=n.get(S);i.deleteTexture(y.__webglTexture);let K=S.source,pe=d.get(K);delete pe[y.__cacheKey],o.memory.textures--}function U(S){let y=n.get(S);y.__depthDisposeCallback&&y.__depthDisposeCallback();let K=S.depthTexture;if(K&&K.renderTarget===S&&te(K),S.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(y.__webglFramebuffer[de]))for(let Me=0;Me<y.__webglFramebuffer[de].length;Me++)i.deleteFramebuffer(y.__webglFramebuffer[de][Me]);else i.deleteFramebuffer(y.__webglFramebuffer[de]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[de])}else{if(Array.isArray(y.__webglFramebuffer))for(let de=0;de<y.__webglFramebuffer.length;de++)i.deleteFramebuffer(y.__webglFramebuffer[de]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let de=0;de<y.__webglColorRenderbuffer.length;de++)y.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[de]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let pe=S.textures;for(let de=0,Me=pe.length;de<Me;de++){let be=n.get(pe[de]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove(pe[de])}n.remove(S)}let V=0;function G(){V=0}function re(){return V}function J(S){V=S}function se(){let S=V;return S>=r.maxTextures&&it("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,S}function z(S){let y=[];return y.push(S.wrapS),y.push(S.wrapT),y.push(S.wrapR||0),y.push(S.magFilter),y.push(S.minFilter),y.push(S.anisotropy),y.push(S.internalFormat),y.push(S.format),y.push(S.type),y.push(S.generateMipmaps),y.push(S.mipmapsAutoUpdate),y.push(S.premultiplyAlpha),y.push(S.flipY),y.push(S.unpackAlignment),y.push(S.colorSpace),y.join()}function O(S,y){let K=n.get(S);if(S.isVideoTexture&&Ae(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&K.__version!==S.version){let pe=S.image;if(pe===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{H(K,S,y);return}}else S.isExternalTexture&&(K.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+y)}function ue(S,y){let K=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&K.__version!==S.version){H(K,S,y);return}else S.isExternalTexture&&(K.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+y)}function xe(S,y){let K=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&K.__version!==S.version){H(K,S,y);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+y)}function B(S,y){let K=n.get(S);if(S.version>0&&K.__version!==S.version){j(K,S,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+y)}let ee={[Qt]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[Ht]:i.MIRRORED_REPEAT},ce={[Ot]:i.NEAREST,[ma]:i.NEAREST_MIPMAP_NEAREST,[fl]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[ph]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},T={[vh]:i.NEVER,[Ml]:i.ALWAYS,[_h]:i.LESS,[_l]:i.LEQUAL,[yh]:i.EQUAL,[yl]:i.GEQUAL,[Mh]:i.GREATER,[Sh]:i.NOTEQUAL};function $(S,y){let K=y.magFilter,pe=y.minFilter;if(y.type===pn&&y.format!==Zn&&y.format!==Qn&&e.has("OES_texture_float_linear")===!1&&((K!==Ot||pe!==Ot&&pe!==ma)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Ot,pe=pe!==Ot&&pe!==Gt&&y.mipmaps.length>0?ma:Ot),i.texParameteri(S,i.TEXTURE_WRAP_S,ee[y.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,ee[y.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,ee[y.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ce[K]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ce[pe]),y.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,T[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ot||y.minFilter!==fl&&y.minFilter!==gi||y.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function le(S,y){let K=!1;S.__webglInit===void 0&&(S.__webglInit=!0,y.addEventListener("dispose",X),L(y));let pe=y.source,de=d.get(pe);de===void 0&&(de={},d.set(pe,de));let Me=z(y);if(Me!==S.__cacheKey){de[Me]===void 0&&(de[Me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),de[Me].usedTimes++;let be=de[S.__cacheKey];be!==void 0&&(de[S.__cacheKey].usedTimes--,be.usedTimes===0&&Z(y)),S.__cacheKey=Me,S.__webglTexture=de[Me].texture}return K}function q(S,y,K){return Math.floor(Math.floor(S/K)/y)}function Q(S,y,K,pe){let Me=S.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,K,pe,y.data);else{Me.sort((ze,ie)=>ze.start-ie.start);let be=0;for(let ze=1;ze<Me.length;ze++){let ie=Me[be],Te=Me[ze],Ie=ie.start+ie.count,Fe=q(Te.start,y.width,4),Oe=q(ie.start,y.width,4);Te.start<=Ie+1&&Fe===Oe&&q(Te.start+Te.count-1,y.width,4)===Fe?ie.count=Math.max(ie.count,Te.start+Te.count-ie.start):(++be,Me[be]=Te)}Me.length=be+1;let me=t.getParameter(i.UNPACK_ROW_LENGTH),Se=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ze=0,ie=Me.length;ze<ie;ze++){let Te=Me[ze],Ie=Math.floor(Te.start/4),Fe=Math.ceil(Te.count/4),Oe=Ie%y.width,He=Math.floor(Ie/y.width),je=Fe,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,Oe,He,je,Le,K,pe,y.data)}S.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,me),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function H(S,y,K){let pe=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(pe=i.TEXTURE_3D);let de=le(S,y),Me=y.source;t.bindTexture(pe,S.__webglTexture,i.TEXTURE0+K);let be=n.get(Me);if(Me.version!==be.__version||de===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let Le=pt.getPrimaries(pt.workingColorSpace),ot=y.colorSpace===Nt?null:pt.getPrimaries(y.colorSpace),Ve=y.colorSpace===Nt||Le===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let Se=M(y.image,!1,r.maxTextureSize);Se=Ee(y,Se);let Ne=s.convert(y.format,y.colorSpace),ze=s.convert(y.type),ie=R(y.internalFormat,Ne,ze,y.normalized,y.colorSpace,y.isVideoTexture);$(pe,y);let Te,Ie=y.mipmaps,Fe=y.isVideoTexture!==!0,Oe=be.__version===void 0||de===!0,He=Me.dataReady,je=b(y,Se);if(y.isDepthTexture)ie=p(y.format===Qn,y.type),Oe&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,ie,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,ie,Se.width,Se.height,0,Ne,ze,null));else if(y.isDataTexture)if(Ie.length>0){Fe&&Oe&&t.texStorage2D(i.TEXTURE_2D,je,ie,Ie[0].width,Ie[0].height);for(let Le=0,ot=Ie.length;Le<ot;Le++)Te=Ie[Le],Fe?He&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,ze,Te.data):t.texImage2D(i.TEXTURE_2D,Le,ie,Te.width,Te.height,0,Ne,ze,Te.data);y.generateMipmaps=!1}else Fe?(Oe&&t.texStorage2D(i.TEXTURE_2D,je,ie,Se.width,Se.height),He&&Q(y,Se,Ne,ze)):t.texImage2D(i.TEXTURE_2D,0,ie,Se.width,Se.height,0,Ne,ze,Se.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Fe&&Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,ie,Ie[0].width,Ie[0].height,Se.depth);for(let Le=0,ot=Ie.length;Le<ot;Le++)if(Te=Ie[Le],y.format!==wn)if(Ne!==null)if(Fe){if(He)if(y.layerUpdates.size>0){let Ve=Cl(Te.width,Te.height,y.format,y.type);for(let Be of y.layerUpdates){let tt=Te.data.subarray(Be*Ve/Te.data.BYTES_PER_ELEMENT,(Be+1)*Ve/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,Be,Te.width,Te.height,1,Ne,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Te.width,Te.height,Se.depth,Ne,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,ie,Te.width,Te.height,Se.depth,0,Te.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Te.width,Te.height,Se.depth,Ne,ze,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,ie,Te.width,Te.height,Se.depth,0,Ne,ze,Te.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Fe&&Oe&&t.texStorage2D(i.TEXTURE_2D,je,ie,Ie[0].width,Ie[0].height);for(let Le=0,ot=Ie.length;Le<ot;Le++)Te=Ie[Le],y.format!==wn?Ne!==null?Fe?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,ie,Te.width,Te.height,0,Te.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?He&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,ze,Te.data):t.texImage2D(i.TEXTURE_2D,Le,ie,Te.width,Te.height,0,Ne,ze,Te.data)}else if(y.isDataArrayTexture)if(Fe){if(Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,ie,Se.width,Se.height,Se.depth),He)if(y.layerUpdates.size>0){let Le=Cl(Se.width,Se.height,y.format,y.type);for(let ot of y.layerUpdates){let Ve=Se.data.subarray(ot*Le/Se.data.BYTES_PER_ELEMENT,(ot+1)*Le/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,Se.width,Se.height,1,Ne,ze,Ve)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ne,ze,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,Se.width,Se.height,Se.depth,0,Ne,ze,Se.data);else if(y.isData3DTexture)Fe?(Oe&&t.texStorage3D(i.TEXTURE_3D,je,ie,Se.width,Se.height,Se.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ne,ze,Se.data)):t.texImage3D(i.TEXTURE_3D,0,ie,Se.width,Se.height,Se.depth,0,Ne,ze,Se.data);else if(y.isFramebufferTexture){if(Oe)if(Fe)t.texStorage2D(i.TEXTURE_2D,je,ie,Se.width,Se.height);else{let Le=Se.width,ot=Se.height;for(let Ve=0;Ve<je;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,ie,Le,ot,0,Ne,ze,null),Le>>=1,ot>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Le=i.canvas;if(Le.getAttribute("content")!=="drawable"&&Le.setAttribute("content","drawable"),Se.hasAttribute("drawable")||Se.setAttribute("drawable",""),Se.parentNode!==Le){Le.appendChild(Se),f.add(y),Le.onpaint=tt=>{let It=tt.changedElements;for(let qt of f)It.includes(qt.image)&&(qt.needsUpdate=!0)},Le.requestPaint();return}let ot;try{ot=Le.getElementImageDefaultSize(Se)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;Le.requestPaint();return}let Ve=Math.ceil(ot.width),Be=Math.ceil(ot.height);if(Ve===0||Be===0)return;(Oe||S.__width!==Ve||S.__height!==Be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ve,Be,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=Ve,S.__height=Be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Se,{width:Ve,height:Be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(Fe&&Oe){let Le=De(Ie[0]);t.texStorage2D(i.TEXTURE_2D,je,ie,Le.width,Le.height)}for(let Le=0,ot=Ie.length;Le<ot;Le++)Te=Ie[Le],Fe?He&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Ne,ze,Te):t.texImage2D(i.TEXTURE_2D,Le,ie,Ne,ze,Te);y.generateMipmaps=!1}else if(Fe){if(Oe){let Le=De(Se);t.texStorage2D(i.TEXTURE_2D,je,ie,Le.width,Le.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,ze,Se)}else t.texImage2D(i.TEXTURE_2D,0,ie,Ne,ze,Se);w(y)&&y.mipmapsAutoUpdate===!0&&g(pe),be.__version=Me.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function j(S,y,K){if(y.image.length!==6)return;let pe=le(S,y),de=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+K);let Me=n.get(de);if(de.version!==Me.__version||pe===!0){t.activeTexture(i.TEXTURE0+K);let be=pt.getPrimaries(pt.workingColorSpace),me=y.colorSpace===Nt?null:pt.getPrimaries(y.colorSpace),Se=y.colorSpace===Nt||be===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ne=y.isCompressedTexture||y.image[0].isCompressedTexture,ze=y.image[0]&&y.image[0].isDataTexture,ie=[];for(let Be=0;Be<6;Be++)!Ne&&!ze?ie[Be]=M(y.image[Be],!0,r.maxCubemapSize):ie[Be]=ze?y.image[Be].image:y.image[Be],ie[Be]=Ee(y,ie[Be]);let Te=ie[0],Ie=s.convert(y.format,y.colorSpace),Fe=s.convert(y.type),Oe=R(y.internalFormat,Ie,Fe,y.normalized,y.colorSpace),He=y.isVideoTexture!==!0,je=Me.__version===void 0||pe===!0,Le=de.dataReady,ot=b(y,Te);$(i.TEXTURE_CUBE_MAP,y);let Ve;if(y.isDepthTexture){if(Oe=p(y.format===Qn,y.type),je)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Oe,Te.width,Te.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Oe,Te.width,Te.height,0,Ie,Fe,null)}else if(Ne){He&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Oe,Te.width,Te.height);for(let Be=0;Be<6;Be++){Ve=ie[Be].mipmaps;for(let tt=0;tt<Ve.length;tt++){let It=Ve[tt];y.format!==wn?Ie!==null?He?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt,0,0,It.width,It.height,Ie,It.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt,Oe,It.width,It.height,0,It.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt,0,0,It.width,It.height,Ie,Fe,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt,Oe,It.width,It.height,0,Ie,Fe,It.data)}}}else{if(Ve=y.mipmaps,He&&je){Ve.length>0&&ot++;let Be=De(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Oe,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(ze){He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ie[Be].width,ie[Be].height,Ie,Fe,ie[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Oe,ie[Be].width,ie[Be].height,0,Ie,Fe,ie[Be].data);for(let tt=0;tt<Ve.length;tt++){let qt=Ve[tt].image[Be].image;He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt+1,0,0,qt.width,qt.height,Ie,Fe,qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt+1,Oe,qt.width,qt.height,0,Ie,Fe,qt.data)}}else{He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ie,Fe,ie[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Oe,Ie,Fe,ie[Be]);for(let tt=0;tt<Ve.length;tt++){let It=Ve[tt];He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt+1,0,0,Ie,Fe,It.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt+1,Oe,Ie,Fe,It.image[Be])}}}w(y)&&y.mipmapsAutoUpdate===!0&&g(i.TEXTURE_CUBE_MAP),Me.__version=de.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function he(S,y,K,pe,de,Me){let be=s.convert(K.format,K.colorSpace),me=s.convert(K.type),Se=R(K.internalFormat,be,me,K.normalized,K.colorSpace),Ne=n.get(y),ze=n.get(K);if(ze.__renderTarget=y,!Ne.__hasExternalTextures){let ie=Math.max(1,y.width>>Me),Te=Math.max(1,y.height>>Me);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,Me,Se,ie,Te,y.depth,0,be,me,null):t.texImage2D(de,Me,Se,ie,Te,0,be,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),ge(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,de,ze.__webglTexture,0,_e(y)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,de,ze.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _(S,y,K){if(i.bindRenderbuffer(i.RENDERBUFFER,S),y.depthBuffer){let pe=y.depthTexture,de=pe&&pe.isDepthTexture?pe.type:null,Me=p(y.stencilBuffer,de),be=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(y),Me,y.width,y.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(y),Me,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Me,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,S)}else{let pe=y.textures;for(let de=0;de<pe.length;de++){let Me=pe[de],be=s.convert(Me.format,Me.colorSpace),me=s.convert(Me.type),Se=R(Me.internalFormat,be,me,Me.normalized,Me.colorSpace);ge(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(y),Se,y.width,y.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(y),Se,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Se,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function I(S,y,K){let pe=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(y.depthTexture);de.__renderTarget=y;let Me=pe?y.depthTexture.image[0]:y.depthTexture.image;(!de.__webglTexture||Me.width!==y.width||Me.height!==y.height)&&(Me.width=y.width,Me.height=y.height,y.depthTexture.needsUpdate=!0),pe?B(y.depthTexture,0):O(y.depthTexture,0);let be=de.__webglTexture,me=_e(y),Se=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Ne=y.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Zn)ge(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,Se,be,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,Se,be,0);else if(y.depthTexture.format===Qn)ge(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,Se,be,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,Se,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function C(S){let y=n.get(S),K=S.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==S.depthTexture){let pe=S.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),pe){let de=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,pe.removeEventListener("dispose",de)};pe.addEventListener("dispose",de),y.__depthDisposeCallback=de}y.__boundDepthTexture=pe}if(S.depthTexture&&!y.__autoAllocateDepthBuffer)if(K)for(let pe=0;pe<6;pe++)I(y.__webglFramebuffer[pe],S,pe);else S.texture.mipmaps.length>0?I(y.__webglFramebuffer[0],S,0):I(y.__webglFramebuffer,S,0);else if(K){y.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[pe]),y.__webglDepthbuffer[pe]===void 0)y.__webglDepthbuffer[pe]=i.createRenderbuffer(),_(y.__webglDepthbuffer[pe],S,!1);else{let de=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=y.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Me)}}else if(S.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),_(y.__webglDepthbuffer,S,!1);else{let de=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function k(S,y,K){let pe=n.get(S);y!==void 0&&he(pe.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&C(S)}function W(S){let y=S.texture,K=n.get(S),pe=n.get(y);S.addEventListener("dispose",oe),L(S);let de=S.textures,Me=S.isWebGLCubeRenderTarget===!0,be=de.length>1;if(be||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=y.version,o.memory.textures++),Me){K.__webglFramebuffer=[];for(let me=0;me<6;me++)if(y.mipmaps.length>0){K.__webglFramebuffer[me]=[];for(let Se=0;Se<y.mipmaps.length;Se++)K.__webglFramebuffer[me][Se]=i.createFramebuffer()}else K.__webglFramebuffer[me]=i.createFramebuffer()}else{if(y.mipmaps.length>0){K.__webglFramebuffer=[];for(let me=0;me<y.mipmaps.length;me++)K.__webglFramebuffer[me]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(be)for(let me=0,Se=de.length;me<Se;me++){let Ne=n.get(de[me]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&ge(S)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let me=0;me<de.length;me++){let Se=de[me];K.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[me]);let Ne=s.convert(Se.format,Se.colorSpace),ze=s.convert(Se.type),ie=R(Se.internalFormat,Ne,ze,Se.normalized,Se.colorSpace,S.isXRRenderTarget===!0),Te=_e(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,ie,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,K.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),_(K.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),$(i.TEXTURE_CUBE_MAP,y);for(let me=0;me<6;me++)if(y.mipmaps.length>0)for(let Se=0;Se<y.mipmaps.length;Se++)he(K.__webglFramebuffer[me][Se],S,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Se);else he(K.__webglFramebuffer[me],S,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);w(y)?g(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(be){for(let me=0,Se=de.length;me<Se;me++){let Ne=de[me],ze=n.get(Ne),ie=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ie=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,ze.__webglTexture),$(ie,Ne),he(K.__webglFramebuffer,S,Ne,i.COLOR_ATTACHMENT0+me,ie,0),w(Ne)&&g(ie)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(me=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,pe.__webglTexture),$(me,y),y.mipmaps.length>0)for(let Se=0;Se<y.mipmaps.length;Se++)he(K.__webglFramebuffer[Se],S,y,i.COLOR_ATTACHMENT0,me,Se);else he(K.__webglFramebuffer,S,y,i.COLOR_ATTACHMENT0,me,0);w(y)?g(me):y.mipmaps.length>0&&i.texParameteri(me,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}S.depthBuffer&&C(S)}function E(S){let y=S.textures;for(let K=0,pe=y.length;K<pe;K++){let de=y[K];if(w(de)&&de.mipmapsAutoUpdate===!0){let Me=D(S),be=n.get(de).__webglTexture;t.bindTexture(Me,be),g(Me),t.unbindTexture()}}}let ve=[];function Ce(S){if(S.samples>0){if(ge(S)===!1){let y=S.textures,K=S.width,pe=S.height,de=i.COLOR_BUFFER_BIT,Me=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(S),me=y.length>1;if(me)for(let Ne=0;Ne<y.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ne=0;Ne<y.length;Ne++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Ne]);let ze=n.get(y[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,K,pe,0,0,K,pe,de,i.NEAREST),a===!0&&(ve.length=0,ve.push(i.COLOR_ATTACHMENT0+Ne),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&ve.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Ne=0;Ne<y.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,be.__webglColorRenderbuffer[Ne]);let ze=n.get(y[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&a){let y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function _e(S){return Math.min(r.maxSamples,S.samples)}function ge(S){let y=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ae(S){let y=o.render.frame;u.get(S)!==y&&(u.set(S,y),S.update())}function Ee(S,y){let K=S.colorSpace,pe=S.format,de=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||K!==hs&&K!==Nt&&(pt.getTransfer(K)===St?(pe!==wn||de!==nn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",K)),y}function De(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=se,this.resetTextureUnits=G,this.getTextureUnits=re,this.setTextureUnits=J,this.setTexture2D=O,this.setTexture2DArray=ue,this.setTexture3D=xe,this.setTextureCube=B,this.rebindTextures=k,this.setupRenderTarget=W,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=C,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ge,this.dispose=F}function Q1(i,e){function t(n,r=Nt){let s,o=pt.getTransfer(r);if(n===nn)return i.UNSIGNED_BYTE;if(n===xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ml)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dl)return i.BYTE;if(n===pl)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===ga)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===xl)return i.ALPHA;if(n===vl)return i.RGB;if(n===wn)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===Gr)return i.RED;if(n===_a)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===ya)return i.RG_INTEGER;if(n===Ma)return i.RGBA_INTEGER;if(n===Bs||n===Os||n===zs||n===Gs)if(o===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Bs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Os)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Bs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Os)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sa||n===ba||n===wa||n===Aa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Sa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Aa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ta||n===Ea||n===Ra||n===Ca||n===Pa||n===ks||n===Ia)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ta||n===Ea)return o===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ra)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ca)return s.COMPRESSED_R11_EAC;if(n===Pa)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ks)return s.COMPRESSED_RG11_EAC;if(n===Ia)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===La||n===Da||n===Na||n===Ua||n===Fa||n===Ba||n===Oa||n===za||n===Ga||n===ka||n===Va||n===Ha||n===Wa||n===qa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===La)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ua)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fa)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===za)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ga)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ka)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ha)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wa)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xa||n===Ya||n===Za)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Xa)return o===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ya)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Za)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ja||n===Ka||n===Vs||n===$a)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ja)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ka)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vs)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$a)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var j1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ex=`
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

}`,zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _s(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new en({vertexShader:j1,fragmentShader:ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gl=class extends Jn{constructor(e,t){super();let n=this,r=null,s=1,o=null,c="local-floor",a=1,l=null,u=null,f=null,h=null,d=null,v=null,A=typeof XRWebGLBinding<"u",x=new zl,m={},M=t.getContextAttributes(),w=null,g=null,D=[],R=[],p=new Pe,b=null,L=null,P=new fn;P.viewport=new At;let X=new fn;X.viewport=new At;let oe=[P,X],te=new da,ae=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let O=D[z];return O===void 0&&(O=new Cr,D[z]=O),O.getTargetRaySpace()},this.getControllerGrip=function(z){let O=D[z];return O===void 0&&(O=new Cr,D[z]=O),O.getGripSpace()},this.getHand=function(z){let O=D[z];return O===void 0&&(O=new Cr,D[z]=O),O.getHandSpace()};function Y(z){let O=R.indexOf(z.inputSource);if(O===-1)return;let ue=D[O];ue!==void 0&&(ue.update(z.inputSource,z.frame,l||o),ue.dispatchEvent({type:z.type,data:z.inputSource}))}function Z(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",U);for(let z=0;z<D.length;z++){let O=R[z];O!==null&&(R[z]=null,D[z].disconnect(O))}ae=null,F=null,x.reset();for(let z in m)delete m[z];if(e.setRenderTarget(w),d=null,h=null,f=null,r=null,g=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(p.width,p.height,!1),L!==null){let z=L.camera;z.fov=L.fov,z.zoom=L.zoom,z.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){c=z,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&A&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",U),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(p),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,xe=null,B=null;M.depth&&(B=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=M.stencil?Qn:Zn,xe=M.stencil?ji:Hn);let ee={colorFormat:t.RGBA8,depthFormat:B,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(ee),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),g=new dn(h.textureWidth,h.textureHeight,{format:wn,type:nn,depthTexture:new fi(h.textureWidth,h.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ue={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new dn(d.framebufferWidth,d.framebufferHeight,{format:wn,type:nn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await r.requestReferenceSpace(c),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(z){for(let O=0;O<z.removed.length;O++){let ue=z.removed[O],xe=R.indexOf(ue);xe>=0&&(R[xe]=null,D[xe].disconnect(ue))}for(let O=0;O<z.added.length;O++){let ue=z.added[O],xe=R.indexOf(ue);if(xe===-1){for(let ee=0;ee<D.length;ee++)if(ee>=R.length){R.push(ue),xe=ee;break}else if(R[ee]===null){R[ee]=ue,xe=ee;break}if(xe===-1)break}let B=D[xe];B&&B.connect(ue)}}function V(z,O){O===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(O.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let O=z.near,ue=z.far;x.texture!==null&&(x.depthNear>0&&(O=x.depthNear),x.depthFar>0&&(ue=x.depthFar)),te.near=X.near=P.near=O,te.far=X.far=P.far=ue,(ae!==te.near||F!==te.far)&&(r.updateRenderState({depthNear:te.near,depthFar:te.far}),ae=te.near,F=te.far),te.layers.mask=z.layers.mask|6,P.layers.mask=te.layers.mask&-5,X.layers.mask=te.layers.mask&-3;let xe=z.parent,B=te.cameras;V(te,xe);for(let ee=0;ee<B.length;ee++)V(B[ee],xe);te.projectionMatrix.copy(P.projectionMatrix),te.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&z.isPerspectiveCamera&&(L={camera:z,fov:z.fov,zoom:z.zoom}),G(z,te,xe)};function G(z,O,ue){ue===null?z.matrix.copy(O.matrixWorld):(z.matrix.copy(ue.matrixWorld),z.matrix.invert(),z.matrix.multiply(O.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(O.projectionMatrix),z.projectionMatrixInverse.copy(O.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=ko*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return te},this.getFoveation=function(){if(!(h===null&&d===null))return a},this.setFoveation=function(z){a=z,h!==null&&(h.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(te)},this.getCameraTexture=function(z){return m[z]};let re=null;function J(z,O){if(u=O.getViewerPose(l||o),v=O,u!==null){let ue=u.views;d!==null&&(e.setRenderTargetFramebuffer(g,d.framebuffer),e.setRenderTarget(g));let xe=!1;ue.length!==te.cameras.length&&(te.cameras.length=0,xe=!0);for(let T=0;T<ue.length;T++){let $=ue[T],le=null;if(d!==null)le=d.getViewport($);else{let Q=f.getViewSubImage(h,$);le=Q.viewport,T===0&&(e.setRenderTargetTextures(g,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(g))}let q=oe[T];q===void 0&&(q=new fn,q.layers.enable(T),q.viewport=new At,oe[T]=q),q.matrix.fromArray($.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray($.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(le.x,le.y,le.width,le.height),T===0&&(te.matrix.copy(q.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale)),xe===!0&&te.cameras.push(q)}let B=r.enabledFeatures;if(B&&B.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&A){f=n.getBinding();let T=f.getDepthInformation(ue[0]);T&&T.isValid&&T.texture&&x.init(T,r.renderState)}if(B&&B.includes("camera-access")&&A){e.state.unbindTexture(),f=n.getBinding();for(let T=0;T<ue.length;T++){let $=ue[T].camera;if($){let le=m[$];le||(le=new _s,m[$]=le);let q=f.getCameraImage($);le.sourceTexture=q}}}}for(let ue=0;ue<D.length;ue++){let xe=R[ue],B=D[ue];xe!==null&&B!==void 0&&B.update(xe,O,l||o)}re&&re(z,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),v=null}let se=new rf;se.setAnimationLoop(J),this.setAnimationLoop=function(z){re=z},this.dispose=function(){}}},tx=new at,pf=new st;pf.set(-1,0,0,0,1,0,0,0,1);function nx(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Tl(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function r(x,m,M,w,g){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(x,m):m.isMeshLambertMaterial?(s(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(x,m),f(x,m)):m.isMeshPhongMaterial?(s(x,m),u(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(x,m),h(x,m),m.isMeshPhysicalMaterial&&d(x,m,g)):m.isMeshMatcapMaterial?(s(x,m),v(x,m)):m.isMeshDepthMaterial?s(x,m):m.isMeshDistanceMaterial?(s(x,m),A(x,m)):m.isMeshNormalMaterial?s(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&c(x,m)):m.isPointsMaterial?a(x,m,M,w):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Wt&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Wt&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let M=e.get(m),w=M.envMap,g=M.envMapRotation;w&&(x.envMap.value=w,x.envMapRotation.value.setFromMatrix4(tx.makeRotationFromEuler(g)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(pf),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function c(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function a(x,m,M,w){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*M,x.scale.value=w*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function u(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function h(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,M){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wt&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,m){m.matcap&&(x.matcap.value=m.matcap)}function A(x,m){let M=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function ix(i,e,t,n){let r={},s={};function o(M,w){let g=w.program;n.uniformBlockBinding(M,g,r[M.id])}function c(M,w){let g=r[M.id];g===void 0&&(v(M),g=a(M),r[M.id]=g,M.addEventListener("dispose",x));let D=w.program;n.updateUBOMapping(M,D);let R=e.render.frame;s[M.id]!==R&&(l(M),s[M.id]=R)}function a(M){let w=i.createBuffer(),g=M.__size,D=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,g,D),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(M){let w=r[M.id],g=M.uniforms,D=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let R=0,p=g.length;R<p;R++){let b=g[R];if(Array.isArray(b))for(let L=0,P=b.length;L<P;L++)u(b[L],R,L,D);else u(b,R,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,w,g,D){if(h(M,w,g,D)===!0){let R=M.__offset,p=M.value;if(Array.isArray(p)){let b=0;for(let L=0;L<p.length;L++){let P=p[L],X=A(P,!0);f(P,M.__data,b),b+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,M.__data)}}function f(M,w,g){typeof M=="number"||typeof M=="boolean"?w[g]=M:M.isMatrix3?(w[g]=M.elements[0],w[g+1]=M.elements[1],w[g+2]=M.elements[2],w[g+3]=0,w[g+4]=M.elements[3],w[g+5]=M.elements[4],w[g+6]=M.elements[5],w[g+7]=0,w[g+8]=M.elements[6],w[g+9]=M.elements[7],w[g+10]=M.elements[8],w[g+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-g),g):M.toArray(w,g)}function h(M,w,g,D){let R=M.value,p=w+"_"+g;if(Array.isArray(R)){D[p]===void 0&&(D[p]=[]);let b=D[p],L=!1;for(let P=0;P<R.length;P++)d(R[P],b,P)===!0&&(L=!0);return L}return d(R,D,p)}function d(M,w,g){if(w[g]===void 0)return typeof M=="number"||typeof M=="boolean"?w[g]=M:ArrayBuffer.isView(M)?w[g]=M.slice():w[g]=M.clone(),!0;{let D=w[g];if(typeof M=="number"||typeof M=="boolean"){if(D!==M)return w[g]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(D.equals(M)===!1)return D.copy(M),!0}}return!1}function v(M){let w=M.uniforms,g=0,D=16;for(let p=0,b=w.length;p<b;p++){let L=Array.isArray(w[p])?w[p]:[w[p]];for(let P=0,X=L.length;P<X;P++){let oe=L[P],te=Array.isArray(oe.value)?oe.value:[oe.value],ae=Array.isArray(w[p])||Array.isArray(oe.value),F=g;for(let Z=0,U=te.length;Z<U;Z++){let V=te[Z],G=A(V,ae),re=g%D,J=re%G.boundary,se=re+J;g+=J,se!==0&&D-se<G.storage&&(g+=D-se),Z===0&&(F=g),g+=G.storage}let Y=oe.type==="int"?Int32Array:oe.type==="uint"?Uint32Array:Float32Array;oe.__data=new Y((g-F)/Float32Array.BYTES_PER_ELEMENT),oe.__offset=F}}let R=g%D;return R>0&&(g+=D-R),M.__size=g,M.__cache={},this}function A(M,w){let g={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(g.boundary=4,g.storage=4):M.isVector2?(g.boundary=8,g.storage=8):M.isVector3||M.isColor?(g.boundary=16,g.storage=12):M.isVector4?(g.boundary=16,g.storage=16):M.isMatrix3?(g.boundary=16,g.storage=48):M.isMatrix4?(g.boundary=16,g.storage=64):M.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(g.boundary=16,g.storage=M.byteLength):it("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function x(M){let w=M.target;w.removeEventListener("dispose",x),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function m(){for(let M in r)i.deleteBuffer(r[M]);r={},s={}}return{bind:o,update:c,dispose:m}}var rx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function sx(){return jn===null&&(jn=new gs(rx,16,16,Ui,bn),jn.name="DFG_LUT",jn.minFilter=Gt,jn.magFilter=Gt,jn.wrapS=Rn,jn.wrapT=Rn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var ic=class{constructor(e={}){let{canvas:t=wh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=nn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let A=d,x=new Set([Ma,ya,_a]),m=new Set([nn,Hn,zr,ji,xa,va]),M=new Uint32Array(4),w=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,R=null,p=[],b=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,X=!1,oe=null,te=null,ae=null,F=null;this._outputColorSpace=wt;let Y=0,Z=0,U=null,V=-1,G=null,re=new At,J=new At,se=null,z=new Xe(0),O=0,ue=t.width,xe=t.height,B=1,ee=null,ce=null,T=new At(0,0,ue,xe),$=new At(0,0,ue,xe),le=!1,q=new Ri,Q=new qo,H=!1,j=!1,he=new at,_=new ne,I=new At,C={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},k=!1;function W(){return U===null?B:1}let E=n;function ve(N,fe){return t.getContext(N,fe)}let Ce,_e,ge,Ae,Ee,De,S,y,K,pe,de,Me,be,me,Se,Ne,ze,ie,Te,Ie,Fe,Oe,He;try{let N={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Be,!1),E===null){let fe="webgl2";if(E=ve(fe,N),E===null)throw ve(fe)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(N){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),nt("WebGLRenderer: "+N.message),N}function je(){Ce=new gg(E),Ce.init(),Fe=new Q1(E,Ce),_e=new sg(E,Ce,e,Fe),ge=new K1(E,Ce),_e.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),te=E.createFramebuffer(),ae=E.createFramebuffer(),F=E.createFramebuffer(),Ae=new _g(E),Ee=new F1,De=new $1(E,Ce,ge,Ee,_e,Fe,Ae),S=new mg(P),y=new vp(E),Oe=new ig(E,y),K=new xg(E,y,Ae,Oe),pe=new Mg(E,K,y,Oe,Ae),ie=new yg(E,_e,De),Se=new og(Ee),de=new U1(P,S,Ce,_e,Oe,Se),Me=new nx(P,Ee),be=new O1,me=new W1(Ce),ze=new ng(P,S,ge,pe,v,a),Ne=new J1(P,pe,_e),He=new ix(E,Ae,_e,ge),Te=new rg(E,Ce,Ae),Ie=new vg(E,Ce,Ae),Ae.programs=de.programs,P.capabilities=_e,P.extensions=Ce,P.properties=Ee,P.renderLists=be,P.shadowMap=Ne,P.state=ge,P.info=Ae}A!==nn&&(L=new bg(A,t.width,t.height,c,r,s));let Le=new Gl(P,E);this.xr=Le,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let N=Ce.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Ce.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(N){N===void 0||N===B||(B=N,this.setSize(ue,xe,!1))},this.getSize=function(N){return N.set(ue,xe)},this.setSize=function(N,fe,Re=!0){if(Le.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=N,xe=fe,t.width=Math.floor(N*B),t.height=Math.floor(fe*B),Re===!0&&(t.style.width=N+"px",t.style.height=fe+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,N,fe)},this.getDrawingBufferSize=function(N){return N.set(ue*B,xe*B).floor()},this.setDrawingBufferSize=function(N,fe,Re){ue=N,xe=fe,B=Re,t.width=Math.floor(N*Re),t.height=Math.floor(fe*Re),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,N,fe)},this.setEffects=function(N){if(A===nn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let fe=0;fe<N.length;fe++)if(N[fe].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(re)},this.getViewport=function(N){return N.copy(T)},this.setViewport=function(N,fe,Re,ye){N.isVector4?T.set(N.x,N.y,N.z,N.w):T.set(N,fe,Re,ye),ge.viewport(re.copy(T).multiplyScalar(W()).round())},this.getScissor=function(N){return N.copy($)},this.setScissor=function(N,fe,Re,ye){N.isVector4?$.set(N.x,N.y,N.z,N.w):$.set(N,fe,Re,ye),ge.scissor(J.copy($).multiplyScalar(W()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(N){ge.setScissorTest(le=N)},this.setOpaqueSort=function(N){ee=N},this.setTransparentSort=function(N){ce=N},this.getClearColor=function(N){return N.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(N=!0,fe=!0,Re=!0){let ye=0;if(N){let we=!1;if(U!==null){let Ge=U.texture.format;we=x.has(Ge)}if(we){let Ge=U.texture.type,Ze=m.has(Ge),ke=ze.getClearColor(),qe=ze.getClearAlpha(),et=ke.r,rt=ke.g,dt=ke.b;Ze?(M[0]=et,M[1]=rt,M[2]=dt,M[3]=qe,E.clearBufferuiv(E.COLOR,0,M)):(w[0]=et,w[1]=rt,w[2]=dt,w[3]=qe,E.clearBufferiv(E.COLOR,0,w))}else ye|=E.COLOR_BUFFER_BIT}fe&&(ye|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Re&&(ye|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ye!==0&&E.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),oe=N},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),L!==null&&L.dispose(),ze.dispose(),be.dispose(),me.dispose(),De.dispose(),Ee.dispose(),S.dispose(),pe.dispose(),K.dispose(),Oe.dispose(),He.dispose(),de.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",eu),Le.removeEventListener("sessionend",tu),Oi.stop()};function ot(N){N.preventDefault(),bl("WebGLRenderer: Context Lost."),X=!0}function Ve(){bl("WebGLRenderer: Context Restored."),X=!1;let N=Ae.autoReset,fe=Ne.enabled,Re=Ne.autoUpdate,ye=Ne.needsUpdate,we=Ne.type;je(),Ae.autoReset=N,Ne.enabled=fe,Ne.autoUpdate=Re,Ne.needsUpdate=ye,Ne.type=we}function Be(N){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function tt(N){let fe=N.target;fe.removeEventListener("dispose",tt),It(fe)}function It(N){qt(N),Ee.remove(N)}function qt(N){let fe=Ee.get(N).programs;fe!==void 0&&(fe.forEach(function(Re){de.releaseProgram(Re)}),(N.isShaderMaterial||N.isNodeMaterial)&&de.releaseShaderCache(N))}this.renderBufferDirect=function(N,fe,Re,ye,we,Ge){fe===null&&(fe=C);let Ze=we.isMesh&&we.matrixWorld.determinantAffine()<0,ke=Yf(N,fe,Re,ye,we);ge.setMaterial(ye,Ze);let qe=Re.index,et=1;if(ye.wireframe===!0){if(qe=K.getWireframeAttribute(Re),qe===void 0)return;et=2}let rt=Re.drawRange,dt=Re.attributes.position,Ke=rt.start*et,ft=(rt.start+rt.count)*et;Ge!==null&&(Ke=Math.max(Ke,Ge.start*et),ft=Math.min(ft,(Ge.start+Ge.count)*et)),qe!==null?(Ke=Math.max(Ke,0),ft=Math.min(ft,qe.count)):dt!=null&&(Ke=Math.max(Ke,0),ft=Math.min(ft,dt.count));let zt=ft-Ke;if(zt<0||zt===1/0)return;Oe.setup(we,ye,ke,Re,qe);let Ct,Et=Te;if(qe!==null&&(Ct=y.get(qe),Et=Ie,Et.setIndex(Ct)),we.isMesh)ye.wireframe===!0?(ge.setLineWidth(ye.wireframeLinewidth*W()),Et.setMode(E.LINES)):Et.setMode(E.TRIANGLES);else if(we.isLine){let rn=ye.linewidth;rn===void 0&&(rn=1),ge.setLineWidth(rn*W()),we.isLineSegments?Et.setMode(E.LINES):we.isLineLoop?Et.setMode(E.LINE_LOOP):Et.setMode(E.LINE_STRIP)}else we.isPoints?Et.setMode(E.POINTS):we.isSprite&&Et.setMode(E.TRIANGLES);if(we.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))Et.renderMultiDraw(we._multiDrawStarts,we._multiDrawCounts,we._multiDrawCount);else{let rn=we._multiDrawStarts,Je=we._multiDrawCounts,hn=we._multiDrawCount,vt=qe?y.get(qe).bytesPerElement:1,zi=Ee.get(ye).currentProgram.getUniforms();for(let sn=0;sn<hn;sn++)zi.setValue(E,"_gl_DrawID",sn),Et.render(rn[sn]/vt,Je[sn])}else if(we.isInstancedMesh)Et.renderInstances(Ke,zt,we.count);else if(Re.isInstancedBufferGeometry){let rn=Re._maxInstanceCount!==void 0?Re._maxInstanceCount:1/0,Je=Math.min(Re.instanceCount,rn);Et.renderInstances(Ke,zt,Je)}else Et.render(Ke,zt)};function jl(N,fe,Re,ye){oe!==null&&N.isNodeMaterial&&oe.setObject(ye,N),H===!0&&Se.setState(N,Re,!1),N.transparent===!0&&N.side===Yt&&N.forceSinglePass===!1?(N.side=Wt,N.needsUpdate=!0,es(N,fe,ye),N.side=Di,N.needsUpdate=!0,es(N,fe,ye),N.side=Yt):es(N,fe,ye)}this.compile=function(N,fe,Re=null){Re===null&&(Re=N),oe!==null&&oe.renderStart(N,fe,Re),R=me.get(Re),R.init(fe),b.push(R),Re.traverseVisible(function(we){we.isLight&&we.layers.test(fe.layers)&&(R.pushLight(we),we.castShadow&&R.pushShadow(we))}),N!==Re&&N.traverseVisible(function(we){we.isLight&&we.layers.test(fe.layers)&&(R.pushLight(we),we.castShadow&&R.pushShadow(we))}),R.setupLights(),oe!==null&&oe.updateLights(R.state.lightsArray),j=this.localClippingEnabled,H=Se.init(this.clippingPlanes,j),H===!0&&Se.setGlobalState(this.clippingPlanes,fe),oe!==null&&Ne.render(R.state.shadowsArray,Re,fe);let ye=new Set;return N.traverse(function(we){if(!(we.isMesh||we.isPoints||we.isLine||we.isSprite))return;let Ge=we.material;if(Ge)if(Array.isArray(Ge))for(let Ze=0;Ze<Ge.length;Ze++){let ke=Ge[Ze];jl(ke,Re,fe,we),ye.add(ke)}else jl(Ge,Re,fe,we),ye.add(Ge)}),R=b.pop(),oe!==null&&oe.renderEnd(),ye},this.compileAsync=function(N,fe,Re=null){let ye=this.compile(N,fe,Re);return new Promise(we=>{function Ge(){if(ye.forEach(function(Ze){let qe=Ee.get(Ze).currentProgram;(qe===void 0||qe.isReady())&&ye.delete(Ze)}),ye.size===0){we(N);return}setTimeout(Ge,10)}Ce.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let mc=null;function qf(N){mc&&mc(N)}function eu(){Oi.stop()}function tu(){Oi.start()}let Oi=new rf;Oi.setAnimationLoop(qf),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(N){mc=N,Le.setAnimationLoop(N),N===null?Oi.stop():Oi.start()},Le.addEventListener("sessionstart",eu),Le.addEventListener("sessionend",tu),this.render=function(N,fe){if(fe!==void 0&&fe.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;oe!==null&&oe.renderStart(N,fe);let Re=Le.enabled===!0&&Le.isPresenting===!0,ye=L!==null&&(U===null||Re)&&L.begin(P,U);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),fe.parent===null&&fe.matrixWorldAutoUpdate===!0&&fe.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(fe),fe=Le.getCamera()),N.isScene===!0&&N.onBeforeRender(P,N,fe,U),R=me.get(N,b.length),R.init(fe),R.state.textureUnits=De.getTextureUnits(),b.push(R),he.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),fe.isArrayCamera?Q.setFromArrayCamera(fe):q.setFromProjectionMatrix(he,Cn,fe.reversedDepth),j=this.localClippingEnabled,H=Se.init(this.clippingPlanes,j),D=be.get(N,p.length),D.init(),p.push(D),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Ze=P.xr.getDepthSensingMesh();Ze!==null&&gc(Ze,fe,-1/0,P.sortObjects)}gc(N,fe,0,P.sortObjects),D.finish(),oe!==null&&oe.updateLights(R.state.lightsArray),P.sortObjects===!0&&D.sort(ee,ce),k=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,k&&ze.addToRenderList(D,N),this.info.autoReset===!0&&this.info.reset(),H===!0&&Se.beginShadows();let we=R.state.shadowsArray;if(Ne.render(we,N,fe),H===!0&&Se.endShadows(),(ye&&L.hasRenderPass())===!1){let Ze=D.opaque,ke=D.transmissive;if(R.setupLights(),fe.isArrayCamera){let qe=fe.cameras;if(ke.length>0)for(let et=0,rt=qe.length;et<rt;et++){let dt=qe[et];iu(Ze,ke,N,dt)}k&&ze.render(N);for(let et=0,rt=qe.length;et<rt;et++){let dt=qe[et];nu(D,N,dt,dt.viewport)}}else ke.length>0&&iu(Ze,ke,N,fe),k&&ze.render(N),nu(D,N,fe)}U!==null&&Z===0&&(De.updateMultisampleRenderTarget(U),De.updateRenderTargetMipmap(U)),ye&&L.end(P),N.isScene===!0&&N.onAfterRender(P,N,fe),Oe.resetDefaultState(),V=-1,G=null,b.pop(),b.length>0?(R=b[b.length-1],De.setTextureUnits(R.state.textureUnits),H===!0&&Se.setGlobalState(P.clippingPlanes,R.state.camera)):R=null,p.pop(),p.length>0?D=p[p.length-1]:D=null,oe!==null&&oe.renderEnd()};function gc(N,fe,Re,ye){if(N.visible===!1)return;if(N.layers.test(fe.layers)){if(N.isGroup)Re=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(fe);else if(N.isLight)R.pushLight(N),N.castShadow&&R.pushShadow(N);else if(N.isSprite){let Ze=fe.isArrayCamera?Q:q;if(!N.frustumCulled||N.intersectsFrustum(Ze)){ye&&I.setFromMatrixPosition(N.matrixWorld).applyMatrix4(he);let ke=pe.update(N),qe=N.material;qe.visible&&D.push(N,ke,qe,Re,I.z,null,fe)}}else if(N.isMesh||N.isLine||N.isPoints){let Ze=fe.isArrayCamera?Q:q;if(!N.frustumCulled||N.intersectsFrustum(Ze)){let ke=pe.update(N),qe=N.material;if(ye&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),I.copy(N.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),I.copy(ke.boundingSphere.center)),I.applyMatrix4(N.matrixWorld).applyMatrix4(he)),Array.isArray(qe)){let et=ke.groups;for(let rt=0,dt=et.length;rt<dt;rt++){let Ke=et[rt],ft=qe[Ke.materialIndex];ft&&ft.visible&&D.push(N,ke,ft,Re,I.z,Ke,fe)}}else qe.visible&&D.push(N,ke,qe,Re,I.z,null,fe)}}}let Ge=N.children;for(let Ze=0,ke=Ge.length;Ze<ke;Ze++)gc(Ge[Ze],fe,Re,ye)}function nu(N,fe,Re,ye){let{opaque:we,transmissive:Ge,transparent:Ze}=N;R.setupLightsView(Re),H===!0&&Se.setGlobalState(P.clippingPlanes,Re),ye&&ge.viewport(re.copy(ye)),we.length>0&&js(we,fe,Re),Ge.length>0&&js(Ge,fe,Re),Ze.length>0&&js(Ze,fe,Re),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function iu(N,fe,Re,ye){if((Re.isScene===!0?Re.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[ye.id]===void 0){let Ke=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[ye.id]=new dn(1,1,{generateMipmaps:!0,type:Ke?bn:nn,minFilter:gi,samples:Math.max(4,_e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Ge=R.state.transmissionRenderTarget[ye.id],Ze=ye.viewport||re;Ge.setSize(Ze.z*P.transmissionResolutionScale,Ze.w*P.transmissionResolutionScale);let ke=P.getRenderTarget(),qe=P.getActiveCubeFace(),et=P.getActiveMipmapLevel();P.setRenderTarget(Ge),P.getClearColor(z),O=P.getClearAlpha(),O<1&&P.setClearColor(16777215,.5),P.clear(),k&&ze.render(Re);let rt=P.toneMapping;P.toneMapping=$n;let dt=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),R.setupLightsView(ye),H===!0&&Se.setGlobalState(P.clippingPlanes,ye),js(N,Re,ye),De.updateMultisampleRenderTarget(Ge),De.updateRenderTargetMipmap(Ge),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let ft=0,zt=fe.length;ft<zt;ft++){let Ct=fe[ft],{object:Et,geometry:rn,material:Je,group:hn}=Ct;if(Je.side===Yt&&Et.layers.test(ye.layers)){let vt=Je.side;Je.side=Wt,Je.needsUpdate=!0,ru(Et,Re,ye,rn,Je,hn),Je.side=vt,Je.needsUpdate=!0,Ke=!0}}Ke===!0&&(De.updateMultisampleRenderTarget(Ge),De.updateRenderTargetMipmap(Ge))}P.setRenderTarget(ke,qe,et),P.setClearColor(z,O),dt!==void 0&&(ye.viewport=dt),P.toneMapping=rt}function js(N,fe,Re){let ye=fe.isScene===!0?fe.overrideMaterial:null;for(let we=0,Ge=N.length;we<Ge;we++){let Ze=N[we],{object:ke,geometry:qe,group:et}=Ze,rt=Ze.material;rt.allowOverride===!0&&ye!==null&&(rt=ye),ke.layers.test(Re.layers)&&ru(ke,fe,Re,qe,rt,et)}}function ru(N,fe,Re,ye,we,Ge){oe!==null&&we.isNodeMaterial&&oe.setObject(N,we),N.onBeforeRender(P,fe,Re,ye,we,Ge),N.modelViewMatrix.multiplyMatrices(Re.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),we.onBeforeRender(P,fe,Re,ye,N,Ge),we.transparent===!0&&we.side===Yt&&we.forceSinglePass===!1?(we.side=Wt,we.needsUpdate=!0,P.renderBufferDirect(Re,fe,ye,we,N,Ge),we.side=Di,we.needsUpdate=!0,P.renderBufferDirect(Re,fe,ye,we,N,Ge),we.side=Yt):P.renderBufferDirect(Re,fe,ye,we,N,Ge),N.onAfterRender(P,fe,Re,ye,we,Ge)}function su(N){let fe=0;for(let Re of N)Re.texture!==null&&fe++;return fe}function es(N,fe,Re){fe.isScene!==!0&&(fe=C);let ye=Ee.get(N),we=R.state.lights,Ge=R.state.shadowsArray,Ze=we.state.version,ke=de.getParameters(N,we.state,Ge,fe,Re,R.state.lightProbeGridArray),qe=de.getProgramCacheKey(ke),et=ye.programs;ye.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?fe.environment:null,ye.fog=fe.fog;let rt=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ye.envMap=S.get(N.envMap||ye.environment,rt),ye.envMapRotation=ye.environment!==null&&N.envMap===null?fe.environmentRotation:N.envMapRotation,et===void 0&&(N.addEventListener("dispose",tt),et=new Map,ye.programs=et,ye.programVariants=new Map);let dt=et.get(qe);if(dt!==void 0){if(ye.currentProgram===dt&&ye.lightsStateVersion===Ze)return au(N,ke),dt}else ke.uniforms=de.getUniforms(N),oe!==null&&N.isNodeMaterial&&oe.build(N,Re,ke),N.onBeforeCompile(ke,P),dt=de.acquireProgram(ke,qe),et.set(qe,dt),ye.uniforms=ke.uniforms;let Ke=ye.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ke.clippingPlanes=Se.uniform),au(N,ke),ye.needsLights=Jf(N),ye.lightsStateVersion=Ze,ye.needsLights&&(Ke.ambientLightColor.value=we.state.ambient,Ke.sunLights.value=we.state.sun,Ke.sunLightShadows.value=we.state.sunShadow,Ke.directionalLights.value=we.state.directional,Ke.directionalLightShadows.value=we.state.directionalShadow,Ke.spotLights.value=we.state.spot,Ke.spotLightShadows.value=we.state.spotShadow,Ke.rectAreaLights.value=we.state.rectArea,Ke.ltc_1.value=we.state.rectAreaLTC1,Ke.ltc_2.value=we.state.rectAreaLTC2,Ke.pointLights.value=we.state.point,Ke.pointLightShadows.value=we.state.pointShadow,Ke.hemisphereLights.value=we.state.hemi,Ke.sunShadowMatrix.value=we.state.sunShadowMatrix,Ke.sunShadowCascade.value=we.state.sunShadowCascade,Ke.directionalShadowMatrix.value=we.state.directionalShadowMatrix,Ke.spotLightMatrix.value=we.state.spotLightMatrix,Ke.spotLightMap.value=we.state.spotLightMap,Ke.pointShadowMatrix.value=we.state.pointShadowMatrix),ye.numLightProbeGrids=su(R.state.lightProbeGridArray),ye.currentProgram=dt,ye.uniformsList=null,dt}function Xf(N,fe,Re,ye,we){let Ge=Ee.get(N),Ze=Ge.currentProgram.id+","+ye+","+we,ke=Ge.programVariants.get(Ze);return ke===void 0?(ke=es(N,fe,Re),Ge.programVariants.set(Ze,ke)):(Ge.currentProgram=ke,Ge.uniformsList=null,Ge.outputColorSpace=ye,Ge.toneMapping=we),ke}function ou(N){if(N.uniformsList===null){let fe=N.currentProgram.getUniforms();N.uniformsList=Vr.seqWithValue(fe.seq,N.uniforms)}return N.uniformsList}function au(N,fe){let Re=Ee.get(N);Re.outputColorSpace=fe.outputColorSpace,Re.batching=fe.batching,Re.batchingColor=fe.batchingColor,Re.instancing=fe.instancing,Re.instancingColor=fe.instancingColor,Re.instancingMorph=fe.instancingMorph,Re.skinning=fe.skinning,Re.morphTargets=fe.morphTargets,Re.morphNormals=fe.morphNormals,Re.morphColors=fe.morphColors,Re.morphTargetsCount=fe.morphTargetsCount,Re.numClippingPlanes=fe.numClippingPlanes,Re.numIntersection=fe.numClipIntersection,Re.vertexAlphas=fe.vertexAlphas,Re.vertexTangents=fe.vertexTangents,Re.toneMapping=fe.toneMapping}function Yf(N,fe,Re,ye,we){fe.isScene!==!0&&(fe=C),De.resetTextureUnits();let Ge=fe.fog,Ze=ye.isMeshStandardMaterial||ye.isMeshLambertMaterial||ye.isMeshPhongMaterial?fe.environment:null,ke=U===null?P.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:pt.workingColorSpace,qe=ye.isMeshStandardMaterial||ye.isMeshLambertMaterial&&!ye.envMap||ye.isMeshPhongMaterial&&!ye.envMap,et=S.get(ye.envMap||Ze,qe),rt=ye.vertexColors===!0&&!!Re.attributes.color&&Re.attributes.color.itemSize===4,dt=!!Re.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),Ke=!!Re.morphAttributes.position,ft=!!Re.morphAttributes.normal,zt=!!Re.morphAttributes.color,Ct=$n;ye.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ct=P.toneMapping);let Et=Re.morphAttributes.position||Re.morphAttributes.normal||Re.morphAttributes.color,rn=Et!==void 0?Et.length:0,Je=Ee.get(ye),hn=R.state.lights;if(H===!0&&(j===!0||N!==G)){let Lt=N===G&&ye.id===V;Se.setState(ye,N,Lt)}let vt=!1,zi=!1;ye.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==hn.state.version||we.isBatchedMesh&&Je.batching===!1||!we.isBatchedMesh&&Je.batching===!0||we.isBatchedMesh&&Je.batchingColor===!0&&we._colorsTexture===null||we.isBatchedMesh&&Je.batchingColor===!1&&we._colorsTexture!==null||we.isInstancedMesh&&Je.instancing===!1||!we.isInstancedMesh&&Je.instancing===!0||we.isSkinnedMesh&&Je.skinning===!1||!we.isSkinnedMesh&&Je.skinning===!0||we.isInstancedMesh&&Je.instancingColor===!0&&we.instanceColor===null||we.isInstancedMesh&&Je.instancingColor===!1&&we.instanceColor!==null||we.isInstancedMesh&&Je.instancingMorph===!0&&we.morphTexture===null||we.isInstancedMesh&&Je.instancingMorph===!1&&we.morphTexture!==null||Je.envMap!==et||ye.fog===!0&&Je.fog!==Ge||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Se.numPlanes||Je.numIntersection!==Se.numIntersection)||Je.vertexAlphas!==rt||Je.vertexTangents!==dt||Je.morphTargets!==Ke||Je.morphNormals!==ft||Je.morphColors!==zt||Je.morphTargetsCount!==rn||Je.numLightProbeGrids!==su(R.state.lightProbeGridArray)?vt=!0:(Je.outputColorSpace!==ke||Je.toneMapping!==Ct)&&(zi=!0):(vt=!0,Je.__version=ye.version);let sn=Je.currentProgram;(vt===!0||zi===!0)&&(sn=zi===!0?Xf(ye,fe,we,ke,Ct):es(ye,fe,we),oe&&ye.isNodeMaterial&&oe.onUpdateProgram(ye,sn,Je));let eo=!1,Si=!1,Gi=!1,mt=sn.getUniforms(),$t=Je.uniforms;if(ge.useProgram(sn.program)&&(eo=!0,Si=!0,Gi=!0),ye.id!==V&&(V=ye.id,Si=!0),eo||G!==N){ge.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),mt.setValue(E,"projectionMatrix",N.projectionMatrix),mt.setValue(E,"viewMatrix",N.matrixWorldInverse);let Xt=mt.map.cameraPosition;Xt!==void 0&&Xt.setValue(E,_.setFromMatrixPosition(N.matrixWorld)),_e.logarithmicDepthBuffer&&mt.setValue(E,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&mt.setValue(E,"isOrthographic",N.isOrthographicCamera===!0),G!==N&&(G=N,Si=!0,Gi=!0)}if(Je.needsLights&&(hn.state.sunShadowMap.length>0&&mt.setValue(E,"sunShadowMap",hn.state.sunShadowMap,De),hn.state.directionalShadowMap.length>0&&mt.setValue(E,"directionalShadowMap",hn.state.directionalShadowMap,De),hn.state.spotShadowMap.length>0&&mt.setValue(E,"spotShadowMap",hn.state.spotShadowMap,De),hn.state.pointShadowMap.length>0&&mt.setValue(E,"pointShadowMap",hn.state.pointShadowMap,De)),we.isSkinnedMesh){mt.setOptional(E,we,"bindMatrix"),mt.setOptional(E,we,"bindMatrixInverse");let Lt=we.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),mt.setValue(E,"boneTexture",Lt.boneTexture,De))}we.isBatchedMesh&&(mt.setOptional(E,we,"batchingTexture"),mt.setValue(E,"batchingTexture",we._matricesTexture,De),mt.setOptional(E,we,"batchingIdTexture"),mt.setValue(E,"batchingIdTexture",we._indirectTexture,De),mt.setOptional(E,we,"batchingColorTexture"),we._colorsTexture!==null&&mt.setValue(E,"batchingColorTexture",we._colorsTexture,De));let Un=Re.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&ie.update(we,Re,sn),(Si||Je.receiveShadow!==we.receiveShadow)&&(Je.receiveShadow=we.receiveShadow,mt.setValue(E,"receiveShadow",we.receiveShadow)),(ye.isMeshStandardMaterial||ye.isMeshLambertMaterial||ye.isMeshPhongMaterial)&&ye.envMap===null&&fe.environment!==null&&($t.envMapIntensity.value=fe.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=sx()),Si){if(mt.setValue(E,"toneMappingExposure",P.toneMappingExposure),Je.needsLights&&Zf($t,Gi),Ge&&ye.fog===!0&&Me.refreshFogUniforms($t,Ge),Me.refreshMaterialUniforms($t,ye,B,xe,R.state.transmissionRenderTarget[N.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Lt=g,Xt=0;for(let Wn of R.state.lightProbeGridArray)Wn.texture!==null&&(Lt.textures[Xt]=Wn.texture,Lt.min[Xt]=Wn.boundingBox.min,Lt.max[Xt]=Wn.boundingBox.max,Lt.resolution[Xt]=Wn.resolution,Lt.intensity[Xt]=Wn.intensity,Xt++);for(let Wn in Lt)Lt[Wn].length=Xt;$t.probesSH.value=Lt.textures,$t.probesMin.value=Lt.min,$t.probesMax.value=Lt.max,$t.probesResolution.value=Lt.resolution,$t.probesIntensity.value=Lt.intensity}Vr.upload(E,ou(Je),$t,De)}if(ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(Vr.upload(E,ou(Je),$t,De),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&mt.setValue(E,"center",we.center),mt.setValue(E,"modelViewMatrix",we.modelViewMatrix),mt.setValue(E,"normalMatrix",we.normalMatrix),mt.setValue(E,"modelMatrix",we.matrixWorld),ye.uniformsGroups!==void 0){let Lt=ye.uniformsGroups;for(let Xt=0,Wn=Lt.length;Xt<Wn;Xt++){let lu=Lt[Xt];He.update(lu,sn),He.bind(lu,sn)}}return sn}function Zf(N,fe){N.ambientLightColor.needsUpdate=fe,N.sunLights.needsUpdate=fe,N.sunLightShadows.needsUpdate=fe,N.directionalLights.needsUpdate=fe,N.directionalLightShadows.needsUpdate=fe,N.pointLights.needsUpdate=fe,N.pointLightShadows.needsUpdate=fe,N.spotLights.needsUpdate=fe,N.spotLightShadows.needsUpdate=fe,N.rectAreaLights.needsUpdate=fe,N.hemisphereLights.needsUpdate=fe}function Jf(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(N,fe,Re){let ye=Ee.get(N);ye.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ye.__autoAllocateDepthBuffer===!1&&(ye.__useRenderToTexture=!1),Ee.get(N.texture).__webglTexture=fe,Ee.get(N.depthTexture).__webglTexture=ye.__autoAllocateDepthBuffer?void 0:Re,ye.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,fe){let Re=Ee.get(N);Re.__webglFramebuffer=fe,Re.__useDefaultFramebuffer=fe===void 0},this.setRenderTarget=function(N,fe=0,Re=0){U=N,Y=fe,Z=Re;let ye=null,we=!1,Ge=!1;if(N){let ke=Ee.get(N);if(ke.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(E.FRAMEBUFFER,ke.__webglFramebuffer),re.copy(N.viewport),J.copy(N.scissor),se=N.scissorTest,ge.viewport(re),ge.scissor(J),ge.setScissorTest(se),V=-1;return}else if(ke.__webglFramebuffer===void 0)De.setupRenderTarget(N);else if(ke.__hasExternalTextures)De.rebindTextures(N,Ee.get(N.texture).__webglTexture,Ee.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let rt=N.depthTexture;if(ke.__boundDepthTexture!==rt){if(rt!==null&&Ee.has(rt)&&(N.width!==rt.image.width||N.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(N)}}let qe=N.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ge=!0);let et=Ee.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(et[fe])?ye=et[fe][Re]:ye=et[fe],we=!0):N.samples>0&&De.useMultisampledRTT(N)===!1?ye=Ee.get(N).__webglMultisampledFramebuffer:Array.isArray(et)?ye=et[Re]:ye=et,re.copy(N.viewport),J.copy(N.scissor),se=N.scissorTest}else re.copy(T).multiplyScalar(B).round(),J.copy($).multiplyScalar(B).round(),se=le;if(Re!==0&&(ye=te),ge.bindFramebuffer(E.FRAMEBUFFER,ye)&&ge.drawBuffers(N,ye),ge.viewport(re),ge.scissor(J),ge.setScissorTest(se),we){let ke=Ee.get(N.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke.__webglTexture,Re)}else if(Ge){let ke=fe;for(let qe=0;qe<N.textures.length;qe++){let et=Ee.get(N.textures[qe]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+qe,et.__webglTexture,Re,ke)}}else if(N!==null&&Re!==0){let ke=Ee.get(N.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,ke.__webglTexture,Re)}V=-1};function cu(N){let fe=Ee.get(N);return(fe.__readFormat!==N.format||fe.__readType!==N.type)&&(fe.__readFormat=N.format,fe.__readType=N.type,fe.__formatReadable=_e.textureFormatReadable(N.format),fe.__typeReadable=_e.textureTypeReadable(N.type)),fe}this.readRenderTargetPixels=function(N,fe,Re,ye,we,Ge,Ze,ke=0){if(!(N&&N.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Ee.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ze!==void 0&&(qe=qe[Ze]),Array.isArray(qe)&&(qe=qe[0]),qe){let et=ge.getBoundFramebuffer(E.READ_FRAMEBUFFER);ge.bindFramebuffer(E.READ_FRAMEBUFFER,qe);try{let rt=N.textures[ke],dt=rt.format,Ke=rt.type;N.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+ke);let ft=cu(rt);if(ft.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}fe>=0&&fe<=N.width-ye&&Re>=0&&Re<=N.height-we&&E.readPixels(fe,Re,ye,we,Fe.convert(dt),Fe.convert(Ke),Ge)}finally{ge.bindFramebuffer(E.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(N,fe,Re,ye,we,Ge,Ze,ke=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Ee.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ze!==void 0&&(qe=qe[Ze]),Array.isArray(qe)&&(qe=qe[0]),qe)if(fe>=0&&fe<=N.width-ye&&Re>=0&&Re<=N.height-we){let et=ge.getBoundFramebuffer(E.READ_FRAMEBUFFER);ge.bindFramebuffer(E.READ_FRAMEBUFFER,qe);let rt=N.textures[ke],dt=rt.format,Ke=rt.type;N.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+ke);let ft=cu(rt);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,zt),E.bufferData(E.PIXEL_PACK_BUFFER,Ge.byteLength,E.STREAM_READ),E.readPixels(fe,Re,ye,we,Fe.convert(dt),Fe.convert(Ke),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(E.READ_FRAMEBUFFER,et);let Ct=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Th(E,Ct,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,zt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Ge),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(zt),E.deleteSync(Ct),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,fe=null,Re=0){let ye=Math.pow(2,-Re),we=Math.floor(N.image.width*ye),Ge=Math.floor(N.image.height*ye),Ze=fe!==null?fe.x:0,ke=fe!==null?fe.y:0;De.setTexture2D(N,0),ge.activeTexture(E.TEXTURE0),E.copyTexSubImage2D(E.TEXTURE_2D,Re,0,0,Ze,ke,we,Ge),ge.unbindTexture()},this.copyTextureToTexture=function(N,fe,Re=null,ye=null,we=0,Ge=0){let Ze,ke,qe,et,rt,dt,Ke,ft,zt,Ct=N.isCompressedTexture?N.mipmaps[Ge]:N.image;if(Re!==null)Ze=Re.max.x-Re.min.x,ke=Re.max.y-Re.min.y,qe=Re.isBox3?Re.max.z-Re.min.z:1,et=Re.min.x,rt=Re.min.y,dt=Re.isBox3?Re.min.z:0;else{let mt=Math.pow(2,-we);Ze=Math.floor(N.width*mt),ke=Math.floor(N.height*mt),N.isDataArrayTexture?qe=Ct.depth:N.isData3DTexture?qe=Math.floor(Ct.depth*mt):qe=1,et=0,rt=0,dt=0}ye!==null?(Ke=ye.x,ft=ye.y,zt=ye.z):(Ke=0,ft=0,zt=0);let Et=Fe.convert(fe.format),rn=Fe.convert(fe.type),Je;fe.isData3DTexture?(De.setTexture3D(fe,0),Je=E.TEXTURE_3D):fe.isDataArrayTexture||fe.isCompressedArrayTexture?(De.setTexture2DArray(fe,0),Je=E.TEXTURE_2D_ARRAY):(De.setTexture2D(fe,0),Je=E.TEXTURE_2D),ge.activeTexture(E.TEXTURE0),ge.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,fe.flipY),ge.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,fe.premultiplyAlpha),ge.pixelStorei(E.UNPACK_ALIGNMENT,fe.unpackAlignment);let hn=ge.getParameter(E.UNPACK_ROW_LENGTH),vt=ge.getParameter(E.UNPACK_IMAGE_HEIGHT),zi=ge.getParameter(E.UNPACK_SKIP_PIXELS),sn=ge.getParameter(E.UNPACK_SKIP_ROWS),eo=ge.getParameter(E.UNPACK_SKIP_IMAGES);ge.pixelStorei(E.UNPACK_ROW_LENGTH,Ct.width),ge.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ct.height),ge.pixelStorei(E.UNPACK_SKIP_PIXELS,et),ge.pixelStorei(E.UNPACK_SKIP_ROWS,rt),ge.pixelStorei(E.UNPACK_SKIP_IMAGES,dt);let Si=N.isDataArrayTexture||N.isData3DTexture,Gi=fe.isDataArrayTexture||fe.isData3DTexture;if(N.isDepthTexture){let mt=Ee.get(N),$t=Ee.get(fe),Un=Ee.get(mt.__renderTarget),Lt=Ee.get($t.__renderTarget);ge.bindFramebuffer(E.READ_FRAMEBUFFER,Un.__webglFramebuffer),ge.bindFramebuffer(E.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Xt=0;Xt<qe;Xt++)Si&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ee.get(N).__webglTexture,we,dt+Xt),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ee.get(fe).__webglTexture,Ge,zt+Xt)),E.blitFramebuffer(et,rt,et+Ze,rt+ke,Ke,ft,Ke+Ze,ft+ke,E.DEPTH_BUFFER_BIT,E.NEAREST);ge.bindFramebuffer(E.READ_FRAMEBUFFER,null),ge.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(we!==0||N.isRenderTargetTexture||Ee.has(N)){let mt=Ee.get(N),$t=Ee.get(fe);ge.bindFramebuffer(E.READ_FRAMEBUFFER,ae),ge.bindFramebuffer(E.DRAW_FRAMEBUFFER,F);for(let Un=0;Un<qe;Un++)Si?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,mt.__webglTexture,we,dt+Un):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,mt.__webglTexture,we),Gi?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,$t.__webglTexture,Ge,zt+Un):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,$t.__webglTexture,Ge),we!==0?E.blitFramebuffer(et,rt,et+Ze,rt+ke,Ke,ft,Ke+Ze,ft+ke,E.COLOR_BUFFER_BIT,E.NEAREST):Gi?E.copyTexSubImage3D(Je,Ge,Ke,ft,zt+Un,et,rt,Ze,ke):E.copyTexSubImage2D(Je,Ge,Ke,ft,et,rt,Ze,ke);ge.bindFramebuffer(E.READ_FRAMEBUFFER,null),ge.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Gi?N.isDataTexture||N.isData3DTexture?E.texSubImage3D(Je,Ge,Ke,ft,zt,Ze,ke,qe,Et,rn,Ct.data):fe.isCompressedArrayTexture?E.compressedTexSubImage3D(Je,Ge,Ke,ft,zt,Ct.width,Ct.height,qe,Et,Ct.data):E.texSubImage3D(Je,Ge,Ke,ft,zt,Ze,ke,qe,Et,rn,Ct):N.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Ge,Ke,ft,Ze,ke,Et,rn,Ct.data):N.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Ge,Ke,ft,Ct.width,Ct.height,Et,Ct.data):E.texSubImage2D(E.TEXTURE_2D,Ge,Ke,ft,Ze,ke,Et,rn,Ct);ge.pixelStorei(E.UNPACK_ROW_LENGTH,hn),ge.pixelStorei(E.UNPACK_IMAGE_HEIGHT,vt),ge.pixelStorei(E.UNPACK_SKIP_PIXELS,zi),ge.pixelStorei(E.UNPACK_SKIP_ROWS,sn),ge.pixelStorei(E.UNPACK_SKIP_IMAGES,eo),Ge===0&&fe.generateMipmaps===!0&&fe.mipmapsAutoUpdate===!0&&E.generateMipmap(Je),ge.unbindTexture()},this.initRenderTarget=function(N){Ee.get(N).__webglFramebuffer===void 0&&De.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?De.setTextureCube(N,0):N.isData3DTexture?De.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?De.setTexture2DArray(N,0):De.setTexture2D(N,0),ge.unbindTexture()},this.resetState=function(){Y=0,Z=0,U=null,ge.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var kl=2560,Vl=896,qr=32,oc=8,ox=`const float RT=6371.,RA=6471.;const vec3 BR=vec3(5.8e-3,13.6e-3,33.1e-3);const float BM=5.5e-3;
vec2 sph(vec3 o,vec3 d,float r){float b=dot(o,d),c=dot(o,o)-r*r,h=b*b-c;if(h<0.)return vec2(1e9,-1e9);h=sqrt(h);return vec2(-b-h,-b+h);}
// epaisseur d'air traversee vers une direction (formule de Chapman approchee)
vec2 ep(vec3 p,vec3 d){float h=length(p)-RT,c=dot(normalize(p),d);vec2 K=vec2(8.,1.2);vec2 x=vec2(RT+h)/K;vec2 q=sqrt(1.5708*x);vec2 k=q/((q-1.)*max(c,0.)+1.);if(c<0.)k=q*(1.+ -c*6.);return K*exp(-max(h,0.)/K)*k;}
vec3 tr(vec2 o){return exp(-(BR*o.x*1.+vec3(.00065,.00188,.00008)*o.x*.9+BM*1.11*o.y*uBr));}
vec3 air(vec3 d,vec3 s,float mx,out vec3 T){vec3 p=vec3(0.,RT+.03,0.);float t=min(sph(p,d,RA).y,mx),c=dot(d,s);vec3 R=vec3(0.),M=vec3(0.);vec2 o=vec2(0.);float a=0.;const int N=18;
for(int i=0;i<N;i++){float b=t*pow(float(i+1)/float(N),2.),dt=b-a;vec3 x=p+d*(a+b)*.5;a=b;float h=length(x)-RT;vec2 e=exp(-max(h,0.)/vec2(8.,1.2))*dt;vec3 w=tr(o+e*.5+ep(x,s));R+=w*e.x;M+=w*e.y;o+=e;}T=tr(o);
float pr=.0597*(1.+c*c),g=.76,pm=.1194*((1.-g*g)*(1.+c*c))/((2.+g*g)*pow(1.+g*g-2.*g*c,1.5));vec3 ms=(R*BR*.055+M*BM*.05)*vec3(1.,1.,1.1);return 20.*(R*BR*pr+M*BM*pm*uBr+ms);}`,ax=`precision highp float;precision highp sampler3D;varying vec2 v;uniform sampler3D N;uniform sampler2D av;uniform vec3 s;uniform float t,gr,mel,uBr,couv;uniform vec2 dec;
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
 vec3 fi=(ciel*tv+C)*.40;fi=max(mix(vec3(dot(fi,vec3(.25,.6,.15))),fi,1.10),0.);vec4 r=vec4(fi,tv*(1.-ci*.8));vec4 b=texture2D(av,v);gl_FragColor=mix(b,r,mel);}`;async function mf(i,e,t){let n=await new Promise((P,X)=>{let oe=new Image;oe.onload=()=>P(oe),oe.onerror=X,oe.src=t}),r=96,s=document.createElement("canvas");s.width=n.width,s.height=n.height;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0);let c=o.getImageData(0,0,s.width,s.height).data,a=new Uint8Array(r*r*r);for(let P=0;P<r;P++){let X=P%12*r,oe=(P/12|0)*r;for(let te=0;te<r;te++)for(let ae=0;ae<r;ae++)a[P*r*r+te*r+ae]=c[((oe+te)*s.width+X+ae)*4]}let l=new Rr(a,r,r,r);l.format=Gr,l.type=nn,l.minFilter=l.magFilter=Gt,l.wrapS=l.wrapT=l.wrapR=Qt,l.unpackAlignment=1,l.needsUpdate=!0;let u=()=>{let P=new dn(kl,Vl,{type:bn,minFilter:Gt,magFilter:Gt,depthBuffer:!1,generateMipmaps:!1});return P.texture.wrapS=Qt,P.texture.wrapT=Rn,P},f=u(),h=u(),d=u(),v=0,A=0,x=0,m=0,M=new en({depthTest:!1,depthWrite:!1,blending:pi,uniforms:{N:{value:l},av:{value:h.texture},s:{value:e},t:{value:0},gr:{value:0},mel:{value:1},uBr:{value:1.5},couv:{value:.385},dec:{value:{x:3.1,y:7.4}}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:ax}),w=new li,g=new Ji(-1,1,1,-1,0,1),D=new Ye(new xt(2,2),M);D.frustumCulled=!1,w.add(D);let R=new en({side:Wt,depthWrite:!1,uniforms:{a:{value:h.texture},b:{value:d.texture},f:{value:1},s:{value:e},bas:{value:null}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform sampler2D a,b;uniform vec3 s;uniform float f;float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 v=normalize(d);float e=asin(clamp(v.y,0.,1.));vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,sqrt(e/1.5707963));u.y=max(u.y,.006);vec4 c=mix(texture2D(a,u),texture2D(b,u),f);vec3 k=c.rgb;float m=dot(v,s),an=acos(clamp(m,-1.,1.));
 #ifndef SANS_SOLEIL
 k+=c.a*c.a*vec3(1.,.58,.27)*(60.*smoothstep(.0062,.0050,an)+1.1*exp(-an*26.)+.22*exp(-an*7.));
 #endif
 gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),p=new Ye(new Ft(500,64,32),R);p.frustumCulled=!1,p.renderOrder=10;function b(){let P=v%qr,X=v/qr|0,oe=kl/qr,te=Vl/oc,ae=i.getRenderTarget(),F=i.autoClear;if(i.autoClear=!1,d.scissorTest=!0,d.scissor.set(P*oe,X*te,oe,te),d.viewport.set(0,0,kl,Vl),M.uniforms.av.value=h.texture,M.uniforms.t.value=m,M.uniforms.gr.value=A%8,M.uniforms.mel.value=A?.34:1,i.setRenderTarget(d),i.render(w,g),i.setRenderTarget(ae),i.autoClear=F,++v===qr*oc){v=0,A++;let Y=f;return f=A>1?h:d,h=d,d=Y,A===1&&(f=u()),m=x,R.uniforms.b.value=h.texture,R.uniforms.a.value=A>1?f.texture:h.texture,R.uniforms.f.value=0,!0}return R.uniforms.f.value=v/(qr*oc),!1}let L=null;return{voute:p,dome:R,m:M,carreau:b,get carte(){return h.texture},get cible(){return h},get cycles(){return A},avance(P){x+=P},temps(P){x=m=P},total:qr*oc}}var Hl=4.627578119180662,cx=-1.25,Wl={calme:{a:[.01,.022,.0016],prof:[.01,.04,.046],clair:[.05,.17,.15],ecume:0,voir:0,bord:.45,vit:.8},clapot:{a:[.009,.013,.0012],prof:[.006,.034,.034],clair:[.05,.2,.15],ecume:0,voir:0,bord:.3,vit:.28},mistral:{a:[.07,.2,.007],prof:[.005,.026,.05],clair:[.05,.21,.23],ecume:1,voir:0,bord:1.5,vit:1.25},calanque:{a:[.018,.03,.0022],prof:[.006,.08,.1],clair:[.06,.34,.32],ecume:0,voir:1,bord:.35,vit:.85}},gf=`uniform sampler2DArray W;uniform float t,vit;uniform vec3 am;
// une echelle de vagues : pente (xy) et hauteur (z), lissee entre deux instants
vec3 va(vec2 p,float L,float a,float c,float s,float dec){vec2 q=mat2(c,s,-s,c)*p/L;float f=fract(t*vit*sqrt(14./L)/4.8+dec)*24.,i=floor(f);vec3 v=mix(texture(W,vec3(q,i)).xyz,texture(W,vec3(q,mod(i+1.,24.))).xyz,f-i);v=vec3((v.xy-.5)*7.5*${Hl.toFixed(4)}*14./L,(v.z-.5)*8.)*a;v.xy=mat2(c,-s,s,c)*v.xy;return v;}`;async function xf(i,e,t,n="clapot"){let r=await new Promise((M,w)=>{let g=new Image;g.onload=()=>M(g),g.onerror=w,g.src=i}),s=256,o=document.createElement("canvas");o.width=r.width,o.height=r.height;let c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(r,0,0);let a=new Uint8Array(s*s*4*24);for(let M=0;M<24;M++)a.set(c.getImageData(M%6*s,(M/6|0)*s,s,s).data,M*s*s*4);let l=new Yi(a,s,s,24);l.format=wn,l.type=nn,l.magFilter=Gt,l.minFilter=gi,l.generateMipmaps=!0,l.wrapS=l.wrapT=Qt,l.anisotropy=2,l.needsUpdate=!0;let u=150,f=130,h=[],d=[];for(let M=0;M<=f;M++)for(let w=0;w<=u;w++){let g=w/u*2-1,D=M/f;h.push(Math.sign(g)*(Math.abs(g)*34+Math.pow(Math.abs(g),5)*2400),0,-.02-D*42-Math.pow(D,5)*2600)}for(let M=0;M<f;M++)for(let w=0;w<u;w++){let g=M*(u+1)+w,D=g+u+1;d.push(g,g+1,D,D,g+1,D+1)}let v=new ct;v.setAttribute("position",new Qe(new Float32Array(h),3)),v.setIndex(d);let A=new en({uniforms:{W:{value:l},t:{value:0},vit:{value:1},am:{value:new ne},ca:t.dome.uniforms.a,cb:t.dome.uniforms.b,cf:t.dome.uniforms.f,sol:{value:e},prof:{value:new Xe},clair:{value:new Xe},ecume:{value:0},voir:{value:0},bord:{value:1},bat:{value:0},gau:{value:0},dig:{value:[new Pe,new Pe,new Pe]}},vertexShader:`${gf}varying vec3 w;void main(){vec3 p=position;float d=length(p-cameraPosition),k=exp(-d*.03);if(k>.02)p.y+=(va(p.xz,14.,am.x,1.,0.,0.).z+va(p.xz,61.,am.y,.83,.557,.37).z)*k;p.y+=${cx.toFixed(2)};w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`precision highp sampler2DArray;${gf}varying vec3 w;uniform sampler2D ca,cb;uniform float cf,ecume,voir,bord;uniform vec3 sol,prof,clair;uniform float bat,gau;uniform vec2 dig[3];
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
 vec2 S=a.xy*wi.x+b.xy*wi.y+c.xy*wi.z;if(bat>.5&&w.z>-9.&&w.x>-12.&&D<45.){float ge=smoothstep(-12.,2.,w.x)*smoothstep(-9.,-1.2,w.z);vec3 e=va(p*vec2(1.,1.35),2.3,.0021,.35,.937,.13);S+=(e.xy*1.25+c.xy*2.6*wi.z)*ge*exp(-fw*9.);}vec3 vv=${(Hl*Hl).toFixed(4)}*vec3(am.x*am.x,am.y*am.y*.0527,am.z*am.z*12.9);float al=sqrt(.0030+2.*dot(vv,1.-wi*wi)),per=1.-wi.x;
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
 gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),x=M=>{let w=Wl[M],g=A.uniforms;g.am.value.set(...w.a),g.prof.value.setRGB(...w.prof),g.clair.value.setRGB(...w.clair);for(let D of["ecume","voir","bord","vit"])g[D].value=w[D]};x(n);let m=new Ye(v,A);return m.frustumCulled=!1,m.renderOrder=1,{mer:m,m:A,choix:x}}function yt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},c=i[0].morphTargetsRelative,a=new ct;a.morphTargetsRelative=c;let l=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let v in f.attributes){if(!n.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(f.attributes[v]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let v in f.morphAttributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[v].length!==i[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;o[v]===void 0&&(o[v]=[]),o[v].push(f.morphAttributes[v]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let v;if(t)v=f.index.count;else if(f.attributes.position!==void 0)v=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,v,u),l+=v}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let v=0;v<d.count;++v)f.push(d.getX(v)+u);u+=i[h].attributes.position.count}a.setIndex(f)}for(let u in s){let f=vf(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let A=0;A<o[u].length;++A)d.push(o[u][A][h]);let v=vf(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(v)}}}return a}function vf(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?pn:u.gpuType;if(r===-1&&(r=f),r!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),c=new Qe(o,t,n),a=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=a/t;for(let h=0,d=u.count;h<d;h++)for(let v=0;v<t;v++){let A=u.getComponent(h,v);c.setComponent(h+f,v,A)}}else o.set(u.array,a);a+=u.count*t}return r!==void 0&&(c.gpuType=r),c}var lx=new Float64Array(1),Py=new Int32Array(lx.buffer);var _f={nuit:["#21405f","#7a2a20","#e9e4d8"],rouge:["#8a2a1e","#3a3f45","#efe9dc"],vert:["#17473f","#7c2d22","#efe9dc"],noir:["#2a2d31","#8c2f22","#e9e4d8"]},Xr=-1.15,ql=8.1,Ue=Xr-ql,yf=-1.25,Ln=5.2,Xl=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),ux=i=>Ln+2.9*(1-Xl(-2.2,1.2,i))+.5*(1-Xl(-12,-3,i)),Ys=i=>{let e=Math.max(0,(i-yf)/9.9);return-7.2-4.6*Math.pow(e,1.15)};function nr(i,e){let t=Math.min(1,Math.max(0,(e-yf)/9)),n=21-9*t,r=Math.min(1,Math.max(0,(i-Ys(e))/n)),s=1.55+1.25*t,o=ql*(1-Math.pow(1-r,s));o=Math.sqrt(o*o+.02);let c=Xl(60,74,i);return Math.min(ql,o)*(1-c*(.34-.26*t))}var Mf=(i=>{let e=i.indexOf("getDirectionalLightInfo(");return i.slice(0,e)+i.slice(e).replace("( directLight.visible && receiveShadow ) ? getShadow(","( directLight.visible && receiveShadow && dot(geometryNormal,directLight.direction)>0. ) ? getShadow(").replace("RE_Direct( directLight,","if(dot(geometryNormal,directLight.direction)>0.)RE_Direct( directLight,")})(lt.lights_fragment_begin),xi=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",Mf).replace("#include <lights_fragment_maps>","{vec3 nm=inverseTransformDirection(geometryNormal,viewMatrix),rm=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);irradiance+=cube_(nm);radiance+=cube_(rm)*.3183;}")},ir=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",Mf).replace("#include <lights_fragment_maps>","irradiance+=cube_(inverseTransformDirection(geometryNormal,viewMatrix));")};async function Sf(i,e,t={}){let n=new kt,r=S=>new Promise((y,K)=>n.load("quai/"+S+".webp?v=1",pe=>{pe.colorSpace=Nt,pe.anisotropy=Math.min(S.endsWith("_r")?1:4,i.capabilities.getMaxAnisotropy()),y(pe)},0,K)),[s,o,c,a]=await Promise.all(["coque","coque_r","boite","boite_r"].map(r)),l=new Mt,u="vec3 rou(float r,float g){return mix(vec3(.16,.052,.019),vec3(.055,.021,.012),g)*(.7+.6*r);}",f=t.cube,h={c1:{value:new Xe},c2:{value:new Xe},c3:{value:new Xe}},d=S=>{let y=_f[S]||_f.rouge;h.c1.value.set(y[0]),h.c2.value.set(y[1]),h.c3.value.set(y[2])};d(t.coque||"rouge");let v=96,A=16,x=[],m=[],M=[],w=S=>{let y=x.length/3;for(let K=0;K<=v;K++){let pe=K/v,de=pe<.55?.24*pe/.55:.24+.76*(pe-.55)/.45;for(let Me=0;Me<=A;Me++){let be=Me/A,me=-2.4+(Ln+2.4)*be,Se;Se=Ys(me)+(74-Ys(me))*de,me=-2.4+(ux(Se)+2.4)*be,Se=Ys(me)+(74+.07*(me-2)-Ys(me))*de,x.push(Se,me,Ue+S*nr(Se,me)),m.push((Se+12)/86,(me+2.5)/11.5)}}for(let K=0;K<v;K++)for(let pe=0;pe<A;pe++){let de=y+K*(A+1)+pe,Me=de+A+1;S>0?M.push(de,Me,de+1,de+1,Me,Me+1):M.push(de,de+1,Me,de+1,Me+1,Me)}};w(1),w(-1);{let S=x.length/3;for(let y=0;y<=A;y++){let K=-2.4+(Ln+2.4)*y/A,pe=74+.07*(K-2),de=nr(74,K);for(let Me of[1,-1])x.push(pe,K,Ue+Me*de),m.push((60+Me*de)/86,(K+2.5)/11.5)}for(let y=0;y<A;y++){let K=S+y*2;M.push(K,K+1,K+2,K+2,K+1,K+3)}}let g=new ct;g.setAttribute("position",new Qe(new Float32Array(x),3)),g.setAttribute("uv",new Qe(new Float32Array(m),2)),g.setIndex(M),g.computeVertexNormals();let D=new _t({map:s,normalMap:o,normalScale:new Pe(.3,.3),roughness:.5,side:Yt});D.onBeforeCompile=S=>{Object.assign(S.uniforms,h),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;uniform vec3 c1,c2,c3;float rgB;${u}`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(map,vMapUv*vec2(9.3,4.1)+.37).rgb;float d2=exp(-length(vViewPosition)*.07);float lg=smoothstep(-.14,-.10,pB.y+.05*(K.g-.5));
vec3 c=mix(c2,c1,lg);c*=.62+.76*K.g;c=mix(c,c*1.6+.012,smoothstep(.55,.95,K.g)*.35);c*=1.+(K2.g-.5)*.5*d2;
c=mix(c,c3*(.72+.5*K.g),K.b*.92);float r=clamp(K.r+(K2.r-.1)*.35*d2*smoothstep(.08,.4,K.r),0.,1.);c=mix(c,rou(r,K2.g),smoothstep(.16,.75,r));
float al=smoothstep(.15,-.15,pB.y+1.0+.35*(K.g-.5));c=mix(c,vec3(.018,.026,.012),al*.85);c*=mix(1.,.55,smoothstep(-.55,-1.0,pB.y));
if(!gl_FrontFacing)c=vec3(.05,.10,.075);rgB=mix(mix(.44,.62,1.-K.g),.92,smoothstep(.15,.6,r));rgB=mix(rgB,.22,smoothstep(-.6,-1.,pB.y));diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),xi(S,f)};let R=new Ye(g,D);l.add(R);let p=[],b=[],L=new Xe,P=(S,y)=>{let K=S.attributes.position.count,pe=new Float32Array(K*3);L.set(y);for(let de=0;de<K;de++)pe.set([L.r,L.g,L.b],de*3);return S.setAttribute("color",new Qe(pe,3)),S.deleteAttribute("uv"),S.index?S.toNonIndexed():S},X=(S,y,K,pe,de,Me,be,me=p)=>{let Se=new Tt(y-S,pe-K,Me-de);Se.translate((S+y)/2,(K+pe)/2,(de+Me)/2),me.push(P(Se,be))},oe=new Pt,te=new ne(0,1,0),ae=(S,y,K,pe,de=6)=>{let Me=new ne(...S),be=new ne(...y).sub(Me),me=be.length(),Se=new $e(K,K,me,de,1);Se.applyQuaternion(oe.setFromUnitVectors(te,be.normalize())),Se.translate((S[0]+y[0])/2,(S[1]+y[1])/2,(S[2]+y[2])/2),p.push(P(Se,pe))},F="#d9d4c6",Y="#5c6266",Z="#5a2c22",U="#17191b",V="#c08a1e",G=(S,y,K=F,pe=1.5,de=1.05)=>{for(let Me=0;Me<S.length-1;Me++){let[be,me]=S[Me],[Se,Ne]=S[Me+1],ze=Math.hypot(Se-be,Ne-me),ie=Math.max(1,Math.round(ze/pe));for(let Te=0;Te<=ie;Te++){let Ie=be+(Se-be)*Te/ie,Fe=me+(Ne-me)*Te/ie;ae([Ie,y,Fe],[Ie,y+de,Fe],.022,K,4)}for(let Te of[.38,.72,1.05])ae([be,y+Te*de,me],[Se,y+Te*de,Ne],Te>1?.026:.016,K,4)}};{let S=[],y=[],K=(de,Me,be,me,Se)=>{let Ne=S.length/3;for(let ze=0;ze<=me;ze++){let ie=de+(Me-de)*ze/me,Te=nr(ie,be)-.05;S.push(ie,be,Ue+Te,ie,be,Ue-Te)}for(let ze=0;ze<me;ze++){let ie=Ne+ze*2;y.push(ie,ie+2,ie+1,ie+1,ie+2,ie+3)}};K(-11.1,-2.3,7,26),K(-2.6,74,Ln,44);let pe=new ct;pe.setAttribute("position",new Qe(new Float32Array(S),3)),pe.setIndex(y),pe.computeVertexNormals(),p.push(P(pe.toNonIndexed(),Z))}X(-2.4,-2.25,Ln,7.02,Ue-nr(-2.45,5.2)+.12,Ue+nr(-2.45,5.2)-.12,F),X(2.4,55.2,Ln,6.5,Ue-6.4,Ue+6.4,"#3c4246");let re=[2.9,16,29.1,42.2],J=12.19,se=2.59;for(let S of re){for(let y of[S+.15,S+J-.15])for(let K of[1,-1])X(y-.16,y+.16,Ln,6.6,Ue+K*7.35-.16,Ue+K*7.35+.16,Y),ae([y,Ln,Ue+K*6.5],[y,6.5,Ue+K*7.3],.05,Y,4);X(S,S+J,6.48,6.6,Ue-7.5,Ue+7.5,Y)}for(let S of[15.1,28.2,41.3]){for(let y=0;y<=6;y++)X(S+.38,S+.52,Ln,11.6,Ue-7.5+y*2.5-.07,Ue-7.5+y*2.5+.07,Y);for(let y of[6.6,9.1,11.6])X(S+.12,S+.78,y-.08,y,Ue-7.6,Ue+7.6,Y);G([[S+.45,Ue+7.6],[S+.45,Ue-7.6]],11.6,V,2.5)}G([[1.3,Xr-.12],[43.4,Xr-.12]],Ln,F,1.55),G([[47.2,Xr-.12],[62,Xr-.14],[73.6,Ue+7.2],[73.9,Ue-7.2]],Ln,F,1.55);for(let S of[1,-1]){let y=new $e(.55,.55,1.2,18);y.rotateX(Math.PI/2),y.translate(-4.4,7.75,Ue+S*1.5),p.push(P(y,"#3c5a4a")),X(-5.1,-3.7,7,7.35,Ue+S*1.5-.75,Ue+S*1.5+.75,Y);for(let K of[0,.55])ae([-7.6+K,7,Ue+S*2.2],[-7.6+K,7.55,Ue+S*2.2],.14,U,10)}ae([-6.3,7,Ue],[-6.3,15.5,Ue],.16,F,10),ae([-6.3,14.2,Ue-1],[-6.3,14.2,Ue+1],.05,F),X(-6.5,-6.1,15.4,15.75,Ue-.18,Ue+.18,U),ae([-6.3,13.5,Ue],[-2.5,7,Ue],.05,F);{let K=Ue+nr(-5.6,5.55),pe=new $e(.55,.6,.3,18);pe.rotateX(Math.PI/2),pe.rotateX(.42),pe.rotateY(-.52),pe.translate(-5.6,5.55,K-.02),p.push(P(pe,"#2a2d30")),ae([-5.6,5.55+.25,K+.16],[-5.6-.05,5.55-.9,K-.16],.13,U,8),ae([-5.6-.75,5.55-.72,K-.24],[-5.6+.62,5.55-.85,K+.18],.17,U,8),ae([-5.6-.75,5.55-.72,K-.24],[-5.6-.85,5.55-.05,K-.08],.1,U,6),ae([-5.6+.62,5.55-.85,K+.18],[-5.6+.72,5.55-.15,K+.3],.1,U,6)}let z=56.2,O=65.4,ue=7.1;[[5.2,ue],[7.9,ue],[10.6,6.6],[13.3,6.6],[16,6.6]].forEach(([S,y],K)=>{X(z+(K>1?.5:0),O-K*.25,S,S+2.7,Ue-y,Ue+y,F),X(z-.35+(K>1?.5:0),O+.7-K*.25,S+2.6,S+2.74,Ue-y-.75,Ue+y+.75,"#b9b5a8"),K<4&&G([[O+.6-K*.25,Ue+y+.7],[z-.3+(K>1?.5:0),Ue+y+.7]],S+2.74,F,1.6);for(let pe=0;pe<4;pe++){let de=z+1.35+(K>1?.4:0)+pe*1.95;X(de,de+.62,S+1.15,S+1.95,Ue+y-.02,Ue+y+.035,"#0d1216",b),X(de-.07,de+.69,S+1.08,S+2.02,Ue+y-.02,Ue+y+.022,"#9f9b8f")}for(let pe=0;pe<6;pe++){let de=Ue-y+1+pe*2.25;X(z+(K>1?.5:0)-.035,z+(K>1?.5:0)+.02,S+1.15,S+1.95,de,de+.7,"#0d1216",b)}}),X(z+.2,O-2.6,18.7,21.5,Ue-5.6,Ue+5.6,F),X(z+.1,O-2.5,19.75,20.75,Ue-5.65,Ue+5.65,"#0a0f13",b);for(let S=0;S<=10;S++)X(z+.05,z+.14,19.7,20.8,Ue-5.66+S*1.13-.05,Ue-5.66+S*1.13+.05,F);for(let S=0;S<=5;S++)X(z+.15+S*1.32,z+.25+S*1.32,19.7,20.8,Ue+5.6,Ue+5.69,F);X(z-.1,O-2.2,21.5,21.66,Ue-5.9,Ue+5.9,"#b9b5a8"),X(z+.3,z+2.6,18.56,18.7,Ue-8.7,Ue+8.7,"#b9b5a8");for(let S of[1,-1])X(z+.35,z+.42,18.7,19.8,Ue+S*5.6+(S>0?0:-3.1),Ue+S*5.6+(S>0?3.1:0),F),X(z+.35,z+2.55,18.7,19.8,Ue+S*8.66-.03,Ue+S*8.66+.03,F),ae([z+1.4,16,Ue+S*6.6],[z+1.4,18.56,Ue+S*8.3],.09,F);G([[O-2.3,Ue+5.8],[z,Ue+5.8],[z,Ue-5.8]],21.66),ae([z+3.2,21.6,Ue],[z+3.2,28.5,Ue],.2,F,10);for(let[S,y]of[[24.2,1.7],[26.4,1.2]])ae([z+3.2,S,Ue-y],[z+3.2,S,Ue+y],.06,F),X(z+2.3,z+2.55,S+.25,S+.47,Ue-y,Ue+y,"#e9e4d8"),ae([z+2.42,S,Ue],[z+2.42,S+.25,Ue],.1,Y);for(let S of[1,-1])ae([z+3.2,27,Ue],[z+5.2,21.6,Ue+S*1.6],.05,F);for(let[S,y,K]of[[2,3.5,3.2],[2.4,-3.8,4.1],[5.1,4.4,2.2]])ae([z+S,21.6,Ue+y],[z+S,21.6+K,Ue+y],.025,F,4);X(66.6,70.2,Ln,14.2,Ue-2.4,Ue+2.4,F),X(66.9,70,14.2,19,Ue-1.7,Ue+1.7,"#16263b"),X(66.88,70.02,15.9,17.2,Ue-1.72,Ue+1.72,"#c9782b");for(let S of[-.8,0,.8])ae([68.3,19,Ue+S],[68.5,20,Ue+S],.22,U,10);{let S=new $e(.95,.95,4.4,16);S.scale(1,1,1),S.rotateZ(Math.PI/2),S.translate(61,9.4,Ue+8.55);let y=P(S,"#c4561c");X(59.4,60.1,10.2,10.7,Ue+8.2,Ue+8.9,"#c4561c"),p.push(y);for(let K of[59.3,62.7])ae([K,7.9,Ue+7.1],[K,11.6,Ue+8.5],.11,F),ae([K,11.6,Ue+8.5],[K,10.2,Ue+8.55],.03,U,4);for(let K of[-1,1]){let pe=new $e(.25,.95,1,16);pe.rotateZ(-K*Math.PI/2),pe.translate(61+K*2.7,9.4,Ue+8.55),p.push(P(pe,"#c4561c"))}}{let S=[45.6,5.1,-.55],y=[35.4,.28,.55];for(let K of[0,.8]){ae([S[0],S[1],S[2]+K],[y[0],y[1],y[2]+K],.07,"#a9adb0"),ae([S[0],S[1]+1,S[2]+K],[y[0],y[1]+1,y[2]+K],.03,"#a9adb0");for(let pe=0;pe<=8;pe++){let de=pe/8,Me=S[0]+(y[0]-S[0])*de,be=S[1]+(y[1]-S[1])*de,me=S[2]+(y[2]-S[2])*de+K;ae([Me,be,me],[Me,be+1,me],.022,"#a9adb0",4)}}for(let K=0;K<30;K++){let pe=(K+.5)/30,de=S[0]+(y[0]-S[0])*pe,Me=S[1]+(y[1]-S[1])*pe,be=S[2]+(y[2]-S[2])*pe;X(de-.13,de+.13,Me-.02,Me+.02,be,be+.8,"#777c80")}X(45.3,47.2,5.1,5.2,Xr-.3,.3,Y)}for(let S=-15;S<70;S+=8.5)if(S>-4){let y=new $e(.5,.5,2.1,16);y.rotateZ(Math.PI/2),y.translate(S,-.55,-.58),p.push(P(y,"#131313"))}let B=[-16.5,-5.5,12.5,27.5];for(let S of B){let y=new Vn([[0,0],[.34,0],[.34,.05],[.24,.08],[.2,.13],[.19,.35],[.2,.58],[.28,.64],[.3,.7],[.28,.77],[.2,.82],[0,.84]].map(K=>new Pe(...K)),40);y.translate(S,0,.78),p.push(P(y,"#4a4f52"));{let K=new $e(.308,.3,.05,40);K.translate(S,.7,.78),p.push(P(K,"#c9921f"))}X(S-.42,S+.42,0,.035,.36,1.2,"#33302c")}let ee=new _t({vertexColors:!0,roughness:.62,side:Yt});ee.onBeforeCompile=S=>{S.uniforms.cq={value:s},S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;nB=normal;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;uniform sampler2D cq;float rgB;${u}`).replace("#include <color_fragment>",`#include <color_fragment>
{vec2 u=vec2((pB.x+pB.z*1.3)*.031,pB.y*.083);if(abs(nB.y)>.7)u=pB.xz*.07;vec3 K=texture2D(cq,u).rgb;vec3 c=diffuseColor.rgb*(.72+.5*K.g);float r=smoothstep(.25,.9,K.r)*smoothstep(.02,.10,dot(diffuseColor.rgb,vec3(.333)));diffuseColor.rgb=mix(c,rou(K.r,K.g),r*.75);rgB=mix(mix(.97,.55,smoothstep(.01,.06,dot(c,vec3(.333)))),.9,r);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),xi(S,f)};let ce=new Ye(yt(p),ee);l.add(ce);let T=new _t({vertexColors:!0,roughness:.07,metalness:0,emissive:"#ffb45e",emissiveIntensity:1});T.onBeforeCompile=S=>{S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <emissivemap_fragment>","{vec3 i=floor(vec3(pB.x/1.95-.3,(pB.y-5.2)/2.7,pB.z/2.25));float h=fract(sin(dot(i,vec3(12.9,78.2,37.7)))*43758.5);totalEmissiveRadiance*=pB.y<18.?step(.72,h)*1.3:.10;}")};let $=new Ye(yt(b),T);l.add($);let le=.036,q=[],Q=(S,y,K,pe,de=1)=>{let be=.2+le,me=S[0]-y,Se=S[2]-.78,Ne=Math.hypot(me,Se),ze=Math.atan2(Se,me)+de*Math.acos(be/Ne),ie=[y+Math.cos(ze)*be,K,.78+Math.sin(ze)*be],Te=[];for(let Ve=0;Ve<=18;Ve++){let Be=1-Math.pow(1-Ve/18,1.6);Te.push(new ne(S[0]+(ie[0]-S[0])*Be,S[1]+(ie[1]-S[1])*Be-pe*4*Be*(1-Be),S[2]+(ie[2]-S[2])*Be))}let Ie=46,Fe=2.85;for(let Ve=1;Ve<=Ie;Ve++){let Be=Ve/Ie,tt=ze+de*Be*Fe*6.2832,It=K-Be*Fe*le*2.02;Te.push(new ne(y+Math.cos(tt)*be,It,.78+Math.sin(tt)*be))}let Oe=ze+de*Fe*6.2832,He=K-Fe*le*2.02;for(let[Ve,Be,tt]of[[.25,-.02,.03],[.5,-.06,.1],[.75,-.12,.2],[1,-.2,.32]])Te.push(new ne(y+Math.cos(Oe+de*Ve)*(be+tt),Math.max(le+.02,He+Be),.78+Math.sin(Oe+de*Ve)*(be+tt)));let je=new di(new In(Te,!1,"centripetal"),230,le,8),Le=je.attributes.uv,ot=new Float32Array(Le.count*3);for(let Ve=0;Ve<Le.count;Ve++){let Be=.72+.28*Math.abs(Math.sin(Le.getY(Ve)*12.566));ot.set([.5*Be,.4*Be,.25*Be],Ve*3)}je.setAttribute("color",new Qe(ot,3)),je.userData.l=1,q.push(je.toNonIndexed());{let Ve=Te[Te.length-1],Be=new Ft(le*1.12,10,8);Be.translate(Ve.x,Ve.y,Ve.z);let tt=Be.attributes.uv;for(let qt=0;qt<tt.count;qt++)tt.setXY(qt,0,0);let It=new Float32Array(tt.count*3);for(let qt=0;qt<tt.count;qt++)It.set([.1,.085,.06],qt*3);Be.setAttribute("color",new Qe(It,3)),q.push(Be.toNonIndexed())}},H=S=>Ue+nr(S,7.3)+.05;Q([-9.2,7.25,H(-9.2)],-16.5,.55,.55),Q([-8.6,7.25,H(-8.6)],-16.5,.325,.8),Q([-3.4,7.25,H(-3.4)],-5.5,.5,.12),Q([-2.2,7.2,H(-2.2)],12.5,.5,.6,-1);let j=new Ye(yt(q),(()=>{let S=new _t({vertexColors:!0,roughness:.95});return S.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uT=uv;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <color_fragment>",`#include <color_fragment>
{float L=LONG;float a=uT.x*230.*1.;float w=fwidth(uT.y*3.+uT.x*260.);float h=abs(fract(uT.y*3.+uT.x*260.)-.5)*2.;diffuseColor.rgb*=mix(1.,.45+.75*sqrt(h),clamp(1.2-w*2.,0.,1.));}`.replace("float L=LONG;float a=uT.x*230.*1.;","")),xi(y,f)},S})());l.add(j);let he=new Tt(J,se,2.44),_=he.attributes.uv,I={px:[1024,0,205,218],nx:[1024,256,205,218],py:[1024,512,1024,205],ny:[1024,512,1024,205],pz:[0,0,1024,218],nz:[0,0,1024,218]},C=new Float32Array(48);["px","nx","py","ny","pz","nz"].forEach((S,y)=>{let[K,pe,de,Me]=I[S];for(let be=0;be<4;be++){let me=y*4+be,Se=_.getX(me),Ne=_.getY(me);_.setXY(me,(K+1+Se*(de-2))/2048,1-(pe+1+(1-Ne)*(Me-2))/1024),y<2?C[me*2]=256/2048:y>3&&(C[me*2+1]=-256/1024)}}),he.setAttribute("saut",new Qe(C,2));let k=["#8a3a28","#27476b","#2f6a63","#b57d2c","#bdb6a4","#6d767c","#a84d22","#3d6244","#1f3350","#7b2a2a"],W=7,E=()=>(W=W*16807%2147483647)/2147483647,ve=[],Ce=[3,4,5,5];re.forEach((S,y)=>{for(let K=0;K<6;K++){let pe=Ce[y]-(E()<.3?1:0);K===0&&(pe=[2,4,3,5][y]);for(let de=0;de<pe;de++)ve.push([S,6.6+de*(se+.012),Ue+7.5-1.25-K*2.5])}});let _e=new _t({map:c,normalMap:a,normalScale:new Pe(1,1),roughness:.6});_e.onBeforeCompile=S=>{S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 teinte;attribute vec2 saut;varying vec4 vT;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vT=teinte;vMapUv+=saut*teinte.w;vNormalMapUv+=saut*teinte.w;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vT;float rgB;${u}`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb;vec3 c=vT.rgb*(.45+1.1*K.g);c=mix(c,vec3(.62,.60,.55)*(.5+K.g),K.b*.9);c=mix(c,rou(K.r,K.g),smoothstep(.18,.8,K.r));rgB=mix(.56,.92,smoothstep(.15,.6,K.r));diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),xi(S,f)};let ge=new yn(he,_e,ve.length),Ae=new Float32Array(ve.length*4),Ee=new at;return ve.forEach(([S,y,K],pe)=>{let de=E()*4|0,Me=de===0?[1,8,0][E()*3|0]:de===1?[2,6,7][E()*3|0]:E()*k.length|0;L.set(k[Me]).multiplyScalar(.8+.4*E()),Ae.set([L.r,L.g,L.b,de],pe*4),Ee.makeTranslation(S+J/2+(E()-.5)*.03,y+se/2,K+(E()-.5)*.03),ge.setMatrixAt(pe,Ee)}),he.setAttribute("teinte",new hi(Ae,4)),ge.frustumCulled=!1,l.add(ge),l.traverse(S=>{S.isMesh&&(S.castShadow=S.receiveShadow=!0,S.renderOrder=-1)}),$.castShadow=!1,{pile:S=>{let y=he.clone(),K=new yn(y,_e,S.length),pe=new Float32Array(S.length*4);return S.forEach(([de,Me,be,me],Se)=>{let Ne=E()*4|0;L.set(k[E()*k.length|0]).multiplyScalar(.8+.4*E()),pe.set([L.r,L.g,L.b,Ne],Se*4),Ee.makeRotationY(me||0).setPosition(de,Me+se/2,be),K.setMatrixAt(Se,Ee)}),y.setAttribute("teinte",new hi(pe,4)),K.computeBoundingSphere(),K.castShadow=K.receiveShadow=!0,K},G:l,BO:B,vitres:$,pieces:ce,cq:s,couleur:d,n:ve.length,tri:()=>l.children.reduce((S,y)=>S+(y.geometry.index?y.geometry.index.count:y.geometry.attributes.position.count)/3*(y.count||1),0)}}async function bf(i,{leger:e,cube:t,pieces:n,brume:r,grain:s,sansCloture:o,sansRoute:c,sansPins:a,sansVille:l}){let u=new Mt,f=[],h=[],d=new Xe,v=11,A=()=>(v=v*16807%2147483647)/2147483647,x=(O,ue)=>{let xe=O.attributes.position.count,B=new Float32Array(xe*3);d.set(ue);for(let ee=0;ee<xe;ee++)B.set([d.r,d.g,d.b],ee*3);return O.setAttribute("color",new Qe(B,3)),O.deleteAttribute("uv"),O.index?O.toNonIndexed():O},m=(O,ue,xe,B,ee,ce,T,$=f)=>{let le=new Tt(ue-O,B-xe,ce-ee);le.translate((O+ue)/2,(xe+B)/2,(ee+ce)/2),$.push(x(le,T))},M=new Pt,w=new ne(0,1,0),g=(O,ue,xe,B,ee=6,ce=xe)=>{let T=new ne(...O),$=new ne(...ue).sub(T),le=$.length(),q=new $e(ce,xe,le,ee,1);q.applyQuaternion(M.setFromUnitVectors(w,$.normalize())),q.translate((O[0]+ue[0])/2,(O[1]+ue[1])/2,(O[2]+ue[2])/2),f.push(x(q,B))},D=(O,ue,xe,B,ee,ce,T=Math.PI)=>{let $=document.createElement("canvas");$.width=512,$.height=Math.round(512*ue/O);let le=$.getContext("2d");xe(le,$.width,$.height);let q=new gn($);q.colorSpace=wt,q.anisotropy=4;let Q=new _t({map:q,roughness:.6});Q.onBeforeCompile=j=>e(j,t);let H=new Ye(new xt(O,ue),Q);H.rotation.y=T,H.position.set(B,ee,ce),u.add(H)},R=(O,ue,xe,B,ee,ce)=>{O.fillStyle=ce,O.font=`700 ${ee}px Oswald`,O.textAlign="center",O.textBaseline="middle",O.fillText(ue,xe,B)};try{await document.fonts.load("700 40px Oswald")}catch{}let p=[],b=(O,ue,xe)=>p.push([O,ue,xe]),L="#6f777b",P=33.6,X=[],oe=[],te=[],ae=[],F=[],Y=["#d9b98a","#cfa27a","#e0cba4","#c98f6c","#d8c3b0","#c7b08e","#dcae80"],Z=(O,ue,xe,B,ee,ce,T,$)=>{let le=new ne(...O),q=new ne(...ue).sub(le).cross(new ne(...xe).sub(le)).normalize();for(let[Q,H]of[[O,B],[ue,ee],[xe,ce]])X.push(...Q),oe.push(...H),te.push(T.r,T.g,T.b),ae.push($),F.push(q.x,q.y,q.z)},U=(O,ue,xe,B,ee,ce,T,$)=>{Z(O,ue,xe,[0,0],[ee,0],[ee,ce],T,$),Z(O,xe,B,[0,0],[ee,ce],[0,ce],T,$)},V=(O,ue,xe,B,ee,ce=0)=>{let T=new Xe(Y[A()*Y.length|0]).lerp(new Xe("#a39c92"),.35).multiplyScalar(.4+.2*A()),$=1+Math.floor(A()*90),le=new Xe("#a65a3c").lerp(new Xe("#8a7566"),.35).multiplyScalar(.42+.25*A()),q=O+xe,Q=ue+B,H=ce+ee;U([q,ce,ue],[O,ce,ue],[O,H,ue],[q,H,ue],xe,ee,T,$),U([O,ce,ue],[O,ce,Q],[O,H,Q],[O,H,ue],B,ee,T,$),U([q,ce,Q],[q,ce,ue],[q,H,ue],[q,H,Q],B,ee,T,$);let j=.5,he=1.1+B*.1,_=ue+B/2;if(U([q+j,H-.1,ue-j],[O-j,H-.1,ue-j],[O-j,H+he,_],[q+j,H+he,_],xe,1,le,-$),U([O-j,H-.1,Q+j],[q+j,H-.1,Q+j],[q+j,H+he,_],[O-j,H+he,_],xe,1,le,-$),Z([O,H,ue],[O,H,Q],[O,H+he,_],[0,0],[0,0],[0,0],T,-.5),Z([q,H,Q],[q,H,ue],[q,H+he,_],[0,0],[0,0],[0,0],T,-.5),A()<.7){let I=new Xe("#b98d6e"),C=O+xe*(.2+.6*A());U([C+1.1,H,_-.3],[C,H,_-.3],[C,H+he+1.1,_-.3],[C+1.1,H+he+1.1,_-.3],1,1,I,-.5)}};for(let[O,ue,xe,B]of[[66,0,11.5,1],[86,2,16,1],[112,6,17,1],[146,13,16,1.15],[186,22,15,1.3]]){let ee=-O*1.55;for(;ee<O*1.55;){let ce=(8+A()*9)*B;A()>.06&&V(ee,O+A()*3,ce-.05,12,xe*(.72+.5*A()),ue),ee+=ce}}let G=new ct;for(let[O,ue,xe]of[["position",X,3],["uv",oe,2],["color",te,3],["graine",ae,1],["normal",F,3]])G.setAttribute(O,new Qe(new Float32Array(ue),xe));let re=new _t({vertexColors:!0,roughness:.9});re.onBeforeCompile=O=>{O.vertexShader=O.vertexShader.replace("#include <common>",`#include <common>
attribute float graine;varying float gS;varying vec2 uF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gS=graine;uF=uv;`),O.fragmentShader=O.fragmentShader.replace("#include <common>",`#include <common>
varying float gS;varying vec2 uF;vec3 feu=vec3(0.);float hf(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float bo_(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*smoothstep(b+w,b-w,p);return q.x*q.y;}`).replace("#include <color_fragment>",`#include <color_fragment>
if(gS>0.){float gS=floor(gS+.5);vec2 u=uF/vec2(2.55,3.05),c=floor(u),f=u-c,w=max(fwidth(u)*.6,vec2(.004));float h=hf(c+gS),rz=step(c.y,.5);vec3 b=diffuseColor.rgb;b*=.86+.14*hf(c*.0+gS)+.10*sin(uF.x*.7+gS)*sin(uF.y*.5);
vec3 vo=hf(vec2(gS,3.))<.5?vec3(.25,.31,.30):(hf(vec2(gS,5.))<.5?vec3(.16,.22,.17):vec3(.42,.38,.33));
float fe=bo_(f,vec2(.31,.14),vec2(.69,.80),w),vg=bo_(f,vec2(.13,.13),vec2(.30,.81),w)+bo_(f,vec2(.70,.13),vec2(.87,.81),w),ca=bo_(f,vec2(.27,.09),vec2(.73,.85),w),cl=step(.72,h);
vec3 e=mix(b,b*1.18,ca);e=mix(e,mix(vec3(.035,.045,.055),vo,cl),fe);e=mix(e,vo*.9,vg);float li=step(.60,h)*step(h,.72)*fe;feu=vec3(1.,.58,.24)*li*.55;
float bd=smoothstep(.06,.0,abs(f.y-.985))*.5;e*=1.-bd*.45;vec3 rc=mix(b*.72,vec3(.05,.05,.05),bo_(fract(uF/vec2(3.8,3.05)),vec2(.14,.02),vec2(.86,.78),w));diffuseColor.rgb=mix(e,rc,rz);}
else if(gS<-.6){diffuseColor.rgb*=.80+.20*sin(uF.x*9.)*smoothstep(1.,.2,fwidth(uF.x)*6.);}`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),e(O,t),r(O,46e3)};let J=new Ye(G,re);l||u.add(J);{let O=[],ue=[],B=j=>62*Math.exp(-Math.pow((j+70)/85,2))+36*Math.exp(-Math.pow((j-190)/120,2))+30*Math.exp(-Math.pow((j+330)/130,2))+5*Math.sin(j*.045)+2.6*Math.sin(j*.13+1)+14;for(let j=0;j<=120;j++){let he=-520+1040*j/120;O.push(he,-2,232,he,B(he)*.55,262,he,B(he),310)}for(let j=0;j<120;j++)for(let he=0;he<2;he++){let _=j*3+he;ue.push(_,_+1,_+3,_+3,_+1,_+4)}let ee=new ct;ee.setAttribute("position",new Qe(new Float32Array(O),3)),ee.setIndex(ue),ee.computeVertexNormals();let ce=[];ce.push(x(ee,"#5d6147"));let T=(j,he,_,I,C,k,W)=>m(j,he,_,I,C,k,W,ce),$=-70,le=78;T($-16,$+16,le-8,le+1,300,318,"#7d7263"),T($-5,$+12,le,le+11,303,313,"#8f8474"),T($-11,$-5,le,le+27,304,312,"#948977");let q=new $e(.6,3.1,5,10);q.translate($-8,le+29.5,308),ce.push(x(q,"#c9b48c")),T($-8.7,$-7.3,le+32,le+38,307.3,308.7,"#d9a441");let Q=new kn(5.2,2);Q.scale(1,1.1,1),Q.translate($+7,le+11,308),ce.push(x(Q,"#a9a79c"));let H=new _t({vertexColors:!0,roughness:1,side:Yt});H.onBeforeCompile=j=>{e(j,t),r(j,12e4)},u.add(new Ye(yt(ce),H))}if(i==="a"){if(!c){let ue=new xt(420,32);ue.rotateX(-Math.PI/2),ue.translate(0,.012,50.2);let xe=new _t({map:s,roughness:.9});xe.onBeforeCompile=T=>{T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,wP.xz*.55).rgb,K2=texture2D(map,wP.xz*.037+.3).rgb;float z=wP.z,x=wP.x,w=fwidth(z)+.01;vec3 c=vec3(.060,.058,.057)*(.55+.9*K.r)*(.6+.8*K2.r);float tro=smoothstep(39.,39.+w,z)*1.;
c=mix(vec3(.19,.165,.14)*(.5+K.r)*(.6+.8*K2.r),c,tro);c=mix(c,vec3(.20,.175,.15)*(.5+K.r),smoothstep(56.,56.+w,z));float li=smoothstep(.07+w,.07,abs(z-47.5))*step(.45,fract(x/6.))+smoothstep(.06+w,.06,abs(z-39.6))+smoothstep(.06+w,.06,abs(z-55.4));c=mix(c,vec3(.5,.47,.42),clamp(li,0.,1.)*(.35+.7*K2.r)*step(39.2,z));diffuseColor.rgb=c;`),e(T,t),r(T,6e4)};let B=new Ye(ue,xe);if(u.add(B),m(-210,210,0,.14,38.8,39.05,"#8d8479"),m(-210,210,0,.14,55.95,56.2,"#8d8479"),!o){let T=[-11.2,-3.6];for(let[q,Q]of[[-80,T[0]-.3],[T[1]+.3,80]]){m(q,Q,0,.42,P-.14,P+.14,"#67625a");let H=Math.round((Q-q)/2.6);for(let k=0;k<=H;k++){let W=q+(Q-q)*k/H;g([W,.3,P],[W,2.9,P],.036,L,8),g([W,2.9,P],[W,3.25,P+.3],.024,L,5)}for(let k of[.5,1.7,2.86])g([q,k,P],[Q,k,P],.018,L,5);for(let k of[.25,.6,.95])g([q,2.9+.35*k,P+.3*k],[Q,2.9+.35*k,P+.3*k],.008,"#8d9397",4);let j=Q-q,he=new xt(j,2.4),_=he.attributes.uv;for(let k=0;k<_.count;k++)_.setXY(k,_.getX(k)*j,_.getY(k)*2.4);he.translate(0,1.68,0),he.translate((q+Q)/2,0,P);let I=new _t({color:"#8f989c",roughness:.5,transparent:!0,side:Yt,depthWrite:!1});I.onBeforeCompile=k=>{k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <color_fragment>","vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.085,w=fwidth(k);vec2 d=abs(fract(k)-.5);vec2 l=smoothstep(.5-.05-w,vec2(.5-.05)+w*.4,d)*min(vec2(1.),.10/max(w,vec2(.10))*1.15);diffuseColor.a=clamp(max(l.x,l.y)+.0*l.x,0.,1.)*.95;"),e(k,t)};let C=new Ye(he,I);C.renderOrder=20,u.add(C)}for(let q of T)m(q-.3,q+.3,0,3.1,P-.3,P+.3,"#6f675c"),m(q-.37,q+.37,3.1,3.24,P-.37,P+.37,"#7d7467");let $=T[0]+.35,le=T[1]-.35;for(let q of[.18,1.2,2.55])m($,le,q-.05,q+.05,P-.04,P+.04,"#2f4d5e");for(let q of[$,($+le)/2,le])m(q-.05,q+.05,.13,2.6,P-.04,P+.04,"#2f4d5e");for(let q=$+.16;q<le;q+=.16)g([q,.2,P],[q,2.55,P],.014,"#37596c",5);D(1.5,.9,(q,Q,H)=>{q.fillStyle="#e7e2d4",q.fillRect(0,0,Q,H),q.fillStyle="#8a2a1e",q.fillRect(0,0,Q,H*.34),R(q,"QUAI 3",Q/2,H*.18,80,"#f2ecdd"),R(q,"ACC\xC8S R\xC9SERV\xC9",Q/2,H*.55,64,"#23282c"),R(q,"AUX DOCKERS",Q/2,H*.82,64,"#23282c")},($+le)/2+1.9,1.75,P-.06)}let ee=-1.6,ce=36.2;m(ee,ee+2.8,0,.16,ce,ce+2.6,"#67625a"),m(ee+.08,ee+2.72,.16,1.05,ce+.08,ce+2.52,"#9c9686"),m(ee+.08,ee+2.72,2.25,2.55,ce+.08,ce+2.52,"#9c9686"),m(ee-.2,ee+3,2.55,2.68,ce-.25,ce+2.85,"#8a2a1e");for(let T of[ee+.08,ee+1.36,ee+2.62])m(T,T+.1,1.05,2.25,ce+.08,ce+.18,"#9c9686");m(ee+.14,ee+2.66,1.05,2.25,ce+.12,ce+2.48,"#1a1d1f",h),g([-3.2,0,37],[-3.2,1.05,37],.11,"#c9921f",10);for(let T=0;T<9;T++)g([-3.2-T*.75,1,37],[-3.95-T*.75,1,37],.045,T%2?"#a52a1c":"#e9e4d8",8);g([-9.9,0,37],[-9.9,.95,37],.05,L);for(let[T,$]of[[-24,39.6],[-13,39.6],[4,39.6],[17,39.6],[30,39.6],[-34,55.2],[-6,55.2],[22,55.2]]){let le=$<45?1:-1;g([T,0,$],[T,7.2,$],.085,"#3c4448",8,.05),g([T,7.1,$],[T,7.5,$+le*1.5],.04,"#3c4448",6),m(T-.14,T+.14,7.42,7.54,$+le*1.35,$+le*2,"#3c4448"),b(T,7.38,$+le*1.7)}}let O=(ue,xe,B)=>{g([ue,0,xe],[ue+.5,B*.72,xe],.2,"#4b3a2c",7,.13);for(let ee=0;ee<4;ee++){let ce=ee*1.57+A();g([ue+.5,B*.68,xe],[ue+.5+Math.cos(ce)*1.7,B*.9,xe+Math.sin(ce)*1.5],.07,"#4b3a2c",5,.04)}for(let ee=0;ee<34;ee++){let ce=.45+A()*.65,T=new kn(ce,1),$=T.attributes.position,le=T.attributes.normal;for(let H=0;H<$.count;H++){let j=Math.round($.getX(H)/ce*9),he=Math.round($.getY(H)/ce*9),_=Math.round($.getZ(H)/ce*9),I=.72+.5*Math.abs(Math.sin(j*1.7+he*3.1+_*2.3+ee)),C=Math.hypot(j,he,_)||1;$.setXYZ(H,$.getX(H)*I,$.getY(H)*I*.55,$.getZ(H)*I),le.setXYZ(H,j/C,he/C+.25,_/C)}let q=A()*6.28,Q=Math.sqrt(A())*2.9;T.translate(ue+.5+Math.cos(q)*Q,B*.95+A()*.75-Q*.13,xe+Math.sin(q)*Q),f.push(x(T,["#2b361f","#38442a","#434c2c","#323c22"][A()*4|0]))}};a||(O(-29,58.6,9),O(-17.5,59,10.5),O(8.5,58.7,9.6),O(13.5,60,8.4),O(29,58.8,10.2),O(-44,59,9),O(44,59,9.6))}else{let O=H=>new Promise((j,he)=>new kt().load("quai/"+H+".webp?v=1",_=>{_.colorSpace=Nt,_.wrapS=Ht,_.anisotropy=4,j(_)},0,he)),[ue,xe]=await Promise.all([O("mur"),O("mur_r")]),B=160,ee=4.6,ce=[-11.4,-4.2],T=[];for(let[H,j,he]of[[-80,ce[0],0],[ce[1],80,0],[ce[0],ce[1],3.55]]){let _=new xt(j-H,ee-he);_.rotateY(Math.PI);let I=_.attributes.uv;_.translate((H+j)/2,(ee+he)/2,P);for(let C=0;C<I.count;C++)I.setXY(C,(-_.attributes.position.getX(C)+80)/18,_.attributes.position.getY(C)/ee);T.push(_)}let $=(H,j,he,_)=>{let I=new Tt(j-H,he,.3+P-_);I.translate((H+j)/2,he/2,(_+P+.3)/2);let C=I.attributes.uv,k=I.attributes.position;for(let W=0;W<C.count;W++)C.setXY(W,(k.getX(W)+k.getZ(W)*.6+H*2.7)/18,Math.min(.935,k.getY(W)/ee));T.push(I)};for(let H=-77;H<80;H+=7.6){let j=H+.6;j>ce[0]-.9&&j<ce[1]+.9||$(j-.32,j+.32,4.6,P-.22)}for(let H of ce)$(H-.32,H+.32,4.95,P-.26);let le=new _t({map:ue,normalMap:xe,normalScale:new Pe(1,1),roughness:.92});le.onBeforeCompile=H=>{H.uniforms.gra={value:s},H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(gra,wP.xy*.9).rgb;float ba=smoothstep(1.27,1.25,wP.y);vec3 c=mix(vec3(.30,.245,.18),vec3(.165,.072,.045),K.b);c=mix(c,vec3(.215,.19,.155),ba);if(wP.y>4.36)c=vec3(.21,.195,.17);c*=(.38+1.24*K.g)*(.78+.44*K2.r);c=mix(c,vec3(.055,.048,.038),K.r*.85);c*=.72+.28*smoothstep(0.,.5,wP.y);diffuseColor.rgb=c;"),e(H,t)};let q=new Ye(yt(T),le);u.add(q),m(-80,80,4.6,4.74,P-.12,P+.5,"#6e6658");for(let H=0;H<18;H++){let j=ce[0]+.32+H*(ce[1]-ce[0]-.64)/18,he=j+(ce[1]-ce[0]-.64)/18;m(j+.012,he-.012,.08,3.5,P+(H%2?.1:.13),P+.2,"#2c5a63")}for(let H of[.35,1.8,3.3])m(ce[0]+.32,ce[1]-.32,H-.07,H+.07,P+.03,P+.14,"#264d55");m((ce[0]+ce[1])/2-.04,(ce[0]+ce[1])/2+.04,.08,3.5,P,P+.14,"#1e3d44"),g([(ce[0]+ce[1])/2-.5,1.3,P-.02],[(ce[0]+ce[1])/2+.5,1.3,P-.02],.03,"#1b1d1f"),D(2.5,.8,(H,j,he)=>{H.fillStyle="#8a2a1e",H.fillRect(0,0,j,he),R(H,"QUAI 3",j/2,he*.53,120,"#f0e8d6")},(ce[0]+ce[1])/2,4.08,P-.03);for(let H of[-16.5,-1.2,6.4,14,21.6]){g([H,3.75,P],[H,3.95,P-.55],.025,"#24282a");let j=new $e(.06,.24,.2,14);j.translate(H,3.86,P-.6),f.push(x(j,"#24404a")),b(H,3.76,P-.6)}g([10.9,0,P-.09],[10.9,4.5,P-.09],.06,"#5d4a3a",8),g([-19,0,P-.09],[-19,4.5,P-.09],.06,"#5d4a3a",8);let Q=(H,j,he)=>{for(let _=0;_<he;_++){let I=_*.15,C=(A()-.5)*.08;for(let k=0;k<6;k++)m(H+C+k*.205,H+C+k*.205+.15,I+.12,I+.145,j,j+.8,"#8a6a45");for(let k of[0,.36,.7])m(H+C,H+C+1.18,I+.02,I+.12,j+k,j+k+.09,"#6f5435")}};Q(2.2,32.55,7),Q(3.6,32.5,4)}let se=n.clone();se.onBeforeCompile=n.onBeforeCompile;let z=new Ye(yt(f.length?f:[x(new Tt(.01,.01,.01),"#000")]),se);if(z.castShadow=z.receiveShadow=!0,u.add(z),h.length){let O=new _t({color:"#0c1114",roughness:.12,emissive:"#ffb060",emissiveIntensity:.05});O.onBeforeCompile=ue=>e(ue,t),u.add(new Ye(yt(h),O))}if(p.length){let O=p.map(([ue,xe,B])=>{let ee=new kn(i==="a"?.16:.1,1);return ee.scale(1,.45,1),ee.translate(ue,xe,B),x((ee.index,ee),"#ffffff")});u.add(new Ye(yt(O),new jt({color:new Xe(6,3.6,1.5)})))}return u.children.forEach(O=>{O.material.isMeshStandardMaterial&&O!==J&&(O.receiveShadow=!0)}),J.renderOrder=2,u}var ut=33.6,Dn=[-11.2,-3.6];async function wf({leger:i,cube:e,usure:t,grain:n}){let r=new Mt,s=[],o=[],c=new Xe,a=5,l=()=>(a=a*16807%2147483647)/2147483647,u=(U,V,G=0)=>{let re=U.attributes.position.count,J=new Float32Array(re*4);c.set(V);for(let se=0;se<re;se++)J.set([c.r,c.g,c.b,G],se*4);return U.setAttribute("peint",new Qe(J,4)),U.deleteAttribute("uv"),U.index?U.toNonIndexed():U},f=(U,V,G,re,J,se,z,O=0)=>{let ue=new Tt(V-U,re-G,se-J);ue.translate((U+V)/2,(G+re)/2,(J+se)/2),s.push(u(ue,z,O))},h=new Pt,d=new ne(0,1,0),v=(U,V,G,re,J=6,se=0)=>{let z=new ne(...U),O=new ne(...V).sub(z),ue=O.length(),xe=new $e(G,G,ue,J,1);xe.applyQuaternion(h.setFromUnitVectors(d,O.normalize())),xe.translate((U[0]+V[0])/2,(U[1]+V[1])/2,(U[2]+V[2])/2),s.push(u(xe,re,se))},A=U=>new Promise((V,G)=>new kt().load("quai/"+U+".webp?v=1",re=>{re.colorSpace=Nt,re.wrapS=Ht,re.anisotropy=4,V(re)},0,G)),[x,m]=await Promise.all([A("mur"),A("mur_r")]),M=(U,V,G,re,J,se,z,O=0,ue=.018)=>{let xe=V-U,B=re-G,ee=se-J,ce=[],T=[],$=[],le=(he,_,I,C,k,W,E)=>{let ve=ce.length/3;for(let[Ce,_e]of[[0,0],[1,0],[1,1],[0,1]])ce.push(he[0]+_[0]*C*Ce+I[0]*k*_e,he[1]+_[1]*C*Ce+I[1]*k*_e,he[2]+_[2]*C*Ce+I[2]*k*_e),T.push(W+C*Ce/18,E+k*_e/4.6);$.push(ve,ve+1,ve+2,ve,ve+2,ve+3)},q=O*.42/4.6+5e-4,Q=ue;le([V-Q,G,J],[-1,0,0],[0,1,0],xe-2*Q,B-Q,z,q),le([U+Q,G,se],[1,0,0],[0,1,0],xe-2*Q,B-Q,z+.21,q),le([U,G,J+Q],[0,0,1],[0,1,0],ee-2*Q,B-Q,z+.37,q),le([V,G,se-Q],[0,0,-1],[0,1,0],ee-2*Q,B-Q,z+.55,q),le([V-Q,re,J+Q],[-1,0,0],[0,0,1],xe-2*Q,ee-2*Q,z+.1,q+.006);let H=(he,_,I,C)=>{let k=ce.length/3;for(let W of[he,_,I,C])ce.push(...W),T.push(z+(W[0]+W[2])/18,q+Math.min(.08,(W[1]-G)/4.6));$.push(k,k+1,k+2,k,k+2,k+3)};H([V-Q,re-Q,J],[U+Q,re-Q,J],[U+Q,re,J+Q],[V-Q,re,J+Q]),H([U+Q,G,J],[U,G,J+Q],[U,re-Q,J+Q],[U+Q,re-Q,J]),H([V,G,J+Q],[V-Q,G,J],[V-Q,re-Q,J],[V,re-Q,J+Q]),H([U,re-Q,se-Q],[U,re-Q,J+Q],[U+Q,re,J+Q],[U+Q,re,se-Q]),H([V,re-Q,J+Q],[V,re-Q,se-Q],[V-Q,re,se-Q],[V-Q,re,J+Q]);let j=new ct;j.setAttribute("position",new Qe(new Float32Array(ce),3)),j.setAttribute("uv",new Qe(new Float32Array(T),2)),j.setIndex($),j.computeVertexNormals(),o.push(j)},w=new _t({map:x,normalMap:m,normalScale:new Pe(1.2,1.2),side:Yt,roughness:.94});w.onBeforeCompile=U=>{U.uniforms.gra={value:n},U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb;vec2 g=vec2(wP.x+wP.z*.7,wP.y+wP.z*.3);vec3 A=texture2D(gra,g*1.4).rgb,B=texture2D(gra,g*.21+.3).rgb;vec3 c=mix(vec3(.165,.150,.128),vec3(.125,.118,.108),B.r);c*=(.30+1.4*K.g)*(.55+.9*A.r);
float bas=smoothstep(.55,.0,wP.y+.25*(B.r-.5)),hau=smoothstep(.15,.75,B.g*.5+A.r*.5);c=mix(c,c*vec3(.34,.33,.27),bas*.85);c=mix(c,vec3(.050,.056,.026)*(.5+A.r),bas*smoothstep(.45,.7,B.r)*.7);c=mix(c,c*.55,K.r*.5);diffuseColor.rgb=c;`),i(U,e)};let g=[[Dn[0]-.62,Dn[0]],[Dn[1],Dn[1]+.62]];g.forEach(([U,V],G)=>{f(U+.02,V-.02,.3,3.2,ut-.292,ut+.292,"#2e2a24"),M(U-.06,V+.06,0,.34,ut-.38,ut+.38,.11+G*.3,0,.03);{let re=G?[.44,.36,.41,.35,.45,.38,.41]:[.38,.45,.36,.43,.37,.44,.37],J=.34;re.forEach((se,z)=>{let O=()=>l()*.018;M(U+O(),V-O(),J,J+se-.004-l()*.006,ut-.31+O(),ut+.31-O(),.07+z*.173+G*.41,z%3,.012+l()*.022),J+=se})}M(U-.09,V+.09,3.14,3.27,ut-.41,ut+.41,.5+G*.2,1,.03),M(U+.03,V-.03,3.27,3.36,ut-.28,ut+.28,.8+G*.1,2,.04)});let D=[[-46,g[0][0]],[g[1][1],46]];for(let[U,V]of D){f(U,V,.02,.45,ut-.13,ut+.13,"#2e2a24");let G=Math.round((V-U)/1.5);for(let J=0;J<G;J++){let se=U+(V-U)*J/G;M(se+.003,se+(V-U)/G-.003,0,.36,ut-.15+(l()-.5)*.008,ut+.15,l()*4,l()*3|0,.014)}let re=Math.round((V-U)/1.1);for(let J=0;J<re;J++){let se=U+(V-U)*J/re;M(se+.003,se+(V-U)/re-.003,.36,.47,ut-.2+(l()-.5)*.008,ut+.2,l()*4,l()*3|0,.022)}}let R=new Ye(yt(o),w);r.add(R);let p="#59626a",b="#043650",L="#14181a",P=(U,V)=>{let G=new xt(V-U,2.42,Math.ceil((V-U)/.65),4),re=G.attributes.position,J=G.attributes.uv,se=V-U;for(let z=0;z<re.count;z++){let O=re.getX(z)+(U+V)/2,ue=re.getY(z)+1.7,xe=O*1.31%1,B=Math.sin(Math.PI*(ue-.49)/2.42)*(.035+.03*Math.sin(O*.83)+.02*Math.sin(O*2.1));J.setXY(z,O,ue+.012*Math.sin(O*1.3)),re.setXYZ(z,O,ue,ut+B)}return G.computeVertexNormals(),G},X=[];for(let[U,V]of D){let G=Math.round((V-U)/2.6),re=(V-U-.1)/G;for(let J=0;J<=G;J++){let se=U+.05+re*J,z=(l()-.5)*.02;v([se,.44,ut-.02],[se+z,2.93,ut-.02],.032,p,10),v([se+z,2.92,ut-.02],[se+z,3.28,ut-.3],.02,p,8);let O=new Ft(.034,10,6);O.translate(se+z,2.935,ut-.02),s.push(u(O,p)),f(se-.07,se+.07,.47,.485,ut-.1,ut+.08,p);for(let ue of[.62,1.15,1.7,2.25,2.8])f(se-.037,se+.037,ue-.012,ue+.012,ut-.057,ut+.02,"#747d84");J%4===2&&v([se,2.5,ut],[se+1.05,.5,ut+.02],.02,p,8)}for(let J of[.56,1.7,2.86])v([U,J,ut+.012],[V,J,ut+.012],.0065,"#7c858b",5);for(let J of[.18,.58,.98]){let se=2.92+.36*J,z=ut-.02-.28*J;for(let O=0;O<G;O++){let ue=U+.05+re*O;for(let xe=0;xe<4;xe++){let B=ee=>-.2*ee*(1-ee);v([ue+re*xe/4,se+B(xe/4),z],[ue+re*(xe+1)/4,se+B((xe+1)/4),z],.0045,"#6a7076",4)}if(Math.abs(ue)<24)for(let xe=0;xe<12;xe++){let B=(xe+.5)/12,ee=ue+re*B,ce=se-.05*4*B*(1-B);v([ee-.018,ce-.022,z],[ee+.018,ce+.022,z],.0028,"#6a7076",3),v([ee+.016,ce-.018,z-.014],[ee-.016,ce+.018,z+.014],.0028,"#6a7076",3)}}}X.push(P(U+.02,V-.02))}let oe=new _t({color:"#656e75",roughness:.5,transparent:!0,side:Yt,depthWrite:!1});oe.onBeforeCompile=U=>{U.uniforms.usu={value:t},U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;uniform sampler2D usu;`).replace("#include <color_fragment>",`// fil losange de 5 cm : deux brins qui passent l'un sur l'autre ; au loin il devient un simple voile
vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.0735,w=max(fwidth(k),vec2(1e-4));vec2 c=abs(fract(k)-.5);float e=.040;vec2 l=clamp((e-(.5-c))/w+.5,0.,1.)*min(vec2(1.),1.);vec2 loin=vec2(2.*e);l=mix(l,loin,smoothstep(.30,.75,w));float a=1.-(1.-l.x)*(1.-l.y);if(a<.01)discard;
vec3 R=texture2D(usu,uG*vec2(.05,.16)).rgb;vec2 s=(fract(k)-.5);float cr=clamp(1.-(.5-max(c.x,c.y))/e,0.,1.);diffuseColor.rgb*=mix(1.,.45+.9*cr,1.-smoothstep(.2,.5,w.x));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.045,.020),clamp(R.r*1.1+smoothstep(.95,.55,uG.y)*.5*R.g,0.,1.));diffuseColor.a=a;`),i(U,e)};let te=new Ye(yt(X),oe);te.renderOrder=20,r.add(te);{let U=Dn[0]+.06,V=Dn[1]-.06,G=ut-.02,re=.16,J=2.72;f(U-7,V,0,.022,G-.03,G+.03,"#3a3330"),f(U,V,re,re+.14,G-.05,G+.05,b,1),f(U,V,J-.08,J,G-.04,G+.04,b,1),f(U,V,1.18,1.24,G-.03,G+.03,b,1);for(let z of[U,U+(V-U)/3,U+(V-U)*2/3,V-.08])f(z,z+.08,re+.14,J-.08,G-.04,G+.04,b,1);let se=Math.round((V-U)/.125);for(let z=1;z<se;z++){let O=U+.04+(V-U-.08)*z/se;f(O-.011,O+.011,re+.14,J+.17,G-.011,G+.011,b,1);let ue=new $e(.001,.0165,.08,4);ue.rotateY(Math.PI/4),ue.translate(O,J+.21,G),s.push(u(ue,b,1))}for(let z=0;z<3;z++){let O=U+(V-U)*z/3+.08,ue=U+(V-U)*(z+1)/3;v([O,re+.14,G+.035],[ue,1.18,G+.035],.014,b,6,1)}for(let z of[U+.9,V-.9]){let O=new $e(.085,.085,.05,20);O.rotateX(Math.PI/2),O.translate(z,.105,G),s.push(u(O,L)),f(z-.13,z+.13,.13,.2,G-.045,G+.045,b,1)}f(V-.3,V-.06,1.02,1.4,G-.07,G+.07,"#20282c",1),v([V-.2,1.28,G-.07],[V-.2,1.28,G-.13],.011,"#8a8f92",8),v([V-.2,1.28,G-.125],[V-.33,1.28,G-.125],.011,"#8a8f92",8);for(let z of[2.45])f(Dn[1]-.02,Dn[1]+0,z-.2,z+.2,G-.1,G+.1,p);for(let[z,O]of g){let ue=(z+O)/2;v([ue,2.62,ut-.31],[ue,2.62,ut-.47],.016,L,8),f(ue-.03,ue+.03,2.54,2.7,ut-.325,ut-.305,L);let xe=new $e(.03,.15,.11,18);xe.translate(ue,2.66,ut-.5),s.push(u(xe,L))}}let ae=new _t({roughness:.5});ae.onBeforeCompile=U=>{U.uniforms.usu={value:t},U.uniforms.gra={value:n},U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>",`vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,B=texture2D(gra,u*.43+.2).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.8+.4*A.r);
float ec=smoothstep(.60,.66,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y)),ha=smoothstep(.53,.60,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y));vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r)*(.7+.6*B.g);c=mix(c,c*1.5+.03,(ha-ec)*vC.a*.8);float r=mix(smoothstep(.35,.9,R.r+.35*smoothstep(.8,.1,wP.y)*A.r)*.75,ec,vC.a);c=mix(c,ro,r);rgM=mix(mix(.48,.85,vC.a)+.2*(A.r-.5),.93,r);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(U,e)};let F=new Ye(yt(s),ae);r.add(F);try{await document.fonts.load("700 40px Oswald")}catch{}let Y=(U,V,G,re,J,se)=>{let z=document.createElement("canvas");z.width=640,z.height=Math.round(640*V/U);let O=z.getContext("2d"),ue=z.width,xe=z.height;se(O,ue,xe);let B=3,ee=()=>(B=B*16807%2147483647)/2147483647;for(let le=0;le<46;le++){let q=ee()*ue,Q=20+ee()*xe*.5,H=O.createLinearGradient(0,0,0,Q);H.addColorStop(0,`rgba(60,38,22,${.05+.14*ee()})`),H.addColorStop(1,"rgba(60,38,22,0)"),O.save(),O.translate(q,ee()<.6?0:ee()*xe*.6),O.fillStyle=H,O.fillRect(0,0,1+ee()*5,Q),O.restore()}for(let[le,q]of[[22,22],[ue-22,22],[22,xe-22],[ue-22,xe-22]]){let Q=O.createRadialGradient(le,q+4,3,le,q+6,26);Q.addColorStop(0,"rgba(74,30,12,.95)"),Q.addColorStop(1,"rgba(74,30,12,0)"),O.fillStyle=Q,O.fillRect(le-28,q-22,56,60),O.fillStyle="#4a4f52",O.beginPath(),O.arc(le,q,8,0,7),O.fill()}for(let le=0;le<9;le++){let q=ee()<.5?ee()*14:ue-ee()*14,Q=ee()*xe;O.fillStyle="#3b2115",O.beginPath(),O.ellipse(q,Q,3+ee()*9,2+ee()*7,ee()*3,0,7),O.fill()}let ce=new gn(z);ce.colorSpace=wt,ce.anisotropy=8;let T=new _t({map:ce,color:"#8c8c8c",roughness:.8});T.onBeforeCompile=le=>i(le,e);let $=new Ye(new xt(U,V),T);$.rotation.y=Math.PI,$.position.set(G,re,J),$.receiveShadow=!0,r.add($)},Z=(U,V,G,re,J,se,z=2)=>{U.fillStyle=se,U.font=`700 ${J}px Oswald`,U.letterSpacing=z+"px",U.textAlign="center",U.textBaseline="middle",U.fillText(V,G+z/2,re)};Y(1.35,.9,(Dn[0]+Dn[1])/2,1.82,ut-.075,(U,V,G)=>{U.fillStyle="#d9d3c2",U.fillRect(0,0,V,G),U.fillStyle="#7c2018",U.fillRect(0,0,V,G*.4),U.strokeStyle="#22282c",U.lineWidth=7,U.strokeRect(9,9,V-18,G-18),Z(U,"QUAI 3",V/2,G*.22,128,"#ece5d3",6),Z(U,"ACC\xC8S R\xC9SERV\xC9",V/2,G*.56,70,"#22282c",3),Z(U,"AUX DOCKERS",V/2,G*.79,70,"#22282c",3)}),Y(.46,.46,g[1][0]+.31,1.72,ut-.322,(U,V,G)=>{U.fillStyle="#b7862a",U.fillRect(0,0,V,G),U.strokeStyle="#1c1e1f",U.lineWidth=18,U.strokeRect(20,20,V-40,G-40),Z(U,"DANGER",V/2,G*.27,128,"#1c1e1f",4),Z(U,"ENGINS EN",V/2,G*.55,92,"#1c1e1f",3),Z(U,"MAN\u0152UVRE",V/2,G*.76,92,"#1c1e1f",3)});{let U=g.map(([V,G])=>{let re=new Ft(.052,12,8);return re.translate((V+G)/2,2.575,ut-.5),re});r.add(new Ye(yt(U),new jt({color:new Xe(7,4.2,1.8)})))}{let U=new xt(92,.9);U.rotateX(-Math.PI/2),U.translate(0,.012,ut-.42);let V=new jt({color:"#0c0906",transparent:!0,depthWrite:!1});V.onBeforeCompile=re=>{re.vertexShader=re.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),re.fragmentShader=re.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <color_fragment>",`float d=${(ut-.15).toFixed(2)}-wP.z;diffuseColor.a=.62*exp(-max(d,0.)*7.)*mix(1.,.25,step(${Dn[0].toFixed(2)},wP.x)*step(wP.x,${Dn[1].toFixed(2)}));`)};let G=new Ye(U,V);G.renderOrder=12,r.add(G)}return R.castShadow=R.receiveShadow=F.castShadow=F.receiveShadow=te.receiveShadow=!0,r}var ac=[[-45.5,1],[-29.5,1],[-13.5,1],[2.5,1],[18.5,1],[34.5,1],[-37.5,-1],[-21.5,-1],[-5.5,-1],[10.5,-1],[26.5,-1],[42.5,-1]],cc=33.75,hx=38.9,ti=39.2,Yr=55.4,lc=6.9,Af=i=>i>0?38.35:56.15,Tf=1.75;async function Ef({leger:i,cube:e,brume:t,usure:n,grain:r}){let s=new Mt,o=[],c=[],a=new Xe,l=17,u=()=>(l=l*16807%2147483647)/2147483647,f=(F,Y,Z=0)=>{let U=F.attributes.position.count,V=new Float32Array(U*4);a.set(Y);for(let G=0;G<U;G++)V.set([a.r,a.g,a.b,Z],G*4);return F.setAttribute("peint",new Qe(V,4)),F.deleteAttribute("uv"),F.index?F.toNonIndexed():F},h=(F,Y,Z,U,V,G,re,J=0,se=o)=>{let z=new Tt(Y-F,U-Z,G-V);z.translate((F+Y)/2,(Z+U)/2,(V+G)/2),se.push(f(z,re,J))},d=new Pt,v=new ne(0,1,0),A=(F,Y,Z,U,V=8,G=0,re=Z)=>{let J=new ne(...F),se=new ne(...Y).sub(J),z=se.length(),O=new $e(re,Z,z,V,1);O.applyQuaternion(d.setFromUnitVectors(v,se.normalize())),O.translate((F[0]+Y[0])/2,(F[1]+Y[1])/2,(F[2]+Y[2])/2),o.push(f(O,U,G))},x=await new Promise((F,Y)=>new kt().load("quai/route.webp?v=1",Z=>{Z.colorSpace=Nt,Z.wrapS=Z.wrapT=Ht,Z.anisotropy=4,F(Z)},0,Y)),m=new xt(900,110);m.rotateX(-Math.PI/2),m.translate(0,0,cc+55);let M=new _t({map:r,roughness:.9});M.onBeforeCompile=F=>{F.uniforms.rou={value:x},F.uniforms.lam={value:ac.map(([Y,Z])=>new Pe(Y,Af(Z)+Z*Tf))},F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D rou;uniform vec2 lam[${ac.length}];float rgS;vec3 nS;float hr(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`float x=wP.x,z=wP.z,D=length(vViewPosition),pr=1.-smoothstep(16.,34.,D);vec2 w=fwidth(wP.xz)+.002;
vec3 A=texture2D(map,wP.xz*.9).rgb,B=texture2D(map,wP.xz*.083+.3).rgb,R=texture2D(rou,wP.xz/14.).rgb,R2=texture2D(rou,wP.xz/53.+.37).rgb;A=mix(vec3(.5),A,pr);
float ro=smoothstep(${ti.toFixed(2)},${ti.toFixed(2)}+w.y,z)*smoothstep(${Yr.toFixed(2)}+w.y,${Yr.toFixed(2)},z),en=smoothstep(.06,-.06,abs(x+7.4)-4.2)*step(z,${ti.toFixed(2)});
// chaussee : enrobe use, plus clair dans les traces de roues, fissures et joints de goudron
float zc=z-${((ti+Yr)/2).toFixed(2)},vo=abs(abs(zc)-3.9),pn=exp(-pow((vo-.85)/.34,2.));vec3 c=vec3(.040,.039,.040)*(.45+1.1*R.r)*(.62+.76*A.r)*(.75+.5*R2.r);c=mix(c,c*1.45+.006,pn*.55);c*=1.-.30*exp(-vo*vo*6.)*R2.r;
float gou=R.g,fis=R.b*pr;c=mix(c,vec3(.010),gou*.85);c*=1.-.72*fis;float rg=mix(.90,.52,gou);
// caniveau sale et marquages uses
float cnv=exp(-max(0.,z-${ti.toFixed(2)})*3.2)+exp(-max(0.,${Yr.toFixed(2)}-z)*3.2);c=mix(c,vec3(.048,.040,.030)*(.5+A.r),clamp(cnv,0.,1.)*.7);
#define TR(a,l,e) (smoothstep((l)+(e),(l)-(e),abs(a)))
float ma=TR(zc,.06,w.y*.6)*TR(abs(fract(x/9.)-.5)*9.,1.5,w.x)+TR(abs(zc)-7.35,.055,w.y*.6);float pas=step(3.3,x)*step(x,7.9);ma=mix(ma,TR(abs(fract((zc+.05)/1.)-.5)*1.,.25,w.y*.6)*step(abs(zc),7.),pas);
float us=smoothstep(.30,.62,A.r*.45+B.r*.35+R.r*.25-.22*pn+.06);c=mix(c,vec3(.34,.325,.29)*(.65+.6*A.r),clamp(ma,0.,1.)*us*(1.-.6*gou)*(1.-.5*fis));
// trottoir : dalles de beton 1,2 m x 0,9 m, joints, entree d'engins en enrobe
vec2 d=vec2(x/1.2+.5*mod(floor(z/.9),2.),z/.9),f=(abs(fract(d)-.5)-.5)*vec2(1.2,.9);vec2 jw=w*.7;float jo=max(smoothstep(-.011-jw.x,-.006,f.x)*min(1.,.02/w.x),smoothstep(-.011-jw.y,-.006,f.y)*min(1.,.02/w.y));float hd=hr(floor(d)+3.);
vec3 t=vec3(.135,.125,.110)*(.72+.42*hd)*(.55+.9*A.r)*(.70+.6*B.r);t=mix(t,t*.5,smoothstep(.56,.72,B.r*.6+R2.r*.4)*.6);t=mix(t,vec3(.022,.021,.014)*(.6+A.r),jo*.9);t*=1.-.45*R.b*pr*step(.7,hd);t=mix(t,vec3(.040,.046,.020)*(.5+A.r),smoothstep(.55,.0,z-${cc.toFixed(2)}+.5*(B.r-.5))*.8);
vec3 e=vec3(.046,.044,.043)*(.6+.8*A.r)*(.6+.8*R.r);e=mix(e,vec3(.30,.20,.05)*(.5+A.r),step(.5,fract((x+z)*.55))*smoothstep(1.,.9,(z-${(cc+.35).toFixed(2)})*1.9)*step(${(cc+.35).toFixed(2)},z)*us*.8);t=mix(t,e,en);
c=mix(t,c,ro);rgS=mix(.93,rg,ro);vec2 n=(A.gb-.5)*mix(.9,1.5,ro)*pr;n.y+=0.;nS=normalize(vec3(n.y,1.,n.x));diffuseColor.rgb=c;vec3 lu=vec3(0.);for(int i=0;i<${ac.length};i++){vec2 k=wP.xz-lam[i];float r2=dot(k,k);if(r2<90.)lu+=vec3(1.,.55,.22)*pow(${(lc*lc).toFixed(1)}/(r2+${(lc*lc).toFixed(1)}),2.)*(1.-r2/90.);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgS;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nS,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*lu*1.1;"),i(F,e),t(F,6e4)};let w=new Ye(m,M);s.add(w);let g="#4f4a42",D=(F,Y)=>{for(let Z=-90;Z<90;Z+=1){let U=F<45&&Z>-12&&Z<-3,V=U?.035:.15;if(Math.abs(Z)>46&&Z%2)continue;let G=Math.abs(Z)>46?2:1;h(Z+.004,Z+G-.004,-.02,V+(u()-.5)*.008,F+(u()-.5)*.012,Y,a.set(g).multiplyScalar(.8+.4*u()).getStyle())}};D(hx,ti),D(Yr,Yr+.3);let R=(F,Y,Z)=>{let U=new $e(Z,Z,.012,28);U.translate(F,.004,Y),o.push(f(U,"#1b1c1d"));let V=new $e(Z*.82,Z*.82,.004,28);V.translate(F,.012,Y),o.push(f(V,"#2c2e2f"));for(let G=-3;G<4;G++)h(F-Z*.72,F+Z*.72,.012,.018,Y+G*Z*.2-.012,Y+G*Z*.2+.012,"#1a1b1c")};R(-1.4,43.2,.36),R(12.2,50.8,.36),R(-17,45,.36);for(let F of[-2.2,15.5,-20.5]){h(F,F+.75,0,.01,ti+.02,ti+.4,"#151617");for(let Y=0;Y<9;Y++)h(F+.04+Y*.08,F+.065+Y*.08,.008,.02,ti+.05,ti+.37,"#2e3031")}let p="#1d3a36",b=[],L=[];ac.forEach(([F,Y])=>{let Z=Af(Y),U=0;A([F,U,Z],[F,U+.14,Z],.17,p,14,1,.15),A([F,.14,Z],[F,1.1,Z],.105,p,14,1,.098),A([F,1.1,Z],[F,1.16,Z],.115,p,14,1,.1),A([F,1.16,Z],[F,6.2,Z],.078,p,12,1,.05);for(let O of[2.9,6.1])A([F,O,Z],[F,O+.05,Z],.082,p,12,1);h(F-.055,F+.055,.42,.78,Z-.108*Y-.012,Z-.108*Y+.012,"#16302c",1);let V=new In([[0,6.15],[.02,6.75],[.28,7.22],[.85,7.38],[1.45,7.28]].map(([O,ue])=>new ne(F,ue,Z+Y*O))),G=new di(V,18,.036,8);o.push(f(G,p,1)),A([F,6.45,Z+Y*.03],[F,7.24,Z+Y*.62],.014,p,6,1);let re=Z+Y*Tf,J=new $e(.07,.23,.2,18);J.scale(.9,1,1.35),J.translate(F,7.24,re),o.push(f(J,p,1));let se=new $e(.24,.24,.03,18);se.scale(.9,1,1.35),se.translate(F,7.13,re),o.push(f(se,"#12211f",1));let z=new Ft(.17,16,8);z.scale(.9,.42,1.35),z.translate(F,7.11,re),L.push(z),b.push([F,7.08,re])});{let V="#625c4d",G="#0a3a52";h(-1.9-.12,.9+.12,0,.13,35-.12,37.3+.12,"#57524a"),h(-1.9,.9,.13,1.02,35,37.3,V,1),h(-1.9-.02,.9+.02,1,1.06,35-.03,37.3+.03,"#6e6858",1),h(-1.9-.015,.9+.015,.13,.36,35-.015,37.3+.015,G,1);for(let J of[-1.9,(-1.9+.9)/2-.035,.9-.07])for(let se of[35,37.3-.07])h(J,J+.07,1.06,2.3,se,se+.07,V,1);for(let J of[-1.9,.9-.07])h(J,J+.07,1.06,2.3,(35+37.3)/2-.035,(35+37.3)/2+.035,V,1);h(-1.9,.9,2.22,2.42,35,37.3,V,1),h(-1.9-.32,.9+.32,2.42,2.5,35-.34,37.3+.3,G,1),h(-1.9-.26,.9+.26,2.5,2.56,35-.28,37.3+.24,"#4b4a45");for(let J=0;J<14;J++)h(-1.9-.25+J*.245,-1.9-.2+J*.245,2.56,2.585,35-.28,37.3+.24,"#55534d");A([.9+.03,2.42,35-.04],[.9+.03,.15,35-.04],.028,"#4d5558"),h(-1.9+.35,-1.9+1,2.58,2.9,37.3-.9,37.3-.35,"#77776f"),h(-1.9+.02,.9-.02,1.03,2.24,37.3-.06,37.3-.04,"#6b6350"),h(-1.9+.08,.9-.08,1,1.05,35+.1,35+.62,"#4a3524"),h(-1.9+.5,-1.9+.92,1.05,1.36,35+.3,35+.34,"#15181a"),h(-1.9+.68,-1.9+.74,1.05,1.1,35+.28,35+.4,"#15181a"),h(.9-1,.9-.45,1.35,1.95,37.3-.075,37.3-.06,"#a8a08a"),h(-1.9+1.4,-1.9+1.85,1.02,1.62,35+1.3,35+1.36,"#3a2018");for(let[J,se,z,O]of[[-1.9+.07,.9-.07,35+.03,35+.036],[-1.9+.07,.9-.07,37.3-.036,37.3-.03]])h(J,se,1.06,2.22,z,O,"#ffffff",0,c);for(let J of[-1.9+.03,.9-.036])h(J,J+.006,1.06,2.22,35+.07,37.3-.07,"#ffffff",0,c);let re=new Ft(.07,10,6);re.scale(1.6,.5,1),re.translate((-1.9+.9)/2,2.18,(35+37.3)/2),L.push(re)}{h(-2.75-.19,-2.75+.19,0,.05,37.9-.19,37.9+.19,"#2b2e30"),h(-2.75-.15,-2.75+.15,.05,1.02,37.9-.13,37.9+.13,"#a3640e",1),h(-2.75-.17,-2.75+.17,1.02,1.06,37.9-.15,37.9+.15,"#1f2223"),h(-2.75-.11,-2.75+.11,.62,.8,37.9-.136,37.9-.13,"#1f2223"),h(-2.75-.06,-2.75+.62,.84,1,37.9-.21,37.9-.15,"#1f2223",1),h(-2.75+.42,-2.75+.78,.78,1.06,37.9-.24,37.9-.12,"#33383b",1);for(let U=0;U<16;U++)h(-2.75-.1-(U+1)*.5,-2.75-.1-U*.5,.87,.97,37.9-.2,37.9-.16,U%2?"#a39f92":"#7d160d",1);let Z=-2.75-8.2;A([Z,0,37.9-.18],[Z,.84,37.9-.18],.03,"#2b2e30");for(let U of[1,-1])A([Z,.84,37.9-.18],[Z,1,37.9-.18+U*.07],.014,"#2b2e30")}for(let F=-26;F<27;F+=1.9){if(F>-13&&F<-2.2||Math.abs(F-2.5)<.8||Math.abs(F+13.5)<.8||Math.abs(F-18.5)<.8)continue;A([F,0,38.62],[F,.86,38.62],.04,"#14191b",10,1),A([F,.86,38.62],[F,.9,38.62],.052,"#14191b",10,1);let Y=new Ft(.05,10,6);Y.translate(F,.92,38.62),o.push(f(Y,"#14191b",1)),A([F,.7,38.62],[F,.745,38.62],.042,"#8f8b80",10)}let P=new _t({roughness:.5});P.onBeforeCompile=F=>{F.uniforms.usu={value:n},F.uniforms.gra={value:r},F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>","vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.72+.56*A.r);float e=C.r*.66+A.r*.16+R.r*.3+.12*smoothstep(.9,.05,wP.y),ec=smoothstep(.70,.75,e)*vC.a;vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r);c=mix(c,ro,ec);c*=mix(.62,1.,smoothstep(0.,.35,wP.y));rgM=mix(mix(.85,.62,vC.a),.93,ec);diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(F,e),t(F,6e4)};let X=new Ye(yt(o),P);s.add(X);let oe=new _t({color:"#05090b",roughness:.06,transparent:!0,opacity:.34,depthWrite:!1});oe.onBeforeCompile=F=>i(F,e);let te=new Ye(yt(c),oe);te.renderOrder=15,s.add(te);let ae=F=>yt(F.map(Y=>(Y=Y.index?Y.toNonIndexed():Y,Y.deleteAttribute("uv"),Y)));s.add(new Ye(ae(L),new jt({color:new Xe(7,4.1,1.7)})));{let F=b.map(([U,V,G])=>{let re=new xt(2.6,2.6);return re.rotateY(Math.PI),re.translate(U,V,G-.25),re}),Y=new jt({color:new Xe(1,.5,.18),transparent:!0,depthWrite:!1,blending:$i,toneMapped:!1});Y.onBeforeCompile=U=>{U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=.34*pow(1.-r,2.6)+.25*exp(-r*r*90.);")};let Z=new Ye(yt(F),Y);Z.renderOrder=16,s.add(Z)}return w.receiveShadow=X.receiveShadow=X.castShadow=!0,s}var Zr=[[-45,59.4,0,1.02,.4],[-30.4,59.2,1,.94,2.1],[-15.6,59.5,2,1.06,.2],[1.6,59.2,0,.9,3.5],[16.8,59.5,1,1.04,5.2],[32.6,59.3,2,.96,2.6],[46,59.4,0,1,1.3]];async function Rf({mat:i,leger:e,cube:t,brume:n,grain:r,temps:s}){let o=new Mt,c=(g,D)=>new Promise((R,p)=>new kt().load("quai/"+g+".webp?v=2",b=>{b.colorSpace=wt,D&&(b.wrapS=b.wrapT=Qt),b.anisotropy=D?2:1,R(b)},0,p)),[a,l]=await Promise.all([c("aiguilles"),c("ecorce",1)]),u=new tn({map:l});u.onBeforeCompile=g=>{i(g,t),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float om;varying float oM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vec3(.40,.42,.43)*oM;`),n(g,6e4)};let f=new tn({map:a,alphaTest:.36,side:2});f.alphaToCoverage=!0,f.onBeforeCompile=g=>{i(g,t),g.uniforms.tps=s,g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float om;uniform float tps;varying float oM;varying vec3 nF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;vec3 imo=(instanceMatrix*vec4(position,1.)).xyz;float ph=imo.x*.35+imo.z*.5;transformed.x+=(sin(tps*.8+ph)*.05+sin(tps*2.1+ph*3.1)*.016)*smoothstep(4.,10.,position.y);transformed.y+=sin(tps*1.5+ph*2.3)*.018;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <map_fragment>","vec4 K=texture2D(map,vMapUv);vec2 tz=vMapUv*512.;float ni=max(0.,.5*log2(max(dot(dFdx(tz),dFdx(tz)),dot(dFdy(tz),dFdy(tz)))));diffuseColor.a=K.a*(1.+ni*.10);diffuseColor.rgb=K.rgb*vec3(.36,.56,.44)*mix(.22,1.05,oM*oM);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=K.rgb*vec3(.14,.17,.05)*oM*oM*.20;"),n(g,6e4)};let h=29,d=()=>(h=h*16807%2147483647)/2147483647,v=()=>d()*2-1,A=(g,D,R,p,b=1,L=.7)=>{let P=new In(g.map(re=>new ne(...re))),X=Math.max(4,g.length*3),oe=D>.12?11:6,te=[],ae=[],F=[],Y=[],Z=[],U=P.computeFrenetFrames(X,!1),V=P.getLength();for(let re=0;re<=X;re++){let J=re/X,se=P.getPointAt(J),z=(D+(R-D)*Math.pow(J,.8))*(1+(D>.2?.75*Math.exp(-J*16):0));for(let O=0;O<=oe;O++){let ue=O/oe*6.2832,xe=U.normals[re].clone().multiplyScalar(Math.cos(ue)).addScaledVector(U.binormals[re],Math.sin(ue)),B=D>.15?1+.05*Math.sin(ue*3+J*9)+.04*Math.sin(ue*5-J*13):1;te.push(se.x+xe.x*z*B,se.y+xe.y*z*B,se.z+xe.z*z*B),F.push(xe.x,xe.y,xe.z),ae.push(O/oe*Math.max(1,Math.round(D*6)),J*V*.42),Y.push(b+(L-b)*J)}}for(let re=0;re<X;re++)for(let J=0;J<oe;J++){let se=re*(oe+1)+J,z=se+oe+1;Z.push(se,se+1,z,z,se+1,z+1)}let G=new ct;G.setAttribute("position",new Qe(new Float32Array(te),3)),G.setAttribute("normal",new Qe(new Float32Array(F),3)),G.setAttribute("uv",new Qe(new Float32Array(ae),2)),G.setAttribute("om",new Qe(new Float32Array(Y),1)),G.setIndex(Z),p.push(G)},x=g=>{let D=[],R=[],p=[],b=[],L=[],P=[],X=[11.2,10,12.1][g],oe=[.9,-1.3,.5][g],te=X*.64,ae=[5.2,4.7,5.7][g],Y=[oe*1.15*.86,te,oe*.18];A([[0,-.1,0],[oe*.1,te*.25,.05],[oe*.46,te*.55,-.08],[oe*.8,te*.82,.1],Y],.3,.19,D,.75,.95);let Z=[],U=[5,4,6][g];for(let O=0;O<U;O++){let ue=O/U*6.283+d()*.6,xe=ae*(.38+.14*d()),B=[Y[0]+Math.cos(ue)*xe,X*.865+d()*.3,Y[2]+Math.sin(ue)*xe];A([[Y[0]+v()*.03,te-.35,Y[2]],[Y[0]+Math.cos(ue)*xe*.3,te+(B[1]-te)*.42,Y[2]+Math.sin(ue)*xe*.3],[Y[0]+Math.cos(ue)*xe*.68,te+(B[1]-te)*.8,Y[2]+Math.sin(ue)*xe*.68],B],.125,.055,D,.85,.5);for(let ee=0;ee<4;ee++){let ce=ue+(ee-1.5)*.42+v()*.15,T=ae*(.66+.24*d()),$=[Y[0]+Math.cos(ce)*T,X*.895+v()*.16-T/ae*.25,Y[2]+Math.sin(ce)*T];A([[Y[0]+Math.cos(ue)*xe*.62,te+(B[1]-te)*.74,Y[2]+Math.sin(ue)*xe*.62],[(B[0]+$[0])/2,(B[1]+$[1])/2-.12,(B[2]+$[2])/2],$],.05,.018,D,.55,.35),Z.push($)}Z.push(B)}let V=[];for(let O of Z)V.push([O[0],O[1]+.28,O[2],.85+d()*.35]);for(let O=0;O<30;O++){let ue=O*2.39996,xe=Math.sqrt((O+.5)/30)*ae*.86;V.push([Y[0]+Math.cos(ue)*xe+v()*.25,X-.25-xe/ae*(xe/ae)*.55+d()*.22,Y[2]+Math.sin(ue)*xe+v()*.25,.8+d()*.42])}let G=new ne,re=new ne,J=new ne,se=new ne;for(let[O,ue,xe,B]of V){let ee=Math.round(17*B);for(let ce=0;ce<ee;ce++){let T=1-1.62*(ce+.5)/ee,$=Math.sqrt(Math.max(0,1-T*T)),le=ce*2.39996+O*3;se.set(Math.cos(le)*$,T,Math.sin(le)*$);let q=O+se.x*B*.72,Q=ue+se.y*B*.4,H=xe+se.z*B*.72;J.copy(se),J.x+=v()*.5,J.y+=.25+v()*.4,J.z+=v()*.5,J.normalize(),G.set(v(),v()*.5,v()).cross(J).normalize(),re.copy(J).cross(G);let j=B*(.46+.2*d()),he=d()*4|0,_=he%2*.5+.004,I=(he>>1)*.5+.004,C=R.length/3,k=(q-Y[0])/ae,W=(H-Y[2])/ae,E=Math.min(1,Math.hypot(k,W)),ve=Math.min(1,Math.max(.05,.3+.52*se.y+.25*E+(Q-X*.93)*.22));for(let[Ce,_e]of[[-1,-1],[1,-1],[1,1],[-1,1]]){R.push(q+(G.x*Ce+re.x*_e)*j,Q+(G.y*Ce+re.y*_e)*j,H+(G.z*Ce+re.z*_e)*j);let ge=new ne(se.x*.8+k*.5+(G.x*Ce+re.x*_e)*.35,se.y*.75+.35+(G.y*Ce+re.y*_e)*.35,se.z*.8+W*.5+(G.z*Ce+re.z*_e)*.35).normalize();p.push(ge.x,ge.y,ge.z),b.push(_+(Ce+1)/2*.492,I+(_e+1)/2*.492),L.push(Math.min(1,Math.max(.03,ve+_e*.04)))}P.push(C,C+1,C+2,C,C+2,C+3)}}let z=new ct;return z.setAttribute("position",new Qe(new Float32Array(R),3)),z.setAttribute("normal",new Qe(new Float32Array(p),3)),z.setAttribute("uv",new Qe(new Float32Array(b),2)),z.setAttribute("om",new Qe(new Float32Array(L),1)),z.setIndex(P),[yt(D),z]},m=new at,M=new Pt,w=new ne(0,1,0);for(let g=0;g<3;g++){let D=Zr.filter(b=>b[2]===g),[R,p]=x(g);for(let[b,L]of[[R,u],[p,f]]){let P=new yn(b,L,D.length);D.forEach(([X,oe,,te,ae],F)=>{m.compose(new ne(X,0,oe),M.setFromAxisAngle(w,ae),new ne(te,te,te)),P.setMatrixAt(F,m)}),P.frustumCulled=!1,P.renderOrder=L===f?3:2,o.add(P)}}{let g=[];for(let[L,P]of Zr){let X=(oe,te,ae,F,Y)=>{let Z=new Tt(te-oe,Y,F-ae);Z.translate((oe+te)/2,Y/2,(ae+F)/2),g.push(Z)};for(let oe of[-1,1]){X(L-.85,L+.85,P+oe*.85-.05,P+oe*.85+.05,.03),X(L+oe*.85-.05,L+oe*.85+.05,P-.85,P+.85,.03);for(let te=0;te<5;te++)X(L+oe*(.38+te*.1)-.018,L+oe*(.38+te*.1)+.018,P-.8,P+.8,.022)}}let D=new _t({color:"#1c2022",roughness:.7});D.onBeforeCompile=L=>{e(L,t),n(L,6e4)},o.add(new Ye(yt(g),D));let R=Zr.map(([L,P,,X])=>{let oe=new xt(11*X,7);return oe.rotateX(-Math.PI/2),oe.translate(L+.8,.016,P+1.1),oe}),p=new jt({color:"#0a0805",transparent:!0,depthWrite:!1});p.onBeforeCompile=L=>{L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uO=uv*2.-1.;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <color_fragment>","float r=length(uO);if(r>1.)discard;diffuseColor.a=.42*smoothstep(1.,.1,r);")};let b=new Ye(yt(R),p);b.renderOrder=11,o.add(b)}return o}var fx=[[-20,0],[20,0],[-20,33],[20,33],[0,16]];function uc(i,e,t,n){let r=[];for(let a=0;a<e.length;a+=3){let l=e[a],u=e[a+1],f=e[a+2],h=i[u*3]-i[l*3],d=i[u*3+1]-i[l*3+1],v=i[u*3+2]-i[l*3+2],A=i[f*3]-i[l*3],x=i[f*3+1]-i[l*3+1],m=i[f*3+2]-i[l*3+2],M=d*m-v*x,w=v*A-h*m,g=h*x-d*A,D=(i[l*3]+i[u*3]+i[f*3])/3,R=(i[l*3+1]+i[u*3+1]+i[f*3+1])/3,p=(i[l*3+2]+i[u*3+2]+i[f*3+2])/3;if(!fx.some(([P,X])=>M*(P-D)+w*(1.7-R)+g*(X-p)>0))continue;let b=Math.max(i[l*3+2],i[u*3+2],i[f*3+2]),L=Math.max(i[l*3+1],i[u*3+1],i[f*3+1]);b>n&&(L-1.7)/b<=.14||r.push([l,u,f,p])}r.sort((a,l)=>a[3]-l[3]),e.length=0;for(let[a,l,u]of r)e.push(a,l,u);let s=new Int32Array(i.length/3).fill(-1),o=t.map(()=>[]),c=0;for(let a=0;a<e.length;a++){let l=e[a];s[l]<0&&(s[l]=c++,t.forEach(([u,f],h)=>{for(let d=0;d<f;d++)o[h].push(u[l*f+d])})),e[a]=s[l]}t.forEach(([a],l)=>{a.length=0;for(let u of o[l])a.push(u)})}function Jr(i){let e=i.geometry.index?i.geometry.toNonIndexed():i.geometry,t=e.attributes.position.array,n=t.length/9,r=[],s=[[-20,.3],[19.6,.3],[-20,32.6],[19.6,32.6]];for(let a=0;a<n;a++){let l=a*9,u=t[l+3]-t[l],f=t[l+4]-t[l+1],h=t[l+5]-t[l+2],d=t[l+6]-t[l],v=t[l+7]-t[l+1],A=t[l+8]-t[l+2],x=f*A-h*v,m=h*d-u*A,M=u*v-f*d,w=!1;for(let[g,D]of s)for(let R of[.3,1.72])if(x*(g-t[l])+m*(R-t[l+1])+M*(D-t[l+2])>0){w=!0;break}if(w){let g=(t[l]+t[l+3]+t[l+6])/3,D=(t[l+2]+t[l+5]+t[l+8])/3;r.push([a,Math.hypot(Math.max(0,-20-g,g-19.6),Math.max(0,-D,D-32.6))])}}r.sort((a,l)=>a[1]-l[1]);let o=e.clone();for(let a in e.attributes){let l=e.attributes[a],u=l.itemSize*3,f=new l.array.constructor(r.length*u);r.forEach(([h],d)=>f.set(l.array.subarray(h*u,h*u+u),d*u)),o.setAttribute(a,new l.constructor(f,l.itemSize))}let c=i.geometry;return i.geometry=o,o.boundingSphere=null,c.dispose(),[n,r.length]}var Cf=66;async function Pf({mat:i,cube:e,brume:t,grain:n}){let r=new Mt,s=97,o=()=>(s=s*16807%2147483647)/2147483647,c=()=>o()*2-1,a=B=>B[o()*B.length|0],l=new Xe,u=(B,ee=Qt,ce)=>new Promise((T,$)=>new kt().load(B,le=>{le.colorSpace=ce?wt:Nt,le.wrapS=le.wrapT=ee,le.anisotropy=2,T(le)},0,$)),[f,h]=await Promise.all([u("tex/tuiles.jpg",Qt,1),u("quai/mur.webp?v=1",Ht)]),d=[["BAR DES DOCKS","#6d1f17","#f0e2c0"],["\xC9PICERIE","#1f4a3a","#f0e2c0"],["H\xD4TEL DU BASSIN","#1d3350","#ead9b4"],["BOULANGERIE","#7a4a1c","#f6e8c8"],["CORDONNIER","#2d2a28","#e2c68a"],["COIFFEUR","#8a8272","#1d2a38"],["QUINCAILLERIE","#274a63","#f1e5c9"],["CHEZ LUCETTE","#5d2440","#f2e0c8"]];try{await document.fonts.load("700 40px Oswald")}catch{}let v=document.createElement("canvas");v.width=1024,v.height=512;{let B=v.getContext("2d");B.fillStyle="#777",B.fillRect(0,0,1024,512),d.forEach(([ee,ce,T],$)=>{let le=$%2*512,q=($>>1)*128;B.fillStyle=ce,B.fillRect(le,q,512,128),B.strokeStyle=T,B.globalAlpha=.5,B.lineWidth=4,B.strokeRect(le+12,q+12,488,104),B.globalAlpha=1,B.fillStyle=T,B.font="700 74px Oswald",B.letterSpacing="5px",B.textAlign="center",B.textBaseline="middle",B.fillText(ee,le+258,q+69,452);for(let Q=0;Q<26;Q++)B.fillStyle=`rgba(40,26,14,${.05+o()*.12})`,B.fillRect(le+o()*512,q+o()*60,1+o()*4,30+o()*70)})}let A=new gn(v);A.colorSpace=wt,A.anisotropy=4;let x=[],m=[],M=[],w=[],g=[],D=[],R=(B,ee,ce,T,$,le,q,Q,H=0)=>{let j=x.length/3;l.set(q),[B,ee,ce,T].forEach((he,_)=>{x.push(...he),m.push(...$),M.push(...le[_]),w.push(l.r,l.g,l.b),g.push(Q,H)}),D.push(j,j+1,j+2,j,j+2,j+3)},p=(B,ee,ce=0,T=0)=>[[ce,T],[ce+B,T],[ce+B,T+ee],[ce,T+ee]],b=(B,ee,ce,T,$,le,q,Q,H)=>R([ee,ce,$],[B,ce,$],[B,T,$],[ee,T,$],[0,0,-1],H||p(ee-B,T-ce,-ee,ce),le,q,Q),L=(B,ee,ce,T,$,le,q,Q,H=0,j)=>{b(B,ee,ce,T,$,q,Q,H,j);let he=le-$,_=T-ce;R([B,ce,$],[B,ce,le],[B,T,le],[B,T,$],[-1,0,0],p(he,_),q,Q,H),R([ee,ce,le],[ee,ce,$],[ee,T,$],[ee,T,le],[1,0,0],p(he,_),q,Q,H),R([ee,T,$],[B,T,$],[B,T,le],[ee,T,le],[0,1,0],p(ee-B,he),q,Q,H),R([B,ce,$],[ee,ce,$],[ee,ce,le],[B,ce,le],[0,-1,0],p(ee-B,he),q,Q,H)},P=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#786b58","#8f7740","#6b4a44"],X=["#3c4a48","#26382c","#4b4239","#2f4656","#5a5347","#3a2c22","#45564a"],oe="#756b5a",te="#14171a",ae="#4a5054",F=(B,ee,ce,T,$,le,q,Q)=>{let H=1+(o()*997|0),j=o();b(B-ce/2,B+ce/2,ee,ee+T,$-.012,"#ffffff",2,H,p(1,1));let he=.13,_=$-.055;L(B-ce/2-he,B-ce/2,ee-.02,ee+T+he,_,$,q,1),L(B+ce/2,B+ce/2+he,ee-.02,ee+T+he,_,$,q,1),L(B-ce/2,B+ce/2,ee+T,ee+T+he,_,$,q,1),L(B-ce/2-he-.06,B+ce/2+he+.06,ee-.11,ee-.02,$-.16,$,q,1),Q>1&&j>.5&&L(B-.14,B+.14,ee+T+.01,ee+T+he+.07,$-.1,$,q,1);let I=o(),C=ce/2;if(I<.52)for(let k of[-1,1]){let W=B+k*(ce/2+.05),E=B+k*(ce/2+.05+C),ve=o()<.25?.16:.03;R([Math.max(W,E),ee,$-.07-(E>W?ve:0)],[Math.min(W,E),ee,$-.07-(E>W?0:ve)],[Math.min(W,E),ee+T,$-.07-(E>W?0:ve)],[Math.max(W,E),ee+T,$-.07-(E>W?ve:0)],[k*.1*(ve>.1?2:0),0,-1],p(C,T),le,3,H),R([Math.max(W,E),ee,$-.06],[Math.max(W,E),ee,$-.06],[Math.max(W,E),ee+T,$-.06],[Math.max(W,E),ee+T,$-.06],[1,0,0],p(.04,T),le,3,H)}else if(I<.8)for(let k of[0,1])b(B-ce/2+k*C+.012,B-ce/2+(k+1)*C-.012,ee+.01,ee+T-.01,$-.045,le,3,H,p(C,T));else for(let k of[-1,1]){let W=B+k*ce/2,E=C*.55,ve=C*.84,Ce=[[W,$-.03],[W-k*E*.35,$-.03-ve]],_e=Ce[0][0]>Ce[1][0]?Ce:[Ce[1],Ce[0]];R([_e[0][0],ee,_e[0][1]],[_e[1][0],ee,_e[1][1]],[_e[1][0],ee+T,_e[1][1]],[_e[0][0],ee+T,_e[0][1]],[-k*.9,0,-.43],p(C,T),le,3,H)}},Y=(B,ee,ce,T,$)=>{for(let Q of[0,.1,.95])L(B,ee,ce+Q,ce+Q+(Q===.95?.045:.025),T-$-.025,T-$,te,4);let q=Math.round((ee-B)/.125);for(let Q=0;Q<=q;Q++){let H=B+(ee-B)*Q/q;b(H-.009,H+.009,ce,ce+.95,T-$-.012,te,4)}for(let Q of[B,ee])for(let H of[.1,.95])L(Q-.012,Q+.012,ce+H,ce+H+.03,T-$,T,te,4)},Z=(B,ee,ce,T,$,le)=>{let Q=ce-.62;R([ee,Q,T-1.25],[B,Q,T-1.25],[B,ce,T-.03],[ee,ce,T-.03],[0,.9,-.45],p(ee-B,1.3),$,10,le),b(B,ee,Q-.24,Q,T-1.25,$,10,le,p(ee-B,.24,0,1.3));for(let H of[B,ee])R([H,Q,T-1.25],[H,ce,T],[H,ce,T],[H,Q,T-.02],[H===B?-1:1,0,0],p(.1,.1),$,10,le)},U=["#8c8a82","#7a3a30","#3a5a78","#a08b56","#8f9a9c","#48604c"],V=0,G=[],re=(B,ee,ce)=>{let T=B+ee,$=Math.max(2,Math.round(ee/2.38)),le=ee/$,q=P[(ce*4+2)%9],Q=X[(ce*3+1)%7],H=o()<.35?"#8a7f6c":oe,j=Cf+(o()<.3?.12:0),he=[4.05,3.45,3.15,2.75],_=o()<.28?2:o()<.75?3:4,I=1+(o()*97|0),C=he[0],k=he.slice(1,1+Math.min(3,_)).reduce((_e,ge)=>_e+ge,he[0])+(_>3?2.5:0)+.35;if(b(B,T,0,k,j,q,0,I),R([B,0,j],[B,0,j+12],[B,k,j+12],[B,k,j],[-1,0,0],p(12,k),q,0,I),R([T,0,j+12],[T,0,j],[T,k,j],[T,k,j+12],[1,0,0],p(12,k),q,0,I),G.push([B,T,k]),L(B,T,0,.55,j-.05,j,"#4c463b",1),L(B,T,he[0]-.16,he[0],j-.1,j,H,1),o()<.45)for(let _e of[B+.02,T-.34])for(let ge=0;ge<(k-.7)/.42;ge++)L(_e+(ge%2?.06:0),_e+.32-(ge%2?0:.06),.56+ge*.42,.94+ge*.42,j-.035,j,H,1);for(let _e=1;_e<=_;_e++){let ge=_e>3?2.5:he[_e],Ae=_e===1?2.28:_e===2?1.95:_e===3?1.55:1.05,Ee=_e>3?.82:1.04,De=C+(_e===1?.42:_e===2?.72:_e===3?.66:.78),S=_e===1&&$>=3&&o()<.42;for(let y=0;y<$;y++){let K=B+le*(y+.5);if(F(K,De,Ee,Ae,j,Q,H,_e),(_e===1&&!S&&o()<.6||_e===2&&o()<.35)&&Y(K-.62,K+.62,De-.02,j,.2),_e>1&&o()<.1){let pe=a(["#8d8b84","#9a968c"]);L(K+.72,K+1.42,De-.15,De+.32,j-.32,j,pe,4)}if(_e>1&&_e<4&&o()<.11){let pe=De-.28;L(K-.95,K+.95,pe,pe+.012,j-.52,j-.505,"#55595c",4);for(let de=-.85;de<.7;){let Me=.28+o()*.4,be=.4+o()*.5;b(K+de,K+de+Me,pe-be,pe,j-.51,a(U),11,o()*50,p(Me,be)),de+=Me+.05+o()*.12}}}if(S){L(B+le*.28,T-le*.28,De-.2,De-.06,j-.78,j,H,1);for(let y=0;y<$;y++){let K=B+le*(y+.5);for(let pe of[-.42,.42])L(K+pe-.07,K+pe+.07,De-.52,De-.2,j-.52,j,H,1)}if(Y(B+le*.3,T-le*.3,De-.06,j,.74),o()<.8)for(let y=B+le*.5;y<T-le*.5;y+=.5+o()*1.4)L(y,y+.34,De-.06,De+.16,j-.66,j-.44,"#6a3722",1),L(y-.05,y+.39,De+.16,De+.42+o()*.22,j-.7,j-.4,"#2b3a1d",12)}C+=ge,_e<_&&o()<.6&&L(B,T,C-.06,C+.05,j-.06,j,H,1)}L(B,T,k-.38,k-.2,j-.2,j,"#8a5a42",6),L(B,T,k-.2,k,j-.4,j,"#8a5a42",6);let W=2.5,E=j-.55;R([T+.04,k+.02,E],[B-.04,k+.02,E],[B-.04,k+W,j+6],[T+.04,k+W,j+6],[0,.93,-.36],p(ee,6.9),"#ffffff",5,I),b(B-.04,T+.04,k-.02,k+.09,E,"#7a4330",6);for(let _e of[B,T])R(_e===B?[_e,k,j]:[_e,k,j+12],_e===B?[_e,k,j+12]:[_e,k,j],[_e,k+W,j+6],[_e,k+W,j+6],[_e===B?-1:1,0,0],p(3,1),q,0,I);if(L(B,T,k+.03,k+.12,E-.1,E-.01,ae,4),L(B+.1,B+.2,.5,k-.1,j-.17,j-.07,ae,4),o()<.85){let _e=B+ee*(.2+.6*o()),ge=k+W*.62,Ae=1.3+o()*.7;L(_e,_e+.95,ge,ge+Ae,j+4,j+4.6,"#7b5a48",0,I),L(_e-.06,_e+1.01,ge+Ae,ge+Ae+.1,j+3.94,j+4.66,oe,1);for(let Ee=0;Ee<3;Ee++)L(_e+.1+Ee*.28,_e+.28+Ee*.28,ge+Ae+.1,ge+Ae+.42,j+4.2,j+4.38,"#8a4a33",1)}if(o()<.7){let _e=B+ee*(.15+.7*o()),ge=k+W*.75,Ae=2.1+o();b(_e-.02,_e+.02,ge,ge+Ae,j+5,te,4),b(_e-.62,_e+.62,ge+Ae-.1,ge+Ae-.07,j+5,te,4);for(let Ee=0;Ee<6;Ee++)b(_e-.56+Ee*.22,_e-.545+Ee*.22,ge+Ae-.3+Ee*.012,ge+Ae+.12-Ee*.012,j+5,te,4)}let ve=o()<.55&&V<d.length,Ce=he[0]-.16;if(ve){let _e=V++,ge=d[_e][1],Ae=o()<.5?0:1,Ee=B+.28,De=T-.28;L(Ee,De,.12,Ce-.1,j-.14,j,ge,13,I);let S=Ae?Ee+.16:De-1.16;b(S,S+1,.16,2.72,j-.155,"#ffffff",9,I,p(1,1));let y=Ae?S+1.14:Ee+.16,K=Ae?De-.16:S-.14,pe=Math.max(1,Math.round((K-y)/1.9));for(let be=0;be<pe;be++){let me=y+(K-y)*be/pe+.04,Se=y+(K-y)*(be+1)/pe-.04;b(me,Se,.72,2.72,j-.155,"#ffffff",7,I+be,p(Se-me,2))}let de=Math.min(4.2,De-Ee-.5),Me=(Ee+De)/2;b(Me-de/2,Me+de/2,2.86,2.86+de*.18,j-.16,"#ffffff",8,0,(()=>{let be=_e%2*.5,me=1-((_e>>1)+1)*.25;return[[be,me],[be+.5,me],[be+.5,me+.25],[be,me+.25]]})()),o()<.72&&Z(y-.1,K+.1,2.86,j-.16,a(["#7a2018","#234a3c","#2a4460","#8a6a2a"]),I)}else for(let _e=0;_e<$;_e++){let ge=B+le*(_e+.5),Ae=o();if(_e===0||Ae<.18)L(ge-.66,ge+.66,.1,2.95,j-.06,j,H,1),b(ge-.52,ge+.52,.12,2.25,j-.07,a(["#323c36","#3f2e24","#2e3946","#4c2e28"]),13,I),b(ge-.52,ge+.52,2.3,2.82,j-.07,"#ffffff",2,1+(o()*997|0),p(1,.5));else if(Ae<.72){let Ee=Math.min(1,le/2-.14);L(ge-Ee-.1,ge+Ee+.1,.1,3.1,j-.05,j,H,1),b(ge-Ee,ge+Ee,.1,2.98,j-.06,a(["#5d605e","#4a5458","#6a6254","#3f4c44"]),14,1+(o()*97|0),p(Ee*2,2.9))}else{F(ge,1.25,.95,1.5,j,Q,H,1);for(let Ee=0;Ee<7;Ee++)b(ge-.42+Ee*.14-.01,ge-.42+Ee*.14+.01,1.27,2.73,j-.09,te,4)}}};{let B=-63,ee=0;for(;B<63;){let ce=o()<.68?6.9+o()*.9:o()<.6?9.3+o()*1.2:4.9+o()*.5;re(B,ce,ee++),B+=ce+.02}}let J=0,se=(B,ee,ce,T,$,le)=>{let q=l.set(P[(J++*4+1)%9]).multiplyScalar(.9+.25*o()).getStyle(),Q=1+(o()*97|0),H=B+ce,j=le+$;b(B,H,le,j,ee,q,20,Q,p(ce,$)),R([B,le,ee],[B,le,ee+T],[B,j,ee+T],[B,j,ee],[-1,0,0],p(T,$),q,20,Q+7),R([H,le,ee+T],[H,le,ee],[H,j,ee],[H,j,ee+T],[1,0,0],p(T,$),q,20,Q+3);let he=1.2+T*.11,_=ee+T/2;if(o()<.8){R([H+.2,j-.1,ee-.5],[B-.2,j-.1,ee-.5],[B-.2,j+he,_],[H+.2,j+he,_],[0,.95,-.31],p(ce,T*.55),"#ffffff",5,Q),b(B-.2,H+.2,j-.3,j-.08,ee-.45,"#7a4330",6);for(let I of[B,H])R(I===B?[I,j,ee]:[I,j,ee+T],I===B?[I,j,ee+T]:[I,j,ee],[I,j+he,_],[I,j+he,_],[I===B?-1:1,0,0],p(1,1),q,0,Q)}else L(B,H,j,j+.9,ee,ee+.25,q,0,Q),o()<.6&&L(B+ce*.3,B+ce*.55,j,j+2.5,ee+3,ee+6,q,0,Q);if(o()<.8){let I=B+ce*(.15+.6*o()),C=1.2+o();L(I,I+1,j+he*.5,j+he+C*.6,_-.8,_-.2,"#7b5a48",0,Q)}if(o()<.5){let I=B+ce*o();b(I-.03,I+.03,j+he*.7,j+he+2,_,te,4),b(I-.6,I+.6,j+he+1.8,j+he+1.86,_,te,4)}};for(let[B,ee,ce,T,$]of[[66,0,13,-92,-63],[66,0,13,63,92]]){let le=T;for(;le<$;){let q=7+o()*5;se(le,B,Math.min(q,$-le)-.03,12,ce*(.8+.35*o()),ee),le+=q}}for(let[B,ee,ce,T]of[[88,3,16.5,1],[112,8,16,1.05],[144,15,15,1.15],[184,24,14,1.3]]){let $=-118;for(;$<118;){let le=(7+o()*8)*T;o()>.05&&se($,B+o()*4,le-.05,11,ce*(.72+.5*o()),ee),$+=le}}uc(x,D,[[x,3],[m,3],[M,2],[w,3],[g,2]],80);let z=new ct;for(let[B,ee,ce]of[["position",x,3],["normal",m,3],["uv",M,2],["teinte",w,3],["genre",g,2]])z.setAttribute(B,new Qe(new Float32Array(ee),ce));z.setIndex(D);let O=Zr.map(([B,ee,ce,T])=>{let $=[11.2,10,12.1][ce]*T,le=(Cf-ee)/.9;return new At(B+le*.4+[.9,-1.3,.5][ce]*.9*T,$*.915-le*.15,[5.2,4.7,5.7][ce]*T*.93,B+le*.4)}),ue=new tn({map:f});ue.onBeforeCompile=B=>{Object.assign(B.uniforms,{mur:{value:h},gra:{value:n},ens:{value:A},omb:{value:O}}),B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute vec2 genre;varying vec3 vT,wP;flat varying vec2 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP;flat varying vec2 vG;uniform sampler2D mur,gra,ens;uniform vec4 omb[${Zr.length}];float rgF;vec3 feu;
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
diffuseColor.rgb=c;`).replace("float rgF;vec3 feu;","float rgF;vec3 feu;float ombre_=0.;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgF;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),i(B,e),B.fragmentShader=B.fragmentShader.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color*=1.-.86*ombre_;"),t(B,34e3,50)};let xe=new Ye(z,ue);return xe.renderOrder=5,r.add(xe),r.userData={tri:D.length/3},r}async function If({mat:i,cube:e,brume:t,grain:n}){let r=new Mt,s=61,o=()=>(s=s*16807%2147483647)/2147483647,c=()=>o()*2-1,a=new Xe,l=-62,u=312,f=(Y,Z)=>Math.sin(Y*.041+Z*.02)*3.1+Math.sin(Y*.093-Z*.07+1.3)*1.9+Math.sin(Y*.21+Z*.16)*.9+Math.sin(Y*.47-Z*.39)*.45,h=(Y,Z)=>{let U=(Y-l)/74,V=(Z-u)/66,G=(Y-165)/120,re=(Y+300)/130,J=(Z-330)/80,se=Math.max(0,(Z-195)/60);return(84*Math.exp(-(U*U+V*V)*.95)+46*Math.exp(-(G*G+J*J))+52*Math.exp(-(re*re+J*J))+f(Y,Z)*Math.min(1,se)+12)*Math.min(1,.25+se)},d=[],v=[],A=[],x=[],m=[],M=[],w=(Y,Z,U,V,G)=>{V&&Y.applyMatrix4(V);let re=d.length/3,J=Y.attributes.position,se=Y.attributes.normal,z=Y.attributes.uv;a.set(U);for(let O=0;O<J.count;O++){d.push(J.getX(O),J.getY(O),J.getZ(O)),v.push(se.getX(O),se.getY(O),se.getZ(O));let ue=z?z.getX(O):0,xe=z?z.getY(O):0;A.push(...G?G(ue,xe,O):[ue,xe]),x.push(a.r,a.g,a.b),m.push(Z)}if(Y.index)for(let O of Y.index.array)M.push(re+O);else for(let O=0;O<J.count;O++)M.push(re+O)};{let U=[],V=[];for(let re=0;re<=24;re++)for(let J=0;J<=110;J++){let se=J/110*2-1,z=l+40+Math.sign(se)*(Math.abs(se)*150+Math.pow(Math.abs(se),3)*330),O=196+Math.pow(re/24,1.1)*150;U.push(z,h(z,O),O)}for(let re=0;re<24;re++)for(let J=0;J<110;J++){let se=re*111+J,z=se+110+1;V.push(se,z,se+1,se+1,z,z+1)}let G=new ct;G.setAttribute("position",new Qe(new Float32Array(U),3)),G.setIndex(V),G.computeVertexNormals(),w(G,0,"#8d8674")}{let Z=[],U=[],V=re=>{let J=Math.abs(re);return 142+56*Math.exp(-Math.pow((re-210)/150,2))+66*Math.exp(-Math.pow((re+330)/170,2))-62*Math.exp(-Math.pow((re+70)/130,2))+15*Math.abs(Math.sin(re*.021+.4))+9*Math.abs(Math.sin(re*.057))+3*Math.sin(re*.16)+1.6*Math.sin(re*.41)-J*.02};for(let re=0;re<=170;re++){let J=-880+1760*re/170,se=V(J);for(let z=0;z<=5;z++){let O=z/5;Z.push(J+(O<1?Math.sin(J*.09+z*2.1)*9:0),se*Math.pow(O,.8)+(O>0&&O<1?Math.sin(J*.13+z*1.7)*5:0),520+O*85+Math.sin(J*.07+z)*9+Math.abs(Math.sin(J*.045+z*.5))*34*(1-O*.6))}}for(let re=0;re<170;re++)for(let J=0;J<5;J++){let se=re*6+J;U.push(se,se+1,se+6,se+6,se+1,se+7)}let G=new ct;G.setAttribute("position",new Qe(new Float32Array(Z),3)),G.setIndex(U),G.computeVertexNormals(),w(G.toNonIndexed(),1,"#a39c8c")}let g=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#8a8066"],D=new at;for(let Y=0;Y<620;Y++){let Z=205+Math.pow(o(),.8)*92,U=l+40+c()*(Z*.95),V=h(U,Z),G=Math.hypot((U-l)/46,(Z-u)/58);if(V<16||G<.72||o()<Math.max(0,(V-38)/46))continue;let re=6+o()*6,J=5.5+o()*6,se=7+o()*3;if((V+J+2-1.7)/Z<.165)continue;let z=c()*.35,O=g[o()*7|0];D.makeRotationY(z).setPosition(U,V-1.5,Z);let ue=new Tt(re,J+1.5,se);ue.translate(0,(J+1.5)/2,0);let xe=[se,se,re,re,re,re];w(ue,2,O,D.clone(),(ee,ce,T)=>[ee*xe[T>>2]/2.6,ce*(J+1.5)/3+(T>>2===2||T>>2===3?-9:0)]);let B=new $e(.01,1,1,4,1,!0);B.rotateY(Math.PI/4),B.scale(re*.76,1.8,se*.76),B.translate(0,J+2.3,0),w(B.toNonIndexed(),3,"#7a4634",D.clone())}for(let Y=0;Y<520;Y++){let Z=o()*6.283,U=Math.sqrt(o()),V=l+Math.cos(Z)*U*96,G=u-18+Math.sin(Z)*U*72,re=h(V,G);if(G<206||Math.hypot((V-l)/30,(G-u)/20)<1||G>u+22)continue;let J=(o()<.35?2.6:1.3)*(.7+.6*o());if((re+J*2-1.7)/G<.165)continue;let se=new kn(J,J>2?1:0),z=se.attributes.position,O=se.attributes.normal;for(let ue=0;ue<z.count;ue++){let xe=z.getX(ue),B=z.getY(ue),ee=z.getZ(ue),ce=Math.hypot(xe,B,ee),T=.78+.4*Math.abs(Math.sin(Math.round(xe*7/J)*1.7+Math.round(B*7/J)*3.1+Math.round(ee*7/J)*2.3+Y));z.setXYZ(ue,xe*T,B*T*.72,ee*T),O.setXYZ(ue,xe/ce,B/ce+.2,ee/ce)}se.translate(V,re+J*.45,G),w(se,4,o()<.5?"#2c3a20":"#3a4526")}let R=.86,p=h(l,u)-3,b=new at().makeRotationY(.42).scale(new ne(R,R,R)).setPosition(l,p,u),L=new at,P=(Y,Z,U,V,G=0)=>(L.makeRotationY(G).setPosition(Z,U,V),Y.applyMatrix4(L),Y),X=(Y,Z,U,V,G,re,J,se="#ffffff",z=0,O=0)=>{let ue=new Tt(Z-Y,V-U,re-G);ue.translate((Y+Z)/2,(U+V)/2,(G+re)/2),w(ue,J,se,b,(xe,B,ee)=>{let ce=ee>>2;return ce<2?[xe*(O||z),B]:ce<4?[0,-9]:[xe*z,B]})},oe=(Y,Z,U,V,G,re,J)=>{let se=new Tt(1,1,1),z=se.attributes.position;for(let ue=0;ue<z.count;ue++){let xe=z.getX(ue)>0,B=z.getY(ue)>0,ee=z.getZ(ue)>0,ce=B?0:J;z.setXYZ(ue,xe?Z+ce:Y-ce,B?re:G,ee?V+ce:U-ce)}let O=se.toNonIndexed();O.computeVertexNormals(),w(O,7,"#ffffff",b)};oe(-31,27,-19,17,-10,7.5,3.2),oe(-38,-20,-13,12,-10,4.5,3),oe(16,35,-14,13,-10,5,3),oe(-12,10,-25,-15,-10,3.5,2.6),X(-31.5,27.5,7.5,8.6,-19.5,-18.9,10),X(-31.5,27.5,7.5,8.6,16.9,17.5,10),X(-38.4,-31,4.5,5.5,-13.4,-12.9,10),X(27,35.4,5,6,-14.4,-13.9,10);for(let Y=0;Y<7;Y++)oe(-27+Y*8.4,-25.4+Y*8.4,-20.6,-18,-10,5.6,1.4);X(-20,20,7,14.5,-10.5,10.5,6,"#ffffff",9,5),X(-20.6,20.6,14.5,15.3,-11.1,11.1,10),X(-16,9,15.3,25,-8.6,8.6,6,"#ffffff",3,2),X(-16.5,9,25,25.9,-9.1,9.1,10),X(-16,9,25.9,29.6,-5.4,5.4,6,"#ffffff",6,2),X(-16.4,9.2,29.6,30.3,-5.9,5.9,10);{let Y=new $e(6,6,25.4,4,1,!1,Math.PI/4);Y.scale(.42,1,1),Y.rotateZ(Math.PI/2),P(Y,-3.5,30.1,0),w(Y,8,"#ffffff",b)}X(8,18,15.3,27.5,-11.5,11.5,6,"#ffffff",1,1),X(7.6,18.4,27.5,28.4,-11.9,11.9,10);{let Y=new $e(6.2,6.2,10.5,20,1,!0);w(P(Y,18.4,20.2,0),6,"#ffffff",b,(U,V)=>[U*9,V]);let Z=new Ft(6.2,18,8,0,6.2832,0,1.5708);Z.scale(1,.62,1),w(P(Z,18.4,25.5,0),8,"#ffffff",b)}{let Y=new $e(6.1,6.1,2.2,8);w(P(Y,13,29.4,0,.39),5,"#ffffff",b,()=>[0,0]);let Z=new $e(5.5,5.5,6.2,24,1,!0);w(P(Z,13,33.4,0),6,"#ffffff",b,(se,z)=>[se*12,z]);let U=new $e(6,5.9,.7,24);w(P(U,13,36.8,0),10,"#ffffff",b);let V=new Ft(5.5,32,14,0,6.2832,0,1.5708);V.scale(1,1.12,1);let G=V.attributes.position;for(let se=0;se<G.count;se++){let z=Math.atan2(G.getZ(se),G.getX(se)),O=1+.035*Math.pow(Math.abs(Math.cos(z*6)),10);G.setX(se,G.getX(se)*O),G.setZ(se,G.getZ(se)*O)}V.computeVertexNormals(),w(P(V,13,37,0),8,"#ffffff",b,(se,z)=>[se*12,z]);let re=new $e(.75,.95,2,10);w(P(re,13,43.9,0),10,"#ffffff",b);let J=new Ft(.55,10,8);w(P(J,13,45.3,0),9,"#ffffff",b),X(12.9,13.1,45.6,47.9,-.1,.1,9),X(12.9,13.1,46.9,47.1,-.7,.7,9)}{X(-20.5-5.2-.9,-20.5+5.2+.9,7,15.6,-5.2-.9,5.2+.9,6,"#ffffff",2,2),X(-20.5-5.2-1.2,-20.5+5.2+1.2,15.6,16.4,-5.2-1.2,5.2+1.2,10),X(-20.5-5.2,-20.5+5.2,16.4,29,-5.2,5.2,6,"#ffffff",2,2),X(-20.5-5.2-.6,-20.5+5.2+.6,29,30,-5.2-.6,5.2+.6,10),X(-20.5-5.2+.3,-20.5+5.2-.3,30,33.4,-5.2+.3,5.2-.3,6,"#ffffff",5,5),X(-20.5-5.2-.7,-20.5+5.2+.7,33.4,34.3,-5.2-.7,5.2+.7,10),X(-20.5-5.2+.5,-20.5+5.2-.5,34.3,42,-5.2+.5,5.2-.5,11,"#ffffff",3,3),X(-20.5-5.2-.5,-20.5+5.2+.5,42,43.1,-5.2-.5,5.2+.5,10);for(let J of[-1,1])for(let se of[-1,1]){let z=new Vn([[0,0],[.75,0],[.62,1.1],[.42,2.6],[.55,3],[.3,3.5],[.34,3.9],[0,4.3]].map(O=>new Pe(...O)),8);w(P(z,-20.5+J*(5.2-.3),43.1,se*(5.2-.3)),10,"#ffffff",b)}for(let[J,se,z,O,ue,xe]of[[43.1,45.2,3.9,3.7,5,0],[45.2,51.4,3.1,2.9,6,8],[51.4,52.2,3.5,3.4,10,0],[52.2,54.4,2.5,2.1,5,0]]){let B=new $e(O,z,se-J,16,1);w(P(B,-20.5,(J+se)/2,0),ue,"#ffffff",b,(ee,ce,T)=>xe&&T<34?[ee*xe,ce]:[0,-9])}let U=new Vn([[0,0],[1.75,0],[1.7,.5],[1.35,2.2],[1.12,4.2],[1.2,5.6],[1.35,6.6],[1.05,7.5],[.48,7.95],[.62,8.5],[.66,9],[.42,9.5],[.55,9.75],[.55,10.2],[0,10.25]].map(J=>new Pe(...J)),18),V=U.attributes.position;for(let J=0;J<V.count;J++){let se=Math.atan2(V.getZ(J),V.getX(J)),z=V.getY(J),O=z<5.8?1+.07*Math.sin(se*9+z*.8):1;V.setX(J,V.getX(J)*O*(z>5&&z<7.5?1.15:1)),V.setZ(J,V.getZ(J)*O*.86)}U.computeVertexNormals(),w(P(U,-20.5,54.4,0),9,"#ffffff",b);let G=new Ft(.62,10,8);G.scale(.8,1.5,.8),w(P(G,-20.5+1.15,61.1,-.75),9,"#ffffff",b);let re=new Ft(.36,10,8);w(P(re,-20.5+1.15,62.2,-.8),9,"#ffffff",b)}for(let Y=0;Y<9;Y++)X(-9+Y*.5,-3-Y*.1,-9+Y*1.4,-8+Y*1.4,-31+Y*1.5,-24,10);uc(d,M,[[d,3],[v,3],[A,2],[x,3],[m,1]],0);let te=new ct;for(let[Y,Z,U]of[["position",d,3],["normal",v,3],["uv",A,2],["teinte",x,3],["genre",m,1]])te.setAttribute(Y,new Qe(new Float32Array(Z),U));te.setIndex(M);let ae=new tn({map:n});ae.onBeforeCompile=Y=>{Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;uB=uv;`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;vec3 fe=vec3(0.);float hc(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// une baie en plein cintre : x en cellules, y de 0 a 1
float arc(vec2 f,float l,float b,float h,float r,vec2 w){float x=abs(f.x-.5),y=f.y-h;float c=f.y<h?l-x:l-length(vec2(x,max(0.,y)*l/r));return smoothstep(-w.x,w.x,c)*smoothstep(b-w.y,b+w.y,f.y);}`).replace("#include <map_fragment>",`float ty=vG;vec3 c=vT;float A=texture2D(map,wP.xz*.021+wP.y*.03).r,A2=texture2D(map,vec2(wP.x+wP.z,wP.y)*.11).r,hy=(wP.y-${p.toFixed(2)})/${R.toFixed(2)};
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
diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(Y,e),t(Y,3e5,60)};let F=new Ye(te,ae);return F.renderOrder=6,r.add(F),r}async function Lf({mat:i,cube:e,brume:t,grain:n}){let r=new Mt,s=[],o=[],c=[],a=[],l=[],u=new Xe,f=await new Promise((m,M)=>new kt().load("quai/mur.webp?v=1",w=>{w.colorSpace=Nt,w.wrapS=w.wrapT=Ht,m(w)},0,M)),h=(m,M,w)=>{let g=s.length/3,D=m.attributes.position,R=m.attributes.normal;u.set(M);for(let p=0;p<D.count;p++)s.push(D.getX(p),D.getY(p),D.getZ(p)),o.push(R.getX(p),R.getY(p),R.getZ(p)),c.push(u.r,u.g,u.b),a.push(w);for(let p of m.index.array)l.push(g+p)},d=(m,M,w,g,D,R,p,b)=>{let L=new Tt(Math.abs(M-m),g-w,R-D);L.translate((m+M)/2,(w+g)/2,(D+R)/2),h(L,p,b)};for(let m of[-1,1]){let M=g=>m*g;d(M(112),M(140),0,21,30,118,"#7f6a4c",1),d(M(111.5),M(112),20.4,21.4,29.6,118,"#8a7c64",0),d(M(111.6),M(112),4.9,5.3,30,118,"#8a7c64",0);for(let g=30;g<=118;g+=11)d(M(111.5),M(112),0,21,g-.5,g+.5,"#8a7c64",0);d(M(111.8),M(116),21.4,24.6,58,80,"#7f6a4c",1),d(M(111.4),M(116.4),24.6,25.3,57.5,80.5,"#8a7c64",0),d(M(93.5),M(110),0,8.2,57.5,84,"#6d6a5f",2),d(M(93.1),M(110.4),8.2,8.7,57.1,84.4,"#4a4d4c",0);let w=86;for(let g=36.5;g<130;g+=18.5){for(let D of[-3.1,3.1]){let R=new $e(.75,.85,8.4,14);R.translate(M(w+D),4.2,g),h(R,"#77705f",0)}d(M(w-5),M(w+5),8.3,9.5,g-.9,g+.9,"#77705f",0)}d(M(w-6),M(w+6),9.5,11,27,135,"#7d7665",0),d(M(w-6.3),M(w-5.9),11,11.9,27,135,"#8a8372",0),d(M(w+5.9),M(w+6.3),11,11.9,27,135,"#8a8372",0);for(let g=30;g<135;g+=21){let D=new $e(.07,.12,8,6);D.translate(M(w-6.1),15.5,g),h(D,"#3e4648",0),d(M(w-6.1),M(w-3.9),19.3,19.45,g-.06,g+.06,"#3e4648",0),d(M(w-4.4),M(w-3.7),19.2,19.32,g-.14,g+.14,"#ffffff",3)}}let v=new ct;for(let[m,M,w]of[["position",s,3],["normal",o,3],["teinte",c,3],["genre",a,1]])v.setAttribute(m,new Qe(new Float32Array(M),w));v.setIndex(l);let A=new tn({map:n});A.onBeforeCompile=m=>{m.uniforms.mur={value:f},m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;uniform sampler2D mur;vec3 fe=vec3(0.);float hb(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`vec3 c=vT;vec2 q=abs(wN.x)>.5?wP.zy:abs(wN.y)>.5?wP.xz:wP.xy;float A=texture2D(map,q*.5).r;vec3 M=texture2D(mur,vec2(q.x/21.,.35+q.y/26.)).rgb;c*=(.5+.75*M.g)*(.75+.5*A);c=mix(c,c*.5,M.r*.5);
if(vG>.5&&vG<1.5&&abs(wN.y)<.5){vec2 v=vec2(q.x/2.75,wP.y<5.?wP.y/5.:(wP.y-5.3)/3.0),f=vec2(fract(v.x),fract(v.y)),w=fwidth(v)*.7;bool b=wP.y<5.;float l=b?.34:.21,h0=b?.0:.18,h1=b?.62:.60,r=b?.22:.14;float x=abs(f.x-.5),d=f.y<h1?l-x:l-length(vec2(x,(f.y-h1)*l/r));float o=smoothstep(-w.x,w.x,d)*(b?1.:smoothstep(h0-w.y,h0+w.y,f.y)),d2=f.y<h1?l+.07-x:l+.07-length(vec2(x,(f.y-h1)*(l+.07)/(r+.05)));float e=smoothstep(-w.x,w.x,d2)*(b?1.:smoothstep(h0-.07-w.y,h0-.07+w.y,f.y));c=mix(c,vec3(.19,.085,.055)*(.6+.7*A),step(5.3,wP.y)*.45*(1.-e));c=mix(c,vec3(.27,.24,.19)*(.6+.6*A),e);float h=hb(floor(v)+(b?7.:0.));c=mix(c,vec3(.035,.042,.05)+.03*h,o);fe=vec3(1.,.5,.16)*o*step(.86,h)*.32;}
else if(vG>1.5&&vG<2.5&&abs(wN.y)<.5){float k=.5+.5*sin(q.x*20.);c*=mix(.75+.4*k,.95,smoothstep(.1,.4,fwidth(q.x)*3.));vec2 v=vec2(q.x/6.5,wP.y/8.2),f=fract(v);float p=step(abs(f.x-.5),.28)*step(f.y,.60);c=mix(c,vec3(.075,.12,.14)*(.7+.5*A),p);}
else if(vG>2.5)fe=vec3(1.,.6,.25)*2.;
c*=mix(.6,1.,smoothstep(0.,2.5,wP.y));diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(m,e),t(m,46e3,45)};let x=new Ye(v,A);return x.renderOrder=4,r.add(x),r}async function Df({mat:i,cube:e,temps:t,pile:n,outils:r}){let{L:s,met:o,bo:c,tige:a,M:l,MP:u,tracteur:f,ROUES:h,formeRoue:d,profil:v}=r,A=new Mt,x=[],m=3,M=21.3,w="#a8721a",g="#8f6118",D="#4a5054",R="#22272a",p="#b9b3a4",b="#6d675c",L=(...T)=>c(...T,x),P=(T,$,le,q,Q=13,H=8,j)=>a(T,$,le,q,Q,H,x,j),X=(T,$,le="#a8790f")=>{let q=Math.hypot($[0]-T[0],$[1]-T[1],$[2]-T[2]),Q=Math.max(1,Math.round(q/2));for(let H of[.55,1.05])P([T[0],T[1]+H,T[2]],[$[0],$[1]+H,$[2]],.022,le,13,4);for(let H=0;H<=Q;H++){let j=H/Q,he=T[0]+($[0]-T[0])*j,_=T[1]+($[1]-T[1])*j,I=T[2]+($[2]-T[2])*j;P([he,_,I],[he,_+1.05,I],.022,le,13,4)}},oe=29,te=46,ae=(T,$,le,q=w,Q=g)=>{let j=[T-8.4,T+8.4];for(let C of j)for(let k of[m,M]){L(C-.65,C+.65,2.3,oe+1.6,k-.75,k+.75,q,13),L(C-.95,C+.95,2.1,3.1,k-.9,k+.9,Q,13);for(let W of[9,15.5,22.5])L(C-.7,C+.7,W,W+.18,k-.8,k+.8,Q,13)}for(let C of[m,M]){L(T-8.4,T+8.4,2.5,3.9,C-.55,C+.55,q,13),L(T-8.4,T+8.4,oe-.2,oe+1.5,C-.6,C+.6,q,13);for(let k of j){L(k-2.9,k+2.9,1.45,2.15,C-.42,C+.42,Q,13);for(let W of[-1,1]){L(k+W*1.5-1.15,k+W*1.5+1.15,.62,1.5,C-.36,C+.36,"#000000",16);for(let E of le?[-.62,.62]:[0]){let ve=new $e(.4,.4,.2,le?18:8);if(ve.rotateX(Math.PI/2),ve.translate(k+W*1.5+E,.41,C),o(ve,"#6a6c6a",5,x),le){let Ce=new $e(.47,.47,.05,18);Ce.rotateX(Math.PI/2),Ce.translate(k+W*1.5+E,.41,C+.11),o(Ce,D,5,x);let _e=new $e(.15,.15,.52,10);_e.rotateX(Math.PI/2),_e.translate(k+W*1.5+E,.41,C),o(_e,R,5,x)}}}}if(le)for(let k of[-1,1])P([T+k*(8.4+2.9),.95,C],[T+k*(8.4+3.5),.95,C],.13,R,9,12),L(T+k*(8.4+2.75)-.1,T+k*(8.4+2.75)+.1,.5,1.45,C-.4,C+.4,"#8a1c10",13)}for(let C of j)L(C-.55,C+.55,12.6,14.1,m,M,q,13),L(C-.5,C+.5,oe-.2,oe+1.3,m,M,q,13),P([C,14,m+.5],[C,oe-.2,(m+M)/2],.34,q,13,12),P([C,14,M-.5],[C,oe-.2,(m+M)/2],.34,q,13,12);let he=oe+1.5,_=he+1.9;for(let C of[-1,1]){let k=T+C*2.9;L(k-.45,k+.45,he,_,0,34,q,13),$?P([k,_-.9,0],[k,_+24.6,-5.2],.62,q,13,8):L(k-.45,k+.45,he,_-.1,-25,-.25,q,13)}if(!$)for(let C of[-25,-17,-8,-1.5])L(T-2.9,T+2.9,he+.3,_-.3,C,C+.6,Q,13);for(let C of[9,26,33.3])L(T-2.9,T+2.9,he+.3,_-.3,C,C+.6,Q,13);let I=5.2;for(let C of[-1,1]){let k=T+C*2.7;P([T+C*8.4,oe+1.4,m],[k,te,I],.42,q,13,12,.34),P([k,te,I],[T+C*8.4,oe+1.4,M],.24,q,13,10),P([k,te,I],[T+C*2.9,_,32],.1,Q,13,6),$?P([k,te,I],[T+C*2.9,_+20,-4.3],.1,Q,13,6):(P([k,te,I],[T+C*2.9,_,-11],.1,Q,13,6),P([k,te,I],[T+C*2.9,_,-23],.1,Q,13,6))}L(T-3.2,T+3.2,te-.35,te+.45,I-.5,I+.5,q,13),L(T-4.9,T+4.9,38.6,39.2,m+.9,m+1.5,Q,13),L(T-3.5,T+3.5,_,_+.25,15,29,D,13),L(T-3.2,T+3.2,_+.25,_+4.4,16,28,p,13),L(T-3.4,T+3.4,_+4.4,_+4.65,15.8,28.2,"#1c4a5c",13)},F=37,Y=8.4,Z=oe+1.5,U=Z+1.9;ae(F,!1,!0);{for(let T of[-1,1])X([F+T*3.75,U,-24.5],[F+T*3.75,U,14.6]),L(F+T*3.35,F+T*3.35+.9*(T>0?1:0)+(T<0?-0:0)+.02,U-.08,U,-24.6,15,D,13);X([F-3.9,U+.25,15],[F-3.9,U+.25,29]);for(let T=17.5;T<27;T+=2.2)L(F-3.23,F-3.19,U+2,U+3.1,T,T+1.3,"#000000",14);for(let T=0;T<7;T++)L(F-3.24,F-3.19,U+.7+T*.13,U+.77+T*.13,20,24,R,13);X([F-Y-.55,14.1,m+.9],[F-Y-.55,14.1,M-.9]),X([F+Y+.55,14.1,m+.9],[F+Y+.55,14.1,M-.9]);{let T=F-Y-1.55,$=M-5.6,le=M-1.1,q=3.1,Q=1,H=6,j=(oe-3.1+.6)/H;L(T-.5,T+.9,q-.08,q,le-.1,le+1.1,D,13);for(let he=0;he<H;he++){let _=Q>0?le:$,I=Q>0?$:le,C=T+(he%2?.42:-.42);for(let W of[-.34,.34])P([C+W,q,_],[C+W,q+j,I],.07,g,13,5);for(let W=1;W<15;W++){let E=W/15,ve=_+(I-_)*E;L(C-.34,C+.34,q+j*E-.02,q+j*E+.02,ve-.13,ve+.13,D,13)}X([C+(he%2?.36:-.36),q,_],[C+(he%2?.36:-.36),q+j,I]),q+=j;let k=Q>0?$-1.1:le;L(T-.85,T+.85,q-.08,q,k,k+1.1,D,13),X([T-.85,q,k],[T-.85,q,k+1.1]),P([T+.85,q-.06,k+.5],[F-Y,q-.06,k+.5],.06,g,13,5),Q=-Q}}{let T=[F-Y+4.4,5.9,m+.95];for(let le of[-.22,.22]){let q=new Ps(1.75,.06,6,36);q.translate(T[0],T[1],T[2]+le),o(q,g,13,x);for(let Q=0;Q<5;Q++){let H=Q*.6283;P([T[0]-Math.cos(H)*1.72,T[1]-Math.sin(H)*1.72,T[2]+le],[T[0]+Math.cos(H)*1.72,T[1]+Math.sin(H)*1.72,T[2]+le],.035,g,13,4)}}let $=new $e(1.25,1.25,.34,28);$.rotateX(Math.PI/2),$.translate(...T),o($,"#17191b",9,x),L(T[0]-.3,T[0]+.3,3.9,5.8,m+.5,m+.75,g,13),P([T[0]-1.25,T[1],T[2]],[T[0]-1.25,.05,T[2]+.1],.04,"#17191b",9,6)}L(F-Y+.66,F-Y+1.3,3.9,5.7,M-.5,M+.4,"#8f8a7c",13);for(let T of[-1,1])for(let $ of[6.5,17.5])L(F+T*(Y-.7)-.25,F+T*(Y-.7)+.25,12.15,12.6,$-.4,$+.4,R,13),L(F+T*(Y-.7)-.2,F+T*(Y-.7)+.2,12.1,12.16,$-.34,$+.34,"#f0dcae",15);for(let T of[-20,-5,26])for(let $ of[-1,1])L(F+$*2.9-.3,F+$*2.9+.3,Z-.45,Z,T-.4,T+.4,R,13),L(F+$*2.9-.25,F+$*2.9+.25,Z-.5,Z-.44,T-.34,T+.34,"#f0dcae",15);for(let T of[-2.7,2.7]){let $=new Ft(.22,12,8);$.translate(F+T,te+.75,5.2),o($,"#d0200f",15,x)}for(let T of[F-Y,F+Y])for(let $ of[m,M])L(T-.67,T+.67,3.9,5.3,$-.77,$+.77,"#000000",16)}function V(T){return T}let G=13.4,re=6.6;{L(F-3.3,F+3.3,Z-.55,Z-.1,G-2.6,G+2.6,D,13);for(let Q of[-1,1])for(let H of[-2,2])L(F+Q*2.9-.5,F+Q*2.9+.5,Z-.1,Z+0,G+H-.3,G+H+.3,R,5);let T=F-3.6,$=F-1.2,le=G-5.4,q=G-2.9;L(T,$,Z-3.4,Z-.55,le,q,p,13),L(T-.04,$+.04,Z-3,Z-1.35,le-.03,q+.03,"#000000",14);for(let Q of[T,$])for(let H of[le,q])L(Q-.06,Q+.06,Z-3.4,Z-.55,H-.06,H+.06,p,13);L(T-.15,$+.15,Z-.6,Z-.45,le-.15,q+.15,"#1c4a5c",13),L(F-3.3,F-1,Z-.5,Z-.2,le,G-2,D,13)}let J=new Mt,se=[];{let T=(...Q)=>c(...Q,se),$=re+2.59;T(-5.9,5.9,$+.1,$+.42,-.35,.35,"#b0591a",13);for(let Q of[-1,1]){T(Q*5.95-.16,Q*5.95+.16,$+.02,$+.4,-1.22,1.22,"#b0591a",13);for(let H of[-1.16,1.16])T(Q*6.02-.12,Q*6.02+.12,$-.28,$+.25,H-.1,H+.1,R,13)}T(-1.9,1.9,$+.42,$+.95,-1,1,"#a8690f",13),T(-1.5,1.5,$+.95,$+1.25,-.8,.8,D,13);for(let Q of[-1.7,1.7])for(let H of[-.85,.85]){let j=new $e(.34,.34,.14,16);j.rotateX(Math.PI/2),j.translate(Q*.8,$+1.35,H),o(j,R,5,se);for(let he of[-.3,.3])a([Q*.8+he,$+1.35,H],[Q*1.5+he,Z-.4,H*2.1],.022,"#1b1e20",9,4,se)}let le=new Ye(yt(se),l);le.castShadow=le.receiveShadow=!0;let q=n([[0,re,0,0]]);J.add(le,q),J.position.set(F,0,G),A.add(J)}let z=[];{let T=s.length,$=h.length;f(0,0,"#a8690f",1);let le=s.splice(T),q=h.splice($),Q=new at().makeRotationY(Math.PI/2).setPosition(F-5.3,0,G);for(let H of le)H.applyMatrix4(Q),x.push(H);for(let[H,j,he,_,I]of q)z.push([F-5.3+he,j,G-H,_,I]);for(let H of[-.5,.5])L(F-6.2,F+6.4,1.02,1.34,G+H-.08,G+H+.08,"#2b3033",13);for(let H=0;H<8;H++)L(F-6.1+H*1.76,F-5.95+H*1.76,1.2,1.36,G-1.2,G+1.2,"#2b3033",13);for(let H of[-1.2,1.2])L(F-6.2,F+6.4,1.18,1.36,G+H-.05,G+H+.05,"#8a1c10",13);L(F+6.3,F+6.45,.6,1.36,G-1.2,G+1.2,"#000000",16);for(let H of[3.6,4.9])for(let j of[-1,1])z.push([F+H,.5,G+j*.93,.5,.5])}{let T=new yn(d(),l,z.length),$=new at,le=new Pt().setFromAxisAngle(new ne(0,1,0),Math.PI/2);z.forEach(([q,Q,H,j,he],_)=>{$.compose(new ne(q,Q,H),le,new ne(he,j,j)),T.setMatrixAt(_,$)}),T.computeBoundingSphere(),T.castShadow=T.receiveShadow=!0,A.add(T)}L(23,170,-.02,.012,M-.16,M+.16,"#1d1b19",9),L(23,170,0,.045,M-.035,M+.035,"#8b8a86",5);for(let T of[m,M])L(23,23.5,0,1.25,T-.45,T+.45,"#000000",16),P([23.5,1,T],[23.8,1,T],.16,R,9,12),L(22.3,23.1,0,.5,T-.35,T+.35,b,17);let O=21;for(let T=1;T<33;T+=2.06){if(T>10.1&&T<16.2)continue;let $=s.length;v(T,T+1.98,O),x.push(...s.splice($))}{L(O-.22,O+.22,0,1.05,10-.22,10+.18,"#a8690f",13),L(O-.25,O+.25,1.05,1.12,10-.25,10+.21,R,13);for(let $=0;$<13;$++)L(O-.04,O+.04,.9,1.02,10+.25+$*.48,10+.25+($+1)*.48,$%2?"#9d978a":"#8a1c10",13);P([O,0,10+6.5],[O,.9,10+6.5],.035,"#2b3134",5)}for(let T of[17,19.9])P([O+.02,0,T],[O+.02,3.3,T],.045,"#7b8080",5,8);{let T=[];for(let $=0;$<2;$++)for(let le=0;le<2;le++)for(let q=0;q<[[4,3],[3,4]][$][le];q++)T.push([88+$*2.62,q*2.602,12+le*12.8,-Math.PI/2]);A.add(n(T))}ae(118,!0,!1,"#5f6c72","#525e63");let ue=[0,1].map(T=>{let $=new Ye(yt(x.filter(le=>{let q=le.attributes.peint.array[3];return(q<4.5||q>16.5)==!!T})),T?u:l);return $.castShadow=$.receiveShadow=!0,A.add($),$}),xe=(T,$,le,q,Q,H,j)=>{let he=document.createElement("canvas");he.width=1024,he.height=Math.round(1024*$/T);let _=he.getContext("2d");j(_,he.width,he.height,(W,E,ve,Ce,_e)=>{_.fillStyle=_e,_.font=`700 ${Ce}px Oswald`,_.letterSpacing="4px",_.textAlign="center",_.textBaseline="middle",_.fillText(W,E,ve)});let I=new gn(he);I.colorSpace=wt,I.anisotropy=4;let C=new tn({map:I,color:"#c4c4c4",alphaTest:.5});C.onBeforeCompile=W=>i(W,e);let k=new Ye(new xt(T,$),C);k.position.set(le,q,Q),k.rotation.y=H,k.receiveShadow=!0,A.add(k)},B="#b7962e",ee="#1b1d1f",ce="#e6dfcc";return xe(3.3,1.35,O-.05,2.55,18.45,-Math.PI/2,(T,$,le,q)=>{T.fillStyle=B,T.fillRect(0,0,$,le),T.strokeStyle=ee,T.lineWidth=14,T.strokeRect(18,18,$-36,le-36),q("ZONE DE LEVAGE",$/2,le*.36,122,ee),q("ON NE PASSE PAS SOUS LA CHARGE",$/2,le*.72,56,ee)}),xe(9,1.1,F-Y-.56,13.35,(m+M)/2,-Math.PI/2,(T,$,le,q)=>{T.fillStyle=w,T.clearRect(0,0,$,le),q("PORTIQUE 3",$*.36,le*.53,96,"#1b1d1f"),q("45 T",$*.8,le*.53,96,"#1b1d1f")}),A.userData.allege=()=>ue.forEach(T=>Jr(T)),A.userData.vit=T=>{J.rotation.z=0,J.position.x=F+Math.sin(T*.42)*.1,J.position.z=G+Math.sin(T*.31+1)*.07,J.rotation.y=Math.sin(T*.23)*.012},A}var Fi=[[-96,-1],[-97,-44],[-62,-70]],Nf={value:1};async function Uf({mat:i,cube:e,brume:t,grain:n,temps:r,pile:s}){let o=new Mt,c=83,a=()=>(c=c*16807%2147483647)/2147483647,l=()=>a()*2-1,u=new Xe,f=_=>new Promise((I,C)=>new kt().load("quai/"+_+".webp?v=1",k=>{k.colorSpace=Nt,k.wrapS=k.wrapT=Ht,k.anisotropy=4,I(k)},0,C)),h=await f("mur"),d=_=>{let I=new tn({map:n});return I.onBeforeCompile=C=>{C.uniforms.mur={value:h},C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP,wN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;vec4 wq=vec4(transformed,1.);vec3 nq=normal;
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;nq=mat3(instanceMatrix)*nq;
#endif
wq=modelMatrix*wq;wP=wq.xyz;wN=mat3(modelMatrix)*nq;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP,wN;uniform sampler2D mur;vec3 fe=vec3(0.);`).replace("#include <map_fragment>","float ty=vC.a;vec3 c=vC.rgb,an=abs(wN);vec2 q=an.y>.6*length(wN)?wP.xz:an.x>an.z?wP.zy:wP.xy;"+(_?v:A)+"diffuseColor.rgb=c;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),_&&(C.fragmentShader=C.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
{vec3 a=abs(normalize(wN));vec2 q=a.y>.6?wP.xz:a.x>a.z?wP.zy:wP.xy;float k=(vC.a<.5?1.5:vC.a<2.5?1.:.9)*exp(-length(vViewPosition)*.03);if(k>.1){vec3 g=texture2D(map,q*(vC.a<.5?.55:1.1)).rgb-.5;normal=normalize(normal+(viewMatrix*vec4(g.y*k,(g.y+g.z)*.3*k,g.z*k,0.)).xyz);}}`)),i(C,e),t(C,9e4,40)},I.customProgramCacheKey=()=>"terminal"+_,I},v=`float D=length(vViewPosition),A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r,hE=wP.y+1.25+(B-.5)*.5;
if(ty<.5){c*=(.45+1.1*B)*(.62+.76*A);c=mix(c,c*vec3(.34,.36,.30),smoothstep(.75,.15,hE));c=mix(c,vec3(.030,.042,.014)*(.5+A),smoothstep(.45,.05,hE)*.85);c=mix(c,c*1.25,smoothstep(.55,.95,normalize(wN).y)*.5);} else if(ty<1.5){c*=(.55+.9*A)*(.6+.8*B);float j=min(abs(fract(wP.z/3.1)-.5)*3.1,9.);c*=1.-.5*smoothstep(.03,.0,.0+abs(j-1.55)*1.)*step(.6,an.y);} else if(ty<2.5){vec3 M=texture2D(mur,vec2(q.x/18.,(wP.y+3.3)/4.6*.27)).rgb;c*=(.35+1.25*M.g)*(.6+.8*A);c=mix(c,c*vec3(.45,.47,.42),smoothstep(1.1,.35,hE));c=mix(c,vec3(.030,.045,.014)*(.5+A),smoothstep(.55,.12,hE)*.9);} else {vec3 M2=texture2D(mur,vec2(q.x/15.,.34+wP.y/22.)).rgb;c*=(.50+.8*M2.g)*(.65+.7*A);c=mix(c,c*.5,M2.r*.5);float pr=1.-smoothstep(5.,16.,D);if(pr>0.){float F=texture2D(map,q*4.7).r,E=texture2D(map,q*2.9+.4).g;c*=1.+pr*(F-.5)*.75;c*=1.-pr*.55*smoothstep(.66,.74,E);c=mix(c,vec3(.30,.285,.25)*(.6+.8*F),pr*.5*smoothstep(.74,.83,wP.y+(A-.5)*.14)*step(wP.y,.9));}c=mix(c,vec3(.03,.045,.014)*(.5+A),smoothstep(.45,.1,hE)*.85);}`,A=`if(ty<13.5){float A=texture2D(map,q*1.3).r;if(ty<11.)c*=.7+(ty<7.?.5:.6)*A;else{float B=texture2D(map,q*.19+.3).r;
if(ty<12.5){float a=an.x>an.z?wP.z:wP.x,f=.5+.5*sin(a*11.5+sin(wP.y*2.3+a)*.7),sg=smoothstep(.47,.49,abs(fract(a/.62)-.5));c*=(.62+.34*f)*(.78+.4*B);c=mix(c,c*.45,sg*.6);c=mix(c,vec3(.11,.095,.075)*(.6+.7*A),smoothstep(2.3,1.1,wP.y+(B-.5)*1.2)*.45);float bo=sg*smoothstep(1.52,1.50,wP.y)*smoothstep(1.30,1.32,wP.y);c=mix(c,vec3(.30,.29,.27),bo);c*=mix(.72,1.,smoothstep(3.95,3.70,wP.y));} else {float r=texture2D(map,vec2(q.x*.5,q.y*.07)).r;c*=.66+.5*B+.25*(A-.5);c=mix(c,c*vec3(.55,.48,.42),smoothstep(.48,.75,r)*.6);c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.635,.69,B*.62+A*.38));} c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.74)+.006;}if(ty<7.){float B=texture2D(map,q*.19+.3).r;c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.50,.62,B*.6+A*.4));}}
else if(ty<14.5)c=vec3(.03,.038,.045);
else if(ty<15.5){fe=c*mix(.10,.55,smoothstep(.25,.5,max(c.g,c.b)));c*=.8;}
else{float A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r;float b=step(.5,fract((q.x+q.y)*1.15));c=mix(vec3(.022),vec3(.44,.255,.022),b)*(.6+.6*A);c=mix(c,vec3(.12,.11,.10),smoothstep(.60,.68,B*.6+A*.4)*.7);}`,x=d(0),m=d(1),M=[],w=(_,I,C,k=M)=>{_.index&&(_=_.toNonIndexed()),_.deleteAttribute("uv");let W=_.attributes.position.count,E=new Float32Array(W*4);u.set(I);for(let ve=0;ve<W;ve++)E.set([u.r,u.g,u.b,C],ve*4);return _.setAttribute("peint",new Qe(E,4)),k.push(_),_},g=(_,I,C,k,W,E,ve,Ce,_e)=>{let ge=new Tt(I-_,k-C,E-W);ge.translate((_+I)/2,(C+k)/2,(W+E)/2),w(ge,ve,Ce,_e)},D=(_,I,C,k,W,E,ve=.03,Ce)=>{let _e=new Cs(new Dr(_.map(ge=>new Pe(...ge))),{depth:C-I-2*ve,bevelEnabled:ve>0,bevelSize:ve,bevelThickness:ve,bevelOffset:-ve,bevelSegments:1,curveSegments:1});_e.rotateY(-Math.PI/2),_e.translate(C-ve,0,k),w(_e,W,E,Ce)},R=new Pt,p=new ne(0,1,0),b=(_,I,C,k,W,E=8,ve,Ce=C)=>{let _e=new ne(..._),ge=new ne(...I).sub(_e),Ae=ge.length(),Ee=new $e(Ce,C,Ae,E,1);Ee.applyQuaternion(R.setFromUnitVectors(p,ge.normalize())),Ee.translate((_[0]+I[0])/2,(_[1]+I[1])/2,(_[2]+I[2])/2),w(Ee,k,W,ve)},L=(_,I,C,k,W=24)=>w(new di(new In(_.map(E=>new ne(...E))),W,I,6),C,4,k);for(let _ of[13,15.6])b([-20.95,0,_],[-20.95,3.2,_],.05,"#6f7678",5);let P="#6d675c",X=-20.9,oe=(_,I,C)=>{let k=[[-.3,0],[-.3,.1],[-.15,.3],[-.09,.82],[.09,.82],[.15,.3],[.3,.1],[.3,0]],W=[];for(let ve=0;ve<7;ve++){let[Ce,_e]=k[ve],[ge,Ae]=k[ve+1];W.push(Ce,_e,_,Ce,_e,I,ge,Ae,I,Ce,_e,_,ge,Ae,I,ge,Ae,_)}for(let[ve,Ce]of[[_,1],[I,-1]])for(let _e=1;_e<7;_e++){let ge=[...k[0],ve],Ae=[...k[_e],ve],Ee=[...k[_e+1],ve];Ce>0?W.push(...ge,...Ae,...Ee):W.push(...ge,...Ee,...Ae)}let E=new ct;E.setAttribute("position",new Qe(new Float32Array(W),3)),E.computeVertexNormals(),E.translate(C,0,0),w(E,P,17)};for(let _=1;_<33;_+=2.06)if(!(_>6.4&&_<12.4)&&(oe(_,_+1.98,X+l()*.05),a()<.45)){let I=_+1;g(X-.055,X+.055,.82,.845,I-.1,I+.1,"#3a3f42",5),g(X-.045,X+.045,.845,.915,I-.075,I+.075,"#a8890f",13),b([X,.915,I],[X,.935,I],.048,"#1d2023",5,14);let C=new Ft(.046,14,7,0,6.2832,0,1.5708);C.scale(1,1.25,1),C.translate(X,.935,I),w(C,"#b8640f",15)}{g(X-.22,X+.22,0,1.05,6.1-.22,6.1+.18,"#a8690f",13),g(X-.25,X+.25,1.05,1.12,6.1-.25,6.1+.21,"#1f2426",13);for(let I=0;I<13;I++)g(X-.04,X+.04,.9,1.02,6.1+.25+I*.48,6.1+.25+(I+1)*.48,I%2?"#9d978a":"#8a1c10",13);b([X,0,6.1+6.5],[X,.9,6.1+6.5],.035,"#2b3134",5)}let te=[],ae=(_,I,C,k,W)=>te.push([_,I,C,k,W,_]),F=()=>{let _=[],I=(C,k,W,E)=>{let ve=new Vn(C.map(Ce=>new Pe(...Ce)),E);ve.rotateZ(-Math.PI/2),w(ve,k,W,_)};I([[.6,-.5],[.9,-.5],[.97,-.42],[1,-.3],[1,-.08],[.965,-.06],[.965,.06],[1,.08],[1,.3],[.97,.42],[.9,.5],[.6,.5]],"#17181b",9,20),I([[0,.2],[.16,.2],[.2,.3],[.34,.3],[.4,.14],[.52,.2],[.6,.44],[.63,.5]].reverse(),"#85877f",5,18);for(let C of[1])for(let k=0;k<8;k++){let W=k/8*6.283,E=new $e(.035,.035,.06,6);E.rotateZ(Math.PI/2),E.translate(C*.32,Math.cos(W)*.27,Math.sin(W)*.27),w(E,"#43474a",5,_)}return yt(_)},Y=["#234c6d","#7c2a1d","#a39c8b","#2e5646","#9a6a1f","#3d4348","#5d2c3f"],Z=[],U=(_,I,C,k=1,W=0)=>{Z.push([_,I,W]);let E=13.6,ve=I+E,Ce=1.26,_e=1.18,ge=3.96;g(_-Ce,_+Ce,_e+.02,ge-.06,I+.05,ve-.05,C,12),g(_-Ce-.02,_+Ce+.02,ge-.1,ge,I,ve,"#8c8a82",13),g(_-Ce-.02,_+Ce+.02,_e-.1,_e+.06,I,ve,"#4a4f52",13),g(_-Ce,_+Ce,_e,ge-.05,I-.03,I+.06,"#9b978c",13);for(let Ae of[-1,1])g(_+Ae*Ce-.05,_+Ae*Ce+.05,_e,ge,I-.02,I+.08,"#8c8a82",13);g(_-Ce,_+Ce,_e,ge-.05,ve-.06,ve+.03,"#99958a",13),g(_-.012,_+.012,_e+.05,ge-.1,ve+.03,ve+.035,"#17191b",5);for(let Ae of[-.85,-.35,.35,.85])b([_+Ae,_e+.05,ve+.05],[_+Ae,ge-.1,ve+.05],.018,"#6d7274",5,6);for(let Ae of[-.45,.45])g(_+Ae-.06,_+Ae+.06,.78,1.08,I+.3,ve-.2,"#2b3033",13);for(let Ae of[0,1,2])for(let Ee of[-1,1])ae(_+Ee*.98,.5,ve-1.7-Ae*1.32,.5,.4);if(k)for(let Ae of[-.8,.8])g(_+Ae-.06,_+Ae+.06,.05,1.08,I+3.3,I+3.42,"#6b7073",5),g(_+Ae-.16,_+Ae+.16,0,.06,I+3.2,I+3.52,"#4a4f52",5);for(let Ae of[-1,1])g(_+Ae*1.2-.02,_+Ae*1.2+.02,.48,.6,I+4.4,ve-5.2,"#8d918f",5),g(_+Ae*1.2-.02,_+Ae*1.2+.02,.76,.88,I+4.4,ve-5.2,"#8d918f",5);g(_-1.2,_+1.2,.45,.6,ve-.12,ve-.02,"#3a3f42",13);for(let Ae of[-1,1]){g(_+Ae*1-.2,_+Ae*1+.2,.64,.82,ve-.03,ve+.015,"#22262a",13),g(_+Ae*1.08-.09,_+Ae*1.08+.09,.67,.79,ve+.01,ve+.03,"#9c1a12",15),g(_+Ae*.9-.06,_+Ae*.9+.06,.67,.79,ve+.01,ve+.03,"#a8590f",15),g(_+Ae*.95-.3,_+Ae*.95+.3,.12,.62,ve-.52,ve-.5,"#15171a",9);for(let Ee of[0,1,2]){let De=ve-1.7-Ee*1.32;g(_+Ae*.98-.24,_+Ae*.98+.24,1.03,1.06,De-.56,De+.56,"#1d2023",9),g(_+Ae*.98-.24,_+Ae*.98+.24,.86,1.06,De+.55,De+.57,"#1d2023",9)}for(let Ee=0;Ee<7;Ee++)g(_+Ae*1.285-.004,_+Ae*1.285+.004,1.12,1.17,I+.5+Ee*1.9,I+1.5+Ee*1.9,"#9a8a3a",5);g(_+Ae*1.285-.006,_+Ae*1.285+.006,1,1.07,I+6,I+6.14,"#b8640f",15)}g(_-.27,_+.27,.68,.79,ve+.01,ve+.03,"#b3ac98",5);for(let Ae of[-1,1])for(let Ee=0;Ee<3;Ee++)g(_+Ae*(.72+Ee*.14)-.055,_+Ae*(.72+Ee*.14)+.055,1.22,1.72,ve+.032,ve+.036,Ee%2?"#a39d8f":"#8a1c10",13);for(let Ae of[-.85,-.35,.35,.85]){g(_+Ae-.05,_+Ae+.11,1.75,1.8,ve+.05,ve+.09,"#8a8f90",5);for(let Ee of[1.3,2.5,3.7])g(_+Ae-.045,_+Ae+.045,Ee-.04,Ee+.04,ve+.03,ve+.07,"#5d6264",5)}if(k)for(let Ae of[-1,1])D([[0,0],[.34,0],[.1,.24],[0,.24]],_+Ae*.98-.12,_+Ae*.98+.12,ve-1.14,"#a8690f",13,0)},V=(_,I,C,k)=>D(_,I,C,k,"#000000",14,0),G=(_,I,C,k)=>{{let W=new $e(.48,.52,.1,20);W.translate(_,1.06,I),w(W,"#202427",5)}if(k){let W=I-4;g(_-.5,_+.5,.52,.92,I-4.5,I+1.15,"#2b3033",13),D([[.1,.92],[0,1.05],[.02,1.62],[.16,2.86],[1.62,2.86],[1.7,1.62],[1.7,.92]],_-1.22,_+.12,W,C,13,.035),V([[-.015,1.66],[.125,2.72],[.16,2.72],[.03,1.66]],_-1.12,_+.02,W),V([[1.69,1.72],[1.64,2.66],[1.66,2.66],[1.71,1.72]],_-1.1,_+0,W);for(let E of[_-1.228,_+.113])V([[.22,1.68],[.32,2.66],[.86,2.66],[.86,1.68]],E,E+.015,W),V([[.94,1.68],[.94,2.66],[1.52,2.66],[1.56,1.68]],E,E+.015,W);g(_-1.28,_+.18,2.86,2.93,W-.06,W+1.76,"#b9b3a4",13),D([[0,.92],[0,1.42],[.18,1.62],[2,1.62],[2,.92]],_+.2,_+1.2,W-.35,C,13,.04);for(let E=0;E<6;E++)g(_+.34,_+1.06,1+E*.085,1.04+E*.085,W-.375,W-.34,"#191c1e",9);g(_-1.24,_+1.24,.5,.92,W-.62,W-.3,"#000000",16);for(let E of[-.95,.95]){let ve=new $e(.11,.11,.06,14);ve.rotateX(Math.PI/2),ve.translate(_+E,1.06,W-.33),w(ve,"#e8d9b0",15)}{let E=new $e(.08,.09,.17,12);E.translate(_-.5,3.02,W+.5),w(E,"#d8761a",15)}b([_+1,1.55,W+1.85],[_+1,3.2,W+1.85],.065,"#777b7b",5,12),b([_+1,3.2,W+1.85],[_+1,3.32,W+2],.065,"#3a3d3e",5,12);for(let E of[0,1,2])g(_-1.34,_-1.06,.4+E*.26,.43+E*.26,W+.95,W+1.5,"#3a4043",5);b([_-1.3,1.05,W+1.6],[_-1.3,2.5,W+1.55],.018,"#a8790f",13,6);for(let E of[-1,1])g(_+E*.95-.32,_+E*.95+.32,1.1,1.14,I-.62,I+.62,"#1d2023",9),ae(_+E*1,.52,I-3.35,.52,.34),ae(_+E*.93,.52,I,.52,.56)}else{let W=I-4.35;D([[.04,.6],[0,.95],[0,1.86],[.2,2.95],[.42,3.46],[2.15,3.52],[2.15,1.02],[1.52,1.02],[1.36,1.17],[.9,1.27],[.44,1.17],[.33,.95],[.33,.6]],_-1.24,_+1.24,W,C,13,.045),D([[.62,3.5],[1.8,3.99],[2.15,3.99],[2.15,3.5]],_-1.12,_+1.12,W,C,13,.04),V([[-.02,1.94],[.17,2.9],[.21,2.9],[.03,1.94]],_-1.12,_+1.12,W),D([[.08,2.96],[-.1,2.9],[-.1,2.94],[.1,3.06]],_-1.16,_+1.16,W,"#1b1f22",13,0);for(let E of[_-1.248,_+1.233])V([[.34,1.98],[.48,2.8],[1.3,2.8],[1.3,1.98]],E,E+.015,W);for(let E of[_-1.246,_+1.238]){for(let ve of[.3,1.4])g(E,E+.008,1.3,2.92,W+ve,W+ve+.018,"#120f0e",9);g(E-.012,E+.02,1.78,1.83,W+1.12,W+1.32,"#1b1f22",5)}g(_-.98,_+.98,1.02,1.72,W-.02,W+.02,"#15181a",9);for(let E=0;E<6;E++)g(_-.94,_+.94,1.06+E*.11,1.11+E*.11,W-.05,W+0,"#7b7f7d",5);g(_-1.25,_+1.25,.36,.96,W-.1,W+.24,"#24292c",13),g(_-.3,_+.3,.5,.62,W-.12,W-.09,"#b3ac98",5);for(let E of[-1,1]){g(_+E*.93-.24,_+E*.93+.24,.66,.88,W-.13,W-.09,"#ece0bd",15),g(_+E*1.18-.05,_+E*1.18+.05,.68,.86,W-.125,W-.085,"#b8641a",15),b([_+E*1.24,2.85,W+.28],[_+E*1.46,2.8,W+.1],.016,"#1b1f22",5,6),b([_+E*1.24,2.1,W+.25],[_+E*1.46,2.15,W+.1],.016,"#1b1f22",5,6),D([[0,2.08],[0,2.86],[.12,2.86],[.12,2.08]],_+E*1.46-.12,_+E*1.46+.12,W+.02,"#1b1f22",13,.03),g(_+E*1.1-.16,_+E*1.1+.16,.42,.46,W+1.45,W+1.95,"#555b5d",5),g(_+E*1.1-.16,_+E*1.1+.16,.72,.76,W+1.45,W+1.95,"#555b5d",5);{let ve=new $e(.33,.33,1.15,18);ve.rotateX(Math.PI/2),ve.translate(_+E*.86,.72,I-1.45),w(ve,"#90938f",5)}g(_+E*.95-.32,_+E*.95+.32,1.1,1.14,I-.62,I+.62,"#1d2023",9),ae(_+E*1.02,.52,I-3.45,.52,.34),ae(_+E*.94,.52,I,.52,.58)}g(_-.45,_+.45,.55,.98,I-4,I+1.2,"#2b3033",13),b([_-.9,1,I-2],[_-.9,3.7,I-2],.075,"#8b8e8b",5,12)}};[[-27.2,0],[-31,1],[-34.8,2],[-42.4,3],[-46.2,4],[-50,5],[-57.6,6],[-61.4,1]].forEach(([_,I],C)=>U(_+l()*.12,17.2+l()*.5,Y[I],1,[0,2,3,5,6,7,1,4][C])),U(-38.6,15.4,Y[2],0,4),G(-38.6,16.6,"#a8690f",1),U(-44.4,1.9+3.2,Y[0],0,1),G(-44.4,6.3,"#8f2a1c",0),G(-54.2,11.5,"#a8690f",1);let re=(_,I,C,k,W="#8d8778")=>{let E=new xt(I-_,k-C);E.rotateX(-Math.PI/2),E.translate((_+I)/2,.014,(C+k)/2),w(E,W,1)};for(let _=0;_<11;_++)re(-25.35-_*3.8,-25.23-_*3.8,16.6,31.4);for(let _ of[-49.1,-39.7])for(let I=1.4;I<15;I+=2.6)re(_,_+.14,I,I+1.5,"#93680f");re(-50,-38.8,1,1.28,"#93680f");let J=-44.4,se=5.2,z=-.1,O=-25,ue=.95,xe=_=>ue*(z-_)/(z-O),B=(_,I,C,k,W,E,ve,Ce)=>{let _e=new Tt(1,1,1),ge=_e.attributes.position;for(let Ee=0;Ee<ge.count;Ee++){let De=ge.getZ(Ee)>0?k:C;ge.setXYZ(Ee,ge.getX(Ee)>0?I:_,xe(De)+(ge.getY(Ee)>0?E:W),De)}let Ae=_e.toNonIndexed();Ae.computeVertexNormals(),w(Ae,ve,Ce)},ee="#41606a";g(J-se-1.6,J+se+1.6,-3.2,.02,-2.4,0,P,17),B(J-se,J+se,O,z-.3,-.16,.02,"#4a4d4c",13);for(let _=-1.2;_>O;_-=1.05)B(J-se+.25,J+se-.25,_-.05,_+.05,.02,.045,"#5d605e",5);for(let _ of[-1,1]){B(J+_*se-.28,J+_*se+.28,O,z-.5,-1,.62,ee,13),B(J+_*se-.4,J+_*se+.4,O,z-.5,.58,.7,ee,13),B(J+_*se-.4,J+_*se+.4,O,z-.5,-1.08,-.96,ee,13);for(let I=-2;I>O;I-=2.1)B(J+_*se-.38,J+_*se+.38,I-.03,I+.03,-.96,.58,ee,13);for(let I of[1.15,1.65])B(J+_*se-.025,J+_*se+.025,O,z-.5,I,I+.05,"#a8790f",13);for(let I=-.8;I>O;I-=2.1)B(J+_*se-.03,J+_*se+.03,I-.03,I+.03,.7,1.68,"#a8790f",13)}for(let _ of[-2.6,0,2.6])B(J+_-.15,J+_+.15,O,z-.5,-.8,-.16,"#2e474f",13);for(let _=0;_<9;_++){let I=J-se+.5+_*(se*2-1)/9;B(I+.03,I+(se*2-1)/9-.03,O-3.1,O-.05,-.1,0,"#000000",16)}{for(let k of[-1,1]){let W=J+k*(se+1.5);g(W-1.25,W+1.25,-3.4,1,-21.5-1.9,-21.5+1.9,P,17);for(let E of[-1.1,1.1])g(W-.32,W+.32,1,10.2,-21.5+E-.28,-21.5+E+.28,ee,13),g(W-.5,W+.5,.98,1.12,-21.5+E-.45,-21.5+E+.45,"#33393c",13);for(let E=0;E<4;E++){let ve=1.3+E*2.2;b([W,ve,-21.5-1.1],[W,ve+2.1,-21.5+1.1],.07,ee,13,8),g(W-.12,W+.12,ve+2.05,ve+2.22,-21.5-1.1,-21.5+1.1,ee,13)}b([W-k*.75,xe(-21.5)+.6,-21.5],[W-k*.75,5.6,-21.5],.11,"#9aa0a1",5,12),b([W-k*.75,5.4,-21.5],[W-k*.75,10.2-.2,-21.5],.19,"#a8790f",13,12);{let E=new $e(.13,.15,.26,12);E.translate(W,10.2+1.03,-21.5),w(E,"#c23015",15)}for(let E of[-1.1,1.1]){g(W-.335,W+.335,1.12,2.5,-21.5+E-.295,-21.5+E+.295,"#000000",16);for(let ve of[3.2,5.4,7.6])for(let Ce of[-.33,.325])g(W+Ce,W+Ce+.01,ve-.25,ve+.25,-21.5+E-.2,-21.5+E+.2,"#35535d",13);g(W-.55,W-.35,10.2-.5,10.2-.1,-21.5+E-.3,-21.5+E+.3,"#22272a",13),g(W-.54,W-.36,10.2-.53,10.2-.49,-21.5+E-.26,-21.5+E+.26,"#f0dcae",15)}for(let E=0;E<22;E++)g(W+k*.36,W+k*.4,1.2+E*.4,1.24+E*.4,-21.5+.9,-21.5+1.3,"#a8790f",13)}g(J-se-2.1,J+se+2.1,10.2,10.2+.85,-21.5-1.35,-21.5-.85,ee,13),g(J-se-2.1,J+se+2.1,10.2,10.2+.85,-21.5+.85,-21.5+1.35,ee,13),g(J-se-2.1,J+se+2.1,10.2+.85,10.2+.9,-21.5-1.4,-21.5+1.4,"#33464d",13);for(let k of[-1.35,1.35])for(let W of[.5,1])g(J-se-2.1,J+se+2.1,10.2+.9+W,10.2+.94+W,-21.5+k-.02,-21.5+k+.02,"#a8790f",13);for(let k=0;k<=9;k++)for(let W of[-1.35,1.35])g(J-se-2.1+k*1.6-.02,J-se-2.1+k*1.6+.02,10.2+.9,10.2+1.92,-21.5+W-.02,-21.5+W+.02,"#a8790f",13);let C=J+se+.3;g(C,C+2.3,10.2+.9,10.2+3.3,-21.5-1.1,-21.5+1.1,"#9a9586",13),g(C-.03,C+2.33,10.2+1.8,10.2+2.85,-21.5-1.13,-21.5+1.13,"#000000",14);for(let k of[C,C+1.1,C+2.24])for(let W of[-1.12,1.06])g(k-.03,k+.09,10.2+.9,10.2+3.3,-21.5+W,-21.5+W+.07,"#9a9586",13);g(C-.15,C+2.45,10.2+3.3,10.2+3.42,-21.5-1.25,-21.5+1.25,"#33464d",13)}for(let _ of[-9,-20,-31]){let I=J+se+9.5;for(let[k,W]of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]])b([I+k,-3.4,_+W],[I+k*.8,.4,_+W*.8],.34,"#33302c",5,14);g(I-1.6,I+1.6,.3,1.35,_-1.6,_+1.6,P,17);for(let k of[-.8,.8]){let W=new $e(.42,.6,.7,16);W.rotateZ(Math.PI/2),W.translate(I-1.95,.2,_+k),w(W,"#15161a",9)}g(I-2.45,I-2.3,-1,1.5,_-1.4,_+1.4,"#1b1d20",9);let C=new Vn([[0,0],[.34,0],[.34,.05],[.2,.1],[.18,.45],[.28,.52],[.28,.62],[0,.68]].map(k=>new Pe(...k)),16);C.translate(I,1.35,_),w(C,"#a8790f",13),b([I+1.3,1.35,_+1.3],[I+1.3,3.1,_+1.3],.05,"#8a8f90",5),g(I+1.2,I+1.4,3.05,3.25,_+1.2,_+1.4,"#2f7d52",15)}for(let[_,I]of[[-.3,-7.4],[-10.6,-18.4],[-21.6,-29.4]]){let C=J+se+9.9;g(C-.45,C+.45,1.22,1.34,I,_,"#4a4f52",5);for(let k of[-.45,.45]){for(let E of[.5,1])g(C+k-.018,C+k+.018,1.34+E,1.37+E,I,_,"#a8790f",13);let W=Math.ceil((_-I)/1.3);for(let E=0;E<=W;E++){let ve=I+(_-I)*E/W;g(C+k-.022,C+k+.022,1.3,2.37,ve-.022,ve+.022,"#a8790f",13)}g(C+k-.012,C+k+.012,1.34,1.46,I,_,"#a8790f",13)}for(let k=I+.3;k<_;k+=.42)g(C-.44,C+.44,1.34,1.352,k,k+.05,"#6b7073",5);g(C-.36,C-.24,.98,1.22,I,_,"#3b4246",13),g(C+.24,C+.36,.98,1.22,I,_,"#3b4246",13)}g(J+se+9.4,J+se+10.4,0,1.3,-.6,.3,P,17);let ce=(_,I)=>{g(_-.19,_+.19,0,.03,I-.19,I+.19,"#1b1d20",9);let C=new $e(.035,.14,.62,14);C.translate(_,.34,I),w(C,"#b03d12",13);let k=new $e(.078,.103,.14,14);k.translate(_,.4,I),w(k,"#b8b2a4",13)};for(let[_,I]of[[-50.6,1.2],[-38.2,1.2],[-50.6,4.6],[-38.4,7.4],[-50.6,8.2],[-38.4,11.2],[-24.2,2.2],[-25.8,2.3],[-27.6,2.2]])ce(_,I);let T=(_,I)=>{let C=new ct;C.setAttribute("position",new Qe(new Float32Array([-.09,0,0,.09,0,0,.09,0,-2.2,-.09,0,0,.09,0,-2.2,-.09,0,-2.2,-.42,0,-2.1,.42,0,-2.1,0,0,-3.3]),3)),C.computeVertexNormals(),C.translate(_,.016,I),w(C,"#9a9484",1)};T(-47.2,15.4),T(-41.6,15.4),re(-49,-39.8,15.9,16.15,"#9a9484"),g(-330,-92,-3.2,0,-.05,70,P,17),[[-150,"#2c4f66"],[-188,"#8a3524"],[-232,"#2c4f66"]].forEach(([_,I],C)=>{let k=(W,E,ve,Ce,_e=1.1)=>b([_+W,ve,E],[_+W,Ce,E],_e*.6,I,13,4);for(let W of[-9,9])k(W,4,0,40),k(W,26,0,36),b([_+W,36,4],[_+W,36,26],.55,I,13,4),b([_+W,14,4],[_+W,14,26],.6,I,13,4),b([_+W,14,26],[_+W,36,4],.35,I,13,4),b([_+W*.35,58,8],[_+W,40,4],.5,I,13,4),b([_+W*.35,58,8],[_+W,36,26],.45,I,13,4);for(let W of[14,40])b([_-9,W,4],[_+9,W,4],.6,I,13,4);b([_-9,36,26],[_+9,36,26],.55,I,13,4);for(let W of[-2.6,2.6]){b([_+W,38,2],[_+W,39,46],.75,I,13,4);let E=C===1?.12:1.28,ve=42;b([_+W,38,2],[_+W,38+Math.sin(E)*ve,2-Math.cos(E)*ve],.7,I,13,4);for(let Ce=1;Ce<7;Ce++){let _e=Ce/7*ve;W>0&&b([_-2.6,38+Math.sin(E)*_e,2-Math.cos(E)*_e],[_+2.6,38+Math.sin(E)*_e,2-Math.cos(E)*_e],.3,I,13,4)}b([_+W,58,8],[_+W,38+Math.sin(E)*ve*.72,2-Math.cos(E)*ve*.72],.16,I,13,4)}g(_-3.5,_+3.5,39.5,44,32,42,"#a39d8d",13);{let W=new $e(.5,.5,.8,8);W.translate(_,58.8,8),w(W,"#d03018",15)}});for(let[_,I]of[[-36.7,33],[-59.5,14.5]]){b([_,0,I],[_,15.5,I],.2,"#6f7678",5,10,void 0,.09),g(_-1.3,_+1.3,15.3,15.45,I-.06,I+.06,"#4a4f52",5);for(let C of[-1.1,-.4,.4,1.1])g(_+C-.24,_+C+.24,15,15.3,I-.3,I-.06,"#2b3033",13),g(_+C-.2,_+C+.2,14.97,15.03,I-.28,I-.08,"#f0dcae",15)}{g(-36.5-1.2,-36.5+1.2,0,.2,4.2-1.2,4.2+1.2,P,17),g(-36.5-1.1,-36.5+1.1,.2,2.7,4.2-1.1,4.2+1.1,"#8f8a7c",13),g(-36.5-1.12,-36.5+1.12,1.25,2.25,4.2-1.12,4.2+1.12,"#000000",14);for(let C of[-1.1,1])for(let k of[-1.1,1])g(-36.5+C-.03,-36.5+C+.13,.2,2.7,4.2+k-.03,4.2+k+.13,"#8f8a7c",13);g(-36.5-1.3,-36.5+1.3,2.7,2.84,4.2-1.3,4.2+1.3,"#1c4a5c",13)}{let _=[];for(let I=0;I<2;I++)for(let C=0;C<3;C++){let k=6.9+C*12.7,W=[[3,2,3],[3,3,3]][I][C];for(let E=0;E<W;E++)_.push([-68.5-I*2.62+l()*.04,E*2.602,k+l()*.05,Math.PI/2])}for(let I=0;I<2;I++)for(let C=0;C<2+I;C++)_.push([-71.2-I*.02,C*2.602,0+I*0,Math.PI/2]);o.add(s(_.filter(I=>I[2]>1)))}let $=_=>{let[I,C,k]=Fi,W=Math.hypot(C[0]-I[0],C[1]-I[1]),E=Math.hypot(k[0]-C[0],k[1]-C[1]),ve=_*(W+E);return ve<W?[I[0]+(C[0]-I[0])*ve/W,I[1]+(C[1]-I[1])*ve/W,Math.atan2(C[0]-I[0],C[1]-I[1])]:[C[0]+(k[0]-C[0])*(ve-W)/E,C[1]+(k[1]-C[1])*(ve-W)/E,Math.atan2(k[0]-C[0],k[1]-C[1])]},le=43+43.6;for(let _=0;_<22;_++){let[I,C,k]=$((_+.5)/22),W=le/22+.5,E=(ve,Ce,_e,ge,Ae,Ee)=>{let De=new Tt(Ce-ve,ge-_e,W);De.translate((ve+Ce)/2,(_e+ge)/2,0),De.rotateY(k),De.translate(I,l()*.012,C),w(De,Ae,Ee)};E(-1.5,1.5,-3,.92,"#7d7362",1),E(.95,1.55,.92,1.75,"#8b806d",2),E(.88,1.62,1.75,1.9,"#968a74",1)}{let _=[0,1].map(C=>{let k=new kn(1,1),W=k.attributes.position;for(let E=0;E<W.count;E++){let ve=W.getX(E),Ce=W.getY(E),_e=W.getZ(E),ge=Math.max(Math.abs(ve),Math.abs(Ce),Math.abs(_e)),Ae=.55,Ee=.86+.24*Math.abs(Math.sin(Math.round(ve*50)*.37+Math.round(Ce*50)*.71+Math.round(_e*50)*.53+C*2));W.setXYZ(E,ve*(1-Ae+Ae/ge)*Ee,Ce*(1-Ae+Ae/ge)*Ee,_e*(1-Ae+Ae/ge)*Ee)}return k.computeVertexNormals(),k}),I=[[],[]];for(let C=0;C<300;C++){let k=a(),[W,E,ve]=$(k),Ce=a()<.5?1:-1,_e=a(),ge=Ce*(1.9+_e*3.1),Ae=.85+a()*.8,Ee=.55-_e*2.1+l()*.18;I[C%2].push([W+Math.cos(ve)*ge,Ee,E-Math.sin(ve)*ge,Ae])}for(let C=0;C<46;C++){let k=C/46*6.283*1,W=4.3+a()*2.2;I[C%2].push([Fi[2][0]+Math.cos(k)*W,.35-(W-4.3)*.75,Fi[2][1]+Math.sin(k)*W,.8+a()*.6])}_.forEach((C,k)=>{let W=C;W.deleteAttribute("uv");let E=W.attributes.position.count,ve=new Float32Array(E*4);u.set("#9a8f7c");for(let ge=0;ge<E;ge++)ve.set([u.r,u.g,u.b,0],ge*4);W.setAttribute("peint",new Qe(ve,4));let Ce=new yn(W,m,I[k].length),_e=new at;I[k].forEach(([ge,Ae,Ee,De],S)=>{_e.compose(new ne(ge,Ae,Ee),new Pt().setFromEuler(new Pn(a()*6,a()*6,a()*6)),new ne(De*(1+.3*l()),De*(.75+.25*a()),De*(1+.3*l()))),Ce.setMatrixAt(S,_e)}),Ce.computeBoundingSphere(),o.add(Ce)})}{let[_,I]=Fi[2];{let C=new $e(3.4,3.9,4.3,24);C.translate(_,-.95,I),w(C,P,17)}for(let C of[-.55,.55])for(let k of[-.55,.55])b([_+C*1.35,1.2,I+k*1.35],[_+C*.6,8.2,I+k*.6],.055,"#2c6b4a",13,8);for(let C=0;C<6;C++){let k=1.3+C*1.16,W=.72-C*.066,E=W-.066;for(let[ve,Ce,_e,ge]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])b([_+ve*W,k,I+Ce*W],[_+_e*E,k+1.16,I+ge*E],.028,"#2c6b4a",13,5),b([_+ve*W,k,I+Ce*W],[_+_e*W,k,I+ge*W],.028,"#2c6b4a",13,5)}g(_-.9,_+.9,8.15,8.25,I-.9,I+.9,"#2b3134",13);for(let C of[.5,1])for(let k of[-.88,.88])g(_-.9,_+.9,8.25+C,8.29+C,I+k-.02,I+k+.02,"#2c6b4a",13),g(_+k-.02,_+k+.02,8.25+C,8.29+C,I-.9,I+.9,"#2c6b4a",13);{let C=new $e(.24,.24,.55,14);C.translate(_,8.75,I),w(C,"#3fd084",15)}{let C=new $e(.05,.32,.22,14);C.translate(_,9.15,I),w(C,"#2b3134",13)}}{let _=F(),I=new yn(_,x,te.length),C=new at;te.forEach(([k,W,E,ve,Ce],_e)=>{C.compose(new ne(k,W,E),new Pt().setFromAxisAngle(new ne(1,0,0),a()*6),new ne(Ce,ve,ve)),I.setMatrixAt(_e,C)}),I.computeBoundingSphere(),I.castShadow=I.receiveShadow=!0,o.add(I)}let q=[0,1].map(_=>{let I=new Ye(yt(M.filter(C=>{let k=C.attributes.peint.array[3];return(k<4.5||k>16.5)==!!_})),_?m:x);return I.castShadow=I.receiveShadow=!0,o.add(I),I});try{await document.fonts.load("700 40px Oswald")}catch{}{let _=[["GAL\xC8RE & CO","On rame pour vous","#e9dfc6","#d9912c","rame"],["FADA EXPRESS","Livr\xE9 un jour, c\u2019est promis","#f0e3c2","#d9912c","soleil"],["TRANS\u2019PIRE","Sans clim depuis 1974","#f1e4cc","#e2b23c","goutte"],["SIESTE & FILS","On livre apr\xE8s la sieste","#274a63","#a8351f","lune"],["PEUCH\xC8RE","Logistique. On fait ce qu\u2019on peut","#7c2a1d","#274a63","coeur"],["DEMAIN","SANS FAUTE. Depuis toujours","#ece2cc","#d9a63c","horloge"],["CARTON PLEIN","Fragile. Enfin, avant","#2b2118","#f0e3c2","carton"],["PAUM\xC9","Transports. On arrive, on cherche","#ece2cc","#d9912c","fleche"]],I=document.createElement("canvas");I.width=2048,I.height=1536;let C=I.getContext("2d");C.textBaseline="middle";let k=(Ae,Ee,De,S,y,K)=>{C.save(),C.translate(Ee,De),C.scale(S/50,S/50),C.fillStyle=C.strokeStyle=y,C.lineWidth=9,C.lineCap=C.lineJoin="round";let pe=Me=>{C.beginPath(),Me.forEach((be,me)=>me?C.lineTo(...be):C.moveTo(...be))},de=(Me,be,me,Se=0,Ne=7)=>{C.beginPath(),C.arc(Me,be,me,Se,Ne)};if(Ae==="rame")for(let Me of[-1,1])pe([[Me*40,-44],[-Me*22,24]]),C.stroke(),C.save(),C.translate(-Me*30,34),C.rotate(Me*.74),C.beginPath(),C.ellipse(0,0,11,21,0,0,7),C.fill(),C.restore();else if(Ae==="soleil"){de(0,0,23),C.fill();for(let Me=0;Me<10;Me++){let be=Me*.6283;pe([[Math.cos(be)*33,Math.sin(be)*33],[Math.cos(be)*46,Math.sin(be)*46]]),C.stroke()}}else if(Ae==="goutte")for(let[Me,be,me]of[[-14,4,1],[26,-18,.55]])C.beginPath(),C.moveTo(Me,be-44*me),C.bezierCurveTo(Me+10*me,be-14*me,Me+28*me,be,Me+28*me,be+14*me),C.arc(Me,be+14*me,28*me,0,Math.PI),C.bezierCurveTo(Me-28*me,be,Me-10*me,be-14*me,Me,be-44*me),C.fill();else Ae==="lune"?(C.beginPath(),C.arc(-6,4,40,.5,5.2),C.quadraticCurveTo(-22,8,29,23),C.fill(),C.font="700 34px Oswald",C.textAlign="center",C.fillText("z",20,-4),C.font="700 24px Oswald",C.fillText("z",40,-28)):Ae==="coeur"?(C.beginPath(),C.moveTo(0,42),C.bezierCurveTo(-70,-4,-34,-58,0,-22),C.bezierCurveTo(34,-58,70,-4,0,42),C.fill()):Ae==="horloge"?(de(0,0,40),C.stroke(),pe([[0,-24],[0,0],[18,12]]),C.stroke()):Ae==="carton"?(C.lineWidth=8,pe([[-38,-16],[0,-32],[38,-16],[38,26],[0,42],[-38,26],[-38,-16],[0,0],[38,-16]]),C.stroke(),pe([[0,0],[0,42]]),C.stroke()):(pe([[-40,26],[-40,-4],[14,-4],[14,-34],[-14,-34],[-14,34],[36,34]]),C.stroke(),pe([[22,18],[40,34],[22,48]]),C.stroke());C.restore()},W=(Ae,Ee,De,S,y,K,pe="left")=>{C.fillStyle=K,C.letterSpacing=S>60?"5px":"2px",C.font=`700 ${S}px Oswald`;let de=C.measureText(Ae).width;de>y&&(C.font=`700 ${Math.floor(S*y/de)}px Oswald`),C.textAlign=pe,C.fillText(Ae,Ee,De)};_.forEach(([Ae,Ee,De,S,y],K)=>{let pe=K%2*1024,de=(K>>1)*256;k(y,pe+118,de+122,84,S),W(Ae,pe+236,de+98,148,760,De),C.fillStyle=S,C.fillRect(pe+238,de+181,70,8),W(Ee,pe+326,de+187,46,670,De);let Me=K%4*512,be=1024+(K>>2)*256;k(y,Me+256,be+72,60,["#b0591a","#b86a10","#9c6a10","#a8351f","#a8351f","#9c6a10","#6d4a22","#b0591a"][K]),W(Ae,Me+256,be+184,96,470,"#1d2f3d","center")}),C.globalCompositeOperation="destination-out";for(let Ae=0;Ae<1500;Ae++)C.globalAlpha=a()*.42,C.fillRect(a()*2048,a()*1536,1+a()*6,14+a()*70);C.globalAlpha=.22;for(let Ae=0;Ae<2048;Ae+=69)C.fillRect(Ae,0,5,1024);let E=new gn(I);E.colorSpace=wt,E.anisotropy=4;let ve=[],Ce=(Ae,Ee,De,S,y,K,pe,de)=>{let Me=new xt(y,K),be=Me.attributes.uv,[me,Se,Ne,ze]=de?[Ae%4*.25,1-(1024+(Ae>>2)*256+256)/1536,.25,1/6]:[Ae%2*.5,1-((Ae>>1)*256+256)/1536,.5,1/6];for(let ie=0;ie<4;ie++)be.setXY(ie,me+be.getX(ie)*Ne,Se+be.getY(ie)*ze);Me.rotateY(pe),Me.translate(Ee,De,S),ve.push(Me)};for(let[Ae,Ee,De]of Z)Ce(De,Ae+1.286,2.62,Ee+6.8,9.2,2.3,Math.PI/2),Ce(De,Ae,2.55,Ee-.045,2.3,1.15,Math.PI,1);let _e=new tn({map:E,transparent:!0,depthWrite:!1,color:"#b4b4b4",polygonOffset:!0,polygonOffsetFactor:-2});_e.onBeforeCompile=Ae=>i(Ae,e);let ge=new Ye(yt(ve),_e);ge.receiveShadow=!0,ge.renderOrder=3,o.add(ge)}let Q=(_,I,C,k,W,E,ve)=>{let Ce=document.createElement("canvas");Ce.width=1024,Ce.height=Math.round(1024*I/_);let _e=Ce.getContext("2d");_e.scale(1.6,1.6),ve(_e,640,Ce.height/1.6);let ge=new gn(Ce);ge.colorSpace=wt,ge.anisotropy=4;let Ae=new tn({map:ge,color:"#c4c4c4",alphaTest:.5});Ae.onBeforeCompile=De=>i(De,e);let Ee=new Ye(new xt(_,I),Ae);Ee.position.set(C,k,W),Ee.rotation.y=E,Ee.receiveShadow=!0,o.add(Ee)},H=(_,I,C,k,W,E,ve="center")=>{_.fillStyle=E,_.font=`700 ${W}px Oswald`,_.letterSpacing="3px",_.textAlign=ve,_.textBaseline="middle",_.fillText(I,C,k)};Q(3.2,1.3,-20.86,2.55,14.3,Math.PI/2,(_,I,C)=>{_.fillStyle="#2b6285",_.fillRect(0,0,I,C),_.strokeStyle="#d8d2c0",_.lineWidth=7,_.strokeRect(12,12,I-24,C-24),H(_,"TERMINAL RO-RO",I/2,C*.37,78,"#e6dfcc"),H(_,"ACC\xC8S R\xC9SERV\xC9 AUX CHAUFFEURS",I/2,C*.72,33,"#e6dfcc")}),Q(3,.9,J,10.43,-20.1,0,(_,I,C)=>{_.fillStyle="#b7a13a",_.fillRect(0,0,I,C),_.strokeStyle="#1b1d1f",_.lineWidth=12,_.strokeRect(10,10,I-20,C-20),H(_,"RAMPE 2",I/2,C*.54,128,"#1b1d1f")}),Q(.62,.62,-20.84,1.28,9.4,Math.PI/2,(_,I,C)=>{_.fillStyle="#d8d2c0",_.beginPath(),_.arc(I/2,C/2,I*.49,0,7),_.fill(),_.fillStyle="#8a1c10",_.beginPath(),_.arc(I/2,C/2,I*.46,0,7),_.fill(),_.fillStyle="#d8d2c0",_.fillRect(I*.18,C*.42,I*.64,C*.16)});let j=new jt({color:new Xe(.25,1,.55),transparent:!0,depthWrite:!1,blending:$i,toneMapped:!1,fog:!1});j.onBeforeCompile=_=>{_.uniforms.lu=Nf,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;uniform float lu;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=lu*(.55*pow(1.-r,3.)+.9*exp(-r*r*120.));")};let he=new Ye(new xt(6,6),j);return he.position.set(Fi[2][0],8.75,Fi[2][1]),he.renderOrder=17,o.add(he),o.userData.allege=()=>q.forEach(_=>Jr(_)),o.userData.outils={L:M,met:w,bo:g,tige:b,M:x,MP:m,tracteur:G,ROUES:te,formeRoue:F,profil:oe},o.userData.vit=(_,I)=>{he.quaternion.copy(I.quaternion);let C=_%4/4;Nf.value=.22+1.1*Math.exp(-Math.pow((C-.5)*9,2))},o}var sr=new URLSearchParams(location.search),yi=i=>document.getElementById(i),$r=yi("vue"),Rt=new ic({canvas:$r,antialias:!0,powerPreference:"high-performance"});Rt.toneMapping=Ns;Rt.toneMappingExposure=1.42;var Kt=new li,Tn=new fn(62,1,.05,900),or=new ne(-.4,.15,-.9).normalize(),un=new Ds("#ffb878",4.4);un.position.copy(or).multiplyScalar(50);Kt.add(un,un.target);Kt.environmentIntensity=.8;Kt.fog=new ps("#caa081",.0052);Kt.fog.color.setRGB(.66,.55,.435);var dx=new kt,Kr=(i,e,t)=>new Promise((n,r)=>dx.load("quai/"+i+".webp?v=3",s=>{s.colorSpace=e?wt:Nt,s.wrapS=s.wrapT=t,s.anisotropy=Math.min(i==="sol"?8:i[0]==="g"?2:4,Rt.capabilities.getMaxAnisotropy()),n(s)},0,r)),zf={value:new ne(.5,.5,.5)},Ut=null,Nn=null;async function px(){Ut=await mf(Rt,or,"quai/nuages.webp?v=1"),Kt.add(Ut.voute);let i=performance.now(),e=0;for(;!Ut.carreau();)(++e%6===0||performance.now()-i>24)&&(await new Promise(n=>requestAnimationFrame(n)),i=performance.now());kf(),Nn=await xf("quai/vagues.webp?v=1",or,Ut,Wl[sr.get("mer")]?sr.get("mer"):"clapot"),Kt.add(Nn.mer),await mx()}var mn=null,Gf={value:0};async function mx(){let i=[0,1,2,3,4,5].map(()=>new ne),e=new Uint16Array(2560*4),t=16;for(let m=0;m<t;m++){let M=(m+.5)/t,w=M*M*Math.PI/2,g=Math.cos(w)*M*Math.PI/t*2*Math.PI/160;Rt.readRenderTargetPixels(Ut.cible,0,Math.floor(M*896),2560,1,e);for(let D=0;D<2560;D+=16){let R=(D/2560-.5)*2*Math.PI,p=[Math.sin(R)*Math.cos(w),0,Math.sin(w),0,-Math.cos(R)*Math.cos(w),0],b=[0,1,2].map(L=>Li.fromHalfFloat(e[D*4+L])*g);p[1]=-p[0],p[5]=-p[4];for(let L=0;L<6;L++)p[L]>0&&(i[L].x+=b[0]*p[L],i[L].y+=b[1]*p[L],i[L].z+=b[2]*p[L])}}let n=new ne(.17,.135,.105);for(let m of[0,1,4,5])i[m].addScaledVector(n,Math.PI/2);i[3].addScaledVector(n,Math.PI);for(let m of i)m.multiplyScalar(1.02);mn=await Sf(Rt,or,{coque:sr.get("coque"),cube:i}),Rt.shadowMap.enabled=!0,Rt.shadowMap.type=Ki,Rt.shadowMap.autoUpdate=!1,Rt.shadowMap.needsUpdate=!0;let r=new ne(24,3,0);un.target.position.copy(r),un.position.copy(r).addScaledVector(or,140),un.updateMatrixWorld(),un.target.updateMatrixWorld();let s=new at().lookAt(un.position,r,new ne(0,1,0)).setPosition(un.position).invert(),o=new ne(1e9,1e9,1e9),c=o.clone().negate(),a=new ne;for(let m of[[-13,75,-1.5,22,-18,1],[rr?-64:-24,46,0,5,0,35]])for(let M=0;M<8;M++)a.set(m[M&1],m[2+(M>>1&1)],m[4+(M>>2)]).applyMatrix4(s),o.min(a),c.max(a);let l=un.shadow.camera;l.left=o.x,l.right=c.x,l.bottom=o.y,l.top=c.y,l.near=-c.z-5,l.far=-o.z+5,l.updateProjectionMatrix(),un.shadow.mapSize.set(2048,1024),un.shadow.bias=-6e-4,un.shadow.normalBias=.05,un.shadow.radius=2.2,un.castShadow=!0,Kt.traverse(m=>{m.isMesh&&m.material.isMeshStandardMaterial&&(m.receiveShadow=!0)});let u=new li,f=new en({side:Wt,depthWrite:!1,vertexShader:Ut.dome.vertexShader,fragmentShader:Ut.dome.fragmentShader,defines:{SANS_SOLEIL:1},uniforms:{a:{value:Ut.carte},b:{value:Ut.carte},f:{value:1},s:{value:or}}}),h=new Ye(Ut.voute.geometry,f);u.add(h);let d=new Ye(new xt(900,900).rotateX(-Math.PI/2).translate(0,-2,0),new jt({color:new Xe().setRGB(.17,.135,.105)}));u.add(d);let v=Rt.toneMapping;Rt.toneMapping=0;let A=new tr(Rt),x=A.fromScene(u,0,.1,900,{size:128}).texture;mn.vitres.material.envMap=x,mn.vitres.material.envMapIntensity=1.25,Kt.add(mn.G),Gf.value=1,Nn&&(Nn.m.uniforms.bat.value=1),Rt.toneMapping=v,A.dispose();{let m=await Kr("grain_b",0,Qt),M=sr.get("fond")||"g";M>"f"?vi.add(await If({mat:ir,cube:i,brume:_i,grain:m})):vi.add(await bf(M==="b"?"b":"a",{leger:xi,cube:i,pieces:mn.pieces.material,brume:_i,grain:m,sansCloture:M>"b",sansRoute:M>"c",sansPins:M>"d",sansVille:M>"e"})),M>"e"&&vi.add(await Pf({mat:ir,cube:i,brume:_i,grain:m})),M>"d"&&vi.add(await Rf({mat:ir,leger:xi,cube:i,brume:_i,grain:m,temps:Bi})),M>"c"&&vi.add(await Ef({leger:xi,cube:i,brume:_i,usure:mn.cq,grain:m})),M>"b"&&vi.add(await wf({leger:xi,cube:i,usure:mn.cq,grain:m})),Kt.add(vi),vi.add(await Lf({mat:ir,cube:i,brume:_i,grain:m})),rr&&(Mi=await Uf({mat:ir,cube:i,brume:_i,grain:m,temps:Bi,pile:mn.pile}),Kt.add(Mi),sr.has("sans")||(Qr=await Df({mat:ir,cube:i,temps:Bi,pile:mn.pile,outils:Mi.userData.outils}),Kt.add(Qr)),Nn&&(Nn.m.uniforms.gau.value=1,Nn.m.uniforms.dig.value.forEach((w,g)=>w.set(...Fi[g])))),Rt.shadowMap.needsUpdate=!0}}function kf(){let i=new li,e=new en({side:Wt,depthWrite:!1,vertexShader:Ut.dome.vertexShader,fragmentShader:Ut.dome.fragmentShader,uniforms:{a:{},b:{},f:{value:1},s:{value:or}}});e.defines={SANS_SOLEIL:1},e.uniforms.a.value=e.uniforms.b.value=Ut.carte;let t=new Ye(Ut.voute.geometry,e);i.add(t);let n=Rt.toneMapping;Rt.toneMapping=0;let r=new tr(Rt),s=r.fromScene(i,0,.1,900,{size:512});Rt.toneMapping=n,Kt.environment=s.texture,r.dispose();let o=new ne,c=new Uint16Array(2560*4),a=10;for(let l=0;l<a;l++){let u=(l+.5)/a,f=u*u*Math.PI/2,h=Math.sin(f)*Math.cos(f)*u*Math.PI/a*2*Math.PI/160;Rt.readRenderTargetPixels(Ut.cible,0,Math.floor(u*896),2560,1,c);for(let d=0;d<2560;d+=16)o.x+=Li.fromHalfFloat(c[d*4])*h,o.y+=Li.fromHalfFloat(c[d*4+1])*h,o.z+=Li.fromHalfFloat(c[d*4+2])*h}zf.value.copy(o).multiplyScalar(Kt.environmentIntensity),window.__irr=o}var gx={get value(){return Ut?Ut.dome.uniforms.a.value:null}},xx={get value(){return Ut?Ut.dome.uniforms.b.value:null}},vx={get value(){return Ut?Ut.dome.uniforms.f.value:0}},_i=(i,e=42e3,t=25)=>{Object.assign(i.uniforms,{ca:gx,cb:xx,cf:vx}),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D ca,cb;uniform float cf;`).replace("#include <tonemapping_fragment>",`{float D=length(vViewPosition)-${t.toFixed(1)};if(D>0.){vec3 v=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,.05);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(texture2D(ca,u),texture2D(cb,u),cf).rgb,1.-exp(-D*D/${e.toFixed(1)}));}}
#include <tonemapping_fragment>`).replace("#include <fog_fragment>","")},rr=!sr.has("sans"),Mi=null,Qr=null,Yl=(sr.get("fond")||"g")>"c"?33.76:1500;async function _x(){let[i,e,t,n,r]=await Promise.all([Kr("sol",1,Ht),Kr("relief",0,Ht),Kr("masque",0,Ht),Kr("grain_b",0,Qt),Kr("grain_c",0,Qt)]),s=rr?new xt(1592,Yl):new xt(3e3,Yl);s.rotateX(-Math.PI/2),s.translate(rr?704:0,0,Yl/2);let o=s.attributes.uv,c=s.attributes.position;for(let x=0;x<c.count;x++)o.setXY(x,(c.getX(x)+20)/40,1-c.getZ(x)/33);let a=new _t({map:i,roughness:.9,metalness:0});a.onBeforeCompile=x=>{Object.assign(x.uniforms,{tR:{value:e},tM:{value:t},tB:{value:n},tC:{value:r},tps:Bi,uIrr:zf,uBat:Gf}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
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
float oc=mix(1.,smoothstep(.0,.55,G.r+.12),.55*pl*pres);diffuseColor.rgb=c*mix(.72,1.,oc);}`).replace("#include <lights_fragment_maps>","float cac=cache_(wP);irradiance+=uIrr*cac;if(roughnessFactor<.62)radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);else radiance+=uIrr*.36*cac;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rg_;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nW,0.)).xyz);"),_i(x)};{let x=new Ye(s,a);x.renderOrder=7,Kt.add(x)}let l=[],u=[],f=[],h=[[0,0],[-.018,-.006],[-.034,-.022],[-.04,-.05],[-.04,-3]];for(let x=0;x<=1;x++)for(let[m,M]of h)l.push(x?1500:rr?-92:-1500,M,m),f.push(((x?1500:rr?-92:-1500)+20)/40,1-Math.min(1.1,.02-M*.5)/33);let d=h.length;for(let x=0;x<d-1;x++)u.push(x,x+1,d+x,d+x,x+1,d+x+1);let v=new ct;v.setAttribute("position",new Qe(new Float32Array(l),3)),v.setAttribute("uv",new Qe(new Float32Array(f),2)),v.setIndex(u),v.computeVertexNormals();let A=new _t({map:i,roughness:.85,side:2});A.onBeforeCompile=x=>_i(x),Kt.add(new Ye(v,A))}var Bi={value:0},bt={x:0,z:28,a:0,b:-.16,vx:0,vz:0},jr={},Ff=0,hc=yi("manche"),Vf=yi("bout");function yx(i,e){jr[i.pointerId]=e}$r.addEventListener("pointerdown",i=>{$r.setPointerCapture(i.pointerId);let e=i.clientX<innerWidth*.5&&!Object.values(jr).some(t=>t.g);yx(i,{g:e,x0:i.clientX,y0:i.clientY,x:i.clientX,y:i.clientY}),e&&(hc.style.left=i.clientX-58+"px",hc.style.top=i.clientY-58+"px",hc.classList.add("on")),yi("mot").classList.remove("on")});$r.addEventListener("pointermove",i=>{let e=jr[i.pointerId];if(e&&(e.g||(bt.a-=(i.clientX-e.x)*.0052,bt.b=Math.max(-1.35,Math.min(.55,bt.b-(i.clientY-e.y)*.0045))),e.x=i.clientX,e.y=i.clientY,e.g)){let t=e.x-e.x0,n=e.y-e.y0,r=Math.hypot(t,n),s=Math.min(1,46/(r||1));Vf.style.transform=`translate(${t*s}px,${n*s}px)`}});var Hf=i=>{let e=jr[i.pointerId];e&&e.g&&(hc.classList.remove("on"),Vf.style.transform=""),delete jr[i.pointerId]};$r.addEventListener("pointerup",Hf);$r.addEventListener("pointercancel",Hf);var An=Math.min(2,devicePixelRatio||1);function Qs(){Rt.setPixelRatio(An),Rt.setSize(innerWidth,innerHeight,!1),Tn.aspect=innerWidth/innerHeight,Tn.fov=innerHeight>innerWidth?66:52,Tn.updateProjectionMatrix()}addEventListener("resize",Qs);Qs();var vi=new Mt;function Mx(){let i=Tn.fov*Math.PI/360,e=Math.atan(Math.tan(i)*Tn.aspect),t=Math.abs(bt.b)+i,n=t>1.35?4:Math.atan(Math.tan(e)/Math.cos(t))+.06,r=1,s=-1;if(n>3)r=-1,s=1;else for(let a=0;a<=12;a++){let l=Math.cos(bt.a-n+n*a/6);l<r&&(r=l),l>s&&(s=l)}let o=r<.01,c=s>-.01;vi.visible=o,mn&&(mn.G.visible=c||bt.z<4),Nn&&(Nn.mer.visible=c)}function $l(i){let e=0,t=0;for(let u of Object.values(jr))if(u.g){let f=u.x-u.x0,h=u.y-u.y0,d=Math.hypot(f,h);if(d>6){let v=Math.min(1,(d-6)/40)/d;e=f*v,t=h*v}}let n=Math.cos(bt.a),r=Math.sin(bt.a),s=3.1,o=(e*n+t*r)*s,c=(-e*r+t*n)*s,a=1-Math.exp(-i*9);if(bt.vx+=(o-bt.vx)*a,bt.vz+=(c-bt.vz)*a,bt.x=Math.max(rr?-19.9:-19.5,Math.min(19.5,bt.x+bt.vx*i)),bt.z=Math.max(.45,Math.min(32.5,bt.z+bt.vz*i)),mn)for(let u of mn.BO){let f=bt.x-u,h=bt.z-.78,d=Math.hypot(f,h)||.001;d<.72&&(bt.x=u+f/d*.72,bt.z=Math.max(.45,.78+h/d*.72))}let l=Math.hypot(bt.vx,bt.vz);Ff+=l*i*4.3,Tn.position.set(bt.x,1.66+Math.sin(Ff*2)*.012*Math.min(1,l),bt.z),Tn.rotation.set(bt.b,bt.a,0,"YXZ"),window.__pret&&Mx()}var Bf=0,Js=0,Ks=0,fc=0,$s=0,pc=!1,dc=5,Zs=0,Jl=3,Of=An,Zl=Math.min(1.15,An);function Wf(i){if(Jl>0){Jl--;return}Zs>0&&Zs--,i<53?($s=0,++fc>1&&(fc=0,Zs>0?(dc=Math.min(600,dc*4),Zs=0,An=Math.max(Zl,An-.1),Qs()):pc?An>Zl&&(An=Math.max(Zl,An-.2),Qs()):pc=!0)):(fc=0,i>=57&&An<Of-.01?++$s>=dc&&($s=0,Zs=5,An=Math.min(Of,An+.1),Qs()):$s=0)}document.addEventListener("visibilitychange",()=>{Jl=2,fc=$s=Js=Ks=0});function Ql(i){let e=(i-Bf)/1e3||0,t=Math.min(.05,e);if(Bf=i,Bi.value+=t,$l(t),Mi&&Mi.userData.vit(Bi.value,Tn),Qr&&Qr.userData.vit(Bi.value),Nn&&(Nn.m.uniforms.t.value=Bi.value),Ut&&(Ut.avance(t),(!pc||Js&1)&&Ut.carreau()),Rt.render(Kt,Tn),e<1&&(Js++,Ks+=e),Ks>1){let n=Js/Ks;yi("ips").textContent=Math.round(n)+" images/s \xB7 "+An.toFixed(1),Wf(n),Js=Ks=0}Kl||requestAnimationFrame(Ql)}var Kl=0;Promise.all([_x(),px()]).then(()=>{$l(0),Rt.render(Kt,Tn),Mi&&(Mi.userData.allege(),Qr&&Qr.userData.allege(),Jr(mn.pieces)),yi("mot").classList.add("on"),setTimeout(()=>yi("mot").classList.remove("on"),4200),document.body.classList.add("pret"),window.__pret=1,requestAnimationFrame(Ql)}).catch(i=>{if(console.error(i),window.__panne)return window.__panne();yi("mot").textContent="Le sol ne se charge pas. V\xE9rifie ta connexion et recharge la page.",yi("mot").classList.add("on")});window.__q={bat:()=>mn,regle(i){return Wf(i),[+An.toFixed(2),pc,dc]},mer:()=>Nn,J:bt,cam:Tn,ciel:()=>Ut,sc:Kt,so:un,gl:Rt,ambiance:kf,voir(i,e,t,n){Kl=1,Object.assign(bt,{x:i,z:e,a:t,b:n,vx:0,vz:0}),$l(0),Mi&&Mi.userData.vit(2.5,Tn),Rt.render(Kt,Tn)},info:Rt.info,reprend(){Kl=0,requestAnimationFrame(Ql)}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
