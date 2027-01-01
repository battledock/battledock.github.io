var eh=0,al=1,th=2;var ji=1,nh=2,kr=3,Ui=0,Yt=1,Ht=2,gi=0,Vr=1,xi=2,cl=3,ll=4,ih=5;var er=100,rh=101,sh=102,oh=103,ah=104,ch=200,lh=201,uh=202,hh=203,ul=204,hl=205,fh=206,dh=207,ph=208,mh=209,gh=210,xh=211,vh=212,_h=213,yh=214,Go=0,ko=1,Vo=2,Ar=3,Ho=4,Wo=5,qo=6,Xo=7,ya=0,Mh=1,Sh=2,jn=0,fl=1,dl=2,pl=3,ml=4,gl=5,zs=6,xl=7;var vl=300,vi=301,Fi=302,Gs=303,ks=304,en=1e3,Cn=1001,qt=1002,zt=1003,Ma=1004;var _l=1005;var kt=1006,bh=1007;var _i=1008;var rn=1009,yl=1010,Ml=1011,Hr=1012,Sa=1013,Wn=1014,gn=1015,wn=1016,ba=1017,wa=1018,tr=1020,Sl=35902,bl=35899,wl=1021,Al=1022,An=1023,Kn=1026,ei=1027,Wr=1028,Aa=1029,Bi=1030,Ta=1031;var Ea=1033,Vs=33776,Hs=33777,Ws=33778,qs=33779,Ra=35840,Ca=35841,Pa=35842,Ia=35843,La=36196,Da=37492,Na=37496,Ua=37488,Fa=37489,Xs=37490,Ba=37491,Oa=37808,za=37809,Ga=37810,ka=37811,Va=37812,Ha=37813,Wa=37814,qa=37815,Xa=37816,Ya=37817,Za=37818,Ka=37819,Ja=37820,$a=37821,Qa=36492,ja=36494,ec=36495,tc=36283,nc=36284,Ys=36285,ic=36286;var ps=2300,Yo=2301,Bo=2302,Jc=2303,$c=2400,Qc=2401,jc=2402;var wh=3200;var Zs=0,Ah=1,Ut="",At="srgb",ms="srgb-linear",gs="linear",wt="srgb";var Oo=7680;var Th=519,Eh=512,Rh=513,Ch=514,Tl=515,Ph=516,Ih=517,El=518,Rl=519,Lh=35044;var Cl="300 es",Pn=2e3,Tr=2001;function ad(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var cd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cd.Float16Array=Float16Array);function ld(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dh(){let i=Er("canvas");return i.style.display="block",i}var xu={},Rr=null;function Pl(...i){let e="THREE."+i.shift();Rr?Rr("log",e,...i):console.log(e,...i)}function Nh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=Nh(i);let e="THREE."+i.shift();if(Rr)Rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=Nh(i);let e="THREE."+i.shift();if(Rr)Rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zn(...i){let e=i.join(" ");e in xu||(xu[e]=!0,it(...i))}function Uh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Fh={[Go]:Go,[Vo]:qo,[Ho]:Ho,[Ar]:Wo,[ko]:ko,[qo]:Vo,[Xo]:Xo,[Wo]:Ar},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bc=Math.PI/180,Zo=180/Math.PI;function qr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function ud(i,e){return(i%e+e)%e}function wc(i,e,t){return(1-t)*i+t*e}function rc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Il(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function fd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,c){let a=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3],h=s[o+0],p=s[o+1],g=s[o+2],A=s[o+3];if(f!==A||a!==h||l!==p||u!==g){let v=a*h+l*p+u*g+f*A;v<0&&(h=-h,p=-p,g=-g,A=-A,v=-v);let m=1-c;if(v<.9995){let S=Math.acos(v),E=Math.sin(S);m=Math.sin(m*S)/E,c=Math.sin(c*S)/E,a=a*m+h*c,l=l*m+p*c,u=u*m+g*c,f=f*m+A*c}else{a=a*m+h*c,l=l*m+p*c,u=u*m+g*c,f=f*m+A*c;let S=1/Math.sqrt(a*a+l*l+u*u+f*f);a*=S,l*=S,u*=S,f*=S}}e[t]=a,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let c=n[r],a=n[r+1],l=n[r+2],u=n[r+3],f=s[o],h=s[o+1],p=s[o+2],g=s[o+3];return e[t]=c*g+u*f+a*p-l*h,e[t+1]=a*g+u*h+l*f-c*p,e[t+2]=l*g+u*p+c*h-a*f,e[t+3]=u*g-c*f-a*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,c=Math.cos,a=Math.sin,l=c(n/2),u=c(r/2),f=c(s/2),h=a(n/2),p=a(r/2),g=a(s/2);switch(o){case"XYZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"YZX":this._x=h*u*f+l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f-h*p*g;break;case"XZY":this._x=h*u*f-l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f+h*p*g;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],c=t[5],a=t[9],l=t[2],u=t[6],f=t[10],h=n+c+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-a)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(n>c&&n>f){let p=2*Math.sqrt(1+n-c-f);this._w=(u-a)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(c>f){let p=2*Math.sqrt(1+c-n-f);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(a+u)/p}else{let p=2*Math.sqrt(1+f-n-c);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(a+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=t._x,a=t._y,l=t._z,u=t._w;return this._x=n*u+o*c+r*l-s*a,this._y=r*u+o*a+s*c-n*l,this._z=s*u+o*l+n*a-r*c,this._w=o*u-n*c-r*a-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,s=-s,o=-o,c=-c);let a=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);a=Math.sin(a*l)/u,t=Math.sin(t*l)/u,this._x=this._x*a+n*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},re=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,c=e.z,a=e.w,l=2*(o*r-c*n),u=2*(c*t-s*r),f=2*(s*n-o*t);return this.x=t+a*l+o*f-c*u,this.y=n+a*u+c*l-s*f,this.z=r+a*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,c=t.y,a=t.z;return this.x=r*a-s*c,this.y=s*o-n*a,this.z=n*c-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ac.copy(this).projectOnVector(e),this.sub(Ac)}reflect(e){return this.sub(Ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ac=new re,vu=new It,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,a,l)}set(e,t,n,r,s,o,c,a,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=c,u[3]=t,u[4]=s,u[5]=a,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[3],a=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],g=n[8],A=r[0],v=r[3],m=r[6],S=r[1],E=r[4],x=r[7],N=r[2],R=r[5],d=r[8];return s[0]=o*A+c*S+a*N,s[3]=o*v+c*E+a*R,s[6]=o*m+c*x+a*d,s[1]=l*A+u*S+f*N,s[4]=l*v+u*E+f*R,s[7]=l*m+u*x+f*d,s[2]=h*A+p*S+g*N,s[5]=h*v+p*E+g*R,s[8]=h*m+p*x+g*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8];return t*o*u-t*c*l-n*s*u+n*c*a+r*s*l-r*o*a}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],f=u*o-c*l,h=c*a-u*s,p=l*s-o*a,g=t*f+n*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/g;return e[0]=f*A,e[1]=(r*l-u*n)*A,e[2]=(c*n-r*o)*A,e[3]=h*A,e[4]=(u*t-r*a)*A,e[5]=(r*s-c*t)*A,e[6]=p*A,e[7]=(n*a-l*t)*A,e[8]=(o*t-n*s)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,c){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*o+l*c)+o+e,-r*l,r*a,-r*(-l*o+a*c)+c+t,0,0,1),this}scale(e,t){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tc.makeScale(e,t)),this}rotate(e){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tc.makeRotation(-e)),this}translate(e,t){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tc=new at,_u=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dd(){let i={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(r.r=ui(r.r),r.g=ui(r.g),r.b=ui(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(r.r=wr(r.r),r.g=wr(r.g),r.b=wr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ut?gs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ms]:{primaries:e,whitePoint:n,transfer:gs,toXYZ:_u,fromXYZ:yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:_u,fromXYZ:yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),i}var pt=dd();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,Ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=Er("canvas")),lr.width=e.width,lr.height=e.height;let r=lr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ui(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pd=0,Cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=qr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,c=r.length;o<c;o++)r[o].isDataTexture?s.push(Ec(r[o].image)):s.push(Ec(r[o]))}else s=Ec(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var md=0,Rc=new re,ln=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,r=Cn,s=kt,o=_i,c=An,a=rn,l=i.DEFAULT_ANISOTROPY,u=Ut){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=qr(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rc).x}get height(){return this.source.getSize(Rc).y}get depth(){return this.source.getSize(Rc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case en:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case qt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case en:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case qt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=vl;ln.DEFAULT_ANISOTROPY=1;var Tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,a=e.elements,l=a[0],u=a[4],f=a[8],h=a[1],p=a[5],g=a[9],A=a[2],v=a[6],m=a[10];if(Math.abs(u-h)<.01&&Math.abs(f-A)<.01&&Math.abs(g-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+A)<.1&&Math.abs(g+v)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,x=(p+1)/2,N=(m+1)/2,R=(u+h)/4,d=(f+A)/4,M=(g+v)/4;return E>x&&E>N?E<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(E),r=R/n,s=d/n):x>N?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=R/r,s=M/r):N<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),n=d/s,r=M/s),this.set(n,r,s,t),this}let S=Math.sqrt((v-g)*(v-g)+(f-A)*(f-A)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(v-g)/S,this.y=(f-A)/S,this.z=(h-u)/S,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jo=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new ln({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let c=this.textures[s],a=c.images?c.images[0]:c.image;a.width=e,a.height=t,a.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ji=class extends ln{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=zt,this.minFilter=zt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pr=class extends ln{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=zt,this.minFilter=zt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,c,a,l,u,f,h,p,g,A,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,a,l,u,f,h,p,g,A,v)}set(e,t,n,r,s,o,c,a,l,u,f,h,p,g,A,v){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=c,m[13]=a,m[2]=l,m[6]=u,m[10]=f,m[14]=h,m[3]=p,m[7]=g,m[11]=A,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ur.setFromMatrixColumn(e,0).length(),s=1/ur.setFromMatrixColumn(e,1).length(),o=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),c=Math.sin(n),a=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,p=o*f,g=c*u,A=c*f;t[0]=a*u,t[4]=-a*f,t[8]=l,t[1]=p+g*l,t[5]=h-A*l,t[9]=-c*a,t[2]=A-h*l,t[6]=g+p*l,t[10]=o*a}else if(e.order==="YXZ"){let h=a*u,p=a*f,g=l*u,A=l*f;t[0]=h+A*c,t[4]=g*c-p,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-c,t[2]=p*c-g,t[6]=A+h*c,t[10]=o*a}else if(e.order==="ZXY"){let h=a*u,p=a*f,g=l*u,A=l*f;t[0]=h-A*c,t[4]=-o*f,t[8]=g+p*c,t[1]=p+g*c,t[5]=o*u,t[9]=A-h*c,t[2]=-o*l,t[6]=c,t[10]=o*a}else if(e.order==="ZYX"){let h=o*u,p=o*f,g=c*u,A=c*f;t[0]=a*u,t[4]=g*l-p,t[8]=h*l+A,t[1]=a*f,t[5]=A*l+h,t[9]=p*l-g,t[2]=-l,t[6]=c*a,t[10]=o*a}else if(e.order==="YZX"){let h=o*a,p=o*l,g=c*a,A=c*l;t[0]=a*u,t[4]=A-h*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-c*u,t[2]=-l*u,t[6]=p*f+g,t[10]=h-A*f}else if(e.order==="XZY"){let h=o*a,p=o*l,g=c*a,A=c*l;t[0]=a*u,t[4]=-f,t[8]=l*u,t[1]=h*f+A,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=c*u,t[10]=A*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gd,e,xd)}lookAt(e,t,n){let r=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ti.crossVectors(n,yn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ti.crossVectors(n,yn)),Ti.normalize(),oo.crossVectors(yn,Ti),r[0]=Ti.x,r[4]=oo.x,r[8]=yn.x,r[1]=Ti.y,r[5]=oo.y,r[9]=yn.y,r[2]=Ti.z,r[6]=oo.z,r[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[4],a=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],g=n[2],A=n[6],v=n[10],m=n[14],S=n[3],E=n[7],x=n[11],N=n[15],R=r[0],d=r[4],M=r[8],C=r[12],w=r[1],O=r[5],ie=r[9],te=r[13],ae=r[2],U=r[6],H=r[10],$=r[14],B=r[3],Z=r[7],X=r[11],oe=r[15];return s[0]=o*R+c*w+a*ae+l*B,s[4]=o*d+c*O+a*U+l*Z,s[8]=o*M+c*ie+a*H+l*X,s[12]=o*C+c*te+a*$+l*oe,s[1]=u*R+f*w+h*ae+p*B,s[5]=u*d+f*O+h*U+p*Z,s[9]=u*M+f*ie+h*H+p*X,s[13]=u*C+f*te+h*$+p*oe,s[2]=g*R+A*w+v*ae+m*B,s[6]=g*d+A*O+v*U+m*Z,s[10]=g*M+A*ie+v*H+m*X,s[14]=g*C+A*te+v*$+m*oe,s[3]=S*R+E*w+x*ae+N*B,s[7]=S*d+E*O+x*U+N*Z,s[11]=S*M+E*ie+x*H+N*X,s[15]=S*C+E*te+x*$+N*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],c=e[5],a=e[9],l=e[13],u=e[2],f=e[6],h=e[10],p=e[14],g=e[3],A=e[7],v=e[11],m=e[15],S=a*p-l*h,E=c*p-l*f,x=c*h-a*f,N=o*p-l*u,R=o*h-a*u,d=o*f-c*u;return t*(A*S-v*E+m*x)-n*(g*S-v*N+m*R)+r*(g*E-A*N+m*d)-s*(g*x-A*R+v*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],c=e[9],a=e[2],l=e[6],u=e[10];return t*(o*u-c*l)-n*(s*u-c*a)+r*(s*l-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],f=e[9],h=e[10],p=e[11],g=e[12],A=e[13],v=e[14],m=e[15],S=t*c-n*o,E=t*a-r*o,x=t*l-s*o,N=n*a-r*c,R=n*l-s*c,d=r*l-s*a,M=u*A-f*g,C=u*v-h*g,w=u*m-p*g,O=f*v-h*A,ie=f*m-p*A,te=h*m-p*v,ae=S*te-E*ie+x*O+N*w-R*C+d*M;if(ae===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/ae;return e[0]=(c*te-a*ie+l*O)*U,e[1]=(r*ie-n*te-s*O)*U,e[2]=(A*d-v*R+m*N)*U,e[3]=(h*R-f*d-p*N)*U,e[4]=(a*w-o*te-l*C)*U,e[5]=(t*te-r*w+s*C)*U,e[6]=(v*x-g*d-m*E)*U,e[7]=(u*d-h*x+p*E)*U,e[8]=(o*ie-c*w+l*M)*U,e[9]=(n*w-t*ie-s*M)*U,e[10]=(g*R-A*x+m*S)*U,e[11]=(f*x-u*R-p*S)*U,e[12]=(c*C-o*O-a*M)*U,e[13]=(t*O-n*C+r*M)*U,e[14]=(A*E-g*N-v*S)*U,e[15]=(u*N-f*E+h*S)*U,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,c=e.y,a=e.z,l=s*o,u=s*c;return this.set(l*o+n,l*c-r*a,l*a+r*c,0,l*c+r*a,u*c+n,u*a-r*o,0,l*a-r*c,u*a+r*o,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,c=t._z,a=t._w,l=s+s,u=o+o,f=c+c,h=s*l,p=s*u,g=s*f,A=o*u,v=o*f,m=c*f,S=a*l,E=a*u,x=a*f,N=n.x,R=n.y,d=n.z;return r[0]=(1-(A+m))*N,r[1]=(p+x)*N,r[2]=(g-E)*N,r[3]=0,r[4]=(p-x)*R,r[5]=(1-(h+m))*R,r[6]=(v+S)*R,r[7]=0,r[8]=(g+E)*d,r[9]=(v-S)*d,r[10]=(1-(h+A))*d,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=ur.set(r[0],r[1],r[2]).length(),c=ur.set(r[4],r[5],r[6]).length(),a=ur.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Bn.copy(this);let l=1/o,u=1/c,f=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,t.setFromRotationMatrix(Bn),n.x=o,n.y=c,n.z=a,this}makePerspective(e,t,n,r,s,o,c=Pn,a=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r),g,A;if(a)g=s/(o-s),A=o*s/(o-s);else if(c===Pn)g=-(o+s)/(o-s),A=-2*o*s/(o-s);else if(c===Tr)g=-o/(o-s),A=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=A,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,c=Pn,a=!1){let l=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),p=-(n+r)/(n-r),g,A;if(a)g=1/(o-s),A=o/(o-s);else if(c===Pn)g=-2/(o-s),A=-(o+s)/(o-s);else if(c===Tr)g=-1/(o-s),A=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=A,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new re,Bn=new ot,gd=new re(0,0,0),xd=new re(1,1,1),Ti=new re,oo=new re,yn=new re,Mu=new ot,Su=new It,In=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],c=r[8],a=r[1],l=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,p),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(c,p));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Su.setFromEuler(this),this.setFromQuaternion(Su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var xs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vd=0,bu=new re,hr=new It,ri=new ot,ao=new re,ss=new re,_d=new re,yd=new It,wu=new re(1,0,0),Au=new re(0,1,0),Tu=new re(0,0,1),Eu={type:"added"},Md={type:"removed"},fr={type:"childadded",child:null},Cc={type:"childremoved",child:null},Pc=!0,Ic=!0,vn=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new re,t=new In,n=new It,r=new re(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new at}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Pc,this.matrixWorldAutoUpdate=Ic,this.matrixWorldNeedsUpdate=!1,this.layers=new xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(wu,e)}rotateY(e){return this.rotateOnAxis(Au,e)}rotateZ(e){return this.rotateOnAxis(Tu,e)}translateOnAxis(e,t){return bu.copy(e).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wu,e)}translateY(e){return this.translateOnAxis(Au,e)}translateZ(e){return this.translateOnAxis(Tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(ss,ao,this.up):ri.lookAt(ao,ss,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),hr.setFromRotationMatrix(ri),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eu),fr.child=e,this.dispatchEvent(fr),fr.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Md),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eu),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,e,_d),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,yd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,u=a.length;l<u;l++){let f=a[l];s(e.shapes,f)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(s(e.materials,this.material[a]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];r.animations.push(s(e.animations,a))}}if(t){let c=o(e.geometries),a=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);c.length>0&&(n.geometries=c),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(c){let a=[];for(let l in c){let u=c[l];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic=e}};vn.DEFAULT_UP=new re(0,1,0);var bt=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sd={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new re,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new re),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new re,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new re,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let A of e.hand.values()){let v=t.getJointPose(A,n),m=this._getHandJoint(l,A);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return c!==null&&(c.visible=r!==null),a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function Lc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=pt.workingColorSpace){if(e=ud(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Lc(o,s,e+1/3),this.g=Lc(o,s,e),this.b=Lc(o,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,t=At){function n(s){s!==void 0&&parseFloat(s)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],c=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=Bh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return pt.workingToColorSpace(cn.copy(this),e),Math.round(ht(cn.r*255,0,255))*65536+Math.round(ht(cn.g*255,0,255))*256+Math.round(ht(cn.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(cn.copy(this),t);let n=cn.r,r=cn.g,s=cn.b,o=Math.max(n,r,s),c=Math.min(n,r,s),a,l,u=(c+o)/2;if(c===o)a=0,l=0;else{let f=o-c;switch(l=u<=.5?f/(o+c):f/(2-o-c),o){case n:a=(r-s)/f+(r<s?6:0);break;case r:a=(s-n)/f+2;break;case s:a=(n-r)/f+4;break}a/=6}return e.h=a,e.s=l,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=At){pt.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,r=cn.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(Wi),On.s===0&&(On.h=Wi.h),Wi.s===0&&(Wi.h=On.h);let n=wc(On.h,Wi.h,t),r=wc(On.s,Wi.s,t),s=wc(On.l,Wi.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new qe;qe.NAMES=Bh;var vs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var hi=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new re,si=new re,Dc=new re,oi=new re,dr=new re,pr=new re,Ru=new re,Nc=new re,Uc=new re,Fc=new re,Bc=new Tt,Oc=new Tt,zc=new Tt,_s=class i{constructor(e=new re,t=new re,n=new re){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),zn.subVectors(e,t),r.cross(zn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){zn.subVectors(r,t),si.subVectors(n,t),Dc.subVectors(e,t);let o=zn.dot(zn),c=zn.dot(si),a=zn.dot(Dc),l=si.dot(si),u=si.dot(Dc),f=o*l-c*c;if(f===0)return s.set(0,0,0),null;let h=1/f,p=(l*a-c*u)*h,g=(o*u-c*a)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,r,s,o,c,a){return this.getBarycoord(e,t,n,r,oi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,oi.x),a.addScaledVector(o,oi.y),a.addScaledVector(c,oi.z),a)}static getInterpolatedAttribute(e,t,n,r,s,o){return Bc.setScalar(0),Oc.setScalar(0),zc.setScalar(0),Bc.fromBufferAttribute(e,t),Oc.fromBufferAttribute(e,n),zc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Bc,s.x),o.addScaledVector(Oc,s.y),o.addScaledVector(zc,s.z),o}static isFrontFacing(e,t,n,r){return zn.subVectors(n,t),si.subVectors(e,t),zn.cross(si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),zn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,c;dr.subVectors(r,n),pr.subVectors(s,n),Nc.subVectors(e,n);let a=dr.dot(Nc),l=pr.dot(Nc);if(a<=0&&l<=0)return t.copy(n);Uc.subVectors(e,r);let u=dr.dot(Uc),f=pr.dot(Uc);if(u>=0&&f<=u)return t.copy(r);let h=a*f-u*l;if(h<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),t.copy(n).addScaledVector(dr,o);Fc.subVectors(e,s);let p=dr.dot(Fc),g=pr.dot(Fc);if(g>=0&&p<=g)return t.copy(s);let A=p*l-a*g;if(A<=0&&l>=0&&g<=0)return c=l/(l-g),t.copy(n).addScaledVector(pr,c);let v=u*g-p*f;if(v<=0&&f-u>=0&&p-g>=0)return Ru.subVectors(s,r),c=(f-u)/(f-u+(p-g)),t.copy(r).addScaledVector(Ru,c);let m=1/(v+A+h);return o=A*m,c=h*m,t.copy(n).addScaledVector(dr,o).addScaledVector(pr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$n=class{constructor(e=new re(1/0,1/0,1/0),t=new re(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=s.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(s,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(os),lo.subVectors(this.max,os),mr.subVectors(e.a,os),gr.subVectors(e.b,os),xr.subVectors(e.c,os),!Gc(bd,mr,gr,xr,lo)))return!1;Ei.subVectors(gr,mr),Ri.subVectors(xr,gr),qi.subVectors(mr,xr);let t=[0,-Ei.z,Ei.y,0,-Ri.z,Ri.y,0,-qi.z,qi.y,Ei.z,0,-Ei.x,Ri.z,0,-Ri.x,qi.z,0,-qi.x,-Ei.y,Ei.x,0,-Ri.y,Ri.x,0,-qi.y,qi.x,0];return Gc(t,mr,gr,xr,lo)?(uo.crossVectors(Ei,Ri),t=[uo.x,uo.y,uo.z],Gc(t,mr,gr,xr,lo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new re,new re,new re,new re,new re,new re,new re,new re],Gn=new re,co=new $n,mr=new re,gr=new re,xr=new re,Ei=new re,Ri=new re,qi=new re,os=new re,lo=new re,uo=new re,Xi=new re,bd=[1,0,0,0,1,0,0,0,1];function Gc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Xi.fromArray(i,s);let c=r.x*Math.abs(Xi.x)+r.y*Math.abs(Xi.y)+r.z*Math.abs(Xi.z),a=e.dot(Xi),l=t.dot(Xi),u=n.dot(Xi);if(Math.max(-Math.max(a,l,u),Math.min(a,l,u))>c)return!1}return!0}var Wt=new re,ho=new Pe,wd=0,Je=class extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lh,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?Il(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fd(e,this.array)}};var Lr=class extends Je{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Dr=class extends Je{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends Je{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ad=new $n,as=new re,kc=new re,fi=class{constructor(e=new re,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ad.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);let t=as.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(as,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(kc)),this.expandByPoint(as.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Td=0,Rn=new ot,Vc=new vn,vr=new re,Mn=new $n,cs=new $n,Xn=new re,fo=new re,po=new re,st=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ad(e)?Dr:Lr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new at().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Vc.lookAt(e),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new re(-1/0,-1/0,-1/0),new re(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Mn.setFromBufferAttribute(s),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,Mn.min),po.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new re,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let c=t[s];cs.setFromBufferAttribute(c),this.morphTargetsRelative?(fo.addVectors(Mn.min,cs.min),po.addVectors(Mn.max,cs.max),Mn.expandByPoint(fo),Mn.expandByPoint(po)):(Mn.expandByPoint(cs.min),Mn.expandByPoint(cs.max))}Mn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Xn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Xn));if(t)for(let s=0,o=t.length;s<o;s++){let c=t[s],a=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)Xn.fromBufferAttribute(c,l),a&&(vr.fromBufferAttribute(e,l),Xn.add(vr)),r=Math.max(r,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Je(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],a=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)c[C]=new re,a[C]=new re;let u=new re,f=new re,h=new re,p=new Pe,g=new Pe,A=new Pe,v=new re,m=new re;function S(C,w,O){l[C]=l[w]=l[O]=1,u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,w),h.fromBufferAttribute(n,O),p.fromBufferAttribute(s,C),g.fromBufferAttribute(s,w),A.fromBufferAttribute(s,O),f.sub(u),h.sub(u),g.sub(p),A.sub(p);let ie=1/(g.x*A.y-A.x*g.y);isFinite(ie)&&(v.copy(f).multiplyScalar(A.y).addScaledVector(h,-g.y).multiplyScalar(ie),m.copy(h).multiplyScalar(g.x).addScaledVector(f,-A.x).multiplyScalar(ie),c[C].add(v),c[w].add(v),c[O].add(v),a[C].add(m),a[w].add(m),a[O].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,w=E.length;C<w;++C){let O=E[C],ie=O.start,te=O.count;for(let ae=ie,U=Math.min(e.count,ie+te);ae<U;ae+=3)S(e.getX(ae+0),e.getX(ae+1),e.getX(ae+2))}let x=new re,N=new re,R=new re,d=new re;function M(C){R.fromBufferAttribute(r,C),d.copy(R);let w=c[C];x.copy(w),x.sub(R.multiplyScalar(R.dot(w))).normalize(),x.lengthSq()===0&&(Math.abs(d.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(d,x).normalize()),N.crossVectors(d,w);let ie=N.dot(a[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,ie)}for(let C=0,w=n.count;C<w;++C)l[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Je(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let r=new re,s=new re,o=new re,c=new re,a=new re,l=new re,u=new re,f=new re;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),A=e.getX(h+1),v=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,A),o.fromBufferAttribute(t,v),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),c.fromBufferAttribute(n,g),a.fromBufferAttribute(n,A),l.fromBufferAttribute(n,v),c.add(u),a.add(u),l.add(u),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(A,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xn.fromBufferAttribute(e,t),Xn.normalize(),e.setXYZ(t,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function e(c,a){let l=c.array,u=c.itemSize,f=c.normalized,h=new l.constructor(a.length*u),p=0,g=0;for(let A=0,v=a.length;A<v;A++){c.isInterleavedBufferAttribute?p=a[A]*c.data.stride+c.offset:p=a[A]*u;for(let m=0;m<u;m++)h[g++]=l[p++]}return new Je(h,u,f)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let c in r){let a=r[c],l=e(a,n);t.setAttribute(c,l)}let s=this.morphAttributes;for(let c in s){let a=[],l=s[c];for(let u=0,f=l.length;u<f;u++){let h=l[u],p=e(h,n);a.push(p)}t.morphAttributes[c]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let r={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],u=[];for(let f=0,h=l.length;f<h;f++){let p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(r[a]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hc=new re,Ed=new re,Rd=new at,kn=class{constructor(e=new re(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Hc.subVectors(n,t).cross(Ed.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Hc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rd.getNormalMatrix(e),r=this.coplanarPoint(Hc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cd=0,Qn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=Vr,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=hl,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let c in s){let a=s[c];delete a.metadata,o.push(a)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ci=new re,Wc=new re,mo=new re,go=new re,ys=class{constructor(e=new re,t=new re(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Wc.copy(e).add(t).multiplyScalar(.5),mo.copy(t).sub(e).normalize(),go.copy(this.origin).sub(Wc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(mo),c=go.dot(this.direction),a=-go.dot(mo),l=go.lengthSq(),u=Math.abs(1-o*o),f,h,p,g;if(u>0)if(f=o*a-c,h=o*c-a,g=s*u,f>=0)if(h>=-g)if(h<=g){let A=1/u;f*=A,h*=A,p=f*(f+o*h+2*c)+h*(o*f+h+2*a)+l}else h=s,f=Math.max(0,-(o*h+c)),p=-f*f+h*(h+2*a)+l;else h=-s,f=Math.max(0,-(o*h+c)),p=-f*f+h*(h+2*a)+l;else h<=-g?(f=Math.max(0,-(-o*s+c)),h=f>0?-s:Math.min(Math.max(-s,-a),s),p=-f*f+h*(h+2*a)+l):h<=g?(f=0,h=Math.min(Math.max(-s,-a),s),p=h*(h+2*a)+l):(f=Math.max(0,-(o*s+c)),h=f>0?s:Math.min(Math.max(-s,-a),s),p=-f*f+h*(h+2*a)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+c)),p=-f*f+h*(h+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Wc).addScaledVector(mo,h),p}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),r=ci.dot(ci)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),c=n-o,a=n+o;return a<0?null:c<0?this.at(a,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,c,a,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(c=(e.min.z-h.z)*f,a=(e.max.z-h.z)*f):(c=(e.max.z-h.z)*f,a=(e.min.z-h.z)*f),n>a||c>r)||((c>n||n!==n)&&(n=c),(a<r||r!==r)&&(r=a),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,c=this.direction,a=c.x,l=c.y,u=c.z,f=e.x-o.x,h=e.y-o.y,p=e.z-o.z,g=t.x-o.x,A=t.y-o.y,v=t.z-o.z,m=n.x-o.x,S=n.y-o.y,E=n.z-o.z,x=Math.abs(a),N=Math.abs(l),R=Math.abs(u),d,M,C,w,O,ie,te,ae,U,H,$,B;if(x>=N&&x>=R?(C=a,ie=f,U=g,B=m,a>=0?(d=l,M=u,w=h,O=p,te=A,ae=v,H=S,$=E):(d=u,M=l,w=p,O=h,te=v,ae=A,H=E,$=S)):N>=R?(C=l,ie=h,U=A,B=S,l>=0?(d=u,M=a,w=p,O=f,te=v,ae=g,H=E,$=m):(d=a,M=u,w=f,O=p,te=g,ae=v,H=m,$=E)):(C=u,ie=p,U=v,B=E,u>=0?(d=a,M=l,w=f,O=h,te=g,ae=A,H=m,$=S):(d=l,M=a,w=h,O=f,te=A,ae=g,H=S,$=m)),C===0)return null;let Z=d/C,X=M/C,oe=1/C,Q=w-Z*ie,ce=O-X*ie,q=te-Z*U,k=ae-X*U,ue=H-Z*B,ve=$-X*B,G=ue*k-ve*q,ne=Q*ve-ce*ue,le=q*ce-k*Q;if(r){if(G<0||ne<0||le<0)return null}else if((G<0||ne<0||le<0)&&(G>0||ne>0||le>0))return null;let T=G+ne+le;if(T===0)return null;let V=oe*(G*ie+ne*U+le*B);return(T>0?V<0:V>0)?null:this.at(V/T,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cu=new ot,Yi=new ys,xo=new fi,Pu=new re,vo=new re,_o=new re,yo=new re,Iu=new re,Lu=new re,Du=new re,Mo=new Pe,So=new Pe,bo=new Pe,qc=new Tt,wo=new Tt,Nu=new re,Ao=new re,Ye=class extends vn{constructor(e=new st,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],c=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(o&&a){wo.setScalar(0);for(let l=0,u=o.length;l<u;l++){let f=a[l];f!==0&&(qc.fromBufferAttribute(o[l],t),c?wo.addScaledVector(qc,f):wo.addScaledVector(qc.sub(n),f))}n.add(wo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(s),Yi.copy(e.ray).recast(e.near),!(xo.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(xo,Pu)===null||Yi.origin.distanceToSquared(Pu)>(e.far-e.near)**2))&&(Cu.copy(s).invert(),Yi.copy(e.ray).applyMatrix4(Cu),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,c=s.index,a=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(c!==null)if(Array.isArray(o))for(let g=0,A=h.length;g<A;g++){let v=h[g],m=o[v.materialIndex],S=Math.max(v.start,p.start),E=Math.min(c.count,Math.min(v.start+v.count,p.start+p.count));for(let x=S,N=E;x<N;x+=3){let R=c.getX(x),d=c.getX(x+1),M=c.getX(x+2);r=To(this,m,e,n,l,u,f,R,d,M),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),A=Math.min(c.count,p.start+p.count);for(let v=g,m=A;v<m;v+=3){let S=c.getX(v),E=c.getX(v+1),x=c.getX(v+2);r=To(this,o,e,n,l,u,f,S,E,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(a!==void 0)if(Array.isArray(o))for(let g=0,A=h.length;g<A;g++){let v=h[g],m=o[v.materialIndex],S=Math.max(v.start,p.start),E=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let x=S,N=E;x<N;x+=3){let R=x,d=x+1,M=x+2;r=To(this,m,e,n,l,u,f,R,d,M),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),A=Math.min(a.count,p.start+p.count);for(let v=g,m=A;v<m;v+=3){let S=v,E=v+1,x=v+2;r=To(this,o,e,n,l,u,f,S,E,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function Pd(i,e,t,n,r,s,o,c){let a;if(e.side===Yt?a=n.intersectTriangle(o,s,r,!0,c):a=n.intersectTriangle(r,s,o,e.side===Ui,c),a===null)return null;Ao.copy(c),Ao.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ao);return l<t.near||l>t.far?null:{distance:l,point:Ao.clone(),object:i}}function To(i,e,t,n,r,s,o,c,a,l){i.getVertexAttribute("position",c,vo),i.getVertexAttribute("position",a,_o),i.getVertexAttribute("position",l,yo);let u=Pd(i,e,t,n,vo,_o,yo,Nu);if(u){let f=new re;_s.getBarycoord(Nu,vo,_o,yo,f),r&&(i.getVertexAttribute("uv",c,Mo),i.getVertexAttribute("uv",a,So),i.getVertexAttribute("uv",l,bo),u.uv=new Pe().addScaledVector(Mo,f.x).addScaledVector(So,f.y).addScaledVector(bo,f.z)),s&&(i.getVertexAttribute("uv1",c,Mo),i.getVertexAttribute("uv1",a,So),i.getVertexAttribute("uv1",l,bo),u.uv1=new Pe().addScaledVector(Mo,f.x).addScaledVector(So,f.y).addScaledVector(bo,f.z)),o&&(i.getVertexAttribute("normal",c,Iu),i.getVertexAttribute("normal",a,Lu),i.getVertexAttribute("normal",l,Du),u.normal=new re().addScaledVector(Iu,f.x).addScaledVector(Lu,f.y).addScaledVector(Du,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:c,b:a,c:l,normal:new re,materialIndex:0};_s.getNormal(vo,_o,yo,h.normal),u.face=h,u.barycoord=f}return u}var Ms=class extends ln{constructor(e=null,t=1,n=1,r,s,o,c,a,l=zt,u=zt,f,h){super(null,o,c,a,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class extends Je{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new ot,Uu=new ot,Eo=[],Fu=new $n,Id=new ot,ls=new Ye,us=new fi,_n=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Id)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),Fu.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(Fu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),us.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let c=0;c<n.length;c++)n[c]=r[o+c]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ls.geometry=this.geometry,ls.material=this.material,ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(n),e.ray.intersectsSphere(us)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_r),Uu.multiplyMatrices(n,_r),ls.matrixWorld=Uu,ls.raycast(e,Eo);for(let o=0,c=Eo.length;o<c;o++){let a=Eo[o];a.instanceId=s,a.object=this,t.push(a)}Eo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(r*this.count),r,this.count,Wr,gn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let c=this.geometry.morphTargetsRelative?1:1-o,a=r*e;return s[a]=c,s.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zi=new fi,Ld=new Pe(.5,.5),Ro=new re,Pi=class{constructor(e=new kn,t=new kn,n=new kn,r=new kn,s=new kn,o=new kn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(s),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let r=this.planes,s=e.elements,o=s[0],c=s[1],a=s[2],l=s[3],u=s[4],f=s[5],h=s[6],p=s[7],g=s[8],A=s[9],v=s[10],m=s[11],S=s[12],E=s[13],x=s[14],N=s[15];if(r[0].setComponents(l-o,p-u,m-g,N-S).normalize(),r[1].setComponents(l+o,p+u,m+g,N+S).normalize(),r[2].setComponents(l+c,p+f,m+A,N+E).normalize(),r[3].setComponents(l-c,p-f,m-A,N-E).normalize(),n)r[4].setComponents(a,h,v,x).normalize(),r[5].setComponents(l-a,p-h,m-v,N-x).normalize();else if(r[4].setComponents(l-a,p-h,m-v,N-x).normalize(),t===Pn)r[5].setComponents(l+a,p+h,m+v,N+x).normalize();else if(t===Tr)r[5].setComponents(a,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){Zi.center.set(0,0,0);let t=Ld.distanceTo(e.center);return Zi.radius=.7071067811865476+t,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ro.x=r.normal.x>0?e.max.x:e.min.x,Ro.y=r.normal.y>0?e.max.y:e.min.y,Ro.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bu=new ot,$o=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Bu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Pi),n[r].setFromProjectionMatrix(Bu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Pi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Nr=class extends Qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ou=new ot,el=new ys,Co=new fi,Po=new re,Ss=class extends vn{constructor(e=new st,t=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(r),Co.radius+=s,e.ray.intersectsSphere(Co)===!1)return;Ou.copy(r).invert(),el.copy(e.ray).applyMatrix4(Ou);let c=s/r.getMaxScaleOnAxis(),a=c*c,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=h,A=p;g<A;g++){let v=l.getX(g);Po.fromBufferAttribute(f,v),zu(Po,v,a,r,e,t,this)}}else{let h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=h,A=p;g<A;g++)Po.fromBufferAttribute(f,g),zu(Po,g,a,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}};function zu(i,e,t,n,r,s,o){let c=el.distanceSqToPoint(i);if(c<t){let a=new re;el.closestPointToPoint(i,a),a.applyMatrix4(n);let l=r.ray.origin.distanceTo(a);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(c),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var bs=class extends ln{constructor(e=[],t=vi,n,r,s,o,c,a,l,u){super(e,t,n,r,s,o,c,a,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mn=class extends ln{constructor(e,t,n,r,s,o,c,a,l){super(e,t,n,r,s,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends ln{constructor(e,t,n=Wn,r,s,o,c=zt,a=zt,l,u=Kn,f=1){if(u!==Kn&&u!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,o,c,a,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ws=class extends pi{constructor(e,t=Wn,n=vi,r,s,o=zt,c=zt,a,l=Kn){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,c,a,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},As=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Et=class i extends st{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let c=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let a=[],l=[],u=[],f=[],h=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(f,2));function g(A,v,m,S,E,x,N,R,d,M,C){let w=x/d,O=N/M,ie=x/2,te=N/2,ae=R/2,U=d+1,H=M+1,$=0,B=0,Z=new re;for(let X=0;X<H;X++){let oe=X*O-te;for(let Q=0;Q<U;Q++){let ce=Q*w-ie;Z[A]=ce*S,Z[v]=oe*E,Z[m]=ae,l.push(Z.x,Z.y,Z.z),Z[A]=0,Z[v]=0,Z[m]=R>0?1:-1,u.push(Z.x,Z.y,Z.z),f.push(Q/d),f.push(1-X/M),$+=1}}for(let X=0;X<M;X++)for(let oe=0;oe<d;oe++){let Q=h+oe+U*X,ce=h+oe+U*(X+1),q=h+(oe+1)+U*(X+1),k=h+(oe+1)+U*X;a.push(Q,ce,k),a.push(ce,q,k),B+=6}c.addGroup(p,B,C),p+=B,h+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Qe=class i extends st{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,c=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:a};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],p=[],g=0,A=[],v=n/2,m=0;S(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(p,2));function S(){let x=new re,N=new re,R=0,d=(t-e)/n;for(let M=0;M<=s;M++){let C=[],w=M/s,O=w*(t-e)+e;for(let ie=0;ie<=r;ie++){let te=ie/r,ae=te*a+c,U=Math.sin(ae),H=Math.cos(ae);N.x=O*U,N.y=-w*n+v,N.z=O*H,f.push(N.x,N.y,N.z),x.set(U,d,H).normalize(),h.push(x.x,x.y,x.z),p.push(te,1-w),C.push(g++)}A.push(C)}for(let M=0;M<r;M++)for(let C=0;C<s;C++){let w=A[C][M],O=A[C+1][M],ie=A[C+1][M+1],te=A[C][M+1];(e>0||C!==0)&&(u.push(w,O,te),R+=3),(t>0||C!==s-1)&&(u.push(O,ie,te),R+=3)}l.addGroup(m,R,0),m+=R}function E(x){let N=g,R=new Pe,d=new re,M=0,C=x===!0?e:t,w=x===!0?1:-1;for(let ie=1;ie<=r;ie++)f.push(0,v*w,0),h.push(0,w,0),p.push(.5,.5),g++;let O=g;for(let ie=0;ie<=r;ie++){let ae=ie/r*a+c,U=Math.cos(ae),H=Math.sin(ae);d.x=C*H,d.y=v*w,d.z=C*U,f.push(d.x,d.y,d.z),h.push(0,w,0),R.x=U*.5+.5,R.y=H*.5*w+.5,p.push(R.x,R.y),g++}for(let ie=0;ie<r;ie++){let te=N+ie,ae=O+ie;x===!0?u.push(ae,ae+1,te):u.push(ae+1,ae,te),M+=3}l.addGroup(m,M,x===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qo=class i extends st{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];c(r),l(n),u(),this.setAttribute("position",new gt(s,3)),this.setAttribute("normal",new gt(s.slice(),3)),this.setAttribute("uv",new gt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(S){let E=new re,x=new re,N=new re;for(let R=0;R<t.length;R+=3)p(t[R+0],E),p(t[R+1],x),p(t[R+2],N),a(E,x,N,S)}function a(S,E,x,N){let R=N+1,d=[];for(let M=0;M<=R;M++){d[M]=[];let C=S.clone().lerp(x,M/R),w=E.clone().lerp(x,M/R),O=R-M;for(let ie=0;ie<=O;ie++)ie===0&&M===R?d[M][ie]=C:d[M][ie]=C.clone().lerp(w,ie/O)}for(let M=0;M<R;M++)for(let C=0;C<2*(R-M)-1;C++){let w=Math.floor(C/2);C%2===0?(h(d[M][w+1]),h(d[M+1][w]),h(d[M][w])):(h(d[M][w+1]),h(d[M+1][w+1]),h(d[M+1][w]))}}function l(S){let E=new re;for(let x=0;x<s.length;x+=3)E.x=s[x+0],E.y=s[x+1],E.z=s[x+2],E.normalize().multiplyScalar(S),s[x+0]=E.x,s[x+1]=E.y,s[x+2]=E.z}function u(){let S=new re;for(let E=0;E<s.length;E+=3){S.x=s[E+0],S.y=s[E+1],S.z=s[E+2];let x=v(S)/2/Math.PI+.5,N=m(S)/Math.PI+.5;o.push(x,1-N)}g(),f()}function f(){for(let S=0;S<o.length;S+=6){let E=o[S+0],x=o[S+2],N=o[S+4],R=Math.max(E,x,N),d=Math.min(E,x,N);R>.9&&d<.1&&(E<.2&&(o[S+0]+=1),x<.2&&(o[S+2]+=1),N<.2&&(o[S+4]+=1))}}function h(S){s.push(S.x,S.y,S.z)}function p(S,E){let x=S*3;E.x=e[x+0],E.y=e[x+1],E.z=e[x+2]}function g(){let S=new re,E=new re,x=new re,N=new re,R=new Pe,d=new Pe,M=new Pe;for(let C=0,w=0;C<s.length;C+=9,w+=6){S.set(s[C+0],s[C+1],s[C+2]),E.set(s[C+3],s[C+4],s[C+5]),x.set(s[C+6],s[C+7],s[C+8]),R.set(o[w+0],o[w+1]),d.set(o[w+2],o[w+3]),M.set(o[w+4],o[w+5]),N.copy(S).add(E).add(x).divideScalar(3);let O=v(N);A(R,w+0,S,O),A(d,w+2,E,O),A(M,w+4,x,O)}}function A(S,E,x,N){N<0&&S.x===1&&(o[E]=S.x-1),x.x===0&&x.z===0&&(o[E]=N/2/Math.PI+.5)}function v(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let c=0,a=s-1,l;for(;c<=a;)if(r=Math.floor(c+(a-c)/2),l=n[r]-o,l<0)c=r+1;else if(l>0)a=r-1;else{a=r;break}if(r=a,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,p=(o-u)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),c=this.getPoint(s),a=t||(o.isVector2?new Pe:new re);return a.copy(c).sub(o).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new re,r=[],s=[],o=[],c=new re,a=new ot;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new re)}s[0]=new re,o[0]=new re;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],c),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),c.crossVectors(r[p-1],r[p]),c.length()>Number.EPSILON){c.normalize();let g=Math.acos(ht(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(a.makeRotationAxis(c,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ht(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(c.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(a.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ur=class extends Sn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,c=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=c,this.aRotation=a}getPoint(e,t=new Pe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let c=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=a-this.aX,p=l-this.aY;a=h*u-p*f+this.aX,l=h*f+p*u+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jo=class extends Ur{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ll(){let i=0,e=0,t=0,n=0;function r(s,o,c,a){i=s,e=c,t=-3*s+3*o-2*c-a,n=2*s-2*o+c+a}return{initCatmullRom:function(s,o,c,a,l){r(o,c,l*(c-s),l*(a-o))},initNonuniformCatmullRom:function(s,o,c,a,l,u,f){let h=(o-s)/l-(c-s)/(l+u)+(c-o)/u,p=(c-o)/u-(a-o)/(u+f)+(a-c)/f;h*=u,p*=u,r(o,c,h,p)},calc:function(s){let o=s*s,c=o*s;return i+e*s+t*o+n*c}}}var Gu=new re,ku=new re,Xc=new Ll,Yc=new Ll,Zc=new Ll,Ln=class extends Sn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new re){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,c=Math.floor(o),a=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:a===0&&c===s-1&&(c=s-2,a=1);let l,u;this.closed||c>0?l=r[(c-1)%s]:(ku.subVectors(r[0],r[1]).add(r[0]),l=ku);let f=r[c%s],h=r[(c+1)%s];if(this.closed||c+2<s?u=r[(c+2)%s]:(Gu.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Gu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),p),A=Math.pow(f.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(u),p);A<1e-4&&(A=1),g<1e-4&&(g=A),v<1e-4&&(v=A),Xc.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,g,A,v),Yc.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,g,A,v),Zc.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,g,A,v)}else this.curveType==="catmullrom"&&(Xc.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Yc.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Zc.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Xc.calc(a),Yc.calc(a),Zc.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new re().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vu(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,c=i*i,a=i*c;return(2*t-2*n+s+o)*a+(-3*t+3*n-2*s-o)*c+s*i+t}function Dd(i,e){let t=1-i;return t*t*e}function Nd(i,e){return 2*(1-i)*i*e}function Ud(i,e){return i*i*e}function fs(i,e,t,n){return Dd(i,e)+Nd(i,t)+Ud(i,n)}function Fd(i,e){let t=1-i;return t*t*t*e}function Bd(i,e){let t=1-i;return 3*t*t*i*e}function Od(i,e){return 3*(1-i)*i*i*e}function zd(i,e){return i*i*i*e}function ds(i,e,t,n,r){return Fd(i,e)+Bd(i,t)+Od(i,n)+zd(i,r)}var Ts=class extends Sn{constructor(e=new Pe,t=new Pe,n=new Pe,r=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(ds(e,r.x,s.x,o.x,c.x),ds(e,r.y,s.y,o.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends Sn{constructor(e=new re,t=new re,n=new re,r=new re){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new re){let n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(ds(e,r.x,s.x,o.x,c.x),ds(e,r.y,s.y,o.y,c.y),ds(e,r.z,s.z,o.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Es=class extends Sn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends Sn{constructor(e=new re,t=new re){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rs=class extends Sn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(fs(e,r.x,s.x,o.x),fs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cs=class extends Sn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(fs(e,r.x,s.x,o.x),fs(e,r.y,s.y,o.y),fs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ps=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),c=s-o,a=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Vu(c,a.x,l.x,u.x,f.x),Vu(c,a.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Pe().fromArray(r))}return this}},na=Object.freeze({__proto__:null,ArcCurve:jo,CatmullRomCurve3:Ln,CubicBezierCurve:Ts,CubicBezierCurve3:ea,EllipseCurve:Ur,LineCurve:Es,LineCurve3:ta,QuadraticBezierCurve:Rs,QuadraticBezierCurve3:Cs,SplineCurve:Ps}),ia=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new na[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,c=this.curves[s],a=c.getLength(),l=a===0?0:1-o/a;return c.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],c=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,a=o.getPoints(c);for(let l=0;l<a.length;l++){let u=a[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new na[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Is=class extends ia{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Es(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Rs(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let c=new Ts(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r),new Pe(s,o));return this.curves.push(c),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ps(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let c=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+c,t+a,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,c,a){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,c,a),this}absellipse(e,t,n,r,s,o,c,a){let l=new Ur(e,t,n,r,s,o,c,a);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fr=class extends Is{constructor(e){super(e),this.uuid=qr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Is().fromJSON(r))}return this}};function Gd(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Oh(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let c,a,l;if(n&&(s=qd(i,e,s,t)),i.length>80*t){c=i[0],a=i[1];let u=c,f=a;for(let h=t;h<r;h+=t){let p=i[h],g=i[h+1];p<c&&(c=p),g<a&&(a=g),p>u&&(u=p),g>f&&(f=g)}l=Math.max(u-c,f-a),l=l!==0?32767/l:0}return Ls(s,o,t,c,a,l,0),o}function Oh(i,e,t,n,r){let s;if(r===np(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Hu(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Hu(o/n|0,i[o],i[o+1],s);return s&&Br(s,s.next)&&(Ns(s),s=s.next),s}function $i(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Br(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Ns(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ls(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Jd(i,n,r,s);let c=i;for(;i.prev!==i.next;){let a=i.prev,l=i.next;if(s?Vd(i,n,r,s):kd(i)){e.push(a.i,i.i,l.i),Ns(i),i=l.next,c=l.next;continue}if(i=l,i===c){o?o===1?(i=Hd($i(i),e),Ls(i,e,t,n,r,s,2)):o===2&&Wd(i,e,t,n,r,s):Ls($i(i),e,t,n,r,s,1);break}}}function kd(i){let e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,c=e.y,a=t.y,l=n.y,u=Math.min(r,s,o),f=Math.min(c,a,l),h=Math.max(r,s,o),p=Math.max(c,a,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=p&&hs(r,c,s,a,o,l,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vd(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Ot(r,s,o)>=0)return!1;let c=r.x,a=s.x,l=o.x,u=r.y,f=s.y,h=o.y,p=Math.min(c,a,l),g=Math.min(u,f,h),A=Math.max(c,a,l),v=Math.max(u,f,h),m=tl(p,g,e,t,n),S=tl(A,v,e,t,n),E=i.prevZ,x=i.nextZ;for(;E&&E.z>=m&&x&&x.z<=S;){if(E.x>=p&&E.x<=A&&E.y>=g&&E.y<=v&&E!==r&&E!==o&&hs(c,u,a,f,l,h,E.x,E.y)&&Ot(E.prev,E,E.next)>=0||(E=E.prevZ,x.x>=p&&x.x<=A&&x.y>=g&&x.y<=v&&x!==r&&x!==o&&hs(c,u,a,f,l,h,x.x,x.y)&&Ot(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;E&&E.z>=m;){if(E.x>=p&&E.x<=A&&E.y>=g&&E.y<=v&&E!==r&&E!==o&&hs(c,u,a,f,l,h,E.x,E.y)&&Ot(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;x&&x.z<=S;){if(x.x>=p&&x.x<=A&&x.y>=g&&x.y<=v&&x!==r&&x!==o&&hs(c,u,a,f,l,h,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Hd(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Br(n,r)&&Gh(n,t,t.next,r)&&Ds(n,r)&&Ds(r,n)&&(e.push(n.i,t.i,r.i),Ns(t),Ns(t.next),t=i=r),t=t.next}while(t!==i);return $i(t)}function Wd(i,e,t,n,r,s){let o=i;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&jd(o,c)){let a=kh(o,c);o=$i(o,o.next),a=$i(a,a.next),Ls(o,e,t,n,r,s,0),Ls(a,e,t,n,r,s,0);return}c=c.next}o=o.next}while(o!==i)}function qd(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let c=e[s]*n,a=s<o-1?e[s+1]*n:i.length,l=Oh(i,c,a,n,!1);l===l.next&&(l.steiner=!0),r.push(Qd(l))}r.sort(Xd);for(let s=0;s<r.length;s++)t=Yd(r[s],t);return t}function Xd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Yd(i,e){let t=Zd(i,e);if(!t)return e;let n=kh(t,i);return $i(n,n.next),$i(t,t.next)}function Zd(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Br(i,t))return t;do{if(Br(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let c=o,a=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=a&&n!==t.x&&zh(r<l?n:s,r,a,l,r<l?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);Ds(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Kd(o,t)))&&(o=t,u=f)}t=t.next}while(t!==c);return o}function Kd(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function Jd(i,e,t,n){let r=i;do r.z===0&&(r.z=tl(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,$d(r)}function $d(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,c=0;for(let l=0;l<t&&(c++,o=o.nextZ,!!o);l++);let a=t;for(;c>0||a>0&&o;)c!==0&&(a===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,c--):(r=o,o=o.nextZ,a--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function tl(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function zh(i,e,t,n,r,s,o,c){return(r-o)*(e-c)>=(i-o)*(s-c)&&(i-o)*(n-c)>=(t-o)*(e-c)&&(t-o)*(s-c)>=(r-o)*(n-c)}function hs(i,e,t,n,r,s,o,c){return!(i===o&&e===c)&&zh(i,e,t,n,r,s,o,c)}function jd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ep(i,e)&&(Ds(i,e)&&Ds(e,i)&&tp(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||Br(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Br(i,e){return i.x===e.x&&i.y===e.y}function Gh(i,e,t,n){let r=Lo(Ot(i,e,t)),s=Lo(Ot(i,e,n)),o=Lo(Ot(t,n,i)),c=Lo(Ot(t,n,e));return!!(r!==s&&o!==c||r===0&&Io(i,t,e)||s===0&&Io(i,n,e)||o===0&&Io(t,i,n)||c===0&&Io(t,e,n))}function Io(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Lo(i){return i>0?1:i<0?-1:0}function ep(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Gh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ds(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function tp(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function kh(i,e){let t=nl(i.i,i.x,i.y),n=nl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Hu(i,e,t,n){let r=nl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ns(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function np(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var il=class{static triangulate(e,t,n=2){return Gd(e,t,n)}},Ki=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Wu(e),qu(n,e);let o=e.length;t.forEach(Wu);for(let a=0;a<t.length;a++)r.push(o),o+=t[a].length,qu(n,t[a]);let c=il.triangulate(n,r);for(let a=0;a<c.length;a+=3)s.push(c.slice(a,a+3));return s}};function Wu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function qu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Us=class i extends st{constructor(e=new Fr([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let c=0,a=e.length;c<a;c++){let l=e[c];o(l)}this.setAttribute("position",new gt(r,3)),this.setAttribute("uv",new gt(s,2)),this.computeVertexNormals();function o(c){let a=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:ip,E,x=!1,N,R,d,M;if(m){E=m.getSpacedPoints(u),x=!0,h=!1;let D=m.isCatmullRomCurve3?m.closed:!1;N=m.computeFrenetFrames(u,D),R=new re,d=new re,M=new re}h||(v=0,p=0,g=0,A=0);let C=c.extractPoints(l),w=C.shape,O=C.holes;!Ki.isClockWise(w)&&(w=w.reverse());for(let D=0,Y=O.length;D<Y;D++){let z=O[D];Ki.isClockWise(z)&&(O[D]=z.reverse())}function te(D){let z=10000000000000001e-36,j=D[0];for(let he=1;he<=D.length;he++){let _=he%D.length,I=D[_],L=I.x-j.x,W=I.y-j.y,K=L*L+W*W,P=Math.max(Math.abs(I.x),Math.abs(I.y),Math.abs(j.x),Math.abs(j.y)),xe=z*P*P;if(K<=xe){D.splice(_,1),he--;continue}j=I}}te(w),O.forEach(te);let ae=O.length,U=w;for(let D=0;D<ae;D++){let Y=O[D];w=w.concat(Y)}function H(D,Y,z){return Y||nt("ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(Y,z)}let $=w.length;function B(D,Y,z){let j,he,_,I=D.x-Y.x,L=D.y-Y.y,W=z.x-D.x,K=z.y-D.y,P=I*I+L*L,xe=I*K-L*W;if(Math.abs(xe)>Number.EPSILON){let Ce=Math.sqrt(P),_e=Math.sqrt(W*W+K*K),ge=Y.x-L/Ce,Ae=Y.y+I/Ce,Ee=z.x-K/_e,De=z.y+W/_e,b=((Ee-ge)*K-(De-Ae)*W)/(I*K-L*W);j=ge+I*b-D.x,he=Ae+L*b-D.y;let y=j*j+he*he;if(y<=2)return new Pe(j,he);_=Math.sqrt(y/2)}else{let Ce=!1;I>Number.EPSILON?W>Number.EPSILON&&(Ce=!0):I<-Number.EPSILON?W<-Number.EPSILON&&(Ce=!0):Math.sign(L)===Math.sign(K)&&(Ce=!0),Ce?(j=-L,he=I,_=Math.sqrt(P)):(j=I,he=L,_=Math.sqrt(P/2))}return new Pe(j/_,he/_)}let Z=[];for(let D=0,Y=U.length,z=Y-1,j=D+1;D<Y;D++,z++,j++)z===Y&&(z=0),j===Y&&(j=0),Z[D]=B(U[D],U[z],U[j]);let X=[],oe,Q=Z.concat();for(let D=0,Y=ae;D<Y;D++){let z=O[D];oe=[];for(let j=0,he=z.length,_=he-1,I=j+1;j<he;j++,_++,I++)_===he&&(_=0),I===he&&(I=0),oe[j]=B(z[j],z[_],z[I]);X.push(oe),Q=Q.concat(oe)}let ce;if(v===0)ce=Ki.triangulateShape(U,O);else{let D=[],Y=[];for(let z=0;z<v;z++){let j=z/v,he=p*Math.cos(j*Math.PI/2),_=g*Math.sin(j*Math.PI/2)+A;for(let I=0,L=U.length;I<L;I++){let W=H(U[I],Z[I],_);ne(W.x,W.y,-he),j===0&&D.push(W)}for(let I=0,L=ae;I<L;I++){let W=O[I];oe=X[I];let K=[];for(let P=0,xe=W.length;P<xe;P++){let Ce=H(W[P],oe[P],_);ne(Ce.x,Ce.y,-he),j===0&&K.push(Ce)}j===0&&Y.push(K)}}ce=Ki.triangulateShape(D,Y)}let q=ce.length,k=g+A;for(let D=0;D<$;D++){let Y=h?H(w[D],Q[D],k):w[D];x?(d.copy(N.normals[0]).multiplyScalar(Y.x),R.copy(N.binormals[0]).multiplyScalar(Y.y),M.copy(E[0]).add(d).add(R),ne(M.x,M.y,M.z)):ne(Y.x,Y.y,0)}for(let D=1;D<=u;D++)for(let Y=0;Y<$;Y++){let z=h?H(w[Y],Q[Y],k):w[Y];x?(d.copy(N.normals[D]).multiplyScalar(z.x),R.copy(N.binormals[D]).multiplyScalar(z.y),M.copy(E[D]).add(d).add(R),ne(M.x,M.y,M.z)):ne(z.x,z.y,f/u*D)}for(let D=v-1;D>=0;D--){let Y=D/v,z=p*Math.cos(Y*Math.PI/2),j=g*Math.sin(Y*Math.PI/2)+A;for(let he=0,_=U.length;he<_;he++){let I=H(U[he],Z[he],j);ne(I.x,I.y,f+z)}for(let he=0,_=O.length;he<_;he++){let I=O[he];oe=X[he];for(let L=0,W=I.length;L<W;L++){let K=H(I[L],oe[L],j);x?ne(K.x,K.y+E[u-1].y,E[u-1].x+z):ne(K.x,K.y,f+z)}}}ue(),ve();function ue(){let D=r.length/3;if(h){let Y=0,z=$*Y;for(let j=0;j<q;j++){let he=ce[j];le(he[2]+z,he[1]+z,he[0]+z)}Y=u+v*2,z=$*Y;for(let j=0;j<q;j++){let he=ce[j];le(he[0]+z,he[1]+z,he[2]+z)}}else{for(let Y=0;Y<q;Y++){let z=ce[Y];le(z[2],z[1],z[0])}for(let Y=0;Y<q;Y++){let z=ce[Y];le(z[0]+$*u,z[1]+$*u,z[2]+$*u)}}n.addGroup(D,r.length/3-D,0)}function ve(){let D=r.length/3,Y=0;G(U,Y),Y+=U.length;for(let z=0,j=O.length;z<j;z++){let he=O[z];G(he,Y),Y+=he.length}n.addGroup(D,r.length/3-D,1)}function G(D,Y){let z=D.length;for(;--z>=0;){let j=z,he=z-1;he<0&&(he=D.length-1);for(let _=0,I=u+v*2;_<I;_++){let L=$*_,W=$*(_+1),K=Y+j+L,P=Y+he+L,xe=Y+he+W,Ce=Y+j+W;T(K,P,xe,Ce)}}}function ne(D,Y,z){a.push(D),a.push(Y),a.push(z)}function le(D,Y,z){V(D),V(Y),V(z);let j=r.length/3,he=S.generateTopUV(n,r,j-3,j-2,j-1);J(he[0]),J(he[1]),J(he[2])}function T(D,Y,z,j){V(D),V(Y),V(j),V(Y),V(z),V(j);let he=r.length/3,_=S.generateSideWallUV(n,r,he-6,he-3,he-2,he-1);J(_[0]),J(_[1]),J(_[3]),J(_[1]),J(_[2]),J(_[3])}function V(D){r.push(a[D*3+0]),r.push(a[D*3+1]),r.push(a[D*3+2])}function J(D){s.push(D.x),s.push(D.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let c=t[e.shapes[s]];n.push(c)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new na[r.type]().fromJSON(r)),new i(n,e.options)}},ip={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],c=e[n*3],a=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new Pe(s,o),new Pe(c,a),new Pe(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],c=e[t*3+1],a=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[r*3],p=e[r*3+1],g=e[r*3+2],A=e[s*3],v=e[s*3+1],m=e[s*3+2];return Math.abs(c-u)<Math.abs(o-l)?[new Pe(o,1-a),new Pe(l,1-f),new Pe(h,1-g),new Pe(A,1-m)]:[new Pe(c,1-a),new Pe(u,1-f),new Pe(p,1-g),new Pe(v,1-m)]}};function rp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vn=class i extends Qo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Hn=class i extends st{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ht(r,0,Math.PI*2);let s=[],o=[],c=[],a=[],l=[],u=1/t,f=new re,h=new Pe,p=new re,g=new re,A=new re,v=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:v=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,p.x=m*1,p.y=-v,p.z=m*0,A.copy(p),p.normalize(),a.push(p.x,p.y,p.z);break;case e.length-1:A.normalize(),a.push(A.x,A.y,A.z);break;default:v=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,p.x=m*1,p.y=-v,p.z=m*0,g.copy(p),p.x+=A.x,p.y+=A.y,p.z+=A.z,p.normalize(),a.push(p.x,p.y,p.z),A.copy(g)}for(let S=0;S<=t;S++){let E=n+S*u*r,x=Math.sin(E),N=Math.cos(E);for(let R=0;R<=e.length-1;R++){f.x=e[R].x*x,f.y=e[R].y,f.z=e[R].x*N,o.push(f.x,f.y,f.z),h.x=S/t,h.y=R/(e.length-1),c.push(h.x,h.y);let d=a[3*R+0]*x,M=a[3*R+1],C=a[3*R+0]*N;l.push(d,M,C)}}for(let S=0;S<t;S++)for(let E=0;E<e.length-1;E++){let x=E+S*e.length,N=x,R=x+e.length,d=x+e.length+1,M=x+1;s.push(N,R,M),s.push(d,M,R)}this.setIndex(s),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(c,2)),this.setAttribute("normal",new gt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var xt=class i extends st{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,c=Math.floor(n),a=Math.floor(r),l=c+1,u=a+1,f=e/c,h=t/a,p=[],g=[],A=[],v=[];for(let m=0;m<u;m++){let S=m*h-o;for(let E=0;E<l;E++){let x=E*f-s;g.push(x,-S,0),A.push(0,0,1),v.push(E/c),v.push(1-m/a)}}for(let m=0;m<a;m++)for(let S=0;S<c;S++){let E=S+l*m,x=S+l*(m+1),N=S+1+l*(m+1),R=S+1+l*m;p.push(E,x,R),p.push(x,N,R)}this.setIndex(p),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(A,3)),this.setAttribute("uv",new gt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Bt=class i extends st{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+c,Math.PI),l=0,u=[],f=new re,h=new re,p=[],g=[],A=[],v=[];for(let m=0;m<=n;m++){let S=[],E=m/n,x=o+E*c,N=e*Math.cos(x),R=Math.sqrt(e*e-N*N),d=0;m===0&&o===0?d=.5/t:m===n&&a===Math.PI&&(d=-.5/t);for(let M=0;M<=t;M++){let C=M/t,w=r+C*s;f.x=-R*Math.cos(w),f.y=N,f.z=R*Math.sin(w),g.push(f.x,f.y,f.z),h.copy(f).normalize(),A.push(h.x,h.y,h.z),v.push(C+d,1-E),S.push(l++)}u.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){let E=u[m][S+1],x=u[m][S],N=u[m+1][S],R=u[m+1][S+1];(m!==0||o>0)&&p.push(E,x,R),(m!==n-1||a<Math.PI)&&p.push(x,N,R)}this.setIndex(p),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(A,3)),this.setAttribute("uv",new gt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Or=class i extends st{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:c},n=Math.floor(n),r=Math.floor(r);let a=[],l=[],u=[],f=[],h=new re,p=new re,g=new re;for(let A=0;A<=n;A++){let v=o+A/n*c;for(let m=0;m<=r;m++){let S=m/r*s;p.x=(e+t*Math.cos(v))*Math.cos(S),p.y=(e+t*Math.cos(v))*Math.sin(S),p.z=t*Math.sin(v),l.push(p.x,p.y,p.z),h.x=e*Math.cos(S),h.y=e*Math.sin(S),g.subVectors(p,h).normalize(),u.push(g.x,g.y,g.z),f.push(m/r),f.push(A/n)}}for(let A=1;A<=n;A++)for(let v=1;v<=r;v++){let m=(r+1)*A+v-1,S=(r+1)*(A-1)+v-1,E=(r+1)*(A-1)+v,x=(r+1)*A+v;a.push(m,S,x),a.push(S,E,x)}this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var mi=class i extends st{constructor(e=new Cs(new re(-1,-1,0),new re(-1,1,0),new re(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new re,a=new re,l=new Pe,u=new re,f=[],h=[],p=[],g=[];A(),this.setIndex(g),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(p,2));function A(){for(let E=0;E<t;E++)v(E);v(s===!1?t:0),S(),m()}function v(E){u=e.getPointAt(E/t,u);let x=o.normals[E],N=o.binormals[E];for(let R=0;R<=r;R++){let d=R/r*Math.PI*2,M=Math.sin(d),C=-Math.cos(d);a.x=C*x.x+M*N.x,a.y=C*x.y+M*N.y,a.z=C*x.z+M*N.z,a.normalize(),h.push(a.x,a.y,a.z),c.x=u.x+n*a.x,c.y=u.y+n*a.y,c.z=u.z+n*a.z,f.push(c.x,c.y,c.z)}}function m(){for(let E=1;E<=t;E++)for(let x=1;x<=r;x++){let N=(r+1)*(E-1)+(x-1),R=(r+1)*E+(x-1),d=(r+1)*E+x,M=(r+1)*(E-1)+x;g.push(N,R,M),g.push(R,d,M)}}function S(){for(let E=0;E<=t;E++)for(let x=0;x<=r;x++)l.x=E/t,l.y=x/r,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new na[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function nr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Xu(r))r.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Xu(r[0])){let s=[];for(let o=0,c=r.length;o<c;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=nr(i[t]);for(let r in n)e[r]=n[r]}return e}function Xu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function sp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Vh={clone:nr,merge:un},op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=op,this.fragmentShader=ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=sp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(r.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new re().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Tt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new at().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ra=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yt=class extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zs,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var nn=class extends Qn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zs,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=ya,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sa=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oa=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Do(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ii=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let c=t[1];e<c&&(n=2,s=c);for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},aa=class extends Ii{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,c=r[s],a=r[o];if(c===void 0)switch(this.getSettings_().endingStart){case Qc:s=e,c=2*t-n;break;case jc:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Qc:o=e,a=2*n-t;break;case jc:o=1,a=n+r[1]-r[0];break;default:o=e-1,a=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(a-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),A=g*g,v=A*g,m=-h*v+2*h*A-h*g,S=(1+h)*v+(-1.5-2*h)*A+(-.5+h)*g+1,E=(-1-p)*v+(1.5+p)*A+.5*g,x=p*v-p*A;for(let N=0;N!==c;++N)s[N]=m*o[u+N]+S*o[l+N]+E*o[a+N]+x*o[f+N];return s}},ca=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=(n-t)/(r-t),f=1-u;for(let h=0;h!==c;++h)s[h]=o[l+h]*f+o[a+h]*u;return s}},la=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ua=class extends Ii{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(n-t)/(r-t),A=1-g;for(let v=0;v!==c;++v)s[v]=o[l+v]*A+o[a+v]*g;return s}let h=c*2,p=e-1;for(let g=0;g!==c;++g){let A=o[l+g],v=o[a+g],m=p*h+g*2,S=f[m],E=f[m+1],x=e*h+g*2,N=u[x],R=u[x+1],d=lp(n,t,S,N,r);s[g]=Hh(d,A,E,R,v)}return s}};function Hh(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function cp(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function lp(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let c=Hh(s,e,t,n,r)-i;if(Math.abs(c)<1e-10)break;let a=cp(s,e,t,n,r);if(Math.abs(a)<1e-10)break;s=Math.max(0,Math.min(1,s-c/a))}return s}var bn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Do(e.settings)&&(n.settings={inTangents:yr(e.settings.inTangents,Array),outTangents:yr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ua(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case Yo:t=this.InterpolantFactoryMethodLinear;break;case Bo:t=this.InterpolantFactoryMethodSmooth;break;case Jc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return Bo;case this.InterpolantFactoryMethodBezier:return Jc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Do(this.settings)&&(Yu(this.settings.inTangents,e),Yu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Do(this.settings)&&(Zu(this.settings.inTangents,e),Zu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let c=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==s;c++){let a=n[c];if(typeof a=="number"&&isNaN(a)){nt("KeyframeTrack: Time is not a valid number.",this,c,a),e=!1;break}if(o!==null&&o>a){nt("KeyframeTrack: Out of order keys.",this,c,a,o),e=!1;break}o=a}if(r!==void 0&&ld(r))for(let c=0,a=r.length;c!==a;++c){let l=r[c];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Bo,s=e.length-1,o=1;for(let c=1;c<s;++c){let a=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(r)a=!0;else{let f=c*n,h=f-n,p=f+n;for(let g=0;g!==n;++g){let A=t[f+g];if(A!==t[h+g]||A!==t[p+g]){a=!0;break}}}if(a){if(c!==o){e[o]=e[c];let f=c*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++o}}if(s>0){e[o]=e[s];for(let c=s*n,a=o*n,l=0;l!==n;++l)t[a+l]=t[c+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Do(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Yu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Yo;var Li=class extends bn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=ps;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends bn{constructor(e,t,n,r){super(e,t,n,r)}};ha.prototype.ValueTypeName="color";var fa=class extends bn{constructor(e,t,n,r){super(e,t,n,r)}};fa.prototype.ValueTypeName="number";var da=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(n-t)/(r-t),l=e*c;for(let u=l+c;l!==u;l+=4)It.slerpFlat(s,0,o,l-c,o,l,a);return s}},Fs=class extends bn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}};Fs.prototype.ValueTypeName="quaternion";Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends bn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=ps;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends bn{constructor(e,t,n,r){super(e,t,n,r)}};pa.prototype.ValueTypeName="vector";var zo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ku(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ku(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ku(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ma=class{constructor(e,t,n){let r=this,s=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,c),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wh=new ma,zr=class{constructor(e){this.manager=e!==void 0?e:Wh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mr=new WeakMap,ga=class extends zr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=zo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=Mr.get(o);f===void 0&&(f=[],Mr.set(o,f)),f.push({onLoad:t,onError:r})}return o}let c=Er("img");function a(){u(),t&&t(this);let f=Mr.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}Mr.delete(this),s.manager.itemEnd(e)}function l(f){u(),r&&r(f),zo.remove(`image:${e}`);let h=Mr.get(this)||[];for(let p=0;p<h.length;p++){let g=h[p];g.onError&&g.onError(f)}Mr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){c.removeEventListener("load",a,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",a,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),zo.add(`image:${e}`,c),s.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var Vt=class extends zr{constructor(e){super(e)}load(e,t,n,r){let s=new ln,o=new ga(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){s.image=c,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},xa=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Kc=new ot,Ju=new re,$u=new re,va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ju),$u.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($u),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Kc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,c=r?r.w/s.y:1,a=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Tr||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(Kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},No=new re,Uo=new It,Yn=new re,Bs=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(No,Uo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Uo,Yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(No,Uo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Uo,Yn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ci=new re,Qu=new Pe,ju=new Pe,dn=class extends Bs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(bc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Qu,ju),t.subVectors(ju,Qu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/a,t-=o.offsetY*n/l,r*=o.width/a,n*=o.height/l}let c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Qi=class extends Bs{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,c=r+t,a=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,c-=u*this.view.offsetY,a=c-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rl=class extends va{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Os=class extends xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new rl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Sr=-90,br=1,Gr=class extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dn(Sr,br,e,t);r.layers=this.layers,this.add(r);let s=new dn(Sr,br,e,t);s.layers=this.layers,this.add(s);let o=new dn(Sr,br,e,t);o.layers=this.layers,this.add(o);let c=new dn(Sr,br,e,t);c.layers=this.layers,this.add(c);let a=new dn(Sr,br,e,t);a.layers=this.layers,this.add(a);let l=new dn(Sr,br,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,c,a]=t;for(let l of t)this.remove(l);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,c,a,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=A,e.setRenderTarget(n,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_a=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Nl="\\[\\]\\.:\\/",up=new RegExp("["+Nl+"]","g"),Ul="[^"+Nl+"]",hp="[^"+Nl.replace("\\.","")+"]",fp=/((?:WC+[\/:])*)/.source.replace("WC",Ul),dp=/(WCOD+)?/.source.replace("WCOD",hp),pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),gp=new RegExp("^"+fp+dp+pp+mp+"$"),xp=["material","materials","bones","map"],Fo=["__proto__","constructor","prototype"],sl=class{constructor(e,t,n){let r=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(up,"")}static parseTrackName(e){let t=gp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);xp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let c=s[o];if(c.name===t||c.uuid===t)return c;let a=n(c.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fo.includes(n)||Fo.includes(t.objectIndex)||Fo.includes(r)||Fo.includes(s)){nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=sl;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ux=new Float32Array(1);var ol=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};var li=vp();function vp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let a=0;a<256;++a){let l=a-127;l<-27?(n[a]=0,n[a|256]=32768,r[a]=24,r[a|256]=24):l<-14?(n[a]=1024>>-l-14,n[a|256]=1024>>-l-14|32768,r[a]=-l-1,r[a|256]=-l-1):l<=15?(n[a]=l+15<<10,n[a|256]=l+15<<10|32768,r[a]=13,r[a|256]=13):l<128?(n[a]=31744,n[a|256]=64512,r[a]=24,r[a|256]=24):(n[a]=31744,n[a|256]=64512,r[a]=13,r[a|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),c=new Uint32Array(64);for(let a=1;a<1024;++a){let l=a<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[a]=l|u}for(let a=1024;a<2048;++a)s[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(c[a]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:c}}function _p(i){Math.abs(i)>65504&&it("DataUtils.toHalfFloat(): Value out of range."),i=ht(i,-65504,65504),li.floatView[0]=i;let e=li.uint32View[0],t=e>>23&511;return li.baseTable[t]+((e&8388607)>>li.shiftTable[t])}function yp(i){let e=i>>10;return li.uint32View[0]=li.mantissaTable[li.offsetTable[e]+(i&1023)]+li.exponentTable[e],li.floatView[0]}var Ni=class{static toHalfFloat(e){return _p(e)}static fromHalfFloat(e){return yp(e)}};function Fl(i,e,t,n){let r=Mp(n);switch(t){case wl:return i*e;case Wr:return i*e/r.components*r.byteLength;case Aa:return i*e/r.components*r.byteLength;case Bi:return i*e*2/r.components*r.byteLength;case Ta:return i*e*2/r.components*r.byteLength;case Al:return i*e*3/r.components*r.byteLength;case An:return i*e*4/r.components*r.byteLength;case Ea:return i*e*4/r.components*r.byteLength;case Vs:case Hs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ws:case qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ca:case Ia:return Math.max(i,16)*Math.max(e,8)/4;case Ra:case Pa:return Math.max(i,8)*Math.max(e,8)/2;case La:case Da:case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Na:case Xs:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qa:case ja:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tc:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ys:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mp(i){switch(i){case rn:case yl:return{byteLength:1,components:1};case Hr:case Ml:case wn:return{byteLength:2,components:1};case ba:case wa:return{byteLength:2,components:4};case Wn:case Sa:case gn:return{byteLength:4,components:1};case Sl:case bl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function df(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Cp(i){let e=new WeakMap;function t(a,l){let u=a.array,f=a.usage,h=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,f),a.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,u){let f=l.array,h=l.updateRanges;if(i.bindBuffer(u,a),h.length===0)i.bufferSubData(u,0,f);else{h.sort(r);let p=0;for(let g=1;g<h.length;g++){let A=h[p],v=h[g];v.start<=A.start+A.count+1?A.count=Math.max(A.count,v.start+v.count-A.start):(++p,h[p]=v)}h.length=p+1;for(let g=0,A=h.length;g<A;g++){let v=h[g];i.bufferSubData(u,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a,l){return a.start-l.start}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:c}}var Pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ip=`#ifdef USE_ALPHAHASH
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
#endif`,Lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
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
#endif`,Bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Op=`#ifdef USE_BATCHING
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
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hp=`#ifdef USE_IRIDESCENCE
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
#endif`,Wp=`#ifdef USE_BUMPMAP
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jp=`#define PI 3.141592653589793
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
} // validated`,em=`vec3 transformedNormal = objectNormal;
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
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,am=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gm=`#ifdef USE_GRADIENTMAP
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
}`,xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ym=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mm=`#ifdef USE_ANISOTROPY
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
#endif`,Sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tm=`PhysicalMaterial material;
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
#endif`,Em=`uniform sampler2D dfgLUT;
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
}`,Rm=`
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
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Im=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`#ifdef USE_MORPHTARGETS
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
#endif`,Xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qm=`#ifdef USE_NORMALMAP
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
#endif`,jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p0=`float getShadowMask() {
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
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,_0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform float backgroundBlurriness;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
}`,B0=`#define DISTANCE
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
}`,O0=`#define DISTANCE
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`uniform float scale;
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
}`,V0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,W0=`uniform vec3 diffuse;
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
}`,q0=`#define LAMBERT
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
}`,X0=`#define LAMBERT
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
}`,Y0=`#define MATCAP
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
}`,Z0=`#define MATCAP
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
}`,K0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,$0=`#define PHONG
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
}`,Q0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,eg=`#define STANDARD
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
}`,tg=`#define TOON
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
}`,ng=`#define TOON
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
}`,ig=`uniform float size;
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
}`,rg=`uniform vec3 diffuse;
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
}`,sg=`#include <common>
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
}`,og=`uniform vec3 color;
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
}`,ag=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Pp,alphahash_pars_fragment:Ip,alphamap_fragment:Lp,alphamap_pars_fragment:Dp,alphatest_fragment:Np,alphatest_pars_fragment:Up,aomap_fragment:Fp,aomap_pars_fragment:Bp,batching_pars_vertex:Op,batching_vertex:zp,begin_vertex:Gp,beginnormal_vertex:kp,bsdfs:Vp,iridescence_fragment:Hp,bumpmap_pars_fragment:Wp,clipping_planes_fragment:qp,clipping_planes_pars_fragment:Xp,clipping_planes_pars_vertex:Yp,clipping_planes_vertex:Zp,color_fragment:Kp,color_pars_fragment:Jp,color_pars_vertex:$p,color_vertex:Qp,common:jp,defaultnormal_vertex:em,displacementmap_pars_vertex:tm,displacementmap_vertex:nm,emissivemap_fragment:im,emissivemap_pars_fragment:rm,colorspace_fragment:sm,colorspace_pars_fragment:om,envmap_fragment:am,envmap_common_pars_fragment:cm,envmap_pars_fragment:lm,envmap_pars_vertex:um,envmap_physical_pars_fragment:Mm,envmap_vertex:hm,fog_vertex:fm,fog_pars_vertex:dm,fog_fragment:pm,fog_pars_fragment:mm,gradientmap_pars_fragment:gm,lightmap_pars_fragment:xm,lights_lambert_fragment:vm,lights_lambert_pars_fragment:_m,lights_pars_begin:ym,lights_toon_fragment:Sm,lights_toon_pars_fragment:bm,lights_phong_fragment:wm,lights_phong_pars_fragment:Am,lights_physical_fragment:Tm,lights_physical_pars_fragment:Em,lights_fragment_begin:Rm,lights_fragment_maps:Cm,lights_fragment_end:Pm,lightprobes_pars_fragment:Im,logdepthbuf_fragment:Lm,logdepthbuf_pars_fragment:Dm,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:Um,map_fragment:Fm,map_pars_fragment:Bm,map_particle_fragment:Om,map_particle_pars_fragment:zm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:km,morphinstance_vertex:Vm,morphcolor_vertex:Hm,morphnormal_vertex:Wm,morphtarget_pars_vertex:qm,morphtarget_vertex:Xm,normal_fragment_begin:Ym,normal_fragment_maps:Zm,normal_pars_fragment:Km,normal_pars_vertex:Jm,normal_vertex:$m,normalmap_pars_fragment:Qm,clearcoat_normal_fragment_begin:jm,clearcoat_normal_fragment_maps:e0,clearcoat_pars_fragment:t0,iridescence_pars_fragment:n0,opaque_fragment:i0,packing:r0,premultiplied_alpha_fragment:s0,project_vertex:o0,dithering_fragment:a0,dithering_pars_fragment:c0,roughnessmap_fragment:l0,roughnessmap_pars_fragment:u0,shadowmap_pars_fragment:h0,shadowmap_pars_vertex:f0,shadowmap_vertex:d0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:x0,skinnormal_vertex:v0,specularmap_fragment:_0,specularmap_pars_fragment:y0,tonemapping_fragment:M0,tonemapping_pars_fragment:S0,transmission_fragment:b0,transmission_pars_fragment:w0,uv_pars_fragment:A0,uv_pars_vertex:T0,uv_vertex:E0,worldpos_vertex:R0,background_vert:C0,background_frag:P0,backgroundCube_vert:I0,backgroundCube_frag:L0,cube_vert:D0,cube_frag:N0,depth_vert:U0,depth_frag:F0,distance_vert:B0,distance_frag:O0,equirect_vert:z0,equirect_frag:G0,linedashed_vert:k0,linedashed_frag:V0,meshbasic_vert:H0,meshbasic_frag:W0,meshlambert_vert:q0,meshlambert_frag:X0,meshmatcap_vert:Y0,meshmatcap_frag:Z0,meshnormal_vert:K0,meshnormal_frag:J0,meshphong_vert:$0,meshphong_frag:Q0,meshphysical_vert:j0,meshphysical_frag:eg,meshtoon_vert:tg,meshtoon_frag:ng,points_vert:ig,points_frag:rg,shadow_vert:sg,shadow_frag:og,sprite_vert:ag,sprite_frag:cg},$s=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new bs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Et(5,5,5),s=new tn({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:gi});s.uniforms.tEquirect.value=t;let o=new Ye(r,s),c=t.minFilter;return t.minFilter===_i&&(t.minFilter=kt),new Gr(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},ac=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Gr(1,10,null),this._boxMesh=new Ye(new Et(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===vi||e.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cc(i,e,t){return new $s(i,{minFilter:_i,generateMipmaps:e,type:wn,colorSpace:ms,depthBuffer:t})}function Yr(i,e,t){return new tn({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Yt,blending:gi,depthTest:!1,depthWrite:!1})}function qh(i){return Yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xh(i){return Yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lg=256,Yh=256,ug=512,zl=class{constructor(e){this._cubeMapGenerator=new ac(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(rc(6/s),16),lg),c=Math.min(2*o,Yh),a=2/c,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=cc(o,!1,!1),n.texture.minFilter=kt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hg());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/c),h.sourceSize.value=c,h.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===vi||e.mapping===Fi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(rc(r),Yh),ug);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hg(){return Yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var We={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ni={basic:{uniforms:un([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:un([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:un([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:un([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:un([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new qe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:un([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:un([We.points,We.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:un([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:un([We.common,We.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:un([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:un([We.sprite,We.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:un([We.common,We.displacementmap,{referencePosition:{value:new re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:un([We.lights,We.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ni.physical={uniforms:un([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var sc={r:0,b:0,g:0},fg=new ot,pf=new at;pf.set(-1,0,0,0,1,0,0,0,1);function dg(i,e,t,n,r,s){let o=new qe(0),c=r===!0?0:1,a,l,u=null,f=0,h=null,p=new WeakMap,g=null;function A(N){let R=N.isScene===!0?N.background:null;if(R&&R.isTexture){let d=R.mapping;(d===vi||d===Fi||d===Gs||d===ks)&&N.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=v(N):R=e.get(R)}return R}function v(N){let R=N.background,d=p.get(N);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(N,d));let M=N.backgroundBlurriness;if(d.texture!==R||d.version!==R.pmremVersion||d.blurriness!==M){let C=R.image;if(!(C&&(R.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new zl(i)),d.renderTarget=g.fromTexture(R,M,d.renderTarget),d.texture!==R&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),R.addEventListener("dispose",d.onTextureDispose),d.texture=R),d.version=R.pmremVersion,d.blurriness=M}return d.renderTarget.texture}function m(N){let R=!1,d=A(N);d===null?E(o,c):d&&d.isColor&&(E(d,1),R=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(N,R){let d=A(R);d&&d.isCubeTexture?(l===void 0&&(l=new Ye(new Et(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:nr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=d,l.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(R.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pf),l.material.toneMapped=pt.getTransfer(d.colorSpace)!==wt,(u!==d||f!==d.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=d,f=d.version,h=i.toneMapping),l.layers.enableAll(),N.unshift(l,l.geometry,l.material,0,0,null)):d&&d.isTexture&&(a===void 0&&(a=new Ye(new xt(2,2),new tn({name:"BackgroundMaterial",uniforms:nr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=d,a.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,a.material.toneMapped=pt.getTransfer(d.colorSpace)!==wt,d.matrixAutoUpdate===!0&&d.updateMatrix(),a.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||f!==d.version||h!==i.toneMapping)&&(a.material.needsUpdate=!0,u=d,f=d.version,h=i.toneMapping),a.layers.enableAll(),N.unshift(a,a.geometry,a.material,0,0,null))}function E(N,R){N.getRGB(sc,Dl(i)),t.buffers.color.setClear(sc.r,sc.g,sc.b,R,s)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(N,R=1){o.set(N),c=R,E(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(N){c=N,E(o,c)},render:m,addToRenderList:S,dispose:x}}function pg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function c(O,ie,te,ae,U){let H=!1,$=f(O,ae,te,ie);s!==$&&(s=$,l(s.object)),H=p(O,ae,te,U),H&&g(O,ae,te,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,x(O,ie,te,ae),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function a(){return i.createVertexArray()}function l(O){return i.bindVertexArray(O)}function u(O){return i.deleteVertexArray(O)}function f(O,ie,te,ae){let U=ae.wireframe===!0,H=n[ie.id];H===void 0&&(H={},n[ie.id]=H);let $=O.isInstancedMesh===!0?O.id:0,B=H[$];B===void 0&&(B={},H[$]=B);let Z=B[te.id];Z===void 0&&(Z={},B[te.id]=Z);let X=Z[U];return X===void 0&&(X=h(a()),Z[U]=X),X}function h(O){let ie=[],te=[],ae=[];for(let U=0;U<t;U++)ie[U]=0,te[U]=0,ae[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ie,enabledAttributes:te,attributeDivisors:ae,object:O,attributes:{},index:null}}function p(O,ie,te,ae){let U=s.attributes,H=ie.attributes,$=0,B=te.getAttributes();for(let Z in B)if(B[Z].location>=0){let oe=U[Z],Q=H[Z];if(Q===void 0&&(Z==="instanceMatrix"&&O.instanceMatrix&&(Q=O.instanceMatrix),Z==="instanceColor"&&O.instanceColor&&(Q=O.instanceColor)),oe===void 0||oe.attribute!==Q||Q&&oe.data!==Q.data)return!0;$++}return s.attributesNum!==$||s.index!==ae}function g(O,ie,te,ae){let U={},H=ie.attributes,$=0,B=te.getAttributes();for(let Z in B)if(B[Z].location>=0){let oe=H[Z];oe===void 0&&(Z==="instanceMatrix"&&O.instanceMatrix&&(oe=O.instanceMatrix),Z==="instanceColor"&&O.instanceColor&&(oe=O.instanceColor));let Q={};Q.attribute=oe,oe&&oe.data&&(Q.data=oe.data),U[Z]=Q,$++}s.attributes=U,s.attributesNum=$,s.index=ae}function A(){let O=s.newAttributes;for(let ie=0,te=O.length;ie<te;ie++)O[ie]=0}function v(O){m(O,0)}function m(O,ie){let te=s.newAttributes,ae=s.enabledAttributes,U=s.attributeDivisors;te[O]=1,ae[O]===0&&(i.enableVertexAttribArray(O),ae[O]=1),U[O]!==ie&&(i.vertexAttribDivisor(O,ie),U[O]=ie)}function S(){let O=s.newAttributes,ie=s.enabledAttributes;for(let te=0,ae=ie.length;te<ae;te++)ie[te]!==O[te]&&(i.disableVertexAttribArray(te),ie[te]=0)}function E(O,ie,te,ae,U,H,$){$===!0?i.vertexAttribIPointer(O,ie,te,U,H):i.vertexAttribPointer(O,ie,te,ae,U,H)}function x(O,ie,te,ae){A();let U=ae.attributes,H=te.getAttributes(),$=ie.defaultAttributeValues;for(let B in H){let Z=H[B];if(Z.location>=0){let X=U[B];if(X===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&(X=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&(X=O.instanceColor)),X!==void 0){let oe=X.normalized,Q=X.itemSize,ce=e.get(X);if(ce===void 0)continue;let q=ce.buffer,k=ce.type,ue=ce.bytesPerElement,ve=k===i.INT||k===i.UNSIGNED_INT||X.gpuType===Sa;if(X.isInterleavedBufferAttribute){let G=X.data,ne=G.isInterleavedBuffer===!0?G.stride:G.itemSize,le=X.offset;if(G.isInstancedInterleavedBuffer||G.isInstancedBufferAttribute){for(let T=0;T<Z.locationSize;T++)m(Z.location+T,G.meshPerAttribute);O.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let T=0;T<Z.locationSize;T++)v(Z.location+T);i.bindBuffer(i.ARRAY_BUFFER,q);for(let T=0;T<Z.locationSize;T++)E(Z.location+T,Q/Z.locationSize,k,oe,ne*ue,(le+Q/Z.locationSize*T)*ue,ve)}else{if(X.isInstancedBufferAttribute){for(let G=0;G<Z.locationSize;G++)m(Z.location+G,X.meshPerAttribute);O.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let G=0;G<Z.locationSize;G++)v(Z.location+G);i.bindBuffer(i.ARRAY_BUFFER,q);for(let G=0;G<Z.locationSize;G++)E(Z.location+G,Q/Z.locationSize,k,oe,Q*ue,Q/Z.locationSize*G*ue,ve)}}else if($!==void 0){let oe=$[B];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(Z.location,oe);break;case 3:i.vertexAttrib3fv(Z.location,oe);break;case 4:i.vertexAttrib4fv(Z.location,oe);break;default:i.vertexAttrib1fv(Z.location,oe)}}}}S()}function N(){C();for(let O in n){let ie=n[O];for(let te in ie){let ae=ie[te];for(let U in ae){let H=ae[U];for(let $ in H)u(H[$].object),delete H[$];delete ae[U]}}delete n[O]}}function R(O){if(n[O.id]===void 0)return;let ie=n[O.id];for(let te in ie){let ae=ie[te];for(let U in ae){let H=ae[U];for(let $ in H)u(H[$].object),delete H[$];delete ae[U]}}delete n[O.id]}function d(O){for(let ie in n){let te=n[ie];for(let ae in te){let U=te[ae];if(U[O.id]===void 0)continue;let H=U[O.id];for(let $ in H)u(H[$].object),delete H[$];delete U[O.id]}}}function M(O){for(let ie in n){let te=n[ie],ae=O.isInstancedMesh===!0?O.id:0,U=te[ae];if(U!==void 0){for(let H in U){let $=U[H];for(let B in $)u($[B].object),delete $[B];delete U[H]}delete te[ae],Object.keys(te).length===0&&delete n[ie]}}}function C(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:C,resetDefaultState:w,dispose:N,releaseStatesOfGeometry:R,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:A,enableAttribute:v,disableUnusedAttributes:S}}function mg(i,e,t){let n;function r(a){n=a}function s(a,l){i.drawArrays(n,a,l),t.update(l,n,1)}function o(a,l,u){u!==0&&(i.drawArraysInstanced(n,a,l,u),t.update(l,n,u))}function c(a,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,l,0,u);let h=0;for(let p=0;p<u;p++)h+=l[p];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=c}function gg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(d){return!(d!==An&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(d){let M=d===wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==rn&&d!==gn&&!M&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=a(l);u!==l&&(it("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:A,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:x,maxSamples:N,samples:R}}function xg(i){let e=this,t=null,n=0,r=!1,s=!1,o=new kn,c=new at,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||r;return r=h,n=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let g=f.clippingPlanes,A=f.clipIntersection,v=f.clipShadows,m=i.get(f);if(!r||g===null||g.length===0||s&&!v)s?u(null):l();else{let S=s?0:n,E=S*4,x=m.clippingState||null;a.value=x,x=u(g,h,E,p);for(let N=0;N!==E;++N)x[N]=t[N];m.clippingState=x,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=S}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,g){let A=f!==null?f.length:0,v=null;if(A!==0){if(v=a.value,g!==!0||v===null){let m=p+A*4,S=h.matrixWorldInverse;c.getNormalMatrix(S),(v===null||v.length<m)&&(v=new Float32Array(m));for(let E=0,x=p;E!==A;++E,x+=4)o.copy(f[E]).applyMatrix4(S,c),o.normal.toArray(v,x),v[x+3]=o.constant}a.value=v,a.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,v}}var Zh=256,vg=3,_g=20,mf=256,gf=16,yg=3,Mg=new re,Sg=new qe,ir=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ac(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:c=Mg}=s,a=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=a.autoClear,h=a.autoClearColor,p=a.autoClearDepth,g=a.autoClearStencil,A=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,A===null&&(e.background=a.getClearColor(Sg));let v=new Gr(n,r,u);return v.position.copy(c),v.update(a,e),a.autoClear=f,a.autoClearColor=h,a.autoClearDepth=p,a.autoClearStencil=g,e.background=A,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zh,rc(e))}_fromTexture(e,t){e.mapping===vi||e.mapping===Fi?this._setSize(e.image.length===0?Zh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cc(e,!1,!1),n=Math.log2(e)-vg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bg(),this._integrationMaterial=wg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/gf);for(let o=0;o<=n;o++){let c=i.lodToRoughness(o,n);if(o>n-yg)s.roughness.value=c,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=c>0?Math.log2(t)+.5*Math.log2(6/(mf*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ag());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function bg(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mf}u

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
	`)}function wg(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gf}},`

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
	`)}function Ag(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_g}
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
	`)}function Tg(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){let p=h.mapping;if(p===Gs||p===ks)if(e.has(h)){let g=e.get(h).texture;return c(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let A=new $s(g.height);return A.fromEquirectangularTexture(i,h),e.set(h,A),h.addEventListener("dispose",l),c(A.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,g=p===Gs||p===ks,A=p===vi||p===Fi;if(g||A){let v=t.get(h),m=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new ir(i)),v=g?n.fromEquirectangular(h,v):n.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{let S=h.image;return g&&S&&S.height>0||A&&S&&a(S)?(n===null&&(n=new ir(i)),v=g?n.fromEquirectangular(h):n.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",u),v.texture):null}}}return h}function c(h,p){return p===Gs?h.mapping=vi:p===ks&&(h.mapping=Fi),h}function a(h){let p=0,g=6;for(let A=0;A<g;A++)h[A]!==void 0&&p++;return p===g}function l(h){let p=h.target;p.removeEventListener("dispose",l);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function Eg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Zn("WebGLRenderer: "+n+" extension not supported."),r}}}function Rg(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function c(g){a(g.target)}function a(g){g.index!==null&&e.remove(g.index);for(let v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",c),delete r[g.id],o.unregister(g);let A=s.get(g);A&&(e.remove(A),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,A){return r[A.id]!==void 0||(A.addEventListener("dispose",c),r[A.id]=new WeakRef(A),o.register(A,A.id,A),t.memory.geometries++),A}function u(g){let A=g.attributes;for(let v in A)e.update(A[v],i.ARRAY_BUFFER)}function f(g){let A=g.index,v=g.attributes.position,m=0;if(v===void 0)return;let S=A!==null?A.count:v.count-1,E=v.count>=65535?Dr:Lr,x=new E(Math.ceil(S/3)*6,1),N=x.array;if(A!==null){let d=A.array;m=A.version;for(let M=0,C=0;M<S;M+=3){let w=d[M+0],O=d[M+1],ie=d[M+2];N[C++]=w,N[C++]=O,N[C++]=O,N[C++]=ie,N[C++]=ie,N[C++]=w}}else{m=v.version;for(let d=0,M=0;d<S;d+=3){let C=d+0,w=d+1,O=d+2;N[M++]=C,N[M++]=w,N[M++]=w,N[M++]=O,N[M++]=O,N[M++]=C}}x.version=m;let R=s.get(g);R&&e.remove(R),s.set(g,x)}function h(g){let A=s.get(g);if(A){let v=g.index;v!==null&&A.version<v.version&&f(g)}else f(g);return s.get(g)}function p(){for(let g in r){let A=r[g].deref();A!==void 0&&a(A)}}return{get:l,update:u,getWireframeAttribute:h,dispose:p}}function Cg(i,e,t){let n;function r(f){n=f}let s,o;function c(f){s=f.type,o=f.bytesPerElement}function a(f,h){i.drawElements(n,h,s,f*o),t.update(h,n,1)}function l(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,s,f*o,p),t.update(h,n,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,p);let A=0;for(let v=0;v<p;v++)A+=h[v];t.update(A,n,1)}this.setMode=r,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=u}function Pg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(s/3);break;case i.LINES:t.lines+=c*(s/2);break;case i.LINE_STRIP:t.lines+=c*(s-1);break;case i.LINE_LOOP:t.lines+=c*s;break;case i.POINTS:t.points+=c*s;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Ig(i,e,t){let n=new WeakMap,r=new Tt;function s(o,c,a){let l=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(c);if(h===void 0||h.count!==f){let C=function(){d.dispose(),n.delete(c),c.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let p=c.morphAttributes.position!==void 0,g=c.morphAttributes.normal!==void 0,A=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],S=c.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),A===!0&&(E=3);let x=c.attributes.position.count*E,N=1;x>e.maxTextureSize&&(N=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let R=new Float32Array(x*N*4*f),d=new Ji(R,x,N,f);d.type=gn,d.needsUpdate=!0;let M=E*4;for(let w=0;w<f;w++){let O=v[w],ie=m[w],te=S[w],ae=x*N*4*w;for(let U=0;U<O.count;U++){let H=U*M;p===!0&&(r.fromBufferAttribute(O,U),R[ae+H+0]=r.x,R[ae+H+1]=r.y,R[ae+H+2]=r.z,R[ae+H+3]=0),g===!0&&(r.fromBufferAttribute(ie,U),R[ae+H+4]=r.x,R[ae+H+5]=r.y,R[ae+H+6]=r.z,R[ae+H+7]=0),A===!0&&(r.fromBufferAttribute(te,U),R[ae+H+8]=r.x,R[ae+H+9]=r.y,R[ae+H+10]=r.z,R[ae+H+11]=te.itemSize===4?r.w:1)}}h={count:f,texture:d,size:new Pe(x,N)},n.set(c,h),c.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let A=0;A<l.length;A++)p+=l[A];let g=c.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",g),a.getUniforms().setValue(i,"morphTargetInfluences",l)}a.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function Lg(i,e,t,n,r){let s=new WeakMap;function o(l){let u=r.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return h}function c(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:c}}var Dg={[fl]:"LINEAR_TONE_MAPPING",[dl]:"REINHARD_TONE_MAPPING",[pl]:"CINEON_TONE_MAPPING",[ml]:"ACES_FILMIC_TONE_MAPPING",[zs]:"AGX_TONE_MAPPING",[xl]:"NEUTRAL_TONE_MAPPING",[gl]:"CUSTOM_TONE_MAPPING"};function Ng(i,e,t,n,r,s){let o=new pn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,l=null,u=new st;u.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gt([0,2,0,0,2,0],2));let f=new ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ye(u,f),p=new Qi(-1,1,1,-1,0,1),g=null,A=null,v=!1,m,S=null,E=[],x=!1,N=performance.now();this.setSize=function(R,d){o.setSize(R,d),c!==null&&c.setSize(R,d),a!==null&&a.setSize(R,d);for(let M=0;M<E.length;M++){let C=E[M];C.setSize&&C.setSize(R,d)}},this.setEffects=function(R){E=R,x=E.length>0&&E[0].isRenderPass===!0;let d=o.width,M=o.height;E.length>0&&c===null&&(c=new pn(d,M,{type:wn,depthBuffer:!1,stencilBuffer:!1}),a=new pn(d,M,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let C=r===!0&&E.some(w=>w.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&l===null&&(l=new pi(d,M),s===!0&&(l.format=ei,l.type=tr)),o.dispose(),o.depthTexture=C?l:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let w=0;w<E.length;w++){let O=E[w];O.setSize&&O.setSize(d,M),C&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(l)}},this.begin=function(R,d){if(v||R.toneMapping===jn&&E.length===0)return!1;if(S=d,d!==null){let M=d.width,C=d.height;(o.width!==M||o.height!==C)&&this.setSize(M,C)}return x===!1&&R.setRenderTarget(o),m=R.toneMapping,R.toneMapping=jn,!0},this.hasRenderPass=function(){return x},this.end=function(R){R.toneMapping=m,v=!0;let d=performance.now(),M=(d-N)/1e3;N=d;let C=o,w=c;for(let O=0;O<E.length;O++){let ie=E[O];ie.enabled!==!1&&(ie.render(R,w,C,M),ie.needsSwap!==!1&&(C=w,w=w===c?a:c))}if(g!==R.outputColorSpace||A!==R.toneMapping){g=R.outputColorSpace,A=R.toneMapping,f.defines={},pt.getTransfer(g)===wt&&(f.defines.SRGB_TRANSFER="");let O=Dg[A];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,R.setRenderTarget(S),R.render(h,p),S=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var xf=new ln,vf=new pi(1,1),_f=new ws(1),yf=new Ji,Mf=new Pr,Sf=new bs,Kh=[],Jh=[],$h=new Float32Array(16),Qh=new Float32Array(9),jh=new Float32Array(4);function Zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Kh[r];if(s===void 0&&(s=new Float32Array(r),Kh[r]=s),e!==0){n.toArray(s,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(s,c)}return s}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uc(i,e){let t=Jh[e];t===void 0&&(t=new Int32Array(e),Jh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;jh.set(n),i.uniformMatrix2fv(this.addr,!1,jh),$t(t,n)}}function Gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;Qh.set(n),i.uniformMatrix3fv(this.addr,!1,Qh),$t(t,n)}}function kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;$h.set(n),i.uniformMatrix4fv(this.addr,!1,$h),$t(t,n)}}function Vg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function Xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function hc(i){return i.version===0&&(i.compareFunction=Rl,i.needsUpdate=!0),i}function Jg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=hc(vf):s=xf,t.setTexture2D(e||s,r)}function $g(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Mf,r)}function Qg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=hc(_f):s=Sf,t.setTextureCube(e||s,r)}function jg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||yf,r)}function e1(i){switch(i){case 5126:return Ug;case 35664:return Fg;case 35665:return Bg;case 35666:return Og;case 35674:return zg;case 35675:return Gg;case 35676:return kg;case 5124:case 35670:return Vg;case 35667:case 35671:return Hg;case 35668:case 35672:return Wg;case 35669:case 35673:return qg;case 5125:return Xg;case 36294:return Yg;case 36295:return Zg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return jg}}function t1(i,e){i.uniform1fv(this.addr,e)}function n1(i,e){let t=Zr(e,this.size,2);i.uniform2fv(this.addr,t)}function i1(i,e){let t=Zr(e,this.size,3);i.uniform3fv(this.addr,t)}function r1(i,e){let t=Zr(e,this.size,4);i.uniform4fv(this.addr,t)}function s1(i,e){let t=Zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function o1(i,e){let t=Zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function a1(i,e){let t=Zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function c1(i,e){i.uniform1iv(this.addr,e)}function l1(i,e){i.uniform2iv(this.addr,e)}function u1(i,e){i.uniform3iv(this.addr,e)}function h1(i,e){i.uniform4iv(this.addr,e)}function f1(i,e){i.uniform1uiv(this.addr,e)}function d1(i,e){i.uniform2uiv(this.addr,e)}function p1(i,e){i.uniform3uiv(this.addr,e)}function m1(i,e){i.uniform4uiv(this.addr,e)}function g1(i,e,t){let n=this.cache,r=e.length,s=uc(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=hc(vf):o=xf;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||o,s[c])}function x1(i,e,t){let n=this.cache,r=e.length,s=uc(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Mf,s[o])}function v1(i,e,t){let n=this.cache,r=e.length,s=uc(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=hc(_f):o=Sf;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||o,s[c])}function _1(i,e,t){let n=this.cache,r=e.length,s=uc(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||yf,s[o])}function y1(i){switch(i){case 5126:return t1;case 35664:return n1;case 35665:return i1;case 35666:return r1;case 35674:return s1;case 35675:return o1;case 35676:return a1;case 5124:case 35670:return c1;case 35667:case 35671:return l1;case 35668:case 35672:return u1;case 35669:case 35673:return h1;case 5125:return f1;case 36294:return d1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return _1}}var Gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=e1(t.type)}},kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y1(t.type)}},Vl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let c=r[s];c.setValue(e,t[c.id],n)}}},Bl=/(\w+)(\])?(\[|\.)?/g;function ef(i,e){i.seq.push(e),i.map[e.id]=e}function M1(i,e,t){let n=i.name,r=n.length;for(Bl.lastIndex=0;;){let s=Bl.exec(n),o=Bl.lastIndex,c=s[1],a=s[2]==="]",l=s[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===r){ef(t,l===void 0?new Gl(c,i,e):new kl(c,i,e));break}else{let f=t.map[c];f===void 0&&(f=new Vl(c),ef(t,f)),t=f}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=e.getActiveUniform(t,o),a=e.getUniformLocation(t,c.name);M1(c,a,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let c=t[s],a=n[c.id];a.needsUpdate!==!1&&c.setValue(e,a.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function tf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var S1=37297,b1=0;function w1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}var nf=new at;function A1(i){pt._getMatrix(nf,pt.workingColorSpace,i);let e=`mat3( ${nf.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case gs:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+w1(i.getShaderSource(e),c)}else return s}function T1(i,e){let t=A1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var E1={[fl]:"Linear",[dl]:"Reinhard",[pl]:"Cineon",[ml]:"ACESFilmic",[zs]:"AgX",[xl]:"Neutral",[gl]:"Custom"};function R1(i,e){let t=E1[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oc=new re;function C1(){pt.getLuminanceCoefficients(oc);let i=oc.x.toFixed(4),e=oc.y.toFixed(4),t=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function I1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function L1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,c=1;s.type===i.FLOAT_MAT2&&(c=2),s.type===i.FLOAT_MAT3&&(c=3),s.type===i.FLOAT_MAT4&&(c=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:c}}return t}function Js(i){return i!==""}function sf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function of(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var D1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(i){return i.replace(D1,N1)}function N1(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hl(t)}var U1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function af(i){return i.replace(U1,F1)}function F1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function cf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var B1={[ji]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function O1(i){return B1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var z1={[Fi]:"ENVMAP_MODE_REFRACTION"};function G1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":z1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var k1={[ya]:"ENVMAP_BLENDING_MULTIPLY",[Mh]:"ENVMAP_BLENDING_MIX",[Sh]:"ENVMAP_BLENDING_ADD"};function V1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":k1[i.combine]||"ENVMAP_BLENDING_NONE"}function H1(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,c=t.fragmentShader,a=O1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=G1(t),f=V1(t),h=P1(t),p=I1(s),g=r.createProgram(),A,v,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Js).join(`
`),A.length>0&&(A+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Js).join(`
`),v.length>0&&(v+=`
`)):(A=[cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),v=[cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?lt.tonemapping_pars_fragment:"",t.toneMapping!==jn?R1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,T1("linearToOutputTexel",t.outputColorSpace),C1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Js).join(`
`)),o=Hl(o),o=sf(o,t),o=of(o,t),c=Hl(c),c=sf(c,t),c=of(c,t),o=af(o),c=af(c),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,A=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,v=["#define varying in",t.glslVersion===Cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let S=m+A+o,E=m+v+c,x=tf(r,r.VERTEX_SHADER,S),N=tf(r,r.FRAGMENT_SHADER,E);r.attachShader(g,x),r.attachShader(g,N),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function R(w){if(i.debug.checkShaderErrors){let O=r.getProgramInfoLog(g)||"",ie=r.getShaderInfoLog(x)||"",te=r.getShaderInfoLog(N)||"",ae=O.trim(),U=ie.trim(),H=te.trim(),$=!0,B=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,x,N);else{let Z=rf(r,x,"vertex"),X=rf(r,N,"fragment");nt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+ae+`
`+Z+`
`+X)}else ae!==""?it("WebGLProgram: Program Info Log:",ae):(U===""||H==="")&&(B=!1);B&&(w.diagnostics={runnable:$,programLog:ae,vertexShader:{log:U,prefix:A},fragmentShader:{log:H,prefix:v}})}r.deleteShader(x),r.deleteShader(N),d=new Xr(r,g),M=L1(r,g)}let d;this.getUniforms=function(){return d===void 0&&R(this),d};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(g,S1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=N,this}var W1=0,Wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ql(e),t.set(e,n)),n}},ql=class{constructor(e){this.id=W1++,this.code=e,this.usedTimes=0}};function q1(i){return i===Bi||i===Xs||i===Ys}function X1(i,e,t,n,r,s){let o=new xs,c=new Wl,a=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return a.add(d),d===0?"uv":`uv${d}`}function g(d,M,C,w,O,ie){let te=w.fog,ae=O.geometry,U=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?w.environment:null,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,$=e.get(d.envMap||U,H),B=h[d.type],Z=n.precision;d.precision!==null&&(Z=n.getMaxPrecision(d.precision),Z!==d.precision&&it("WebGLProgram.getParameters:",d.precision,"not supported, using",Z,"instead."));let X=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,oe=X!==void 0?X.length:0,Q=0;ae.morphAttributes.position!==void 0&&(Q=1),ae.morphAttributes.normal!==void 0&&(Q=2),ae.morphAttributes.color!==void 0&&(Q=3);let ce,q,k,ue;if(B){let Be=ni[B];ce=Be.vertexShader,q=Be.fragmentShader}else{ce=d.vertexShader,q=d.fragmentShader;let Be=c.getVertexShaderStage(d),tt=c.getFragmentShaderStage(d);c.update(d,Be,tt),k=Be.id,ue=tt.id}let ve=i.getRenderTarget(),G=i.state.buffers.depth.getReversed(),ne=O.isInstancedMesh===!0,le=O.isBatchedMesh===!0,T=!!d.map,V=!!d.matcap,J=!!$,D=J&&$.isPMREMTexture===!0,Y=!!d.aoMap,z=!!d.lightMap,j=!!d.bumpMap&&d.wireframe===!1,he=!!d.normalMap,_=!!d.displacementMap,I=!!d.emissiveMap,L=!!d.metalnessMap,W=!!d.roughnessMap,K=d.anisotropy>0,P=d.clearcoat>0,xe=d.diffuseRoughness>0,Ce=d.dispersion>0,_e=d.retroreflectivity>0,ge=d.iridescence>0,Ae=d.sheen>0,Ee=d.transmission>0,De=K&&!!d.anisotropyMap,b=P&&!!d.clearcoatMap,y=P&&!!d.clearcoatNormalMap,ee=P&&!!d.clearcoatRoughnessMap,pe=xe&&!!d.diffuseRoughnessMap,de=ge&&!!d.iridescenceMap,Me=ge&&!!d.iridescenceThicknessMap,be=Ae&&!!d.sheenColorMap,me=Ae&&!!d.sheenRoughnessMap,Se=!!d.specularMap,Ne=!!d.specularColorMap,ze=!!d.specularIntensityMap,se=Ee&&!!d.transmissionMap,Te=Ee&&!!d.thicknessMap,Ie=!!d.gradientMap,Fe=!!d.alphaMap,Oe=d.alphaTest>0,He=!!d.alphaHash,je=!!d.extensions,Le=jn;d.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(Le=i.toneMapping);let ct=D?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Ve={shaderID:B,shaderType:d.type,shaderName:d.name,vertexShader:ce,fragmentShader:q,defines:d.defines,customVertexShaderID:k,customFragmentShaderID:ue,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:Z,batching:le,batchingColor:le&&O._colorsTexture!==null,instancing:ne,instancingColor:ne&&O.instanceColor!==null,instancingMorph:ne&&O.morphTexture!==null,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:T,matcap:V,envMap:J,envMapMode:J&&$.mapping,envMapPMREM:D,envMapMaxLod:D?ct.length-1:null,envMapSize:D?ct[0].width:null,aoMap:Y,lightMap:z,bumpMap:j,normalMap:he,displacementMap:_,emissiveMap:I,normalMapObjectSpace:he&&d.normalMapType===Ah,normalMapTangentSpace:he&&d.normalMapType===Zs,packedNormalMap:he&&d.normalMapType===Zs&&q1(d.normalMap.format),metalnessMap:L,roughnessMap:W,anisotropy:K,anisotropyMap:De,clearcoat:P,clearcoatMap:b,clearcoatNormalMap:y,clearcoatRoughnessMap:ee,diffuseRoughness:xe,diffuseRoughnessMap:pe,dispersion:Ce,retroreflection:_e,iridescence:ge,iridescenceMap:de,iridescenceThicknessMap:Me,sheen:Ae,sheenColorMap:be,sheenRoughnessMap:me,specularMap:Se,specularColorMap:Ne,specularIntensityMap:ze,transmission:Ee,transmissionMap:se,thicknessMap:Te,gradientMap:Ie,opaque:d.transparent===!1&&d.blending===Vr&&d.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Oe,alphaHash:He,combine:d.combine,mapUv:T&&p(d.map.channel),aoMapUv:Y&&p(d.aoMap.channel),lightMapUv:z&&p(d.lightMap.channel),bumpMapUv:j&&p(d.bumpMap.channel),normalMapUv:he&&p(d.normalMap.channel),displacementMapUv:_&&p(d.displacementMap.channel),emissiveMapUv:I&&p(d.emissiveMap.channel),metalnessMapUv:L&&p(d.metalnessMap.channel),roughnessMapUv:W&&p(d.roughnessMap.channel),anisotropyMapUv:De&&p(d.anisotropyMap.channel),clearcoatMapUv:b&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:de&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:me&&p(d.sheenRoughnessMap.channel),specularMapUv:Se&&p(d.specularMap.channel),specularColorMapUv:Ne&&p(d.specularColorMap.channel),specularIntensityMapUv:ze&&p(d.specularIntensityMap.channel),transmissionMapUv:se&&p(d.transmissionMap.channel),thicknessMapUv:Te&&p(d.thicknessMap.channel),alphaMapUv:Fe&&p(d.alphaMap.channel),vertexTangents:!!ae.attributes.tangent&&(he||K),vertexNormals:!!ae.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!ae.attributes.uv&&(T||Fe),fog:!!te,useFog:d.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||ae.attributes.normal===void 0&&he===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:G,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:ae.attributes.position!==void 0,morphTargets:ae.morphAttributes.position!==void 0,morphNormals:ae.morphAttributes.normal!==void 0,morphColors:ae.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Q,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:ie.filter(Be=>Be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:T&&d.map.isVideoTexture===!0&&pt.getTransfer(d.map.colorSpace)===wt,decodeVideoTextureEmissive:I&&d.emissiveMap.isVideoTexture===!0&&pt.getTransfer(d.emissiveMap.colorSpace)===wt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Ht,flipSided:d.side===Yt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:je&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&d.extensions.multiDraw===!0||le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ve.vertexUv1s=a.has(1),Ve.vertexUv2s=a.has(2),Ve.vertexUv3s=a.has(3),a.clear(),Ve}function A(d){let M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(let C in d.defines)M.push(C),M.push(d.defines[C]);return d.isRawShaderMaterial===!1&&(v(M,d),m(M,d)),M.push(d.customProgramCacheKey),M.join()}function v(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function m(d,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function S(d){let M=h[d.type],C;if(M){let w=ni[M];C=Vh.clone(w.uniforms)}else C=d.uniforms;return C}function E(d,M){let C=u.get(M);return C!==void 0?++C.usedTimes:(C=new H1(i,M,d,r),l.push(C),u.set(M,C)),C}function x(d){if(--d.usedTimes===0){let M=l.indexOf(d);l[M]=l[l.length-1],l.pop(),u.delete(d.cacheKey),d.destroy()}}function N(d){c.remove(d)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:A,getUniforms:S,acquireProgram:E,releaseProgram:x,releaseShaderCache:N,programs:l,dispose:R}}function Y1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function r(o,c,a){i.get(o)[c]=a}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Z1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function lf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function uf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function c(h,p,g,A,v,m){let S=i[e];return S===void 0?(S={id:h.id,object:h,geometry:p,material:g,materialVariant:o(h),groupOrder:A,renderOrder:h.renderOrder,z:v,group:m},i[e]=S):(S.id=h.id,S.object=h,S.geometry=p,S.material=g,S.materialVariant=o(h),S.groupOrder=A,S.renderOrder=h.renderOrder,S.z=v,S.group=m),e++,S}function a(h,p,g,A,v,m,S){S.reversedDepth===!0&&(v=-v);let E=c(h,p,g,A,v,m);g.transmission>0?n.push(E):g.transparent===!0?r.push(E):t.push(E)}function l(h,p,g,A,v,m){let S=c(h,p,g,A,v,m);g.transmission>0?n.unshift(S):g.transparent===!0?r.unshift(S):t.unshift(S)}function u(h,p){t.length>1&&t.sort(h||Z1),n.length>1&&n.sort(p||lf),r.length>1&&r.sort(p||lf)}function f(){for(let h=e,p=i.length;h<p;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:f,sort:u}}function K1(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new uf,i.set(n,[o])):r>=s.length?(o=new uf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function J1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new re,color:new qe};break;case"SpotLight":t={position:new re,direction:new re,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new re,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new re,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new re,halfWidth:new re,halfHeight:new re};break}return i[e.id]=t,t}}}function $1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Q1=0;function j1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ex(i){let e=new J1,t=$1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new re,s=new ot,o=new ot;function c(l){let u=0,f=0,h=0,p=0,g=0,A=0,v=0,m=0,S=0,E=0,x=0,N=0,R=0,d=0,M=0,C=0;l.sort(j1);for(let O=0,ie=l.length;O<ie;O++){let te=l[O],ae=te.color,U=te.intensity,H=te.distance,$=null;if(te.shadow&&te.shadow.map&&(te.shadow.map.texture.format===Bi?$=te.shadow.map.texture:$=te.shadow.map.depthTexture||te.shadow.map.texture),te.isAmbientLight)u+=ae.r*U,f+=ae.g*U,h+=ae.b*U;else if(te.isSunLight){let B=e.get(te);if(B.color.copy(te.color).multiplyScalar(te.intensity),te.castShadow){let Z=te.shadow,X=t.get(te);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=X,n.sunShadowMap[g]=$;let oe=Z.getViewportCount();for(let Q=0;Q<oe;Q++)n.sunShadowMatrix[A+Q]=Z.getMatrix(Q),n.sunShadowCascade[A+Q]=Z._cascadeData[Q];A+=oe,g++}n.sun[p]=B,p++}else if(te.isDirectionalLight){let B=e.get(te);if(B.color.copy(te.color).multiplyScalar(te.intensity),te.castShadow){let Z=te.shadow,X=t.get(te);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,n.directionalShadow[v]=X,n.directionalShadowMap[v]=$,n.directionalShadowMatrix[v]=te.shadow.matrix,N++}n.directional[v]=B,v++}else if(te.isSpotLight){let B=e.get(te);B.position.setFromMatrixPosition(te.matrixWorld),B.color.copy(ae).multiplyScalar(U),B.distance=H,B.coneCos=Math.cos(te.angle),B.penumbraCos=Math.cos(te.angle*(1-te.penumbra)),B.decay=te.decay,n.spot[S]=B;let Z=te.shadow;if(te.map&&(n.spotLightMap[M]=te.map,M++,Z.updateMatrices(te),te.castShadow&&C++),n.spotLightMatrix[S]=Z.matrix,te.castShadow){let X=t.get(te);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,n.spotShadow[S]=X,n.spotShadowMap[S]=$,d++}S++}else if(te.isRectAreaLight){let B=e.get(te);B.color.copy(ae).multiplyScalar(U),B.halfWidth.set(te.width*.5,0,0),B.halfHeight.set(0,te.height*.5,0),n.rectArea[E]=B,E++}else if(te.isPointLight){let B=e.get(te);if(B.color.copy(te.color).multiplyScalar(te.intensity),B.distance=te.distance,B.decay=te.decay,te.castShadow){let Z=te.shadow,X=t.get(te);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,X.shadowCameraNear=Z.camera.near,X.shadowCameraFar=Z.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=te.shadow.matrix,R++}n.point[m]=B,m++}else if(te.isHemisphereLight){let B=e.get(te);B.skyColor.copy(te.color).multiplyScalar(U),B.groundColor.copy(te.groundColor).multiplyScalar(U),n.hemi[x]=B,x++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let w=n.hash;(w.sunLength!==p||w.directionalLength!==v||w.pointLength!==m||w.spotLength!==S||w.rectAreaLength!==E||w.hemiLength!==x||w.numSunShadows!==g||w.numDirectionalShadows!==N||w.numPointShadows!==R||w.numSpotShadows!==d||w.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=v,n.spot.length=S,n.rectArea.length=E,n.point.length=m,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,w.sunLength=p,w.directionalLength=v,w.pointLength=m,w.spotLength=S,w.rectAreaLength=E,w.hemiLength=x,w.numSunShadows=g,w.numDirectionalShadows=N,w.numPointShadows=R,w.numSpotShadows=d,w.numSpotMaps=M,n.version=Q1++)}function a(l,u){let f=0,h=0,p=0,g=0,A=0,v=0,m=u.matrixWorldInverse;for(let S=0,E=l.length;S<E;S++){let x=l[S];if(x.isSunLight){let N=n.sun[f];N.direction.setFromMatrixPosition(x.matrixWorld),N.direction.transformDirection(m),f++}else if(x.isDirectionalLight){let N=n.directional[h];N.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(m),h++}else if(x.isSpotLight){let N=n.spot[g];N.position.setFromMatrixPosition(x.matrixWorld),N.position.applyMatrix4(m),N.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let N=n.rectArea[A];N.position.setFromMatrixPosition(x.matrixWorld),N.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),N.halfWidth.set(x.width*.5,0,0),N.halfHeight.set(0,x.height*.5,0),N.halfWidth.applyMatrix4(o),N.halfHeight.applyMatrix4(o),A++}else if(x.isPointLight){let N=n.point[p];N.position.setFromMatrixPosition(x.matrixWorld),N.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){let N=n.hemi[v];N.direction.setFromMatrixPosition(x.matrixWorld),N.direction.transformDirection(m),v++}}}return{setup:c,setupView:a,state:n}}function hf(i){let e=new ex(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function c(f){n.push(f)}function a(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:c}}function tx(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),c;return o===void 0?(c=new hf(i),e.set(r,[c])):s>=o.length?(c=new hf(i),o.push(c)):c=o[s],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ix=`uniform sampler2D shadow_pass;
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
}`,rx=[new re(1,0,0),new re(-1,0,0),new re(0,1,0),new re(0,-1,0),new re(0,0,1),new re(0,0,-1)],sx=[new re(0,-1,0),new re(0,-1,0),new re(0,0,1),new re(0,0,-1),new re(0,-1,0),new re(0,-1,0)],ff=new ot,Ks=new re,Ol=new re;function ox(i,e,t){let n=new Pi,r=new Pe,s=new Pe,o=new Tt,c=new sa,a=new oa,l={},u=t.maxTextureSize,f={[Ui]:Yt,[Yt]:Ui,[Ht]:Ht},h=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:nx,fragmentShader:ix}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new st;g.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Ye(g,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ji;let m=this.type;this.render=function(R,d,M){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||R.length===0)return;this.type===nh&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ji);let C=i.getRenderTarget(),w=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),ie=i.state;ie.setBlending(gi),ie.buffers.depth.getReversed()===!0?ie.buffers.color.setClear(0,0,0,0):ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);let te=m!==this.type;te&&d.traverse(function(ae){ae.material&&(Array.isArray(ae.material)?ae.material.forEach(U=>U.needsUpdate=!0):ae.material.needsUpdate=!0)});for(let ae=0,U=R.length;ae<U;ae++){let H=R[ae],$=H.shadow;if($===void 0){it("WebGLShadowMap:",H,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let B=$.getFrameExtents();r.multiply(B),s.copy($.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/B.x),r.x=s.x*B.x,$.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/B.y),r.y=s.y*B.y,$.mapSize.y=s.y));let Z=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=Z,$.map===null||te===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===kr){if(H.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new pn(r.x,r.y,{format:Bi,type:wn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),$.map.texture.name=H.name+".shadowMap",$.map.depthTexture=new pi(r.x,r.y,gn),$.map.depthTexture.name=H.name+".shadowMapDepth",$.map.depthTexture.format=Kn,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=zt,$.map.depthTexture.magFilter=zt}else H.isPointLight?($.map=new $s(r.x),$.map.depthTexture=new ws(r.x,Wn)):($.map=new pn(r.x,r.y),$.map.depthTexture=new pi(r.x,r.y,Wn)),$.map.depthTexture.name=H.name+".shadowMap",$.map.depthTexture.format=Kn,this.type===ji?($.map.depthTexture.compareFunction=Z?El:Tl,$.map.depthTexture.minFilter=kt,$.map.depthTexture.magFilter=kt):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=zt,$.map.depthTexture.magFilter=zt);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==r.x||$.map.height!==r.y)&&$.map.setSize(r.x,r.y);let X=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();H.isPointLight!==!0&&$.updateMatrices(H,M);let oe=($.camera.layers.mask&4294967294)!==0?$.camera.layers:M.layers;for(let Q=0;Q<X;Q++){let ce=$.getCamera(Q);if(H.isPointLight){let q=$.camera,k=$.matrix,ue=H.distance||q.far;ue!==q.far&&(q.far=ue,q.updateProjectionMatrix()),Ks.setFromMatrixPosition(H.matrixWorld),q.position.copy(Ks),Ol.copy(q.position),Ol.add(rx[Q]),q.up.copy(sx[Q]),q.lookAt(Ol),q.updateMatrixWorld(),k.makeTranslation(-Ks.x,-Ks.y,-Ks.z),ff.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),$._frustum.setFromProjectionMatrix(ff,q.coordinateSystem,q.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Q),i.clear();else{Q===0&&(i.setRenderTarget($.map),i.clear());let q=$.getViewport(Q);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),ie.viewport(o)}n=$.getFrustum(Q),x(d,M,ce,H,oe,this.type)}$.isPointLightShadow!==!0&&this.type===kr&&S($,M),$.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(C,w,O)};function S(R,d){let M=e.update(A);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null?R.mapPass=new pn(r.x,r.y,{format:Bi,type:wn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),h.uniforms.shadow_pass.value=R.map.depthTexture,h.uniforms.resolution.value.set(R.map.width,R.map.height),h.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(d,null,M,h,A,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(d,null,M,p,A,null)}function E(R,d,M,C){let w=null,O=M.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(O!==void 0)w=O;else if(w=M.isPointLight===!0?a:c,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let ie=w.uuid,te=d.uuid,ae=l[ie];ae===void 0&&(ae={},l[ie]=ae);let U=ae[te];U===void 0&&(U=w.clone(),ae[te]=U,d.addEventListener("dispose",N)),w=U}if(w.visible=d.visible,w.wireframe=d.wireframe,C===kr?w.side=d.shadowSide!==null?d.shadowSide:d.side:w.side=d.shadowSide!==null?d.shadowSide:f[d.side],w.alphaMap=d.alphaMap,w.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,w.map=d.map,w.clipShadows=d.clipShadows,w.clippingPlanes=d.clippingPlanes,w.clipIntersection=d.clipIntersection,w.displacementMap=d.displacementMap,w.displacementScale=d.displacementScale,w.displacementBias=d.displacementBias,w.wireframeLinewidth=d.wireframeLinewidth,w.linewidth=d.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let ie=i.properties.get(w);ie.light=M}return w}function x(R,d,M,C,w,O){if(R.visible===!1)return;if(R.layers.test(w)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&O===kr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,R.matrixWorld);let ae=e.update(R),U=R.material;if(Array.isArray(U)){let H=ae.groups;for(let $=0,B=H.length;$<B;$++){let Z=H[$],X=U[Z.materialIndex];if(X&&X.visible){let oe=E(R,X,C,O);R.onBeforeShadow(i,R,d,M,ae,oe,Z),i.renderBufferDirect(M,null,ae,oe,R,Z),R.onAfterShadow(i,R,d,M,ae,oe,Z)}}}else if(U.visible){let H=E(R,U,C,O);R.onBeforeShadow(i,R,d,M,ae,H,null),i.renderBufferDirect(M,null,ae,H,R,null),R.onAfterShadow(i,R,d,M,ae,H,null)}}let te=R.children;for(let ae=0,U=te.length;ae<U;ae++)x(te[ae],d,M,C,w,O)}function N(R){R.target.removeEventListener("dispose",N);for(let M in l){let C=l[M],w=R.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function ax(i,e){function t(){let se=!1,Te=new Tt,Ie=null,Fe=new Tt(0,0,0,0);return{setMask:function(Oe){Ie!==Oe&&!se&&(i.colorMask(Oe,Oe,Oe,Oe),Ie=Oe)},setLocked:function(Oe){se=Oe},setClear:function(Oe,He,je,Le,ct){ct===!0&&(Oe*=Le,He*=Le,je*=Le),Te.set(Oe,He,je,Le),Fe.equals(Te)===!1&&(i.clearColor(Oe,He,je,Le),Fe.copy(Te))},reset:function(){se=!1,Ie=null,Fe.set(-1,0,0,0)}}}function n(){let se=!1,Te=!1,Ie=null,Fe=null,Oe=null;return{setReversed:function(He){if(Te!==He){let je=e.get("EXT_clip_control");He?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),Te=He;let Le=Oe;Oe=null,this.setClear(Le)}},getReversed:function(){return Te},setTest:function(He){He?G(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(He){Ie!==He&&!se&&(i.depthMask(He),Ie=He)},setFunc:function(He){if(Te&&(He=Fh[He]),Fe!==He){switch(He){case Go:i.depthFunc(i.NEVER);break;case ko:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case Ho:i.depthFunc(i.EQUAL);break;case Wo:i.depthFunc(i.GEQUAL);break;case qo:i.depthFunc(i.GREATER);break;case Xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=He}},setLocked:function(He){se=He},setClear:function(He){Oe!==He&&(Oe=He,Te&&(He=1-He),i.clearDepth(He))},reset:function(){se=!1,Ie=null,Fe=null,Oe=null,Te=!1}}}function r(){let se=!1,Te=null,Ie=null,Fe=null,Oe=null,He=null,je=null,Le=null,ct=null;return{setTest:function(Ve){se||(Ve?G(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(Ve){Te!==Ve&&!se&&(i.stencilMask(Ve),Te=Ve)},setFunc:function(Ve,Be,tt){(Ie!==Ve||Fe!==Be||Oe!==tt)&&(i.stencilFunc(Ve,Be,tt),Ie=Ve,Fe=Be,Oe=tt)},setOp:function(Ve,Be,tt){(He!==Ve||je!==Be||Le!==tt)&&(i.stencilOp(Ve,Be,tt),He=Ve,je=Be,Le=tt)},setLocked:function(Ve){se=Ve},setClear:function(Ve){ct!==Ve&&(i.clearStencil(Ve),ct=Ve)},reset:function(){se=!1,Te=null,Ie=null,Fe=null,Oe=null,He=null,je=null,Le=null,ct=null}}}let s=new t,o=new n,c=new r,a={},l=new WeakMap,u={},f={},h={},p=new WeakMap,g=[],A=null,v=!1,m=null,S=null,E=null,x=null,N=null,R=null,d=null,M=new qe(0,0,0),C=0,w=!1,O=null,ie=null,te=null,ae=null,U=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,B=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(Z)[1]),$=B>=1):Z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),$=B>=2);let X=null,oe={},Q=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),q=new Tt().fromArray(Q),k=new Tt().fromArray(ce);function ue(se,Te,Ie,Fe){let Oe=new Uint8Array(4),He=i.createTexture();i.bindTexture(se,He),i.texParameteri(se,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(se,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<Ie;je++)se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,Oe):i.texImage2D(Te+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Oe);return He}let ve={};ve[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),c.setClear(0),G(i.DEPTH_TEST),o.setFunc(Ar),he(!1),_(al),G(i.CULL_FACE),z(gi);function G(se){u[se]!==!0&&(i.enable(se),u[se]=!0)}function ne(se){u[se]!==!1&&(i.disable(se),u[se]=!1)}function le(se,Te){return se===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Te&&h[i.READ_FRAMEBUFFER]===Te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Te),h[i.DRAW_FRAMEBUFFER]=Te,h[i.READ_FRAMEBUFFER]=Te,!0):h[se]===Te?!1:(i.bindFramebuffer(se,Te),h[se]=Te,!0)}function T(se){return se===i.FRAMEBUFFER&&(se=i.DRAW_FRAMEBUFFER),h[se]||null}function V(se,Te){let Ie=g,Fe=!1;if(se){Ie=p.get(Te),Ie===void 0&&(Ie=[],p.set(Te,Ie));let Oe=se.textures;if(Ie.length!==Oe.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let He=0,je=Oe.length;He<je;He++)Ie[He]=i.COLOR_ATTACHMENT0+He;Ie.length=Oe.length,Fe=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(Ie)}function J(se){return A!==se?(i.useProgram(se),A=se,!0):!1}let D={[er]:i.FUNC_ADD,[rh]:i.FUNC_SUBTRACT,[sh]:i.FUNC_REVERSE_SUBTRACT};D[oh]=i.MIN,D[ah]=i.MAX;let Y={[ch]:i.ZERO,[lh]:i.ONE,[uh]:i.SRC_COLOR,[ul]:i.SRC_ALPHA,[gh]:i.SRC_ALPHA_SATURATE,[ph]:i.DST_COLOR,[fh]:i.DST_ALPHA,[hh]:i.ONE_MINUS_SRC_COLOR,[hl]:i.ONE_MINUS_SRC_ALPHA,[mh]:i.ONE_MINUS_DST_COLOR,[dh]:i.ONE_MINUS_DST_ALPHA,[xh]:i.CONSTANT_COLOR,[vh]:i.ONE_MINUS_CONSTANT_COLOR,[_h]:i.CONSTANT_ALPHA,[yh]:i.ONE_MINUS_CONSTANT_ALPHA};function z(se,Te,Ie,Fe,Oe,He,je,Le,ct,Ve){if(se===gi){v===!0&&(ne(i.BLEND),v=!1);return}if(v===!1&&(G(i.BLEND),v=!0),se!==ih){if(se!==m||Ve!==w){if((S!==er||N!==er)&&(i.blendEquation(i.FUNC_ADD),S=er,N=er),Ve)switch(se){case Vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xi:i.blendFunc(i.ONE,i.ONE);break;case cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ll:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",se);break}else switch(se){case Vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cl:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ll:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",se);break}E=null,x=null,R=null,d=null,M.set(0,0,0),C=0,m=se,w=Ve}return}Oe=Oe||Te,He=He||Ie,je=je||Fe,(Te!==S||Oe!==N)&&(i.blendEquationSeparate(D[Te],D[Oe]),S=Te,N=Oe),(Ie!==E||Fe!==x||He!==R||je!==d)&&(i.blendFuncSeparate(Y[Ie],Y[Fe],Y[He],Y[je]),E=Ie,x=Fe,R=He,d=je),(Le.equals(M)===!1||ct!==C)&&(i.blendColor(Le.r,Le.g,Le.b,ct),M.copy(Le),C=ct),m=se,w=!1}function j(se,Te){se.side===Ht?ne(i.CULL_FACE):G(i.CULL_FACE);let Ie=se.side===Yt;Te&&(Ie=!Ie),he(Ie),se.blending===Vr&&se.transparent===!1?z(gi):z(se.blending,se.blendEquation,se.blendSrc,se.blendDst,se.blendEquationAlpha,se.blendSrcAlpha,se.blendDstAlpha,se.blendColor,se.blendAlpha,se.premultipliedAlpha),o.setFunc(se.depthFunc),o.setTest(se.depthTest),o.setMask(se.depthWrite),s.setMask(se.colorWrite);let Fe=se.stencilWrite;c.setTest(Fe),Fe&&(c.setMask(se.stencilWriteMask),c.setFunc(se.stencilFunc,se.stencilRef,se.stencilFuncMask),c.setOp(se.stencilFail,se.stencilZFail,se.stencilZPass)),L(se.polygonOffset,se.polygonOffsetFactor,se.polygonOffsetUnits),se.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(se){O!==se&&(se?i.frontFace(i.CW):i.frontFace(i.CCW),O=se)}function _(se){se!==eh?(G(i.CULL_FACE),se!==ie&&(se===al?i.cullFace(i.BACK):se===th?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),ie=se}function I(se){se!==te&&($&&i.lineWidth(se),te=se)}function L(se,Te,Ie){se?(G(i.POLYGON_OFFSET_FILL),(ae!==Te||U!==Ie)&&(ae=Te,U=Ie,o.getReversed()&&(Te=-Te,Ie=-Ie),i.polygonOffset(Te,Ie))):ne(i.POLYGON_OFFSET_FILL)}function W(se){se?G(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function K(se){se===void 0&&(se=i.TEXTURE0+H-1),X!==se&&(i.activeTexture(se),X=se)}function P(se,Te,Ie){Ie===void 0&&(X===null?Ie=i.TEXTURE0+H-1:Ie=X);let Fe=oe[Ie];Fe===void 0&&(Fe={type:void 0,texture:void 0},oe[Ie]=Fe),(Fe.type!==se||Fe.texture!==Te)&&(X!==Ie&&(i.activeTexture(Ie),X=Ie),i.bindTexture(se,Te||ve[se]),Fe.type=se,Fe.texture=Te)}function xe(){let se=oe[X];se!==void 0&&se.type!==void 0&&(i.bindTexture(se.type,null),se.type=void 0,se.texture=void 0)}function Ce(){try{i.compressedTexImage2D(...arguments)}catch(se){nt("WebGLState:",se)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(se){nt("WebGLState:",se)}}function ge(){try{i.texSubImage2D(...arguments)}catch(se){nt("WebGLState:",se)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(se){nt("WebGLState:",se)}}function Ee(){try{i.compressedTexSubImage2D(...arguments)}catch(se){nt("WebGLState:",se)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(se){nt("WebGLState:",se)}}function b(){try{i.texStorage2D(...arguments)}catch(se){nt("WebGLState:",se)}}function y(){try{i.texStorage3D(...arguments)}catch(se){nt("WebGLState:",se)}}function ee(){try{i.texImage2D(...arguments)}catch(se){nt("WebGLState:",se)}}function pe(){try{i.texImage3D(...arguments)}catch(se){nt("WebGLState:",se)}}function de(se){return f[se]!==void 0?f[se]:i.getParameter(se)}function Me(se,Te){f[se]!==Te&&(i.pixelStorei(se,Te),f[se]=Te)}function be(se){q.equals(se)===!1&&(i.scissor(se.x,se.y,se.z,se.w),q.copy(se))}function me(se){k.equals(se)===!1&&(i.viewport(se.x,se.y,se.z,se.w),k.copy(se))}function Se(se,Te){let Ie=l.get(Te);Ie===void 0&&(Ie=new WeakMap,l.set(Te,Ie));let Fe=Ie.get(se);Fe===void 0&&(Fe=i.getUniformBlockIndex(Te,se.name),i.uniformBlockBinding(Te,Fe,Fe),Ie.set(se,Fe))}function Ne(se,Te,Ie){let Oe=l.get(Te).get(se);a[Oe]!==Ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,Oe,Ie),a[Oe]=Ie)}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},X=null,oe={},h={},a={},p=new WeakMap,g=[],A=null,v=!1,m=null,S=null,E=null,x=null,N=null,R=null,d=null,M=new qe(0,0,0),C=0,w=!1,O=null,ie=null,te=null,ae=null,U=null,q.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),c.reset()}return{buffers:{color:s,depth:o,stencil:c},enable:G,disable:ne,bindFramebuffer:le,getBoundFramebuffer:T,drawBuffers:V,useProgram:J,setBlending:z,setMaterial:j,setFlipSided:he,setCullFace:_,setLineWidth:I,setPolygonOffset:L,setScissorTest:W,activeTexture:K,bindTexture:P,unbindTexture:xe,compressedTexImage2D:Ce,compressedTexImage3D:_e,texImage2D:ee,texImage3D:pe,pixelStorei:Me,getParameter:de,updateUBOMapping:Se,uniformBlockBinding:Ne,texStorage2D:b,texStorage3D:y,texSubImage2D:ge,texSubImage3D:Ae,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:be,viewport:me,reset:ze}}function cx(i,e,t,n,r,s,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,u=new WeakMap,f=new Set,h,p=new WeakMap,g=new Set,A=new FinalizationRegistry(b=>g.delete(b)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,y){return v?new OffscreenCanvas(b,y):Er("canvas")}function S(b,y,ee){let pe=1,de=De(b);if((de.width>ee||de.height>ee)&&(pe=ee/Math.max(de.width,de.height)),pe<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let Me=Math.floor(pe*de.width),be=Math.floor(pe*de.height);h===void 0&&(h=m(Me,be));let me=y?m(Me,be):h;return me.width=Me,me.height=be,me.getContext("2d").drawImage(b,0,0,Me,be),it("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Me+"x"+be+")."),me}else return"data"in b&&it("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),b;return b}function E(b){return b.type===gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function x(b){i.generateMipmap(b)}function N(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(b,y,ee,pe,de,Me=!1){if(b!==null){if(i[b]!==void 0)return i[b];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let be;pe&&(be=e.get("EXT_texture_norm16"),be||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=y;if(y===i.RED&&(ee===i.FLOAT&&(me=i.R32F),ee===i.HALF_FLOAT&&(me=i.R16F),ee===i.UNSIGNED_BYTE&&(me=i.R8),ee===i.UNSIGNED_SHORT&&be&&(me=be.R16_EXT),ee===i.SHORT&&be&&(me=be.R16_SNORM_EXT)),y===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.R8UI),ee===i.UNSIGNED_SHORT&&(me=i.R16UI),ee===i.UNSIGNED_INT&&(me=i.R32UI),ee===i.BYTE&&(me=i.R8I),ee===i.SHORT&&(me=i.R16I),ee===i.INT&&(me=i.R32I)),y===i.RG&&(ee===i.FLOAT&&(me=i.RG32F),ee===i.HALF_FLOAT&&(me=i.RG16F),ee===i.UNSIGNED_BYTE&&(me=i.RG8),ee===i.UNSIGNED_SHORT&&be&&(me=be.RG16_EXT),ee===i.SHORT&&be&&(me=be.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.RG8UI),ee===i.UNSIGNED_SHORT&&(me=i.RG16UI),ee===i.UNSIGNED_INT&&(me=i.RG32UI),ee===i.BYTE&&(me=i.RG8I),ee===i.SHORT&&(me=i.RG16I),ee===i.INT&&(me=i.RG32I)),y===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(me=i.RGB16UI),ee===i.UNSIGNED_INT&&(me=i.RGB32UI),ee===i.BYTE&&(me=i.RGB8I),ee===i.SHORT&&(me=i.RGB16I),ee===i.INT&&(me=i.RGB32I)),y===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),ee===i.UNSIGNED_INT&&(me=i.RGBA32UI),ee===i.BYTE&&(me=i.RGBA8I),ee===i.SHORT&&(me=i.RGBA16I),ee===i.INT&&(me=i.RGBA32I)),y===i.RGB&&(ee===i.UNSIGNED_SHORT&&be&&(me=be.RGB16_EXT),ee===i.SHORT&&be&&(me=be.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(me=i.R11F_G11F_B10F)),y===i.RGBA){let Se=Me?gs:pt.getTransfer(de);ee===i.FLOAT&&(me=i.RGBA32F),ee===i.HALF_FLOAT&&(me=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(me=Se===wt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&be&&(me=be.RGBA16_EXT),ee===i.SHORT&&be&&(me=be.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function d(b,y){let ee;return b?y===null||y===Wn||y===tr?ee=i.DEPTH24_STENCIL8:y===gn?ee=i.DEPTH32F_STENCIL8:y===Hr&&(ee=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Wn||y===tr?ee=i.DEPTH_COMPONENT24:y===gn?ee=i.DEPTH_COMPONENT32F:y===Hr&&(ee=i.DEPTH_COMPONENT16),ee}function M(b,y){return E(b)===!0||b.isFramebufferTexture&&b.minFilter!==zt&&b.minFilter!==kt?Math.log2(Math.max(y.width,y.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?y.mipmaps.length:1}function C(b){let y=new WeakRef(b);n.get(b).__ref=y,g.add(y),A.register(b,y,y)}function w(b){let y=n.get(b).__ref;y!==void 0&&(g.delete(y),A.unregister(y))}function O(b){te(b.target)}function ie(b){ae(b.target)}function te(b){b.removeEventListener("dispose",O),w(b),H(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&f.delete(b)}function ae(b){b.removeEventListener("dispose",ie),w(b),B(b)}function U(){for(let b of g){let y=b.deref();y!==void 0&&(y.isRenderTarget===!0?ae(y):te(y))}g.clear(),f.clear()}function H(b){let y=n.get(b);if(y.__webglInit===void 0)return;let ee=b.source,pe=p.get(ee);if(pe){let de=pe[y.__cacheKey];de.usedTimes--,de.usedTimes===0&&$(b),Object.keys(pe).length===0&&p.delete(ee)}n.remove(b)}function $(b){let y=n.get(b);i.deleteTexture(y.__webglTexture);let ee=b.source,pe=p.get(ee);delete pe[y.__cacheKey],o.memory.textures--}function B(b){let y=n.get(b);y.__depthDisposeCallback&&y.__depthDisposeCallback();let ee=b.depthTexture;if(ee&&ee.renderTarget===b&&te(ee),b.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(y.__webglFramebuffer[de]))for(let Me=0;Me<y.__webglFramebuffer[de].length;Me++)i.deleteFramebuffer(y.__webglFramebuffer[de][Me]);else i.deleteFramebuffer(y.__webglFramebuffer[de]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[de])}else{if(Array.isArray(y.__webglFramebuffer))for(let de=0;de<y.__webglFramebuffer.length;de++)i.deleteFramebuffer(y.__webglFramebuffer[de]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let de=0;de<y.__webglColorRenderbuffer.length;de++)y.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[de]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let pe=b.textures;for(let de=0,Me=pe.length;de<Me;de++){let be=n.get(pe[de]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove(pe[de])}n.remove(b)}let Z=0;function X(){Z=0}function oe(){return Z}function Q(b){Z=b}function ce(){let b=Z;return b>=r.maxTextures&&it("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),Z+=1,b}function q(b){let y=[];return y.push(b.wrapS),y.push(b.wrapT),y.push(b.wrapR||0),y.push(b.magFilter),y.push(b.minFilter),y.push(b.anisotropy),y.push(b.internalFormat),y.push(b.format),y.push(b.type),y.push(b.generateMipmaps),y.push(b.mipmapsAutoUpdate),y.push(b.premultiplyAlpha),y.push(b.flipY),y.push(b.unpackAlignment),y.push(b.colorSpace),y.join()}function k(b,y){let ee=n.get(b);if(b.isVideoTexture&&Ae(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&ee.__version!==b.version){let pe=b.image;if(pe===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{z(ee,b,y);return}}else b.isExternalTexture&&(ee.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+y)}function ue(b,y){let ee=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&ee.__version!==b.version){z(ee,b,y);return}else b.isExternalTexture&&(ee.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+y)}function ve(b,y){let ee=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&ee.__version!==b.version){z(ee,b,y);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+y)}function G(b,y){let ee=n.get(b);if(b.version>0&&ee.__version!==b.version){j(ee,b,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+y)}let ne={[en]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[qt]:i.MIRRORED_REPEAT},le={[zt]:i.NEAREST,[Ma]:i.NEAREST_MIPMAP_NEAREST,[_l]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[bh]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},T={[Eh]:i.NEVER,[Rl]:i.ALWAYS,[Rh]:i.LESS,[Tl]:i.LEQUAL,[Ch]:i.EQUAL,[El]:i.GEQUAL,[Ph]:i.GREATER,[Ih]:i.NOTEQUAL};function V(b,y){let ee=y.magFilter,pe=y.minFilter;if(y.type===gn&&y.format!==Kn&&y.format!==ei&&e.has("OES_texture_float_linear")===!1&&((ee!==zt||pe!==zt&&pe!==Ma)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=zt,pe=pe!==zt&&pe!==kt&&y.mipmaps.length>0?Ma:zt),i.texParameteri(b,i.TEXTURE_WRAP_S,ne[y.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,ne[y.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,ne[y.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,le[ee]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,le[pe]),y.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,T[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===zt||y.minFilter!==_l&&y.minFilter!==_i||y.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function J(b,y){let ee=!1;b.__webglInit===void 0&&(b.__webglInit=!0,y.addEventListener("dispose",O),C(y));let pe=y.source,de=p.get(pe);de===void 0&&(de={},p.set(pe,de));let Me=q(y);if(Me!==b.__cacheKey){de[Me]===void 0&&(de[Me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),de[Me].usedTimes++;let be=de[b.__cacheKey];be!==void 0&&(de[b.__cacheKey].usedTimes--,be.usedTimes===0&&$(y)),b.__cacheKey=Me,b.__webglTexture=de[Me].texture}return ee}function D(b,y,ee){return Math.floor(Math.floor(b/ee)/y)}function Y(b,y,ee,pe){let Me=b.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,ee,pe,y.data);else{Me.sort((ze,se)=>ze.start-se.start);let be=0;for(let ze=1;ze<Me.length;ze++){let se=Me[be],Te=Me[ze],Ie=se.start+se.count,Fe=D(Te.start,y.width,4),Oe=D(se.start,y.width,4);Te.start<=Ie+1&&Fe===Oe&&D(Te.start+Te.count-1,y.width,4)===Fe?se.count=Math.max(se.count,Te.start+Te.count-se.start):(++be,Me[be]=Te)}Me.length=be+1;let me=t.getParameter(i.UNPACK_ROW_LENGTH),Se=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ze=0,se=Me.length;ze<se;ze++){let Te=Me[ze],Ie=Math.floor(Te.start/4),Fe=Math.ceil(Te.count/4),Oe=Ie%y.width,He=Math.floor(Ie/y.width),je=Fe,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,Oe,He,je,Le,ee,pe,y.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,me),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function z(b,y,ee){let pe=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(pe=i.TEXTURE_3D);let de=J(b,y),Me=y.source;t.bindTexture(pe,b.__webglTexture,i.TEXTURE0+ee);let be=n.get(Me);if(Me.version!==be.__version||de===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let Le=pt.getPrimaries(pt.workingColorSpace),ct=y.colorSpace===Ut?null:pt.getPrimaries(y.colorSpace),Ve=y.colorSpace===Ut||Le===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let Se=S(y.image,!1,r.maxTextureSize);Se=Ee(y,Se);let Ne=s.convert(y.format,y.colorSpace),ze=s.convert(y.type),se=R(y.internalFormat,Ne,ze,y.normalized,y.colorSpace,y.isVideoTexture);V(pe,y);let Te,Ie=y.mipmaps,Fe=y.isVideoTexture!==!0,Oe=be.__version===void 0||de===!0,He=Me.dataReady,je=M(y,Se);if(y.isDepthTexture)se=d(y.format===ei,y.type),Oe&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,se,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,se,Se.width,Se.height,0,Ne,ze,null));else if(y.isDataTexture)if(Ie.length>0){Fe&&Oe&&t.texStorage2D(i.TEXTURE_2D,je,se,Ie[0].width,Ie[0].height);for(let Le=0,ct=Ie.length;Le<ct;Le++)Te=Ie[Le],Fe?He&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,ze,Te.data):t.texImage2D(i.TEXTURE_2D,Le,se,Te.width,Te.height,0,Ne,ze,Te.data);y.generateMipmaps=!1}else Fe?(Oe&&t.texStorage2D(i.TEXTURE_2D,je,se,Se.width,Se.height),He&&Y(y,Se,Ne,ze)):t.texImage2D(i.TEXTURE_2D,0,se,Se.width,Se.height,0,Ne,ze,Se.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Fe&&Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,se,Ie[0].width,Ie[0].height,Se.depth);for(let Le=0,ct=Ie.length;Le<ct;Le++)if(Te=Ie[Le],y.format!==An)if(Ne!==null)if(Fe){if(He)if(y.layerUpdates.size>0){let Ve=Fl(Te.width,Te.height,y.format,y.type);for(let Be of y.layerUpdates){let tt=Te.data.subarray(Be*Ve/Te.data.BYTES_PER_ELEMENT,(Be+1)*Ve/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,Be,Te.width,Te.height,1,Ne,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Te.width,Te.height,Se.depth,Ne,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,se,Te.width,Te.height,Se.depth,0,Te.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Te.width,Te.height,Se.depth,Ne,ze,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,se,Te.width,Te.height,Se.depth,0,Ne,ze,Te.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Fe&&Oe&&t.texStorage2D(i.TEXTURE_2D,je,se,Ie[0].width,Ie[0].height);for(let Le=0,ct=Ie.length;Le<ct;Le++)Te=Ie[Le],y.format!==An?Ne!==null?Fe?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,se,Te.width,Te.height,0,Te.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?He&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,ze,Te.data):t.texImage2D(i.TEXTURE_2D,Le,se,Te.width,Te.height,0,Ne,ze,Te.data)}else if(y.isDataArrayTexture)if(Fe){if(Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,se,Se.width,Se.height,Se.depth),He)if(y.layerUpdates.size>0){let Le=Fl(Se.width,Se.height,y.format,y.type);for(let ct of y.layerUpdates){let Ve=Se.data.subarray(ct*Le/Se.data.BYTES_PER_ELEMENT,(ct+1)*Le/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,Se.width,Se.height,1,Ne,ze,Ve)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ne,ze,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,Se.width,Se.height,Se.depth,0,Ne,ze,Se.data);else if(y.isData3DTexture)Fe?(Oe&&t.texStorage3D(i.TEXTURE_3D,je,se,Se.width,Se.height,Se.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ne,ze,Se.data)):t.texImage3D(i.TEXTURE_3D,0,se,Se.width,Se.height,Se.depth,0,Ne,ze,Se.data);else if(y.isFramebufferTexture){if(Oe)if(Fe)t.texStorage2D(i.TEXTURE_2D,je,se,Se.width,Se.height);else{let Le=Se.width,ct=Se.height;for(let Ve=0;Ve<je;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,se,Le,ct,0,Ne,ze,null),Le>>=1,ct>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Le=i.canvas;if(Le.getAttribute("content")!=="drawable"&&Le.setAttribute("content","drawable"),Se.hasAttribute("drawable")||Se.setAttribute("drawable",""),Se.parentNode!==Le){Le.appendChild(Se),f.add(y),Le.onpaint=tt=>{let Lt=tt.changedElements;for(let Zt of f)Lt.includes(Zt.image)&&(Zt.needsUpdate=!0)},Le.requestPaint();return}let ct;try{ct=Le.getElementImageDefaultSize(Se)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;Le.requestPaint();return}let Ve=Math.ceil(ct.width),Be=Math.ceil(ct.height);if(Ve===0||Be===0)return;(Oe||b.__width!==Ve||b.__height!==Be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ve,Be,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=Ve,b.__height=Be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Se,{width:Ve,height:Be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(Fe&&Oe){let Le=De(Ie[0]);t.texStorage2D(i.TEXTURE_2D,je,se,Le.width,Le.height)}for(let Le=0,ct=Ie.length;Le<ct;Le++)Te=Ie[Le],Fe?He&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Ne,ze,Te):t.texImage2D(i.TEXTURE_2D,Le,se,Ne,ze,Te);y.generateMipmaps=!1}else if(Fe){if(Oe){let Le=De(Se);t.texStorage2D(i.TEXTURE_2D,je,se,Le.width,Le.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,ze,Se)}else t.texImage2D(i.TEXTURE_2D,0,se,Ne,ze,Se);E(y)&&y.mipmapsAutoUpdate===!0&&x(pe),be.__version=Me.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function j(b,y,ee){if(y.image.length!==6)return;let pe=J(b,y),de=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+ee);let Me=n.get(de);if(de.version!==Me.__version||pe===!0){t.activeTexture(i.TEXTURE0+ee);let be=pt.getPrimaries(pt.workingColorSpace),me=y.colorSpace===Ut?null:pt.getPrimaries(y.colorSpace),Se=y.colorSpace===Ut||be===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ne=y.isCompressedTexture||y.image[0].isCompressedTexture,ze=y.image[0]&&y.image[0].isDataTexture,se=[];for(let Be=0;Be<6;Be++)!Ne&&!ze?se[Be]=S(y.image[Be],!0,r.maxCubemapSize):se[Be]=ze?y.image[Be].image:y.image[Be],se[Be]=Ee(y,se[Be]);let Te=se[0],Ie=s.convert(y.format,y.colorSpace),Fe=s.convert(y.type),Oe=R(y.internalFormat,Ie,Fe,y.normalized,y.colorSpace),He=y.isVideoTexture!==!0,je=Me.__version===void 0||pe===!0,Le=de.dataReady,ct=M(y,Te);V(i.TEXTURE_CUBE_MAP,y);let Ve;if(y.isDepthTexture){if(Oe=d(y.format===ei,y.type),je)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Oe,Te.width,Te.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Oe,Te.width,Te.height,0,Ie,Fe,null)}else if(Ne){He&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Oe,Te.width,Te.height);for(let Be=0;Be<6;Be++){Ve=se[Be].mipmaps;for(let tt=0;tt<Ve.length;tt++){let Lt=Ve[tt];y.format!==An?Ie!==null?He?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt,0,0,Lt.width,Lt.height,Ie,Lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt,Oe,Lt.width,Lt.height,0,Lt.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt,0,0,Lt.width,Lt.height,Ie,Fe,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt,Oe,Lt.width,Lt.height,0,Ie,Fe,Lt.data)}}}else{if(Ve=y.mipmaps,He&&je){Ve.length>0&&ct++;let Be=De(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Oe,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(ze){He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,se[Be].width,se[Be].height,Ie,Fe,se[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Oe,se[Be].width,se[Be].height,0,Ie,Fe,se[Be].data);for(let tt=0;tt<Ve.length;tt++){let Zt=Ve[tt].image[Be].image;He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt+1,0,0,Zt.width,Zt.height,Ie,Fe,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt+1,Oe,Zt.width,Zt.height,0,Ie,Fe,Zt.data)}}else{He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ie,Fe,se[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Oe,Ie,Fe,se[Be]);for(let tt=0;tt<Ve.length;tt++){let Lt=Ve[tt];He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt+1,0,0,Ie,Fe,Lt.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt+1,Oe,Ie,Fe,Lt.image[Be])}}}E(y)&&y.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),Me.__version=de.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function he(b,y,ee,pe,de,Me){let be=s.convert(ee.format,ee.colorSpace),me=s.convert(ee.type),Se=R(ee.internalFormat,be,me,ee.normalized,ee.colorSpace),Ne=n.get(y),ze=n.get(ee);if(ze.__renderTarget=y,!Ne.__hasExternalTextures){let se=Math.max(1,y.width>>Me),Te=Math.max(1,y.height>>Me);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,Me,Se,se,Te,y.depth,0,be,me,null):t.texImage2D(de,Me,Se,se,Te,0,be,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),ge(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,de,ze.__webglTexture,0,_e(y)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,de,ze.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _(b,y,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,b),y.depthBuffer){let pe=y.depthTexture,de=pe&&pe.isDepthTexture?pe.type:null,Me=d(y.stencilBuffer,de),be=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(y),Me,y.width,y.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(y),Me,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Me,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,b)}else{let pe=y.textures;for(let de=0;de<pe.length;de++){let Me=pe[de],be=s.convert(Me.format,Me.colorSpace),me=s.convert(Me.type),Se=R(Me.internalFormat,be,me,Me.normalized,Me.colorSpace);ge(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(y),Se,y.width,y.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(y),Se,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Se,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function I(b,y,ee){let pe=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(y.depthTexture);de.__renderTarget=y;let Me=pe?y.depthTexture.image[0]:y.depthTexture.image;(!de.__webglTexture||Me.width!==y.width||Me.height!==y.height)&&(Me.width=y.width,Me.height=y.height,y.depthTexture.needsUpdate=!0),pe?G(y.depthTexture,0):k(y.depthTexture,0);let be=de.__webglTexture,me=_e(y),Se=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,Ne=y.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Kn)ge(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,Se,be,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,Se,be,0);else if(y.depthTexture.format===ei)ge(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,Se,be,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,Se,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function L(b){let y=n.get(b),ee=b.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==b.depthTexture){let pe=b.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),pe){let de=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,pe.removeEventListener("dispose",de)};pe.addEventListener("dispose",de),y.__depthDisposeCallback=de}y.__boundDepthTexture=pe}if(b.depthTexture&&!y.__autoAllocateDepthBuffer)if(ee)for(let pe=0;pe<6;pe++)I(y.__webglFramebuffer[pe],b,pe);else b.texture.mipmaps.length>0?I(y.__webglFramebuffer[0],b,0):I(y.__webglFramebuffer,b,0);else if(ee){y.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[pe]),y.__webglDepthbuffer[pe]===void 0)y.__webglDepthbuffer[pe]=i.createRenderbuffer(),_(y.__webglDepthbuffer[pe],b,!1);else{let de=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=y.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Me)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),_(y.__webglDepthbuffer,b,!1);else{let de=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function W(b,y,ee){let pe=n.get(b);y!==void 0&&he(pe.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&L(b)}function K(b){let y=b.texture,ee=n.get(b),pe=n.get(y);b.addEventListener("dispose",ie),C(b);let de=b.textures,Me=b.isWebGLCubeRenderTarget===!0,be=de.length>1;if(be||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=y.version,o.memory.textures++),Me){ee.__webglFramebuffer=[];for(let me=0;me<6;me++)if(y.mipmaps.length>0){ee.__webglFramebuffer[me]=[];for(let Se=0;Se<y.mipmaps.length;Se++)ee.__webglFramebuffer[me][Se]=i.createFramebuffer()}else ee.__webglFramebuffer[me]=i.createFramebuffer()}else{if(y.mipmaps.length>0){ee.__webglFramebuffer=[];for(let me=0;me<y.mipmaps.length;me++)ee.__webglFramebuffer[me]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(be)for(let me=0,Se=de.length;me<Se;me++){let Ne=n.get(de[me]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&ge(b)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let me=0;me<de.length;me++){let Se=de[me];ee.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[me]);let Ne=s.convert(Se.format,Se.colorSpace),ze=s.convert(Se.type),se=R(Se.internalFormat,Ne,ze,Se.normalized,Se.colorSpace,b.isXRRenderTarget===!0),Te=_e(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,se,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ee.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),_(ee.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),V(i.TEXTURE_CUBE_MAP,y);for(let me=0;me<6;me++)if(y.mipmaps.length>0)for(let Se=0;Se<y.mipmaps.length;Se++)he(ee.__webglFramebuffer[me][Se],b,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Se);else he(ee.__webglFramebuffer[me],b,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);E(y)?x(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(be){for(let me=0,Se=de.length;me<Se;me++){let Ne=de[me],ze=n.get(Ne),se=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(se=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,ze.__webglTexture),V(se,Ne),he(ee.__webglFramebuffer,b,Ne,i.COLOR_ATTACHMENT0+me,se,0),E(Ne)&&x(se)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(me=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,pe.__webglTexture),V(me,y),y.mipmaps.length>0)for(let Se=0;Se<y.mipmaps.length;Se++)he(ee.__webglFramebuffer[Se],b,y,i.COLOR_ATTACHMENT0,me,Se);else he(ee.__webglFramebuffer,b,y,i.COLOR_ATTACHMENT0,me,0);E(y)?x(me):y.mipmaps.length>0&&i.texParameteri(me,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&L(b)}function P(b){let y=b.textures;for(let ee=0,pe=y.length;ee<pe;ee++){let de=y[ee];if(E(de)&&de.mipmapsAutoUpdate===!0){let Me=N(b),be=n.get(de).__webglTexture;t.bindTexture(Me,be),x(Me),t.unbindTexture()}}}let xe=[];function Ce(b){if(b.samples>0){if(ge(b)===!1){let y=b.textures,ee=b.width,pe=b.height,de=i.COLOR_BUFFER_BIT,Me=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(b),me=y.length>1;if(me)for(let Ne=0;Ne<y.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ne=0;Ne<y.length;Ne++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Ne]);let ze=n.get(y[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,ee,pe,0,0,ee,pe,de,i.NEAREST),a===!0&&(xe.length=0,xe.push(i.COLOR_ATTACHMENT0+Ne),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&xe.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Ne=0;Ne<y.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,be.__webglColorRenderbuffer[Ne]);let ze=n.get(y[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&a){let y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function _e(b){return Math.min(r.maxSamples,b.samples)}function ge(b){let y=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ae(b){let y=o.render.frame;u.get(b)!==y&&(u.set(b,y),b.update())}function Ee(b,y){let ee=b.colorSpace,pe=b.format,de=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||ee!==ms&&ee!==Ut&&(pt.getTransfer(ee)===wt?(pe!==An||de!==rn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",ee)),y}function De(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=ce,this.resetTextureUnits=X,this.getTextureUnits=oe,this.setTextureUnits=Q,this.setTexture2D=k,this.setTexture2DArray=ue,this.setTexture3D=ve,this.setTextureCube=G,this.rebindTextures=W,this.setupRenderTarget=K,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=L,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ge,this.dispose=U}function lx(i,e){function t(n,r=Ut){let s,o=pt.getTransfer(r);if(n===rn)return i.UNSIGNED_BYTE;if(n===ba)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yl)return i.BYTE;if(n===Ml)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===Sa)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===wl)return i.ALPHA;if(n===Al)return i.RGB;if(n===An)return i.RGBA;if(n===Kn)return i.DEPTH_COMPONENT;if(n===ei)return i.DEPTH_STENCIL;if(n===Wr)return i.RED;if(n===Aa)return i.RED_INTEGER;if(n===Bi)return i.RG;if(n===Ta)return i.RG_INTEGER;if(n===Ea)return i.RGBA_INTEGER;if(n===Vs||n===Hs||n===Ws||n===qs)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Vs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Vs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ws)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ra||n===Ca||n===Pa||n===Ia)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ra)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ca)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ia)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===La||n===Da||n===Na||n===Ua||n===Fa||n===Xs||n===Ba)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===La||n===Da)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Na)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ua)return s.COMPRESSED_R11_EAC;if(n===Fa)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Xs)return s.COMPRESSED_RG11_EAC;if(n===Ba)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oa||n===za||n===Ga||n===ka||n===Va||n===Ha||n===Wa||n===qa||n===Xa||n===Ya||n===Za||n===Ka||n===Ja||n===$a)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Oa)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===za)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ha)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wa)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xa)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ya)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ka)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ja)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$a)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===ja||n===ec)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Qa)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ja)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tc||n===nc||n===Ys||n===ic)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===tc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ys)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hx=`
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

}`,Xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new As(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:ux,fragmentShader:hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yl=class extends Jn{constructor(e,t){super();let n=this,r=null,s=1,o=null,c="local-floor",a=1,l=null,u=null,f=null,h=null,p=null,g=null,A=typeof XRWebGLBinding<"u",v=new Xl,m={},S=t.getContextAttributes(),E=null,x=null,N=[],R=[],d=new Pe,M=null,C=null,w=new dn;w.viewport=new Tt;let O=new dn;O.viewport=new Tt;let ie=[w,O],te=new _a,ae=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let k=N[q];return k===void 0&&(k=new Ir,N[q]=k),k.getTargetRaySpace()},this.getControllerGrip=function(q){let k=N[q];return k===void 0&&(k=new Ir,N[q]=k),k.getGripSpace()},this.getHand=function(q){let k=N[q];return k===void 0&&(k=new Ir,N[q]=k),k.getHandSpace()};function H(q){let k=R.indexOf(q.inputSource);if(k===-1)return;let ue=N[k];ue!==void 0&&(ue.update(q.inputSource,q.frame,l||o),ue.dispatchEvent({type:q.type,data:q.inputSource}))}function $(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",B);for(let q=0;q<N.length;q++){let k=R[q];k!==null&&(R[q]=null,N[q].disconnect(k))}ae=null,U=null,v.reset();for(let q in m)delete m[q];if(e.setRenderTarget(E),p=null,h=null,f=null,r=null,x=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(d.width,d.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){c=q,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&A&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",$),r.addEventListener("inputsourceschange",B),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(d),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,ve=null,G=null;S.depth&&(G=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=S.stencil?ei:Kn,ve=S.stencil?tr:Wn);let ne={colorFormat:t.RGBA8,depthFormat:G,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(ne),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new pn(h.textureWidth,h.textureHeight,{format:An,type:rn,depthTexture:new pi(h.textureWidth,h.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ue={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new pn(p.framebufferWidth,p.framebufferHeight,{format:An,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await r.requestReferenceSpace(c),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(q){for(let k=0;k<q.removed.length;k++){let ue=q.removed[k],ve=R.indexOf(ue);ve>=0&&(R[ve]=null,N[ve].disconnect(ue))}for(let k=0;k<q.added.length;k++){let ue=q.added[k],ve=R.indexOf(ue);if(ve===-1){for(let ne=0;ne<N.length;ne++)if(ne>=R.length){R.push(ue),ve=ne;break}else if(R[ne]===null){R[ne]=ue,ve=ne;break}if(ve===-1)break}let G=N[ve];G&&G.connect(ue)}}function Z(q,k){k===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(k.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let k=q.near,ue=q.far;v.texture!==null&&(v.depthNear>0&&(k=v.depthNear),v.depthFar>0&&(ue=v.depthFar)),te.near=O.near=w.near=k,te.far=O.far=w.far=ue,(ae!==te.near||U!==te.far)&&(r.updateRenderState({depthNear:te.near,depthFar:te.far}),ae=te.near,U=te.far),te.layers.mask=q.layers.mask|6,w.layers.mask=te.layers.mask&-5,O.layers.mask=te.layers.mask&-3;let ve=q.parent,G=te.cameras;Z(te,ve);for(let ne=0;ne<G.length;ne++)Z(G[ne],ve);te.projectionMatrix.copy(w.projectionMatrix),te.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),X(q,te,ve)};function X(q,k,ue){ue===null?q.matrix.copy(k.matrixWorld):(q.matrix.copy(ue.matrixWorld),q.matrix.invert(),q.matrix.multiply(k.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(k.projectionMatrix),q.projectionMatrixInverse.copy(k.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Zo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return te},this.getFoveation=function(){if(!(h===null&&p===null))return a},this.setFoveation=function(q){a=q,h!==null&&(h.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(te)},this.getCameraTexture=function(q){return m[q]};let oe=null;function Q(q,k){if(u=k.getViewerPose(l||o),g=k,u!==null){let ue=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ve=!1;ue.length!==te.cameras.length&&(te.cameras.length=0,ve=!0);for(let T=0;T<ue.length;T++){let V=ue[T],J=null;if(p!==null)J=p.getViewport(V);else{let Y=f.getViewSubImage(h,V);J=Y.viewport,T===0&&(e.setRenderTargetTextures(x,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(x))}let D=ie[T];D===void 0&&(D=new dn,D.layers.enable(T),D.viewport=new Tt,ie[T]=D),D.matrix.fromArray(V.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(V.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(J.x,J.y,J.width,J.height),T===0&&(te.matrix.copy(D.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale)),ve===!0&&te.cameras.push(D)}let G=r.enabledFeatures;if(G&&G.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&A){f=n.getBinding();let T=f.getDepthInformation(ue[0]);T&&T.isValid&&T.texture&&v.init(T,r.renderState)}if(G&&G.includes("camera-access")&&A){e.state.unbindTexture(),f=n.getBinding();for(let T=0;T<ue.length;T++){let V=ue[T].camera;if(V){let J=m[V];J||(J=new As,m[V]=J);let D=f.getCameraImage(V);J.sourceTexture=D}}}}for(let ue=0;ue<N.length;ue++){let ve=R[ue],G=N[ue];ve!==null&&G!==void 0&&G.update(ve,k,l||o)}oe&&oe(q,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),g=null}let ce=new df;ce.setAnimationLoop(Q),this.setAnimationLoop=function(q){oe=q},this.dispose=function(){}}},fx=new ot,bf=new at;bf.set(-1,0,0,0,1,0,0,0,1);function dx(i,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,Dl(i)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function r(v,m,S,E,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(v,m):m.isMeshLambertMaterial?(s(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(v,m),f(v,m)):m.isMeshPhongMaterial?(s(v,m),u(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(v,m),h(v,m),m.isMeshPhysicalMaterial&&p(v,m,x)):m.isMeshMatcapMaterial?(s(v,m),g(v,m)):m.isMeshDepthMaterial?s(v,m):m.isMeshDistanceMaterial?(s(v,m),A(v,m)):m.isMeshNormalMaterial?s(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&c(v,m)):m.isPointsMaterial?a(v,m,S,E):m.isSpriteMaterial?l(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===Yt&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===Yt&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let S=e.get(m),E=S.envMap,x=S.envMapRotation;E&&(v.envMap.value=E,v.envMapRotation.value.setFromMatrix4(fx.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(bf),v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function c(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function a(v,m,S,E){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*S,v.scale.value=E*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function l(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function f(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function h(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function p(v,m,S){v.ior.value=m.ior,m.diffuseRoughness>0&&(v.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yt&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.retroreflectivity>0&&(v.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,m){m.matcap&&(v.matcap.value=m.matcap)}function A(v,m){let S=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function px(i,e,t,n){let r={},s={};function o(S,E){let x=E.program;n.uniformBlockBinding(S,x,r[S.id])}function c(S,E){let x=r[S.id];x===void 0&&(g(S),x=a(S),r[S.id]=x,S.addEventListener("dispose",v));let N=E.program;n.updateUBOMapping(S,N);let R=e.render.frame;s[S.id]!==R&&(l(S),s[S.id]=R)}function a(S){let E=i.createBuffer(),x=S.__size,N=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,x,N),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(S){let E=r[S.id],x=S.uniforms,N=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,d=x.length;R<d;R++){let M=x[R];if(Array.isArray(M))for(let C=0,w=M.length;C<w;C++)u(M[C],R,C,N);else u(M,R,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,E,x,N){if(h(S,E,x,N)===!0){let R=S.__offset,d=S.value;if(Array.isArray(d)){let M=0;for(let C=0;C<d.length;C++){let w=d[C],O=A(w,!0);f(w,S.__data,M),M+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,S.__data)}}function f(S,E,x){typeof S=="number"||typeof S=="boolean"?E[x]=S:S.isMatrix3?(E[x]=S.elements[0],E[x+1]=S.elements[1],E[x+2]=S.elements[2],E[x+3]=0,E[x+4]=S.elements[3],E[x+5]=S.elements[4],E[x+6]=S.elements[5],E[x+7]=0,E[x+8]=S.elements[6],E[x+9]=S.elements[7],E[x+10]=S.elements[8],E[x+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-x),x):S.toArray(E,x)}function h(S,E,x,N){let R=S.value,d=E+"_"+x;if(Array.isArray(R)){N[d]===void 0&&(N[d]=[]);let M=N[d],C=!1;for(let w=0;w<R.length;w++)p(R[w],M,w)===!0&&(C=!0);return C}return p(R,N,d)}function p(S,E,x){if(E[x]===void 0)return typeof S=="number"||typeof S=="boolean"?E[x]=S:ArrayBuffer.isView(S)?E[x]=S.slice():E[x]=S.clone(),!0;{let N=E[x];if(typeof S=="number"||typeof S=="boolean"){if(N!==S)return E[x]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(N.equals(S)===!1)return N.copy(S),!0}}return!1}function g(S){let E=S.uniforms,x=0,N=16;for(let d=0,M=E.length;d<M;d++){let C=Array.isArray(E[d])?E[d]:[E[d]];for(let w=0,O=C.length;w<O;w++){let ie=C[w],te=Array.isArray(ie.value)?ie.value:[ie.value],ae=Array.isArray(E[d])||Array.isArray(ie.value),U=x;for(let $=0,B=te.length;$<B;$++){let Z=te[$],X=A(Z,ae),oe=x%N,Q=oe%X.boundary,ce=oe+Q;x+=Q,ce!==0&&N-ce<X.storage&&(x+=N-ce),$===0&&(U=x),x+=X.storage}let H=ie.type==="int"?Int32Array:ie.type==="uint"?Uint32Array:Float32Array;ie.__data=new H((x-U)/Float32Array.BYTES_PER_ELEMENT),ie.__offset=U}}let R=x%N;return R>0&&(x+=N-R),S.__size=x,S.__cache={},this}function A(S,E){let x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=16,x.storage=48):S.isMatrix4?(x.boundary=16,x.storage=64):S.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(x.boundary=16,x.storage=S.byteLength):it("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function v(S){let E=S.target;E.removeEventListener("dispose",v),i.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function m(){for(let S in r)i.deleteBuffer(r[S]);r={},s={}}return{bind:o,update:c,dispose:m}}var mx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function gx(){return ti===null&&(ti=new Ms(mx,16,16,Bi,wn),ti.name="DFG_LUT",ti.minFilter=kt,ti.magFilter=kt,ti.wrapS=Cn,ti.wrapT=Cn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var lc=class{constructor(e={}){let{canvas:t=Dh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=rn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let A=p,v=new Set([Ea,Ta,Aa]),m=new Set([rn,Wn,Hr,tr,ba,wa]),S=new Uint32Array(4),E=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,R=null,d=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,O=!1,ie=null,te=null,ae=null,U=null;this._outputColorSpace=At;let H=0,$=0,B=null,Z=-1,X=null,oe=new Tt,Q=new Tt,ce=null,q=new qe(0),k=0,ue=t.width,ve=t.height,G=1,ne=null,le=null,T=new Tt(0,0,ue,ve),V=new Tt(0,0,ue,ve),J=!1,D=new Pi,Y=new $o,z=!1,j=!1,he=new ot,_=new re,I=new Tt,L={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function K(){return B===null?G:1}let P=n;function xe(F,fe){return t.getContext(F,fe)}let Ce,_e,ge,Ae,Ee,De,b,y,ee,pe,de,Me,be,me,Se,Ne,ze,se,Te,Ie,Fe,Oe,He;try{let F={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Be,!1),P===null){let fe="webgl2";if(P=xe(fe,F),P===null)throw xe(fe)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(F){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),nt("WebGLRenderer: "+F.message),F}function je(){Ce=new Eg(P),Ce.init(),Fe=new lx(P,Ce),_e=new gg(P,Ce,e,Fe),ge=new ax(P,Ce),_e.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),te=P.createFramebuffer(),ae=P.createFramebuffer(),U=P.createFramebuffer(),Ae=new Pg(P),Ee=new Y1,De=new cx(P,Ce,ge,Ee,_e,Fe,Ae),b=new Tg(w),y=new Cp(P),Oe=new pg(P,y),ee=new Rg(P,y,Ae,Oe),pe=new Lg(P,ee,y,Oe,Ae),se=new Ig(P,_e,De),Se=new xg(Ee),de=new X1(w,b,Ce,_e,Oe,Se),Me=new dx(w,Ee),be=new K1,me=new tx(Ce),ze=new dg(w,b,ge,pe,g,a),Ne=new ox(w,pe,_e),He=new px(P,Ae,_e,ge),Te=new mg(P,Ce,Ae),Ie=new Cg(P,Ce,Ae),Ae.programs=de.programs,w.capabilities=_e,w.extensions=Ce,w.properties=Ee,w.renderLists=be,w.shadowMap=Ne,w.state=ge,w.info=Ae}A!==rn&&(C=new Ng(A,t.width,t.height,c,r,s));let Le=new Yl(w,P);this.xr=Le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let F=Ce.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Ce.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(F){F===void 0||F===G||(G=F,this.setSize(ue,ve,!1))},this.getSize=function(F){return F.set(ue,ve)},this.setSize=function(F,fe,Re=!0){if(Le.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=F,ve=fe,t.width=Math.floor(F*G),t.height=Math.floor(fe*G),Re===!0&&(t.style.width=F+"px",t.style.height=fe+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,F,fe)},this.getDrawingBufferSize=function(F){return F.set(ue*G,ve*G).floor()},this.setDrawingBufferSize=function(F,fe,Re){ue=F,ve=fe,G=Re,t.width=Math.floor(F*Re),t.height=Math.floor(fe*Re),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,F,fe)},this.setEffects=function(F){if(A===rn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let fe=0;fe<F.length;fe++)if(F[fe].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(oe)},this.getViewport=function(F){return F.copy(T)},this.setViewport=function(F,fe,Re,ye){F.isVector4?T.set(F.x,F.y,F.z,F.w):T.set(F,fe,Re,ye),ge.viewport(oe.copy(T).multiplyScalar(K()).round())},this.getScissor=function(F){return F.copy(V)},this.setScissor=function(F,fe,Re,ye){F.isVector4?V.set(F.x,F.y,F.z,F.w):V.set(F,fe,Re,ye),ge.scissor(Q.copy(V).multiplyScalar(K()).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(F){ge.setScissorTest(J=F)},this.setOpaqueSort=function(F){ne=F},this.setTransparentSort=function(F){le=F},this.getClearColor=function(F){return F.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(F=!0,fe=!0,Re=!0){let ye=0;if(F){let we=!1;if(B!==null){let Ge=B.texture.format;we=v.has(Ge)}if(we){let Ge=B.texture.type,Ze=m.has(Ge),ke=ze.getClearColor(),Xe=ze.getClearAlpha(),et=ke.r,rt=ke.g,dt=ke.b;Ze?(S[0]=et,S[1]=rt,S[2]=dt,S[3]=Xe,P.clearBufferuiv(P.COLOR,0,S)):(E[0]=et,E[1]=rt,E[2]=dt,E[3]=Xe,P.clearBufferiv(P.COLOR,0,E))}else ye|=P.COLOR_BUFFER_BIT}fe&&(ye|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Re&&(ye|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ye!==0&&P.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),ie=F},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),C!==null&&C.dispose(),ze.dispose(),be.dispose(),me.dispose(),De.dispose(),Ee.dispose(),b.dispose(),pe.dispose(),ee.dispose(),Oe.dispose(),He.dispose(),de.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",au),Le.removeEventListener("sessionend",cu),ki.stop()};function ct(F){F.preventDefault(),Pl("WebGLRenderer: Context Lost."),O=!0}function Ve(){Pl("WebGLRenderer: Context Restored."),O=!1;let F=Ae.autoReset,fe=Ne.enabled,Re=Ne.autoUpdate,ye=Ne.needsUpdate,we=Ne.type;je(),Ae.autoReset=F,Ne.enabled=fe,Ne.autoUpdate=Re,Ne.needsUpdate=ye,Ne.type=we}function Be(F){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function tt(F){let fe=F.target;fe.removeEventListener("dispose",tt),Lt(fe)}function Lt(F){Zt(F),Ee.remove(F)}function Zt(F){let fe=Ee.get(F).programs;fe!==void 0&&(fe.forEach(function(Re){de.releaseProgram(Re)}),(F.isShaderMaterial||F.isNodeMaterial)&&de.releaseShaderCache(F))}this.renderBufferDirect=function(F,fe,Re,ye,we,Ge){fe===null&&(fe=L);let Ze=we.isMesh&&we.matrixWorld.determinantAffine()<0,ke=rd(F,fe,Re,ye,we);ge.setMaterial(ye,Ze);let Xe=Re.index,et=1;if(ye.wireframe===!0){if(Xe=ee.getWireframeAttribute(Re),Xe===void 0)return;et=2}let rt=Re.drawRange,dt=Re.attributes.position,$e=rt.start*et,ft=(rt.start+rt.count)*et;Ge!==null&&($e=Math.max($e,Ge.start*et),ft=Math.min(ft,(Ge.start+Ge.count)*et)),Xe!==null?($e=Math.max($e,0),ft=Math.min(ft,Xe.count)):dt!=null&&($e=Math.max($e,0),ft=Math.min(ft,dt.count));let Gt=ft-$e;if(Gt<0||Gt===1/0)return;Oe.setup(we,ye,ke,Re,Xe);let Pt,Rt=Te;if(Xe!==null&&(Pt=y.get(Xe),Rt=Ie,Rt.setIndex(Pt)),we.isMesh)ye.wireframe===!0?(ge.setLineWidth(ye.wireframeLinewidth*K()),Rt.setMode(P.LINES)):Rt.setMode(P.TRIANGLES);else if(we.isLine){let sn=ye.linewidth;sn===void 0&&(sn=1),ge.setLineWidth(sn*K()),we.isLineSegments?Rt.setMode(P.LINES):we.isLineLoop?Rt.setMode(P.LINE_LOOP):Rt.setMode(P.LINE_STRIP)}else we.isPoints?Rt.setMode(P.POINTS):we.isSprite&&Rt.setMode(P.TRIANGLES);if(we.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))Rt.renderMultiDraw(we._multiDrawStarts,we._multiDrawCounts,we._multiDrawCount);else{let sn=we._multiDrawStarts,Ke=we._multiDrawCounts,fn=we._multiDrawCount,_t=Xe?y.get(Xe).bytesPerElement:1,Vi=Ee.get(ye).currentProgram.getUniforms();for(let on=0;on<fn;on++)Vi.setValue(P,"_gl_DrawID",on),Rt.render(sn[on]/_t,Ke[on])}else if(we.isInstancedMesh)Rt.renderInstances($e,Gt,we.count);else if(Re.isInstancedBufferGeometry){let sn=Re._maxInstanceCount!==void 0?Re._maxInstanceCount:1/0,Ke=Math.min(Re.instanceCount,sn);Rt.renderInstances($e,Gt,Ke)}else Rt.render($e,Gt)};function ou(F,fe,Re,ye){ie!==null&&F.isNodeMaterial&&ie.setObject(ye,F),z===!0&&Se.setState(F,Re,!1),F.transparent===!0&&F.side===Ht&&F.forceSinglePass===!1?(F.side=Yt,F.needsUpdate=!0,rs(F,fe,ye),F.side=Ui,F.needsUpdate=!0,rs(F,fe,ye),F.side=Ht):rs(F,fe,ye)}this.compile=function(F,fe,Re=null){Re===null&&(Re=F),ie!==null&&ie.renderStart(F,fe,Re),R=me.get(Re),R.init(fe),M.push(R),Re.traverseVisible(function(we){we.isLight&&we.layers.test(fe.layers)&&(R.pushLight(we),we.castShadow&&R.pushShadow(we))}),F!==Re&&F.traverseVisible(function(we){we.isLight&&we.layers.test(fe.layers)&&(R.pushLight(we),we.castShadow&&R.pushShadow(we))}),R.setupLights(),ie!==null&&ie.updateLights(R.state.lightsArray),j=this.localClippingEnabled,z=Se.init(this.clippingPlanes,j),z===!0&&Se.setGlobalState(this.clippingPlanes,fe),ie!==null&&Ne.render(R.state.shadowsArray,Re,fe);let ye=new Set;return F.traverse(function(we){if(!(we.isMesh||we.isPoints||we.isLine||we.isSprite))return;let Ge=we.material;if(Ge)if(Array.isArray(Ge))for(let Ze=0;Ze<Ge.length;Ze++){let ke=Ge[Ze];ou(ke,Re,fe,we),ye.add(ke)}else ou(Ge,Re,fe,we),ye.add(Ge)}),R=M.pop(),ie!==null&&ie.renderEnd(),ye},this.compileAsync=function(F,fe,Re=null){let ye=this.compile(F,fe,Re);return new Promise(we=>{function Ge(){if(ye.forEach(function(Ze){let Xe=Ee.get(Ze).currentProgram;(Xe===void 0||Xe.isReady())&&ye.delete(Ze)}),ye.size===0){we(F);return}setTimeout(Ge,10)}Ce.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let Mc=null;function nd(F){Mc&&Mc(F)}function au(){ki.stop()}function cu(){ki.start()}let ki=new df;ki.setAnimationLoop(nd),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(F){Mc=F,Le.setAnimationLoop(F),F===null?ki.stop():ki.start()},Le.addEventListener("sessionstart",au),Le.addEventListener("sessionend",cu),this.render=function(F,fe){if(fe!==void 0&&fe.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;ie!==null&&ie.renderStart(F,fe);let Re=Le.enabled===!0&&Le.isPresenting===!0,ye=C!==null&&(B===null||Re)&&C.begin(w,B);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),fe.parent===null&&fe.matrixWorldAutoUpdate===!0&&fe.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(fe),fe=Le.getCamera()),F.isScene===!0&&F.onBeforeRender(w,F,fe,B),R=me.get(F,M.length),R.init(fe),R.state.textureUnits=De.getTextureUnits(),M.push(R),he.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),fe.isArrayCamera?Y.setFromArrayCamera(fe):D.setFromProjectionMatrix(he,Pn,fe.reversedDepth),j=this.localClippingEnabled,z=Se.init(this.clippingPlanes,j),N=be.get(F,d.length),N.init(),d.push(N),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Ze=w.xr.getDepthSensingMesh();Ze!==null&&Sc(Ze,fe,-1/0,w.sortObjects)}Sc(F,fe,0,w.sortObjects),N.finish(),ie!==null&&ie.updateLights(R.state.lightsArray),w.sortObjects===!0&&N.sort(ne,le),W=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,W&&ze.addToRenderList(N,F),this.info.autoReset===!0&&this.info.reset(),z===!0&&Se.beginShadows();let we=R.state.shadowsArray;if(Ne.render(we,F,fe),z===!0&&Se.endShadows(),(ye&&C.hasRenderPass())===!1){let Ze=N.opaque,ke=N.transmissive;if(R.setupLights(),fe.isArrayCamera){let Xe=fe.cameras;if(ke.length>0)for(let et=0,rt=Xe.length;et<rt;et++){let dt=Xe[et];uu(Ze,ke,F,dt)}W&&ze.render(F);for(let et=0,rt=Xe.length;et<rt;et++){let dt=Xe[et];lu(N,F,dt,dt.viewport)}}else ke.length>0&&uu(Ze,ke,F,fe),W&&ze.render(F),lu(N,F,fe)}B!==null&&$===0&&(De.updateMultisampleRenderTarget(B),De.updateRenderTargetMipmap(B)),ye&&C.end(w),F.isScene===!0&&F.onAfterRender(w,F,fe),Oe.resetDefaultState(),Z=-1,X=null,M.pop(),M.length>0?(R=M[M.length-1],De.setTextureUnits(R.state.textureUnits),z===!0&&Se.setGlobalState(w.clippingPlanes,R.state.camera)):R=null,d.pop(),d.length>0?N=d[d.length-1]:N=null,ie!==null&&ie.renderEnd()};function Sc(F,fe,Re,ye){if(F.visible===!1)return;if(F.layers.test(fe.layers)){if(F.isGroup)Re=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(fe);else if(F.isLight)R.pushLight(F),F.castShadow&&R.pushShadow(F);else if(F.isSprite){let Ze=fe.isArrayCamera?Y:D;if(!F.frustumCulled||F.intersectsFrustum(Ze)){ye&&I.setFromMatrixPosition(F.matrixWorld).applyMatrix4(he);let ke=pe.update(F),Xe=F.material;Xe.visible&&N.push(F,ke,Xe,Re,I.z,null,fe)}}else if(F.isMesh||F.isLine||F.isPoints){let Ze=fe.isArrayCamera?Y:D;if(!F.frustumCulled||F.intersectsFrustum(Ze)){let ke=pe.update(F),Xe=F.material;if(ye&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),I.copy(F.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),I.copy(ke.boundingSphere.center)),I.applyMatrix4(F.matrixWorld).applyMatrix4(he)),Array.isArray(Xe)){let et=ke.groups;for(let rt=0,dt=et.length;rt<dt;rt++){let $e=et[rt],ft=Xe[$e.materialIndex];ft&&ft.visible&&N.push(F,ke,ft,Re,I.z,$e,fe)}}else Xe.visible&&N.push(F,ke,Xe,Re,I.z,null,fe)}}}let Ge=F.children;for(let Ze=0,ke=Ge.length;Ze<ke;Ze++)Sc(Ge[Ze],fe,Re,ye)}function lu(F,fe,Re,ye){let{opaque:we,transmissive:Ge,transparent:Ze}=F;R.setupLightsView(Re),z===!0&&Se.setGlobalState(w.clippingPlanes,Re),ye&&ge.viewport(oe.copy(ye)),we.length>0&&ro(we,fe,Re),Ge.length>0&&ro(Ge,fe,Re),Ze.length>0&&ro(Ze,fe,Re),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function uu(F,fe,Re,ye){if((Re.isScene===!0?Re.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[ye.id]===void 0){let $e=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[ye.id]=new pn(1,1,{generateMipmaps:!0,type:$e?wn:rn,minFilter:_i,samples:Math.max(4,_e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Ge=R.state.transmissionRenderTarget[ye.id],Ze=ye.viewport||oe;Ge.setSize(Ze.z*w.transmissionResolutionScale,Ze.w*w.transmissionResolutionScale);let ke=w.getRenderTarget(),Xe=w.getActiveCubeFace(),et=w.getActiveMipmapLevel();w.setRenderTarget(Ge),w.getClearColor(q),k=w.getClearAlpha(),k<1&&w.setClearColor(16777215,.5),w.clear(),W&&ze.render(Re);let rt=w.toneMapping;w.toneMapping=jn;let dt=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),R.setupLightsView(ye),z===!0&&Se.setGlobalState(w.clippingPlanes,ye),ro(F,Re,ye),De.updateMultisampleRenderTarget(Ge),De.updateRenderTargetMipmap(Ge),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ft=0,Gt=fe.length;ft<Gt;ft++){let Pt=fe[ft],{object:Rt,geometry:sn,material:Ke,group:fn}=Pt;if(Ke.side===Ht&&Rt.layers.test(ye.layers)){let _t=Ke.side;Ke.side=Yt,Ke.needsUpdate=!0,hu(Rt,Re,ye,sn,Ke,fn),Ke.side=_t,Ke.needsUpdate=!0,$e=!0}}$e===!0&&(De.updateMultisampleRenderTarget(Ge),De.updateRenderTargetMipmap(Ge))}w.setRenderTarget(ke,Xe,et),w.setClearColor(q,k),dt!==void 0&&(ye.viewport=dt),w.toneMapping=rt}function ro(F,fe,Re){let ye=fe.isScene===!0?fe.overrideMaterial:null;for(let we=0,Ge=F.length;we<Ge;we++){let Ze=F[we],{object:ke,geometry:Xe,group:et}=Ze,rt=Ze.material;rt.allowOverride===!0&&ye!==null&&(rt=ye),ke.layers.test(Re.layers)&&hu(ke,fe,Re,Xe,rt,et)}}function hu(F,fe,Re,ye,we,Ge){ie!==null&&we.isNodeMaterial&&ie.setObject(F,we),F.onBeforeRender(w,fe,Re,ye,we,Ge),F.modelViewMatrix.multiplyMatrices(Re.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),we.onBeforeRender(w,fe,Re,ye,F,Ge),we.transparent===!0&&we.side===Ht&&we.forceSinglePass===!1?(we.side=Yt,we.needsUpdate=!0,w.renderBufferDirect(Re,fe,ye,we,F,Ge),we.side=Ui,we.needsUpdate=!0,w.renderBufferDirect(Re,fe,ye,we,F,Ge),we.side=Ht):w.renderBufferDirect(Re,fe,ye,we,F,Ge),F.onAfterRender(w,fe,Re,ye,we,Ge)}function fu(F){let fe=0;for(let Re of F)Re.texture!==null&&fe++;return fe}function rs(F,fe,Re){fe.isScene!==!0&&(fe=L);let ye=Ee.get(F),we=R.state.lights,Ge=R.state.shadowsArray,Ze=we.state.version,ke=de.getParameters(F,we.state,Ge,fe,Re,R.state.lightProbeGridArray),Xe=de.getProgramCacheKey(ke),et=ye.programs;ye.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?fe.environment:null,ye.fog=fe.fog;let rt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;ye.envMap=b.get(F.envMap||ye.environment,rt),ye.envMapRotation=ye.environment!==null&&F.envMap===null?fe.environmentRotation:F.envMapRotation,et===void 0&&(F.addEventListener("dispose",tt),et=new Map,ye.programs=et,ye.programVariants=new Map);let dt=et.get(Xe);if(dt!==void 0){if(ye.currentProgram===dt&&ye.lightsStateVersion===Ze)return pu(F,ke),dt}else ke.uniforms=de.getUniforms(F),ie!==null&&F.isNodeMaterial&&ie.build(F,Re,ke),F.onBeforeCompile(ke,w),dt=de.acquireProgram(ke,Xe),et.set(Xe,dt),ye.uniforms=ke.uniforms;let $e=ye.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&($e.clippingPlanes=Se.uniform),pu(F,ke),ye.needsLights=od(F),ye.lightsStateVersion=Ze,ye.needsLights&&($e.ambientLightColor.value=we.state.ambient,$e.sunLights.value=we.state.sun,$e.sunLightShadows.value=we.state.sunShadow,$e.directionalLights.value=we.state.directional,$e.directionalLightShadows.value=we.state.directionalShadow,$e.spotLights.value=we.state.spot,$e.spotLightShadows.value=we.state.spotShadow,$e.rectAreaLights.value=we.state.rectArea,$e.ltc_1.value=we.state.rectAreaLTC1,$e.ltc_2.value=we.state.rectAreaLTC2,$e.pointLights.value=we.state.point,$e.pointLightShadows.value=we.state.pointShadow,$e.hemisphereLights.value=we.state.hemi,$e.sunShadowMatrix.value=we.state.sunShadowMatrix,$e.sunShadowCascade.value=we.state.sunShadowCascade,$e.directionalShadowMatrix.value=we.state.directionalShadowMatrix,$e.spotLightMatrix.value=we.state.spotLightMatrix,$e.spotLightMap.value=we.state.spotLightMap,$e.pointShadowMatrix.value=we.state.pointShadowMatrix),ye.numLightProbeGrids=fu(R.state.lightProbeGridArray),ye.currentProgram=dt,ye.uniformsList=null,dt}function id(F,fe,Re,ye,we){let Ge=Ee.get(F),Ze=Ge.currentProgram.id+","+ye+","+we,ke=Ge.programVariants.get(Ze);return ke===void 0?(ke=rs(F,fe,Re),Ge.programVariants.set(Ze,ke)):(Ge.currentProgram=ke,Ge.uniformsList=null,Ge.outputColorSpace=ye,Ge.toneMapping=we),ke}function du(F){if(F.uniformsList===null){let fe=F.currentProgram.getUniforms();F.uniformsList=Xr.seqWithValue(fe.seq,F.uniforms)}return F.uniformsList}function pu(F,fe){let Re=Ee.get(F);Re.outputColorSpace=fe.outputColorSpace,Re.batching=fe.batching,Re.batchingColor=fe.batchingColor,Re.instancing=fe.instancing,Re.instancingColor=fe.instancingColor,Re.instancingMorph=fe.instancingMorph,Re.skinning=fe.skinning,Re.morphTargets=fe.morphTargets,Re.morphNormals=fe.morphNormals,Re.morphColors=fe.morphColors,Re.morphTargetsCount=fe.morphTargetsCount,Re.numClippingPlanes=fe.numClippingPlanes,Re.numIntersection=fe.numClipIntersection,Re.vertexAlphas=fe.vertexAlphas,Re.vertexTangents=fe.vertexTangents,Re.toneMapping=fe.toneMapping}function rd(F,fe,Re,ye,we){fe.isScene!==!0&&(fe=L),De.resetTextureUnits();let Ge=fe.fog,Ze=ye.isMeshStandardMaterial||ye.isMeshLambertMaterial||ye.isMeshPhongMaterial?fe.environment:null,ke=B===null?w.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:pt.workingColorSpace,Xe=ye.isMeshStandardMaterial||ye.isMeshLambertMaterial&&!ye.envMap||ye.isMeshPhongMaterial&&!ye.envMap,et=b.get(ye.envMap||Ze,Xe),rt=ye.vertexColors===!0&&!!Re.attributes.color&&Re.attributes.color.itemSize===4,dt=!!Re.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),$e=!!Re.morphAttributes.position,ft=!!Re.morphAttributes.normal,Gt=!!Re.morphAttributes.color,Pt=jn;ye.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Pt=w.toneMapping);let Rt=Re.morphAttributes.position||Re.morphAttributes.normal||Re.morphAttributes.color,sn=Rt!==void 0?Rt.length:0,Ke=Ee.get(ye),fn=R.state.lights;if(z===!0&&(j===!0||F!==X)){let Dt=F===X&&ye.id===Z;Se.setState(ye,F,Dt)}let _t=!1,Vi=!1;ye.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==fn.state.version||we.isBatchedMesh&&Ke.batching===!1||!we.isBatchedMesh&&Ke.batching===!0||we.isBatchedMesh&&Ke.batchingColor===!0&&we._colorsTexture===null||we.isBatchedMesh&&Ke.batchingColor===!1&&we._colorsTexture!==null||we.isInstancedMesh&&Ke.instancing===!1||!we.isInstancedMesh&&Ke.instancing===!0||we.isSkinnedMesh&&Ke.skinning===!1||!we.isSkinnedMesh&&Ke.skinning===!0||we.isInstancedMesh&&Ke.instancingColor===!0&&we.instanceColor===null||we.isInstancedMesh&&Ke.instancingColor===!1&&we.instanceColor!==null||we.isInstancedMesh&&Ke.instancingMorph===!0&&we.morphTexture===null||we.isInstancedMesh&&Ke.instancingMorph===!1&&we.morphTexture!==null||Ke.envMap!==et||ye.fog===!0&&Ke.fog!==Ge||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==Se.numPlanes||Ke.numIntersection!==Se.numIntersection)||Ke.vertexAlphas!==rt||Ke.vertexTangents!==dt||Ke.morphTargets!==$e||Ke.morphNormals!==ft||Ke.morphColors!==Gt||Ke.morphTargetsCount!==sn||Ke.numLightProbeGrids!==fu(R.state.lightProbeGridArray)?_t=!0:(Ke.outputColorSpace!==ke||Ke.toneMapping!==Pt)&&(Vi=!0):(_t=!0,Ke.__version=ye.version);let on=Ke.currentProgram;(_t===!0||Vi===!0)&&(on=Vi===!0?id(ye,fe,we,ke,Pt):rs(ye,fe,we),ie&&ye.isNodeMaterial&&ie.onUpdateProgram(ye,on,Ke));let so=!1,Ai=!1,Hi=!1,mt=on.getUniforms(),jt=Ke.uniforms;if(ge.useProgram(on.program)&&(so=!0,Ai=!0,Hi=!0),ye.id!==Z&&(Z=ye.id,Ai=!0),so||X!==F){ge.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),mt.setValue(P,"projectionMatrix",F.projectionMatrix),mt.setValue(P,"viewMatrix",F.matrixWorldInverse);let Kt=mt.map.cameraPosition;Kt!==void 0&&Kt.setValue(P,_.setFromMatrixPosition(F.matrixWorld)),_e.logarithmicDepthBuffer&&mt.setValue(P,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&mt.setValue(P,"isOrthographic",F.isOrthographicCamera===!0),X!==F&&(X=F,Ai=!0,Hi=!0)}if(Ke.needsLights&&(fn.state.sunShadowMap.length>0&&mt.setValue(P,"sunShadowMap",fn.state.sunShadowMap,De),fn.state.directionalShadowMap.length>0&&mt.setValue(P,"directionalShadowMap",fn.state.directionalShadowMap,De),fn.state.spotShadowMap.length>0&&mt.setValue(P,"spotShadowMap",fn.state.spotShadowMap,De),fn.state.pointShadowMap.length>0&&mt.setValue(P,"pointShadowMap",fn.state.pointShadowMap,De)),we.isSkinnedMesh){mt.setOptional(P,we,"bindMatrix"),mt.setOptional(P,we,"bindMatrixInverse");let Dt=we.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),mt.setValue(P,"boneTexture",Dt.boneTexture,De))}we.isBatchedMesh&&(mt.setOptional(P,we,"batchingTexture"),mt.setValue(P,"batchingTexture",we._matricesTexture,De),mt.setOptional(P,we,"batchingIdTexture"),mt.setValue(P,"batchingIdTexture",we._indirectTexture,De),mt.setOptional(P,we,"batchingColorTexture"),we._colorsTexture!==null&&mt.setValue(P,"batchingColorTexture",we._colorsTexture,De));let Fn=Re.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&se.update(we,Re,on),(Ai||Ke.receiveShadow!==we.receiveShadow)&&(Ke.receiveShadow=we.receiveShadow,mt.setValue(P,"receiveShadow",we.receiveShadow)),(ye.isMeshStandardMaterial||ye.isMeshLambertMaterial||ye.isMeshPhongMaterial)&&ye.envMap===null&&fe.environment!==null&&(jt.envMapIntensity.value=fe.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=gx()),Ai){if(mt.setValue(P,"toneMappingExposure",w.toneMappingExposure),Ke.needsLights&&sd(jt,Hi),Ge&&ye.fog===!0&&Me.refreshFogUniforms(jt,Ge),Me.refreshMaterialUniforms(jt,ye,G,ve,R.state.transmissionRenderTarget[F.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let Dt=x,Kt=0;for(let qn of R.state.lightProbeGridArray)qn.texture!==null&&(Dt.textures[Kt]=qn.texture,Dt.min[Kt]=qn.boundingBox.min,Dt.max[Kt]=qn.boundingBox.max,Dt.resolution[Kt]=qn.resolution,Dt.intensity[Kt]=qn.intensity,Kt++);for(let qn in Dt)Dt[qn].length=Kt;jt.probesSH.value=Dt.textures,jt.probesMin.value=Dt.min,jt.probesMax.value=Dt.max,jt.probesResolution.value=Dt.resolution,jt.probesIntensity.value=Dt.intensity}Xr.upload(P,du(Ke),jt,De)}if(ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(Xr.upload(P,du(Ke),jt,De),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&mt.setValue(P,"center",we.center),mt.setValue(P,"modelViewMatrix",we.modelViewMatrix),mt.setValue(P,"normalMatrix",we.normalMatrix),mt.setValue(P,"modelMatrix",we.matrixWorld),ye.uniformsGroups!==void 0){let Dt=ye.uniformsGroups;for(let Kt=0,qn=Dt.length;Kt<qn;Kt++){let gu=Dt[Kt];He.update(gu,on),He.bind(gu,on)}}return on}function sd(F,fe){F.ambientLightColor.needsUpdate=fe,F.sunLights.needsUpdate=fe,F.sunLightShadows.needsUpdate=fe,F.directionalLights.needsUpdate=fe,F.directionalLightShadows.needsUpdate=fe,F.pointLights.needsUpdate=fe,F.pointLightShadows.needsUpdate=fe,F.spotLights.needsUpdate=fe,F.spotLightShadows.needsUpdate=fe,F.rectAreaLights.needsUpdate=fe,F.hemisphereLights.needsUpdate=fe}function od(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(F,fe,Re){let ye=Ee.get(F);ye.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,ye.__autoAllocateDepthBuffer===!1&&(ye.__useRenderToTexture=!1),Ee.get(F.texture).__webglTexture=fe,Ee.get(F.depthTexture).__webglTexture=ye.__autoAllocateDepthBuffer?void 0:Re,ye.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,fe){let Re=Ee.get(F);Re.__webglFramebuffer=fe,Re.__useDefaultFramebuffer=fe===void 0},this.setRenderTarget=function(F,fe=0,Re=0){B=F,H=fe,$=Re;let ye=null,we=!1,Ge=!1;if(F){let ke=Ee.get(F);if(ke.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(P.FRAMEBUFFER,ke.__webglFramebuffer),oe.copy(F.viewport),Q.copy(F.scissor),ce=F.scissorTest,ge.viewport(oe),ge.scissor(Q),ge.setScissorTest(ce),Z=-1;return}else if(ke.__webglFramebuffer===void 0)De.setupRenderTarget(F);else if(ke.__hasExternalTextures)De.rebindTextures(F,Ee.get(F.texture).__webglTexture,Ee.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let rt=F.depthTexture;if(ke.__boundDepthTexture!==rt){if(rt!==null&&Ee.has(rt)&&(F.width!==rt.image.width||F.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(F)}}let Xe=F.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ge=!0);let et=Ee.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(et[fe])?ye=et[fe][Re]:ye=et[fe],we=!0):F.samples>0&&De.useMultisampledRTT(F)===!1?ye=Ee.get(F).__webglMultisampledFramebuffer:Array.isArray(et)?ye=et[Re]:ye=et,oe.copy(F.viewport),Q.copy(F.scissor),ce=F.scissorTest}else oe.copy(T).multiplyScalar(G).round(),Q.copy(V).multiplyScalar(G).round(),ce=J;if(Re!==0&&(ye=te),ge.bindFramebuffer(P.FRAMEBUFFER,ye)&&ge.drawBuffers(F,ye),ge.viewport(oe),ge.scissor(Q),ge.setScissorTest(ce),we){let ke=Ee.get(F.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke.__webglTexture,Re)}else if(Ge){let ke=fe;for(let Xe=0;Xe<F.textures.length;Xe++){let et=Ee.get(F.textures[Xe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Xe,et.__webglTexture,Re,ke)}}else if(F!==null&&Re!==0){let ke=Ee.get(F.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ke.__webglTexture,Re)}Z=-1};function mu(F){let fe=Ee.get(F);return(fe.__readFormat!==F.format||fe.__readType!==F.type)&&(fe.__readFormat=F.format,fe.__readType=F.type,fe.__formatReadable=_e.textureFormatReadable(F.format),fe.__typeReadable=_e.textureTypeReadable(F.type)),fe}this.readRenderTargetPixels=function(F,fe,Re,ye,we,Ge,Ze,ke=0){if(!(F&&F.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Ee.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ze!==void 0&&(Xe=Xe[Ze]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe){let et=ge.getBoundFramebuffer(P.READ_FRAMEBUFFER);ge.bindFramebuffer(P.READ_FRAMEBUFFER,Xe);try{let rt=F.textures[ke],dt=rt.format,$e=rt.type;F.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ke);let ft=mu(rt);if(ft.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}fe>=0&&fe<=F.width-ye&&Re>=0&&Re<=F.height-we&&P.readPixels(fe,Re,ye,we,Fe.convert(dt),Fe.convert($e),Ge)}finally{ge.bindFramebuffer(P.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(F,fe,Re,ye,we,Ge,Ze,ke=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Ee.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ze!==void 0&&(Xe=Xe[Ze]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe)if(fe>=0&&fe<=F.width-ye&&Re>=0&&Re<=F.height-we){let et=ge.getBoundFramebuffer(P.READ_FRAMEBUFFER);ge.bindFramebuffer(P.READ_FRAMEBUFFER,Xe);let rt=F.textures[ke],dt=rt.format,$e=rt.type;F.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ke);let ft=mu(rt);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Gt),P.bufferData(P.PIXEL_PACK_BUFFER,Ge.byteLength,P.STREAM_READ),P.readPixels(fe,Re,ye,we,Fe.convert(dt),Fe.convert($e),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(P.READ_FRAMEBUFFER,et);let Pt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Uh(P,Pt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Gt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ge),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Gt),P.deleteSync(Pt),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,fe=null,Re=0){let ye=Math.pow(2,-Re),we=Math.floor(F.image.width*ye),Ge=Math.floor(F.image.height*ye),Ze=fe!==null?fe.x:0,ke=fe!==null?fe.y:0;De.setTexture2D(F,0),ge.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,Re,0,0,Ze,ke,we,Ge),ge.unbindTexture()},this.copyTextureToTexture=function(F,fe,Re=null,ye=null,we=0,Ge=0){let Ze,ke,Xe,et,rt,dt,$e,ft,Gt,Pt=F.isCompressedTexture?F.mipmaps[Ge]:F.image;if(Re!==null)Ze=Re.max.x-Re.min.x,ke=Re.max.y-Re.min.y,Xe=Re.isBox3?Re.max.z-Re.min.z:1,et=Re.min.x,rt=Re.min.y,dt=Re.isBox3?Re.min.z:0;else{let mt=Math.pow(2,-we);Ze=Math.floor(F.width*mt),ke=Math.floor(F.height*mt),F.isDataArrayTexture?Xe=Pt.depth:F.isData3DTexture?Xe=Math.floor(Pt.depth*mt):Xe=1,et=0,rt=0,dt=0}ye!==null?($e=ye.x,ft=ye.y,Gt=ye.z):($e=0,ft=0,Gt=0);let Rt=Fe.convert(fe.format),sn=Fe.convert(fe.type),Ke;fe.isData3DTexture?(De.setTexture3D(fe,0),Ke=P.TEXTURE_3D):fe.isDataArrayTexture||fe.isCompressedArrayTexture?(De.setTexture2DArray(fe,0),Ke=P.TEXTURE_2D_ARRAY):(De.setTexture2D(fe,0),Ke=P.TEXTURE_2D),ge.activeTexture(P.TEXTURE0),ge.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,fe.flipY),ge.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,fe.premultiplyAlpha),ge.pixelStorei(P.UNPACK_ALIGNMENT,fe.unpackAlignment);let fn=ge.getParameter(P.UNPACK_ROW_LENGTH),_t=ge.getParameter(P.UNPACK_IMAGE_HEIGHT),Vi=ge.getParameter(P.UNPACK_SKIP_PIXELS),on=ge.getParameter(P.UNPACK_SKIP_ROWS),so=ge.getParameter(P.UNPACK_SKIP_IMAGES);ge.pixelStorei(P.UNPACK_ROW_LENGTH,Pt.width),ge.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pt.height),ge.pixelStorei(P.UNPACK_SKIP_PIXELS,et),ge.pixelStorei(P.UNPACK_SKIP_ROWS,rt),ge.pixelStorei(P.UNPACK_SKIP_IMAGES,dt);let Ai=F.isDataArrayTexture||F.isData3DTexture,Hi=fe.isDataArrayTexture||fe.isData3DTexture;if(F.isDepthTexture){let mt=Ee.get(F),jt=Ee.get(fe),Fn=Ee.get(mt.__renderTarget),Dt=Ee.get(jt.__renderTarget);ge.bindFramebuffer(P.READ_FRAMEBUFFER,Fn.__webglFramebuffer),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Kt=0;Kt<Xe;Kt++)Ai&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ee.get(F).__webglTexture,we,dt+Kt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ee.get(fe).__webglTexture,Ge,Gt+Kt)),P.blitFramebuffer(et,rt,et+Ze,rt+ke,$e,ft,$e+Ze,ft+ke,P.DEPTH_BUFFER_BIT,P.NEAREST);ge.bindFramebuffer(P.READ_FRAMEBUFFER,null),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(we!==0||F.isRenderTargetTexture||Ee.has(F)){let mt=Ee.get(F),jt=Ee.get(fe);ge.bindFramebuffer(P.READ_FRAMEBUFFER,ae),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,U);for(let Fn=0;Fn<Xe;Fn++)Ai?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,mt.__webglTexture,we,dt+Fn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mt.__webglTexture,we),Hi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,jt.__webglTexture,Ge,Gt+Fn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,jt.__webglTexture,Ge),we!==0?P.blitFramebuffer(et,rt,et+Ze,rt+ke,$e,ft,$e+Ze,ft+ke,P.COLOR_BUFFER_BIT,P.NEAREST):Hi?P.copyTexSubImage3D(Ke,Ge,$e,ft,Gt+Fn,et,rt,Ze,ke):P.copyTexSubImage2D(Ke,Ge,$e,ft,et,rt,Ze,ke);ge.bindFramebuffer(P.READ_FRAMEBUFFER,null),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Hi?F.isDataTexture||F.isData3DTexture?P.texSubImage3D(Ke,Ge,$e,ft,Gt,Ze,ke,Xe,Rt,sn,Pt.data):fe.isCompressedArrayTexture?P.compressedTexSubImage3D(Ke,Ge,$e,ft,Gt,Pt.width,Pt.height,Xe,Rt,Pt.data):P.texSubImage3D(Ke,Ge,$e,ft,Gt,Ze,ke,Xe,Rt,sn,Pt):F.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ge,$e,ft,Ze,ke,Rt,sn,Pt.data):F.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ge,$e,ft,Pt.width,Pt.height,Rt,Pt.data):P.texSubImage2D(P.TEXTURE_2D,Ge,$e,ft,Ze,ke,Rt,sn,Pt);ge.pixelStorei(P.UNPACK_ROW_LENGTH,fn),ge.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_t),ge.pixelStorei(P.UNPACK_SKIP_PIXELS,Vi),ge.pixelStorei(P.UNPACK_SKIP_ROWS,on),ge.pixelStorei(P.UNPACK_SKIP_IMAGES,so),Ge===0&&fe.generateMipmaps===!0&&fe.mipmapsAutoUpdate===!0&&P.generateMipmap(Ke),ge.unbindTexture()},this.initRenderTarget=function(F){Ee.get(F).__webglFramebuffer===void 0&&De.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?De.setTextureCube(F,0):F.isData3DTexture?De.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?De.setTexture2DArray(F,0):De.setTexture2D(F,0),ge.unbindTexture()},this.resetState=function(){H=0,$=0,B=null,ge.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var Zl=2560,Kl=896,Kr=32,fc=8,xx=`const float RT=6371.,RA=6471.;const vec3 BR=vec3(5.8e-3,13.6e-3,33.1e-3);const float BM=5.5e-3;
vec2 sph(vec3 o,vec3 d,float r){float b=dot(o,d),c=dot(o,o)-r*r,h=b*b-c;if(h<0.)return vec2(1e9,-1e9);h=sqrt(h);return vec2(-b-h,-b+h);}
// epaisseur d'air traversee vers une direction (formule de Chapman approchee)
vec2 ep(vec3 p,vec3 d){float h=length(p)-RT,c=dot(normalize(p),d);vec2 K=vec2(8.,1.2);vec2 x=vec2(RT+h)/K;vec2 q=sqrt(1.5708*x);vec2 k=q/((q-1.)*max(c,0.)+1.);if(c<0.)k=q*(1.+ -c*6.);return K*exp(-max(h,0.)/K)*k;}
vec3 tr(vec2 o){return exp(-(BR*o.x*1.+vec3(.00065,.00188,.00008)*o.x*.9+BM*1.11*o.y*uBr));}
vec3 air(vec3 d,vec3 s,float mx,out vec3 T){vec3 p=vec3(0.,RT+.03,0.);float t=min(sph(p,d,RA).y,mx),c=dot(d,s);vec3 R=vec3(0.),M=vec3(0.);vec2 o=vec2(0.);float a=0.;const int N=18;
for(int i=0;i<N;i++){float b=t*pow(float(i+1)/float(N),2.),dt=b-a;vec3 x=p+d*(a+b)*.5;a=b;float h=length(x)-RT;vec2 e=exp(-max(h,0.)/vec2(8.,1.2))*dt;vec3 w=tr(o+e*.5+ep(x,s));R+=w*e.x;M+=w*e.y;o+=e;}T=tr(o);
float pr=.0597*(1.+c*c),g=.76,pm=.1194*((1.-g*g)*(1.+c*c))/((2.+g*g)*pow(1.+g*g-2.*g*c,1.5));vec3 ms=(R*BR*.055+M*BM*.05)*vec3(1.,1.,1.1);return 20.*(R*BR*pr+M*BM*pm*uBr+ms);}`,vx=`precision highp float;precision highp sampler3D;varying vec2 v;uniform sampler3D N;uniform sampler2D av;uniform vec3 s;uniform float t,gr,mel,uBr,couv;uniform vec2 dec;
${xx}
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
 vec3 fi=(ciel*tv+C)*.40;fi=max(mix(vec3(dot(fi,vec3(.25,.6,.15))),fi,1.10),0.);vec4 r=vec4(fi,tv*(1.-ci*.8));vec4 b=texture2D(av,v);gl_FragColor=mix(b,r,mel);}`;async function wf(i,e,t){let n=await new Promise((w,O)=>{let ie=new Image;ie.onload=()=>w(ie),ie.onerror=O,ie.src=t}),r=96,s=document.createElement("canvas");s.width=n.width,s.height=n.height;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0);let c=o.getImageData(0,0,s.width,s.height).data,a=new Uint8Array(r*r*r);for(let w=0;w<r;w++){let O=w%12*r,ie=(w/12|0)*r;for(let te=0;te<r;te++)for(let ae=0;ae<r;ae++)a[w*r*r+te*r+ae]=c[((ie+te)*s.width+O+ae)*4]}let l=new Pr(a,r,r,r);l.format=Wr,l.type=rn,l.minFilter=l.magFilter=kt,l.wrapS=l.wrapT=l.wrapR=en,l.unpackAlignment=1,l.needsUpdate=!0;let u=()=>{let w=new pn(Zl,Kl,{type:wn,minFilter:kt,magFilter:kt,depthBuffer:!1,generateMipmaps:!1});return w.texture.wrapS=en,w.texture.wrapT=Cn,w},f=u(),h=u(),p=u(),g=0,A=0,v=0,m=0,S=new tn({depthTest:!1,depthWrite:!1,blending:gi,uniforms:{N:{value:l},av:{value:h.texture},s:{value:e},t:{value:0},gr:{value:0},mel:{value:1},uBr:{value:1.5},couv:{value:.385},dec:{value:{x:3.1,y:7.4}}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:vx}),E=new hi,x=new Qi(-1,1,1,-1,0,1),N=new Ye(new xt(2,2),S);N.frustumCulled=!1,E.add(N);let R=new tn({side:Yt,depthWrite:!1,uniforms:{a:{value:h.texture},b:{value:p.texture},f:{value:1},s:{value:e},bas:{value:null}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform sampler2D a,b;uniform vec3 s;uniform float f;float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 v=normalize(d);float e=asin(clamp(v.y,0.,1.));vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,sqrt(e/1.5707963));u.y=max(u.y,.006);vec4 c=mix(texture2D(a,u),texture2D(b,u),f);vec3 k=c.rgb;float m=dot(v,s),an=acos(clamp(m,-1.,1.));
 #ifndef SANS_SOLEIL
 k+=c.a*c.a*vec3(1.,.58,.27)*(60.*smoothstep(.0062,.0050,an)+1.1*exp(-an*26.)+.22*exp(-an*7.));
 #endif
 gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),d=new Ye(new Bt(500,64,32),R);d.frustumCulled=!1,d.renderOrder=10;function M(){let w=g%Kr,O=g/Kr|0,ie=Zl/Kr,te=Kl/fc,ae=i.getRenderTarget(),U=i.autoClear;if(i.autoClear=!1,p.scissorTest=!0,p.scissor.set(w*ie,O*te,ie,te),p.viewport.set(0,0,Zl,Kl),S.uniforms.av.value=h.texture,S.uniforms.t.value=m,S.uniforms.gr.value=A%8,S.uniforms.mel.value=A?.34:1,i.setRenderTarget(p),i.render(E,x),i.setRenderTarget(ae),i.autoClear=U,++g===Kr*fc){g=0,A++;let H=f;return f=A>1?h:p,h=p,p=H,A===1&&(f=u()),m=v,R.uniforms.b.value=h.texture,R.uniforms.a.value=A>1?f.texture:h.texture,R.uniforms.f.value=0,!0}return R.uniforms.f.value=g/(Kr*fc),!1}let C=null;return{voute:d,dome:R,m:S,carreau:M,get carte(){return h.texture},get cible(){return h},get cycles(){return A},avance(w){v+=w},temps(w){v=m=w},total:Kr*fc}}var Jl=4.627578119180662,_x=-1.25,$l={calme:{a:[.01,.022,.0016],prof:[.01,.04,.046],clair:[.05,.17,.15],ecume:0,voir:0,bord:.45,vit:.8},clapot:{a:[.009,.013,.0012],prof:[.006,.034,.034],clair:[.05,.2,.15],ecume:0,voir:0,bord:.3,vit:.28},mistral:{a:[.07,.2,.007],prof:[.005,.026,.05],clair:[.05,.21,.23],ecume:1,voir:0,bord:1.5,vit:1.25},calanque:{a:[.018,.03,.0022],prof:[.006,.08,.1],clair:[.06,.34,.32],ecume:0,voir:1,bord:.35,vit:.85}},Af=`uniform sampler2DArray W;uniform float t,vit;uniform vec3 am;
// une echelle de vagues : pente (xy) et hauteur (z), lissee entre deux instants
vec3 va(vec2 p,float L,float a,float c,float s,float dec){vec2 q=mat2(c,s,-s,c)*p/L;float f=fract(t*vit*sqrt(14./L)/4.8+dec)*24.,i=floor(f);vec3 v=mix(texture(W,vec3(q,i)).xyz,texture(W,vec3(q,mod(i+1.,24.))).xyz,f-i);v=vec3((v.xy-.5)*7.5*${Jl.toFixed(4)}*14./L,(v.z-.5)*8.)*a;v.xy=mat2(c,-s,s,c)*v.xy;return v;}`;async function Tf(i,e,t,n="clapot"){let r=await new Promise((S,E)=>{let x=new Image;x.onload=()=>S(x),x.onerror=E,x.src=i}),s=256,o=document.createElement("canvas");o.width=r.width,o.height=r.height;let c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(r,0,0);let a=new Uint8Array(s*s*4*24);for(let S=0;S<24;S++)a.set(c.getImageData(S%6*s,(S/6|0)*s,s,s).data,S*s*s*4);let l=new Ji(a,s,s,24);l.format=An,l.type=rn,l.magFilter=kt,l.minFilter=_i,l.generateMipmaps=!0,l.wrapS=l.wrapT=en,l.anisotropy=2,l.needsUpdate=!0;let u=150,f=130,h=[],p=[];for(let S=0;S<=f;S++)for(let E=0;E<=u;E++){let x=E/u*2-1,N=S/f;h.push(Math.sign(x)*(Math.abs(x)*34+Math.pow(Math.abs(x),5)*2400),0,-.02-N*42-Math.pow(N,5)*2600)}for(let S=0;S<f;S++)for(let E=0;E<u;E++){let x=S*(u+1)+E,N=x+u+1;p.push(x,x+1,N,N,x+1,N+1)}let g=new st;g.setAttribute("position",new Je(new Float32Array(h),3)),g.setIndex(p);let A=new tn({uniforms:{W:{value:l},t:{value:0},vit:{value:1},am:{value:new re},ca:t.dome.uniforms.a,cb:t.dome.uniforms.b,cf:t.dome.uniforms.f,sol:{value:e},prof:{value:new qe},clair:{value:new qe},ecume:{value:0},voir:{value:0},bord:{value:1},bat:{value:0},gau:{value:0},dig:{value:[new Pe,new Pe,new Pe]}},vertexShader:`${Af}varying vec3 w;void main(){vec3 p=position;float d=length(p-cameraPosition),k=exp(-d*.03);if(k>.02)p.y+=(va(p.xz,14.,am.x,1.,0.,0.).z+va(p.xz,61.,am.y,.83,.557,.37).z)*k;p.y+=${_x.toFixed(2)};w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`precision highp sampler2DArray;${Af}varying vec3 w;uniform sampler2D ca,cb;uniform float cf,ecume,voir,bord;uniform vec3 sol,prof,clair;uniform float bat,gau;uniform vec2 dig[3];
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
 vec2 S=a.xy*wi.x+b.xy*wi.y+c.xy*wi.z;if(bat>.5&&w.z>-9.&&w.x>-12.&&D<45.){float ge=smoothstep(-12.,2.,w.x)*smoothstep(-9.,-1.2,w.z);vec3 e=va(p*vec2(1.,1.35),2.3,.0021,.35,.937,.13);S+=(e.xy*1.25+c.xy*2.6*wi.z)*ge*exp(-fw*9.);}vec3 vv=${(Jl*Jl).toFixed(4)}*vec3(am.x*am.x,am.y*am.y*.0527,am.z*am.z*12.9);float al=sqrt(.0030+2.*dot(vv,1.-wi*wi)),per=1.-wi.x;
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
 gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),v=S=>{let E=$l[S],x=A.uniforms;x.am.value.set(...E.a),x.prof.value.setRGB(...E.prof),x.clair.value.setRGB(...E.clair);for(let N of["ecume","voir","bord","vit"])x[N].value=E[N]};v(n);let m=new Ye(g,A);return m.frustumCulled=!1,m.renderOrder=1,{mer:m,m:A,choix:v}}function Mt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},c=i[0].morphTargetsRelative,a=new st;a.morphTargetsRelative=c;let l=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(f.attributes[g]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,g,u),l+=g}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let p=i[h].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+u);u+=i[h].attributes.position.count}a.setIndex(f)}for(let u in s){let f=Ef(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let h=0;h<f;++h){let p=[];for(let A=0;A<o[u].length;++A)p.push(o[u][A][h]);let g=Ef(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(g)}}}return a}function Ef(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?gn:u.gpuType;if(r===-1&&(r=f),r!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),c=new Je(o,t,n),a=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=a/t;for(let h=0,p=u.count;h<p;h++)for(let g=0;g<t;g++){let A=u.getComponent(h,g);c.setComponent(h+f,g,A)}}else o.set(u.array,a);a+=u.count*t}return r!==void 0&&(c.gpuType=r),c}var yx=new Float64Array(1),k2=new Int32Array(yx.buffer);var Rf={nuit:["#21405f","#7a2a20","#e9e4d8"],rouge:["#8a2a1e","#3a3f45","#efe9dc"],vert:["#17473f","#7c2d22","#efe9dc"],noir:["#2a2d31","#8c2f22","#e9e4d8"]},Jr=-1.15,Ql=8.1,Ue=Jr-Ql,Cf=-1.25,Dn=5.2,jl=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),Mx=i=>Dn+2.9*(1-jl(-2.2,1.2,i))+.5*(1-jl(-12,-3,i)),Qs=i=>{let e=Math.max(0,(i-Cf)/9.9);return-7.2-4.6*Math.pow(e,1.15)};function rr(i,e){let t=Math.min(1,Math.max(0,(e-Cf)/9)),n=21-9*t,r=Math.min(1,Math.max(0,(i-Qs(e))/n)),s=1.55+1.25*t,o=Ql*(1-Math.pow(1-r,s));o=Math.sqrt(o*o+.02);let c=jl(60,74,i);return Math.min(Ql,o)*(1-c*(.34-.26*t))}var Pf=(i=>{let e=i.indexOf("getDirectionalLightInfo(");return i.slice(0,e)+i.slice(e).replace("( directLight.visible && receiveShadow ) ? getShadow(","( directLight.visible && receiveShadow && dot(geometryNormal,directLight.direction)>0. ) ? getShadow(").replace("RE_Direct( directLight,","if(dot(geometryNormal,directLight.direction)>0.)RE_Direct( directLight,")})(lt.lights_fragment_begin),yi=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",Pf).replace("#include <lights_fragment_maps>","{vec3 nm=inverseTransformDirection(geometryNormal,viewMatrix),rm=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);irradiance+=cube_(nm);radiance+=cube_(rm)*.3183;}")},sr=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",Pf).replace("#include <lights_fragment_maps>","irradiance+=cube_(inverseTransformDirection(geometryNormal,viewMatrix));")};async function If(i,e,t={}){let n=new Vt,r=b=>new Promise((y,ee)=>n.load("quai/"+b+".webp?v=1",pe=>{pe.colorSpace=Ut,pe.anisotropy=Math.min(b.endsWith("_r")?1:4,i.capabilities.getMaxAnisotropy()),y(pe)},0,ee)),[s,o,c,a]=await Promise.all(["coque","coque_r","boite","boite_r"].map(r)),l=new bt,u="vec3 rou(float r,float g){return mix(vec3(.16,.052,.019),vec3(.055,.021,.012),g)*(.7+.6*r);}",f=t.cube,h={c1:{value:new qe},c2:{value:new qe},c3:{value:new qe}},p=b=>{let y=Rf[b]||Rf.rouge;h.c1.value.set(y[0]),h.c2.value.set(y[1]),h.c3.value.set(y[2])};p(t.coque||"rouge");let g=96,A=16,v=[],m=[],S=[],E=b=>{let y=v.length/3;for(let ee=0;ee<=g;ee++){let pe=ee/g,de=pe<.55?.24*pe/.55:.24+.76*(pe-.55)/.45;for(let Me=0;Me<=A;Me++){let be=Me/A,me=-2.4+(Dn+2.4)*be,Se;Se=Qs(me)+(74-Qs(me))*de,me=-2.4+(Mx(Se)+2.4)*be,Se=Qs(me)+(74+.07*(me-2)-Qs(me))*de,v.push(Se,me,Ue+b*rr(Se,me)),m.push((Se+12)/86,(me+2.5)/11.5)}}for(let ee=0;ee<g;ee++)for(let pe=0;pe<A;pe++){let de=y+ee*(A+1)+pe,Me=de+A+1;b>0?S.push(de,Me,de+1,de+1,Me,Me+1):S.push(de,de+1,Me,de+1,Me+1,Me)}};E(1),E(-1);{let b=v.length/3;for(let y=0;y<=A;y++){let ee=-2.4+(Dn+2.4)*y/A,pe=74+.07*(ee-2),de=rr(74,ee);for(let Me of[1,-1])v.push(pe,ee,Ue+Me*de),m.push((60+Me*de)/86,(ee+2.5)/11.5)}for(let y=0;y<A;y++){let ee=b+y*2;S.push(ee,ee+1,ee+2,ee+2,ee+1,ee+3)}}let x=new st;x.setAttribute("position",new Je(new Float32Array(v),3)),x.setAttribute("uv",new Je(new Float32Array(m),2)),x.setIndex(S),x.computeVertexNormals();let N=new yt({map:s,normalMap:o,normalScale:new Pe(.3,.3),roughness:.5,side:Ht});N.onBeforeCompile=b=>{Object.assign(b.uniforms,h),b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;uniform vec3 c1,c2,c3;float rgB;${u}`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(map,vMapUv*vec2(9.3,4.1)+.37).rgb;float d2=exp(-length(vViewPosition)*.07);float lg=smoothstep(-.14,-.10,pB.y+.05*(K.g-.5));
vec3 c=mix(c2,c1,lg);c*=.62+.76*K.g;c=mix(c,c*1.6+.012,smoothstep(.55,.95,K.g)*.35);c*=1.+(K2.g-.5)*.5*d2;
c=mix(c,c3*(.72+.5*K.g),K.b*.92);float r=clamp(K.r+(K2.r-.1)*.35*d2*smoothstep(.08,.4,K.r),0.,1.);c=mix(c,rou(r,K2.g),smoothstep(.16,.75,r));
float al=smoothstep(.15,-.15,pB.y+1.0+.35*(K.g-.5));c=mix(c,vec3(.018,.026,.012),al*.85);c*=mix(1.,.55,smoothstep(-.55,-1.0,pB.y));
if(!gl_FrontFacing)c=vec3(.05,.10,.075);rgB=mix(mix(.44,.62,1.-K.g),.92,smoothstep(.15,.6,r));rgB=mix(rgB,.22,smoothstep(-.6,-1.,pB.y));diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),yi(b,f)};let R=new Ye(x,N);l.add(R);let d=[],M=[],C=new qe,w=(b,y)=>{let ee=b.attributes.position.count,pe=new Float32Array(ee*3);C.set(y);for(let de=0;de<ee;de++)pe.set([C.r,C.g,C.b],de*3);return b.setAttribute("color",new Je(pe,3)),b.deleteAttribute("uv"),b.index?b.toNonIndexed():b},O=(b,y,ee,pe,de,Me,be,me=d)=>{let Se=new Et(y-b,pe-ee,Me-de);Se.translate((b+y)/2,(ee+pe)/2,(de+Me)/2),me.push(w(Se,be))},ie=new It,te=new re(0,1,0),ae=(b,y,ee,pe,de=6)=>{let Me=new re(...b),be=new re(...y).sub(Me),me=be.length(),Se=new Qe(ee,ee,me,de,1);Se.applyQuaternion(ie.setFromUnitVectors(te,be.normalize())),Se.translate((b[0]+y[0])/2,(b[1]+y[1])/2,(b[2]+y[2])/2),d.push(w(Se,pe))},U="#d9d4c6",H="#5c6266",$="#5a2c22",B="#17191b",Z="#c08a1e",X=(b,y,ee=U,pe=1.5,de=1.05)=>{for(let Me=0;Me<b.length-1;Me++){let[be,me]=b[Me],[Se,Ne]=b[Me+1],ze=Math.hypot(Se-be,Ne-me),se=Math.max(1,Math.round(ze/pe));for(let Te=0;Te<=se;Te++){let Ie=be+(Se-be)*Te/se,Fe=me+(Ne-me)*Te/se;ae([Ie,y,Fe],[Ie,y+de,Fe],.022,ee,4)}for(let Te of[.38,.72,1.05])ae([be,y+Te*de,me],[Se,y+Te*de,Ne],Te>1?.026:.016,ee,4)}};{let b=[],y=[],ee=(de,Me,be,me,Se)=>{let Ne=b.length/3;for(let ze=0;ze<=me;ze++){let se=de+(Me-de)*ze/me,Te=rr(se,be)-.05;b.push(se,be,Ue+Te,se,be,Ue-Te)}for(let ze=0;ze<me;ze++){let se=Ne+ze*2;y.push(se,se+2,se+1,se+1,se+2,se+3)}};ee(-11.1,-2.3,7,26),ee(-2.6,74,Dn,44);let pe=new st;pe.setAttribute("position",new Je(new Float32Array(b),3)),pe.setIndex(y),pe.computeVertexNormals(),d.push(w(pe.toNonIndexed(),$))}O(-2.4,-2.25,Dn,7.02,Ue-rr(-2.45,5.2)+.12,Ue+rr(-2.45,5.2)-.12,U),O(2.4,55.2,Dn,6.5,Ue-6.4,Ue+6.4,"#3c4246");let oe=[2.9,16,29.1,42.2],Q=12.19,ce=2.59;for(let b of oe){for(let y of[b+.15,b+Q-.15])for(let ee of[1,-1])O(y-.16,y+.16,Dn,6.6,Ue+ee*7.35-.16,Ue+ee*7.35+.16,H),ae([y,Dn,Ue+ee*6.5],[y,6.5,Ue+ee*7.3],.05,H,4);O(b,b+Q,6.48,6.6,Ue-7.5,Ue+7.5,H)}for(let b of[15.1,28.2,41.3]){for(let y=0;y<=6;y++)O(b+.38,b+.52,Dn,11.6,Ue-7.5+y*2.5-.07,Ue-7.5+y*2.5+.07,H);for(let y of[6.6,9.1,11.6])O(b+.12,b+.78,y-.08,y,Ue-7.6,Ue+7.6,H);X([[b+.45,Ue+7.6],[b+.45,Ue-7.6]],11.6,Z,2.5)}X([[1.3,Jr-.12],[43.4,Jr-.12]],Dn,U,1.55),X([[47.2,Jr-.12],[62,Jr-.14],[73.6,Ue+7.2],[73.9,Ue-7.2]],Dn,U,1.55);for(let b of[1,-1]){let y=new Qe(.55,.55,1.2,18);y.rotateX(Math.PI/2),y.translate(-4.4,7.75,Ue+b*1.5),d.push(w(y,"#3c5a4a")),O(-5.1,-3.7,7,7.35,Ue+b*1.5-.75,Ue+b*1.5+.75,H);for(let ee of[0,.55])ae([-7.6+ee,7,Ue+b*2.2],[-7.6+ee,7.55,Ue+b*2.2],.14,B,10)}ae([-6.3,7,Ue],[-6.3,15.5,Ue],.16,U,10),ae([-6.3,14.2,Ue-1],[-6.3,14.2,Ue+1],.05,U),O(-6.5,-6.1,15.4,15.75,Ue-.18,Ue+.18,B),ae([-6.3,13.5,Ue],[-2.5,7,Ue],.05,U);{let ee=Ue+rr(-5.6,5.55),pe=new Qe(.55,.6,.3,18);pe.rotateX(Math.PI/2),pe.rotateX(.42),pe.rotateY(-.52),pe.translate(-5.6,5.55,ee-.02),d.push(w(pe,"#2a2d30")),ae([-5.6,5.55+.25,ee+.16],[-5.6-.05,5.55-.9,ee-.16],.13,B,8),ae([-5.6-.75,5.55-.72,ee-.24],[-5.6+.62,5.55-.85,ee+.18],.17,B,8),ae([-5.6-.75,5.55-.72,ee-.24],[-5.6-.85,5.55-.05,ee-.08],.1,B,6),ae([-5.6+.62,5.55-.85,ee+.18],[-5.6+.72,5.55-.15,ee+.3],.1,B,6)}let q=56.2,k=65.4,ue=7.1;[[5.2,ue],[7.9,ue],[10.6,6.6],[13.3,6.6],[16,6.6]].forEach(([b,y],ee)=>{O(q+(ee>1?.5:0),k-ee*.25,b,b+2.7,Ue-y,Ue+y,U),O(q-.35+(ee>1?.5:0),k+.7-ee*.25,b+2.6,b+2.74,Ue-y-.75,Ue+y+.75,"#b9b5a8"),ee<4&&X([[k+.6-ee*.25,Ue+y+.7],[q-.3+(ee>1?.5:0),Ue+y+.7]],b+2.74,U,1.6);for(let pe=0;pe<4;pe++){let de=q+1.35+(ee>1?.4:0)+pe*1.95;O(de,de+.62,b+1.15,b+1.95,Ue+y-.02,Ue+y+.035,"#0d1216",M),O(de-.07,de+.69,b+1.08,b+2.02,Ue+y-.02,Ue+y+.022,"#9f9b8f")}for(let pe=0;pe<6;pe++){let de=Ue-y+1+pe*2.25;O(q+(ee>1?.5:0)-.035,q+(ee>1?.5:0)+.02,b+1.15,b+1.95,de,de+.7,"#0d1216",M)}}),O(q+.2,k-2.6,18.7,21.5,Ue-5.6,Ue+5.6,U),O(q+.1,k-2.5,19.75,20.75,Ue-5.65,Ue+5.65,"#0a0f13",M);for(let b=0;b<=10;b++)O(q+.05,q+.14,19.7,20.8,Ue-5.66+b*1.13-.05,Ue-5.66+b*1.13+.05,U);for(let b=0;b<=5;b++)O(q+.15+b*1.32,q+.25+b*1.32,19.7,20.8,Ue+5.6,Ue+5.69,U);O(q-.1,k-2.2,21.5,21.66,Ue-5.9,Ue+5.9,"#b9b5a8"),O(q+.3,q+2.6,18.56,18.7,Ue-8.7,Ue+8.7,"#b9b5a8");for(let b of[1,-1])O(q+.35,q+.42,18.7,19.8,Ue+b*5.6+(b>0?0:-3.1),Ue+b*5.6+(b>0?3.1:0),U),O(q+.35,q+2.55,18.7,19.8,Ue+b*8.66-.03,Ue+b*8.66+.03,U),ae([q+1.4,16,Ue+b*6.6],[q+1.4,18.56,Ue+b*8.3],.09,U);X([[k-2.3,Ue+5.8],[q,Ue+5.8],[q,Ue-5.8]],21.66),ae([q+3.2,21.6,Ue],[q+3.2,28.5,Ue],.2,U,10);for(let[b,y]of[[24.2,1.7],[26.4,1.2]])ae([q+3.2,b,Ue-y],[q+3.2,b,Ue+y],.06,U),O(q+2.3,q+2.55,b+.25,b+.47,Ue-y,Ue+y,"#e9e4d8"),ae([q+2.42,b,Ue],[q+2.42,b+.25,Ue],.1,H);for(let b of[1,-1])ae([q+3.2,27,Ue],[q+5.2,21.6,Ue+b*1.6],.05,U);for(let[b,y,ee]of[[2,3.5,3.2],[2.4,-3.8,4.1],[5.1,4.4,2.2]])ae([q+b,21.6,Ue+y],[q+b,21.6+ee,Ue+y],.025,U,4);O(66.6,70.2,Dn,14.2,Ue-2.4,Ue+2.4,U),O(66.9,70,14.2,19,Ue-1.7,Ue+1.7,"#16263b"),O(66.88,70.02,15.9,17.2,Ue-1.72,Ue+1.72,"#c9782b");for(let b of[-.8,0,.8])ae([68.3,19,Ue+b],[68.5,20,Ue+b],.22,B,10);{let b=new Qe(.95,.95,4.4,16);b.scale(1,1,1),b.rotateZ(Math.PI/2),b.translate(61,9.4,Ue+8.55);let y=w(b,"#c4561c");O(59.4,60.1,10.2,10.7,Ue+8.2,Ue+8.9,"#c4561c"),d.push(y);for(let ee of[59.3,62.7])ae([ee,7.9,Ue+7.1],[ee,11.6,Ue+8.5],.11,U),ae([ee,11.6,Ue+8.5],[ee,10.2,Ue+8.55],.03,B,4);for(let ee of[-1,1]){let pe=new Qe(.25,.95,1,16);pe.rotateZ(-ee*Math.PI/2),pe.translate(61+ee*2.7,9.4,Ue+8.55),d.push(w(pe,"#c4561c"))}}{let b=[45.6,5.1,-.55],y=[35.4,.28,.55];for(let ee of[0,.8]){ae([b[0],b[1],b[2]+ee],[y[0],y[1],y[2]+ee],.07,"#a9adb0"),ae([b[0],b[1]+1,b[2]+ee],[y[0],y[1]+1,y[2]+ee],.03,"#a9adb0");for(let pe=0;pe<=8;pe++){let de=pe/8,Me=b[0]+(y[0]-b[0])*de,be=b[1]+(y[1]-b[1])*de,me=b[2]+(y[2]-b[2])*de+ee;ae([Me,be,me],[Me,be+1,me],.022,"#a9adb0",4)}}for(let ee=0;ee<30;ee++){let pe=(ee+.5)/30,de=b[0]+(y[0]-b[0])*pe,Me=b[1]+(y[1]-b[1])*pe,be=b[2]+(y[2]-b[2])*pe;O(de-.13,de+.13,Me-.02,Me+.02,be,be+.8,"#777c80")}O(45.3,47.2,5.1,5.2,Jr-.3,.3,H)}for(let b=-15;b<70;b+=8.5)if(b>-4){let y=new Qe(.5,.5,2.1,16);y.rotateZ(Math.PI/2),y.translate(b,-.55,-.58),d.push(w(y,"#131313"))}let G=[-16.5,-5.5,12.5,27.5];for(let b of G){let y=new Hn([[0,0],[.34,0],[.34,.05],[.24,.08],[.2,.13],[.19,.35],[.2,.58],[.28,.64],[.3,.7],[.28,.77],[.2,.82],[0,.84]].map(ee=>new Pe(...ee)),40);y.translate(b,0,.78),d.push(w(y,"#4a4f52"));{let ee=new Qe(.308,.3,.05,40);ee.translate(b,.7,.78),d.push(w(ee,"#c9921f"))}O(b-.42,b+.42,0,.035,.36,1.2,"#33302c")}let ne=new yt({vertexColors:!0,roughness:.62,side:Ht});ne.onBeforeCompile=b=>{b.uniforms.cq={value:s},b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;nB=normal;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;uniform sampler2D cq;float rgB;${u}`).replace("#include <color_fragment>",`#include <color_fragment>
{vec2 u=vec2((pB.x+pB.z*1.3)*.031,pB.y*.083);if(abs(nB.y)>.7)u=pB.xz*.07;vec3 K=texture2D(cq,u).rgb;vec3 c=diffuseColor.rgb*(.72+.5*K.g);float r=smoothstep(.25,.9,K.r)*smoothstep(.02,.10,dot(diffuseColor.rgb,vec3(.333)));diffuseColor.rgb=mix(c,rou(K.r,K.g),r*.75);rgB=mix(mix(.97,.55,smoothstep(.01,.06,dot(c,vec3(.333)))),.9,r);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),yi(b,f)};let le=new Ye(Mt(d),ne);l.add(le);let T=new yt({vertexColors:!0,roughness:.07,metalness:0,emissive:"#ffb45e",emissiveIntensity:1});T.onBeforeCompile=b=>{b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <emissivemap_fragment>","{vec3 i=floor(vec3(pB.x/1.95-.3,(pB.y-5.2)/2.7,pB.z/2.25));float h=fract(sin(dot(i,vec3(12.9,78.2,37.7)))*43758.5);totalEmissiveRadiance*=pB.y<18.?step(.72,h)*1.3:.10;}")};let V=new Ye(Mt(M),T);l.add(V);let J=.036,D=[],Y=(b,y,ee,pe,de=1)=>{let be=.2+J,me=b[0]-y,Se=b[2]-.78,Ne=Math.hypot(me,Se),ze=Math.atan2(Se,me)+de*Math.acos(be/Ne),se=[y+Math.cos(ze)*be,ee,.78+Math.sin(ze)*be],Te=[];for(let Ve=0;Ve<=18;Ve++){let Be=1-Math.pow(1-Ve/18,1.6);Te.push(new re(b[0]+(se[0]-b[0])*Be,b[1]+(se[1]-b[1])*Be-pe*4*Be*(1-Be),b[2]+(se[2]-b[2])*Be))}let Ie=46,Fe=2.85;for(let Ve=1;Ve<=Ie;Ve++){let Be=Ve/Ie,tt=ze+de*Be*Fe*6.2832,Lt=ee-Be*Fe*J*2.02;Te.push(new re(y+Math.cos(tt)*be,Lt,.78+Math.sin(tt)*be))}let Oe=ze+de*Fe*6.2832,He=ee-Fe*J*2.02;for(let[Ve,Be,tt]of[[.25,-.02,.03],[.5,-.06,.1],[.75,-.12,.2],[1,-.2,.32]])Te.push(new re(y+Math.cos(Oe+de*Ve)*(be+tt),Math.max(J+.02,He+Be),.78+Math.sin(Oe+de*Ve)*(be+tt)));let je=new mi(new Ln(Te,!1,"centripetal"),230,J,8),Le=je.attributes.uv,ct=new Float32Array(Le.count*3);for(let Ve=0;Ve<Le.count;Ve++){let Be=.72+.28*Math.abs(Math.sin(Le.getY(Ve)*12.566));ct.set([.5*Be,.4*Be,.25*Be],Ve*3)}je.setAttribute("color",new Je(ct,3)),je.userData.l=1,D.push(je.toNonIndexed());{let Ve=Te[Te.length-1],Be=new Bt(J*1.12,10,8);Be.translate(Ve.x,Ve.y,Ve.z);let tt=Be.attributes.uv;for(let Zt=0;Zt<tt.count;Zt++)tt.setXY(Zt,0,0);let Lt=new Float32Array(tt.count*3);for(let Zt=0;Zt<tt.count;Zt++)Lt.set([.1,.085,.06],Zt*3);Be.setAttribute("color",new Je(Lt,3)),D.push(Be.toNonIndexed())}},z=b=>Ue+rr(b,7.3)+.05;Y([-9.2,7.25,z(-9.2)],-16.5,.55,.55),Y([-8.6,7.25,z(-8.6)],-16.5,.325,.8),Y([-3.4,7.25,z(-3.4)],-5.5,.5,.12),Y([-2.2,7.2,z(-2.2)],12.5,.5,.6,-1);let j=new Ye(Mt(D),(()=>{let b=new yt({vertexColors:!0,roughness:.95});return b.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uT=uv;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <color_fragment>",`#include <color_fragment>
{float L=LONG;float a=uT.x*230.*1.;float w=fwidth(uT.y*3.+uT.x*260.);float h=abs(fract(uT.y*3.+uT.x*260.)-.5)*2.;diffuseColor.rgb*=mix(1.,.45+.75*sqrt(h),clamp(1.2-w*2.,0.,1.));}`.replace("float L=LONG;float a=uT.x*230.*1.;","")),yi(y,f)},b})());l.add(j);let he=new Et(Q,ce,2.44),_=he.attributes.uv,I={px:[1024,0,205,218],nx:[1024,256,205,218],py:[1024,512,1024,205],ny:[1024,512,1024,205],pz:[0,0,1024,218],nz:[0,0,1024,218]},L=new Float32Array(48);["px","nx","py","ny","pz","nz"].forEach((b,y)=>{let[ee,pe,de,Me]=I[b];for(let be=0;be<4;be++){let me=y*4+be,Se=_.getX(me),Ne=_.getY(me);_.setXY(me,(ee+1+Se*(de-2))/2048,1-(pe+1+(1-Ne)*(Me-2))/1024),y<2?L[me*2]=256/2048:y>3&&(L[me*2+1]=-256/1024)}}),he.setAttribute("saut",new Je(L,2));let W=["#8a3a28","#27476b","#2f6a63","#b57d2c","#bdb6a4","#6d767c","#a84d22","#3d6244","#1f3350","#7b2a2a"],K=7,P=()=>(K=K*16807%2147483647)/2147483647,xe=[],Ce=[3,4,5,5];oe.forEach((b,y)=>{for(let ee=0;ee<6;ee++){let pe=Ce[y]-(P()<.3?1:0);ee===0&&(pe=[2,4,3,5][y]);for(let de=0;de<pe;de++)xe.push([b,6.6+de*(ce+.012),Ue+7.5-1.25-ee*2.5])}});let _e=new yt({map:c,normalMap:a,normalScale:new Pe(1,1),roughness:.6});_e.onBeforeCompile=b=>{b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 teinte;attribute vec2 saut;varying vec4 vT;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vT=teinte;vMapUv+=saut*teinte.w;vNormalMapUv+=saut*teinte.w;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vT;float rgB;${u}`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb;vec3 c=vT.rgb*(.45+1.1*K.g);c=mix(c,vec3(.62,.60,.55)*(.5+K.g),K.b*.9);c=mix(c,rou(K.r,K.g),smoothstep(.18,.8,K.r));rgB=mix(.56,.92,smoothstep(.15,.6,K.r));diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),yi(b,f)};let ge=new _n(he,_e,xe.length),Ae=new Float32Array(xe.length*4),Ee=new ot;return xe.forEach(([b,y,ee],pe)=>{let de=P()*4|0,Me=de===0?[1,8,0][P()*3|0]:de===1?[2,6,7][P()*3|0]:P()*W.length|0;C.set(W[Me]).multiplyScalar(.8+.4*P()),Ae.set([C.r,C.g,C.b,de],pe*4),Ee.makeTranslation(b+Q/2+(P()-.5)*.03,y+ce/2,ee+(P()-.5)*.03),ge.setMatrixAt(pe,Ee)}),he.setAttribute("teinte",new di(Ae,4)),ge.frustumCulled=!1,l.add(ge),l.traverse(b=>{b.isMesh&&(b.castShadow=b.receiveShadow=!0,b.renderOrder=-1)}),V.castShadow=!1,{pile:b=>{let y=he.clone(),ee=new _n(y,_e,b.length),pe=new Float32Array(b.length*4);return b.forEach(([de,Me,be,me],Se)=>{let Ne=P()*4|0;C.set(W[P()*W.length|0]).multiplyScalar(.8+.4*P()),pe.set([C.r,C.g,C.b,Ne],Se*4),Ee.makeRotationY(me||0).setPosition(de,Me+ce/2,be),ee.setMatrixAt(Se,Ee)}),y.setAttribute("teinte",new di(pe,4)),ee.computeBoundingSphere(),ee.castShadow=ee.receiveShadow=!0,ee},G:l,BO:G,vitres:V,pieces:le,cq:s,couleur:p,n:xe.length,tri:()=>l.children.reduce((b,y)=>b+(y.geometry.index?y.geometry.index.count:y.geometry.attributes.position.count)/3*(y.count||1),0)}}async function Lf(i,{leger:e,cube:t,pieces:n,brume:r,grain:s,sansCloture:o,sansRoute:c,sansPins:a,sansVille:l}){let u=new bt,f=[],h=[],p=new qe,g=11,A=()=>(g=g*16807%2147483647)/2147483647,v=(k,ue)=>{let ve=k.attributes.position.count,G=new Float32Array(ve*3);p.set(ue);for(let ne=0;ne<ve;ne++)G.set([p.r,p.g,p.b],ne*3);return k.setAttribute("color",new Je(G,3)),k.deleteAttribute("uv"),k.index?k.toNonIndexed():k},m=(k,ue,ve,G,ne,le,T,V=f)=>{let J=new Et(ue-k,G-ve,le-ne);J.translate((k+ue)/2,(ve+G)/2,(ne+le)/2),V.push(v(J,T))},S=new It,E=new re(0,1,0),x=(k,ue,ve,G,ne=6,le=ve)=>{let T=new re(...k),V=new re(...ue).sub(T),J=V.length(),D=new Qe(le,ve,J,ne,1);D.applyQuaternion(S.setFromUnitVectors(E,V.normalize())),D.translate((k[0]+ue[0])/2,(k[1]+ue[1])/2,(k[2]+ue[2])/2),f.push(v(D,G))},N=(k,ue,ve,G,ne,le,T=Math.PI)=>{let V=document.createElement("canvas");V.width=512,V.height=Math.round(512*ue/k);let J=V.getContext("2d");ve(J,V.width,V.height);let D=new mn(V);D.colorSpace=At,D.anisotropy=4;let Y=new yt({map:D,roughness:.6});Y.onBeforeCompile=j=>e(j,t);let z=new Ye(new xt(k,ue),Y);z.rotation.y=T,z.position.set(G,ne,le),u.add(z)},R=(k,ue,ve,G,ne,le)=>{k.fillStyle=le,k.font=`700 ${ne}px Oswald`,k.textAlign="center",k.textBaseline="middle",k.fillText(ue,ve,G)};try{await document.fonts.load("700 40px Oswald")}catch{}let d=[],M=(k,ue,ve)=>d.push([k,ue,ve]),C="#6f777b",w=33.6,O=[],ie=[],te=[],ae=[],U=[],H=["#d9b98a","#cfa27a","#e0cba4","#c98f6c","#d8c3b0","#c7b08e","#dcae80"],$=(k,ue,ve,G,ne,le,T,V)=>{let J=new re(...k),D=new re(...ue).sub(J).cross(new re(...ve).sub(J)).normalize();for(let[Y,z]of[[k,G],[ue,ne],[ve,le]])O.push(...Y),ie.push(...z),te.push(T.r,T.g,T.b),ae.push(V),U.push(D.x,D.y,D.z)},B=(k,ue,ve,G,ne,le,T,V)=>{$(k,ue,ve,[0,0],[ne,0],[ne,le],T,V),$(k,ve,G,[0,0],[ne,le],[0,le],T,V)},Z=(k,ue,ve,G,ne,le=0)=>{let T=new qe(H[A()*H.length|0]).lerp(new qe("#a39c92"),.35).multiplyScalar(.4+.2*A()),V=1+Math.floor(A()*90),J=new qe("#a65a3c").lerp(new qe("#8a7566"),.35).multiplyScalar(.42+.25*A()),D=k+ve,Y=ue+G,z=le+ne;B([D,le,ue],[k,le,ue],[k,z,ue],[D,z,ue],ve,ne,T,V),B([k,le,ue],[k,le,Y],[k,z,Y],[k,z,ue],G,ne,T,V),B([D,le,Y],[D,le,ue],[D,z,ue],[D,z,Y],G,ne,T,V);let j=.5,he=1.1+G*.1,_=ue+G/2;if(B([D+j,z-.1,ue-j],[k-j,z-.1,ue-j],[k-j,z+he,_],[D+j,z+he,_],ve,1,J,-V),B([k-j,z-.1,Y+j],[D+j,z-.1,Y+j],[D+j,z+he,_],[k-j,z+he,_],ve,1,J,-V),$([k,z,ue],[k,z,Y],[k,z+he,_],[0,0],[0,0],[0,0],T,-.5),$([D,z,Y],[D,z,ue],[D,z+he,_],[0,0],[0,0],[0,0],T,-.5),A()<.7){let I=new qe("#b98d6e"),L=k+ve*(.2+.6*A());B([L+1.1,z,_-.3],[L,z,_-.3],[L,z+he+1.1,_-.3],[L+1.1,z+he+1.1,_-.3],1,1,I,-.5)}};for(let[k,ue,ve,G]of[[66,0,11.5,1],[86,2,16,1],[112,6,17,1],[146,13,16,1.15],[186,22,15,1.3]]){let ne=-k*1.55;for(;ne<k*1.55;){let le=(8+A()*9)*G;A()>.06&&Z(ne,k+A()*3,le-.05,12,ve*(.72+.5*A()),ue),ne+=le}}let X=new st;for(let[k,ue,ve]of[["position",O,3],["uv",ie,2],["color",te,3],["graine",ae,1],["normal",U,3]])X.setAttribute(k,new Je(new Float32Array(ue),ve));let oe=new yt({vertexColors:!0,roughness:.9});oe.onBeforeCompile=k=>{k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
attribute float graine;varying float gS;varying vec2 uF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gS=graine;uF=uv;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying float gS;varying vec2 uF;vec3 feu=vec3(0.);float hf(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float bo_(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*smoothstep(b+w,b-w,p);return q.x*q.y;}`).replace("#include <color_fragment>",`#include <color_fragment>
if(gS>0.){float gS=floor(gS+.5);vec2 u=uF/vec2(2.55,3.05),c=floor(u),f=u-c,w=max(fwidth(u)*.6,vec2(.004));float h=hf(c+gS),rz=step(c.y,.5);vec3 b=diffuseColor.rgb;b*=.86+.14*hf(c*.0+gS)+.10*sin(uF.x*.7+gS)*sin(uF.y*.5);
vec3 vo=hf(vec2(gS,3.))<.5?vec3(.25,.31,.30):(hf(vec2(gS,5.))<.5?vec3(.16,.22,.17):vec3(.42,.38,.33));
float fe=bo_(f,vec2(.31,.14),vec2(.69,.80),w),vg=bo_(f,vec2(.13,.13),vec2(.30,.81),w)+bo_(f,vec2(.70,.13),vec2(.87,.81),w),ca=bo_(f,vec2(.27,.09),vec2(.73,.85),w),cl=step(.72,h);
vec3 e=mix(b,b*1.18,ca);e=mix(e,mix(vec3(.035,.045,.055),vo,cl),fe);e=mix(e,vo*.9,vg);float li=step(.60,h)*step(h,.72)*fe;feu=vec3(1.,.58,.24)*li*.55;
float bd=smoothstep(.06,.0,abs(f.y-.985))*.5;e*=1.-bd*.45;vec3 rc=mix(b*.72,vec3(.05,.05,.05),bo_(fract(uF/vec2(3.8,3.05)),vec2(.14,.02),vec2(.86,.78),w));diffuseColor.rgb=mix(e,rc,rz);}
else if(gS<-.6){diffuseColor.rgb*=.80+.20*sin(uF.x*9.)*smoothstep(1.,.2,fwidth(uF.x)*6.);}`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),e(k,t),r(k,46e3)};let Q=new Ye(X,oe);l||u.add(Q);{let k=[],ue=[],G=j=>62*Math.exp(-Math.pow((j+70)/85,2))+36*Math.exp(-Math.pow((j-190)/120,2))+30*Math.exp(-Math.pow((j+330)/130,2))+5*Math.sin(j*.045)+2.6*Math.sin(j*.13+1)+14;for(let j=0;j<=120;j++){let he=-520+1040*j/120;k.push(he,-2,232,he,G(he)*.55,262,he,G(he),310)}for(let j=0;j<120;j++)for(let he=0;he<2;he++){let _=j*3+he;ue.push(_,_+1,_+3,_+3,_+1,_+4)}let ne=new st;ne.setAttribute("position",new Je(new Float32Array(k),3)),ne.setIndex(ue),ne.computeVertexNormals();let le=[];le.push(v(ne,"#5d6147"));let T=(j,he,_,I,L,W,K)=>m(j,he,_,I,L,W,K,le),V=-70,J=78;T(V-16,V+16,J-8,J+1,300,318,"#7d7263"),T(V-5,V+12,J,J+11,303,313,"#8f8474"),T(V-11,V-5,J,J+27,304,312,"#948977");let D=new Qe(.6,3.1,5,10);D.translate(V-8,J+29.5,308),le.push(v(D,"#c9b48c")),T(V-8.7,V-7.3,J+32,J+38,307.3,308.7,"#d9a441");let Y=new Vn(5.2,2);Y.scale(1,1.1,1),Y.translate(V+7,J+11,308),le.push(v(Y,"#a9a79c"));let z=new yt({vertexColors:!0,roughness:1,side:Ht});z.onBeforeCompile=j=>{e(j,t),r(j,12e4)},u.add(new Ye(Mt(le),z))}if(i==="a"){if(!c){let ue=new xt(420,32);ue.rotateX(-Math.PI/2),ue.translate(0,.012,50.2);let ve=new yt({map:s,roughness:.9});ve.onBeforeCompile=T=>{T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,wP.xz*.55).rgb,K2=texture2D(map,wP.xz*.037+.3).rgb;float z=wP.z,x=wP.x,w=fwidth(z)+.01;vec3 c=vec3(.060,.058,.057)*(.55+.9*K.r)*(.6+.8*K2.r);float tro=smoothstep(39.,39.+w,z)*1.;
c=mix(vec3(.19,.165,.14)*(.5+K.r)*(.6+.8*K2.r),c,tro);c=mix(c,vec3(.20,.175,.15)*(.5+K.r),smoothstep(56.,56.+w,z));float li=smoothstep(.07+w,.07,abs(z-47.5))*step(.45,fract(x/6.))+smoothstep(.06+w,.06,abs(z-39.6))+smoothstep(.06+w,.06,abs(z-55.4));c=mix(c,vec3(.5,.47,.42),clamp(li,0.,1.)*(.35+.7*K2.r)*step(39.2,z));diffuseColor.rgb=c;`),e(T,t),r(T,6e4)};let G=new Ye(ue,ve);if(u.add(G),m(-210,210,0,.14,38.8,39.05,"#8d8479"),m(-210,210,0,.14,55.95,56.2,"#8d8479"),!o){let T=[-11.2,-3.6];for(let[D,Y]of[[-80,T[0]-.3],[T[1]+.3,80]]){m(D,Y,0,.42,w-.14,w+.14,"#67625a");let z=Math.round((Y-D)/2.6);for(let W=0;W<=z;W++){let K=D+(Y-D)*W/z;x([K,.3,w],[K,2.9,w],.036,C,8),x([K,2.9,w],[K,3.25,w+.3],.024,C,5)}for(let W of[.5,1.7,2.86])x([D,W,w],[Y,W,w],.018,C,5);for(let W of[.25,.6,.95])x([D,2.9+.35*W,w+.3*W],[Y,2.9+.35*W,w+.3*W],.008,"#8d9397",4);let j=Y-D,he=new xt(j,2.4),_=he.attributes.uv;for(let W=0;W<_.count;W++)_.setXY(W,_.getX(W)*j,_.getY(W)*2.4);he.translate(0,1.68,0),he.translate((D+Y)/2,0,w);let I=new yt({color:"#8f989c",roughness:.5,transparent:!0,side:Ht,depthWrite:!1});I.onBeforeCompile=W=>{W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <color_fragment>","vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.085,w=fwidth(k);vec2 d=abs(fract(k)-.5);vec2 l=smoothstep(.5-.05-w,vec2(.5-.05)+w*.4,d)*min(vec2(1.),.10/max(w,vec2(.10))*1.15);diffuseColor.a=clamp(max(l.x,l.y)+.0*l.x,0.,1.)*.95;"),e(W,t)};let L=new Ye(he,I);L.renderOrder=20,u.add(L)}for(let D of T)m(D-.3,D+.3,0,3.1,w-.3,w+.3,"#6f675c"),m(D-.37,D+.37,3.1,3.24,w-.37,w+.37,"#7d7467");let V=T[0]+.35,J=T[1]-.35;for(let D of[.18,1.2,2.55])m(V,J,D-.05,D+.05,w-.04,w+.04,"#2f4d5e");for(let D of[V,(V+J)/2,J])m(D-.05,D+.05,.13,2.6,w-.04,w+.04,"#2f4d5e");for(let D=V+.16;D<J;D+=.16)x([D,.2,w],[D,2.55,w],.014,"#37596c",5);N(1.5,.9,(D,Y,z)=>{D.fillStyle="#e7e2d4",D.fillRect(0,0,Y,z),D.fillStyle="#8a2a1e",D.fillRect(0,0,Y,z*.34),R(D,"QUAI 3",Y/2,z*.18,80,"#f2ecdd"),R(D,"ACC\xC8S R\xC9SERV\xC9",Y/2,z*.55,64,"#23282c"),R(D,"AUX DOCKERS",Y/2,z*.82,64,"#23282c")},(V+J)/2+1.9,1.75,w-.06)}let ne=-1.6,le=36.2;m(ne,ne+2.8,0,.16,le,le+2.6,"#67625a"),m(ne+.08,ne+2.72,.16,1.05,le+.08,le+2.52,"#9c9686"),m(ne+.08,ne+2.72,2.25,2.55,le+.08,le+2.52,"#9c9686"),m(ne-.2,ne+3,2.55,2.68,le-.25,le+2.85,"#8a2a1e");for(let T of[ne+.08,ne+1.36,ne+2.62])m(T,T+.1,1.05,2.25,le+.08,le+.18,"#9c9686");m(ne+.14,ne+2.66,1.05,2.25,le+.12,le+2.48,"#1a1d1f",h),x([-3.2,0,37],[-3.2,1.05,37],.11,"#c9921f",10);for(let T=0;T<9;T++)x([-3.2-T*.75,1,37],[-3.95-T*.75,1,37],.045,T%2?"#a52a1c":"#e9e4d8",8);x([-9.9,0,37],[-9.9,.95,37],.05,C);for(let[T,V]of[[-24,39.6],[-13,39.6],[4,39.6],[17,39.6],[30,39.6],[-34,55.2],[-6,55.2],[22,55.2]]){let J=V<45?1:-1;x([T,0,V],[T,7.2,V],.085,"#3c4448",8,.05),x([T,7.1,V],[T,7.5,V+J*1.5],.04,"#3c4448",6),m(T-.14,T+.14,7.42,7.54,V+J*1.35,V+J*2,"#3c4448"),M(T,7.38,V+J*1.7)}}let k=(ue,ve,G)=>{x([ue,0,ve],[ue+.5,G*.72,ve],.2,"#4b3a2c",7,.13);for(let ne=0;ne<4;ne++){let le=ne*1.57+A();x([ue+.5,G*.68,ve],[ue+.5+Math.cos(le)*1.7,G*.9,ve+Math.sin(le)*1.5],.07,"#4b3a2c",5,.04)}for(let ne=0;ne<34;ne++){let le=.45+A()*.65,T=new Vn(le,1),V=T.attributes.position,J=T.attributes.normal;for(let z=0;z<V.count;z++){let j=Math.round(V.getX(z)/le*9),he=Math.round(V.getY(z)/le*9),_=Math.round(V.getZ(z)/le*9),I=.72+.5*Math.abs(Math.sin(j*1.7+he*3.1+_*2.3+ne)),L=Math.hypot(j,he,_)||1;V.setXYZ(z,V.getX(z)*I,V.getY(z)*I*.55,V.getZ(z)*I),J.setXYZ(z,j/L,he/L+.25,_/L)}let D=A()*6.28,Y=Math.sqrt(A())*2.9;T.translate(ue+.5+Math.cos(D)*Y,G*.95+A()*.75-Y*.13,ve+Math.sin(D)*Y),f.push(v(T,["#2b361f","#38442a","#434c2c","#323c22"][A()*4|0]))}};a||(k(-29,58.6,9),k(-17.5,59,10.5),k(8.5,58.7,9.6),k(13.5,60,8.4),k(29,58.8,10.2),k(-44,59,9),k(44,59,9.6))}else{let k=z=>new Promise((j,he)=>new Vt().load("quai/"+z+".webp?v=1",_=>{_.colorSpace=Ut,_.wrapS=qt,_.anisotropy=4,j(_)},0,he)),[ue,ve]=await Promise.all([k("mur"),k("mur_r")]),G=160,ne=4.6,le=[-11.4,-4.2],T=[];for(let[z,j,he]of[[-80,le[0],0],[le[1],80,0],[le[0],le[1],3.55]]){let _=new xt(j-z,ne-he);_.rotateY(Math.PI);let I=_.attributes.uv;_.translate((z+j)/2,(ne+he)/2,w);for(let L=0;L<I.count;L++)I.setXY(L,(-_.attributes.position.getX(L)+80)/18,_.attributes.position.getY(L)/ne);T.push(_)}let V=(z,j,he,_)=>{let I=new Et(j-z,he,.3+w-_);I.translate((z+j)/2,he/2,(_+w+.3)/2);let L=I.attributes.uv,W=I.attributes.position;for(let K=0;K<L.count;K++)L.setXY(K,(W.getX(K)+W.getZ(K)*.6+z*2.7)/18,Math.min(.935,W.getY(K)/ne));T.push(I)};for(let z=-77;z<80;z+=7.6){let j=z+.6;j>le[0]-.9&&j<le[1]+.9||V(j-.32,j+.32,4.6,w-.22)}for(let z of le)V(z-.32,z+.32,4.95,w-.26);let J=new yt({map:ue,normalMap:ve,normalScale:new Pe(1,1),roughness:.92});J.onBeforeCompile=z=>{z.uniforms.gra={value:s},z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(gra,wP.xy*.9).rgb;float ba=smoothstep(1.27,1.25,wP.y);vec3 c=mix(vec3(.30,.245,.18),vec3(.165,.072,.045),K.b);c=mix(c,vec3(.215,.19,.155),ba);if(wP.y>4.36)c=vec3(.21,.195,.17);c*=(.38+1.24*K.g)*(.78+.44*K2.r);c=mix(c,vec3(.055,.048,.038),K.r*.85);c*=.72+.28*smoothstep(0.,.5,wP.y);diffuseColor.rgb=c;"),e(z,t)};let D=new Ye(Mt(T),J);u.add(D),m(-80,80,4.6,4.74,w-.12,w+.5,"#6e6658");for(let z=0;z<18;z++){let j=le[0]+.32+z*(le[1]-le[0]-.64)/18,he=j+(le[1]-le[0]-.64)/18;m(j+.012,he-.012,.08,3.5,w+(z%2?.1:.13),w+.2,"#2c5a63")}for(let z of[.35,1.8,3.3])m(le[0]+.32,le[1]-.32,z-.07,z+.07,w+.03,w+.14,"#264d55");m((le[0]+le[1])/2-.04,(le[0]+le[1])/2+.04,.08,3.5,w,w+.14,"#1e3d44"),x([(le[0]+le[1])/2-.5,1.3,w-.02],[(le[0]+le[1])/2+.5,1.3,w-.02],.03,"#1b1d1f"),N(2.5,.8,(z,j,he)=>{z.fillStyle="#8a2a1e",z.fillRect(0,0,j,he),R(z,"QUAI 3",j/2,he*.53,120,"#f0e8d6")},(le[0]+le[1])/2,4.08,w-.03);for(let z of[-16.5,-1.2,6.4,14,21.6]){x([z,3.75,w],[z,3.95,w-.55],.025,"#24282a");let j=new Qe(.06,.24,.2,14);j.translate(z,3.86,w-.6),f.push(v(j,"#24404a")),M(z,3.76,w-.6)}x([10.9,0,w-.09],[10.9,4.5,w-.09],.06,"#5d4a3a",8),x([-19,0,w-.09],[-19,4.5,w-.09],.06,"#5d4a3a",8);let Y=(z,j,he)=>{for(let _=0;_<he;_++){let I=_*.15,L=(A()-.5)*.08;for(let W=0;W<6;W++)m(z+L+W*.205,z+L+W*.205+.15,I+.12,I+.145,j,j+.8,"#8a6a45");for(let W of[0,.36,.7])m(z+L,z+L+1.18,I+.02,I+.12,j+W,j+W+.09,"#6f5435")}};Y(2.2,32.55,7),Y(3.6,32.5,4)}let ce=n.clone();ce.onBeforeCompile=n.onBeforeCompile;let q=new Ye(Mt(f.length?f:[v(new Et(.01,.01,.01),"#000")]),ce);if(q.castShadow=q.receiveShadow=!0,u.add(q),h.length){let k=new yt({color:"#0c1114",roughness:.12,emissive:"#ffb060",emissiveIntensity:.05});k.onBeforeCompile=ue=>e(ue,t),u.add(new Ye(Mt(h),k))}if(d.length){let k=d.map(([ue,ve,G])=>{let ne=new Vn(i==="a"?.16:.1,1);return ne.scale(1,.45,1),ne.translate(ue,ve,G),v((ne.index,ne),"#ffffff")});u.add(new Ye(Mt(k),new Xt({color:new qe(6,3.6,1.5)})))}return u.children.forEach(k=>{k.material.isMeshStandardMaterial&&k!==Q&&(k.receiveShadow=!0)}),Q.renderOrder=2,u}var ut=33.6,Nn=[-11.2,-3.6];async function Df({leger:i,cube:e,usure:t,grain:n}){let r=new bt,s=[],o=[],c=new qe,a=5,l=()=>(a=a*16807%2147483647)/2147483647,u=(B,Z,X=0)=>{let oe=B.attributes.position.count,Q=new Float32Array(oe*4);c.set(Z);for(let ce=0;ce<oe;ce++)Q.set([c.r,c.g,c.b,X],ce*4);return B.setAttribute("peint",new Je(Q,4)),B.deleteAttribute("uv"),B.index?B.toNonIndexed():B},f=(B,Z,X,oe,Q,ce,q,k=0)=>{let ue=new Et(Z-B,oe-X,ce-Q);ue.translate((B+Z)/2,(X+oe)/2,(Q+ce)/2),s.push(u(ue,q,k))},h=new It,p=new re(0,1,0),g=(B,Z,X,oe,Q=6,ce=0)=>{let q=new re(...B),k=new re(...Z).sub(q),ue=k.length(),ve=new Qe(X,X,ue,Q,1);ve.applyQuaternion(h.setFromUnitVectors(p,k.normalize())),ve.translate((B[0]+Z[0])/2,(B[1]+Z[1])/2,(B[2]+Z[2])/2),s.push(u(ve,oe,ce))},A=B=>new Promise((Z,X)=>new Vt().load("quai/"+B+".webp?v=1",oe=>{oe.colorSpace=Ut,oe.wrapS=qt,oe.anisotropy=4,Z(oe)},0,X)),[v,m]=await Promise.all([A("mur"),A("mur_r")]),S=(B,Z,X,oe,Q,ce,q,k=0,ue=.018)=>{let ve=Z-B,G=oe-X,ne=ce-Q,le=[],T=[],V=[],J=(he,_,I,L,W,K,P)=>{let xe=le.length/3;for(let[Ce,_e]of[[0,0],[1,0],[1,1],[0,1]])le.push(he[0]+_[0]*L*Ce+I[0]*W*_e,he[1]+_[1]*L*Ce+I[1]*W*_e,he[2]+_[2]*L*Ce+I[2]*W*_e),T.push(K+L*Ce/18,P+W*_e/4.6);V.push(xe,xe+1,xe+2,xe,xe+2,xe+3)},D=k*.42/4.6+5e-4,Y=ue;J([Z-Y,X,Q],[-1,0,0],[0,1,0],ve-2*Y,G-Y,q,D),J([B+Y,X,ce],[1,0,0],[0,1,0],ve-2*Y,G-Y,q+.21,D),J([B,X,Q+Y],[0,0,1],[0,1,0],ne-2*Y,G-Y,q+.37,D),J([Z,X,ce-Y],[0,0,-1],[0,1,0],ne-2*Y,G-Y,q+.55,D),J([Z-Y,oe,Q+Y],[-1,0,0],[0,0,1],ve-2*Y,ne-2*Y,q+.1,D+.006);let z=(he,_,I,L)=>{let W=le.length/3;for(let K of[he,_,I,L])le.push(...K),T.push(q+(K[0]+K[2])/18,D+Math.min(.08,(K[1]-X)/4.6));V.push(W,W+1,W+2,W,W+2,W+3)};z([Z-Y,oe-Y,Q],[B+Y,oe-Y,Q],[B+Y,oe,Q+Y],[Z-Y,oe,Q+Y]),z([B+Y,X,Q],[B,X,Q+Y],[B,oe-Y,Q+Y],[B+Y,oe-Y,Q]),z([Z,X,Q+Y],[Z-Y,X,Q],[Z-Y,oe-Y,Q],[Z,oe-Y,Q+Y]),z([B,oe-Y,ce-Y],[B,oe-Y,Q+Y],[B+Y,oe,Q+Y],[B+Y,oe,ce-Y]),z([Z,oe-Y,Q+Y],[Z,oe-Y,ce-Y],[Z-Y,oe,ce-Y],[Z-Y,oe,Q+Y]);let j=new st;j.setAttribute("position",new Je(new Float32Array(le),3)),j.setAttribute("uv",new Je(new Float32Array(T),2)),j.setIndex(V),j.computeVertexNormals(),o.push(j)},E=new yt({map:v,normalMap:m,normalScale:new Pe(1.2,1.2),side:Ht,roughness:.94});E.onBeforeCompile=B=>{B.uniforms.gra={value:n},B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb;vec2 g=vec2(wP.x+wP.z*.7,wP.y+wP.z*.3);vec3 A=texture2D(gra,g*1.4).rgb,B=texture2D(gra,g*.21+.3).rgb;vec3 c=mix(vec3(.165,.150,.128),vec3(.125,.118,.108),B.r);c*=(.30+1.4*K.g)*(.55+.9*A.r);
float bas=smoothstep(.55,.0,wP.y+.25*(B.r-.5)),hau=smoothstep(.15,.75,B.g*.5+A.r*.5);c=mix(c,c*vec3(.34,.33,.27),bas*.85);c=mix(c,vec3(.050,.056,.026)*(.5+A.r),bas*smoothstep(.45,.7,B.r)*.7);c=mix(c,c*.55,K.r*.5);diffuseColor.rgb=c;`),i(B,e)};let x=[[Nn[0]-.62,Nn[0]],[Nn[1],Nn[1]+.62]];x.forEach(([B,Z],X)=>{f(B+.02,Z-.02,.3,3.2,ut-.292,ut+.292,"#2e2a24"),S(B-.06,Z+.06,0,.34,ut-.38,ut+.38,.11+X*.3,0,.03);{let oe=X?[.44,.36,.41,.35,.45,.38,.41]:[.38,.45,.36,.43,.37,.44,.37],Q=.34;oe.forEach((ce,q)=>{let k=()=>l()*.018;S(B+k(),Z-k(),Q,Q+ce-.004-l()*.006,ut-.31+k(),ut+.31-k(),.07+q*.173+X*.41,q%3,.012+l()*.022),Q+=ce})}S(B-.09,Z+.09,3.14,3.27,ut-.41,ut+.41,.5+X*.2,1,.03),S(B+.03,Z-.03,3.27,3.36,ut-.28,ut+.28,.8+X*.1,2,.04)});let N=[[-46,x[0][0]],[x[1][1],46]];for(let[B,Z]of N){f(B,Z,.02,.45,ut-.13,ut+.13,"#2e2a24");let X=Math.round((Z-B)/1.5);for(let Q=0;Q<X;Q++){let ce=B+(Z-B)*Q/X;S(ce+.003,ce+(Z-B)/X-.003,0,.36,ut-.15+(l()-.5)*.008,ut+.15,l()*4,l()*3|0,.014)}let oe=Math.round((Z-B)/1.1);for(let Q=0;Q<oe;Q++){let ce=B+(Z-B)*Q/oe;S(ce+.003,ce+(Z-B)/oe-.003,.36,.47,ut-.2+(l()-.5)*.008,ut+.2,l()*4,l()*3|0,.022)}}let R=new Ye(Mt(o),E);r.add(R);let d="#59626a",M="#043650",C="#14181a",w=(B,Z)=>{let X=new xt(Z-B,2.42,Math.ceil((Z-B)/.65),4),oe=X.attributes.position,Q=X.attributes.uv,ce=Z-B;for(let q=0;q<oe.count;q++){let k=oe.getX(q)+(B+Z)/2,ue=oe.getY(q)+1.7,ve=k*1.31%1,G=Math.sin(Math.PI*(ue-.49)/2.42)*(.035+.03*Math.sin(k*.83)+.02*Math.sin(k*2.1));Q.setXY(q,k,ue+.012*Math.sin(k*1.3)),oe.setXYZ(q,k,ue,ut+G)}return X.computeVertexNormals(),X},O=[];for(let[B,Z]of N){let X=Math.round((Z-B)/2.6),oe=(Z-B-.1)/X;for(let Q=0;Q<=X;Q++){let ce=B+.05+oe*Q,q=(l()-.5)*.02;g([ce,.44,ut-.02],[ce+q,2.93,ut-.02],.032,d,10),g([ce+q,2.92,ut-.02],[ce+q,3.28,ut-.3],.02,d,8);let k=new Bt(.034,10,6);k.translate(ce+q,2.935,ut-.02),s.push(u(k,d)),f(ce-.07,ce+.07,.47,.485,ut-.1,ut+.08,d);for(let ue of[.62,1.15,1.7,2.25,2.8])f(ce-.037,ce+.037,ue-.012,ue+.012,ut-.057,ut+.02,"#747d84");Q%4===2&&g([ce,2.5,ut],[ce+1.05,.5,ut+.02],.02,d,8)}for(let Q of[.56,1.7,2.86])g([B,Q,ut+.012],[Z,Q,ut+.012],.0065,"#7c858b",5);for(let Q of[.18,.58,.98]){let ce=2.92+.36*Q,q=ut-.02-.28*Q;for(let k=0;k<X;k++){let ue=B+.05+oe*k;for(let ve=0;ve<4;ve++){let G=ne=>-.2*ne*(1-ne);g([ue+oe*ve/4,ce+G(ve/4),q],[ue+oe*(ve+1)/4,ce+G((ve+1)/4),q],.0045,"#6a7076",4)}if(Math.abs(ue)<24)for(let ve=0;ve<12;ve++){let G=(ve+.5)/12,ne=ue+oe*G,le=ce-.05*4*G*(1-G);g([ne-.018,le-.022,q],[ne+.018,le+.022,q],.0028,"#6a7076",3),g([ne+.016,le-.018,q-.014],[ne-.016,le+.018,q+.014],.0028,"#6a7076",3)}}}O.push(w(B+.02,Z-.02))}let ie=new yt({color:"#656e75",roughness:.5,transparent:!0,side:Ht,depthWrite:!1});ie.onBeforeCompile=B=>{B.uniforms.usu={value:t},B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;uniform sampler2D usu;`).replace("#include <color_fragment>",`// fil losange de 5 cm : deux brins qui passent l'un sur l'autre ; au loin il devient un simple voile
vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.0735,w=max(fwidth(k),vec2(1e-4));vec2 c=abs(fract(k)-.5);float e=.040;vec2 l=clamp((e-(.5-c))/w+.5,0.,1.)*min(vec2(1.),1.);vec2 loin=vec2(2.*e);l=mix(l,loin,smoothstep(.30,.75,w));float a=1.-(1.-l.x)*(1.-l.y);if(a<.01)discard;
vec3 R=texture2D(usu,uG*vec2(.05,.16)).rgb;vec2 s=(fract(k)-.5);float cr=clamp(1.-(.5-max(c.x,c.y))/e,0.,1.);diffuseColor.rgb*=mix(1.,.45+.9*cr,1.-smoothstep(.2,.5,w.x));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.045,.020),clamp(R.r*1.1+smoothstep(.95,.55,uG.y)*.5*R.g,0.,1.));diffuseColor.a=a;`),i(B,e)};let te=new Ye(Mt(O),ie);te.renderOrder=20,r.add(te);{let B=Nn[0]+.06,Z=Nn[1]-.06,X=ut-.02,oe=.16,Q=2.72;f(B-7,Z,0,.022,X-.03,X+.03,"#3a3330"),f(B,Z,oe,oe+.14,X-.05,X+.05,M,1),f(B,Z,Q-.08,Q,X-.04,X+.04,M,1),f(B,Z,1.18,1.24,X-.03,X+.03,M,1);for(let q of[B,B+(Z-B)/3,B+(Z-B)*2/3,Z-.08])f(q,q+.08,oe+.14,Q-.08,X-.04,X+.04,M,1);let ce=Math.round((Z-B)/.125);for(let q=1;q<ce;q++){let k=B+.04+(Z-B-.08)*q/ce;f(k-.011,k+.011,oe+.14,Q+.17,X-.011,X+.011,M,1);let ue=new Qe(.001,.0165,.08,4);ue.rotateY(Math.PI/4),ue.translate(k,Q+.21,X),s.push(u(ue,M,1))}for(let q=0;q<3;q++){let k=B+(Z-B)*q/3+.08,ue=B+(Z-B)*(q+1)/3;g([k,oe+.14,X+.035],[ue,1.18,X+.035],.014,M,6,1)}for(let q of[B+.9,Z-.9]){let k=new Qe(.085,.085,.05,20);k.rotateX(Math.PI/2),k.translate(q,.105,X),s.push(u(k,C)),f(q-.13,q+.13,.13,.2,X-.045,X+.045,M,1)}f(Z-.3,Z-.06,1.02,1.4,X-.07,X+.07,"#20282c",1),g([Z-.2,1.28,X-.07],[Z-.2,1.28,X-.13],.011,"#8a8f92",8),g([Z-.2,1.28,X-.125],[Z-.33,1.28,X-.125],.011,"#8a8f92",8);for(let q of[2.45])f(Nn[1]-.02,Nn[1]+0,q-.2,q+.2,X-.1,X+.1,d);for(let[q,k]of x){let ue=(q+k)/2;g([ue,2.62,ut-.31],[ue,2.62,ut-.47],.016,C,8),f(ue-.03,ue+.03,2.54,2.7,ut-.325,ut-.305,C);let ve=new Qe(.03,.15,.11,18);ve.translate(ue,2.66,ut-.5),s.push(u(ve,C))}}let ae=new yt({roughness:.5});ae.onBeforeCompile=B=>{B.uniforms.usu={value:t},B.uniforms.gra={value:n},B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>",`vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,B=texture2D(gra,u*.43+.2).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.8+.4*A.r);
float ec=smoothstep(.60,.66,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y)),ha=smoothstep(.53,.60,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y));vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r)*(.7+.6*B.g);c=mix(c,c*1.5+.03,(ha-ec)*vC.a*.8);float r=mix(smoothstep(.35,.9,R.r+.35*smoothstep(.8,.1,wP.y)*A.r)*.75,ec,vC.a);c=mix(c,ro,r);rgM=mix(mix(.48,.85,vC.a)+.2*(A.r-.5),.93,r);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(B,e)};let U=new Ye(Mt(s),ae);r.add(U);try{await document.fonts.load("700 40px Oswald")}catch{}let H=(B,Z,X,oe,Q,ce)=>{let q=document.createElement("canvas");q.width=640,q.height=Math.round(640*Z/B);let k=q.getContext("2d"),ue=q.width,ve=q.height;ce(k,ue,ve);let G=3,ne=()=>(G=G*16807%2147483647)/2147483647;for(let J=0;J<46;J++){let D=ne()*ue,Y=20+ne()*ve*.5,z=k.createLinearGradient(0,0,0,Y);z.addColorStop(0,`rgba(60,38,22,${.05+.14*ne()})`),z.addColorStop(1,"rgba(60,38,22,0)"),k.save(),k.translate(D,ne()<.6?0:ne()*ve*.6),k.fillStyle=z,k.fillRect(0,0,1+ne()*5,Y),k.restore()}for(let[J,D]of[[22,22],[ue-22,22],[22,ve-22],[ue-22,ve-22]]){let Y=k.createRadialGradient(J,D+4,3,J,D+6,26);Y.addColorStop(0,"rgba(74,30,12,.95)"),Y.addColorStop(1,"rgba(74,30,12,0)"),k.fillStyle=Y,k.fillRect(J-28,D-22,56,60),k.fillStyle="#4a4f52",k.beginPath(),k.arc(J,D,8,0,7),k.fill()}for(let J=0;J<9;J++){let D=ne()<.5?ne()*14:ue-ne()*14,Y=ne()*ve;k.fillStyle="#3b2115",k.beginPath(),k.ellipse(D,Y,3+ne()*9,2+ne()*7,ne()*3,0,7),k.fill()}let le=new mn(q);le.colorSpace=At,le.anisotropy=8;let T=new yt({map:le,color:"#8c8c8c",roughness:.8});T.onBeforeCompile=J=>i(J,e);let V=new Ye(new xt(B,Z),T);V.rotation.y=Math.PI,V.position.set(X,oe,Q),V.receiveShadow=!0,r.add(V)},$=(B,Z,X,oe,Q,ce,q=2)=>{B.fillStyle=ce,B.font=`700 ${Q}px Oswald`,B.letterSpacing=q+"px",B.textAlign="center",B.textBaseline="middle",B.fillText(Z,X+q/2,oe)};H(1.35,.9,(Nn[0]+Nn[1])/2,1.82,ut-.075,(B,Z,X)=>{B.fillStyle="#d9d3c2",B.fillRect(0,0,Z,X),B.fillStyle="#7c2018",B.fillRect(0,0,Z,X*.4),B.strokeStyle="#22282c",B.lineWidth=7,B.strokeRect(9,9,Z-18,X-18),$(B,"QUAI 3",Z/2,X*.22,128,"#ece5d3",6),$(B,"ACC\xC8S R\xC9SERV\xC9",Z/2,X*.56,70,"#22282c",3),$(B,"AUX DOCKERS",Z/2,X*.79,70,"#22282c",3)}),H(.46,.46,x[1][0]+.31,1.72,ut-.322,(B,Z,X)=>{B.fillStyle="#b7862a",B.fillRect(0,0,Z,X),B.strokeStyle="#1c1e1f",B.lineWidth=18,B.strokeRect(20,20,Z-40,X-40),$(B,"DANGER",Z/2,X*.27,128,"#1c1e1f",4),$(B,"ENGINS EN",Z/2,X*.55,92,"#1c1e1f",3),$(B,"MAN\u0152UVRE",Z/2,X*.76,92,"#1c1e1f",3)});{let B=x.map(([Z,X])=>{let oe=new Bt(.052,12,8);return oe.translate((Z+X)/2,2.575,ut-.5),oe});r.add(new Ye(Mt(B),new Xt({color:new qe(7,4.2,1.8)})))}{let B=new xt(92,.9);B.rotateX(-Math.PI/2),B.translate(0,.012,ut-.42);let Z=new Xt({color:"#0c0906",transparent:!0,depthWrite:!1});Z.onBeforeCompile=oe=>{oe.vertexShader=oe.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),oe.fragmentShader=oe.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <color_fragment>",`float d=${(ut-.15).toFixed(2)}-wP.z;diffuseColor.a=.62*exp(-max(d,0.)*7.)*mix(1.,.25,step(${Nn[0].toFixed(2)},wP.x)*step(wP.x,${Nn[1].toFixed(2)}));`)};let X=new Ye(B,Z);X.renderOrder=12,r.add(X)}return R.castShadow=R.receiveShadow=U.castShadow=U.receiveShadow=te.receiveShadow=!0,r}var dc=[[-45.5,1],[-29.5,1],[-13.5,1],[2.5,1],[18.5,1],[34.5,1],[-37.5,-1],[-21.5,-1],[-5.5,-1],[10.5,-1],[26.5,-1],[42.5,-1]],pc=33.75,Sx=38.9,ii=39.2,$r=55.4,mc=6.9,Nf=i=>i>0?38.35:56.15,Uf=1.75;async function Ff({leger:i,cube:e,brume:t,usure:n,grain:r}){let s=new bt,o=[],c=[],a=new qe,l=17,u=()=>(l=l*16807%2147483647)/2147483647,f=(U,H,$=0)=>{let B=U.attributes.position.count,Z=new Float32Array(B*4);a.set(H);for(let X=0;X<B;X++)Z.set([a.r,a.g,a.b,$],X*4);return U.setAttribute("peint",new Je(Z,4)),U.deleteAttribute("uv"),U.index?U.toNonIndexed():U},h=(U,H,$,B,Z,X,oe,Q=0,ce=o)=>{let q=new Et(H-U,B-$,X-Z);q.translate((U+H)/2,($+B)/2,(Z+X)/2),ce.push(f(q,oe,Q))},p=new It,g=new re(0,1,0),A=(U,H,$,B,Z=8,X=0,oe=$)=>{let Q=new re(...U),ce=new re(...H).sub(Q),q=ce.length(),k=new Qe(oe,$,q,Z,1);k.applyQuaternion(p.setFromUnitVectors(g,ce.normalize())),k.translate((U[0]+H[0])/2,(U[1]+H[1])/2,(U[2]+H[2])/2),o.push(f(k,B,X))},v=await new Promise((U,H)=>new Vt().load("quai/route.webp?v=1",$=>{$.colorSpace=Ut,$.wrapS=$.wrapT=qt,$.anisotropy=4,U($)},0,H)),m=new xt(900,110);m.rotateX(-Math.PI/2),m.translate(0,0,pc+55);let S=new yt({map:r,roughness:.9});S.onBeforeCompile=U=>{U.uniforms.rou={value:v},U.uniforms.lam={value:dc.map(([H,$])=>new Pe(H,Nf($)+$*Uf))},U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D rou;uniform vec2 lam[${dc.length}];float rgS;vec3 nS;float hr(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`float x=wP.x,z=wP.z,D=length(vViewPosition),pr=1.-smoothstep(16.,34.,D);vec2 w=fwidth(wP.xz)+.002;
vec3 A=texture2D(map,wP.xz*.9).rgb,B=texture2D(map,wP.xz*.083+.3).rgb,R=texture2D(rou,wP.xz/14.).rgb,R2=texture2D(rou,wP.xz/53.+.37).rgb;A=mix(vec3(.5),A,pr);
float ro=smoothstep(${ii.toFixed(2)},${ii.toFixed(2)}+w.y,z)*smoothstep(${$r.toFixed(2)}+w.y,${$r.toFixed(2)},z),en=smoothstep(.06,-.06,abs(x+7.4)-4.2)*step(z,${ii.toFixed(2)});
// chaussee : enrobe use, plus clair dans les traces de roues, fissures et joints de goudron
float zc=z-${((ii+$r)/2).toFixed(2)},vo=abs(abs(zc)-3.9),pn=exp(-pow((vo-.85)/.34,2.));vec3 c=vec3(.040,.039,.040)*(.45+1.1*R.r)*(.62+.76*A.r)*(.75+.5*R2.r);c=mix(c,c*1.45+.006,pn*.55);c*=1.-.30*exp(-vo*vo*6.)*R2.r;
float gou=R.g,fis=R.b*pr;c=mix(c,vec3(.010),gou*.85);c*=1.-.72*fis;float rg=mix(.90,.52,gou);
// caniveau sale et marquages uses
float cnv=exp(-max(0.,z-${ii.toFixed(2)})*3.2)+exp(-max(0.,${$r.toFixed(2)}-z)*3.2);c=mix(c,vec3(.048,.040,.030)*(.5+A.r),clamp(cnv,0.,1.)*.7);
#define TR(a,l,e) (smoothstep((l)+(e),(l)-(e),abs(a)))
float ma=TR(zc,.06,w.y*.6)*TR(abs(fract(x/9.)-.5)*9.,1.5,w.x)+TR(abs(zc)-7.35,.055,w.y*.6);float pas=step(3.3,x)*step(x,7.9);ma=mix(ma,TR(abs(fract((zc+.05)/1.)-.5)*1.,.25,w.y*.6)*step(abs(zc),7.),pas);
float us=smoothstep(.30,.62,A.r*.45+B.r*.35+R.r*.25-.22*pn+.06);c=mix(c,vec3(.34,.325,.29)*(.65+.6*A.r),clamp(ma,0.,1.)*us*(1.-.6*gou)*(1.-.5*fis));
// trottoir : dalles de beton 1,2 m x 0,9 m, joints, entree d'engins en enrobe
vec2 d=vec2(x/1.2+.5*mod(floor(z/.9),2.),z/.9),f=(abs(fract(d)-.5)-.5)*vec2(1.2,.9);vec2 jw=w*.7;float jo=max(smoothstep(-.011-jw.x,-.006,f.x)*min(1.,.02/w.x),smoothstep(-.011-jw.y,-.006,f.y)*min(1.,.02/w.y));float hd=hr(floor(d)+3.);
vec3 t=vec3(.135,.125,.110)*(.72+.42*hd)*(.55+.9*A.r)*(.70+.6*B.r);t=mix(t,t*.5,smoothstep(.56,.72,B.r*.6+R2.r*.4)*.6);t=mix(t,vec3(.022,.021,.014)*(.6+A.r),jo*.9);t*=1.-.45*R.b*pr*step(.7,hd);t=mix(t,vec3(.040,.046,.020)*(.5+A.r),smoothstep(.55,.0,z-${pc.toFixed(2)}+.5*(B.r-.5))*.8);
vec3 e=vec3(.046,.044,.043)*(.6+.8*A.r)*(.6+.8*R.r);e=mix(e,vec3(.30,.20,.05)*(.5+A.r),step(.5,fract((x+z)*.55))*smoothstep(1.,.9,(z-${(pc+.35).toFixed(2)})*1.9)*step(${(pc+.35).toFixed(2)},z)*us*.8);t=mix(t,e,en);
c=mix(t,c,ro);rgS=mix(.93,rg,ro);vec2 n=(A.gb-.5)*mix(.9,1.5,ro)*pr;n.y+=0.;nS=normalize(vec3(n.y,1.,n.x));diffuseColor.rgb=c;vec3 lu=vec3(0.);for(int i=0;i<${dc.length};i++){vec2 k=wP.xz-lam[i];float r2=dot(k,k);if(r2<90.)lu+=vec3(1.,.55,.22)*pow(${(mc*mc).toFixed(1)}/(r2+${(mc*mc).toFixed(1)}),2.)*(1.-r2/90.);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgS;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nS,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*lu*1.1;"),i(U,e),t(U,6e4)};let E=new Ye(m,S);s.add(E);let x="#4f4a42",N=(U,H)=>{for(let $=-90;$<90;$+=1){let B=U<45&&$>-12&&$<-3,Z=B?.035:.15;if(Math.abs($)>46&&$%2)continue;let X=Math.abs($)>46?2:1;h($+.004,$+X-.004,-.02,Z+(u()-.5)*.008,U+(u()-.5)*.012,H,a.set(x).multiplyScalar(.8+.4*u()).getStyle())}};N(Sx,ii),N($r,$r+.3);let R=(U,H,$)=>{let B=new Qe($,$,.012,28);B.translate(U,.004,H),o.push(f(B,"#1b1c1d"));let Z=new Qe($*.82,$*.82,.004,28);Z.translate(U,.012,H),o.push(f(Z,"#2c2e2f"));for(let X=-3;X<4;X++)h(U-$*.72,U+$*.72,.012,.018,H+X*$*.2-.012,H+X*$*.2+.012,"#1a1b1c")};R(-1.4,43.2,.36),R(12.2,50.8,.36),R(-17,45,.36);for(let U of[-2.2,15.5,-20.5]){h(U,U+.75,0,.01,ii+.02,ii+.4,"#151617");for(let H=0;H<9;H++)h(U+.04+H*.08,U+.065+H*.08,.008,.02,ii+.05,ii+.37,"#2e3031")}let d="#1d3a36",M=[],C=[];dc.forEach(([U,H])=>{let $=Nf(H),B=0;A([U,B,$],[U,B+.14,$],.17,d,14,1,.15),A([U,.14,$],[U,1.1,$],.105,d,14,1,.098),A([U,1.1,$],[U,1.16,$],.115,d,14,1,.1),A([U,1.16,$],[U,6.2,$],.078,d,12,1,.05);for(let k of[2.9,6.1])A([U,k,$],[U,k+.05,$],.082,d,12,1);h(U-.055,U+.055,.42,.78,$-.108*H-.012,$-.108*H+.012,"#16302c",1);let Z=new Ln([[0,6.15],[.02,6.75],[.28,7.22],[.85,7.38],[1.45,7.28]].map(([k,ue])=>new re(U,ue,$+H*k))),X=new mi(Z,18,.036,8);o.push(f(X,d,1)),A([U,6.45,$+H*.03],[U,7.24,$+H*.62],.014,d,6,1);let oe=$+H*Uf,Q=new Qe(.07,.23,.2,18);Q.scale(.9,1,1.35),Q.translate(U,7.24,oe),o.push(f(Q,d,1));let ce=new Qe(.24,.24,.03,18);ce.scale(.9,1,1.35),ce.translate(U,7.13,oe),o.push(f(ce,"#12211f",1));let q=new Bt(.17,16,8);q.scale(.9,.42,1.35),q.translate(U,7.11,oe),C.push(q),M.push([U,7.08,oe])});{let Z="#625c4d",X="#0a3a52";h(-1.9-.12,.9+.12,0,.13,35-.12,37.3+.12,"#57524a"),h(-1.9,.9,.13,1.02,35,37.3,Z,1),h(-1.9-.02,.9+.02,1,1.06,35-.03,37.3+.03,"#6e6858",1),h(-1.9-.015,.9+.015,.13,.36,35-.015,37.3+.015,X,1);for(let Q of[-1.9,(-1.9+.9)/2-.035,.9-.07])for(let ce of[35,37.3-.07])h(Q,Q+.07,1.06,2.3,ce,ce+.07,Z,1);for(let Q of[-1.9,.9-.07])h(Q,Q+.07,1.06,2.3,(35+37.3)/2-.035,(35+37.3)/2+.035,Z,1);h(-1.9,.9,2.22,2.42,35,37.3,Z,1),h(-1.9-.32,.9+.32,2.42,2.5,35-.34,37.3+.3,X,1),h(-1.9-.26,.9+.26,2.5,2.56,35-.28,37.3+.24,"#4b4a45");for(let Q=0;Q<14;Q++)h(-1.9-.25+Q*.245,-1.9-.2+Q*.245,2.56,2.585,35-.28,37.3+.24,"#55534d");A([.9+.03,2.42,35-.04],[.9+.03,.15,35-.04],.028,"#4d5558"),h(-1.9+.35,-1.9+1,2.58,2.9,37.3-.9,37.3-.35,"#77776f"),h(-1.9+.02,.9-.02,1.03,2.24,37.3-.06,37.3-.04,"#6b6350"),h(-1.9+.08,.9-.08,1,1.05,35+.1,35+.62,"#4a3524"),h(-1.9+.5,-1.9+.92,1.05,1.36,35+.3,35+.34,"#15181a"),h(-1.9+.68,-1.9+.74,1.05,1.1,35+.28,35+.4,"#15181a"),h(.9-1,.9-.45,1.35,1.95,37.3-.075,37.3-.06,"#a8a08a"),h(-1.9+1.4,-1.9+1.85,1.02,1.62,35+1.3,35+1.36,"#3a2018");for(let[Q,ce,q,k]of[[-1.9+.07,.9-.07,35+.03,35+.036],[-1.9+.07,.9-.07,37.3-.036,37.3-.03]])h(Q,ce,1.06,2.22,q,k,"#ffffff",0,c);for(let Q of[-1.9+.03,.9-.036])h(Q,Q+.006,1.06,2.22,35+.07,37.3-.07,"#ffffff",0,c);let oe=new Bt(.07,10,6);oe.scale(1.6,.5,1),oe.translate((-1.9+.9)/2,2.18,(35+37.3)/2),C.push(oe)}{h(-2.75-.19,-2.75+.19,0,.05,37.9-.19,37.9+.19,"#2b2e30"),h(-2.75-.15,-2.75+.15,.05,1.02,37.9-.13,37.9+.13,"#a3640e",1),h(-2.75-.17,-2.75+.17,1.02,1.06,37.9-.15,37.9+.15,"#1f2223"),h(-2.75-.11,-2.75+.11,.62,.8,37.9-.136,37.9-.13,"#1f2223"),h(-2.75-.06,-2.75+.62,.84,1,37.9-.21,37.9-.15,"#1f2223",1),h(-2.75+.42,-2.75+.78,.78,1.06,37.9-.24,37.9-.12,"#33383b",1);for(let B=0;B<16;B++)h(-2.75-.1-(B+1)*.5,-2.75-.1-B*.5,.87,.97,37.9-.2,37.9-.16,B%2?"#a39f92":"#7d160d",1);let $=-2.75-8.2;A([$,0,37.9-.18],[$,.84,37.9-.18],.03,"#2b2e30");for(let B of[1,-1])A([$,.84,37.9-.18],[$,1,37.9-.18+B*.07],.014,"#2b2e30")}for(let U=-26;U<27;U+=1.9){if(U>-13&&U<-2.2||Math.abs(U-2.5)<.8||Math.abs(U+13.5)<.8||Math.abs(U-18.5)<.8)continue;A([U,0,38.62],[U,.86,38.62],.04,"#14191b",10,1),A([U,.86,38.62],[U,.9,38.62],.052,"#14191b",10,1);let H=new Bt(.05,10,6);H.translate(U,.92,38.62),o.push(f(H,"#14191b",1)),A([U,.7,38.62],[U,.745,38.62],.042,"#8f8b80",10)}let w=new yt({roughness:.5});w.onBeforeCompile=U=>{U.uniforms.usu={value:n},U.uniforms.gra={value:r},U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>","vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.72+.56*A.r);float e=C.r*.66+A.r*.16+R.r*.3+.12*smoothstep(.9,.05,wP.y),ec=smoothstep(.70,.75,e)*vC.a;vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r);c=mix(c,ro,ec);c*=mix(.62,1.,smoothstep(0.,.35,wP.y));rgM=mix(mix(.85,.62,vC.a),.93,ec);diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(U,e),t(U,6e4)};let O=new Ye(Mt(o),w);s.add(O);let ie=new yt({color:"#05090b",roughness:.06,transparent:!0,opacity:.34,depthWrite:!1});ie.onBeforeCompile=U=>i(U,e);let te=new Ye(Mt(c),ie);te.renderOrder=15,s.add(te);let ae=U=>Mt(U.map(H=>(H=H.index?H.toNonIndexed():H,H.deleteAttribute("uv"),H)));s.add(new Ye(ae(C),new Xt({color:new qe(7,4.1,1.7)})));{let U=M.map(([B,Z,X])=>{let oe=new xt(2.6,2.6);return oe.rotateY(Math.PI),oe.translate(B,Z,X-.25),oe}),H=new Xt({color:new qe(1,.5,.18),transparent:!0,depthWrite:!1,blending:xi,toneMapped:!1});H.onBeforeCompile=B=>{B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=.34*pow(1.-r,2.6)+.25*exp(-r*r*90.);")};let $=new Ye(Mt(U),H);$.renderOrder=16,s.add($)}return E.receiveShadow=O.receiveShadow=O.castShadow=!0,s}var Qr=[[-45,59.4,0,1.02,.4],[-30.4,59.2,1,.94,2.1],[-15.6,59.5,2,1.06,.2],[1.6,59.2,0,.9,3.5],[16.8,59.5,1,1.04,5.2],[32.6,59.3,2,.96,2.6],[46,59.4,0,1,1.3]];async function Bf({mat:i,leger:e,cube:t,brume:n,grain:r,temps:s}){let o=new bt,c=(x,N)=>new Promise((R,d)=>new Vt().load("quai/"+x+".webp?v=2",M=>{M.colorSpace=At,N&&(M.wrapS=M.wrapT=en),M.anisotropy=N?2:1,R(M)},0,d)),[a,l]=await Promise.all([c("aiguilles"),c("ecorce",1)]),u=new nn({map:l});u.onBeforeCompile=x=>{i(x,t),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute float om;varying float oM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vec3(.40,.42,.43)*oM;`),n(x,6e4)};let f=new nn({map:a,alphaTest:.36,side:2});f.alphaToCoverage=!0,f.onBeforeCompile=x=>{i(x,t),x.uniforms.tps=s,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute float om;uniform float tps;varying float oM;varying vec3 nF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;vec3 imo=(instanceMatrix*vec4(position,1.)).xyz;float ph=imo.x*.35+imo.z*.5;transformed.x+=(sin(tps*.8+ph)*.05+sin(tps*2.1+ph*3.1)*.016)*smoothstep(4.,10.,position.y);transformed.y+=sin(tps*1.5+ph*2.3)*.018;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <map_fragment>","vec4 K=texture2D(map,vMapUv);vec2 tz=vMapUv*512.;float ni=max(0.,.5*log2(max(dot(dFdx(tz),dFdx(tz)),dot(dFdy(tz),dFdy(tz)))));diffuseColor.a=K.a*(1.+ni*.10);diffuseColor.rgb=K.rgb*vec3(.36,.56,.44)*mix(.22,1.05,oM*oM);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=K.rgb*vec3(.14,.17,.05)*oM*oM*.20;"),n(x,6e4)};let h=29,p=()=>(h=h*16807%2147483647)/2147483647,g=()=>p()*2-1,A=(x,N,R,d,M=1,C=.7)=>{let w=new Ln(x.map(oe=>new re(...oe))),O=Math.max(4,x.length*3),ie=N>.12?11:6,te=[],ae=[],U=[],H=[],$=[],B=w.computeFrenetFrames(O,!1),Z=w.getLength();for(let oe=0;oe<=O;oe++){let Q=oe/O,ce=w.getPointAt(Q),q=(N+(R-N)*Math.pow(Q,.8))*(1+(N>.2?.75*Math.exp(-Q*16):0));for(let k=0;k<=ie;k++){let ue=k/ie*6.2832,ve=B.normals[oe].clone().multiplyScalar(Math.cos(ue)).addScaledVector(B.binormals[oe],Math.sin(ue)),G=N>.15?1+.05*Math.sin(ue*3+Q*9)+.04*Math.sin(ue*5-Q*13):1;te.push(ce.x+ve.x*q*G,ce.y+ve.y*q*G,ce.z+ve.z*q*G),U.push(ve.x,ve.y,ve.z),ae.push(k/ie*Math.max(1,Math.round(N*6)),Q*Z*.42),H.push(M+(C-M)*Q)}}for(let oe=0;oe<O;oe++)for(let Q=0;Q<ie;Q++){let ce=oe*(ie+1)+Q,q=ce+ie+1;$.push(ce,ce+1,q,q,ce+1,q+1)}let X=new st;X.setAttribute("position",new Je(new Float32Array(te),3)),X.setAttribute("normal",new Je(new Float32Array(U),3)),X.setAttribute("uv",new Je(new Float32Array(ae),2)),X.setAttribute("om",new Je(new Float32Array(H),1)),X.setIndex($),d.push(X)},v=x=>{let N=[],R=[],d=[],M=[],C=[],w=[],O=[11.2,10,12.1][x],ie=[.9,-1.3,.5][x],te=O*.64,ae=[5.2,4.7,5.7][x],H=[ie*1.15*.86,te,ie*.18];A([[0,-.1,0],[ie*.1,te*.25,.05],[ie*.46,te*.55,-.08],[ie*.8,te*.82,.1],H],.3,.19,N,.75,.95);let $=[],B=[5,4,6][x];for(let k=0;k<B;k++){let ue=k/B*6.283+p()*.6,ve=ae*(.38+.14*p()),G=[H[0]+Math.cos(ue)*ve,O*.865+p()*.3,H[2]+Math.sin(ue)*ve];A([[H[0]+g()*.03,te-.35,H[2]],[H[0]+Math.cos(ue)*ve*.3,te+(G[1]-te)*.42,H[2]+Math.sin(ue)*ve*.3],[H[0]+Math.cos(ue)*ve*.68,te+(G[1]-te)*.8,H[2]+Math.sin(ue)*ve*.68],G],.125,.055,N,.85,.5);for(let ne=0;ne<4;ne++){let le=ue+(ne-1.5)*.42+g()*.15,T=ae*(.66+.24*p()),V=[H[0]+Math.cos(le)*T,O*.895+g()*.16-T/ae*.25,H[2]+Math.sin(le)*T];A([[H[0]+Math.cos(ue)*ve*.62,te+(G[1]-te)*.74,H[2]+Math.sin(ue)*ve*.62],[(G[0]+V[0])/2,(G[1]+V[1])/2-.12,(G[2]+V[2])/2],V],.05,.018,N,.55,.35),$.push(V)}$.push(G)}let Z=[];for(let k of $)Z.push([k[0],k[1]+.28,k[2],.85+p()*.35]);for(let k=0;k<30;k++){let ue=k*2.39996,ve=Math.sqrt((k+.5)/30)*ae*.86;Z.push([H[0]+Math.cos(ue)*ve+g()*.25,O-.25-ve/ae*(ve/ae)*.55+p()*.22,H[2]+Math.sin(ue)*ve+g()*.25,.8+p()*.42])}let X=new re,oe=new re,Q=new re,ce=new re;for(let[k,ue,ve,G]of Z){let ne=Math.round(17*G);for(let le=0;le<ne;le++){let T=1-1.62*(le+.5)/ne,V=Math.sqrt(Math.max(0,1-T*T)),J=le*2.39996+k*3;ce.set(Math.cos(J)*V,T,Math.sin(J)*V);let D=k+ce.x*G*.72,Y=ue+ce.y*G*.4,z=ve+ce.z*G*.72;Q.copy(ce),Q.x+=g()*.5,Q.y+=.25+g()*.4,Q.z+=g()*.5,Q.normalize(),X.set(g(),g()*.5,g()).cross(Q).normalize(),oe.copy(Q).cross(X);let j=G*(.46+.2*p()),he=p()*4|0,_=he%2*.5+.004,I=(he>>1)*.5+.004,L=R.length/3,W=(D-H[0])/ae,K=(z-H[2])/ae,P=Math.min(1,Math.hypot(W,K)),xe=Math.min(1,Math.max(.05,.3+.52*ce.y+.25*P+(Y-O*.93)*.22));for(let[Ce,_e]of[[-1,-1],[1,-1],[1,1],[-1,1]]){R.push(D+(X.x*Ce+oe.x*_e)*j,Y+(X.y*Ce+oe.y*_e)*j,z+(X.z*Ce+oe.z*_e)*j);let ge=new re(ce.x*.8+W*.5+(X.x*Ce+oe.x*_e)*.35,ce.y*.75+.35+(X.y*Ce+oe.y*_e)*.35,ce.z*.8+K*.5+(X.z*Ce+oe.z*_e)*.35).normalize();d.push(ge.x,ge.y,ge.z),M.push(_+(Ce+1)/2*.492,I+(_e+1)/2*.492),C.push(Math.min(1,Math.max(.03,xe+_e*.04)))}w.push(L,L+1,L+2,L,L+2,L+3)}}let q=new st;return q.setAttribute("position",new Je(new Float32Array(R),3)),q.setAttribute("normal",new Je(new Float32Array(d),3)),q.setAttribute("uv",new Je(new Float32Array(M),2)),q.setAttribute("om",new Je(new Float32Array(C),1)),q.setIndex(w),[Mt(N),q]},m=new ot,S=new It,E=new re(0,1,0);for(let x=0;x<3;x++){let N=Qr.filter(M=>M[2]===x),[R,d]=v(x);for(let[M,C]of[[R,u],[d,f]]){let w=new _n(M,C,N.length);N.forEach(([O,ie,,te,ae],U)=>{m.compose(new re(O,0,ie),S.setFromAxisAngle(E,ae),new re(te,te,te)),w.setMatrixAt(U,m)}),w.frustumCulled=!1,w.renderOrder=C===f?3:2,o.add(w)}}{let x=[];for(let[C,w]of Qr){let O=(ie,te,ae,U,H)=>{let $=new Et(te-ie,H,U-ae);$.translate((ie+te)/2,H/2,(ae+U)/2),x.push($)};for(let ie of[-1,1]){O(C-.85,C+.85,w+ie*.85-.05,w+ie*.85+.05,.03),O(C+ie*.85-.05,C+ie*.85+.05,w-.85,w+.85,.03);for(let te=0;te<5;te++)O(C+ie*(.38+te*.1)-.018,C+ie*(.38+te*.1)+.018,w-.8,w+.8,.022)}}let N=new yt({color:"#1c2022",roughness:.7});N.onBeforeCompile=C=>{e(C,t),n(C,6e4)},o.add(new Ye(Mt(x),N));let R=Qr.map(([C,w,,O])=>{let ie=new xt(11*O,7);return ie.rotateX(-Math.PI/2),ie.translate(C+.8,.016,w+1.1),ie}),d=new Xt({color:"#0a0805",transparent:!0,depthWrite:!1});d.onBeforeCompile=C=>{C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uO=uv*2.-1.;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <color_fragment>","float r=length(uO);if(r>1.)discard;diffuseColor.a=.42*smoothstep(1.,.1,r);")};let M=new Ye(Mt(R),d);M.renderOrder=11,o.add(M)}return o}var bx=[[-20,0],[20,0],[-20,33],[20,33],[0,16]];function gc(i,e,t,n){let r=[];for(let a=0;a<e.length;a+=3){let l=e[a],u=e[a+1],f=e[a+2],h=i[u*3]-i[l*3],p=i[u*3+1]-i[l*3+1],g=i[u*3+2]-i[l*3+2],A=i[f*3]-i[l*3],v=i[f*3+1]-i[l*3+1],m=i[f*3+2]-i[l*3+2],S=p*m-g*v,E=g*A-h*m,x=h*v-p*A,N=(i[l*3]+i[u*3]+i[f*3])/3,R=(i[l*3+1]+i[u*3+1]+i[f*3+1])/3,d=(i[l*3+2]+i[u*3+2]+i[f*3+2])/3;if(!bx.some(([w,O])=>S*(w-N)+E*(1.7-R)+x*(O-d)>0))continue;let M=Math.max(i[l*3+2],i[u*3+2],i[f*3+2]),C=Math.max(i[l*3+1],i[u*3+1],i[f*3+1]);M>n&&(C-1.7)/M<=.14||r.push([l,u,f,d])}r.sort((a,l)=>a[3]-l[3]),e.length=0;for(let[a,l,u]of r)e.push(a,l,u);let s=new Int32Array(i.length/3).fill(-1),o=t.map(()=>[]),c=0;for(let a=0;a<e.length;a++){let l=e[a];s[l]<0&&(s[l]=c++,t.forEach(([u,f],h)=>{for(let p=0;p<f;p++)o[h].push(u[l*f+p])})),e[a]=s[l]}t.forEach(([a],l)=>{a.length=0;for(let u of o[l])a.push(u)})}function jr(i){let e=i.geometry.index?i.geometry.toNonIndexed():i.geometry,t=e.attributes.position.array,n=t.length/9,r=[],s=[[-20,.3],[19.6,.3],[-20,32.6],[19.6,32.6]];for(let a=0;a<n;a++){let l=a*9,u=t[l+3]-t[l],f=t[l+4]-t[l+1],h=t[l+5]-t[l+2],p=t[l+6]-t[l],g=t[l+7]-t[l+1],A=t[l+8]-t[l+2],v=f*A-h*g,m=h*p-u*A,S=u*g-f*p,E=!1;for(let[x,N]of s)for(let R of[.3,1.72])if(v*(x-t[l])+m*(R-t[l+1])+S*(N-t[l+2])>0){E=!0;break}if(E){let x=(t[l]+t[l+3]+t[l+6])/3,N=(t[l+2]+t[l+5]+t[l+8])/3;r.push([a,Math.hypot(Math.max(0,-20-x,x-19.6),Math.max(0,-N,N-32.6))])}}r.sort((a,l)=>a[1]-l[1]);let o=e.clone();for(let a in e.attributes){let l=e.attributes[a],u=l.itemSize*3,f=new l.array.constructor(r.length*u);r.forEach(([h],p)=>f.set(l.array.subarray(h*u,h*u+u),p*u)),o.setAttribute(a,new l.constructor(f,l.itemSize))}let c=i.geometry;return i.geometry=o,o.boundingSphere=null,c.dispose(),[n,r.length]}var Of=66;async function zf({mat:i,cube:e,brume:t,grain:n}){let r=new bt,s=97,o=()=>(s=s*16807%2147483647)/2147483647,c=()=>o()*2-1,a=G=>G[o()*G.length|0],l=new qe,u=(G,ne=en,le)=>new Promise((T,V)=>new Vt().load(G,J=>{J.colorSpace=le?At:Ut,J.wrapS=J.wrapT=ne,J.anisotropy=2,T(J)},0,V)),[f,h]=await Promise.all([u("tex/tuiles.jpg",en,1),u("quai/mur.webp?v=1",qt)]),p=[["BAR DES DOCKS","#6d1f17","#f0e2c0"],["\xC9PICERIE","#1f4a3a","#f0e2c0"],["H\xD4TEL DU BASSIN","#1d3350","#ead9b4"],["BOULANGERIE","#7a4a1c","#f6e8c8"],["CORDONNIER","#2d2a28","#e2c68a"],["COIFFEUR","#8a8272","#1d2a38"],["QUINCAILLERIE","#274a63","#f1e5c9"],["CHEZ LUCETTE","#5d2440","#f2e0c8"]];try{await document.fonts.load("700 40px Oswald")}catch{}let g=document.createElement("canvas");g.width=1024,g.height=512;{let G=g.getContext("2d");G.fillStyle="#777",G.fillRect(0,0,1024,512),p.forEach(([ne,le,T],V)=>{let J=V%2*512,D=(V>>1)*128;G.fillStyle=le,G.fillRect(J,D,512,128),G.strokeStyle=T,G.globalAlpha=.5,G.lineWidth=4,G.strokeRect(J+12,D+12,488,104),G.globalAlpha=1,G.fillStyle=T,G.font="700 74px Oswald",G.letterSpacing="5px",G.textAlign="center",G.textBaseline="middle",G.fillText(ne,J+258,D+69,452);for(let Y=0;Y<26;Y++)G.fillStyle=`rgba(40,26,14,${.05+o()*.12})`,G.fillRect(J+o()*512,D+o()*60,1+o()*4,30+o()*70)})}let A=new mn(g);A.colorSpace=At,A.anisotropy=4;let v=[],m=[],S=[],E=[],x=[],N=[],R=(G,ne,le,T,V,J,D,Y,z=0)=>{let j=v.length/3;l.set(D),[G,ne,le,T].forEach((he,_)=>{v.push(...he),m.push(...V),S.push(...J[_]),E.push(l.r,l.g,l.b),x.push(Y,z)}),N.push(j,j+1,j+2,j,j+2,j+3)},d=(G,ne,le=0,T=0)=>[[le,T],[le+G,T],[le+G,T+ne],[le,T+ne]],M=(G,ne,le,T,V,J,D,Y,z)=>R([ne,le,V],[G,le,V],[G,T,V],[ne,T,V],[0,0,-1],z||d(ne-G,T-le,-ne,le),J,D,Y),C=(G,ne,le,T,V,J,D,Y,z=0,j)=>{M(G,ne,le,T,V,D,Y,z,j);let he=J-V,_=T-le;R([G,le,V],[G,le,J],[G,T,J],[G,T,V],[-1,0,0],d(he,_),D,Y,z),R([ne,le,J],[ne,le,V],[ne,T,V],[ne,T,J],[1,0,0],d(he,_),D,Y,z),R([ne,T,V],[G,T,V],[G,T,J],[ne,T,J],[0,1,0],d(ne-G,he),D,Y,z),R([G,le,V],[ne,le,V],[ne,le,J],[G,le,J],[0,-1,0],d(ne-G,he),D,Y,z)},w=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#786b58","#8f7740","#6b4a44"],O=["#3c4a48","#26382c","#4b4239","#2f4656","#5a5347","#3a2c22","#45564a"],ie="#756b5a",te="#14171a",ae="#4a5054",U=(G,ne,le,T,V,J,D,Y)=>{let z=1+(o()*997|0),j=o();M(G-le/2,G+le/2,ne,ne+T,V-.012,"#ffffff",2,z,d(1,1));let he=.13,_=V-.055;C(G-le/2-he,G-le/2,ne-.02,ne+T+he,_,V,D,1),C(G+le/2,G+le/2+he,ne-.02,ne+T+he,_,V,D,1),C(G-le/2,G+le/2,ne+T,ne+T+he,_,V,D,1),C(G-le/2-he-.06,G+le/2+he+.06,ne-.11,ne-.02,V-.16,V,D,1),Y>1&&j>.5&&C(G-.14,G+.14,ne+T+.01,ne+T+he+.07,V-.1,V,D,1);let I=o(),L=le/2;if(I<.52)for(let W of[-1,1]){let K=G+W*(le/2+.05),P=G+W*(le/2+.05+L),xe=o()<.25?.16:.03;R([Math.max(K,P),ne,V-.07-(P>K?xe:0)],[Math.min(K,P),ne,V-.07-(P>K?0:xe)],[Math.min(K,P),ne+T,V-.07-(P>K?0:xe)],[Math.max(K,P),ne+T,V-.07-(P>K?xe:0)],[W*.1*(xe>.1?2:0),0,-1],d(L,T),J,3,z),R([Math.max(K,P),ne,V-.06],[Math.max(K,P),ne,V-.06],[Math.max(K,P),ne+T,V-.06],[Math.max(K,P),ne+T,V-.06],[1,0,0],d(.04,T),J,3,z)}else if(I<.8)for(let W of[0,1])M(G-le/2+W*L+.012,G-le/2+(W+1)*L-.012,ne+.01,ne+T-.01,V-.045,J,3,z,d(L,T));else for(let W of[-1,1]){let K=G+W*le/2,P=L*.55,xe=L*.84,Ce=[[K,V-.03],[K-W*P*.35,V-.03-xe]],_e=Ce[0][0]>Ce[1][0]?Ce:[Ce[1],Ce[0]];R([_e[0][0],ne,_e[0][1]],[_e[1][0],ne,_e[1][1]],[_e[1][0],ne+T,_e[1][1]],[_e[0][0],ne+T,_e[0][1]],[-W*.9,0,-.43],d(L,T),J,3,z)}},H=(G,ne,le,T,V)=>{for(let Y of[0,.1,.95])C(G,ne,le+Y,le+Y+(Y===.95?.045:.025),T-V-.025,T-V,te,4);let D=Math.round((ne-G)/.125);for(let Y=0;Y<=D;Y++){let z=G+(ne-G)*Y/D;M(z-.009,z+.009,le,le+.95,T-V-.012,te,4)}for(let Y of[G,ne])for(let z of[.1,.95])C(Y-.012,Y+.012,le+z,le+z+.03,T-V,T,te,4)},$=(G,ne,le,T,V,J)=>{let Y=le-.62;R([ne,Y,T-1.25],[G,Y,T-1.25],[G,le,T-.03],[ne,le,T-.03],[0,.9,-.45],d(ne-G,1.3),V,10,J),M(G,ne,Y-.24,Y,T-1.25,V,10,J,d(ne-G,.24,0,1.3));for(let z of[G,ne])R([z,Y,T-1.25],[z,le,T],[z,le,T],[z,Y,T-.02],[z===G?-1:1,0,0],d(.1,.1),V,10,J)},B=["#8c8a82","#7a3a30","#3a5a78","#a08b56","#8f9a9c","#48604c"],Z=0,X=[],oe=(G,ne,le)=>{let T=G+ne,V=Math.max(2,Math.round(ne/2.38)),J=ne/V,D=w[(le*4+2)%9],Y=O[(le*3+1)%7],z=o()<.35?"#8a7f6c":ie,j=Of+(o()<.3?.12:0),he=[4.05,3.45,3.15,2.75],_=o()<.28?2:o()<.75?3:4,I=1+(o()*97|0),L=he[0],W=he.slice(1,1+Math.min(3,_)).reduce((_e,ge)=>_e+ge,he[0])+(_>3?2.5:0)+.35;if(M(G,T,0,W,j,D,0,I),R([G,0,j],[G,0,j+12],[G,W,j+12],[G,W,j],[-1,0,0],d(12,W),D,0,I),R([T,0,j+12],[T,0,j],[T,W,j],[T,W,j+12],[1,0,0],d(12,W),D,0,I),X.push([G,T,W]),C(G,T,0,.55,j-.05,j,"#4c463b",1),C(G,T,he[0]-.16,he[0],j-.1,j,z,1),o()<.45)for(let _e of[G+.02,T-.34])for(let ge=0;ge<(W-.7)/.42;ge++)C(_e+(ge%2?.06:0),_e+.32-(ge%2?0:.06),.56+ge*.42,.94+ge*.42,j-.035,j,z,1);for(let _e=1;_e<=_;_e++){let ge=_e>3?2.5:he[_e],Ae=_e===1?2.28:_e===2?1.95:_e===3?1.55:1.05,Ee=_e>3?.82:1.04,De=L+(_e===1?.42:_e===2?.72:_e===3?.66:.78),b=_e===1&&V>=3&&o()<.42;for(let y=0;y<V;y++){let ee=G+J*(y+.5);if(U(ee,De,Ee,Ae,j,Y,z,_e),(_e===1&&!b&&o()<.6||_e===2&&o()<.35)&&H(ee-.62,ee+.62,De-.02,j,.2),_e>1&&o()<.1){let pe=a(["#8d8b84","#9a968c"]);C(ee+.72,ee+1.42,De-.15,De+.32,j-.32,j,pe,4)}if(_e>1&&_e<4&&o()<.11){let pe=De-.28;C(ee-.95,ee+.95,pe,pe+.012,j-.52,j-.505,"#55595c",4);for(let de=-.85;de<.7;){let Me=.28+o()*.4,be=.4+o()*.5;M(ee+de,ee+de+Me,pe-be,pe,j-.51,a(B),11,o()*50,d(Me,be)),de+=Me+.05+o()*.12}}}if(b){C(G+J*.28,T-J*.28,De-.2,De-.06,j-.78,j,z,1);for(let y=0;y<V;y++){let ee=G+J*(y+.5);for(let pe of[-.42,.42])C(ee+pe-.07,ee+pe+.07,De-.52,De-.2,j-.52,j,z,1)}if(H(G+J*.3,T-J*.3,De-.06,j,.74),o()<.8)for(let y=G+J*.5;y<T-J*.5;y+=.5+o()*1.4)C(y,y+.34,De-.06,De+.16,j-.66,j-.44,"#6a3722",1),C(y-.05,y+.39,De+.16,De+.42+o()*.22,j-.7,j-.4,"#2b3a1d",12)}L+=ge,_e<_&&o()<.6&&C(G,T,L-.06,L+.05,j-.06,j,z,1)}C(G,T,W-.38,W-.2,j-.2,j,"#8a5a42",6),C(G,T,W-.2,W,j-.4,j,"#8a5a42",6);let K=2.5,P=j-.55;R([T+.04,W+.02,P],[G-.04,W+.02,P],[G-.04,W+K,j+6],[T+.04,W+K,j+6],[0,.93,-.36],d(ne,6.9),"#ffffff",5,I),M(G-.04,T+.04,W-.02,W+.09,P,"#7a4330",6);for(let _e of[G,T])R(_e===G?[_e,W,j]:[_e,W,j+12],_e===G?[_e,W,j+12]:[_e,W,j],[_e,W+K,j+6],[_e,W+K,j+6],[_e===G?-1:1,0,0],d(3,1),D,0,I);if(C(G,T,W+.03,W+.12,P-.1,P-.01,ae,4),C(G+.1,G+.2,.5,W-.1,j-.17,j-.07,ae,4),o()<.85){let _e=G+ne*(.2+.6*o()),ge=W+K*.62,Ae=1.3+o()*.7;C(_e,_e+.95,ge,ge+Ae,j+4,j+4.6,"#7b5a48",0,I),C(_e-.06,_e+1.01,ge+Ae,ge+Ae+.1,j+3.94,j+4.66,ie,1);for(let Ee=0;Ee<3;Ee++)C(_e+.1+Ee*.28,_e+.28+Ee*.28,ge+Ae+.1,ge+Ae+.42,j+4.2,j+4.38,"#8a4a33",1)}if(o()<.7){let _e=G+ne*(.15+.7*o()),ge=W+K*.75,Ae=2.1+o();M(_e-.02,_e+.02,ge,ge+Ae,j+5,te,4),M(_e-.62,_e+.62,ge+Ae-.1,ge+Ae-.07,j+5,te,4);for(let Ee=0;Ee<6;Ee++)M(_e-.56+Ee*.22,_e-.545+Ee*.22,ge+Ae-.3+Ee*.012,ge+Ae+.12-Ee*.012,j+5,te,4)}let xe=o()<.55&&Z<p.length,Ce=he[0]-.16;if(xe){let _e=Z++,ge=p[_e][1],Ae=o()<.5?0:1,Ee=G+.28,De=T-.28;C(Ee,De,.12,Ce-.1,j-.14,j,ge,13,I);let b=Ae?Ee+.16:De-1.16;M(b,b+1,.16,2.72,j-.155,"#ffffff",9,I,d(1,1));let y=Ae?b+1.14:Ee+.16,ee=Ae?De-.16:b-.14,pe=Math.max(1,Math.round((ee-y)/1.9));for(let be=0;be<pe;be++){let me=y+(ee-y)*be/pe+.04,Se=y+(ee-y)*(be+1)/pe-.04;M(me,Se,.72,2.72,j-.155,"#ffffff",7,I+be,d(Se-me,2))}let de=Math.min(4.2,De-Ee-.5),Me=(Ee+De)/2;M(Me-de/2,Me+de/2,2.86,2.86+de*.18,j-.16,"#ffffff",8,0,(()=>{let be=_e%2*.5,me=1-((_e>>1)+1)*.25;return[[be,me],[be+.5,me],[be+.5,me+.25],[be,me+.25]]})()),o()<.72&&$(y-.1,ee+.1,2.86,j-.16,a(["#7a2018","#234a3c","#2a4460","#8a6a2a"]),I)}else for(let _e=0;_e<V;_e++){let ge=G+J*(_e+.5),Ae=o();if(_e===0||Ae<.18)C(ge-.66,ge+.66,.1,2.95,j-.06,j,z,1),M(ge-.52,ge+.52,.12,2.25,j-.07,a(["#323c36","#3f2e24","#2e3946","#4c2e28"]),13,I),M(ge-.52,ge+.52,2.3,2.82,j-.07,"#ffffff",2,1+(o()*997|0),d(1,.5));else if(Ae<.72){let Ee=Math.min(1,J/2-.14);C(ge-Ee-.1,ge+Ee+.1,.1,3.1,j-.05,j,z,1),M(ge-Ee,ge+Ee,.1,2.98,j-.06,a(["#5d605e","#4a5458","#6a6254","#3f4c44"]),14,1+(o()*97|0),d(Ee*2,2.9))}else{U(ge,1.25,.95,1.5,j,Y,z,1);for(let Ee=0;Ee<7;Ee++)M(ge-.42+Ee*.14-.01,ge-.42+Ee*.14+.01,1.27,2.73,j-.09,te,4)}}};{let G=-63,ne=0;for(;G<63;){let le=o()<.68?6.9+o()*.9:o()<.6?9.3+o()*1.2:4.9+o()*.5;oe(G,le,ne++),G+=le+.02}}let Q=0,ce=(G,ne,le,T,V,J)=>{let D=l.set(w[(Q++*4+1)%9]).multiplyScalar(.9+.25*o()).getStyle(),Y=1+(o()*97|0),z=G+le,j=J+V;M(G,z,J,j,ne,D,20,Y,d(le,V)),R([G,J,ne],[G,J,ne+T],[G,j,ne+T],[G,j,ne],[-1,0,0],d(T,V),D,20,Y+7),R([z,J,ne+T],[z,J,ne],[z,j,ne],[z,j,ne+T],[1,0,0],d(T,V),D,20,Y+3);let he=1.2+T*.11,_=ne+T/2;if(o()<.8){R([z+.2,j-.1,ne-.5],[G-.2,j-.1,ne-.5],[G-.2,j+he,_],[z+.2,j+he,_],[0,.95,-.31],d(le,T*.55),"#ffffff",5,Y),M(G-.2,z+.2,j-.3,j-.08,ne-.45,"#7a4330",6);for(let I of[G,z])R(I===G?[I,j,ne]:[I,j,ne+T],I===G?[I,j,ne+T]:[I,j,ne],[I,j+he,_],[I,j+he,_],[I===G?-1:1,0,0],d(1,1),D,0,Y)}else C(G,z,j,j+.9,ne,ne+.25,D,0,Y),o()<.6&&C(G+le*.3,G+le*.55,j,j+2.5,ne+3,ne+6,D,0,Y);if(o()<.8){let I=G+le*(.15+.6*o()),L=1.2+o();C(I,I+1,j+he*.5,j+he+L*.6,_-.8,_-.2,"#7b5a48",0,Y)}if(o()<.5){let I=G+le*o();M(I-.03,I+.03,j+he*.7,j+he+2,_,te,4),M(I-.6,I+.6,j+he+1.8,j+he+1.86,_,te,4)}};for(let[G,ne,le,T,V]of[[66,0,13,-92,-63],[66,0,13,63,92]]){let J=T;for(;J<V;){let D=7+o()*5;ce(J,G,Math.min(D,V-J)-.03,12,le*(.8+.35*o()),ne),J+=D}}for(let[G,ne,le,T]of[[88,3,16.5,1],[112,8,16,1.05],[144,15,15,1.15],[184,24,14,1.3]]){let V=-118;for(;V<118;){let J=(7+o()*8)*T;o()>.05&&ce(V,G+o()*4,J-.05,11,le*(.72+.5*o()),ne),V+=J}}gc(v,N,[[v,3],[m,3],[S,2],[E,3],[x,2]],80);let q=new st;for(let[G,ne,le]of[["position",v,3],["normal",m,3],["uv",S,2],["teinte",E,3],["genre",x,2]])q.setAttribute(G,new Je(new Float32Array(ne),le));q.setIndex(N);let k=Qr.map(([G,ne,le,T])=>{let V=[11.2,10,12.1][le]*T,J=(Of-ne)/.9;return new Tt(G+J*.4+[.9,-1.3,.5][le]*.9*T,V*.915-J*.15,[5.2,4.7,5.7][le]*T*.93,G+J*.4)}),ue=new nn({map:f});ue.onBeforeCompile=G=>{Object.assign(G.uniforms,{mur:{value:h},gra:{value:n},ens:{value:A},omb:{value:k}}),G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute vec2 genre;varying vec3 vT,wP;flat varying vec2 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP;flat varying vec2 vG;uniform sampler2D mur,gra,ens;uniform vec4 omb[${Qr.length}];float rgF;vec3 feu;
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
diffuseColor.rgb=c;`).replace("float rgF;vec3 feu;","float rgF;vec3 feu;float ombre_=0.;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgF;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),i(G,e),G.fragmentShader=G.fragmentShader.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color*=1.-.86*ombre_;"),t(G,34e3,50)};let ve=new Ye(q,ue);return ve.renderOrder=5,r.add(ve),r.userData={tri:N.length/3},r}async function Gf({mat:i,cube:e,brume:t,grain:n}){let r=new bt,s=61,o=()=>(s=s*16807%2147483647)/2147483647,c=()=>o()*2-1,a=new qe,l=-62,u=312,f=(H,$)=>Math.sin(H*.041+$*.02)*3.1+Math.sin(H*.093-$*.07+1.3)*1.9+Math.sin(H*.21+$*.16)*.9+Math.sin(H*.47-$*.39)*.45,h=(H,$)=>{let B=(H-l)/74,Z=($-u)/66,X=(H-165)/120,oe=(H+300)/130,Q=($-330)/80,ce=Math.max(0,($-195)/60);return(84*Math.exp(-(B*B+Z*Z)*.95)+46*Math.exp(-(X*X+Q*Q))+52*Math.exp(-(oe*oe+Q*Q))+f(H,$)*Math.min(1,ce)+12)*Math.min(1,.25+ce)},p=[],g=[],A=[],v=[],m=[],S=[],E=(H,$,B,Z,X)=>{Z&&H.applyMatrix4(Z);let oe=p.length/3,Q=H.attributes.position,ce=H.attributes.normal,q=H.attributes.uv;a.set(B);for(let k=0;k<Q.count;k++){p.push(Q.getX(k),Q.getY(k),Q.getZ(k)),g.push(ce.getX(k),ce.getY(k),ce.getZ(k));let ue=q?q.getX(k):0,ve=q?q.getY(k):0;A.push(...X?X(ue,ve,k):[ue,ve]),v.push(a.r,a.g,a.b),m.push($)}if(H.index)for(let k of H.index.array)S.push(oe+k);else for(let k=0;k<Q.count;k++)S.push(oe+k)};{let B=[],Z=[];for(let oe=0;oe<=24;oe++)for(let Q=0;Q<=110;Q++){let ce=Q/110*2-1,q=l+40+Math.sign(ce)*(Math.abs(ce)*150+Math.pow(Math.abs(ce),3)*330),k=196+Math.pow(oe/24,1.1)*150;B.push(q,h(q,k),k)}for(let oe=0;oe<24;oe++)for(let Q=0;Q<110;Q++){let ce=oe*111+Q,q=ce+110+1;Z.push(ce,q,ce+1,ce+1,q,q+1)}let X=new st;X.setAttribute("position",new Je(new Float32Array(B),3)),X.setIndex(Z),X.computeVertexNormals(),E(X,0,"#8d8674")}{let $=[],B=[],Z=oe=>{let Q=Math.abs(oe);return 142+56*Math.exp(-Math.pow((oe-210)/150,2))+66*Math.exp(-Math.pow((oe+330)/170,2))-62*Math.exp(-Math.pow((oe+70)/130,2))+15*Math.abs(Math.sin(oe*.021+.4))+9*Math.abs(Math.sin(oe*.057))+3*Math.sin(oe*.16)+1.6*Math.sin(oe*.41)-Q*.02};for(let oe=0;oe<=170;oe++){let Q=-880+1760*oe/170,ce=Z(Q);for(let q=0;q<=5;q++){let k=q/5;$.push(Q+(k<1?Math.sin(Q*.09+q*2.1)*9:0),ce*Math.pow(k,.8)+(k>0&&k<1?Math.sin(Q*.13+q*1.7)*5:0),520+k*85+Math.sin(Q*.07+q)*9+Math.abs(Math.sin(Q*.045+q*.5))*34*(1-k*.6))}}for(let oe=0;oe<170;oe++)for(let Q=0;Q<5;Q++){let ce=oe*6+Q;B.push(ce,ce+1,ce+6,ce+6,ce+1,ce+7)}let X=new st;X.setAttribute("position",new Je(new Float32Array($),3)),X.setIndex(B),X.computeVertexNormals(),E(X.toNonIndexed(),1,"#a39c8c")}let x=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#8a8066"],N=new ot;for(let H=0;H<620;H++){let $=205+Math.pow(o(),.8)*92,B=l+40+c()*($*.95),Z=h(B,$),X=Math.hypot((B-l)/46,($-u)/58);if(Z<16||X<.72||o()<Math.max(0,(Z-38)/46))continue;let oe=6+o()*6,Q=5.5+o()*6,ce=7+o()*3;if((Z+Q+2-1.7)/$<.165)continue;let q=c()*.35,k=x[o()*7|0];N.makeRotationY(q).setPosition(B,Z-1.5,$);let ue=new Et(oe,Q+1.5,ce);ue.translate(0,(Q+1.5)/2,0);let ve=[ce,ce,oe,oe,oe,oe];E(ue,2,k,N.clone(),(ne,le,T)=>[ne*ve[T>>2]/2.6,le*(Q+1.5)/3+(T>>2===2||T>>2===3?-9:0)]);let G=new Qe(.01,1,1,4,1,!0);G.rotateY(Math.PI/4),G.scale(oe*.76,1.8,ce*.76),G.translate(0,Q+2.3,0),E(G.toNonIndexed(),3,"#7a4634",N.clone())}for(let H=0;H<520;H++){let $=o()*6.283,B=Math.sqrt(o()),Z=l+Math.cos($)*B*96,X=u-18+Math.sin($)*B*72,oe=h(Z,X);if(X<206||Math.hypot((Z-l)/30,(X-u)/20)<1||X>u+22)continue;let Q=(o()<.35?2.6:1.3)*(.7+.6*o());if((oe+Q*2-1.7)/X<.165)continue;let ce=new Vn(Q,Q>2?1:0),q=ce.attributes.position,k=ce.attributes.normal;for(let ue=0;ue<q.count;ue++){let ve=q.getX(ue),G=q.getY(ue),ne=q.getZ(ue),le=Math.hypot(ve,G,ne),T=.78+.4*Math.abs(Math.sin(Math.round(ve*7/Q)*1.7+Math.round(G*7/Q)*3.1+Math.round(ne*7/Q)*2.3+H));q.setXYZ(ue,ve*T,G*T*.72,ne*T),k.setXYZ(ue,ve/le,G/le+.2,ne/le)}ce.translate(Z,oe+Q*.45,X),E(ce,4,o()<.5?"#2c3a20":"#3a4526")}let R=.86,d=h(l,u)-3,M=new ot().makeRotationY(.42).scale(new re(R,R,R)).setPosition(l,d,u),C=new ot,w=(H,$,B,Z,X=0)=>(C.makeRotationY(X).setPosition($,B,Z),H.applyMatrix4(C),H),O=(H,$,B,Z,X,oe,Q,ce="#ffffff",q=0,k=0)=>{let ue=new Et($-H,Z-B,oe-X);ue.translate((H+$)/2,(B+Z)/2,(X+oe)/2),E(ue,Q,ce,M,(ve,G,ne)=>{let le=ne>>2;return le<2?[ve*(k||q),G]:le<4?[0,-9]:[ve*q,G]})},ie=(H,$,B,Z,X,oe,Q)=>{let ce=new Et(1,1,1),q=ce.attributes.position;for(let ue=0;ue<q.count;ue++){let ve=q.getX(ue)>0,G=q.getY(ue)>0,ne=q.getZ(ue)>0,le=G?0:Q;q.setXYZ(ue,ve?$+le:H-le,G?oe:X,ne?Z+le:B-le)}let k=ce.toNonIndexed();k.computeVertexNormals(),E(k,7,"#ffffff",M)};ie(-31,27,-19,17,-10,7.5,3.2),ie(-38,-20,-13,12,-10,4.5,3),ie(16,35,-14,13,-10,5,3),ie(-12,10,-25,-15,-10,3.5,2.6),O(-31.5,27.5,7.5,8.6,-19.5,-18.9,10),O(-31.5,27.5,7.5,8.6,16.9,17.5,10),O(-38.4,-31,4.5,5.5,-13.4,-12.9,10),O(27,35.4,5,6,-14.4,-13.9,10);for(let H=0;H<7;H++)ie(-27+H*8.4,-25.4+H*8.4,-20.6,-18,-10,5.6,1.4);O(-20,20,7,14.5,-10.5,10.5,6,"#ffffff",9,5),O(-20.6,20.6,14.5,15.3,-11.1,11.1,10),O(-16,9,15.3,25,-8.6,8.6,6,"#ffffff",3,2),O(-16.5,9,25,25.9,-9.1,9.1,10),O(-16,9,25.9,29.6,-5.4,5.4,6,"#ffffff",6,2),O(-16.4,9.2,29.6,30.3,-5.9,5.9,10);{let H=new Qe(6,6,25.4,4,1,!1,Math.PI/4);H.scale(.42,1,1),H.rotateZ(Math.PI/2),w(H,-3.5,30.1,0),E(H,8,"#ffffff",M)}O(8,18,15.3,27.5,-11.5,11.5,6,"#ffffff",1,1),O(7.6,18.4,27.5,28.4,-11.9,11.9,10);{let H=new Qe(6.2,6.2,10.5,20,1,!0);E(w(H,18.4,20.2,0),6,"#ffffff",M,(B,Z)=>[B*9,Z]);let $=new Bt(6.2,18,8,0,6.2832,0,1.5708);$.scale(1,.62,1),E(w($,18.4,25.5,0),8,"#ffffff",M)}{let H=new Qe(6.1,6.1,2.2,8);E(w(H,13,29.4,0,.39),5,"#ffffff",M,()=>[0,0]);let $=new Qe(5.5,5.5,6.2,24,1,!0);E(w($,13,33.4,0),6,"#ffffff",M,(ce,q)=>[ce*12,q]);let B=new Qe(6,5.9,.7,24);E(w(B,13,36.8,0),10,"#ffffff",M);let Z=new Bt(5.5,32,14,0,6.2832,0,1.5708);Z.scale(1,1.12,1);let X=Z.attributes.position;for(let ce=0;ce<X.count;ce++){let q=Math.atan2(X.getZ(ce),X.getX(ce)),k=1+.035*Math.pow(Math.abs(Math.cos(q*6)),10);X.setX(ce,X.getX(ce)*k),X.setZ(ce,X.getZ(ce)*k)}Z.computeVertexNormals(),E(w(Z,13,37,0),8,"#ffffff",M,(ce,q)=>[ce*12,q]);let oe=new Qe(.75,.95,2,10);E(w(oe,13,43.9,0),10,"#ffffff",M);let Q=new Bt(.55,10,8);E(w(Q,13,45.3,0),9,"#ffffff",M),O(12.9,13.1,45.6,47.9,-.1,.1,9),O(12.9,13.1,46.9,47.1,-.7,.7,9)}{O(-20.5-5.2-.9,-20.5+5.2+.9,7,15.6,-5.2-.9,5.2+.9,6,"#ffffff",2,2),O(-20.5-5.2-1.2,-20.5+5.2+1.2,15.6,16.4,-5.2-1.2,5.2+1.2,10),O(-20.5-5.2,-20.5+5.2,16.4,29,-5.2,5.2,6,"#ffffff",2,2),O(-20.5-5.2-.6,-20.5+5.2+.6,29,30,-5.2-.6,5.2+.6,10),O(-20.5-5.2+.3,-20.5+5.2-.3,30,33.4,-5.2+.3,5.2-.3,6,"#ffffff",5,5),O(-20.5-5.2-.7,-20.5+5.2+.7,33.4,34.3,-5.2-.7,5.2+.7,10),O(-20.5-5.2+.5,-20.5+5.2-.5,34.3,42,-5.2+.5,5.2-.5,11,"#ffffff",3,3),O(-20.5-5.2-.5,-20.5+5.2+.5,42,43.1,-5.2-.5,5.2+.5,10);for(let Q of[-1,1])for(let ce of[-1,1]){let q=new Hn([[0,0],[.75,0],[.62,1.1],[.42,2.6],[.55,3],[.3,3.5],[.34,3.9],[0,4.3]].map(k=>new Pe(...k)),8);E(w(q,-20.5+Q*(5.2-.3),43.1,ce*(5.2-.3)),10,"#ffffff",M)}for(let[Q,ce,q,k,ue,ve]of[[43.1,45.2,3.9,3.7,5,0],[45.2,51.4,3.1,2.9,6,8],[51.4,52.2,3.5,3.4,10,0],[52.2,54.4,2.5,2.1,5,0]]){let G=new Qe(k,q,ce-Q,16,1);E(w(G,-20.5,(Q+ce)/2,0),ue,"#ffffff",M,(ne,le,T)=>ve&&T<34?[ne*ve,le]:[0,-9])}let B=new Hn([[0,0],[1.75,0],[1.7,.5],[1.35,2.2],[1.12,4.2],[1.2,5.6],[1.35,6.6],[1.05,7.5],[.48,7.95],[.62,8.5],[.66,9],[.42,9.5],[.55,9.75],[.55,10.2],[0,10.25]].map(Q=>new Pe(...Q)),18),Z=B.attributes.position;for(let Q=0;Q<Z.count;Q++){let ce=Math.atan2(Z.getZ(Q),Z.getX(Q)),q=Z.getY(Q),k=q<5.8?1+.07*Math.sin(ce*9+q*.8):1;Z.setX(Q,Z.getX(Q)*k*(q>5&&q<7.5?1.15:1)),Z.setZ(Q,Z.getZ(Q)*k*.86)}B.computeVertexNormals(),E(w(B,-20.5,54.4,0),9,"#ffffff",M);let X=new Bt(.62,10,8);X.scale(.8,1.5,.8),E(w(X,-20.5+1.15,61.1,-.75),9,"#ffffff",M);let oe=new Bt(.36,10,8);E(w(oe,-20.5+1.15,62.2,-.8),9,"#ffffff",M)}for(let H=0;H<9;H++)O(-9+H*.5,-3-H*.1,-9+H*1.4,-8+H*1.4,-31+H*1.5,-24,10);gc(p,S,[[p,3],[g,3],[A,2],[v,3],[m,1]],0);let te=new st;for(let[H,$,B]of[["position",p,3],["normal",g,3],["uv",A,2],["teinte",v,3],["genre",m,1]])te.setAttribute(H,new Je(new Float32Array($),B));te.setIndex(S);let ae=new nn({map:n});ae.onBeforeCompile=H=>{H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;uB=uv;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;vec3 fe=vec3(0.);float hc(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// une baie en plein cintre : x en cellules, y de 0 a 1
float arc(vec2 f,float l,float b,float h,float r,vec2 w){float x=abs(f.x-.5),y=f.y-h;float c=f.y<h?l-x:l-length(vec2(x,max(0.,y)*l/r));return smoothstep(-w.x,w.x,c)*smoothstep(b-w.y,b+w.y,f.y);}`).replace("#include <map_fragment>",`float ty=vG;vec3 c=vT;float A=texture2D(map,wP.xz*.021+wP.y*.03).r,A2=texture2D(map,vec2(wP.x+wP.z,wP.y)*.11).r,hy=(wP.y-${d.toFixed(2)})/${R.toFixed(2)};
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
diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(H,e),t(H,3e5,60)};let U=new Ye(te,ae);return U.renderOrder=6,r.add(U),r}async function kf({mat:i,cube:e,brume:t,grain:n}){let r=new bt,s=[],o=[],c=[],a=[],l=[],u=new qe,f=await new Promise((m,S)=>new Vt().load("quai/mur.webp?v=1",E=>{E.colorSpace=Ut,E.wrapS=E.wrapT=qt,m(E)},0,S)),h=(m,S,E)=>{let x=s.length/3,N=m.attributes.position,R=m.attributes.normal;u.set(S);for(let d=0;d<N.count;d++)s.push(N.getX(d),N.getY(d),N.getZ(d)),o.push(R.getX(d),R.getY(d),R.getZ(d)),c.push(u.r,u.g,u.b),a.push(E);for(let d of m.index.array)l.push(x+d)},p=(m,S,E,x,N,R,d,M)=>{let C=new Et(Math.abs(S-m),x-E,R-N);C.translate((m+S)/2,(E+x)/2,(N+R)/2),h(C,d,M)};for(let m of[-1,1]){let S=x=>m*x;p(S(112),S(140),0,21,30,118,"#7f6a4c",1),p(S(111.5),S(112),20.4,21.4,29.6,118,"#8a7c64",0),p(S(111.6),S(112),4.9,5.3,30,118,"#8a7c64",0);for(let x=30;x<=118;x+=11)p(S(111.5),S(112),0,21,x-.5,x+.5,"#8a7c64",0);p(S(111.8),S(116),21.4,24.6,58,80,"#7f6a4c",1),p(S(111.4),S(116.4),24.6,25.3,57.5,80.5,"#8a7c64",0),p(S(93.5),S(110),0,8.2,57.5,84,"#6d6a5f",2),p(S(93.1),S(110.4),8.2,8.7,57.1,84.4,"#4a4d4c",0);let E=86;for(let x=36.5;x<130;x+=18.5){for(let N of[-3.1,3.1]){let R=new Qe(.75,.85,8.4,14);R.translate(S(E+N),4.2,x),h(R,"#77705f",0)}p(S(E-5),S(E+5),8.3,9.5,x-.9,x+.9,"#77705f",0)}p(S(E-6),S(E+6),9.5,11,27,135,"#7d7665",0),p(S(E-6.3),S(E-5.9),11,11.9,27,135,"#8a8372",0),p(S(E+5.9),S(E+6.3),11,11.9,27,135,"#8a8372",0);for(let x=30;x<135;x+=21){let N=new Qe(.07,.12,8,6);N.translate(S(E-6.1),15.5,x),h(N,"#3e4648",0),p(S(E-6.1),S(E-3.9),19.3,19.45,x-.06,x+.06,"#3e4648",0),p(S(E-4.4),S(E-3.7),19.2,19.32,x-.14,x+.14,"#ffffff",3)}}let g=new st;for(let[m,S,E]of[["position",s,3],["normal",o,3],["teinte",c,3],["genre",a,1]])g.setAttribute(m,new Je(new Float32Array(S),E));g.setIndex(l);let A=new nn({map:n});A.onBeforeCompile=m=>{m.uniforms.mur={value:f},m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;uniform sampler2D mur;vec3 fe=vec3(0.);float hb(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`vec3 c=vT;vec2 q=abs(wN.x)>.5?wP.zy:abs(wN.y)>.5?wP.xz:wP.xy;float A=texture2D(map,q*.5).r;vec3 M=texture2D(mur,vec2(q.x/21.,.35+q.y/26.)).rgb;c*=(.5+.75*M.g)*(.75+.5*A);c=mix(c,c*.5,M.r*.5);
if(vG>.5&&vG<1.5&&abs(wN.y)<.5){vec2 v=vec2(q.x/2.75,wP.y<5.?wP.y/5.:(wP.y-5.3)/3.0),f=vec2(fract(v.x),fract(v.y)),w=fwidth(v)*.7;bool b=wP.y<5.;float l=b?.34:.21,h0=b?.0:.18,h1=b?.62:.60,r=b?.22:.14;float x=abs(f.x-.5),d=f.y<h1?l-x:l-length(vec2(x,(f.y-h1)*l/r));float o=smoothstep(-w.x,w.x,d)*(b?1.:smoothstep(h0-w.y,h0+w.y,f.y)),d2=f.y<h1?l+.07-x:l+.07-length(vec2(x,(f.y-h1)*(l+.07)/(r+.05)));float e=smoothstep(-w.x,w.x,d2)*(b?1.:smoothstep(h0-.07-w.y,h0-.07+w.y,f.y));c=mix(c,vec3(.19,.085,.055)*(.6+.7*A),step(5.3,wP.y)*.45*(1.-e));c=mix(c,vec3(.27,.24,.19)*(.6+.6*A),e);float h=hb(floor(v)+(b?7.:0.));c=mix(c,vec3(.035,.042,.05)+.03*h,o);fe=vec3(1.,.5,.16)*o*step(.86,h)*.32;}
else if(vG>1.5&&vG<2.5&&abs(wN.y)<.5){float k=.5+.5*sin(q.x*20.);c*=mix(.75+.4*k,.95,smoothstep(.1,.4,fwidth(q.x)*3.));vec2 v=vec2(q.x/6.5,wP.y/8.2),f=fract(v);float p=step(abs(f.x-.5),.28)*step(f.y,.60);c=mix(c,vec3(.075,.12,.14)*(.7+.5*A),p);}
else if(vG>2.5)fe=vec3(1.,.6,.25)*2.;
c*=mix(.6,1.,smoothstep(0.,2.5,wP.y));diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(m,e),t(m,46e3,45)};let v=new Ye(g,A);return v.renderOrder=4,r.add(v),r}var Oi=Math.random,vt=(i,e)=>i+Oi()*(e-i),Vf=(i,e,t)=>{let n=i.sampleRate,r=e*n|0,s=n*1.5|0,o=i.createBuffer(2,r,n);for(let c=0;c<2;c++){let a=new Float32Array(r+s),l=0,u=0,f=0,h=0;for(let g=0;g<r+s;g++){let A=Oi()*2-1;t?(l=(l+.02*A)/1.02,a[g]=l*3.5):(u=.99765*u+A*.099,f=.963*f+A*.2965,h=.57*h+A*1.0527,a[g]=(u+f+h+A*.1848)*.16)}let p=o.getChannelData(c);for(let g=0;g<r;g++)if(g<s){let A=g/s;p[g]=a[g]*Math.sqrt(A)+a[r+g]*Math.sqrt(1-A)}else p[g]=a[g]}return o};function wx(i,e){let t=(M,C)=>{let w=i.createGain();return w.gain.value=M,w.connect(C),w},n=(M,C,w,O)=>{let ie=i.createBiquadFilter();return ie.type=M,ie.frequency.value=C,ie.Q.value=w,ie.connect(O),ie},r=(M,C)=>{if(!i.createStereoPanner)return C;let w=i.createStereoPanner();return w.pan.value=M,w.connect(C),w},s=i.createDynamicsCompressor();s.threshold.value=-20,s.ratio.value=3,s.attack.value=.02,s.release.value=.4,s.connect(e);let o=n("highpass",115,.3,n("lowpass",5e3,.3,t(1.5,s))),c=i.createConvolver();{let M=i.sampleRate,C=M*2.8|0,w=i.createBuffer(2,C,M);for(let O=0;O<2;O++){let ie=w.getChannelData(O),te=0;for(let ae=0;ae<C;ae++){let U=ae/C,H=.1+.5*Math.pow(1-U,2);te+=H*(Oi()*2-1-te),ie[ae]=te*Math.pow(1-U,2.6)*Math.min(1,ae/(M*.02))}}c.buffer=w}c.connect(t(.9,o));let a=(M,C,w=1)=>{let O=i.createBufferSource();return O.buffer=M,O.loop=!0,O.playbackRate.value=w,O.connect(C),O.start(0,Oi()*M.duration),O},l=Vf(i,11,!0),u=Vf(i,13,!1),f=t(.16,o);a(l,n("lowpass",520,.2,f));let h=t(.018,o),p=n("bandpass",420,.5,h);a(u,p,.8);let g=r(0,o),A=t(.8,g),v=t(.035,A);a(u,n("bandpass",620,.45,n("lowpass",1500,.3,v)),.9);let m=[0,1].map(M=>{let C=r(M?.35:-.35,A),w=t(0,C),O=n("bandpass",560,.5,n("lowpass",2200,.3,w));return a(u,O,M?1:.86),{g:w,f:O,t:vt(0,2)}}),S=(M,C,w)=>{let O=i.createOscillator(),ie=t(0,r(C,A)),te=vt(260,620),ae=vt(.05,.11);O.frequency.setValueAtTime(te,M),O.frequency.exponentialRampToValueAtTime(te*vt(1.25,1.7),M+ae),ie.gain.setValueAtTime(0,M),ie.gain.linearRampToValueAtTime(w,M+.012),ie.gain.exponentialRampToValueAtTime(1e-4,M+ae+.05),O.connect(ie),ie.connect(c),O.start(M),O.stop(M+ae+.08)},E=(M,C,w,O)=>{let ie=vt(.34,.55),te=i.createOscillator(),ae=i.createOscillator(),U=r(C,o),H=i.createGain(),$=n("lowpass",2100,.4,H),B=n("bandpass",1250,.7,$);te.type="triangle",ae.type="sawtooth";let Z=t(1,B),X=t(.16,B);te.connect(Z),ae.connect(X);for(let oe of[te,ae])oe.frequency.setValueAtTime(O*.8,M),oe.frequency.linearRampToValueAtTime(O*1.16,M+ie*.28),oe.frequency.linearRampToValueAtTime(O*1.04,M+ie*.6),oe.frequency.exponentialRampToValueAtTime(O*.68,M+ie),oe.start(M),oe.stop(M+ie+.1);H.gain.setValueAtTime(0,M),H.gain.linearRampToValueAtTime(w,M+ie*.25),H.gain.linearRampToValueAtTime(w*.7,M+ie*.6),H.gain.linearRampToValueAtTime(0,M+ie+.05),H.connect(t(.22,U)),H.connect(t(.8,c))},x=M=>{let C=vt(2.4,3.4),w=t(0,n("lowpass",520,.3,t(.35,c)));w.gain.setValueAtTime(0,M),w.gain.linearRampToValueAtTime(.21,M+.9),w.gain.setValueAtTime(.21,M+C-.6),w.gain.linearRampToValueAtTime(0,M+C+1.2);for(let[O,ie]of[[116.5,1],[174.6,.7],[233,.45],[349,.16]]){let te=i.createOscillator();te.type="triangle",te.frequency.setValueAtTime(O*.985,M),te.frequency.linearRampToValueAtTime(O,M+.8),te.connect(t(ie,w)),te.start(M),te.stop(M+C+1.4)}},N=(M,C)=>{let w=vt(.9,1.12),O=r(C,c);for(let[ie,te,ae]of[[523,1,2.2],[1046*1.003,.35,1.4],[1410,.18,.8]]){let U=i.createOscillator(),H=t(0,O);U.frequency.value=ie*w,H.gain.setValueAtTime(0,M),H.gain.linearRampToValueAtTime(.075*te,M+.012),H.gain.exponentialRampToValueAtTime(5e-5,M+ae),U.connect(H),U.start(M),U.stop(M+ae+.1)}},R=i.currentTime,d={v:R,c:R+vt(5,9),h:R+vt(28,45),m:R+vt(11,18),l:R};return{avance(M=1.2){let C=i.currentTime+M;for(let w of m)for(;w.t+R<C;){let O=Math.max(i.currentTime,w.t+R),ie=vt(.7,1.9),te=vt(1.4,3.6),ae=vt(.07,.34);w.g.gain.cancelScheduledValues(O),w.g.gain.setTargetAtTime(ae,O,ie*.4),w.g.gain.setTargetAtTime(.008,O+ie,te*.38),w.f.frequency.setTargetAtTime(vt(620,900),O,ie*.5),w.f.frequency.setTargetAtTime(vt(330,460),O+ie,te*.4);let U=Oi()*5|0;for(let H=0;H<U;H++)S(O+ie+vt(0,te*.7),vt(-.5,.5),vt(.014,.045));w.t+=ie+te+vt(0,3.2)*Oi()}for(;d.l<C;)f.gain.setTargetAtTime(vt(.09,.21),d.l,3),h.gain.setTargetAtTime(vt(.006,.034),d.l,2.6),p.frequency.setTargetAtTime(vt(330,560),d.l,3),d.l+=vt(5,9);for(;d.c<C;){let w=2+(Oi()*3|0),O=vt(-.8,.8),ie=vt(.11,.21),te=vt(820,1020),ae=d.c;for(let U=0;U<w;U++)E(ae,O+U*.06*(O>0?-1:1),ie*(1-U*.15),te*(1-U*.025)),ae+=vt(.5,.8);d.c+=vt(16,38)}for(;d.m<C;){let w=vt(-.6,.6);N(d.m,w),Oi()<.6&&N(d.m+vt(.6,1.3),w),d.m+=vt(14,32)}for(;d.h<C;)x(d.h),d.h+=vt(95,170)},place(M,C,w){let O=i.currentTime;A.gain.setTargetAtTime(.3+.75*Math.exp(-Math.max(0,C)/9),O,.35),g.pan&&g.pan.setTargetAtTime(Math.sin(w)*.55,O,.25)}}}function Hf(i){let e=null,t=null,n=null,r=!0;try{r=localStorage.getItem("bd_son")!=="0"}catch{}let s=document.createElement("button");s.id="son",s.type="button",s.style.cssText="width:44px;justify-content:center;margin-left:auto;background:none;border:0;padding:0;pointer-events:auto;cursor:pointer;touch-action:manipulation";let o=()=>{s.setAttribute("aria-label",r?"Couper le son":"Mettre le son"),s.setAttribute("aria-pressed",r),s.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>'+(r?'<path d="M15.5 9a4.2 4.2 0 010 6M18 6.5a7.8 7.8 0 010 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>')+"</svg>"};o();let c=document.querySelector(".haut");c.insertBefore(s,c.children[1]||null);let a=()=>{if(!(!r||document.hidden))try{if(!e){let f=window.AudioContext||window.webkitAudioContext;if(!f)return;e=new f,n=e.createGain(),n.gain.value=0,n.connect(e.destination),t=wx(e,n),t.place(i.x,i.z,i.a),t.avance()}e.state!=="running"&&e.resume().catch(()=>{}),n.gain.cancelScheduledValues(e.currentTime),n.gain.setTargetAtTime(.9,e.currentTime,1.1)}catch(f){console.warn("son",f)}},l=()=>{e&&(n.gain.cancelScheduledValues(e.currentTime),n.gain.setTargetAtTime(0,e.currentTime,.12),setTimeout(()=>{(!r||document.hidden)&&e.state==="running"&&e.suspend().catch(()=>{})},600))};for(let f of["pointerdown","pointerup","pointercancel","touchstart","touchend"])s.addEventListener(f,h=>h.stopPropagation());s.addEventListener("click",f=>{f.stopPropagation(),r=!r;try{localStorage.setItem("bd_son",r?"1":"0")}catch{}o(),r?a():l()});let u=f=>{s.contains(f.target)||(!e||e.state!=="running")&&a()};for(let f of["touchend","pointerup","click"])addEventListener(f,u,{capture:!0,passive:!0});return document.addEventListener("visibilitychange",()=>document.hidden?l():e&&a()),addEventListener("pagehide",()=>{e&&e.suspend().catch(()=>{})}),setInterval(()=>{e&&e.state==="running"&&r&&!document.hidden&&(t.place(i.x,i.z,i.a),t.avance())},400),{etat:()=>e?e.state+" "+n.gain.value.toFixed(2):"attente"}}async function Wf({mat:i,cube:e,temps:t,pile:n,outils:r}){let{L:s,met:o,bo:c,tige:a,M:l,MP:u,tracteur:f,ROUES:h,formeRoue:p,profil:g}=r,A=new bt,v=[],m=3,S=21.3,E="#a8721a",x="#8f6118",N="#4a5054",R="#22272a",d="#b9b3a4",M="#6d675c",C=(...T)=>c(...T,v),w=(T,V,J,D,Y=13,z=8,j)=>a(T,V,J,D,Y,z,v,j),O=(T,V,J="#a8790f")=>{let D=Math.hypot(V[0]-T[0],V[1]-T[1],V[2]-T[2]),Y=Math.max(1,Math.round(D/2));for(let z of[.55,1.05])w([T[0],T[1]+z,T[2]],[V[0],V[1]+z,V[2]],.022,J,13,4);for(let z=0;z<=Y;z++){let j=z/Y,he=T[0]+(V[0]-T[0])*j,_=T[1]+(V[1]-T[1])*j,I=T[2]+(V[2]-T[2])*j;w([he,_,I],[he,_+1.05,I],.022,J,13,4)}},ie=29,te=46,ae=(T,V,J,D=E,Y=x)=>{let j=[T-8.4,T+8.4];for(let L of j)for(let W of[m,S]){C(L-.65,L+.65,2.3,ie+1.6,W-.75,W+.75,D,13.4),C(L-.95,L+.95,2.1,3.1,W-.9,W+.9,Y,13.4);for(let K of[9,15.5,22.5])C(L-.7,L+.7,K,K+.18,W-.8,W+.8,Y,13.4)}for(let L of[m,S]){C(T-8.4,T+8.4,2.5,3.9,L-.55,L+.55,D,13.4),C(T-8.4,T+8.4,ie-.2,ie+1.5,L-.6,L+.6,D,13.4);for(let W of j){C(W-2.9,W+2.9,1.45,2.15,L-.42,L+.42,Y,13.4);for(let K of[-1,1]){C(W+K*1.5-1.15,W+K*1.5+1.15,.62,1.5,L-.36,L+.36,"#000000",16);for(let P of J?[-.62,.62]:[0]){let xe=new Qe(.4,.4,.2,J?18:8);if(xe.rotateX(Math.PI/2),xe.translate(W+K*1.5+P,.41,L),o(xe,"#6a6c6a",5,v),J){let Ce=new Qe(.47,.47,.05,18);Ce.rotateX(Math.PI/2),Ce.translate(W+K*1.5+P,.41,L+.11),o(Ce,N,5,v);let _e=new Qe(.15,.15,.52,10);_e.rotateX(Math.PI/2),_e.translate(W+K*1.5+P,.41,L),o(_e,R,5,v)}}}}if(J)for(let W of[-1,1])w([T+W*(8.4+2.9),.95,L],[T+W*(8.4+3.5),.95,L],.13,R,9,12),C(T+W*(8.4+2.75)-.1,T+W*(8.4+2.75)+.1,.5,1.45,L-.4,L+.4,"#8a1c10",13)}for(let L of j)C(L-.55,L+.55,12.6,14.1,m,S,D,13.4),C(L-.5,L+.5,ie-.2,ie+1.3,m,S,D,13.4),w([L,14,m+.5],[L,ie-.2,(m+S)/2],.34,D,13.4,12),w([L,14,S-.5],[L,ie-.2,(m+S)/2],.34,D,13.4,12);let he=ie+1.5,_=he+1.9;for(let L of[-1,1]){let W=T+L*2.9;C(W-.45,W+.45,he,_,0,34,D,13.4),V?w([W,_-.9,0],[W,_+24.6,-5.2],.62,D,13.4,8):C(W-.45,W+.45,he,_-.1,-25,-.25,D,13.4)}if(!V)for(let L of[-25,-17,-8,-1.5])C(T-2.9,T+2.9,he+.3,_-.3,L,L+.6,Y,13.4);for(let L of[9,26,33.3])C(T-2.9,T+2.9,he+.3,_-.3,L,L+.6,Y,13.4);let I=5.2;for(let L of[-1,1]){let W=T+L*2.7;w([T+L*8.4,ie+1.4,m],[W,te,I],.42,D,13.4,12,.34),w([W,te,I],[T+L*8.4,ie+1.4,S],.24,D,13.4,10),w([W,te,I],[T+L*2.9,_,32],.1,Y,13.4,6),V?w([W,te,I],[T+L*2.9,_+20,-4.3],.1,Y,13.4,6):(w([W,te,I],[T+L*2.9,_,-11],.1,Y,13.4,6),w([W,te,I],[T+L*2.9,_,-23],.1,Y,13.4,6))}C(T-3.2,T+3.2,te-.35,te+.45,I-.5,I+.5,D,13.4),C(T-4.9,T+4.9,38.6,39.2,m+.9,m+1.5,Y,13.4),C(T-3.5,T+3.5,_,_+.25,15,29,N,13),C(T-3.2,T+3.2,_+.25,_+4.4,16,28,d,13),C(T-3.4,T+3.4,_+4.4,_+4.65,15.8,28.2,"#1c4a5c",13)},U=41,H=8.4,$=ie+1.5,B=$+1.9;ae(U,!1,!0);{for(let T of[-1,1])O([U+T*3.75,B,-24.5],[U+T*3.75,B,14.6]),C(U+T*3.35,U+T*3.35+.9*(T>0?1:0)+(T<0?-0:0)+.02,B-.08,B,-24.6,15,N,13);O([U-3.9,B+.25,15],[U-3.9,B+.25,29]);for(let T=17.5;T<27;T+=2.2)C(U-3.23,U-3.19,B+2,B+3.1,T,T+1.3,"#000000",14);for(let T=0;T<7;T++)C(U-3.24,U-3.19,B+.7+T*.13,B+.77+T*.13,20,24,R,13);O([U-H-.55,14.1,m+.9],[U-H-.55,14.1,S-.9]),O([U+H+.55,14.1,m+.9],[U+H+.55,14.1,S-.9]);{let T=U-H-1.55,V=S-5.6,J=S-1.1,D=3.1,Y=1,z=6,j=(ie-3.1+.6)/z;C(T-.5,T+.9,D-.08,D,J-.1,J+1.1,N,13);for(let he=0;he<z;he++){let _=Y>0?J:V,I=Y>0?V:J,L=T+(he%2?.42:-.42);for(let K of[-.34,.34])w([L+K,D,_],[L+K,D+j,I],.07,x,13,5);for(let K=1;K<15;K++){let P=K/15,xe=_+(I-_)*P;C(L-.34,L+.34,D+j*P-.02,D+j*P+.02,xe-.13,xe+.13,N,13)}O([L+(he%2?.36:-.36),D,_],[L+(he%2?.36:-.36),D+j,I]),D+=j;let W=Y>0?V-1.1:J;C(T-.85,T+.85,D-.08,D,W,W+1.1,N,13),O([T-.85,D,W],[T-.85,D,W+1.1]),w([T+.85,D-.06,W+.5],[U-H,D-.06,W+.5],.06,x,13,5),Y=-Y}}{let T=[U-H+4.4,5.9,m+.95];for(let J of[-.22,.22]){let D=new Or(1.75,.06,6,36);D.translate(T[0],T[1],T[2]+J),o(D,x,13,v);for(let Y=0;Y<5;Y++){let z=Y*.6283;w([T[0]-Math.cos(z)*1.72,T[1]-Math.sin(z)*1.72,T[2]+J],[T[0]+Math.cos(z)*1.72,T[1]+Math.sin(z)*1.72,T[2]+J],.035,x,13,4)}}let V=new Qe(1.25,1.25,.34,28);V.rotateX(Math.PI/2),V.translate(...T),o(V,"#17191b",9,v),C(T[0]-.3,T[0]+.3,3.9,5.8,m+.5,m+.75,x,13),w([T[0]-1.25,T[1],T[2]],[T[0]-1.25,.05,T[2]+.1],.04,"#17191b",9,6)}C(U-H+.66,U-H+1.3,3.9,5.7,S-.5,S+.4,"#8f8a7c",13);for(let T of[-1,1])for(let V of[6.5,17.5])C(U+T*(H-.7)-.25,U+T*(H-.7)+.25,12.15,12.6,V-.4,V+.4,R,13),C(U+T*(H-.7)-.2,U+T*(H-.7)+.2,12.1,12.16,V-.34,V+.34,"#f0dcae",15);for(let T of[-20,-5,26])for(let V of[-1,1])C(U+V*2.9-.3,U+V*2.9+.3,$-.45,$,T-.4,T+.4,R,13),C(U+V*2.9-.25,U+V*2.9+.25,$-.5,$-.44,T-.34,T+.34,"#f0dcae",15);for(let T of[-2.7,2.7]){let V=new Bt(.22,12,8);V.translate(U+T,te+.75,5.2),o(V,"#d0200f",15,v)}for(let T of[U-H,U+H])for(let V of[m,S])C(T-.67,T+.67,3.9,5.3,V-.77,V+.77,"#000000",16)}function Z(T){return T}let X=13.4,oe=6.6;{C(U-3.3,U+3.3,$-.55,$-.1,X-2.6,X+2.6,N,13);for(let Y of[-1,1])for(let z of[-2,2])C(U+Y*2.9-.5,U+Y*2.9+.5,$-.1,$+0,X+z-.3,X+z+.3,R,5);let T=U-3.6,V=U-1.2,J=X-5.4,D=X-2.9;C(T,V,$-3.4,$-.55,J,D,d,13),C(T-.04,V+.04,$-3,$-1.35,J-.03,D+.03,"#000000",14);for(let Y of[T,V])for(let z of[J,D])C(Y-.06,Y+.06,$-3.4,$-.55,z-.06,z+.06,d,13);C(T-.15,V+.15,$-.6,$-.45,J-.15,D+.15,"#1c4a5c",13),C(U-3.3,U-1,$-.5,$-.2,J,X-2,N,13)}let Q=new bt,ce=[];{let T=(...Y)=>c(...Y,ce),V=oe+2.59;T(-5.9,5.9,V+.1,V+.42,-.35,.35,"#b0591a",13);for(let Y of[-1,1]){T(Y*5.95-.16,Y*5.95+.16,V+.02,V+.4,-1.22,1.22,"#b0591a",13);for(let z of[-1.16,1.16])T(Y*6.02-.12,Y*6.02+.12,V-.28,V+.25,z-.1,z+.1,R,13)}T(-1.9,1.9,V+.42,V+.95,-1,1,"#a8690f",13),T(-1.5,1.5,V+.95,V+1.25,-.8,.8,N,13);for(let Y of[-1.7,1.7])for(let z of[-.85,.85]){let j=new Qe(.34,.34,.14,16);j.rotateX(Math.PI/2),j.translate(Y*.8,V+1.35,z),o(j,R,5,ce);for(let he of[-.3,.3])a([Y*.8+he,V+1.35,z],[Y*1.5+he,$-.4,z*2.1],.022,"#1b1e20",9,4,ce)}let J=new Ye(Mt(ce),l);J.castShadow=J.receiveShadow=!0;let D=n([[0,oe,0,0]]);Q.add(J,D),Q.position.set(U,0,X),A.add(Q)}let q=[];{let T=s.length,V=h.length;f(0,0,"#a8690f",1);let J=s.splice(T),D=h.splice(V),Y=new ot().makeRotationY(Math.PI/2).setPosition(U-5.3,0,X);for(let z of J)z.applyMatrix4(Y),v.push(z);for(let[z,j,he,_,I]of D)q.push([U-5.3+he,j,X-z,_,I]);for(let z of[-.5,.5])C(U-6.2,U+6.4,1.02,1.34,X+z-.08,X+z+.08,"#2b3033",13);for(let z=0;z<8;z++)C(U-6.1+z*1.76,U-5.95+z*1.76,1.2,1.36,X-1.2,X+1.2,"#2b3033",13);for(let z of[-1.2,1.2])C(U-6.2,U+6.4,1.18,1.36,X+z-.05,X+z+.05,"#8a1c10",13);C(U+6.3,U+6.45,.6,1.36,X-1.2,X+1.2,"#000000",16);for(let z of[3.6,4.9])for(let j of[-1,1])q.push([U+z,.5,X+j*.93,.5,.5])}{let T=new _n(p(),l,q.length),V=new ot,J=new It().setFromAxisAngle(new re(0,1,0),Math.PI/2);q.forEach(([D,Y,z,j,he],_)=>{V.compose(new re(D,Y,z),J,new re(he,j,j)),T.setMatrixAt(_,V)}),T.computeBoundingSphere(),T.castShadow=T.receiveShadow=!0,A.add(T)}C(23,170,-.02,.012,S-.16,S+.16,"#1d1b19",9),C(23,170,0,.045,S-.035,S+.035,"#8b8a86",5);for(let T of[m,S])C(23,23.5,0,1.25,T-.45,T+.45,"#000000",16),w([23.5,1,T],[23.8,1,T],.16,R,9,12),C(22.3,23.1,0,.5,T-.35,T+.35,M,17);let k=21;for(let T=1;T<33;T+=2.06){if(T>10.1&&T<16.2)continue;let V=s.length;g(T,T+1.98,k),v.push(...s.splice(V))}{C(k-.22,k+.22,0,1.05,10-.22,10+.18,"#a8690f",13),C(k-.25,k+.25,1.05,1.12,10-.25,10+.21,R,13);for(let V=0;V<13;V++)C(k-.04,k+.04,.9,1.02,10+.25+V*.48,10+.25+(V+1)*.48,V%2?"#9d978a":"#8a1c10",13);w([k,0,10+6.5],[k,.9,10+6.5],.035,"#2b3134",5)}for(let T of[17,19.9,26.6,28.9])w([k+.02,0,T],[k+.02,3.3,T],.045,"#7b8080",5,8);{let T=[];for(let V=0;V<2;V++)for(let J=0;J<2;J++)for(let D=0;D<[[4,3],[3,4]][V][J];D++)T.push([88+V*2.62,D*2.602,12+J*12.8,-Math.PI/2]);A.add(n(T))}ae(118,!0,!1,"#5f6c72","#525e63");{let T=(V,J,D,Y,z="#9a8433")=>C(V,J,.004,.011,D,Y,z,5);for(let V of[11.55,15.25])for(let J=22;J<84;J+=4.2)T(J,J+2.6,V-.07,V+.07);for(let V of[26.5,64]){T(V,V+2.2,X-.09,X+.09,"#a8a294");for(let J of[-1,1])for(let D=0;D<7;D++)T(V-.62+D*.12,V-.48+D*.12,X+J*(.06+D*.07)-.05,X+J*(.06+D*.07)+.05,"#a8a294")}for(let V of[S-2.3,S+1.9])T(U-H-3.6,U+H+3.6,V-.06,V+.06);for(let V=U-H-3.4;V<U+H+3;V+=1.5)for(let J of[S-2.1,S+1.05])for(let D=0;D<5;D++)T(V+D*.16,V+.3+D*.16,J+D*.16,J+.17+D*.16)}{let T=(J,D,Y)=>{C(J-.62,J+.62,.14,.2,D-.42,D+.42,Y,13);for(let z of[-1,1])C(J+z*.6-.03,J+z*.6+.03,.14,.86,D-.42,D+.42,Y,13),C(J-.62,J+.62,.14,.86,D+z*.4-.03,D+z*.4+.03,Y,13),C(J+z*.45-.08,J+z*.45+.08,0,.14,D-.42,D+.42,R,13);for(let z=0;z<16;z++){let j=z*37%16/16-.5,he=z*53%16/16-.5;C(J+j*1-.07,J+j*1+.07,.68+z%3*.05,.8+z%3*.05,D+he*.62-.05,D+he*.62+.05,z%4?"#8a6a2a":"#5c5f5e",5)}};T(23.1,26.2,"#2c5a78"),T(24.6,26.25,"#8a1c10");let V=(J,D,Y=0)=>{for(let z of[-.5,0,.5])C(J-.6,J+.6,Y+.02,Y+.1,D+z-.05,D+z+.05,"#6a4c2c",9);for(let z=0;z<6;z++)C(J-.6+z*.21,J-.45+z*.21,Y+.1,Y+.13,D-.5,D+.5,"#8a6a42",9)};V(23.2,29.2),V(23.2,29.2,.13),V(23.25,29.15,.26),V(25.1,29.3);for(let[J,D,Y,z]of[[-.55,0,-.45,.45],[.04,.56,-.45,.02],[.04,.56,.06,.46]])C(25.1+J,25.1+D,.13,.13+(J<0?.78:Y<0?.55:.62),29.3+Y,29.3+z,J<0?"#7d6038":"#8f7045",9);for(let J of[.35,.72])C(24.54,25.11,0+J,J+.05,28.84,29.76,"#4a3a22",9);for(let J=0;J<4;J++){let D=new Or(.38,.15,8,20);D.rotateX(Math.PI/2),D.translate(27+J%2*.05,.15+J*.28,29.1+J%3*.04),o(D,"#17191b",9,v)}C(28.6,31,.16,.24,27.9,29.5,N,13),C(28.8,29,0,.16,27.9,29.5,R,13),C(30.6,30.8,0,.16,27.9,29.5,R,13);for(let[J,D,Y,z]of[[28.6,27.9,31,27.9],[28.6,29.5,31,29.5],[28.6,27.9,28.6,29.5],[31,27.9,31,29.5]])O([J,.24,D],[Y,.24,z],"#b8860f");for(let[J,D]of[[28.6,27.9],[31,27.9],[28.6,29.5],[31,29.5]])w([J,.2,D],[29.8,2.5,28.7],.03,R,5,6);for(let J=0;J<6;J++)w([28.9+J*.12,.27,28.9],[30.9,.27+J*.02,28.3+J*.1],.02,"#7d8282",5,5);for(let[J,D]of[[23.4,16.3],[26.2,16.5],[29,16.4],[24.6,10.5],[28.2,10.4]])C(J-.19,J+.19,0,.04,D-.19,D+.19,R,9),w([J,.04,D],[J,.66,D],.14,"#b5401a",9,12,.03),w([J,.3,D],[J,.43,D],.098,"#c9c2b0",9,12,.073);{let D=24.099999999999998;C(25.2-1.15,25.2+1.15,0,.15,D-1.05,D+1.05,M,17),C(25.2-1.05,25.2+1.05,.15,2.55,D-.95,D+.95,"#8f8a7c",13),C(25.2-1.07,25.2+.4,1.15,2.1,D-.97,D+.97,"#000000",14);for(let[Y,z]of[[-.8,-.29],[-.25,.26],[.3,.8]])C(25.2-1.076,25.2-1.068,1.25,2,D+Y,D+z,"#8a5a24",15);for(let Y=0;Y<5;Y++)C(25.2-1.084,25.2-1.077,1.8+Y*.04,1.825+Y*.04,D-.8,D-.29,"#8a8272",13);C(25.2-1.084,25.2-1.077,1.25,1.34,D-.8,D+.8,"#1a1511",9),C(25.2-1.084,25.2-1.077,1.34,1.44,D+.42,D+.5,"#1a1511",9),C(25.2-1.084,25.2-1.077,1.34,1.6,D-.16,D+.1,"#1a1511",9),C(25.2-1.084,25.2-1.077,1.34,1.52,D+.6,D+.72,"#8a1c10",13),C(25.2-1.12,25.2-1.05,1.1,1.15,D-.97,D+.97,"#6d7274",13),C(25.2-1.25,25.2+1.25,2.55,2.67,D-1.15,D+1.15,"#1c4a5c",13),C(25.2+.55,25.2+1,.2,2.2,D-.975,D-.955,"#1c4a5c",13),w([25.2+.2,2.67,D+.5],[25.2+.2,4,D+.5],.009,R,5,5),C(25.2-.9,25.2-.4,2.67,3,D-.3,D+.2,"#8a8f90",13)}}{let T=[];for(let J of[-1,1])for(let D of[6.5,17.5])T.push([U+J*(H-.7),12,D,1,.72,.38]);for(let J of[-20,-5,26])for(let D of[-1,1])T.push([U+D*2.9,$-.6,J,1,.72,.38]);for(let[J,D]of[[-36.7,33],[-59.5,14.5]])for(let Y of[-1.1,-.4,.4,1.1])T.push([J+Y,14.9,D-.2,1,.72,.38]);let V=(J,D,Y)=>{let z=new st;z.setAttribute("position",new Je(new Float32Array(J.flatMap(W=>W.slice(0,3))),3)),z.setAttribute("color",new Je(new Float32Array(J.flatMap(W=>W.slice(3))),3));let j=document.createElement("canvas");j.width=j.height=64;let he=j.getContext("2d"),_=he.createRadialGradient(32,32,0,32,32,32);_.addColorStop(0,"rgba(255,255,255,1)"),_.addColorStop(.12,"rgba(255,255,255,.55)"),_.addColorStop(.4,"rgba(255,255,255,.13)"),_.addColorStop(1,"rgba(255,255,255,0)"),he.fillStyle=_,he.fillRect(0,0,64,64);let I=new Nr({size:D,vertexColors:!0,map:new mn(j),transparent:!0,depthWrite:!1,blending:xi,opacity:Y,fog:!1}),L=new Ss(z,I);return L.renderOrder=18,A.add(L),L};V(T,2.6,.55),A.userData.rouge=V([[U-2.7,te+.8,5.2,1,.1,.05],[U+2.7,te+.8,5.2,1,.1,.05],[118-2.7,te+.8,5.2,1,.1,.05],[118+2.7,te+.8,5.2,1,.1,.05]],4.2,1)}{let T=[],V=[],J=(I,L,W,K)=>{for(let P of[I,L,W])T.push(...P),V.push(K,K,K*.97)};J([-.07,0,-.02],[.07,0,-.02],[0,.05,.34],.62),J([-.07,0,-.02],[0,-.06,.05],[.07,0,-.02],.42),J([-.07,0,-.02],[.07,0,-.02],[0,.02,-.34],.6),J([-.1,0,-.32],[.1,0,-.32],[0,.02,-.12],.62);for(let I of[-1,1])J([I*.05,.02,.14],[I*.05,.02,-.08],[I*.36,.07,.12],.55),J([I*.05,.02,-.08],[I*.36,.07,-.05],[I*.36,.07,.12],.55),J([I*.36,.07,.12],[I*.36,.07,-.05],[I*.66,.03,-.06],.36),J([I*.66,.03,-.06],[I*.6,.04,.02],[I*.36,.07,.12],.2);let D=new st;D.setAttribute("position",new Je(new Float32Array(T),3)),D.setAttribute("color",new Je(new Float32Array(V),3));let Y=9,z=new Xt({vertexColors:!0,side:Ht}),j=new _n(D,z,Y),he=new ot;[[30,17,-14,13,.21],[34,20,-10,17,-.17],[24,14,-22,10,.26],[6,24,-26,20,.14],[-34,13,-12,12,-.22],[-44,19,2,18,.15],[46,38,2,15,.19],[14,11.5,-30,9,.28],[60,27,12,22,-.13]].forEach(([I,L,W,K,P],xe)=>{he.set(I,K,P,0,L,xe*1.7,0,0,W,0,0,0,0,0,0,1),j.setMatrixAt(xe,he)}),z.onBeforeCompile=I=>{I.uniforms.tps=t,I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
uniform float tps;`).replace("#include <begin_vertex>",`vec3 C=instanceMatrix[0].xyz;float R=instanceMatrix[1].x,W=instanceMatrix[2].x,F=instanceMatrix[1].y,a=F+tps*W,sg=sign(W);
vec3 transformed=position*1.35;float ba=smoothstep(.1,.5,sin(tps*.55+F*2.3))*sin(tps*9.+F)*.45+.10;transformed.y+=abs(position.x)*ba*1.35;transformed.x*=1.-.12*abs(ba);
float ro=-.35*sg;transformed.xy=mat2(cos(ro),sin(ro),-sin(ro),cos(ro))*transformed.xy;vec2 av=vec2(-sin(a),cos(a))*sg,co=vec2(av.y,-av.x);transformed=vec3(C.x,C.y+sin(tps*.3+F)*1.2,C.z)+vec3(cos(a)*R+co.x*transformed.x+av.x*transformed.z,transformed.y,sin(a)*R+co.y*transformed.x+av.y*transformed.z);`).replace("#include <project_vertex>","vec4 mvPosition=viewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;")},j.frustumCulled=!1,A.add(j)}let ue=[0,1].map(T=>{let V=new Ye(Mt(v.filter(J=>{let D=J.attributes.peint.array[3];return(D<4.5||D>16.5)==!!T})),T?u:l);return V.castShadow=V.receiveShadow=!0,A.add(V),V}),ve=(T,V,J,D,Y,z,j)=>{let he=document.createElement("canvas");he.width=1024,he.height=Math.round(1024*V/T);let _=he.getContext("2d");j(_,he.width,he.height,(K,P,xe,Ce,_e)=>{_.fillStyle=_e,_.font=`700 ${Ce}px Oswald`,_.letterSpacing="4px",_.textAlign="center",_.textBaseline="middle",_.fillText(K,P,xe)});let I=new mn(he);I.colorSpace=At,I.anisotropy=4;let L=new nn({map:I,color:"#c4c4c4",alphaTest:.5});L.onBeforeCompile=K=>i(K,e);let W=new Ye(new xt(T,V),L);W.position.set(J,D,Y),W.rotation.y=z,W.receiveShadow=!0,A.add(W)},G="#b7962e",ne="#1b1d1f",le="#e6dfcc";return ve(3.3,1.35,k-.05,2.55,18.45,-Math.PI/2,(T,V,J,D)=>{T.fillStyle=G,T.fillRect(0,0,V,J),T.strokeStyle=ne,T.lineWidth=14,T.strokeRect(18,18,V-36,J-36),D("ZONE DE LEVAGE",V/2,J*.36,122,ne),D("ON NE PASSE PAS SOUS LA CHARGE",V/2,J*.72,56,ne)}),ve(9,1.1,U-H-.56,13.35,(m+S)/2,-Math.PI/2,(T,V,J,D)=>{T.fillStyle=E,T.clearRect(0,0,V,J),D("PORTIQUE 3",V*.36,J*.53,96,"#1b1d1f"),D("45 T",V*.8,J*.53,96,"#1b1d1f")}),ve(2.7,1.9,k-.05,2.25,27.75,-Math.PI/2,(T,V,J,D)=>{T.fillStyle="#d8d2c0",T.fillRect(0,0,V,J),T.fillStyle="#1f5a45",T.fillRect(0,0,V,J*.24),T.strokeStyle="#1f5a45",T.lineWidth=14,T.strokeRect(7,7,V-14,J-14),D("S\xC9CURIT\xC9",V/2,J*.13,118,le),D("JOURS SANS ACCIDENT",V*.36,J*.39,62,ne),D("RECORD \xC0 BATTRE",V*.36,J*.62,62,ne),D("JOURS SANS PASTIS",V*.36,J*.84,62,ne),[["3",.39],["4",.62],["0",.84]].forEach(([Y,z])=>{T.fillStyle="#1b1d1f",T.fillRect(V*.74,J*(z-.095),V*.17,J*.19),D(Y,V*.825,J*z,110,"#e8c23a")})}),A.userData.allege=()=>ue.forEach(T=>jr(T)),A.userData.vit=T=>{A.userData.rouge.material.opacity=.25+.75*Math.pow(.5+.5*Math.sin(T*2.1),3),Q.rotation.z=0,Q.position.x=U+Math.sin(T*.42)*.1,Q.position.z=X+Math.sin(T*.31+1)*.07,Q.rotation.y=Math.sin(T*.23)*.012},A}var zi=[[-96,-1],[-97,-44],[-62,-70]],qf={value:1};async function Xf({mat:i,cube:e,brume:t,grain:n,temps:r,pile:s}){let o=new bt,c=83,a=()=>(c=c*16807%2147483647)/2147483647,l=()=>a()*2-1,u=new qe,f=_=>new Promise((I,L)=>new Vt().load("quai/"+_+".webp?v=1",W=>{W.colorSpace=Ut,W.wrapS=W.wrapT=qt,W.anisotropy=4,I(W)},0,L)),h=await f("mur"),p=_=>{let I=new nn({map:n});return I.onBeforeCompile=L=>{L.uniforms.mur={value:h},L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP,wN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;vec4 wq=vec4(transformed,1.);vec3 nq=normal;
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;nq=mat3(instanceMatrix)*nq;
#endif
wq=modelMatrix*wq;wP=wq.xyz;wN=mat3(modelMatrix)*nq;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP,wN;uniform sampler2D mur;vec3 fe=vec3(0.);`).replace("#include <map_fragment>","float ty=vC.a;vec3 c=vC.rgb,an=abs(wN);vec2 q=an.y>.6*length(wN)?wP.xz:an.x>an.z?wP.zy:wP.xy;"+(_?g:A)+"diffuseColor.rgb=c;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),_&&(L.fragmentShader=L.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
{vec3 a=abs(normalize(wN));vec2 q=a.y>.6?wP.xz:a.x>a.z?wP.zy:wP.xy;float k=(vC.a<.5?1.5:vC.a<2.5?1.:.9)*exp(-length(vViewPosition)*.03);if(k>.1){vec3 g=texture2D(map,q*(vC.a<.5?.55:1.1)).rgb-.5;normal=normalize(normal+(viewMatrix*vec4(g.y*k,(g.y+g.z)*.3*k,g.z*k,0.)).xyz);}}`)),i(L,e),t(L,9e4,40)},I.customProgramCacheKey=()=>"terminal"+_,I},g=`float D=length(vViewPosition),A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r,hE=wP.y+1.25+(B-.5)*.5;
if(ty<.5){c*=(.45+1.1*B)*(.62+.76*A);c=mix(c,c*vec3(.34,.36,.30),smoothstep(.75,.15,hE));c=mix(c,vec3(.030,.042,.014)*(.5+A),smoothstep(.45,.05,hE)*.85);c=mix(c,c*1.25,smoothstep(.55,.95,normalize(wN).y)*.5);} else if(ty<1.5){c*=(.55+.9*A)*(.6+.8*B);float j=min(abs(fract(wP.z/3.1)-.5)*3.1,9.);c*=1.-.5*smoothstep(.03,.0,.0+abs(j-1.55)*1.)*step(.6,an.y);} else if(ty<2.5){vec3 M=texture2D(mur,vec2(q.x/18.,(wP.y+3.3)/4.6*.27)).rgb;c*=(.35+1.25*M.g)*(.6+.8*A);c=mix(c,c*vec3(.45,.47,.42),smoothstep(1.1,.35,hE));c=mix(c,vec3(.030,.045,.014)*(.5+A),smoothstep(.55,.12,hE)*.9);} else {vec3 M2=texture2D(mur,vec2(q.x/15.,.34+wP.y/22.)).rgb;c*=(.50+.8*M2.g)*(.65+.7*A);c=mix(c,c*.5,M2.r*.5);float pr=1.-smoothstep(5.,16.,D);if(pr>0.){float F=texture2D(map,q*4.7).r,E=texture2D(map,q*2.9+.4).g;c*=1.+pr*(F-.5)*.75;c*=1.-pr*.55*smoothstep(.66,.74,E);c=mix(c,vec3(.30,.285,.25)*(.6+.8*F),pr*.5*smoothstep(.74,.83,wP.y+(A-.5)*.14)*step(wP.y,.9));}c=mix(c,vec3(.03,.045,.014)*(.5+A),smoothstep(.45,.1,hE)*.85);}`,A=`if(ty<13.5){float A=texture2D(map,q*1.3).r;if(ty<11.)c*=.7+(ty<7.?.5:.6)*A;else{float B=texture2D(map,q*.19+.3).r;
if(ty<12.5){float a=an.x>an.z?wP.z:wP.x,f=.5+.5*sin(a*11.5+sin(wP.y*2.3+a)*.7),sg=smoothstep(.47,.49,abs(fract(a/.62)-.5));c*=(.62+.34*f)*(.78+.4*B);c=mix(c,c*.45,sg*.6);c=mix(c,vec3(.11,.095,.075)*(.6+.7*A),smoothstep(2.3,1.1,wP.y+(B-.5)*1.2)*.45);float bo=sg*smoothstep(1.52,1.50,wP.y)*smoothstep(1.30,1.32,wP.y);c=mix(c,vec3(.30,.29,.27),bo);c*=mix(.72,1.,smoothstep(3.95,3.70,wP.y));} else {float r=texture2D(map,vec2(q.x*.5,q.y*.07)).r;c*=.66+.5*B+.25*(A-.5);c=mix(c,c*vec3(.55,.48,.42),smoothstep(.48,.75,r)*.6);if(ty>13.2){vec3 h=texture2D(mur,vec2(q.x/17.+.21,wP.y/13.+.1)).rgb;float e=texture2D(map,q*.37).r;c*=.80+.4*e;c=mix(c,vec3(.13,.05,.02)*(.6+.8*A),clamp(smoothstep(.22,.80,h.r)*.8+smoothstep(.475,.53,B*.55+e*.45)*.75,0.,.85));c=mix(c,c*vec3(.5,.45,.42),smoothstep(6.,1.5,wP.y+(B-.5)*3.)*.6);}c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.635,.69,B*.62+A*.38));} c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.74)+.006;}if(ty<7.){float B=texture2D(map,q*.19+.3).r;c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.50,.62,B*.6+A*.4));}}
else if(ty<14.5)c=vec3(.03,.038,.045);
else if(ty<15.5){fe=c*mix(.10,.55,smoothstep(.25,.5,max(c.g,c.b)));c*=.8;}
else{float A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r;float b=step(.5,fract((q.x+q.y)*1.15));c=mix(vec3(.022),vec3(.44,.255,.022),b)*(.6+.6*A);c=mix(c,vec3(.12,.11,.10),smoothstep(.60,.68,B*.6+A*.4)*.7);}`,v=p(0),m=p(1),S=[],E=(_,I,L,W=S)=>{_.index&&(_=_.toNonIndexed()),_.deleteAttribute("uv");let K=_.attributes.position.count,P=new Float32Array(K*4);u.set(I);for(let xe=0;xe<K;xe++)P.set([u.r,u.g,u.b,L],xe*4);return _.setAttribute("peint",new Je(P,4)),W.push(_),_},x=(_,I,L,W,K,P,xe,Ce,_e)=>{let ge=new Et(I-_,W-L,P-K);ge.translate((_+I)/2,(L+W)/2,(K+P)/2),E(ge,xe,Ce,_e)},N=(_,I,L,W,K,P,xe=.03,Ce)=>{let _e=new Us(new Fr(_.map(ge=>new Pe(...ge))),{depth:L-I-2*xe,bevelEnabled:xe>0,bevelSize:xe,bevelThickness:xe,bevelOffset:-xe,bevelSegments:1,curveSegments:1});_e.rotateY(-Math.PI/2),_e.translate(L-xe,0,W),E(_e,K,P,Ce)},R=new It,d=new re(0,1,0),M=(_,I,L,W,K,P=8,xe,Ce=L)=>{let _e=new re(..._),ge=new re(...I).sub(_e),Ae=ge.length(),Ee=new Qe(Ce,L,Ae,P,1);Ee.applyQuaternion(R.setFromUnitVectors(d,ge.normalize())),Ee.translate((_[0]+I[0])/2,(_[1]+I[1])/2,(_[2]+I[2])/2),E(Ee,W,K,xe)},C=(_,I,L,W,K=24)=>E(new mi(new Ln(_.map(P=>new re(...P))),K,I,6),L,4,W);for(let _ of[13,15.6])M([-20.95,0,_],[-20.95,3.2,_],.05,"#6f7678",5);let w="#6d675c",O=-20.9,ie=(_,I,L)=>{let W=[[-.3,0],[-.3,.1],[-.15,.3],[-.09,.82],[.09,.82],[.15,.3],[.3,.1],[.3,0]],K=[];for(let xe=0;xe<7;xe++){let[Ce,_e]=W[xe],[ge,Ae]=W[xe+1];K.push(Ce,_e,_,Ce,_e,I,ge,Ae,I,Ce,_e,_,ge,Ae,I,ge,Ae,_)}for(let[xe,Ce]of[[_,1],[I,-1]])for(let _e=1;_e<7;_e++){let ge=[...W[0],xe],Ae=[...W[_e],xe],Ee=[...W[_e+1],xe];Ce>0?K.push(...ge,...Ae,...Ee):K.push(...ge,...Ee,...Ae)}let P=new st;P.setAttribute("position",new Je(new Float32Array(K),3)),P.computeVertexNormals(),P.translate(L,0,0),E(P,w,17)};for(let _=1;_<33;_+=2.06)if(!(_>6.4&&_<12.4)&&(ie(_,_+1.98,O+l()*.05),a()<.45)){let I=_+1;x(O-.055,O+.055,.82,.845,I-.1,I+.1,"#3a3f42",5),x(O-.045,O+.045,.845,.915,I-.075,I+.075,"#a8890f",13),M([O,.915,I],[O,.935,I],.048,"#1d2023",5,14);let L=new Bt(.046,14,7,0,6.2832,0,1.5708);L.scale(1,1.25,1),L.translate(O,.935,I),E(L,"#b8640f",15)}{x(O-.22,O+.22,0,1.05,6.1-.22,6.1+.18,"#a8690f",13),x(O-.25,O+.25,1.05,1.12,6.1-.25,6.1+.21,"#1f2426",13);for(let I=0;I<13;I++)x(O-.04,O+.04,.9,1.02,6.1+.25+I*.48,6.1+.25+(I+1)*.48,I%2?"#9d978a":"#8a1c10",13);M([O,0,6.1+6.5],[O,.9,6.1+6.5],.035,"#2b3134",5)}let te=[],ae=(_,I,L,W,K)=>te.push([_,I,L,W,K,_]),U=()=>{let _=[],I=(L,W,K,P)=>{let xe=new Hn(L.map(Ce=>new Pe(...Ce)),P);xe.rotateZ(-Math.PI/2),E(xe,W,K,_)};I([[.6,-.5],[.9,-.5],[.97,-.42],[1,-.3],[1,-.08],[.965,-.06],[.965,.06],[1,.08],[1,.3],[.97,.42],[.9,.5],[.6,.5]],"#17181b",9,20),I([[0,.2],[.16,.2],[.2,.3],[.34,.3],[.4,.14],[.52,.2],[.6,.44],[.63,.5]].reverse(),"#85877f",5,18);for(let L of[1])for(let W=0;W<8;W++){let K=W/8*6.283,P=new Qe(.035,.035,.06,6);P.rotateZ(Math.PI/2),P.translate(L*.32,Math.cos(K)*.27,Math.sin(K)*.27),E(P,"#43474a",5,_)}return Mt(_)},H=["#234c6d","#7c2a1d","#a39c8b","#2e5646","#9a6a1f","#3d4348","#5d2c3f"],$=[],B=(_,I,L,W=1,K=0)=>{$.push([_,I,K]);let P=13.6,xe=I+P,Ce=1.26,_e=1.18,ge=3.96;x(_-Ce,_+Ce,_e+.02,ge-.06,I+.05,xe-.05,L,12),x(_-Ce-.02,_+Ce+.02,ge-.1,ge,I,xe,"#8c8a82",13),x(_-Ce-.02,_+Ce+.02,_e-.1,_e+.06,I,xe,"#4a4f52",13),x(_-Ce,_+Ce,_e,ge-.05,I-.03,I+.06,"#9b978c",13);for(let Ae of[-1,1])x(_+Ae*Ce-.05,_+Ae*Ce+.05,_e,ge,I-.02,I+.08,"#8c8a82",13);x(_-Ce,_+Ce,_e,ge-.05,xe-.06,xe+.03,"#99958a",13),x(_-.012,_+.012,_e+.05,ge-.1,xe+.03,xe+.035,"#17191b",5);for(let Ae of[-.85,-.35,.35,.85])M([_+Ae,_e+.05,xe+.05],[_+Ae,ge-.1,xe+.05],.018,"#6d7274",5,6);for(let Ae of[-.45,.45])x(_+Ae-.06,_+Ae+.06,.78,1.08,I+.3,xe-.2,"#2b3033",13);for(let Ae of[0,1,2])for(let Ee of[-1,1])ae(_+Ee*.98,.5,xe-1.7-Ae*1.32,.5,.4);if(W)for(let Ae of[-.8,.8])x(_+Ae-.06,_+Ae+.06,.05,1.08,I+3.3,I+3.42,"#6b7073",5),x(_+Ae-.16,_+Ae+.16,0,.06,I+3.2,I+3.52,"#4a4f52",5);for(let Ae of[-1,1])x(_+Ae*1.2-.02,_+Ae*1.2+.02,.48,.6,I+4.4,xe-5.2,"#8d918f",5),x(_+Ae*1.2-.02,_+Ae*1.2+.02,.76,.88,I+4.4,xe-5.2,"#8d918f",5);x(_-1.2,_+1.2,.45,.6,xe-.12,xe-.02,"#3a3f42",13);for(let Ae of[-1,1]){x(_+Ae*1-.2,_+Ae*1+.2,.64,.82,xe-.03,xe+.015,"#22262a",13),x(_+Ae*1.08-.09,_+Ae*1.08+.09,.67,.79,xe+.01,xe+.03,"#9c1a12",15),x(_+Ae*.9-.06,_+Ae*.9+.06,.67,.79,xe+.01,xe+.03,"#a8590f",15),x(_+Ae*.95-.3,_+Ae*.95+.3,.12,.62,xe-.52,xe-.5,"#15171a",9);for(let Ee of[0,1,2]){let De=xe-1.7-Ee*1.32;x(_+Ae*.98-.24,_+Ae*.98+.24,1.03,1.06,De-.56,De+.56,"#1d2023",9),x(_+Ae*.98-.24,_+Ae*.98+.24,.86,1.06,De+.55,De+.57,"#1d2023",9)}for(let Ee=0;Ee<7;Ee++)x(_+Ae*1.285-.004,_+Ae*1.285+.004,1.12,1.17,I+.5+Ee*1.9,I+1.5+Ee*1.9,"#9a8a3a",5);x(_+Ae*1.285-.006,_+Ae*1.285+.006,1,1.07,I+6,I+6.14,"#b8640f",15)}x(_-.27,_+.27,.68,.79,xe+.01,xe+.03,"#b3ac98",5);for(let Ae of[-1,1])for(let Ee=0;Ee<3;Ee++)x(_+Ae*(.72+Ee*.14)-.055,_+Ae*(.72+Ee*.14)+.055,1.22,1.72,xe+.032,xe+.036,Ee%2?"#a39d8f":"#8a1c10",13);for(let Ae of[-.85,-.35,.35,.85]){x(_+Ae-.05,_+Ae+.11,1.75,1.8,xe+.05,xe+.09,"#8a8f90",5);for(let Ee of[1.3,2.5,3.7])x(_+Ae-.045,_+Ae+.045,Ee-.04,Ee+.04,xe+.03,xe+.07,"#5d6264",5)}if(W)for(let Ae of[-1,1])N([[0,0],[.34,0],[.1,.24],[0,.24]],_+Ae*.98-.12,_+Ae*.98+.12,xe-1.14,"#a8690f",13,0)},Z=(_,I,L,W)=>N(_,I,L,W,"#000000",14,0),X=(_,I,L,W)=>{{let K=new Qe(.48,.52,.1,20);K.translate(_,1.06,I),E(K,"#202427",5)}if(W){let K=I-4;x(_-.5,_+.5,.52,.92,I-4.5,I+1.15,"#2b3033",13),N([[.1,.92],[0,1.05],[.02,1.62],[.16,2.86],[1.62,2.86],[1.7,1.62],[1.7,.92]],_-1.22,_+.12,K,L,13,.035),Z([[-.015,1.66],[.125,2.72],[.16,2.72],[.03,1.66]],_-1.12,_+.02,K),Z([[1.69,1.72],[1.64,2.66],[1.66,2.66],[1.71,1.72]],_-1.1,_+0,K);for(let P of[_-1.228,_+.113])Z([[.22,1.68],[.32,2.66],[.86,2.66],[.86,1.68]],P,P+.015,K),Z([[.94,1.68],[.94,2.66],[1.52,2.66],[1.56,1.68]],P,P+.015,K);x(_-1.28,_+.18,2.86,2.93,K-.06,K+1.76,"#b9b3a4",13),N([[0,.92],[0,1.42],[.18,1.62],[2,1.62],[2,.92]],_+.2,_+1.2,K-.35,L,13,.04);for(let P=0;P<6;P++)x(_+.34,_+1.06,1+P*.085,1.04+P*.085,K-.375,K-.34,"#191c1e",9);x(_-1.24,_+1.24,.5,.92,K-.62,K-.3,"#000000",16);for(let P of[-.95,.95]){let xe=new Qe(.11,.11,.06,14);xe.rotateX(Math.PI/2),xe.translate(_+P,1.06,K-.33),E(xe,"#e8d9b0",15)}{let P=new Qe(.08,.09,.17,12);P.translate(_-.5,3.02,K+.5),E(P,"#d8761a",15)}M([_+1,1.55,K+1.85],[_+1,3.2,K+1.85],.065,"#777b7b",5,12),M([_+1,3.2,K+1.85],[_+1,3.32,K+2],.065,"#3a3d3e",5,12);for(let P of[0,1,2])x(_-1.34,_-1.06,.4+P*.26,.43+P*.26,K+.95,K+1.5,"#3a4043",5);M([_-1.3,1.05,K+1.6],[_-1.3,2.5,K+1.55],.018,"#a8790f",13,6);for(let P of[-1,1])x(_+P*.95-.32,_+P*.95+.32,1.1,1.14,I-.62,I+.62,"#1d2023",9),ae(_+P*1,.52,I-3.35,.52,.34),ae(_+P*.93,.52,I,.52,.56)}else{let K=I-4.35;N([[.04,.6],[0,.95],[0,1.86],[.2,2.95],[.42,3.46],[2.15,3.52],[2.15,1.02],[1.52,1.02],[1.36,1.17],[.9,1.27],[.44,1.17],[.33,.95],[.33,.6]],_-1.24,_+1.24,K,L,13,.045),N([[.62,3.5],[1.8,3.99],[2.15,3.99],[2.15,3.5]],_-1.12,_+1.12,K,L,13,.04),Z([[-.02,1.94],[.17,2.9],[.21,2.9],[.03,1.94]],_-1.12,_+1.12,K),N([[.08,2.96],[-.1,2.9],[-.1,2.94],[.1,3.06]],_-1.16,_+1.16,K,"#1b1f22",13,0);for(let P of[_-1.248,_+1.233])Z([[.34,1.98],[.48,2.8],[1.3,2.8],[1.3,1.98]],P,P+.015,K);for(let P of[_-1.246,_+1.238]){for(let xe of[.3,1.4])x(P,P+.008,1.3,2.92,K+xe,K+xe+.018,"#120f0e",9);x(P-.012,P+.02,1.78,1.83,K+1.12,K+1.32,"#1b1f22",5)}x(_-.98,_+.98,1.02,1.72,K-.02,K+.02,"#15181a",9);for(let P=0;P<6;P++)x(_-.94,_+.94,1.06+P*.11,1.11+P*.11,K-.05,K+0,"#7b7f7d",5);x(_-1.25,_+1.25,.36,.96,K-.1,K+.24,"#24292c",13),x(_-.3,_+.3,.5,.62,K-.12,K-.09,"#b3ac98",5);for(let P of[-1,1]){x(_+P*.93-.24,_+P*.93+.24,.66,.88,K-.13,K-.09,"#ece0bd",15),x(_+P*1.18-.05,_+P*1.18+.05,.68,.86,K-.125,K-.085,"#b8641a",15),M([_+P*1.24,2.85,K+.28],[_+P*1.46,2.8,K+.1],.016,"#1b1f22",5,6),M([_+P*1.24,2.1,K+.25],[_+P*1.46,2.15,K+.1],.016,"#1b1f22",5,6),N([[0,2.08],[0,2.86],[.12,2.86],[.12,2.08]],_+P*1.46-.12,_+P*1.46+.12,K+.02,"#1b1f22",13,.03),x(_+P*1.1-.16,_+P*1.1+.16,.42,.46,K+1.45,K+1.95,"#555b5d",5),x(_+P*1.1-.16,_+P*1.1+.16,.72,.76,K+1.45,K+1.95,"#555b5d",5);{let xe=new Qe(.33,.33,1.15,18);xe.rotateX(Math.PI/2),xe.translate(_+P*.86,.72,I-1.45),E(xe,"#90938f",5)}x(_+P*.95-.32,_+P*.95+.32,1.1,1.14,I-.62,I+.62,"#1d2023",9),ae(_+P*1.02,.52,I-3.45,.52,.34),ae(_+P*.94,.52,I,.52,.58)}x(_-.45,_+.45,.55,.98,I-4,I+1.2,"#2b3033",13),M([_-.9,1,I-2],[_-.9,3.7,I-2],.075,"#8b8e8b",5,12)}};[[-27.2,0],[-31,1],[-34.8,2],[-42.4,3],[-46.2,4],[-50,5],[-57.6,6],[-61.4,1]].forEach(([_,I],L)=>B(_+l()*.12,17.2+l()*.5,H[I],1,[0,2,3,5,6,7,1,4][L])),B(-38.6,15.4,H[2],0,4),X(-38.6,16.6,"#a8690f",1),B(-44.4,1.9+3.2,H[0],0,1),X(-44.4,6.3,"#8f2a1c",0),X(-54.2,11.5,"#a8690f",1);let oe=(_,I,L,W,K="#8d8778")=>{let P=new xt(I-_,W-L);P.rotateX(-Math.PI/2),P.translate((_+I)/2,.014,(L+W)/2),E(P,K,1)};for(let _=0;_<11;_++)oe(-25.35-_*3.8,-25.23-_*3.8,16.6,31.4);for(let _ of[-49.1,-39.7])for(let I=1.4;I<15;I+=2.6)oe(_,_+.14,I,I+1.5,"#93680f");oe(-50,-38.8,1,1.28,"#93680f");let Q=-44.4,ce=5.2,q=-.1,k=-25,ue=.95,ve=_=>ue*(q-_)/(q-k),G=(_,I,L,W,K,P,xe,Ce)=>{let _e=new Et(1,1,1),ge=_e.attributes.position;for(let Ee=0;Ee<ge.count;Ee++){let De=ge.getZ(Ee)>0?W:L;ge.setXYZ(Ee,ge.getX(Ee)>0?I:_,ve(De)+(ge.getY(Ee)>0?P:K),De)}let Ae=_e.toNonIndexed();Ae.computeVertexNormals(),E(Ae,xe,Ce)},ne="#41606a";x(Q-ce-1.6,Q+ce+1.6,-3.2,.02,-2.4,0,w,17),G(Q-ce,Q+ce,k,q-.3,-.16,.02,"#4a4d4c",13);for(let _=-1.2;_>k;_-=1.05)G(Q-ce+.25,Q+ce-.25,_-.05,_+.05,.02,.045,"#5d605e",5);for(let _ of[-1,1]){G(Q+_*ce-.28,Q+_*ce+.28,k,q-.5,-1,.62,ne,13),G(Q+_*ce-.4,Q+_*ce+.4,k,q-.5,.58,.7,ne,13),G(Q+_*ce-.4,Q+_*ce+.4,k,q-.5,-1.08,-.96,ne,13);for(let I=-2;I>k;I-=2.1)G(Q+_*ce-.38,Q+_*ce+.38,I-.03,I+.03,-.96,.58,ne,13);for(let I of[1.15,1.65])G(Q+_*ce-.025,Q+_*ce+.025,k,q-.5,I,I+.05,"#a8790f",13);for(let I=-.8;I>k;I-=2.1)G(Q+_*ce-.03,Q+_*ce+.03,I-.03,I+.03,.7,1.68,"#a8790f",13)}for(let _ of[-2.6,0,2.6])G(Q+_-.15,Q+_+.15,k,q-.5,-.8,-.16,"#2e474f",13);for(let _=0;_<9;_++){let I=Q-ce+.5+_*(ce*2-1)/9;G(I+.03,I+(ce*2-1)/9-.03,k-3.1,k-.05,-.1,0,"#000000",16)}{for(let W of[-1,1]){let K=Q+W*(ce+1.5);x(K-1.25,K+1.25,-3.4,1,-21.5-1.9,-21.5+1.9,w,17);for(let P of[-1.1,1.1])x(K-.32,K+.32,1,10.2,-21.5+P-.28,-21.5+P+.28,ne,13),x(K-.5,K+.5,.98,1.12,-21.5+P-.45,-21.5+P+.45,"#33393c",13);for(let P=0;P<4;P++){let xe=1.3+P*2.2;M([K,xe,-21.5-1.1],[K,xe+2.1,-21.5+1.1],.07,ne,13,8),x(K-.12,K+.12,xe+2.05,xe+2.22,-21.5-1.1,-21.5+1.1,ne,13)}M([K-W*.75,ve(-21.5)+.6,-21.5],[K-W*.75,5.6,-21.5],.11,"#9aa0a1",5,12),M([K-W*.75,5.4,-21.5],[K-W*.75,10.2-.2,-21.5],.19,"#a8790f",13,12);{let P=new Qe(.13,.15,.26,12);P.translate(K,10.2+1.03,-21.5),E(P,"#c23015",15)}for(let P of[-1.1,1.1]){x(K-.335,K+.335,1.12,2.5,-21.5+P-.295,-21.5+P+.295,"#000000",16);for(let xe of[3.2,5.4,7.6])for(let Ce of[-.33,.325])x(K+Ce,K+Ce+.01,xe-.25,xe+.25,-21.5+P-.2,-21.5+P+.2,"#35535d",13);x(K-.55,K-.35,10.2-.5,10.2-.1,-21.5+P-.3,-21.5+P+.3,"#22272a",13),x(K-.54,K-.36,10.2-.53,10.2-.49,-21.5+P-.26,-21.5+P+.26,"#f0dcae",15)}for(let P=0;P<22;P++)x(K+W*.36,K+W*.4,1.2+P*.4,1.24+P*.4,-21.5+.9,-21.5+1.3,"#a8790f",13)}x(Q-ce-2.1,Q+ce+2.1,10.2,10.2+.85,-21.5-1.35,-21.5-.85,ne,13),x(Q-ce-2.1,Q+ce+2.1,10.2,10.2+.85,-21.5+.85,-21.5+1.35,ne,13),x(Q-ce-2.1,Q+ce+2.1,10.2+.85,10.2+.9,-21.5-1.4,-21.5+1.4,"#33464d",13);for(let W of[-1.35,1.35])for(let K of[.5,1])x(Q-ce-2.1,Q+ce+2.1,10.2+.9+K,10.2+.94+K,-21.5+W-.02,-21.5+W+.02,"#a8790f",13);for(let W=0;W<=9;W++)for(let K of[-1.35,1.35])x(Q-ce-2.1+W*1.6-.02,Q-ce-2.1+W*1.6+.02,10.2+.9,10.2+1.92,-21.5+K-.02,-21.5+K+.02,"#a8790f",13);let L=Q+ce+.3;x(L,L+2.3,10.2+.9,10.2+3.3,-21.5-1.1,-21.5+1.1,"#9a9586",13),x(L-.03,L+2.33,10.2+1.8,10.2+2.85,-21.5-1.13,-21.5+1.13,"#000000",14);for(let W of[L,L+1.1,L+2.24])for(let K of[-1.12,1.06])x(W-.03,W+.09,10.2+.9,10.2+3.3,-21.5+K,-21.5+K+.07,"#9a9586",13);x(L-.15,L+2.45,10.2+3.3,10.2+3.42,-21.5-1.25,-21.5+1.25,"#33464d",13)}for(let _ of[-9,-20,-31]){let I=Q+ce+9.5;for(let[W,K]of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]])M([I+W,-3.4,_+K],[I+W*.8,.4,_+K*.8],.34,"#33302c",5,14);x(I-1.6,I+1.6,.3,1.35,_-1.6,_+1.6,w,17);for(let W of[-.8,.8]){let K=new Qe(.42,.6,.7,16);K.rotateZ(Math.PI/2),K.translate(I-1.95,.2,_+W),E(K,"#15161a",9)}x(I-2.45,I-2.3,-1,1.5,_-1.4,_+1.4,"#1b1d20",9);let L=new Hn([[0,0],[.34,0],[.34,.05],[.2,.1],[.18,.45],[.28,.52],[.28,.62],[0,.68]].map(W=>new Pe(...W)),16);L.translate(I,1.35,_),E(L,"#a8790f",13),M([I+1.3,1.35,_+1.3],[I+1.3,3.1,_+1.3],.05,"#8a8f90",5),x(I+1.2,I+1.4,3.05,3.25,_+1.2,_+1.4,"#2f7d52",15)}for(let[_,I]of[[-.3,-7.4],[-10.6,-18.4],[-21.6,-29.4]]){let L=Q+ce+9.9;x(L-.45,L+.45,1.22,1.34,I,_,"#4a4f52",5);for(let W of[-.45,.45]){for(let P of[.5,1])x(L+W-.018,L+W+.018,1.34+P,1.37+P,I,_,"#a8790f",13);let K=Math.ceil((_-I)/1.3);for(let P=0;P<=K;P++){let xe=I+(_-I)*P/K;x(L+W-.022,L+W+.022,1.3,2.37,xe-.022,xe+.022,"#a8790f",13)}x(L+W-.012,L+W+.012,1.34,1.46,I,_,"#a8790f",13)}for(let W=I+.3;W<_;W+=.42)x(L-.44,L+.44,1.34,1.352,W,W+.05,"#6b7073",5);x(L-.36,L-.24,.98,1.22,I,_,"#3b4246",13),x(L+.24,L+.36,.98,1.22,I,_,"#3b4246",13)}x(Q+ce+9.4,Q+ce+10.4,0,1.3,-.6,.3,w,17);let le=(_,I)=>{x(_-.19,_+.19,0,.03,I-.19,I+.19,"#1b1d20",9);let L=new Qe(.035,.14,.62,14);L.translate(_,.34,I),E(L,"#b03d12",13);let W=new Qe(.078,.103,.14,14);W.translate(_,.4,I),E(W,"#b8b2a4",13)};for(let[_,I]of[[-50.6,1.2],[-38.2,1.2],[-50.6,4.6],[-38.4,7.4],[-50.6,8.2],[-38.4,11.2],[-24.2,2.2],[-25.8,2.3],[-27.6,2.2]])le(_,I);let T=(_,I)=>{let L=new st;L.setAttribute("position",new Je(new Float32Array([-.09,0,0,.09,0,0,.09,0,-2.2,-.09,0,0,.09,0,-2.2,-.09,0,-2.2,-.42,0,-2.1,.42,0,-2.1,0,0,-3.3]),3)),L.computeVertexNormals(),L.translate(_,.016,I),E(L,"#9a9484",1)};T(-47.2,15.4),T(-41.6,15.4),oe(-49,-39.8,15.9,16.15,"#9a9484"),x(-330,-92,-3.2,0,-.05,70,w,17),[[-150,"#2c4f66"],[-188,"#8a3524"],[-232,"#2c4f66"]].forEach(([_,I],L)=>{let W=(K,P,xe,Ce,_e=1.1)=>M([_+K,xe,P],[_+K,Ce,P],_e*.6,I,13,4);for(let K of[-9,9])W(K,4,0,40),W(K,26,0,36),M([_+K,36,4],[_+K,36,26],.55,I,13,4),M([_+K,14,4],[_+K,14,26],.6,I,13,4),M([_+K,14,26],[_+K,36,4],.35,I,13,4),M([_+K*.35,58,8],[_+K,40,4],.5,I,13,4),M([_+K*.35,58,8],[_+K,36,26],.45,I,13,4);for(let K of[14,40])M([_-9,K,4],[_+9,K,4],.6,I,13,4);M([_-9,36,26],[_+9,36,26],.55,I,13,4);for(let K of[-2.6,2.6]){M([_+K,38,2],[_+K,39,46],.75,I,13,4);let P=L===1?.12:1.28,xe=42;M([_+K,38,2],[_+K,38+Math.sin(P)*xe,2-Math.cos(P)*xe],.7,I,13,4);for(let Ce=1;Ce<7;Ce++){let _e=Ce/7*xe;K>0&&M([_-2.6,38+Math.sin(P)*_e,2-Math.cos(P)*_e],[_+2.6,38+Math.sin(P)*_e,2-Math.cos(P)*_e],.3,I,13,4)}M([_+K,58,8],[_+K,38+Math.sin(P)*xe*.72,2-Math.cos(P)*xe*.72],.16,I,13,4)}x(_-3.5,_+3.5,39.5,44,32,42,"#a39d8d",13);{let K=new Qe(.5,.5,.8,8);K.translate(_,58.8,8),E(K,"#d03018",15)}});for(let[_,I]of[[-36.7,33],[-59.5,14.5]]){M([_,0,I],[_,15.5,I],.2,"#6f7678",5,10,void 0,.09),x(_-1.3,_+1.3,15.3,15.45,I-.06,I+.06,"#4a4f52",5);for(let L of[-1.1,-.4,.4,1.1])x(_+L-.24,_+L+.24,15,15.3,I-.3,I-.06,"#2b3033",13),x(_+L-.2,_+L+.2,14.97,15.03,I-.28,I-.08,"#f0dcae",15)}{x(-36.5-1.2,-36.5+1.2,0,.2,4.2-1.2,4.2+1.2,w,17),x(-36.5-1.1,-36.5+1.1,.2,2.7,4.2-1.1,4.2+1.1,"#8f8a7c",13),x(-36.5-1.12,-36.5+1.12,1.25,2.25,4.2-1.12,4.2+1.12,"#000000",14);for(let L of[-1.1,1])for(let W of[-1.1,1])x(-36.5+L-.03,-36.5+L+.13,.2,2.7,4.2+W-.03,4.2+W+.13,"#8f8a7c",13);x(-36.5-1.3,-36.5+1.3,2.7,2.84,4.2-1.3,4.2+1.3,"#1c4a5c",13)}{let _=[];for(let I=0;I<2;I++)for(let L=0;L<3;L++){let W=6.9+L*12.7,K=[[3,2,3],[3,3,3]][I][L];for(let P=0;P<K;P++)_.push([-68.5-I*2.62+l()*.04,P*2.602,W+l()*.05,Math.PI/2])}for(let I=0;I<2;I++)for(let L=0;L<2+I;L++)_.push([-71.2-I*.02,L*2.602,0+I*0,Math.PI/2]);o.add(s(_.filter(I=>I[2]>1)))}let V=_=>{let[I,L,W]=zi,K=Math.hypot(L[0]-I[0],L[1]-I[1]),P=Math.hypot(W[0]-L[0],W[1]-L[1]),xe=_*(K+P);return xe<K?[I[0]+(L[0]-I[0])*xe/K,I[1]+(L[1]-I[1])*xe/K,Math.atan2(L[0]-I[0],L[1]-I[1])]:[L[0]+(W[0]-L[0])*(xe-K)/P,L[1]+(W[1]-L[1])*(xe-K)/P,Math.atan2(W[0]-L[0],W[1]-L[1])]},J=43+43.6;for(let _=0;_<22;_++){let[I,L,W]=V((_+.5)/22),K=J/22+.5,P=(xe,Ce,_e,ge,Ae,Ee)=>{let De=new Et(Ce-xe,ge-_e,K);De.translate((xe+Ce)/2,(_e+ge)/2,0),De.rotateY(W),De.translate(I,l()*.012,L),E(De,Ae,Ee)};P(-1.5,1.5,-3,.92,"#7d7362",1),P(.95,1.55,.92,1.75,"#8b806d",2),P(.88,1.62,1.75,1.9,"#968a74",1)}{let _=[0,1].map(L=>{let W=new Vn(1,1),K=W.attributes.position;for(let P=0;P<K.count;P++){let xe=K.getX(P),Ce=K.getY(P),_e=K.getZ(P),ge=Math.max(Math.abs(xe),Math.abs(Ce),Math.abs(_e)),Ae=.55,Ee=.86+.24*Math.abs(Math.sin(Math.round(xe*50)*.37+Math.round(Ce*50)*.71+Math.round(_e*50)*.53+L*2));K.setXYZ(P,xe*(1-Ae+Ae/ge)*Ee,Ce*(1-Ae+Ae/ge)*Ee,_e*(1-Ae+Ae/ge)*Ee)}return W.computeVertexNormals(),W}),I=[[],[]];for(let L=0;L<300;L++){let W=a(),[K,P,xe]=V(W),Ce=a()<.5?1:-1,_e=a(),ge=Ce*(1.9+_e*3.1),Ae=.85+a()*.8,Ee=.55-_e*2.1+l()*.18;I[L%2].push([K+Math.cos(xe)*ge,Ee,P-Math.sin(xe)*ge,Ae])}for(let L=0;L<46;L++){let W=L/46*6.283*1,K=4.3+a()*2.2;I[L%2].push([zi[2][0]+Math.cos(W)*K,.35-(K-4.3)*.75,zi[2][1]+Math.sin(W)*K,.8+a()*.6])}_.forEach((L,W)=>{let K=L;K.deleteAttribute("uv");let P=K.attributes.position.count,xe=new Float32Array(P*4);u.set("#9a8f7c");for(let ge=0;ge<P;ge++)xe.set([u.r,u.g,u.b,0],ge*4);K.setAttribute("peint",new Je(xe,4));let Ce=new _n(K,m,I[W].length),_e=new ot;I[W].forEach(([ge,Ae,Ee,De],b)=>{_e.compose(new re(ge,Ae,Ee),new It().setFromEuler(new In(a()*6,a()*6,a()*6)),new re(De*(1+.3*l()),De*(.75+.25*a()),De*(1+.3*l()))),Ce.setMatrixAt(b,_e)}),Ce.computeBoundingSphere(),o.add(Ce)})}{let[_,I]=zi[2];{let L=new Qe(3.4,3.9,4.3,24);L.translate(_,-.95,I),E(L,w,17)}for(let L of[-.55,.55])for(let W of[-.55,.55])M([_+L*1.35,1.2,I+W*1.35],[_+L*.6,8.2,I+W*.6],.055,"#2c6b4a",13,8);for(let L=0;L<6;L++){let W=1.3+L*1.16,K=.72-L*.066,P=K-.066;for(let[xe,Ce,_e,ge]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])M([_+xe*K,W,I+Ce*K],[_+_e*P,W+1.16,I+ge*P],.028,"#2c6b4a",13,5),M([_+xe*K,W,I+Ce*K],[_+_e*K,W,I+ge*K],.028,"#2c6b4a",13,5)}x(_-.9,_+.9,8.15,8.25,I-.9,I+.9,"#2b3134",13);for(let L of[.5,1])for(let W of[-.88,.88])x(_-.9,_+.9,8.25+L,8.29+L,I+W-.02,I+W+.02,"#2c6b4a",13),x(_+W-.02,_+W+.02,8.25+L,8.29+L,I-.9,I+.9,"#2c6b4a",13);{let L=new Qe(.24,.24,.55,14);L.translate(_,8.75,I),E(L,"#3fd084",15)}{let L=new Qe(.05,.32,.22,14);L.translate(_,9.15,I),E(L,"#2b3134",13)}}{let _=U(),I=new _n(_,v,te.length),L=new ot;te.forEach(([W,K,P,xe,Ce],_e)=>{L.compose(new re(W,K,P),new It().setFromAxisAngle(new re(1,0,0),a()*6),new re(Ce,xe,xe)),I.setMatrixAt(_e,L)}),I.computeBoundingSphere(),I.castShadow=I.receiveShadow=!0,o.add(I)}let D=[0,1].map(_=>{let I=new Ye(Mt(S.filter(L=>{let W=L.attributes.peint.array[3];return(W<4.5||W>16.5)==!!_})),_?m:v);return I.castShadow=I.receiveShadow=!0,o.add(I),I});try{await document.fonts.load("700 40px Oswald")}catch{}{let _=[["GAL\xC8RE & CO","On rame pour vous","#e9dfc6","#d9912c","rame"],["FADA EXPRESS","Livr\xE9 un jour, c\u2019est promis","#f0e3c2","#d9912c","soleil"],["TRANS\u2019PIRE","Sans clim depuis 1974","#f1e4cc","#e2b23c","goutte"],["SIESTE & FILS","On livre apr\xE8s la sieste","#274a63","#a8351f","lune"],["PEUCH\xC8RE","Logistique. On fait ce qu\u2019on peut","#7c2a1d","#274a63","coeur"],["DEMAIN","SANS FAUTE. Depuis toujours","#ece2cc","#d9a63c","horloge"],["CARTON PLEIN","Fragile. Enfin, avant","#2b2118","#f0e3c2","carton"],["PAUM\xC9","Transports. On arrive, on cherche","#ece2cc","#d9912c","fleche"]],I=document.createElement("canvas");I.width=2048,I.height=1536;let L=I.getContext("2d");L.textBaseline="middle";let W=(Ae,Ee,De,b,y,ee)=>{L.save(),L.translate(Ee,De),L.scale(b/50,b/50),L.fillStyle=L.strokeStyle=y,L.lineWidth=9,L.lineCap=L.lineJoin="round";let pe=Me=>{L.beginPath(),Me.forEach((be,me)=>me?L.lineTo(...be):L.moveTo(...be))},de=(Me,be,me,Se=0,Ne=7)=>{L.beginPath(),L.arc(Me,be,me,Se,Ne)};if(Ae==="rame")for(let Me of[-1,1])pe([[Me*40,-44],[-Me*22,24]]),L.stroke(),L.save(),L.translate(-Me*30,34),L.rotate(Me*.74),L.beginPath(),L.ellipse(0,0,11,21,0,0,7),L.fill(),L.restore();else if(Ae==="soleil"){de(0,0,23),L.fill();for(let Me=0;Me<10;Me++){let be=Me*.6283;pe([[Math.cos(be)*33,Math.sin(be)*33],[Math.cos(be)*46,Math.sin(be)*46]]),L.stroke()}}else if(Ae==="goutte")for(let[Me,be,me]of[[-14,4,1],[26,-18,.55]])L.beginPath(),L.moveTo(Me,be-44*me),L.bezierCurveTo(Me+10*me,be-14*me,Me+28*me,be,Me+28*me,be+14*me),L.arc(Me,be+14*me,28*me,0,Math.PI),L.bezierCurveTo(Me-28*me,be,Me-10*me,be-14*me,Me,be-44*me),L.fill();else Ae==="lune"?(L.beginPath(),L.arc(-6,4,40,.5,5.2),L.quadraticCurveTo(-22,8,29,23),L.fill(),L.font="700 34px Oswald",L.textAlign="center",L.fillText("z",20,-4),L.font="700 24px Oswald",L.fillText("z",40,-28)):Ae==="coeur"?(L.beginPath(),L.moveTo(0,42),L.bezierCurveTo(-70,-4,-34,-58,0,-22),L.bezierCurveTo(34,-58,70,-4,0,42),L.fill()):Ae==="horloge"?(de(0,0,40),L.stroke(),pe([[0,-24],[0,0],[18,12]]),L.stroke()):Ae==="carton"?(L.lineWidth=8,pe([[-38,-16],[0,-32],[38,-16],[38,26],[0,42],[-38,26],[-38,-16],[0,0],[38,-16]]),L.stroke(),pe([[0,0],[0,42]]),L.stroke()):(pe([[-40,26],[-40,-4],[14,-4],[14,-34],[-14,-34],[-14,34],[36,34]]),L.stroke(),pe([[22,18],[40,34],[22,48]]),L.stroke());L.restore()},K=(Ae,Ee,De,b,y,ee,pe="left")=>{L.fillStyle=ee,L.letterSpacing=b>60?"5px":"2px",L.font=`700 ${b}px Oswald`;let de=L.measureText(Ae).width;de>y&&(L.font=`700 ${Math.floor(b*y/de)}px Oswald`),L.textAlign=pe,L.fillText(Ae,Ee,De)};_.forEach(([Ae,Ee,De,b,y],ee)=>{let pe=ee%2*1024,de=(ee>>1)*256;W(y,pe+118,de+122,84,b),K(Ae,pe+236,de+98,148,760,De),L.fillStyle=b,L.fillRect(pe+238,de+181,70,8),K(Ee,pe+326,de+187,46,670,De);let Me=ee%4*512,be=1024+(ee>>2)*256;W(y,Me+256,be+72,60,["#b0591a","#b86a10","#9c6a10","#a8351f","#a8351f","#9c6a10","#6d4a22","#b0591a"][ee]),K(Ae,Me+256,be+184,96,470,"#1d2f3d","center")}),L.globalCompositeOperation="destination-out";for(let Ae=0;Ae<1500;Ae++)L.globalAlpha=a()*.42,L.fillRect(a()*2048,a()*1536,1+a()*6,14+a()*70);L.globalAlpha=.22;for(let Ae=0;Ae<2048;Ae+=69)L.fillRect(Ae,0,5,1024);let P=new mn(I);P.colorSpace=At,P.anisotropy=4;let xe=[],Ce=(Ae,Ee,De,b,y,ee,pe,de)=>{let Me=new xt(y,ee),be=Me.attributes.uv,[me,Se,Ne,ze]=de?[Ae%4*.25,1-(1024+(Ae>>2)*256+256)/1536,.25,1/6]:[Ae%2*.5,1-((Ae>>1)*256+256)/1536,.5,1/6];for(let se=0;se<4;se++)be.setXY(se,me+be.getX(se)*Ne,Se+be.getY(se)*ze);Me.rotateY(pe),Me.translate(Ee,De,b),xe.push(Me)};for(let[Ae,Ee,De]of $)Ce(De,Ae+1.286,2.62,Ee+6.8,9.2,2.3,Math.PI/2),Ce(De,Ae,2.55,Ee-.045,2.3,1.15,Math.PI,1);let _e=new nn({map:P,transparent:!0,depthWrite:!1,color:"#b4b4b4",polygonOffset:!0,polygonOffsetFactor:-2});_e.onBeforeCompile=Ae=>i(Ae,e);let ge=new Ye(Mt(xe),_e);ge.receiveShadow=!0,ge.renderOrder=3,o.add(ge)}let Y=(_,I,L,W,K,P,xe)=>{let Ce=document.createElement("canvas");Ce.width=1024,Ce.height=Math.round(1024*I/_);let _e=Ce.getContext("2d");_e.scale(1.6,1.6),xe(_e,640,Ce.height/1.6);let ge=new mn(Ce);ge.colorSpace=At,ge.anisotropy=4;let Ae=new nn({map:ge,color:"#c4c4c4",alphaTest:.5});Ae.onBeforeCompile=De=>i(De,e);let Ee=new Ye(new xt(_,I),Ae);Ee.position.set(L,W,K),Ee.rotation.y=P,Ee.receiveShadow=!0,o.add(Ee)},z=(_,I,L,W,K,P,xe="center")=>{_.fillStyle=P,_.font=`700 ${K}px Oswald`,_.letterSpacing="3px",_.textAlign=xe,_.textBaseline="middle",_.fillText(I,L,W)};Y(3.2,1.3,-20.86,2.55,14.3,Math.PI/2,(_,I,L)=>{_.fillStyle="#2b6285",_.fillRect(0,0,I,L),_.strokeStyle="#d8d2c0",_.lineWidth=7,_.strokeRect(12,12,I-24,L-24),z(_,"TERMINAL RO-RO",I/2,L*.37,78,"#e6dfcc"),z(_,"ACC\xC8S R\xC9SERV\xC9 AUX CHAUFFEURS",I/2,L*.72,33,"#e6dfcc")}),Y(3,.9,Q,10.43,-20.1,0,(_,I,L)=>{_.fillStyle="#b7a13a",_.fillRect(0,0,I,L),_.strokeStyle="#1b1d1f",_.lineWidth=12,_.strokeRect(10,10,I-20,L-20),z(_,"RAMPE 2",I/2,L*.54,128,"#1b1d1f")}),Y(.62,.62,-20.84,1.28,9.4,Math.PI/2,(_,I,L)=>{_.fillStyle="#d8d2c0",_.beginPath(),_.arc(I/2,L/2,I*.49,0,7),_.fill(),_.fillStyle="#8a1c10",_.beginPath(),_.arc(I/2,L/2,I*.46,0,7),_.fill(),_.fillStyle="#d8d2c0",_.fillRect(I*.18,L*.42,I*.64,L*.16)});let j=new Xt({color:new qe(.25,1,.55),transparent:!0,depthWrite:!1,blending:xi,toneMapped:!1,fog:!1});j.onBeforeCompile=_=>{_.uniforms.lu=qf,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;uniform float lu;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=lu*(.55*pow(1.-r,3.)+.9*exp(-r*r*120.));")};let he=new Ye(new xt(6,6),j);return he.position.set(zi[2][0],8.75,zi[2][1]),he.renderOrder=17,o.add(he),o.userData.allege=()=>D.forEach(_=>jr(_)),o.userData.outils={L:S,met:E,bo:x,tige:M,M:v,MP:m,tracteur:X,ROUES:te,formeRoue:U,profil:ie},o.userData.vit=(_,I)=>{he.quaternion.copy(I.quaternion);let L=_%4/4;qf.value=.22+1.1*Math.exp(-Math.pow((L-.5)*9,2))},o}var ar=new URLSearchParams(location.search),bi=i=>document.getElementById(i),ts=bi("vue"),Ct=new lc({canvas:ts,antialias:!0,powerPreference:"high-performance"});Ct.toneMapping=zs;Ct.toneMappingExposure=1.42;var Qt=new hi,En=new dn(62,1,.05,900),cr=new re(-.4,.15,-.9).normalize(),hn=new Os("#ffb878",4.4);hn.position.copy(cr).multiplyScalar(50);Qt.add(hn,hn.target);Qt.environmentIntensity=.8;Qt.fog=new vs("#caa081",.0052);Qt.fog.color.setRGB(.66,.55,.435);var Ax=new Vt,es=(i,e,t)=>new Promise((n,r)=>Ax.load("quai/"+i+".webp?v=3",s=>{s.colorSpace=e?At:Ut,s.wrapS=s.wrapT=t,s.anisotropy=Math.min(i==="sol"?8:i[0]==="g"?2:4,Ct.capabilities.getMaxAnisotropy()),n(s)},0,r)),Jf={value:new re(.5,.5,.5)},Ft=null,Un=null;async function Tx(){Ft=await wf(Ct,cr,"quai/nuages.webp?v=1"),Qt.add(Ft.voute);let i=performance.now(),e=0;for(;!Ft.carreau();)(++e%6===0||performance.now()-i>24)&&(await new Promise(n=>requestAnimationFrame(n)),i=performance.now());Qf(),Un=await Tf("quai/vagues.webp?v=1",cr,Ft,$l[ar.get("mer")]?ar.get("mer"):"clapot"),Qt.add(Un.mer),await Ex()}var xn=null,$f={value:0};async function Ex(){let i=[0,1,2,3,4,5].map(()=>new re),e=new Uint16Array(2560*4),t=16;for(let m=0;m<t;m++){let S=(m+.5)/t,E=S*S*Math.PI/2,x=Math.cos(E)*S*Math.PI/t*2*Math.PI/160;Ct.readRenderTargetPixels(Ft.cible,0,Math.floor(S*896),2560,1,e);for(let N=0;N<2560;N+=16){let R=(N/2560-.5)*2*Math.PI,d=[Math.sin(R)*Math.cos(E),0,Math.sin(E),0,-Math.cos(R)*Math.cos(E),0],M=[0,1,2].map(C=>Ni.fromHalfFloat(e[N*4+C])*x);d[1]=-d[0],d[5]=-d[4];for(let C=0;C<6;C++)d[C]>0&&(i[C].x+=M[0]*d[C],i[C].y+=M[1]*d[C],i[C].z+=M[2]*d[C])}}let n=new re(.17,.135,.105);for(let m of[0,1,4,5])i[m].addScaledVector(n,Math.PI/2);i[3].addScaledVector(n,Math.PI);for(let m of i)m.multiplyScalar(1.02);xn=await If(Ct,cr,{coque:ar.get("coque"),cube:i}),Ct.shadowMap.enabled=!0,Ct.shadowMap.type=ji,Ct.shadowMap.autoUpdate=!1,Ct.shadowMap.needsUpdate=!0;let r=new re(24,3,0);hn.target.position.copy(r),hn.position.copy(r).addScaledVector(cr,140),hn.updateMatrixWorld(),hn.target.updateMatrixWorld();let s=new ot().lookAt(hn.position,r,new re(0,1,0)).setPosition(hn.position).invert(),o=new re(1e9,1e9,1e9),c=o.clone().negate(),a=new re;for(let m of[[-13,75,-1.5,22,-18,1],[or?-64:-24,46,0,5,0,35]])for(let S=0;S<8;S++)a.set(m[S&1],m[2+(S>>1&1)],m[4+(S>>2)]).applyMatrix4(s),o.min(a),c.max(a);let l=hn.shadow.camera;l.left=o.x,l.right=c.x,l.bottom=o.y,l.top=c.y,l.near=-c.z-5,l.far=-o.z+5,l.updateProjectionMatrix(),hn.shadow.mapSize.set(2048,1024),hn.shadow.bias=-6e-4,hn.shadow.normalBias=.05,hn.shadow.radius=2.2,hn.castShadow=!0,Qt.traverse(m=>{m.isMesh&&m.material.isMeshStandardMaterial&&(m.receiveShadow=!0)});let u=new hi,f=new tn({side:Yt,depthWrite:!1,vertexShader:Ft.dome.vertexShader,fragmentShader:Ft.dome.fragmentShader,defines:{SANS_SOLEIL:1},uniforms:{a:{value:Ft.carte},b:{value:Ft.carte},f:{value:1},s:{value:cr}}}),h=new Ye(Ft.voute.geometry,f);u.add(h);let p=new Ye(new xt(900,900).rotateX(-Math.PI/2).translate(0,-2,0),new Xt({color:new qe().setRGB(.17,.135,.105)}));u.add(p);let g=Ct.toneMapping;Ct.toneMapping=0;let A=new ir(Ct),v=A.fromScene(u,0,.1,900,{size:128}).texture;xn.vitres.material.envMap=v,xn.vitres.material.envMapIntensity=1.25,Qt.add(xn.G),$f.value=1,Un&&(Un.m.uniforms.bat.value=1),Ct.toneMapping=g,A.dispose();{let m=await es("grain_b",0,en),S=ar.get("fond")||"g";S>"f"?Mi.add(await Gf({mat:sr,cube:i,brume:Si,grain:m})):Mi.add(await Lf(S==="b"?"b":"a",{leger:yi,cube:i,pieces:xn.pieces.material,brume:Si,grain:m,sansCloture:S>"b",sansRoute:S>"c",sansPins:S>"d",sansVille:S>"e"})),S>"e"&&Mi.add(await zf({mat:sr,cube:i,brume:Si,grain:m})),S>"d"&&Mi.add(await Bf({mat:sr,leger:yi,cube:i,brume:Si,grain:m,temps:Gi})),S>"c"&&Mi.add(await Ff({leger:yi,cube:i,brume:Si,usure:xn.cq,grain:m})),S>"b"&&Mi.add(await Df({leger:yi,cube:i,usure:xn.cq,grain:m})),Qt.add(Mi),Mi.add(await kf({mat:sr,cube:i,brume:Si,grain:m})),or&&(wi=await Xf({mat:sr,cube:i,brume:Si,grain:m,temps:Gi,pile:xn.pile}),Qt.add(wi),ar.has("sans")||(ns=await Wf({mat:sr,cube:i,temps:Gi,pile:xn.pile,outils:wi.userData.outils}),Qt.add(ns)),Un&&(Un.m.uniforms.gau.value=1,Un.m.uniforms.dig.value.forEach((E,x)=>E.set(...zi[x])))),Ct.shadowMap.needsUpdate=!0}}function Qf(){let i=new hi,e=new tn({side:Yt,depthWrite:!1,vertexShader:Ft.dome.vertexShader,fragmentShader:Ft.dome.fragmentShader,uniforms:{a:{},b:{},f:{value:1},s:{value:cr}}});e.defines={SANS_SOLEIL:1},e.uniforms.a.value=e.uniforms.b.value=Ft.carte;let t=new Ye(Ft.voute.geometry,e);i.add(t);let n=Ct.toneMapping;Ct.toneMapping=0;let r=new ir(Ct),s=r.fromScene(i,0,.1,900,{size:512});Ct.toneMapping=n,Qt.environment=s.texture,r.dispose();let o=new re,c=new Uint16Array(2560*4),a=10;for(let l=0;l<a;l++){let u=(l+.5)/a,f=u*u*Math.PI/2,h=Math.sin(f)*Math.cos(f)*u*Math.PI/a*2*Math.PI/160;Ct.readRenderTargetPixels(Ft.cible,0,Math.floor(u*896),2560,1,c);for(let p=0;p<2560;p+=16)o.x+=Ni.fromHalfFloat(c[p*4])*h,o.y+=Ni.fromHalfFloat(c[p*4+1])*h,o.z+=Ni.fromHalfFloat(c[p*4+2])*h}Jf.value.copy(o).multiplyScalar(Qt.environmentIntensity),window.__irr=o}var Rx={get value(){return Ft?Ft.dome.uniforms.a.value:null}},Cx={get value(){return Ft?Ft.dome.uniforms.b.value:null}},Px={get value(){return Ft?Ft.dome.uniforms.f.value:0}},Si=(i,e=42e3,t=25)=>{Object.assign(i.uniforms,{ca:Rx,cb:Cx,cf:Px}),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D ca,cb;uniform float cf;`).replace("#include <tonemapping_fragment>",`{float D=length(vViewPosition)-${t.toFixed(1)};if(D>0.){vec3 v=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,.05);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(texture2D(ca,u),texture2D(cb,u),cf).rgb,1.-exp(-D*D/${e.toFixed(1)}));}}
#include <tonemapping_fragment>`).replace("#include <fog_fragment>","")},or=!ar.has("sans"),wi=null,ns=null,eu=(ar.get("fond")||"g")>"c"?33.76:1500;async function Ix(){let[i,e,t,n,r]=await Promise.all([es("sol",1,qt),es("relief",0,qt),es("masque",0,qt),es("grain_b",0,en),es("grain_c",0,en)]),s=or?new xt(1592,eu):new xt(3e3,eu);s.rotateX(-Math.PI/2),s.translate(or?704:0,0,eu/2);let o=s.attributes.uv,c=s.attributes.position;for(let v=0;v<c.count;v++)o.setXY(v,(c.getX(v)+20)/40,1-c.getZ(v)/33);let a=new yt({map:i,roughness:.9,metalness:0});a.onBeforeCompile=v=>{Object.assign(v.uniforms,{tR:{value:e},tM:{value:t},tB:{value:n},tC:{value:r},tps:Gi,uIrr:Jf,uBat:$f}),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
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
float oc=mix(1.,smoothstep(.0,.55,G.r+.12),.55*pl*pres);diffuseColor.rgb=c*mix(.72,1.,oc);}`).replace("#include <lights_fragment_maps>","float cac=cache_(wP);irradiance+=uIrr*cac;if(roughnessFactor<.62)radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);else radiance+=uIrr*.36*cac;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rg_;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nW,0.)).xyz);"),Si(v)};{let v=new Ye(s,a);v.renderOrder=7,Qt.add(v)}let l=[],u=[],f=[],h=[[0,0],[-.018,-.006],[-.034,-.022],[-.04,-.05],[-.04,-3]];for(let v=0;v<=1;v++)for(let[m,S]of h)l.push(v?1500:or?-92:-1500,S,m),f.push(((v?1500:or?-92:-1500)+20)/40,1-Math.min(1.1,.02-S*.5)/33);let p=h.length;for(let v=0;v<p-1;v++)u.push(v,v+1,p+v,p+v,v+1,p+v+1);let g=new st;g.setAttribute("position",new Je(new Float32Array(l),3)),g.setAttribute("uv",new Je(new Float32Array(f),2)),g.setIndex(u),g.computeVertexNormals();let A=new yt({map:i,roughness:.85,side:2});A.onBeforeCompile=v=>Si(v),Qt.add(new Ye(g,A))}var Gi={value:0},St={x:0,z:28,a:0,b:-.16,vx:0,vz:0},is={},Yf=0,xc=bi("manche"),jf=bi("bout");function Lx(i,e){is[i.pointerId]=e}ts.addEventListener("pointerdown",i=>{ts.setPointerCapture(i.pointerId);let e=i.clientX<innerWidth*.5&&!Object.values(is).some(t=>t.g);Lx(i,{g:e,x0:i.clientX,y0:i.clientY,x:i.clientX,y:i.clientY}),e&&(xc.style.left=i.clientX-58+"px",xc.style.top=i.clientY-58+"px",xc.classList.add("on")),bi("mot").classList.remove("on")});ts.addEventListener("pointermove",i=>{let e=is[i.pointerId];if(e&&(e.g||(St.a-=(i.clientX-e.x)*.0052,St.b=Math.max(-1.35,Math.min(.55,St.b-(i.clientY-e.y)*.0045))),e.x=i.clientX,e.y=i.clientY,e.g)){let t=e.x-e.x0,n=e.y-e.y0,r=Math.hypot(t,n),s=Math.min(1,46/(r||1));jf.style.transform=`translate(${t*s}px,${n*s}px)`}});var ed=i=>{let e=is[i.pointerId];e&&e.g&&(xc.classList.remove("on"),jf.style.transform=""),delete is[i.pointerId]};ts.addEventListener("pointerup",ed);ts.addEventListener("pointercancel",ed);var Tn=Math.min(2,devicePixelRatio||1);function io(){Ct.setPixelRatio(Tn),Ct.setSize(innerWidth,innerHeight,!1),En.aspect=innerWidth/innerHeight,En.fov=innerHeight>innerWidth?66:52,En.updateProjectionMatrix()}addEventListener("resize",io);io();var Mi=new bt;function Dx(){let i=En.fov*Math.PI/360,e=Math.atan(Math.tan(i)*En.aspect),t=Math.abs(St.b)+i,n=t>1.35?4:Math.atan(Math.tan(e)/Math.cos(t))+.06,r=1,s=-1;if(n>3)r=-1,s=1;else for(let a=0;a<=12;a++){let l=Math.cos(St.a-n+n*a/6);l<r&&(r=l),l>s&&(s=l)}let o=r<.01,c=s>-.01;Mi.visible=o,xn&&(xn.G.visible=c||St.z<4),Un&&(Un.mer.visible=c)}function ru(i){let e=0,t=0;for(let u of Object.values(is))if(u.g){let f=u.x-u.x0,h=u.y-u.y0,p=Math.hypot(f,h);if(p>6){let g=Math.min(1,(p-6)/40)/p;e=f*g,t=h*g}}let n=Math.cos(St.a),r=Math.sin(St.a),s=3.1,o=(e*n+t*r)*s,c=(-e*r+t*n)*s,a=1-Math.exp(-i*9);if(St.vx+=(o-St.vx)*a,St.vz+=(c-St.vz)*a,St.x=Math.max(or?-19.9:-19.5,Math.min(19.5,St.x+St.vx*i)),St.z=Math.max(.45,Math.min(32.5,St.z+St.vz*i)),xn)for(let u of xn.BO){let f=St.x-u,h=St.z-.78,p=Math.hypot(f,h)||.001;p<.72&&(St.x=u+f/p*.72,St.z=Math.max(.45,.78+h/p*.72))}let l=Math.hypot(St.vx,St.vz);Yf+=l*i*4.3,En.position.set(St.x,1.66+Math.sin(Yf*2)*.012*Math.min(1,l),St.z),En.rotation.set(St.b,St.a,0,"YXZ"),window.__pret&&Dx()}var Zf=0,eo=0,to=0,vc=0,no=0,yc=!1,_c=5,js=0,nu=3,Kf=Tn,tu=Math.min(1.15,Tn);function td(i){if(nu>0){nu--;return}js>0&&js--,i<53?(no=0,++vc>1&&(vc=0,js>0?(_c=Math.min(600,_c*4),js=0,Tn=Math.max(tu,Tn-.1),io()):yc?Tn>tu&&(Tn=Math.max(tu,Tn-.2),io()):yc=!0)):(vc=0,i>=57&&Tn<Kf-.01?++no>=_c&&(no=0,js=5,Tn=Math.min(Kf,Tn+.1),io()):no=0)}document.addEventListener("visibilitychange",()=>{nu=2,vc=no=eo=to=0});function su(i){let e=(i-Zf)/1e3||0,t=Math.min(.05,e);if(Zf=i,Gi.value+=t,ru(t),wi&&wi.userData.vit(Gi.value,En),ns&&ns.userData.vit(Gi.value),Un&&(Un.m.uniforms.t.value=Gi.value),Ft&&(Ft.avance(t),(!yc||eo&1)&&Ft.carreau()),Ct.render(Qt,En),e<1&&(eo++,to+=e),to>1){let n=eo/to;bi("ips").textContent=Math.round(n)+" images/s \xB7 "+Tn.toFixed(1),td(n),eo=to=0}iu||requestAnimationFrame(su)}var iu=0;Promise.all([Ix(),Tx()]).then(()=>{ru(0),Ct.render(Qt,En),wi&&(wi.userData.allege(),ns&&ns.userData.allege(),jr(xn.pieces)),bi("mot").classList.add("on"),setTimeout(()=>bi("mot").classList.remove("on"),4200),document.body.classList.add("pret"),window.__pret=1,requestAnimationFrame(su)}).catch(i=>{if(console.error(i),window.__panne)return window.__panne();bi("mot").textContent="Le sol ne se charge pas. V\xE9rifie ta connexion et recharge la page.",bi("mot").classList.add("on")});var Nx=Hf(St);window.__q={son:Nx,bat:()=>xn,regle(i){return td(i),[+Tn.toFixed(2),yc,_c]},mer:()=>Un,J:St,cam:En,ciel:()=>Ft,sc:Qt,so:hn,gl:Ct,ambiance:Qf,voir(i,e,t,n){iu=1,Object.assign(St,{x:i,z:e,a:t,b:n,vx:0,vz:0}),ru(0),wi&&wi.userData.vit(2.5,En),Ct.render(Qt,En)},info:Ct.info,reprend(){iu=0,requestAnimationFrame(su)}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
