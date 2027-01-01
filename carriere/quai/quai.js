var Qu=0,sl=1,ju=2;var $i=1,eh=2,zr=3,Ni=0,Xt=1,Vt=2,mi=0,Gr=1,gi=2,ol=3,al=4,th=5;var Qi=100,nh=101,ih=102,rh=103,sh=104,oh=200,ah=201,ch=202,lh=203,cl=204,ll=205,uh=206,hh=207,fh=208,dh=209,ph=210,mh=211,gh=212,xh=213,vh=214,Oo=0,zo=1,Go=2,br=3,ko=4,Vo=5,Ho=6,Wo=7,va=0,_h=1,yh=2,Qn=0,ul=1,hl=2,fl=3,dl=4,pl=5,Bs=6,ml=7;var gl=300,xi=301,Ui=302,Os=303,zs=304,jt=1e3,Rn=1001,Wt=1002,Ot=1003,_a=1004;var xl=1005;var Gt=1006,Mh=1007;var vi=1008;var nn=1009,vl=1010,_l=1011,kr=1012,ya=1013,Hn=1014,mn=1015,bn=1016,Ma=1017,Sa=1018,ji=1020,yl=35902,Ml=35899,Sl=1021,bl=1022,wn=1023,Zn=1026,jn=1027,Vr=1028,ba=1029,Fi=1030,wa=1031;var Aa=1033,Gs=33776,ks=33777,Vs=33778,Hs=33779,Ta=35840,Ea=35841,Ra=35842,Ca=35843,Pa=36196,Ia=37492,La=37496,Da=37488,Na=37489,Ws=37490,Ua=37491,Fa=37808,Ba=37809,Oa=37810,za=37811,Ga=37812,ka=37813,Va=37814,Ha=37815,Wa=37816,qa=37817,Xa=37818,Ya=37819,Za=37820,Ja=37821,Ka=36492,$a=36494,Qa=36495,ja=36283,ec=36284,qs=36285,tc=36286;var fs=2300,qo=2301,Uo=2302,Zc=2303,Jc=2400,Kc=2401,$c=2402;var Sh=3200;var Xs=0,bh=1,Nt="",wt="srgb",ds="srgb-linear",ps="linear",St="srgb";var Fo=7680;var wh=519,Ah=512,Th=513,Eh=514,wl=515,Rh=516,Ch=517,Al=518,Tl=519,Ph=35044;var El="300 es",Cn=2e3,wr=2001;function id(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var rd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(rd.Float16Array=Float16Array);function sd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ih(){let i=Ar("canvas");return i.style.display="block",i}var mu={},Tr=null;function Rl(...i){let e="THREE."+i.shift();Tr?Tr("log",e,...i):console.log(e,...i)}function Lh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=Lh(i);let e="THREE."+i.shift();if(Tr)Tr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=Lh(i);let e="THREE."+i.shift();if(Tr)Tr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Yn(...i){let e=i.join(" ");e in mu||(mu[e]=!0,it(...i))}function Dh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Nh={[Oo]:Oo,[Go]:Ho,[ko]:ko,[br]:Vo,[zo]:zo,[Ho]:Go,[Wo]:Wo,[Vo]:br},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mc=Math.PI/180,Xo=180/Math.PI;function Hr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function od(i,e){return(i%e+e)%e}function Sc(i,e,t){return(1-t)*i+t*e}function nc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Cl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ad(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Cl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function cd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Cl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,c){let a=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3],h=s[o+0],d=s[o+1],v=s[o+2],A=s[o+3];if(f!==A||a!==h||l!==d||u!==v){let x=a*h+l*d+u*v+f*A;x<0&&(h=-h,d=-d,v=-v,A=-A,x=-x);let m=1-c;if(x<.9995){let M=Math.acos(x),T=Math.sin(M);m=Math.sin(m*M)/T,c=Math.sin(c*M)/T,a=a*m+h*c,l=l*m+d*c,u=u*m+v*c,f=f*m+A*c}else{a=a*m+h*c,l=l*m+d*c,u=u*m+v*c,f=f*m+A*c;let M=1/Math.sqrt(a*a+l*l+u*u+f*f);a*=M,l*=M,u*=M,f*=M}}e[t]=a,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let c=n[r],a=n[r+1],l=n[r+2],u=n[r+3],f=s[o],h=s[o+1],d=s[o+2],v=s[o+3];return e[t]=c*v+u*f+a*d-l*h,e[t+1]=a*v+u*h+l*f-c*d,e[t+2]=l*v+u*d+c*h-a*f,e[t+3]=u*v-c*f-a*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,c=Math.cos,a=Math.sin,l=c(n/2),u=c(r/2),f=c(s/2),h=a(n/2),d=a(r/2),v=a(s/2);switch(o){case"XYZ":this._x=h*u*f+l*d*v,this._y=l*d*f-h*u*v,this._z=l*u*v+h*d*f,this._w=l*u*f-h*d*v;break;case"YXZ":this._x=h*u*f+l*d*v,this._y=l*d*f-h*u*v,this._z=l*u*v-h*d*f,this._w=l*u*f+h*d*v;break;case"ZXY":this._x=h*u*f-l*d*v,this._y=l*d*f+h*u*v,this._z=l*u*v+h*d*f,this._w=l*u*f-h*d*v;break;case"ZYX":this._x=h*u*f-l*d*v,this._y=l*d*f+h*u*v,this._z=l*u*v-h*d*f,this._w=l*u*f+h*d*v;break;case"YZX":this._x=h*u*f+l*d*v,this._y=l*d*f+h*u*v,this._z=l*u*v-h*d*f,this._w=l*u*f-h*d*v;break;case"XZY":this._x=h*u*f-l*d*v,this._y=l*d*f-h*u*v,this._z=l*u*v+h*d*f,this._w=l*u*f+h*d*v;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],c=t[5],a=t[9],l=t[2],u=t[6],f=t[10],h=n+c+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-a)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>c&&n>f){let d=2*Math.sqrt(1+n-c-f);this._w=(u-a)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(c>f){let d=2*Math.sqrt(1+c-n-f);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(a+u)/d}else{let d=2*Math.sqrt(1+f-n-c);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(a+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=t._x,a=t._y,l=t._z,u=t._w;return this._x=n*u+o*c+r*l-s*a,this._y=r*u+o*a+s*c-n*l,this._z=s*u+o*l+n*a-r*c,this._w=o*u-n*c-r*a-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,s=-s,o=-o,c=-c);let a=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);a=Math.sin(a*l)/u,t=Math.sin(t*l)/u,this._x=this._x*a+n*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ie=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,c=e.z,a=e.w,l=2*(o*r-c*n),u=2*(c*t-s*r),f=2*(s*n-o*t);return this.x=t+a*l+o*f-c*u,this.y=n+a*u+c*l-s*f,this.z=r+a*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,c=t.y,a=t.z;return this.x=r*a-s*c,this.y=s*o-n*a,this.z=n*c-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bc.copy(this).projectOnVector(e),this.sub(bc)}reflect(e){return this.sub(bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bc=new ie,gu=new Pt,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,a,l)}set(e,t,n,r,s,o,c,a,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=c,u[3]=t,u[4]=s,u[5]=a,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[3],a=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],v=n[8],A=r[0],x=r[3],m=r[6],M=r[1],T=r[4],g=r[7],N=r[2],E=r[5],p=r[8];return s[0]=o*A+c*M+a*N,s[3]=o*x+c*T+a*E,s[6]=o*m+c*g+a*p,s[1]=l*A+u*M+f*N,s[4]=l*x+u*T+f*E,s[7]=l*m+u*g+f*p,s[2]=h*A+d*M+v*N,s[5]=h*x+d*T+v*E,s[8]=h*m+d*g+v*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8];return t*o*u-t*c*l-n*s*u+n*c*a+r*s*l-r*o*a}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],f=u*o-c*l,h=c*a-u*s,d=l*s-o*a,v=t*f+n*h+r*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/v;return e[0]=f*A,e[1]=(r*l-u*n)*A,e[2]=(c*n-r*o)*A,e[3]=h*A,e[4]=(u*t-r*a)*A,e[5]=(r*s-c*t)*A,e[6]=d*A,e[7]=(n*a-l*t)*A,e[8]=(o*t-n*s)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,c){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*o+l*c)+o+e,-r*l,r*a,-r*(-l*o+a*c)+c+t,0,0,1),this}scale(e,t){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wc.makeScale(e,t)),this}rotate(e){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wc.makeRotation(-e)),this}translate(e,t){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wc=new at,xu=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ld(){let i={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===St&&(r.r=li(r.r),r.g=li(r.g),r.b=li(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(r.r=Sr(r.r),r.g=Sr(r.g),r.b=Sr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Nt?ps:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ds]:{primaries:e,whitePoint:n,transfer:ps,toXYZ:xu,fromXYZ:vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:xu,fromXYZ:vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),i}var pt=ld();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ar,Yo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ar===void 0&&(ar=Ar("canvas")),ar.width=e.width,ar.height=e.height;let r=ar.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=li(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ud=0,Er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,c=r.length;o<c;o++)r[o].isDataTexture?s.push(Ac(r[o].image)):s.push(Ac(r[o]))}else s=Ac(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var hd=0,Tc=new ie,cn=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Rn,r=Rn,s=Gt,o=vi,c=wn,a=nn,l=i.DEFAULT_ANISOTROPY,u=Nt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Hr(),this.name="",this.source=new Er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tc).x}get height(){return this.source.getSize(Tc).y}get depth(){return this.source.getSize(Tc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jt:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case Wt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jt:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case Wt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=gl;cn.DEFAULT_ANISOTROPY=1;var At=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,a=e.elements,l=a[0],u=a[4],f=a[8],h=a[1],d=a[5],v=a[9],A=a[2],x=a[6],m=a[10];if(Math.abs(u-h)<.01&&Math.abs(f-A)<.01&&Math.abs(v-x)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+A)<.1&&Math.abs(v+x)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,g=(d+1)/2,N=(m+1)/2,E=(u+h)/4,p=(f+A)/4,b=(v+x)/4;return T>g&&T>N?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=E/n,s=p/n):g>N?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=E/r,s=b/r):N<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),n=p/s,r=b/s),this.set(n,r,s,t),this}let M=Math.sqrt((x-v)*(x-v)+(f-A)*(f-A)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(x-v)/M,this.y=(f-A)/M,this.z=(h-u)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zo=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new cn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let c=this.textures[s],a=c.images?c.images[0]:c.image;a.width=e,a.height=t,a.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Er(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Zo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zi=class extends cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rr=class extends cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,c,a,l,u,f,h,d,v,A,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,a,l,u,f,h,d,v,A,x)}set(e,t,n,r,s,o,c,a,l,u,f,h,d,v,A,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=c,m[13]=a,m[2]=l,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=v,m[11]=A,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),s=1/cr.setFromMatrixColumn(e,1).length(),o=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),c=Math.sin(n),a=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,d=o*f,v=c*u,A=c*f;t[0]=a*u,t[4]=-a*f,t[8]=l,t[1]=d+v*l,t[5]=h-A*l,t[9]=-c*a,t[2]=A-h*l,t[6]=v+d*l,t[10]=o*a}else if(e.order==="YXZ"){let h=a*u,d=a*f,v=l*u,A=l*f;t[0]=h+A*c,t[4]=v*c-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-c,t[2]=d*c-v,t[6]=A+h*c,t[10]=o*a}else if(e.order==="ZXY"){let h=a*u,d=a*f,v=l*u,A=l*f;t[0]=h-A*c,t[4]=-o*f,t[8]=v+d*c,t[1]=d+v*c,t[5]=o*u,t[9]=A-h*c,t[2]=-o*l,t[6]=c,t[10]=o*a}else if(e.order==="ZYX"){let h=o*u,d=o*f,v=c*u,A=c*f;t[0]=a*u,t[4]=v*l-d,t[8]=h*l+A,t[1]=a*f,t[5]=A*l+h,t[9]=d*l-v,t[2]=-l,t[6]=c*a,t[10]=o*a}else if(e.order==="YZX"){let h=o*a,d=o*l,v=c*a,A=c*l;t[0]=a*u,t[4]=A-h*f,t[8]=v*f+d,t[1]=f,t[5]=o*u,t[9]=-c*u,t[2]=-l*u,t[6]=d*f+v,t[10]=h-A*f}else if(e.order==="XZY"){let h=o*a,d=o*l,v=c*a,A=c*l;t[0]=a*u,t[4]=-f,t[8]=l*u,t[1]=h*f+A,t[5]=o*u,t[9]=d*f-v,t[2]=v*f-d,t[6]=c*u,t[10]=A*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fd,e,dd)}lookAt(e,t,n){let r=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ai.crossVectors(n,_n),Ai.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ai.crossVectors(n,_n)),Ai.normalize(),ro.crossVectors(_n,Ai),r[0]=Ai.x,r[4]=ro.x,r[8]=_n.x,r[1]=Ai.y,r[5]=ro.y,r[9]=_n.y,r[2]=Ai.z,r[6]=ro.z,r[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[4],a=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],v=n[2],A=n[6],x=n[10],m=n[14],M=n[3],T=n[7],g=n[11],N=n[15],E=r[0],p=r[4],b=r[8],D=r[12],I=r[1],K=r[5],ae=r[9],ne=r[13],ce=r[2],B=r[6],Z=r[10],$=r[14],F=r[3],Y=r[7],W=r[11],se=r[15];return s[0]=o*E+c*I+a*ce+l*F,s[4]=o*p+c*K+a*B+l*Y,s[8]=o*b+c*ae+a*Z+l*W,s[12]=o*D+c*ne+a*$+l*se,s[1]=u*E+f*I+h*ce+d*F,s[5]=u*p+f*K+h*B+d*Y,s[9]=u*b+f*ae+h*Z+d*W,s[13]=u*D+f*ne+h*$+d*se,s[2]=v*E+A*I+x*ce+m*F,s[6]=v*p+A*K+x*B+m*Y,s[10]=v*b+A*ae+x*Z+m*W,s[14]=v*D+A*ne+x*$+m*se,s[3]=M*E+T*I+g*ce+N*F,s[7]=M*p+T*K+g*B+N*Y,s[11]=M*b+T*ae+g*Z+N*W,s[15]=M*D+T*ne+g*$+N*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],c=e[5],a=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],v=e[3],A=e[7],x=e[11],m=e[15],M=a*d-l*h,T=c*d-l*f,g=c*h-a*f,N=o*d-l*u,E=o*h-a*u,p=o*f-c*u;return t*(A*M-x*T+m*g)-n*(v*M-x*N+m*E)+r*(v*T-A*N+m*p)-s*(v*g-A*E+x*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],c=e[9],a=e[2],l=e[6],u=e[10];return t*(o*u-c*l)-n*(s*u-c*a)+r*(s*l-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],v=e[12],A=e[13],x=e[14],m=e[15],M=t*c-n*o,T=t*a-r*o,g=t*l-s*o,N=n*a-r*c,E=n*l-s*c,p=r*l-s*a,b=u*A-f*v,D=u*x-h*v,I=u*m-d*v,K=f*x-h*A,ae=f*m-d*A,ne=h*m-d*x,ce=M*ne-T*ae+g*K+N*I-E*D+p*b;if(ce===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/ce;return e[0]=(c*ne-a*ae+l*K)*B,e[1]=(r*ae-n*ne-s*K)*B,e[2]=(A*p-x*E+m*N)*B,e[3]=(h*E-f*p-d*N)*B,e[4]=(a*I-o*ne-l*D)*B,e[5]=(t*ne-r*I+s*D)*B,e[6]=(x*g-v*p-m*T)*B,e[7]=(u*p-h*g+d*T)*B,e[8]=(o*ae-c*I+l*b)*B,e[9]=(n*I-t*ae-s*b)*B,e[10]=(v*E-A*g+m*M)*B,e[11]=(f*g-u*E-d*M)*B,e[12]=(c*D-o*K-a*b)*B,e[13]=(t*K-n*D+r*b)*B,e[14]=(A*T-v*N-x*M)*B,e[15]=(u*N-f*T+h*M)*B,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,c=e.y,a=e.z,l=s*o,u=s*c;return this.set(l*o+n,l*c-r*a,l*a+r*c,0,l*c+r*a,u*c+n,u*a-r*o,0,l*a-r*c,u*a+r*o,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,c=t._z,a=t._w,l=s+s,u=o+o,f=c+c,h=s*l,d=s*u,v=s*f,A=o*u,x=o*f,m=c*f,M=a*l,T=a*u,g=a*f,N=n.x,E=n.y,p=n.z;return r[0]=(1-(A+m))*N,r[1]=(d+g)*N,r[2]=(v-T)*N,r[3]=0,r[4]=(d-g)*E,r[5]=(1-(h+m))*E,r[6]=(x+M)*E,r[7]=0,r[8]=(v+T)*p,r[9]=(x-M)*p,r[10]=(1-(h+A))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=cr.set(r[0],r[1],r[2]).length(),c=cr.set(r[4],r[5],r[6]).length(),a=cr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Fn.copy(this);let l=1/o,u=1/c,f=1/a;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=f,Fn.elements[9]*=f,Fn.elements[10]*=f,t.setFromRotationMatrix(Fn),n.x=o,n.y=c,n.z=a,this}makePerspective(e,t,n,r,s,o,c=Cn,a=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),v,A;if(a)v=s/(o-s),A=o*s/(o-s);else if(c===Cn)v=-(o+s)/(o-s),A=-2*o*s/(o-s);else if(c===wr)v=-o/(o-s),A=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=A,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,c=Cn,a=!1){let l=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r),v,A;if(a)v=1/(o-s),A=o/(o-s);else if(c===Cn)v=-2/(o-s),A=-(o+s)/(o-s);else if(c===wr)v=-1/(o-s),A=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=v,l[14]=A,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new ie,Fn=new ot,fd=new ie(0,0,0),dd=new ie(1,1,1),Ai=new ie,ro=new ie,_n=new ie,_u=new ot,yu=new Pt,Pn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],c=r[8],a=r[1],l=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _u.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yu.setFromEuler(this),this.setFromQuaternion(yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var ms=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pd=0,Mu=new ie,lr=new Pt,ii=new ot,so=new ie,is=new ie,md=new ie,gd=new Pt,Su=new ie(1,0,0),bu=new ie(0,1,0),wu=new ie(0,0,1),Au={type:"added"},xd={type:"removed"},ur={type:"childadded",child:null},Ec={type:"childremoved",child:null},Rc=!0,Cc=!0,xn=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ie,t=new Pn,n=new Pt,r=new ie(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new at}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Rc,this.matrixWorldAutoUpdate=Cc,this.matrixWorldNeedsUpdate=!1,this.layers=new ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(Su,e)}rotateY(e){return this.rotateOnAxis(bu,e)}rotateZ(e){return this.rotateOnAxis(wu,e)}translateOnAxis(e,t){return Mu.copy(e).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Su,e)}translateY(e){return this.translateOnAxis(bu,e)}translateZ(e){return this.translateOnAxis(wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?so.copy(e):so.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(is,so,this.up):ii.lookAt(so,is,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),lr.setFromRotationMatrix(ii),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Au),ur.child=e,this.dispatchEvent(ur),ur.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xd),Ec.child=e,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Au),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,e,md),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,u=a.length;l<u;l++){let f=a[l];s(e.shapes,f)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(s(e.materials,this.material[a]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];r.animations.push(s(e.animations,a))}}if(t){let c=o(e.geometries),a=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),v=o(e.nodes);c.length>0&&(n.geometries=c),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=r,n;function o(c){let a=[];for(let l in c){let u=c[l];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc=e}};xn.DEFAULT_UP=new ie(0,1,0);var Mt=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},vd={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ie,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ie),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ie,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ie,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let A of e.hand.values()){let x=t.getJointPose(A,n),m=this._getHandJoint(l,A);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,v=.005;l.inputState.pinching&&h>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(vd)))}return c!==null&&(c.visible=r!==null),a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Vi={h:0,s:0,l:0};function Pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=pt.workingColorSpace){if(e=od(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Pc(o,s,e+1/3),this.g=Pc(o,s,e),this.b=Pc(o,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,t=wt){function n(s){s!==void 0&&parseFloat(s)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],c=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=Uh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return pt.workingToColorSpace(an.copy(this),e),Math.round(ht(an.r*255,0,255))*65536+Math.round(ht(an.g*255,0,255))*256+Math.round(ht(an.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(an.copy(this),t);let n=an.r,r=an.g,s=an.b,o=Math.max(n,r,s),c=Math.min(n,r,s),a,l,u=(c+o)/2;if(c===o)a=0,l=0;else{let f=o-c;switch(l=u<=.5?f/(o+c):f/(2-o-c),o){case n:a=(r-s)/f+(r<s?6:0);break;case r:a=(s-n)/f+2;break;case s:a=(n-r)/f+4;break}a/=6}return e.h=a,e.s=l,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=wt){pt.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,r=an.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(Vi),Bn.s===0&&(Bn.h=Vi.h),Vi.s===0&&(Vi.h=Bn.h);let n=Sc(Bn.h,Vi.h,t),r=Sc(Bn.s,Vi.s,t),s=Sc(Bn.l,Vi.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new qe;qe.NAMES=Uh;var gs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ui=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new ie,ri=new ie,Ic=new ie,si=new ie,hr=new ie,fr=new ie,Tu=new ie,Lc=new ie,Dc=new ie,Nc=new ie,Uc=new At,Fc=new At,Bc=new At,xs=class i{constructor(e=new ie,t=new ie,n=new ie){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),On.subVectors(e,t),r.cross(On);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){On.subVectors(r,t),ri.subVectors(n,t),Ic.subVectors(e,t);let o=On.dot(On),c=On.dot(ri),a=On.dot(Ic),l=ri.dot(ri),u=ri.dot(Ic),f=o*l-c*c;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(l*a-c*u)*h,v=(o*u-c*a)*h;return s.set(1-d-v,v,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,r,s,o,c,a){return this.getBarycoord(e,t,n,r,si)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,si.x),a.addScaledVector(o,si.y),a.addScaledVector(c,si.z),a)}static getInterpolatedAttribute(e,t,n,r,s,o){return Uc.setScalar(0),Fc.setScalar(0),Bc.setScalar(0),Uc.fromBufferAttribute(e,t),Fc.fromBufferAttribute(e,n),Bc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Uc,s.x),o.addScaledVector(Fc,s.y),o.addScaledVector(Bc,s.z),o}static isFrontFacing(e,t,n,r){return On.subVectors(n,t),ri.subVectors(e,t),On.cross(ri).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),On.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,c;hr.subVectors(r,n),fr.subVectors(s,n),Lc.subVectors(e,n);let a=hr.dot(Lc),l=fr.dot(Lc);if(a<=0&&l<=0)return t.copy(n);Dc.subVectors(e,r);let u=hr.dot(Dc),f=fr.dot(Dc);if(u>=0&&f<=u)return t.copy(r);let h=a*f-u*l;if(h<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),t.copy(n).addScaledVector(hr,o);Nc.subVectors(e,s);let d=hr.dot(Nc),v=fr.dot(Nc);if(v>=0&&d<=v)return t.copy(s);let A=d*l-a*v;if(A<=0&&l>=0&&v<=0)return c=l/(l-v),t.copy(n).addScaledVector(fr,c);let x=u*v-d*f;if(x<=0&&f-u>=0&&d-v>=0)return Tu.subVectors(s,r),c=(f-u)/(f-u+(d-v)),t.copy(r).addScaledVector(Tu,c);let m=1/(x+A+h);return o=A*m,c=h*m,t.copy(n).addScaledVector(hr,o).addScaledVector(fr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kn=class{constructor(e=new ie(1/0,1/0,1/0),t=new ie(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=s.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(s,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oo.copy(n.boundingBox)),oo.applyMatrix4(e.matrixWorld),this.union(oo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(rs),ao.subVectors(this.max,rs),dr.subVectors(e.a,rs),pr.subVectors(e.b,rs),mr.subVectors(e.c,rs),!Oc(_d,dr,pr,mr,ao)))return!1;Ti.subVectors(pr,dr),Ei.subVectors(mr,pr),Hi.subVectors(dr,mr);let t=[0,-Ti.z,Ti.y,0,-Ei.z,Ei.y,0,-Hi.z,Hi.y,Ti.z,0,-Ti.x,Ei.z,0,-Ei.x,Hi.z,0,-Hi.x,-Ti.y,Ti.x,0,-Ei.y,Ei.x,0,-Hi.y,Hi.x,0];return Oc(t,dr,pr,mr,ao)?(co.crossVectors(Ti,Ei),t=[co.x,co.y,co.z],Oc(t,dr,pr,mr,ao)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oi=[new ie,new ie,new ie,new ie,new ie,new ie,new ie,new ie],zn=new ie,oo=new Kn,dr=new ie,pr=new ie,mr=new ie,Ti=new ie,Ei=new ie,Hi=new ie,rs=new ie,ao=new ie,co=new ie,Wi=new ie,_d=[1,0,0,0,1,0,0,0,1];function Oc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Wi.fromArray(i,s);let c=r.x*Math.abs(Wi.x)+r.y*Math.abs(Wi.y)+r.z*Math.abs(Wi.z),a=e.dot(Wi),l=t.dot(Wi),u=n.dot(Wi);if(Math.max(-Math.max(a,l,u),Math.min(a,l,u))>c)return!1}return!0}var Ht=new ie,lo=new Pe,yd=0,Ke=class extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ph,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?Cl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXY(t,lo.x,lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ad(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cd(e,this.array)}};var Pr=class extends Ke{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ir=class extends Ke{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends Ke{constructor(e,t,n){super(new Float32Array(e),t,n)}},Md=new Kn,ss=new ie,zc=new ie,hi=class{constructor(e=new ie,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Md.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ss.subVectors(e,this.center);let t=ss.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ss,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ss.copy(e.center).add(zc)),this.expandByPoint(ss.copy(e.center).sub(zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sd=0,En=new ot,Gc=new xn,gr=new ie,yn=new Kn,os=new Kn,qn=new ie,uo=new ie,ho=new ie,st=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(id(e)?Ir:Pr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new at().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return Gc.lookAt(e),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ie(-1/0,-1/0,-1/0),new ie(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];yn.setFromBufferAttribute(s),this.morphTargetsRelative?(uo.addVectors(this.boundingBox.min,yn.min),ho.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(uo),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ie,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let c=t[s];os.setFromBufferAttribute(c),this.morphTargetsRelative?(uo.addVectors(yn.min,os.min),ho.addVectors(yn.max,os.max),yn.expandByPoint(uo),yn.expandByPoint(ho)):(yn.expandByPoint(os.min),yn.expandByPoint(os.max))}yn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)qn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(qn));if(t)for(let s=0,o=t.length;s<o;s++){let c=t[s],a=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)qn.fromBufferAttribute(c,l),a&&(gr.fromBufferAttribute(e,l),qn.add(gr)),r=Math.max(r,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],a=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)c[D]=new ie,a[D]=new ie;let u=new ie,f=new ie,h=new ie,d=new Pe,v=new Pe,A=new Pe,x=new ie,m=new ie;function M(D,I,K){l[D]=l[I]=l[K]=1,u.fromBufferAttribute(n,D),f.fromBufferAttribute(n,I),h.fromBufferAttribute(n,K),d.fromBufferAttribute(s,D),v.fromBufferAttribute(s,I),A.fromBufferAttribute(s,K),f.sub(u),h.sub(u),v.sub(d),A.sub(d);let ae=1/(v.x*A.y-A.x*v.y);isFinite(ae)&&(x.copy(f).multiplyScalar(A.y).addScaledVector(h,-v.y).multiplyScalar(ae),m.copy(h).multiplyScalar(v.x).addScaledVector(f,-A.x).multiplyScalar(ae),c[D].add(x),c[I].add(x),c[K].add(x),a[D].add(m),a[I].add(m),a[K].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,I=T.length;D<I;++D){let K=T[D],ae=K.start,ne=K.count;for(let ce=ae,B=Math.min(e.count,ae+ne);ce<B;ce+=3)M(e.getX(ce+0),e.getX(ce+1),e.getX(ce+2))}let g=new ie,N=new ie,E=new ie,p=new ie;function b(D){E.fromBufferAttribute(r,D),p.copy(E);let I=c[D];g.copy(I),g.sub(E.multiplyScalar(E.dot(I))).normalize(),g.lengthSq()===0&&(Math.abs(p.x)<.9?g.set(1,0,0):g.set(0,1,0),g.crossVectors(p,g).normalize()),N.crossVectors(p,I);let ae=N.dot(a[D])<0?-1:1;o.setXYZW(D,g.x,g.y,g.z,ae)}for(let D=0,I=n.count;D<I;++D)l[D]&&b(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ke(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new ie,s=new ie,o=new ie,c=new ie,a=new ie,l=new ie,u=new ie,f=new ie;if(e)for(let h=0,d=e.count;h<d;h+=3){let v=e.getX(h+0),A=e.getX(h+1),x=e.getX(h+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,A),o.fromBufferAttribute(t,x),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),c.fromBufferAttribute(n,v),a.fromBufferAttribute(n,A),l.fromBufferAttribute(n,x),c.add(u),a.add(u),l.add(u),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(A,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qn.fromBufferAttribute(e,t),qn.normalize(),e.setXYZ(t,qn.x,qn.y,qn.z)}toNonIndexed(){function e(c,a){let l=c.array,u=c.itemSize,f=c.normalized,h=new l.constructor(a.length*u),d=0,v=0;for(let A=0,x=a.length;A<x;A++){c.isInterleavedBufferAttribute?d=a[A]*c.data.stride+c.offset:d=a[A]*u;for(let m=0;m<u;m++)h[v++]=l[d++]}return new Ke(h,u,f)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let c in r){let a=r[c],l=e(a,n);t.setAttribute(c,l)}let s=this.morphAttributes;for(let c in s){let a=[],l=s[c];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,n);a.push(d)}t.morphAttributes[c]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let r={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(r[a]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kc=new ie,bd=new ie,wd=new at,Gn=class{constructor(e=new ie(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=kc.subVectors(n,t).cross(bd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(kc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wd.getNormalMatrix(e),r=this.coplanarPoint(kc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ad=0,$n=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Hr(),this.name="",this.type="Material",this.blending=Gr,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=ll,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let c in s){let a=s[c];delete a.metadata,o.push(a)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ai=new ie,Vc=new ie,fo=new ie,po=new ie,vs=class{constructor(e=new ie,t=new ie(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Vc.copy(e).add(t).multiplyScalar(.5),fo.copy(t).sub(e).normalize(),po.copy(this.origin).sub(Vc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(fo),c=po.dot(this.direction),a=-po.dot(fo),l=po.lengthSq(),u=Math.abs(1-o*o),f,h,d,v;if(u>0)if(f=o*a-c,h=o*c-a,v=s*u,f>=0)if(h>=-v)if(h<=v){let A=1/u;f*=A,h*=A,d=f*(f+o*h+2*c)+h*(o*f+h+2*a)+l}else h=s,f=Math.max(0,-(o*h+c)),d=-f*f+h*(h+2*a)+l;else h=-s,f=Math.max(0,-(o*h+c)),d=-f*f+h*(h+2*a)+l;else h<=-v?(f=Math.max(0,-(-o*s+c)),h=f>0?-s:Math.min(Math.max(-s,-a),s),d=-f*f+h*(h+2*a)+l):h<=v?(f=0,h=Math.min(Math.max(-s,-a),s),d=h*(h+2*a)+l):(f=Math.max(0,-(o*s+c)),h=f>0?s:Math.min(Math.max(-s,-a),s),d=-f*f+h*(h+2*a)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+c)),d=-f*f+h*(h+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Vc).addScaledVector(fo,h),d}intersectSphere(e,t){if(e.radius<0)return null;ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),r=ai.dot(ai)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),c=n-o,a=n+o;return a<0?null:c<0?this.at(a,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,c,a,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(c=(e.min.z-h.z)*f,a=(e.max.z-h.z)*f):(c=(e.max.z-h.z)*f,a=(e.min.z-h.z)*f),n>a||c>r)||((c>n||n!==n)&&(n=c),(a<r||r!==r)&&(r=a),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,c=this.direction,a=c.x,l=c.y,u=c.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,v=t.x-o.x,A=t.y-o.y,x=t.z-o.z,m=n.x-o.x,M=n.y-o.y,T=n.z-o.z,g=Math.abs(a),N=Math.abs(l),E=Math.abs(u),p,b,D,I,K,ae,ne,ce,B,Z,$,F;if(g>=N&&g>=E?(D=a,ae=f,B=v,F=m,a>=0?(p=l,b=u,I=h,K=d,ne=A,ce=x,Z=M,$=T):(p=u,b=l,I=d,K=h,ne=x,ce=A,Z=T,$=M)):N>=E?(D=l,ae=h,B=A,F=M,l>=0?(p=u,b=a,I=d,K=f,ne=x,ce=v,Z=T,$=m):(p=a,b=u,I=f,K=d,ne=v,ce=x,Z=m,$=T)):(D=u,ae=d,B=x,F=T,u>=0?(p=a,b=l,I=f,K=h,ne=v,ce=A,Z=m,$=M):(p=l,b=a,I=h,K=f,ne=A,ce=v,Z=M,$=m)),D===0)return null;let Y=p/D,W=b/D,se=1/D,Q=I-Y*ae,oe=K-W*ae,H=ne-Y*B,G=ce-W*B,ue=Z-Y*F,ve=$-W*F,z=ue*G-ve*H,te=Q*ve-oe*ue,le=H*oe-G*Q;if(r){if(z<0||te<0||le<0)return null}else if((z<0||te<0||le<0)&&(z>0||te>0||le>0))return null;let w=z+te+le;if(w===0)return null;let k=se*(z*ae+te*B+le*F);return(w>0?k<0:k>0)?null:this.at(k/w,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Eu=new ot,qi=new vs,mo=new hi,Ru=new ie,go=new ie,xo=new ie,vo=new ie,Cu=new ie,Pu=new ie,Iu=new ie,_o=new Pe,yo=new Pe,Mo=new Pe,Hc=new At,So=new At,Lu=new ie,bo=new ie,Ye=class extends xn{constructor(e=new st,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],c=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(o&&a){So.setScalar(0);for(let l=0,u=o.length;l<u;l++){let f=a[l];f!==0&&(Hc.fromBufferAttribute(o[l],t),c?So.addScaledVector(Hc,f):So.addScaledVector(Hc.sub(n),f))}n.add(So)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(s),qi.copy(e.ray).recast(e.near),!(mo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(mo,Ru)===null||qi.origin.distanceToSquared(Ru)>(e.far-e.near)**2))&&(Eu.copy(s).invert(),qi.copy(e.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,c=s.index,a=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(c!==null)if(Array.isArray(o))for(let v=0,A=h.length;v<A;v++){let x=h[v],m=o[x.materialIndex],M=Math.max(x.start,d.start),T=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let g=M,N=T;g<N;g+=3){let E=c.getX(g),p=c.getX(g+1),b=c.getX(g+2);r=wo(this,m,e,n,l,u,f,E,p,b),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),A=Math.min(c.count,d.start+d.count);for(let x=v,m=A;x<m;x+=3){let M=c.getX(x),T=c.getX(x+1),g=c.getX(x+2);r=wo(this,o,e,n,l,u,f,M,T,g),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(a!==void 0)if(Array.isArray(o))for(let v=0,A=h.length;v<A;v++){let x=h[v],m=o[x.materialIndex],M=Math.max(x.start,d.start),T=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let g=M,N=T;g<N;g+=3){let E=g,p=g+1,b=g+2;r=wo(this,m,e,n,l,u,f,E,p,b),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),A=Math.min(a.count,d.start+d.count);for(let x=v,m=A;x<m;x+=3){let M=x,T=x+1,g=x+2;r=wo(this,o,e,n,l,u,f,M,T,g),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function Td(i,e,t,n,r,s,o,c){let a;if(e.side===Xt?a=n.intersectTriangle(o,s,r,!0,c):a=n.intersectTriangle(r,s,o,e.side===Ni,c),a===null)return null;bo.copy(c),bo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(bo);return l<t.near||l>t.far?null:{distance:l,point:bo.clone(),object:i}}function wo(i,e,t,n,r,s,o,c,a,l){i.getVertexAttribute("position",c,go),i.getVertexAttribute("position",a,xo),i.getVertexAttribute("position",l,vo);let u=Td(i,e,t,n,go,xo,vo,Lu);if(u){let f=new ie;xs.getBarycoord(Lu,go,xo,vo,f),r&&(i.getVertexAttribute("uv",c,_o),i.getVertexAttribute("uv",a,yo),i.getVertexAttribute("uv",l,Mo),u.uv=new Pe().addScaledVector(_o,f.x).addScaledVector(yo,f.y).addScaledVector(Mo,f.z)),s&&(i.getVertexAttribute("uv1",c,_o),i.getVertexAttribute("uv1",a,yo),i.getVertexAttribute("uv1",l,Mo),u.uv1=new Pe().addScaledVector(_o,f.x).addScaledVector(yo,f.y).addScaledVector(Mo,f.z)),o&&(i.getVertexAttribute("normal",c,Cu),i.getVertexAttribute("normal",a,Pu),i.getVertexAttribute("normal",l,Iu),u.normal=new ie().addScaledVector(Cu,f.x).addScaledVector(Pu,f.y).addScaledVector(Iu,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:c,b:a,c:l,normal:new ie,materialIndex:0};xs.getNormal(go,xo,vo,h.normal),u.face=h,u.barycoord=f}return u}var _s=class extends cn{constructor(e=null,t=1,n=1,r,s,o,c,a,l=Ot,u=Ot,f,h){super(null,o,c,a,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class extends Ke{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new ot,Du=new ot,Ao=[],Nu=new Kn,Ed=new ot,as=new Ye,cs=new hi,vn=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ed)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),Nu.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(Nu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),cs.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let c=0;c<n.length;c++)n[c]=r[o+c]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(as.geometry=this.geometry,as.material=this.material,as.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),e.ray.intersectsSphere(cs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,xr),Du.multiplyMatrices(n,xr),as.matrixWorld=Du,as.raycast(e,Ao);for(let o=0,c=Ao.length;o<c;o++){let a=Ao[o];a.instanceId=s,a.object=this,t.push(a)}Ao.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _s(new Float32Array(r*this.count),r,this.count,Vr,mn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let c=this.geometry.morphTargetsRelative?1:1-o,a=r*e;return s[a]=c,s.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xi=new hi,Rd=new Pe(.5,.5),To=new ie,Ci=class{constructor(e=new Gn,t=new Gn,n=new Gn,r=new Gn,s=new Gn,o=new Gn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(s),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){let r=this.planes,s=e.elements,o=s[0],c=s[1],a=s[2],l=s[3],u=s[4],f=s[5],h=s[6],d=s[7],v=s[8],A=s[9],x=s[10],m=s[11],M=s[12],T=s[13],g=s[14],N=s[15];if(r[0].setComponents(l-o,d-u,m-v,N-M).normalize(),r[1].setComponents(l+o,d+u,m+v,N+M).normalize(),r[2].setComponents(l+c,d+f,m+A,N+T).normalize(),r[3].setComponents(l-c,d-f,m-A,N-T).normalize(),n)r[4].setComponents(a,h,x,g).normalize(),r[5].setComponents(l-a,d-h,m-x,N-g).normalize();else if(r[4].setComponents(l-a,d-h,m-x,N-g).normalize(),t===Cn)r[5].setComponents(l+a,d+h,m+x,N+g).normalize();else if(t===wr)r[5].setComponents(a,h,x,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);let t=Rd.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(To.x=r.normal.x>0?e.max.x:e.min.x,To.y=r.normal.y>0?e.max.y:e.min.y,To.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uu=new ot,Jo=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Uu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ci),n[r].setFromProjectionMatrix(Uu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ci),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Lr=class extends $n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fu=new ot,Qc=new vs,Eo=new hi,Ro=new ie,ys=class extends xn{constructor(e=new st,t=new Lr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),Eo.radius+=s,e.ray.intersectsSphere(Eo)===!1)return;Fu.copy(r).invert(),Qc.copy(e.ray).applyMatrix4(Fu);let c=s/r.getMaxScaleOnAxis(),a=c*c,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let v=h,A=d;v<A;v++){let x=l.getX(v);Ro.fromBufferAttribute(f,x),Bu(Ro,x,a,r,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let v=h,A=d;v<A;v++)Ro.fromBufferAttribute(f,v),Bu(Ro,v,a,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}};function Bu(i,e,t,n,r,s,o){let c=Qc.distanceSqToPoint(i);if(c<t){let a=new ie;Qc.closestPointToPoint(i,a),a.applyMatrix4(n);let l=r.ray.origin.distanceTo(a);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(c),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ms=class extends cn{constructor(e=[],t=xi,n,r,s,o,c,a,l,u){super(e,t,n,r,s,o,c,a,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pn=class extends cn{constructor(e,t,n,r,s,o,c,a,l){super(e,t,n,r,s,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends cn{constructor(e,t,n=Hn,r,s,o,c=Ot,a=Ot,l,u=Zn,f=1){if(u!==Zn&&u!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,o,c,a,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ss=class extends di{constructor(e,t=Hn,n=xi,r,s,o=Ot,c=Ot,a,l=Zn){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,c,a,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bs=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tt=class i extends st{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let c=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let a=[],l=[],u=[],f=[],h=0,d=0;v("z","y","x",-1,-1,n,t,e,o,s,0),v("z","y","x",1,-1,n,t,-e,o,s,1),v("x","z","y",1,1,e,n,t,r,o,2),v("x","z","y",1,-1,e,n,-t,r,o,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(f,2));function v(A,x,m,M,T,g,N,E,p,b,D){let I=g/p,K=N/b,ae=g/2,ne=N/2,ce=E/2,B=p+1,Z=b+1,$=0,F=0,Y=new ie;for(let W=0;W<Z;W++){let se=W*K-ne;for(let Q=0;Q<B;Q++){let oe=Q*I-ae;Y[A]=oe*M,Y[x]=se*T,Y[m]=ce,l.push(Y.x,Y.y,Y.z),Y[A]=0,Y[x]=0,Y[m]=E>0?1:-1,u.push(Y.x,Y.y,Y.z),f.push(Q/p),f.push(1-W/b),$+=1}}for(let W=0;W<b;W++)for(let se=0;se<p;se++){let Q=h+se+B*W,oe=h+se+B*(W+1),H=h+(se+1)+B*(W+1),G=h+(se+1)+B*W;a.push(Q,oe,G),a.push(oe,H,G),F+=6}c.addGroup(d,F,D),d+=F,h+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Qe=class i extends st{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,c=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:a};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],d=[],v=0,A=[],x=n/2,m=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(d,2));function M(){let g=new ie,N=new ie,E=0,p=(t-e)/n;for(let b=0;b<=s;b++){let D=[],I=b/s,K=I*(t-e)+e;for(let ae=0;ae<=r;ae++){let ne=ae/r,ce=ne*a+c,B=Math.sin(ce),Z=Math.cos(ce);N.x=K*B,N.y=-I*n+x,N.z=K*Z,f.push(N.x,N.y,N.z),g.set(B,p,Z).normalize(),h.push(g.x,g.y,g.z),d.push(ne,1-I),D.push(v++)}A.push(D)}for(let b=0;b<r;b++)for(let D=0;D<s;D++){let I=A[D][b],K=A[D+1][b],ae=A[D+1][b+1],ne=A[D][b+1];(e>0||D!==0)&&(u.push(I,K,ne),E+=3),(t>0||D!==s-1)&&(u.push(K,ae,ne),E+=3)}l.addGroup(m,E,0),m+=E}function T(g){let N=v,E=new Pe,p=new ie,b=0,D=g===!0?e:t,I=g===!0?1:-1;for(let ae=1;ae<=r;ae++)f.push(0,x*I,0),h.push(0,I,0),d.push(.5,.5),v++;let K=v;for(let ae=0;ae<=r;ae++){let ce=ae/r*a+c,B=Math.cos(ce),Z=Math.sin(ce);p.x=D*Z,p.y=x*I,p.z=D*B,f.push(p.x,p.y,p.z),h.push(0,I,0),E.x=B*.5+.5,E.y=Z*.5*I+.5,d.push(E.x,E.y),v++}for(let ae=0;ae<r;ae++){let ne=N+ae,ce=K+ae;g===!0?u.push(ce,ce+1,ne):u.push(ce+1,ce,ne),b+=3}l.addGroup(m,b,g===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ko=class i extends st{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];c(r),l(n),u(),this.setAttribute("position",new gt(s,3)),this.setAttribute("normal",new gt(s.slice(),3)),this.setAttribute("uv",new gt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(M){let T=new ie,g=new ie,N=new ie;for(let E=0;E<t.length;E+=3)d(t[E+0],T),d(t[E+1],g),d(t[E+2],N),a(T,g,N,M)}function a(M,T,g,N){let E=N+1,p=[];for(let b=0;b<=E;b++){p[b]=[];let D=M.clone().lerp(g,b/E),I=T.clone().lerp(g,b/E),K=E-b;for(let ae=0;ae<=K;ae++)ae===0&&b===E?p[b][ae]=D:p[b][ae]=D.clone().lerp(I,ae/K)}for(let b=0;b<E;b++)for(let D=0;D<2*(E-b)-1;D++){let I=Math.floor(D/2);D%2===0?(h(p[b][I+1]),h(p[b+1][I]),h(p[b][I])):(h(p[b][I+1]),h(p[b+1][I+1]),h(p[b+1][I]))}}function l(M){let T=new ie;for(let g=0;g<s.length;g+=3)T.x=s[g+0],T.y=s[g+1],T.z=s[g+2],T.normalize().multiplyScalar(M),s[g+0]=T.x,s[g+1]=T.y,s[g+2]=T.z}function u(){let M=new ie;for(let T=0;T<s.length;T+=3){M.x=s[T+0],M.y=s[T+1],M.z=s[T+2];let g=x(M)/2/Math.PI+.5,N=m(M)/Math.PI+.5;o.push(g,1-N)}v(),f()}function f(){for(let M=0;M<o.length;M+=6){let T=o[M+0],g=o[M+2],N=o[M+4],E=Math.max(T,g,N),p=Math.min(T,g,N);E>.9&&p<.1&&(T<.2&&(o[M+0]+=1),g<.2&&(o[M+2]+=1),N<.2&&(o[M+4]+=1))}}function h(M){s.push(M.x,M.y,M.z)}function d(M,T){let g=M*3;T.x=e[g+0],T.y=e[g+1],T.z=e[g+2]}function v(){let M=new ie,T=new ie,g=new ie,N=new ie,E=new Pe,p=new Pe,b=new Pe;for(let D=0,I=0;D<s.length;D+=9,I+=6){M.set(s[D+0],s[D+1],s[D+2]),T.set(s[D+3],s[D+4],s[D+5]),g.set(s[D+6],s[D+7],s[D+8]),E.set(o[I+0],o[I+1]),p.set(o[I+2],o[I+3]),b.set(o[I+4],o[I+5]),N.copy(M).add(T).add(g).divideScalar(3);let K=x(N);A(E,I+0,M,K),A(p,I+2,T,K),A(b,I+4,g,K)}}function A(M,T,g,N){N<0&&M.x===1&&(o[T]=M.x-1),g.x===0&&g.z===0&&(o[T]=N/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let c=0,a=s-1,l;for(;c<=a;)if(r=Math.floor(c+(a-c)/2),l=n[r]-o,l<0)c=r+1;else if(l>0)a=r-1;else{a=r;break}if(r=a,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,d=(o-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),c=this.getPoint(s),a=t||(o.isVector2?new Pe:new ie);return a.copy(c).sub(o).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new ie,r=[],s=[],o=[],c=new ie,a=new ot;for(let d=0;d<=e;d++){let v=d/e;r[d]=this.getTangentAt(v,new ie)}s[0]=new ie,o[0]=new ie;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],c),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),c.crossVectors(r[d-1],r[d]),c.length()>Number.EPSILON){c.normalize();let v=Math.acos(ht(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(c,v))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(ht(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(c.crossVectors(s[0],s[e]))>0&&(d=-d);for(let v=1;v<=e;v++)s[v].applyMatrix4(a.makeRotationAxis(r[v],d*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Dr=class extends Mn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,c=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=c,this.aRotation=a}getPoint(e,t=new Pe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let c=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=a-this.aX,d=l-this.aY;a=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$o=class extends Dr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Pl(){let i=0,e=0,t=0,n=0;function r(s,o,c,a){i=s,e=c,t=-3*s+3*o-2*c-a,n=2*s-2*o+c+a}return{initCatmullRom:function(s,o,c,a,l){r(o,c,l*(c-s),l*(a-o))},initNonuniformCatmullRom:function(s,o,c,a,l,u,f){let h=(o-s)/l-(c-s)/(l+u)+(c-o)/u,d=(c-o)/u-(a-o)/(u+f)+(a-c)/f;h*=u,d*=u,r(o,c,h,d)},calc:function(s){let o=s*s,c=o*s;return i+e*s+t*o+n*c}}}var Ou=new ie,zu=new ie,Wc=new Pl,qc=new Pl,Xc=new Pl,In=class extends Mn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new ie){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,c=Math.floor(o),a=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:a===0&&c===s-1&&(c=s-2,a=1);let l,u;this.closed||c>0?l=r[(c-1)%s]:(zu.subVectors(r[0],r[1]).add(r[0]),l=zu);let f=r[c%s],h=r[(c+1)%s];if(this.closed||c+2<s?u=r[(c+2)%s]:(Ou.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ou),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(f),d),A=Math.pow(f.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(u),d);A<1e-4&&(A=1),v<1e-4&&(v=A),x<1e-4&&(x=A),Wc.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,v,A,x),qc.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,v,A,x),Xc.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,v,A,x)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),qc.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Xc.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Wc.calc(a),qc.calc(a),Xc.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ie().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gu(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,c=i*i,a=i*c;return(2*t-2*n+s+o)*a+(-3*t+3*n-2*s-o)*c+s*i+t}function Cd(i,e){let t=1-i;return t*t*e}function Pd(i,e){return 2*(1-i)*i*e}function Id(i,e){return i*i*e}function us(i,e,t,n){return Cd(i,e)+Pd(i,t)+Id(i,n)}function Ld(i,e){let t=1-i;return t*t*t*e}function Dd(i,e){let t=1-i;return 3*t*t*i*e}function Nd(i,e){return 3*(1-i)*i*i*e}function Ud(i,e){return i*i*i*e}function hs(i,e,t,n,r){return Ld(i,e)+Dd(i,t)+Nd(i,n)+Ud(i,r)}var ws=class extends Mn{constructor(e=new Pe,t=new Pe,n=new Pe,r=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(hs(e,r.x,s.x,o.x,c.x),hs(e,r.y,s.y,o.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qo=class extends Mn{constructor(e=new ie,t=new ie,n=new ie,r=new ie){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ie){let n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(hs(e,r.x,s.x,o.x,c.x),hs(e,r.y,s.y,o.y,c.y),hs(e,r.z,s.z,o.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},As=class extends Mn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends Mn{constructor(e=new ie,t=new ie){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ts=class extends Mn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(us(e,r.x,s.x,o.x),us(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Es=class extends Mn{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(us(e,r.x,s.x,o.x),us(e,r.y,s.y,o.y),us(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rs=class extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),c=s-o,a=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Gu(c,a.x,l.x,u.x,f.x),Gu(c,a.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Pe().fromArray(r))}return this}},ea=Object.freeze({__proto__:null,ArcCurve:$o,CatmullRomCurve3:In,CubicBezierCurve:ws,CubicBezierCurve3:Qo,EllipseCurve:Dr,LineCurve:As,LineCurve3:jo,QuadraticBezierCurve:Ts,QuadraticBezierCurve3:Es,SplineCurve:Rs}),ta=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ea[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,c=this.curves[s],a=c.getLength(),l=a===0?0:1-o/a;return c.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],c=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,a=o.getPoints(c);for(let l=0;l<a.length;l++){let u=a[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ea[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Cs=class extends ta{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new As(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Ts(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let c=new ws(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r),new Pe(s,o));return this.curves.push(c),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Rs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let c=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+c,t+a,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,c,a){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,c,a),this}absellipse(e,t,n,r,s,o,c,a){let l=new Dr(e,t,n,r,s,o,c,a);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Nr=class extends Cs{constructor(e){super(e),this.uuid=Hr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Cs().fromJSON(r))}return this}};function Fd(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Fh(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let c,a,l;if(n&&(s=kd(i,e,s,t)),i.length>80*t){c=i[0],a=i[1];let u=c,f=a;for(let h=t;h<r;h+=t){let d=i[h],v=i[h+1];d<c&&(c=d),v<a&&(a=v),d>u&&(u=d),v>f&&(f=v)}l=Math.max(u-c,f-a),l=l!==0?32767/l:0}return Ps(s,o,t,c,a,l,0),o}function Fh(i,e,t,n,r){let s;if(r===Qd(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=ku(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=ku(o/n|0,i[o],i[o+1],s);return s&&Ur(s,s.next)&&(Ls(s),s=s.next),s}function Ji(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ur(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Ls(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ps(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Xd(i,n,r,s);let c=i;for(;i.prev!==i.next;){let a=i.prev,l=i.next;if(s?Od(i,n,r,s):Bd(i)){e.push(a.i,i.i,l.i),Ls(i),i=l.next,c=l.next;continue}if(i=l,i===c){o?o===1?(i=zd(Ji(i),e),Ps(i,e,t,n,r,s,2)):o===2&&Gd(i,e,t,n,r,s):Ps(Ji(i),e,t,n,r,s,1);break}}}function Bd(i){let e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,c=e.y,a=t.y,l=n.y,u=Math.min(r,s,o),f=Math.min(c,a,l),h=Math.max(r,s,o),d=Math.max(c,a,l),v=n.next;for(;v!==e;){if(v.x>=u&&v.x<=h&&v.y>=f&&v.y<=d&&ls(r,c,s,a,o,l,v.x,v.y)&&Bt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Od(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Bt(r,s,o)>=0)return!1;let c=r.x,a=s.x,l=o.x,u=r.y,f=s.y,h=o.y,d=Math.min(c,a,l),v=Math.min(u,f,h),A=Math.max(c,a,l),x=Math.max(u,f,h),m=jc(d,v,e,t,n),M=jc(A,x,e,t,n),T=i.prevZ,g=i.nextZ;for(;T&&T.z>=m&&g&&g.z<=M;){if(T.x>=d&&T.x<=A&&T.y>=v&&T.y<=x&&T!==r&&T!==o&&ls(c,u,a,f,l,h,T.x,T.y)&&Bt(T.prev,T,T.next)>=0||(T=T.prevZ,g.x>=d&&g.x<=A&&g.y>=v&&g.y<=x&&g!==r&&g!==o&&ls(c,u,a,f,l,h,g.x,g.y)&&Bt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;T&&T.z>=m;){if(T.x>=d&&T.x<=A&&T.y>=v&&T.y<=x&&T!==r&&T!==o&&ls(c,u,a,f,l,h,T.x,T.y)&&Bt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;g&&g.z<=M;){if(g.x>=d&&g.x<=A&&g.y>=v&&g.y<=x&&g!==r&&g!==o&&ls(c,u,a,f,l,h,g.x,g.y)&&Bt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function zd(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Ur(n,r)&&Oh(n,t,t.next,r)&&Is(n,r)&&Is(r,n)&&(e.push(n.i,t.i,r.i),Ls(t),Ls(t.next),t=i=r),t=t.next}while(t!==i);return Ji(t)}function Gd(i,e,t,n,r,s){let o=i;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&Jd(o,c)){let a=zh(o,c);o=Ji(o,o.next),a=Ji(a,a.next),Ps(o,e,t,n,r,s,0),Ps(a,e,t,n,r,s,0);return}c=c.next}o=o.next}while(o!==i)}function kd(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let c=e[s]*n,a=s<o-1?e[s+1]*n:i.length,l=Fh(i,c,a,n,!1);l===l.next&&(l.steiner=!0),r.push(Zd(l))}r.sort(Vd);for(let s=0;s<r.length;s++)t=Hd(r[s],t);return t}function Vd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Hd(i,e){let t=Wd(i,e);if(!t)return e;let n=zh(t,i);return Ji(n,n.next),Ji(t,t.next)}function Wd(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Ur(i,t))return t;do{if(Ur(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let c=o,a=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=a&&n!==t.x&&Bh(r<l?n:s,r,a,l,r<l?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);Is(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&qd(o,t)))&&(o=t,u=f)}t=t.next}while(t!==c);return o}function qd(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function Xd(i,e,t,n){let r=i;do r.z===0&&(r.z=jc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Yd(r)}function Yd(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,c=0;for(let l=0;l<t&&(c++,o=o.nextZ,!!o);l++);let a=t;for(;c>0||a>0&&o;)c!==0&&(a===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,c--):(r=o,o=o.nextZ,a--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function jc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Bh(i,e,t,n,r,s,o,c){return(r-o)*(e-c)>=(i-o)*(s-c)&&(i-o)*(n-c)>=(t-o)*(e-c)&&(t-o)*(s-c)>=(r-o)*(n-c)}function ls(i,e,t,n,r,s,o,c){return!(i===o&&e===c)&&Bh(i,e,t,n,r,s,o,c)}function Jd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Kd(i,e)&&(Is(i,e)&&Is(e,i)&&$d(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||Ur(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ur(i,e){return i.x===e.x&&i.y===e.y}function Oh(i,e,t,n){let r=Po(Bt(i,e,t)),s=Po(Bt(i,e,n)),o=Po(Bt(t,n,i)),c=Po(Bt(t,n,e));return!!(r!==s&&o!==c||r===0&&Co(i,t,e)||s===0&&Co(i,n,e)||o===0&&Co(t,i,n)||c===0&&Co(t,e,n))}function Co(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Po(i){return i>0?1:i<0?-1:0}function Kd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Oh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Is(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function $d(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zh(i,e){let t=el(i.i,i.x,i.y),n=el(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function ku(i,e,t,n){let r=el(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ls(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function el(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qd(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var tl=class{static triangulate(e,t,n=2){return Fd(e,t,n)}},Yi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Vu(e),Hu(n,e);let o=e.length;t.forEach(Vu);for(let a=0;a<t.length;a++)r.push(o),o+=t[a].length,Hu(n,t[a]);let c=tl.triangulate(n,r);for(let a=0;a<c.length;a+=3)s.push(c.slice(a,a+3));return s}};function Vu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ds=class i extends st{constructor(e=new Nr([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let c=0,a=e.length;c<a;c++){let l=e[c];o(l)}this.setAttribute("position",new gt(r,3)),this.setAttribute("uv",new gt(s,2)),this.computeVertexNormals();function o(c){let a=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:d-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:jd,T,g=!1,N,E,p,b;if(m){T=m.getSpacedPoints(u),g=!0,h=!1;let L=m.isCatmullRomCurve3?m.closed:!1;N=m.computeFrenetFrames(u,L),E=new ie,p=new ie,b=new ie}h||(x=0,d=0,v=0,A=0);let D=c.extractPoints(l),I=D.shape,K=D.holes;!Yi.isClockWise(I)&&(I=I.reverse());for(let L=0,q=K.length;L<q;L++){let O=K[L];Yi.isClockWise(O)&&(K[L]=O.reverse())}function ne(L){let O=10000000000000001e-36,j=L[0];for(let he=1;he<=L.length;he++){let _=he%L.length,C=L[_],P=C.x-j.x,V=C.y-j.y,X=P*P+V*V,R=Math.max(Math.abs(C.x),Math.abs(C.y),Math.abs(j.x),Math.abs(j.y)),xe=O*R*R;if(X<=xe){L.splice(_,1),he--;continue}j=C}}ne(I),K.forEach(ne);let ce=K.length,B=I;for(let L=0;L<ce;L++){let q=K[L];I=I.concat(q)}function Z(L,q,O){return q||nt("ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(q,O)}let $=I.length;function F(L,q,O){let j,he,_,C=L.x-q.x,P=L.y-q.y,V=O.x-L.x,X=O.y-L.y,R=C*C+P*P,xe=C*X-P*V;if(Math.abs(xe)>Number.EPSILON){let Ce=Math.sqrt(R),_e=Math.sqrt(V*V+X*X),ge=q.x-P/Ce,Ae=q.y+C/Ce,Ee=O.x-X/_e,De=O.y+V/_e,S=((Ee-ge)*X-(De-Ae)*V)/(C*X-P*V);j=ge+C*S-L.x,he=Ae+P*S-L.y;let y=j*j+he*he;if(y<=2)return new Pe(j,he);_=Math.sqrt(y/2)}else{let Ce=!1;C>Number.EPSILON?V>Number.EPSILON&&(Ce=!0):C<-Number.EPSILON?V<-Number.EPSILON&&(Ce=!0):Math.sign(P)===Math.sign(X)&&(Ce=!0),Ce?(j=-P,he=C,_=Math.sqrt(R)):(j=C,he=P,_=Math.sqrt(R/2))}return new Pe(j/_,he/_)}let Y=[];for(let L=0,q=B.length,O=q-1,j=L+1;L<q;L++,O++,j++)O===q&&(O=0),j===q&&(j=0),Y[L]=F(B[L],B[O],B[j]);let W=[],se,Q=Y.concat();for(let L=0,q=ce;L<q;L++){let O=K[L];se=[];for(let j=0,he=O.length,_=he-1,C=j+1;j<he;j++,_++,C++)_===he&&(_=0),C===he&&(C=0),se[j]=F(O[j],O[_],O[C]);W.push(se),Q=Q.concat(se)}let oe;if(x===0)oe=Yi.triangulateShape(B,K);else{let L=[],q=[];for(let O=0;O<x;O++){let j=O/x,he=d*Math.cos(j*Math.PI/2),_=v*Math.sin(j*Math.PI/2)+A;for(let C=0,P=B.length;C<P;C++){let V=Z(B[C],Y[C],_);te(V.x,V.y,-he),j===0&&L.push(V)}for(let C=0,P=ce;C<P;C++){let V=K[C];se=W[C];let X=[];for(let R=0,xe=V.length;R<xe;R++){let Ce=Z(V[R],se[R],_);te(Ce.x,Ce.y,-he),j===0&&X.push(Ce)}j===0&&q.push(X)}}oe=Yi.triangulateShape(L,q)}let H=oe.length,G=v+A;for(let L=0;L<$;L++){let q=h?Z(I[L],Q[L],G):I[L];g?(p.copy(N.normals[0]).multiplyScalar(q.x),E.copy(N.binormals[0]).multiplyScalar(q.y),b.copy(T[0]).add(p).add(E),te(b.x,b.y,b.z)):te(q.x,q.y,0)}for(let L=1;L<=u;L++)for(let q=0;q<$;q++){let O=h?Z(I[q],Q[q],G):I[q];g?(p.copy(N.normals[L]).multiplyScalar(O.x),E.copy(N.binormals[L]).multiplyScalar(O.y),b.copy(T[L]).add(p).add(E),te(b.x,b.y,b.z)):te(O.x,O.y,f/u*L)}for(let L=x-1;L>=0;L--){let q=L/x,O=d*Math.cos(q*Math.PI/2),j=v*Math.sin(q*Math.PI/2)+A;for(let he=0,_=B.length;he<_;he++){let C=Z(B[he],Y[he],j);te(C.x,C.y,f+O)}for(let he=0,_=K.length;he<_;he++){let C=K[he];se=W[he];for(let P=0,V=C.length;P<V;P++){let X=Z(C[P],se[P],j);g?te(X.x,X.y+T[u-1].y,T[u-1].x+O):te(X.x,X.y,f+O)}}}ue(),ve();function ue(){let L=r.length/3;if(h){let q=0,O=$*q;for(let j=0;j<H;j++){let he=oe[j];le(he[2]+O,he[1]+O,he[0]+O)}q=u+x*2,O=$*q;for(let j=0;j<H;j++){let he=oe[j];le(he[0]+O,he[1]+O,he[2]+O)}}else{for(let q=0;q<H;q++){let O=oe[q];le(O[2],O[1],O[0])}for(let q=0;q<H;q++){let O=oe[q];le(O[0]+$*u,O[1]+$*u,O[2]+$*u)}}n.addGroup(L,r.length/3-L,0)}function ve(){let L=r.length/3,q=0;z(B,q),q+=B.length;for(let O=0,j=K.length;O<j;O++){let he=K[O];z(he,q),q+=he.length}n.addGroup(L,r.length/3-L,1)}function z(L,q){let O=L.length;for(;--O>=0;){let j=O,he=O-1;he<0&&(he=L.length-1);for(let _=0,C=u+x*2;_<C;_++){let P=$*_,V=$*(_+1),X=q+j+P,R=q+he+P,xe=q+he+V,Ce=q+j+V;w(X,R,xe,Ce)}}}function te(L,q,O){a.push(L),a.push(q),a.push(O)}function le(L,q,O){k(L),k(q),k(O);let j=r.length/3,he=M.generateTopUV(n,r,j-3,j-2,j-1);J(he[0]),J(he[1]),J(he[2])}function w(L,q,O,j){k(L),k(q),k(j),k(q),k(O),k(j);let he=r.length/3,_=M.generateSideWallUV(n,r,he-6,he-3,he-2,he-1);J(_[0]),J(_[1]),J(_[3]),J(_[1]),J(_[2]),J(_[3])}function k(L){r.push(a[L*3+0]),r.push(a[L*3+1]),r.push(a[L*3+2])}function J(L){s.push(L.x),s.push(L.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ep(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let c=t[e.shapes[s]];n.push(c)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ea[r.type]().fromJSON(r)),new i(n,e.options)}},jd={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],c=e[n*3],a=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new Pe(s,o),new Pe(c,a),new Pe(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],c=e[t*3+1],a=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[r*3],d=e[r*3+1],v=e[r*3+2],A=e[s*3],x=e[s*3+1],m=e[s*3+2];return Math.abs(c-u)<Math.abs(o-l)?[new Pe(o,1-a),new Pe(l,1-f),new Pe(h,1-v),new Pe(A,1-m)]:[new Pe(c,1-a),new Pe(u,1-f),new Pe(d,1-v),new Pe(x,1-m)]}};function ep(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var kn=class i extends Ko{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Vn=class i extends st{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ht(r,0,Math.PI*2);let s=[],o=[],c=[],a=[],l=[],u=1/t,f=new ie,h=new Pe,d=new ie,v=new ie,A=new ie,x=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:x=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-x,d.z=m*0,A.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case e.length-1:A.normalize(),a.push(A.x,A.y,A.z);break;default:x=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-x,d.z=m*0,v.copy(d),d.x+=A.x,d.y+=A.y,d.z+=A.z,d.normalize(),a.push(d.x,d.y,d.z),A.copy(v)}for(let M=0;M<=t;M++){let T=n+M*u*r,g=Math.sin(T),N=Math.cos(T);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*g,f.y=e[E].y,f.z=e[E].x*N,o.push(f.x,f.y,f.z),h.x=M/t,h.y=E/(e.length-1),c.push(h.x,h.y);let p=a[3*E+0]*g,b=a[3*E+1],D=a[3*E+0]*N;l.push(p,b,D)}}for(let M=0;M<t;M++)for(let T=0;T<e.length-1;T++){let g=T+M*e.length,N=g,E=g+e.length,p=g+e.length+1,b=g+1;s.push(N,E,b),s.push(p,b,E)}this.setIndex(s),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(c,2)),this.setAttribute("normal",new gt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var xt=class i extends st{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,c=Math.floor(n),a=Math.floor(r),l=c+1,u=a+1,f=e/c,h=t/a,d=[],v=[],A=[],x=[];for(let m=0;m<u;m++){let M=m*h-o;for(let T=0;T<l;T++){let g=T*f-s;v.push(g,-M,0),A.push(0,0,1),x.push(T/c),x.push(1-m/a)}}for(let m=0;m<a;m++)for(let M=0;M<c;M++){let T=M+l*m,g=M+l*(m+1),N=M+1+l*(m+1),E=M+1+l*m;d.push(T,g,E),d.push(g,N,E)}this.setIndex(d),this.setAttribute("position",new gt(v,3)),this.setAttribute("normal",new gt(A,3)),this.setAttribute("uv",new gt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ft=class i extends st{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+c,Math.PI),l=0,u=[],f=new ie,h=new ie,d=[],v=[],A=[],x=[];for(let m=0;m<=n;m++){let M=[],T=m/n,g=o+T*c,N=e*Math.cos(g),E=Math.sqrt(e*e-N*N),p=0;m===0&&o===0?p=.5/t:m===n&&a===Math.PI&&(p=-.5/t);for(let b=0;b<=t;b++){let D=b/t,I=r+D*s;f.x=-E*Math.cos(I),f.y=N,f.z=E*Math.sin(I),v.push(f.x,f.y,f.z),h.copy(f).normalize(),A.push(h.x,h.y,h.z),x.push(D+p,1-T),M.push(l++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let T=u[m][M+1],g=u[m][M],N=u[m+1][M],E=u[m+1][M+1];(m!==0||o>0)&&d.push(T,g,E),(m!==n-1||a<Math.PI)&&d.push(g,N,E)}this.setIndex(d),this.setAttribute("position",new gt(v,3)),this.setAttribute("normal",new gt(A,3)),this.setAttribute("uv",new gt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fr=class i extends st{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:c},n=Math.floor(n),r=Math.floor(r);let a=[],l=[],u=[],f=[],h=new ie,d=new ie,v=new ie;for(let A=0;A<=n;A++){let x=o+A/n*c;for(let m=0;m<=r;m++){let M=m/r*s;d.x=(e+t*Math.cos(x))*Math.cos(M),d.y=(e+t*Math.cos(x))*Math.sin(M),d.z=t*Math.sin(x),l.push(d.x,d.y,d.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),v.subVectors(d,h).normalize(),u.push(v.x,v.y,v.z),f.push(m/r),f.push(A/n)}}for(let A=1;A<=n;A++)for(let x=1;x<=r;x++){let m=(r+1)*A+x-1,M=(r+1)*(A-1)+x-1,T=(r+1)*(A-1)+x,g=(r+1)*A+x;a.push(m,M,g),a.push(M,T,g)}this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var pi=class i extends st{constructor(e=new Es(new ie(-1,-1,0),new ie(-1,1,0),new ie(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new ie,a=new ie,l=new Pe,u=new ie,f=[],h=[],d=[],v=[];A(),this.setIndex(v),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(d,2));function A(){for(let T=0;T<t;T++)x(T);x(s===!1?t:0),M(),m()}function x(T){u=e.getPointAt(T/t,u);let g=o.normals[T],N=o.binormals[T];for(let E=0;E<=r;E++){let p=E/r*Math.PI*2,b=Math.sin(p),D=-Math.cos(p);a.x=D*g.x+b*N.x,a.y=D*g.y+b*N.y,a.z=D*g.z+b*N.z,a.normalize(),h.push(a.x,a.y,a.z),c.x=u.x+n*a.x,c.y=u.y+n*a.y,c.z=u.z+n*a.z,f.push(c.x,c.y,c.z)}}function m(){for(let T=1;T<=t;T++)for(let g=1;g<=r;g++){let N=(r+1)*(T-1)+(g-1),E=(r+1)*T+(g-1),p=(r+1)*T+g,b=(r+1)*(T-1)+g;v.push(N,E,b),v.push(E,p,b)}}function M(){for(let T=0;T<=t;T++)for(let g=0;g<=r;g++)l.x=T/t,l.y=g/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ea[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Wu(r))r.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Wu(r[0])){let s=[];for(let o=0,c=r.length;o<c;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=er(i[t]);for(let r in n)e[r]=n[r]}return e}function Wu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Il(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Gh={clone:er,merge:ln},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=tp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(r.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new ie().fromArray(r.value);break;case"v4":this.uniforms[n].value=new At().fromArray(r.value);break;case"m3":this.uniforms[n].value=new at().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},na=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_t=class extends $n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xs,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var tn=class extends $n{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xs,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=va,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ia=class extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ra=class extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let c=t[1];e<c&&(n=2,s=c);for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sa=class extends Pi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,c=r[s],a=r[o];if(c===void 0)switch(this.getSettings_().endingStart){case Kc:s=e,c=2*t-n;break;case $c:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Kc:o=e,a=2*n-t;break;case $c:o=1,a=n+r[1]-r[0];break;default:o=e-1,a=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(a-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,v=(n-t)/(r-t),A=v*v,x=A*v,m=-h*x+2*h*A-h*v,M=(1+h)*x+(-1.5-2*h)*A+(-.5+h)*v+1,T=(-1-d)*x+(1.5+d)*A+.5*v,g=d*x-d*A;for(let N=0;N!==c;++N)s[N]=m*o[u+N]+M*o[l+N]+T*o[a+N]+g*o[f+N];return s}},oa=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=(n-t)/(r-t),f=1-u;for(let h=0;h!==c;++h)s[h]=o[l+h]*f+o[a+h]*u;return s}},aa=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ca=class extends Pi{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this.inTangents,f=this.outTangents;if(!u||!f){let v=(n-t)/(r-t),A=1-v;for(let x=0;x!==c;++x)s[x]=o[l+x]*A+o[a+x]*v;return s}let h=c*2,d=e-1;for(let v=0;v!==c;++v){let A=o[l+v],x=o[a+v],m=d*h+v*2,M=f[m],T=f[m+1],g=e*h+v*2,N=u[g],E=u[g+1],p=sp(n,t,M,N,r);s[v]=kh(p,A,T,E,x)}return s}};function kh(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function rp(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function sp(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let c=kh(s,e,t,n,r)-i;if(Math.abs(c)<1e-10)break;let a=rp(s,e,t,n,r);if(Math.abs(a)<1e-10)break;s=Math.max(0,Math.min(1,s-c/a))}return s}var Sn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vr(t,this.TimeBufferType),this.values=vr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vr(e.times,Array),values:vr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Io(e.settings)&&(n.settings={inTangents:vr(e.settings.inTangents,Array),outTangents:vr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ca(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fs:t=this.InterpolantFactoryMethodDiscrete;break;case qo:t=this.InterpolantFactoryMethodLinear;break;case Uo:t=this.InterpolantFactoryMethodSmooth;break;case Zc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fs;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Io(this.settings)&&(qu(this.settings.inTangents,e),qu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Io(this.settings)&&(Xu(this.settings.inTangents,e),Xu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let c=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==s;c++){let a=n[c];if(typeof a=="number"&&isNaN(a)){nt("KeyframeTrack: Time is not a valid number.",this,c,a),e=!1;break}if(o!==null&&o>a){nt("KeyframeTrack: Out of order keys.",this,c,a,o),e=!1;break}o=a}if(r!==void 0&&sd(r))for(let c=0,a=r.length;c!==a;++c){let l=r[c];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Uo,s=e.length-1,o=1;for(let c=1;c<s;++c){let a=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(r)a=!0;else{let f=c*n,h=f-n,d=f+n;for(let v=0;v!==n;++v){let A=t[f+v];if(A!==t[h+v]||A!==t[d+v]){a=!0;break}}}if(a){if(c!==o){e[o]=e[c];let f=c*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let c=s*n,a=o*n,l=0;l!==n;++l)t[a+l]=t[c+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Io(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function qu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=qo;var Ii=class extends Sn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=fs;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends Sn{constructor(e,t,n,r){super(e,t,n,r)}};la.prototype.ValueTypeName="color";var ua=class extends Sn{constructor(e,t,n,r){super(e,t,n,r)}};ua.prototype.ValueTypeName="number";var ha=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(n-t)/(r-t),l=e*c;for(let u=l+c;l!==u;l+=4)Pt.slerpFlat(s,0,o,l-c,o,l,a);return s}},Ns=class extends Sn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ha(this.times,this.values,this.getValueSize(),e)}};Ns.prototype.ValueTypeName="quaternion";Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Sn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=fs;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends Sn{constructor(e,t,n,r){super(e,t,n,r)}};fa.prototype.ValueTypeName="vector";var Bo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Yu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Yu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Yu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var da=class{constructor(e,t,n){let r=this,s=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,c),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],v=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vh=new da,Br=class{constructor(e){this.manager=e!==void 0?e:Vh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Br.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=new WeakMap,pa=class extends Br{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Bo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=_r.get(o);f===void 0&&(f=[],_r.set(o,f)),f.push({onLoad:t,onError:r})}return o}let c=Ar("img");function a(){u(),t&&t(this);let f=_r.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}_r.delete(this),s.manager.itemEnd(e)}function l(f){u(),r&&r(f),Bo.remove(`image:${e}`);let h=_r.get(this)||[];for(let d=0;d<h.length;d++){let v=h[d];v.onError&&v.onError(f)}_r.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){c.removeEventListener("load",a,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",a,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Bo.add(`image:${e}`,c),s.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var kt=class extends Br{constructor(e){super(e)}load(e,t,n,r){let s=new cn,o=new pa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){s.image=c,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},ma=class extends xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Yc=new ot,Zu=new ie,Ju=new ie,ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zu),Ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ju),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Yc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,c=r?r.w/s.y:1,a=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===wr||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(Yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Lo=new ie,Do=new Pt,Xn=new ie,Us=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lo,Do,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Lo,Do,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,Xn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ri=new ie,Ku=new Pe,$u=new Pe,fn=class extends Us{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,Ku,$u),t.subVectors($u,Ku)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/a,t-=o.offsetY*n/l,r*=o.width/a,n*=o.height/l}let c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ki=class extends Us{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,c=r+t,a=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,c-=u*this.view.offsetY,a=c-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nl=class extends ga{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new nl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var yr=-90,Mr=1,Or=class extends xn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fn(yr,Mr,e,t);r.layers=this.layers,this.add(r);let s=new fn(yr,Mr,e,t);s.layers=this.layers,this.add(s);let o=new fn(yr,Mr,e,t);o.layers=this.layers,this.add(o);let c=new fn(yr,Mr,e,t);c.layers=this.layers,this.add(c);let a=new fn(yr,Mr,e,t);a.layers=this.layers,this.add(a);let l=new fn(yr,Mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,c,a]=t;for(let l of t)this.remove(l);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,c,a,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=A,e.setRenderTarget(n,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},xa=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ll="\\[\\]\\.:\\/",op=new RegExp("["+Ll+"]","g"),Dl="[^"+Ll+"]",ap="[^"+Ll.replace("\\.","")+"]",cp=/((?:WC+[\/:])*)/.source.replace("WC",Dl),lp=/(WCOD+)?/.source.replace("WCOD",ap),up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dl),hp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dl),fp=new RegExp("^"+cp+lp+up+hp+"$"),dp=["material","materials","bones","map"],No=["__proto__","constructor","prototype"],il=class{constructor(e,t,n){let r=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(op,"")}static parseTrackName(e){let t=fp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);dp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let c=s[o];if(c.name===t||c.uuid===t)return c;let a=n(c.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(No.includes(n)||No.includes(t.objectIndex)||No.includes(r)||No.includes(s)){nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=il;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cx=new Float32Array(1);var rl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};var ci=pp();function pp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let a=0;a<256;++a){let l=a-127;l<-27?(n[a]=0,n[a|256]=32768,r[a]=24,r[a|256]=24):l<-14?(n[a]=1024>>-l-14,n[a|256]=1024>>-l-14|32768,r[a]=-l-1,r[a|256]=-l-1):l<=15?(n[a]=l+15<<10,n[a|256]=l+15<<10|32768,r[a]=13,r[a|256]=13):l<128?(n[a]=31744,n[a|256]=64512,r[a]=24,r[a|256]=24):(n[a]=31744,n[a|256]=64512,r[a]=13,r[a|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),c=new Uint32Array(64);for(let a=1;a<1024;++a){let l=a<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[a]=l|u}for(let a=1024;a<2048;++a)s[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(c[a]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:c}}function mp(i){Math.abs(i)>65504&&it("DataUtils.toHalfFloat(): Value out of range."),i=ht(i,-65504,65504),ci.floatView[0]=i;let e=ci.uint32View[0],t=e>>23&511;return ci.baseTable[t]+((e&8388607)>>ci.shiftTable[t])}function gp(i){let e=i>>10;return ci.uint32View[0]=ci.mantissaTable[ci.offsetTable[e]+(i&1023)]+ci.exponentTable[e],ci.floatView[0]}var Di=class{static toHalfFloat(e){return mp(e)}static fromHalfFloat(e){return gp(e)}};function Nl(i,e,t,n){let r=xp(n);switch(t){case Sl:return i*e;case Vr:return i*e/r.components*r.byteLength;case ba:return i*e/r.components*r.byteLength;case Fi:return i*e*2/r.components*r.byteLength;case wa:return i*e*2/r.components*r.byteLength;case bl:return i*e*3/r.components*r.byteLength;case wn:return i*e*4/r.components*r.byteLength;case Aa:return i*e*4/r.components*r.byteLength;case Gs:case ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vs:case Hs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ea:case Ca:return Math.max(i,16)*Math.max(e,8)/4;case Ta:case Ra:return Math.max(i,8)*Math.max(e,8)/2;case Pa:case Ia:case Da:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:case Ws:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ka:case $a:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ja:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qs:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xp(i){switch(i){case nn:case vl:return{byteLength:1,components:1};case kr:case _l:case bn:return{byteLength:2,components:1};case Ma:case Sa:return{byteLength:2,components:4};case Hn:case ya:case mn:return{byteLength:4,components:1};case yl:case Ml:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hf(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Ap(i){let e=new WeakMap;function t(a,l){let u=a.array,f=a.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,f),a.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,u){let f=l.array,h=l.updateRanges;if(i.bindBuffer(u,a),h.length===0)i.bufferSubData(u,0,f);else{h.sort(r);let d=0;for(let v=1;v<h.length;v++){let A=h[d],x=h[v];x.start<=A.start+A.count+1?A.count=Math.max(A.count,x.start+x.count-A.start):(++d,h[d]=x)}h.length=d+1;for(let v=0,A=h.length;v<A;v++){let x=h[v];i.bufferSubData(u,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a,l){return a.start-l.start}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:c}}var Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ep=`#ifdef USE_ALPHAHASH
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
#endif`,Rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lp=`#ifdef USE_AOMAP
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
#endif`,Dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Np=`#ifdef USE_BATCHING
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
#endif`,Up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Gp=`#ifdef USE_BUMPMAP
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jp=`#define PI 3.141592653589793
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
} // validated`,Kp=`vec3 transformedNormal = objectNormal;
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
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fm=`#ifdef USE_GRADIENTMAP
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
}`,dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xm=`#ifdef USE_ANISOTROPY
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
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
#endif`,bm=`uniform sampler2D dfgLUT;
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
}`,wm=`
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Um=`#if defined( USE_POINTS_UV )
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
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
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
#endif`,Jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u0=`float getShadowMask() {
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
}`,h0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,d0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T0=`uniform sampler2D t2D;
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform float backgroundBlurriness;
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`#include <common>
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
}`,L0=`#if DEPTH_PACKING == 3200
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
}`,D0=`#define DISTANCE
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
}`,N0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`uniform float scale;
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
}`,O0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,G0=`uniform vec3 diffuse;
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
}`,k0=`#define LAMBERT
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
}`,V0=`#define LAMBERT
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
}`,H0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,q0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,Y0=`#define PHONG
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
}`,Z0=`#define PHONG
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
}`,J0=`#define STANDARD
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
}`,K0=`#define STANDARD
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
}`,$0=`#define TOON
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
}`,Q0=`#define TOON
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
}`,j0=`uniform float size;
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
}`,eg=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,ng=`uniform vec3 color;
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
}`,ig=`uniform float rotation;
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
}`,rg=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Tp,alphahash_pars_fragment:Ep,alphamap_fragment:Rp,alphamap_pars_fragment:Cp,alphatest_fragment:Pp,alphatest_pars_fragment:Ip,aomap_fragment:Lp,aomap_pars_fragment:Dp,batching_pars_vertex:Np,batching_vertex:Up,begin_vertex:Fp,beginnormal_vertex:Bp,bsdfs:Op,iridescence_fragment:zp,bumpmap_pars_fragment:Gp,clipping_planes_fragment:kp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Wp,color_fragment:qp,color_pars_fragment:Xp,color_pars_vertex:Yp,color_vertex:Zp,common:Jp,defaultnormal_vertex:Kp,displacementmap_pars_vertex:$p,displacementmap_vertex:Qp,emissivemap_fragment:jp,emissivemap_pars_fragment:em,colorspace_fragment:tm,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:rm,envmap_pars_fragment:sm,envmap_pars_vertex:om,envmap_physical_pars_fragment:xm,envmap_vertex:am,fog_vertex:cm,fog_pars_vertex:lm,fog_fragment:um,fog_pars_fragment:hm,gradientmap_pars_fragment:fm,lightmap_pars_fragment:dm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:vm,lights_toon_pars_fragment:_m,lights_phong_fragment:ym,lights_phong_pars_fragment:Mm,lights_physical_fragment:Sm,lights_physical_pars_fragment:bm,lights_fragment_begin:wm,lights_fragment_maps:Am,lights_fragment_end:Tm,lightprobes_pars_fragment:Em,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Im,map_fragment:Lm,map_pars_fragment:Dm,map_particle_fragment:Nm,map_particle_pars_fragment:Um,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:Bm,morphinstance_vertex:Om,morphcolor_vertex:zm,morphnormal_vertex:Gm,morphtarget_pars_vertex:km,morphtarget_vertex:Vm,normal_fragment_begin:Hm,normal_fragment_maps:Wm,normal_pars_fragment:qm,normal_pars_vertex:Xm,normal_vertex:Ym,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:Jm,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:$m,iridescence_pars_fragment:Qm,opaque_fragment:jm,packing:e0,premultiplied_alpha_fragment:t0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:r0,roughnessmap_fragment:s0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:a0,shadowmap_pars_vertex:c0,shadowmap_vertex:l0,shadowmask_pars_fragment:u0,skinbase_vertex:h0,skinning_pars_vertex:f0,skinning_vertex:d0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:x0,tonemapping_pars_fragment:v0,transmission_fragment:_0,transmission_pars_fragment:y0,uv_pars_fragment:M0,uv_pars_vertex:S0,uv_vertex:b0,worldpos_vertex:w0,background_vert:A0,background_frag:T0,backgroundCube_vert:E0,backgroundCube_frag:R0,cube_vert:C0,cube_frag:P0,depth_vert:I0,depth_frag:L0,distance_vert:D0,distance_frag:N0,equirect_vert:U0,equirect_frag:F0,linedashed_vert:B0,linedashed_frag:O0,meshbasic_vert:z0,meshbasic_frag:G0,meshlambert_vert:k0,meshlambert_frag:V0,meshmatcap_vert:H0,meshmatcap_frag:W0,meshnormal_vert:q0,meshnormal_frag:X0,meshphong_vert:Y0,meshphong_frag:Z0,meshphysical_vert:J0,meshphysical_frag:K0,meshtoon_vert:$0,meshtoon_frag:Q0,points_vert:j0,points_frag:eg,shadow_vert:tg,shadow_frag:ng,sprite_vert:ig,sprite_frag:rg},Js=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ms(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Tt(5,5,5),s=new en({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:mi});s.uniforms.tEquirect.value=t;let o=new Ye(r,s),c=t.minFilter;return t.minFilter===vi&&(t.minFilter=Gt),new Or(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},sc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Or(1,10,null),this._boxMesh=new Ye(new Tt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===xi||e.mapping===Ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oc(i,e,t){return new Js(i,{minFilter:vi,generateMipmaps:e,type:bn,colorSpace:ds,depthBuffer:t})}function qr(i,e,t){return new en({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Xt,blending:mi,depthTest:!1,depthWrite:!1})}function Hh(i){return qr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wh(i){return qr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sg=256,qh=256,og=512,Bl=class{constructor(e){this._cubeMapGenerator=new sc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(nc(6/s),16),sg),c=Math.min(2*o,qh),a=2/c,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=oc(o,!1,!1),n.texture.minFilter=Gt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ag());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/c),h.sourceSize.value=c,h.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===xi||e.mapping===Ui?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(nc(r),qh),og);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ag(){return qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var We={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ti={basic:{uniforms:ln([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:ln([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:ln([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:ln([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:ln([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new qe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:ln([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:ln([We.points,We.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:ln([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:ln([We.common,We.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:ln([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:ln([We.sprite,We.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:ln([We.common,We.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:ln([We.lights,We.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ti.physical={uniforms:ln([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var ic={r:0,b:0,g:0},cg=new ot,ff=new at;ff.set(-1,0,0,0,1,0,0,0,1);function lg(i,e,t,n,r,s){let o=new qe(0),c=r===!0?0:1,a,l,u=null,f=0,h=null,d=new WeakMap,v=null;function A(N){let E=N.isScene===!0?N.background:null;if(E&&E.isTexture){let p=E.mapping;(p===xi||p===Ui||p===Os||p===zs)&&N.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=x(N):E=e.get(E)}return E}function x(N){let E=N.background,p=d.get(N);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(N,p));let b=N.backgroundBlurriness;if(p.texture!==E||p.version!==E.pmremVersion||p.blurriness!==b){let D=E.image;if(!(D&&(E.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;v===null&&(v=new Bl(i)),p.renderTarget=v.fromTexture(E,b,p.renderTarget),p.texture!==E&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),E.addEventListener("dispose",p.onTextureDispose),p.texture=E),p.version=E.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function m(N){let E=!1,p=A(N);p===null?T(o,c):p&&p.isColor&&(T(p,1),E=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(N,E){let p=A(E);p&&p.isCubeTexture?(l===void 0&&(l=new Ye(new Tt(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:er(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cg.makeRotationFromEuler(E.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ff),l.material.toneMapped=pt.getTransfer(p.colorSpace)!==St,(u!==p||f!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),l.layers.enableAll(),N.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(a===void 0&&(a=new Ye(new xt(2,2),new en({name:"BackgroundMaterial",uniforms:er(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=p,a.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,a.material.toneMapped=pt.getTransfer(p.colorSpace)!==St,p.matrixAutoUpdate===!0&&p.updateMatrix(),a.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||f!==p.version||h!==i.toneMapping)&&(a.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),a.layers.enableAll(),N.unshift(a,a.geometry,a.material,0,0,null))}function T(N,E){N.getRGB(ic,Il(i)),t.buffers.color.setClear(ic.r,ic.g,ic.b,E,s)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),d=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(N,E=1){o.set(N),c=E,T(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(N){c=N,T(o,c)},render:m,addToRenderList:M,dispose:g}}function ug(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function c(K,ae,ne,ce,B){let Z=!1,$=f(K,ce,ne,ae);s!==$&&(s=$,l(s.object)),Z=d(K,ce,ne,B),Z&&v(K,ce,ne,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,g(K,ae,ne,ce),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function a(){return i.createVertexArray()}function l(K){return i.bindVertexArray(K)}function u(K){return i.deleteVertexArray(K)}function f(K,ae,ne,ce){let B=ce.wireframe===!0,Z=n[ae.id];Z===void 0&&(Z={},n[ae.id]=Z);let $=K.isInstancedMesh===!0?K.id:0,F=Z[$];F===void 0&&(F={},Z[$]=F);let Y=F[ne.id];Y===void 0&&(Y={},F[ne.id]=Y);let W=Y[B];return W===void 0&&(W=h(a()),Y[B]=W),W}function h(K){let ae=[],ne=[],ce=[];for(let B=0;B<t;B++)ae[B]=0,ne[B]=0,ce[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ae,enabledAttributes:ne,attributeDivisors:ce,object:K,attributes:{},index:null}}function d(K,ae,ne,ce){let B=s.attributes,Z=ae.attributes,$=0,F=ne.getAttributes();for(let Y in F)if(F[Y].location>=0){let se=B[Y],Q=Z[Y];if(Q===void 0&&(Y==="instanceMatrix"&&K.instanceMatrix&&(Q=K.instanceMatrix),Y==="instanceColor"&&K.instanceColor&&(Q=K.instanceColor)),se===void 0||se.attribute!==Q||Q&&se.data!==Q.data)return!0;$++}return s.attributesNum!==$||s.index!==ce}function v(K,ae,ne,ce){let B={},Z=ae.attributes,$=0,F=ne.getAttributes();for(let Y in F)if(F[Y].location>=0){let se=Z[Y];se===void 0&&(Y==="instanceMatrix"&&K.instanceMatrix&&(se=K.instanceMatrix),Y==="instanceColor"&&K.instanceColor&&(se=K.instanceColor));let Q={};Q.attribute=se,se&&se.data&&(Q.data=se.data),B[Y]=Q,$++}s.attributes=B,s.attributesNum=$,s.index=ce}function A(){let K=s.newAttributes;for(let ae=0,ne=K.length;ae<ne;ae++)K[ae]=0}function x(K){m(K,0)}function m(K,ae){let ne=s.newAttributes,ce=s.enabledAttributes,B=s.attributeDivisors;ne[K]=1,ce[K]===0&&(i.enableVertexAttribArray(K),ce[K]=1),B[K]!==ae&&(i.vertexAttribDivisor(K,ae),B[K]=ae)}function M(){let K=s.newAttributes,ae=s.enabledAttributes;for(let ne=0,ce=ae.length;ne<ce;ne++)ae[ne]!==K[ne]&&(i.disableVertexAttribArray(ne),ae[ne]=0)}function T(K,ae,ne,ce,B,Z,$){$===!0?i.vertexAttribIPointer(K,ae,ne,B,Z):i.vertexAttribPointer(K,ae,ne,ce,B,Z)}function g(K,ae,ne,ce){A();let B=ce.attributes,Z=ne.getAttributes(),$=ae.defaultAttributeValues;for(let F in Z){let Y=Z[F];if(Y.location>=0){let W=B[F];if(W===void 0&&(F==="instanceMatrix"&&K.instanceMatrix&&(W=K.instanceMatrix),F==="instanceColor"&&K.instanceColor&&(W=K.instanceColor)),W!==void 0){let se=W.normalized,Q=W.itemSize,oe=e.get(W);if(oe===void 0)continue;let H=oe.buffer,G=oe.type,ue=oe.bytesPerElement,ve=G===i.INT||G===i.UNSIGNED_INT||W.gpuType===ya;if(W.isInterleavedBufferAttribute){let z=W.data,te=z.isInterleavedBuffer===!0?z.stride:z.itemSize,le=W.offset;if(z.isInstancedInterleavedBuffer||z.isInstancedBufferAttribute){for(let w=0;w<Y.locationSize;w++)m(Y.location+w,z.meshPerAttribute);K.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0&&(ce._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let w=0;w<Y.locationSize;w++)x(Y.location+w);i.bindBuffer(i.ARRAY_BUFFER,H);for(let w=0;w<Y.locationSize;w++)T(Y.location+w,Q/Y.locationSize,G,se,te*ue,(le+Q/Y.locationSize*w)*ue,ve)}else{if(W.isInstancedBufferAttribute){for(let z=0;z<Y.locationSize;z++)m(Y.location+z,W.meshPerAttribute);K.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0&&(ce._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let z=0;z<Y.locationSize;z++)x(Y.location+z);i.bindBuffer(i.ARRAY_BUFFER,H);for(let z=0;z<Y.locationSize;z++)T(Y.location+z,Q/Y.locationSize,G,se,Q*ue,Q/Y.locationSize*z*ue,ve)}}else if($!==void 0){let se=$[F];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(Y.location,se);break;case 3:i.vertexAttrib3fv(Y.location,se);break;case 4:i.vertexAttrib4fv(Y.location,se);break;default:i.vertexAttrib1fv(Y.location,se)}}}}M()}function N(){D();for(let K in n){let ae=n[K];for(let ne in ae){let ce=ae[ne];for(let B in ce){let Z=ce[B];for(let $ in Z)u(Z[$].object),delete Z[$];delete ce[B]}}delete n[K]}}function E(K){if(n[K.id]===void 0)return;let ae=n[K.id];for(let ne in ae){let ce=ae[ne];for(let B in ce){let Z=ce[B];for(let $ in Z)u(Z[$].object),delete Z[$];delete ce[B]}}delete n[K.id]}function p(K){for(let ae in n){let ne=n[ae];for(let ce in ne){let B=ne[ce];if(B[K.id]===void 0)continue;let Z=B[K.id];for(let $ in Z)u(Z[$].object),delete Z[$];delete B[K.id]}}}function b(K){for(let ae in n){let ne=n[ae],ce=K.isInstancedMesh===!0?K.id:0,B=ne[ce];if(B!==void 0){for(let Z in B){let $=B[Z];for(let F in $)u($[F].object),delete $[F];delete B[Z]}delete ne[ce],Object.keys(ne).length===0&&delete n[ae]}}}function D(){I(),o=!0,s!==r&&(s=r,l(s.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:D,resetDefaultState:I,dispose:N,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:A,enableAttribute:x,disableUnusedAttributes:M}}function hg(i,e,t){let n;function r(a){n=a}function s(a,l){i.drawArrays(n,a,l),t.update(l,n,1)}function o(a,l,u){u!==0&&(i.drawArraysInstanced(n,a,l,u),t.update(l,n,u))}function c(a,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=c}function fg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(p){return!(p!==wn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(p){let b=p===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==nn&&p!==mn&&!b&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=a(l);u!==l&&(it("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:A,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:g,maxSamples:N,samples:E}}function dg(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Gn,c=new at,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||r;return r=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let v=f.clippingPlanes,A=f.clipIntersection,x=f.clipShadows,m=i.get(f);if(!r||v===null||v.length===0||s&&!x)s?u(null):l();else{let M=s?0:n,T=M*4,g=m.clippingState||null;a.value=g,g=u(v,h,T,d);for(let N=0;N!==T;++N)g[N]=t[N];m.clippingState=g,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=M}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,v){let A=f!==null?f.length:0,x=null;if(A!==0){if(x=a.value,v!==!0||x===null){let m=d+A*4,M=h.matrixWorldInverse;c.getNormalMatrix(M),(x===null||x.length<m)&&(x=new Float32Array(m));for(let T=0,g=d;T!==A;++T,g+=4)o.copy(f[T]).applyMatrix4(M,c),o.normal.toArray(x,g),x[g+3]=o.constant}a.value=x,a.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,x}}var Xh=256,pg=3,mg=20,df=256,pf=16,gg=3,xg=new ie,vg=new qe,tr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:c=xg}=s,a=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=a.autoClear,h=a.autoClearColor,d=a.autoClearDepth,v=a.autoClearStencil,A=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,A===null&&(e.background=a.getClearColor(vg));let x=new Or(n,r,u);return x.position.copy(c),x.update(a,e),a.autoClear=f,a.autoClearColor=h,a.autoClearDepth=d,a.autoClearStencil=v,e.background=A,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xh,nc(e))}_fromTexture(e,t){e.mapping===xi||e.mapping===Ui?this._setSize(e.image.length===0?Xh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=oc(e,!1,!1),n=Math.log2(e)-pg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_g(),this._integrationMaterial=yg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/pf);for(let o=0;o<=n;o++){let c=i.lodToRoughness(o,n);if(o>n-gg)s.roughness.value=c,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=c>0?Math.log2(t)+.5*Math.log2(6/(df*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Mg());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function _g(){return qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${df}u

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
	`)}function yg(){return qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pf}},`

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
	`)}function Mg(){return qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mg}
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
	`)}function Sg(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Os||d===zs)if(e.has(h)){let v=e.get(h).texture;return c(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let A=new Js(v.height);return A.fromEquirectangularTexture(i,h),e.set(h,A),h.addEventListener("dispose",l),c(A.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,v=d===Os||d===zs,A=d===xi||d===Ui;if(v||A){let x=t.get(h),m=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new tr(i)),x=v?n.fromEquirectangular(h,x):n.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),x.texture;if(x!==void 0)return x.texture;{let M=h.image;return v&&M&&M.height>0||A&&M&&a(M)?(n===null&&(n=new tr(i)),x=v?n.fromEquirectangular(h):n.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),h.addEventListener("dispose",u),x.texture):null}}}return h}function c(h,d){return d===Os?h.mapping=xi:d===zs&&(h.mapping=Ui),h}function a(h){let d=0,v=6;for(let A=0;A<v;A++)h[A]!==void 0&&d++;return d===v}function l(h){let d=h.target;d.removeEventListener("dispose",l);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function bg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Yn("WebGLRenderer: "+n+" extension not supported."),r}}}function wg(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(v=>delete r[v]);function c(v){a(v.target)}function a(v){v.index!==null&&e.remove(v.index);for(let x in v.attributes)e.remove(v.attributes[x]);v.removeEventListener("dispose",c),delete r[v.id],o.unregister(v);let A=s.get(v);A&&(e.remove(A),s.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,A){return r[A.id]!==void 0||(A.addEventListener("dispose",c),r[A.id]=new WeakRef(A),o.register(A,A.id,A),t.memory.geometries++),A}function u(v){let A=v.attributes;for(let x in A)e.update(A[x],i.ARRAY_BUFFER)}function f(v){let A=v.index,x=v.attributes.position,m=0;if(x===void 0)return;let M=A!==null?A.count:x.count-1,T=x.count>=65535?Ir:Pr,g=new T(Math.ceil(M/3)*6,1),N=g.array;if(A!==null){let p=A.array;m=A.version;for(let b=0,D=0;b<M;b+=3){let I=p[b+0],K=p[b+1],ae=p[b+2];N[D++]=I,N[D++]=K,N[D++]=K,N[D++]=ae,N[D++]=ae,N[D++]=I}}else{m=x.version;for(let p=0,b=0;p<M;p+=3){let D=p+0,I=p+1,K=p+2;N[b++]=D,N[b++]=I,N[b++]=I,N[b++]=K,N[b++]=K,N[b++]=D}}g.version=m;let E=s.get(v);E&&e.remove(E),s.set(v,g)}function h(v){let A=s.get(v);if(A){let x=v.index;x!==null&&A.version<x.version&&f(v)}else f(v);return s.get(v)}function d(){for(let v in r){let A=r[v].deref();A!==void 0&&a(A)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function Ag(i,e,t){let n;function r(f){n=f}let s,o;function c(f){s=f.type,o=f.bytesPerElement}function a(f,h){i.drawElements(n,h,s,f*o),t.update(h,n,1)}function l(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,s,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,d);let A=0;for(let x=0;x<d;x++)A+=h[x];t.update(A,n,1)}this.setMode=r,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=u}function Tg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(s/3);break;case i.LINES:t.lines+=c*(s/2);break;case i.LINE_STRIP:t.lines+=c*(s-1);break;case i.LINE_LOOP:t.lines+=c*s;break;case i.POINTS:t.points+=c*s;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Eg(i,e,t){let n=new WeakMap,r=new At;function s(o,c,a){let l=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(c);if(h===void 0||h.count!==f){let D=function(){p.dispose(),n.delete(c),c.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let d=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,A=c.morphAttributes.color!==void 0,x=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],M=c.morphAttributes.color||[],T=0;d===!0&&(T=1),v===!0&&(T=2),A===!0&&(T=3);let g=c.attributes.position.count*T,N=1;g>e.maxTextureSize&&(N=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let E=new Float32Array(g*N*4*f),p=new Zi(E,g,N,f);p.type=mn,p.needsUpdate=!0;let b=T*4;for(let I=0;I<f;I++){let K=x[I],ae=m[I],ne=M[I],ce=g*N*4*I;for(let B=0;B<K.count;B++){let Z=B*b;d===!0&&(r.fromBufferAttribute(K,B),E[ce+Z+0]=r.x,E[ce+Z+1]=r.y,E[ce+Z+2]=r.z,E[ce+Z+3]=0),v===!0&&(r.fromBufferAttribute(ae,B),E[ce+Z+4]=r.x,E[ce+Z+5]=r.y,E[ce+Z+6]=r.z,E[ce+Z+7]=0),A===!0&&(r.fromBufferAttribute(ne,B),E[ce+Z+8]=r.x,E[ce+Z+9]=r.y,E[ce+Z+10]=r.z,E[ce+Z+11]=ne.itemSize===4?r.w:1)}}h={count:f,texture:p,size:new Pe(g,N)},n.set(c,h),c.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let A=0;A<l.length;A++)d+=l[A];let v=c.morphTargetsRelative?1:1-d;a.getUniforms().setValue(i,"morphTargetBaseInfluence",v),a.getUniforms().setValue(i,"morphTargetInfluences",l)}a.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function Rg(i,e,t,n,r){let s=new WeakMap;function o(l){let u=r.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function c(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:c}}var Cg={[ul]:"LINEAR_TONE_MAPPING",[hl]:"REINHARD_TONE_MAPPING",[fl]:"CINEON_TONE_MAPPING",[dl]:"ACES_FILMIC_TONE_MAPPING",[Bs]:"AGX_TONE_MAPPING",[ml]:"NEUTRAL_TONE_MAPPING",[pl]:"CUSTOM_TONE_MAPPING"};function Pg(i,e,t,n,r,s){let o=new dn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,l=null,u=new st;u.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gt([0,2,0,0,2,0],2));let f=new na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ye(u,f),d=new Ki(-1,1,1,-1,0,1),v=null,A=null,x=!1,m,M=null,T=[],g=!1,N=performance.now();this.setSize=function(E,p){o.setSize(E,p),c!==null&&c.setSize(E,p),a!==null&&a.setSize(E,p);for(let b=0;b<T.length;b++){let D=T[b];D.setSize&&D.setSize(E,p)}},this.setEffects=function(E){T=E,g=T.length>0&&T[0].isRenderPass===!0;let p=o.width,b=o.height;T.length>0&&c===null&&(c=new dn(p,b,{type:bn,depthBuffer:!1,stencilBuffer:!1}),a=new dn(p,b,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let D=r===!0&&T.some(I=>I.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&l===null&&(l=new di(p,b),s===!0&&(l.format=jn,l.type=ji)),o.dispose(),o.depthTexture=D?l:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let I=0;I<T.length;I++){let K=T[I];K.setSize&&K.setSize(p,b),D&&K.needsDepthTexture===!0&&K.setDepthTexture&&K.setDepthTexture(l)}},this.begin=function(E,p){if(x||E.toneMapping===Qn&&T.length===0)return!1;if(M=p,p!==null){let b=p.width,D=p.height;(o.width!==b||o.height!==D)&&this.setSize(b,D)}return g===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=Qn,!0},this.hasRenderPass=function(){return g},this.end=function(E){E.toneMapping=m,x=!0;let p=performance.now(),b=(p-N)/1e3;N=p;let D=o,I=c;for(let K=0;K<T.length;K++){let ae=T[K];ae.enabled!==!1&&(ae.render(E,I,D,b),ae.needsSwap!==!1&&(D=I,I=I===c?a:c))}if(v!==E.outputColorSpace||A!==E.toneMapping){v=E.outputColorSpace,A=E.toneMapping,f.defines={},pt.getTransfer(v)===St&&(f.defines.SRGB_TRANSFER="");let K=Cg[A];K&&(f.defines[K]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,E.setRenderTarget(M),E.render(h,d),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var mf=new cn,gf=new di(1,1),xf=new Ss(1),vf=new Zi,_f=new Rr,yf=new Ms,Yh=[],Zh=[],Jh=new Float32Array(16),Kh=new Float32Array(9),$h=new Float32Array(4);function Xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Yh[r];if(s===void 0&&(s=new Float32Array(r),Yh[r]=s),e!==0){n.toArray(s,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(s,c)}return s}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cc(i,e){let t=Zh[e];t===void 0&&(t=new Int32Array(e),Zh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function Ug(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;$h.set(n),i.uniformMatrix2fv(this.addr,!1,$h),Kt(t,n)}}function Fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;Kh.set(n),i.uniformMatrix3fv(this.addr,!1,Kh),Kt(t,n)}}function Bg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;Jh.set(n),i.uniformMatrix4fv(this.addr,!1,Jh),Kt(t,n)}}function Og(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function Vg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function lc(i){return i.version===0&&(i.compareFunction=Tl,i.needsUpdate=!0),i}function Xg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=lc(gf):s=mf,t.setTexture2D(e||s,r)}function Yg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||_f,r)}function Zg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=lc(xf):s=yf,t.setTextureCube(e||s,r)}function Jg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||vf,r)}function Kg(i){switch(i){case 5126:return Ig;case 35664:return Lg;case 35665:return Dg;case 35666:return Ng;case 35674:return Ug;case 35675:return Fg;case 35676:return Bg;case 5124:case 35670:return Og;case 35667:case 35671:return zg;case 35668:case 35672:return Gg;case 35669:case 35673:return kg;case 5125:return Vg;case 36294:return Hg;case 36295:return Wg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}function $g(i,e){i.uniform1fv(this.addr,e)}function Qg(i,e){let t=Xr(e,this.size,2);i.uniform2fv(this.addr,t)}function jg(i,e){let t=Xr(e,this.size,3);i.uniform3fv(this.addr,t)}function e1(i,e){let t=Xr(e,this.size,4);i.uniform4fv(this.addr,t)}function t1(i,e){let t=Xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function n1(i,e){let t=Xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function i1(i,e){let t=Xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function r1(i,e){i.uniform1iv(this.addr,e)}function s1(i,e){i.uniform2iv(this.addr,e)}function o1(i,e){i.uniform3iv(this.addr,e)}function a1(i,e){i.uniform4iv(this.addr,e)}function c1(i,e){i.uniform1uiv(this.addr,e)}function l1(i,e){i.uniform2uiv(this.addr,e)}function u1(i,e){i.uniform3uiv(this.addr,e)}function h1(i,e){i.uniform4uiv(this.addr,e)}function f1(i,e,t){let n=this.cache,r=e.length,s=cc(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=lc(gf):o=mf;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||o,s[c])}function d1(i,e,t){let n=this.cache,r=e.length,s=cc(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||_f,s[o])}function p1(i,e,t){let n=this.cache,r=e.length,s=cc(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=lc(xf):o=yf;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||o,s[c])}function m1(i,e,t){let n=this.cache,r=e.length,s=cc(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||vf,s[o])}function g1(i){switch(i){case 5126:return $g;case 35664:return Qg;case 35665:return jg;case 35666:return e1;case 35674:return t1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return r1;case 35667:case 35671:return s1;case 35668:case 35672:return o1;case 35669:case 35673:return a1;case 5125:return c1;case 36294:return l1;case 36295:return u1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}var Ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Kg(t.type)}},zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g1(t.type)}},Gl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let c=r[s];c.setValue(e,t[c.id],n)}}},Ul=/(\w+)(\])?(\[|\.)?/g;function Qh(i,e){i.seq.push(e),i.map[e.id]=e}function x1(i,e,t){let n=i.name,r=n.length;for(Ul.lastIndex=0;;){let s=Ul.exec(n),o=Ul.lastIndex,c=s[1],a=s[2]==="]",l=s[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===r){Qh(t,l===void 0?new Ol(c,i,e):new zl(c,i,e));break}else{let f=t.map[c];f===void 0&&(f=new Gl(c),Qh(t,f)),t=f}}}var Wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=e.getActiveUniform(t,o),a=e.getUniformLocation(t,c.name);x1(c,a,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let c=t[s],a=n[c.id];a.needsUpdate!==!1&&c.setValue(e,a.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function jh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var v1=37297,_1=0;function y1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}var ef=new at;function M1(i){pt._getMatrix(ef,pt.workingColorSpace,i);let e=`mat3( ${ef.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case ps:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function tf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+y1(i.getShaderSource(e),c)}else return s}function S1(i,e){let t=M1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var b1={[ul]:"Linear",[hl]:"Reinhard",[fl]:"Cineon",[dl]:"ACESFilmic",[Bs]:"AgX",[ml]:"Neutral",[pl]:"Custom"};function w1(i,e){let t=b1[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rc=new ie;function A1(){pt.getLuminanceCoefficients(rc);let i=rc.x.toFixed(4),e=rc.y.toFixed(4),t=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function E1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function R1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,c=1;s.type===i.FLOAT_MAT2&&(c=2),s.type===i.FLOAT_MAT3&&(c=3),s.type===i.FLOAT_MAT4&&(c=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:c}}return t}function Zs(i){return i!==""}function nf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function rf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var C1=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(i){return i.replace(C1,P1)}function P1(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kl(t)}var I1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(i){return i.replace(I1,L1)}function L1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function of(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var D1={[$i]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function N1(i){return D1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U1={[Ui]:"ENVMAP_MODE_REFRACTION"};function F1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":U1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var B1={[va]:"ENVMAP_BLENDING_MULTIPLY",[_h]:"ENVMAP_BLENDING_MIX",[yh]:"ENVMAP_BLENDING_ADD"};function O1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":B1[i.combine]||"ENVMAP_BLENDING_NONE"}function z1(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,c=t.fragmentShader,a=N1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=F1(t),f=O1(t),h=T1(t),d=E1(s),v=r.createProgram(),A,x,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Zs).join(`
`),A.length>0&&(A+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Zs).join(`
`),x.length>0&&(x+=`
`)):(A=[of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),x=[of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?lt.tonemapping_pars_fragment:"",t.toneMapping!==Qn?w1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,S1("linearToOutputTexel",t.outputColorSpace),A1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zs).join(`
`)),o=kl(o),o=nf(o,t),o=rf(o,t),c=kl(c),c=nf(c,t),c=rf(c,t),o=sf(o),c=sf(c),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,A=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,x=["#define varying in",t.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=m+A+o,T=m+x+c,g=jh(r,r.VERTEX_SHADER,M),N=jh(r,r.FRAGMENT_SHADER,T);r.attachShader(v,g),r.attachShader(v,N),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(I){if(i.debug.checkShaderErrors){let K=r.getProgramInfoLog(v)||"",ae=r.getShaderInfoLog(g)||"",ne=r.getShaderInfoLog(N)||"",ce=K.trim(),B=ae.trim(),Z=ne.trim(),$=!0,F=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,g,N);else{let Y=tf(r,g,"vertex"),W=tf(r,N,"fragment");nt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+ce+`
`+Y+`
`+W)}else ce!==""?it("WebGLProgram: Program Info Log:",ce):(B===""||Z==="")&&(F=!1);F&&(I.diagnostics={runnable:$,programLog:ce,vertexShader:{log:B,prefix:A},fragmentShader:{log:Z,prefix:x}})}r.deleteShader(g),r.deleteShader(N),p=new Wr(r,v),b=R1(r,v)}let p;this.getUniforms=function(){return p===void 0&&E(this),p};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(v,v1)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=g,this.fragmentShader=N,this}var G1=0,Vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hl(e),t.set(e,n)),n}},Hl=class{constructor(e){this.id=G1++,this.code=e,this.usedTimes=0}};function k1(i){return i===Fi||i===Ws||i===qs}function V1(i,e,t,n,r,s){let o=new ms,c=new Vl,a=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return a.add(p),p===0?"uv":`uv${p}`}function v(p,b,D,I,K,ae){let ne=I.fog,ce=K.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?I.environment:null,Z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,$=e.get(p.envMap||B,Z),F=h[p.type],Y=n.precision;p.precision!==null&&(Y=n.getMaxPrecision(p.precision),Y!==p.precision&&it("WebGLProgram.getParameters:",p.precision,"not supported, using",Y,"instead."));let W=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,se=W!==void 0?W.length:0,Q=0;ce.morphAttributes.position!==void 0&&(Q=1),ce.morphAttributes.normal!==void 0&&(Q=2),ce.morphAttributes.color!==void 0&&(Q=3);let oe,H,G,ue;if(F){let Be=ti[F];oe=Be.vertexShader,H=Be.fragmentShader}else{oe=p.vertexShader,H=p.fragmentShader;let Be=c.getVertexShaderStage(p),tt=c.getFragmentShaderStage(p);c.update(p,Be,tt),G=Be.id,ue=tt.id}let ve=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),te=K.isInstancedMesh===!0,le=K.isBatchedMesh===!0,w=!!p.map,k=!!p.matcap,J=!!$,L=J&&$.isPMREMTexture===!0,q=!!p.aoMap,O=!!p.lightMap,j=!!p.bumpMap&&p.wireframe===!1,he=!!p.normalMap,_=!!p.displacementMap,C=!!p.emissiveMap,P=!!p.metalnessMap,V=!!p.roughnessMap,X=p.anisotropy>0,R=p.clearcoat>0,xe=p.diffuseRoughness>0,Ce=p.dispersion>0,_e=p.retroreflectivity>0,ge=p.iridescence>0,Ae=p.sheen>0,Ee=p.transmission>0,De=X&&!!p.anisotropyMap,S=R&&!!p.clearcoatMap,y=R&&!!p.clearcoatNormalMap,ee=R&&!!p.clearcoatRoughnessMap,pe=xe&&!!p.diffuseRoughnessMap,de=ge&&!!p.iridescenceMap,Me=ge&&!!p.iridescenceThicknessMap,be=Ae&&!!p.sheenColorMap,me=Ae&&!!p.sheenRoughnessMap,Se=!!p.specularMap,Ne=!!p.specularColorMap,ze=!!p.specularIntensityMap,re=Ee&&!!p.transmissionMap,Te=Ee&&!!p.thicknessMap,Ie=!!p.gradientMap,Fe=!!p.alphaMap,Oe=p.alphaTest>0,He=!!p.alphaHash,je=!!p.extensions,Le=Qn;p.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(Le=i.toneMapping);let ct=L?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Ve={shaderID:F,shaderType:p.type,shaderName:p.name,vertexShader:oe,fragmentShader:H,defines:p.defines,customVertexShaderID:G,customFragmentShaderID:ue,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Y,batching:le,batchingColor:le&&K._colorsTexture!==null,instancing:te,instancingColor:te&&K.instanceColor!==null,instancingMorph:te&&K.morphTexture!==null,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:w,matcap:k,envMap:J,envMapMode:J&&$.mapping,envMapPMREM:L,envMapMaxLod:L?ct.length-1:null,envMapSize:L?ct[0].width:null,aoMap:q,lightMap:O,bumpMap:j,normalMap:he,displacementMap:_,emissiveMap:C,normalMapObjectSpace:he&&p.normalMapType===bh,normalMapTangentSpace:he&&p.normalMapType===Xs,packedNormalMap:he&&p.normalMapType===Xs&&k1(p.normalMap.format),metalnessMap:P,roughnessMap:V,anisotropy:X,anisotropyMap:De,clearcoat:R,clearcoatMap:S,clearcoatNormalMap:y,clearcoatRoughnessMap:ee,diffuseRoughness:xe,diffuseRoughnessMap:pe,dispersion:Ce,retroreflection:_e,iridescence:ge,iridescenceMap:de,iridescenceThicknessMap:Me,sheen:Ae,sheenColorMap:be,sheenRoughnessMap:me,specularMap:Se,specularColorMap:Ne,specularIntensityMap:ze,transmission:Ee,transmissionMap:re,thicknessMap:Te,gradientMap:Ie,opaque:p.transparent===!1&&p.blending===Gr&&p.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Oe,alphaHash:He,combine:p.combine,mapUv:w&&d(p.map.channel),aoMapUv:q&&d(p.aoMap.channel),lightMapUv:O&&d(p.lightMap.channel),bumpMapUv:j&&d(p.bumpMap.channel),normalMapUv:he&&d(p.normalMap.channel),displacementMapUv:_&&d(p.displacementMap.channel),emissiveMapUv:C&&d(p.emissiveMap.channel),metalnessMapUv:P&&d(p.metalnessMap.channel),roughnessMapUv:V&&d(p.roughnessMap.channel),anisotropyMapUv:De&&d(p.anisotropyMap.channel),clearcoatMapUv:S&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:de&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:be&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:me&&d(p.sheenRoughnessMap.channel),specularMapUv:Se&&d(p.specularMap.channel),specularColorMapUv:Ne&&d(p.specularColorMap.channel),specularIntensityMapUv:ze&&d(p.specularIntensityMap.channel),transmissionMapUv:re&&d(p.transmissionMap.channel),thicknessMapUv:Te&&d(p.thicknessMap.channel),alphaMapUv:Fe&&d(p.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(he||X),vertexNormals:!!ce.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ce.attributes.uv&&(w||Fe),fog:!!ne,useFog:p.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||ce.attributes.normal===void 0&&he===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:z,skinning:K.isSkinnedMesh===!0,hasPositionAttribute:ce.attributes.position!==void 0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:ae.filter(Be=>Be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:w&&p.map.isVideoTexture===!0&&pt.getTransfer(p.map.colorSpace)===St,decodeVideoTextureEmissive:C&&p.emissiveMap.isVideoTexture===!0&&pt.getTransfer(p.emissiveMap.colorSpace)===St,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Vt,flipSided:p.side===Xt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:je&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&p.extensions.multiDraw===!0||le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ve.vertexUv1s=a.has(1),Ve.vertexUv2s=a.has(2),Ve.vertexUv3s=a.has(3),a.clear(),Ve}function A(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)b.push(D),b.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(x(b,p),m(b,p)),b.push(p.customProgramCacheKey),b.join()}function x(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function m(p,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function M(p){let b=h[p.type],D;if(b){let I=ti[b];D=Gh.clone(I.uniforms)}else D=p.uniforms;return D}function T(p,b){let D=u.get(b);return D!==void 0?++D.usedTimes:(D=new z1(i,b,p,r),l.push(D),u.set(b,D)),D}function g(p){if(--p.usedTimes===0){let b=l.indexOf(p);l[b]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}}function N(p){c.remove(p)}function E(){c.dispose()}return{getParameters:v,getProgramCacheKey:A,getUniforms:M,acquireProgram:T,releaseProgram:g,releaseShaderCache:N,programs:l,dispose:E}}function H1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function r(o,c,a){i.get(o)[c]=a}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function W1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function af(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function c(h,d,v,A,x,m){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:d,material:v,materialVariant:o(h),groupOrder:A,renderOrder:h.renderOrder,z:x,group:m},i[e]=M):(M.id=h.id,M.object=h,M.geometry=d,M.material=v,M.materialVariant=o(h),M.groupOrder=A,M.renderOrder=h.renderOrder,M.z=x,M.group=m),e++,M}function a(h,d,v,A,x,m,M){M.reversedDepth===!0&&(x=-x);let T=c(h,d,v,A,x,m);v.transmission>0?n.push(T):v.transparent===!0?r.push(T):t.push(T)}function l(h,d,v,A,x,m){let M=c(h,d,v,A,x,m);v.transmission>0?n.unshift(M):v.transparent===!0?r.unshift(M):t.unshift(M)}function u(h,d){t.length>1&&t.sort(h||W1),n.length>1&&n.sort(d||af),r.length>1&&r.sort(d||af)}function f(){for(let h=e,d=i.length;h<d;h++){let v=i[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:f,sort:u}}function q1(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new cf,i.set(n,[o])):r>=s.length?(o=new cf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function X1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ie,color:new qe};break;case"SpotLight":t={position:new ie,direction:new ie,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ie,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ie,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return i[e.id]=t,t}}}function Y1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Z1=0;function J1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function K1(i){let e=new X1,t=Y1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new ie,s=new ot,o=new ot;function c(l){let u=0,f=0,h=0,d=0,v=0,A=0,x=0,m=0,M=0,T=0,g=0,N=0,E=0,p=0,b=0,D=0;l.sort(J1);for(let K=0,ae=l.length;K<ae;K++){let ne=l[K],ce=ne.color,B=ne.intensity,Z=ne.distance,$=null;if(ne.shadow&&ne.shadow.map&&(ne.shadow.map.texture.format===Fi?$=ne.shadow.map.texture:$=ne.shadow.map.depthTexture||ne.shadow.map.texture),ne.isAmbientLight)u+=ce.r*B,f+=ce.g*B,h+=ce.b*B;else if(ne.isSunLight){let F=e.get(ne);if(F.color.copy(ne.color).multiplyScalar(ne.intensity),ne.castShadow){let Y=ne.shadow,W=t.get(ne);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[v]=W,n.sunShadowMap[v]=$;let se=Y.getViewportCount();for(let Q=0;Q<se;Q++)n.sunShadowMatrix[A+Q]=Y.getMatrix(Q),n.sunShadowCascade[A+Q]=Y._cascadeData[Q];A+=se,v++}n.sun[d]=F,d++}else if(ne.isDirectionalLight){let F=e.get(ne);if(F.color.copy(ne.color).multiplyScalar(ne.intensity),ne.castShadow){let Y=ne.shadow,W=t.get(ne);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.directionalShadow[x]=W,n.directionalShadowMap[x]=$,n.directionalShadowMatrix[x]=ne.shadow.matrix,N++}n.directional[x]=F,x++}else if(ne.isSpotLight){let F=e.get(ne);F.position.setFromMatrixPosition(ne.matrixWorld),F.color.copy(ce).multiplyScalar(B),F.distance=Z,F.coneCos=Math.cos(ne.angle),F.penumbraCos=Math.cos(ne.angle*(1-ne.penumbra)),F.decay=ne.decay,n.spot[M]=F;let Y=ne.shadow;if(ne.map&&(n.spotLightMap[b]=ne.map,b++,Y.updateMatrices(ne),ne.castShadow&&D++),n.spotLightMatrix[M]=Y.matrix,ne.castShadow){let W=t.get(ne);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.spotShadow[M]=W,n.spotShadowMap[M]=$,p++}M++}else if(ne.isRectAreaLight){let F=e.get(ne);F.color.copy(ce).multiplyScalar(B),F.halfWidth.set(ne.width*.5,0,0),F.halfHeight.set(0,ne.height*.5,0),n.rectArea[T]=F,T++}else if(ne.isPointLight){let F=e.get(ne);if(F.color.copy(ne.color).multiplyScalar(ne.intensity),F.distance=ne.distance,F.decay=ne.decay,ne.castShadow){let Y=ne.shadow,W=t.get(ne);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,W.shadowCameraNear=Y.camera.near,W.shadowCameraFar=Y.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=ne.shadow.matrix,E++}n.point[m]=F,m++}else if(ne.isHemisphereLight){let F=e.get(ne);F.skyColor.copy(ne.color).multiplyScalar(B),F.groundColor.copy(ne.groundColor).multiplyScalar(B),n.hemi[g]=F,g++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let I=n.hash;(I.sunLength!==d||I.directionalLength!==x||I.pointLength!==m||I.spotLength!==M||I.rectAreaLength!==T||I.hemiLength!==g||I.numSunShadows!==v||I.numDirectionalShadows!==N||I.numPointShadows!==E||I.numSpotShadows!==p||I.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=x,n.spot.length=M,n.rectArea.length=T,n.point.length=m,n.hemi.length=g,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,I.sunLength=d,I.directionalLength=x,I.pointLength=m,I.spotLength=M,I.rectAreaLength=T,I.hemiLength=g,I.numSunShadows=v,I.numDirectionalShadows=N,I.numPointShadows=E,I.numSpotShadows=p,I.numSpotMaps=b,n.version=Z1++)}function a(l,u){let f=0,h=0,d=0,v=0,A=0,x=0,m=u.matrixWorldInverse;for(let M=0,T=l.length;M<T;M++){let g=l[M];if(g.isSunLight){let N=n.sun[f];N.direction.setFromMatrixPosition(g.matrixWorld),N.direction.transformDirection(m),f++}else if(g.isDirectionalLight){let N=n.directional[h];N.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(m),h++}else if(g.isSpotLight){let N=n.spot[v];N.position.setFromMatrixPosition(g.matrixWorld),N.position.applyMatrix4(m),N.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(m),v++}else if(g.isRectAreaLight){let N=n.rectArea[A];N.position.setFromMatrixPosition(g.matrixWorld),N.position.applyMatrix4(m),o.identity(),s.copy(g.matrixWorld),s.premultiply(m),o.extractRotation(s),N.halfWidth.set(g.width*.5,0,0),N.halfHeight.set(0,g.height*.5,0),N.halfWidth.applyMatrix4(o),N.halfHeight.applyMatrix4(o),A++}else if(g.isPointLight){let N=n.point[d];N.position.setFromMatrixPosition(g.matrixWorld),N.position.applyMatrix4(m),d++}else if(g.isHemisphereLight){let N=n.hemi[x];N.direction.setFromMatrixPosition(g.matrixWorld),N.direction.transformDirection(m),x++}}}return{setup:c,setupView:a,state:n}}function lf(i){let e=new K1(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function c(f){n.push(f)}function a(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:c}}function $1(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),c;return o===void 0?(c=new lf(i),e.set(r,[c])):s>=o.length?(c=new lf(i),o.push(c)):c=o[s],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var Q1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j1=`uniform sampler2D shadow_pass;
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
}`,ex=[new ie(1,0,0),new ie(-1,0,0),new ie(0,1,0),new ie(0,-1,0),new ie(0,0,1),new ie(0,0,-1)],tx=[new ie(0,-1,0),new ie(0,-1,0),new ie(0,0,1),new ie(0,0,-1),new ie(0,-1,0),new ie(0,-1,0)],uf=new ot,Ys=new ie,Fl=new ie;function nx(i,e,t){let n=new Ci,r=new Pe,s=new Pe,o=new At,c=new ia,a=new ra,l={},u=t.maxTextureSize,f={[Ni]:Xt,[Xt]:Ni,[Vt]:Vt},h=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Q1,fragmentShader:j1}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let v=new st;v.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Ye(v,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$i;let m=this.type;this.render=function(E,p,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===eh&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$i);let D=i.getRenderTarget(),I=i.getActiveCubeFace(),K=i.getActiveMipmapLevel(),ae=i.state;ae.setBlending(mi),ae.buffers.depth.getReversed()===!0?ae.buffers.color.setClear(0,0,0,0):ae.buffers.color.setClear(1,1,1,1),ae.buffers.depth.setTest(!0),ae.setScissorTest(!1);let ne=m!==this.type;ne&&p.traverse(function(ce){ce.material&&(Array.isArray(ce.material)?ce.material.forEach(B=>B.needsUpdate=!0):ce.material.needsUpdate=!0)});for(let ce=0,B=E.length;ce<B;ce++){let Z=E[ce],$=Z.shadow;if($===void 0){it("WebGLShadowMap:",Z,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let F=$.getFrameExtents();r.multiply(F),s.copy($.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/F.x),r.x=s.x*F.x,$.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/F.y),r.y=s.y*F.y,$.mapSize.y=s.y));let Y=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=Y,$.map===null||ne===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===zr){if(Z.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new dn(r.x,r.y,{format:Fi,type:bn,minFilter:Gt,magFilter:Gt,generateMipmaps:!1}),$.map.texture.name=Z.name+".shadowMap",$.map.depthTexture=new di(r.x,r.y,mn),$.map.depthTexture.name=Z.name+".shadowMapDepth",$.map.depthTexture.format=Zn,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ot,$.map.depthTexture.magFilter=Ot}else Z.isPointLight?($.map=new Js(r.x),$.map.depthTexture=new Ss(r.x,Hn)):($.map=new dn(r.x,r.y),$.map.depthTexture=new di(r.x,r.y,Hn)),$.map.depthTexture.name=Z.name+".shadowMap",$.map.depthTexture.format=Zn,this.type===$i?($.map.depthTexture.compareFunction=Y?Al:wl,$.map.depthTexture.minFilter=Gt,$.map.depthTexture.magFilter=Gt):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ot,$.map.depthTexture.magFilter=Ot);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==r.x||$.map.height!==r.y)&&$.map.setSize(r.x,r.y);let W=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Z.isPointLight!==!0&&$.updateMatrices(Z,b);let se=($.camera.layers.mask&4294967294)!==0?$.camera.layers:b.layers;for(let Q=0;Q<W;Q++){let oe=$.getCamera(Q);if(Z.isPointLight){let H=$.camera,G=$.matrix,ue=Z.distance||H.far;ue!==H.far&&(H.far=ue,H.updateProjectionMatrix()),Ys.setFromMatrixPosition(Z.matrixWorld),H.position.copy(Ys),Fl.copy(H.position),Fl.add(ex[Q]),H.up.copy(tx[Q]),H.lookAt(Fl),H.updateMatrixWorld(),G.makeTranslation(-Ys.x,-Ys.y,-Ys.z),uf.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),$._frustum.setFromProjectionMatrix(uf,H.coordinateSystem,H.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Q),i.clear();else{Q===0&&(i.setRenderTarget($.map),i.clear());let H=$.getViewport(Q);o.set(s.x*H.x,s.y*H.y,s.x*H.z,s.y*H.w),ae.viewport(o)}n=$.getFrustum(Q),g(p,b,oe,Z,se,this.type)}$.isPointLightShadow!==!0&&this.type===zr&&M($,b),$.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(D,I,K)};function M(E,p){let b=e.update(A);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new dn(r.x,r.y,{format:Fi,type:bn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(p,null,b,h,A,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(p,null,b,d,A,null)}function T(E,p,b,D){let I=null,K=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(K!==void 0)I=K;else if(I=b.isPointLight===!0?a:c,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let ae=I.uuid,ne=p.uuid,ce=l[ae];ce===void 0&&(ce={},l[ae]=ce);let B=ce[ne];B===void 0&&(B=I.clone(),ce[ne]=B,p.addEventListener("dispose",N)),I=B}if(I.visible=p.visible,I.wireframe=p.wireframe,D===zr?I.side=p.shadowSide!==null?p.shadowSide:p.side:I.side=p.shadowSide!==null?p.shadowSide:f[p.side],I.alphaMap=p.alphaMap,I.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,I.map=p.map,I.clipShadows=p.clipShadows,I.clippingPlanes=p.clippingPlanes,I.clipIntersection=p.clipIntersection,I.displacementMap=p.displacementMap,I.displacementScale=p.displacementScale,I.displacementBias=p.displacementBias,I.wireframeLinewidth=p.wireframeLinewidth,I.linewidth=p.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let ae=i.properties.get(I);ae.light=b}return I}function g(E,p,b,D,I,K){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&K===zr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let ce=e.update(E),B=E.material;if(Array.isArray(B)){let Z=ce.groups;for(let $=0,F=Z.length;$<F;$++){let Y=Z[$],W=B[Y.materialIndex];if(W&&W.visible){let se=T(E,W,D,K);E.onBeforeShadow(i,E,p,b,ce,se,Y),i.renderBufferDirect(b,null,ce,se,E,Y),E.onAfterShadow(i,E,p,b,ce,se,Y)}}}else if(B.visible){let Z=T(E,B,D,K);E.onBeforeShadow(i,E,p,b,ce,Z,null),i.renderBufferDirect(b,null,ce,Z,E,null),E.onAfterShadow(i,E,p,b,ce,Z,null)}}let ne=E.children;for(let ce=0,B=ne.length;ce<B;ce++)g(ne[ce],p,b,D,I,K)}function N(E){E.target.removeEventListener("dispose",N);for(let b in l){let D=l[b],I=E.target.uuid;I in D&&(D[I].dispose(),delete D[I])}}}function ix(i,e){function t(){let re=!1,Te=new At,Ie=null,Fe=new At(0,0,0,0);return{setMask:function(Oe){Ie!==Oe&&!re&&(i.colorMask(Oe,Oe,Oe,Oe),Ie=Oe)},setLocked:function(Oe){re=Oe},setClear:function(Oe,He,je,Le,ct){ct===!0&&(Oe*=Le,He*=Le,je*=Le),Te.set(Oe,He,je,Le),Fe.equals(Te)===!1&&(i.clearColor(Oe,He,je,Le),Fe.copy(Te))},reset:function(){re=!1,Ie=null,Fe.set(-1,0,0,0)}}}function n(){let re=!1,Te=!1,Ie=null,Fe=null,Oe=null;return{setReversed:function(He){if(Te!==He){let je=e.get("EXT_clip_control");He?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),Te=He;let Le=Oe;Oe=null,this.setClear(Le)}},getReversed:function(){return Te},setTest:function(He){He?z(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(He){Ie!==He&&!re&&(i.depthMask(He),Ie=He)},setFunc:function(He){if(Te&&(He=Nh[He]),Fe!==He){switch(He){case Oo:i.depthFunc(i.NEVER);break;case zo:i.depthFunc(i.ALWAYS);break;case Go:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case ko:i.depthFunc(i.EQUAL);break;case Vo:i.depthFunc(i.GEQUAL);break;case Ho:i.depthFunc(i.GREATER);break;case Wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=He}},setLocked:function(He){re=He},setClear:function(He){Oe!==He&&(Oe=He,Te&&(He=1-He),i.clearDepth(He))},reset:function(){re=!1,Ie=null,Fe=null,Oe=null,Te=!1}}}function r(){let re=!1,Te=null,Ie=null,Fe=null,Oe=null,He=null,je=null,Le=null,ct=null;return{setTest:function(Ve){re||(Ve?z(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(Ve){Te!==Ve&&!re&&(i.stencilMask(Ve),Te=Ve)},setFunc:function(Ve,Be,tt){(Ie!==Ve||Fe!==Be||Oe!==tt)&&(i.stencilFunc(Ve,Be,tt),Ie=Ve,Fe=Be,Oe=tt)},setOp:function(Ve,Be,tt){(He!==Ve||je!==Be||Le!==tt)&&(i.stencilOp(Ve,Be,tt),He=Ve,je=Be,Le=tt)},setLocked:function(Ve){re=Ve},setClear:function(Ve){ct!==Ve&&(i.clearStencil(Ve),ct=Ve)},reset:function(){re=!1,Te=null,Ie=null,Fe=null,Oe=null,He=null,je=null,Le=null,ct=null}}}let s=new t,o=new n,c=new r,a={},l=new WeakMap,u={},f={},h={},d=new WeakMap,v=[],A=null,x=!1,m=null,M=null,T=null,g=null,N=null,E=null,p=null,b=new qe(0,0,0),D=0,I=!1,K=null,ae=null,ne=null,ce=null,B=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,F=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(Y)[1]),$=F>=1):Y.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),$=F>=2);let W=null,se={},Q=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),H=new At().fromArray(Q),G=new At().fromArray(oe);function ue(re,Te,Ie,Fe){let Oe=new Uint8Array(4),He=i.createTexture();i.bindTexture(re,He),i.texParameteri(re,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(re,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<Ie;je++)re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,Oe):i.texImage2D(Te+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Oe);return He}let ve={};ve[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),c.setClear(0),z(i.DEPTH_TEST),o.setFunc(br),he(!1),_(sl),z(i.CULL_FACE),O(mi);function z(re){u[re]!==!0&&(i.enable(re),u[re]=!0)}function te(re){u[re]!==!1&&(i.disable(re),u[re]=!1)}function le(re,Te){return re===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Te&&h[i.READ_FRAMEBUFFER]===Te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Te),h[i.DRAW_FRAMEBUFFER]=Te,h[i.READ_FRAMEBUFFER]=Te,!0):h[re]===Te?!1:(i.bindFramebuffer(re,Te),h[re]=Te,!0)}function w(re){return re===i.FRAMEBUFFER&&(re=i.DRAW_FRAMEBUFFER),h[re]||null}function k(re,Te){let Ie=v,Fe=!1;if(re){Ie=d.get(Te),Ie===void 0&&(Ie=[],d.set(Te,Ie));let Oe=re.textures;if(Ie.length!==Oe.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let He=0,je=Oe.length;He<je;He++)Ie[He]=i.COLOR_ATTACHMENT0+He;Ie.length=Oe.length,Fe=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(Ie)}function J(re){return A!==re?(i.useProgram(re),A=re,!0):!1}let L={[Qi]:i.FUNC_ADD,[nh]:i.FUNC_SUBTRACT,[ih]:i.FUNC_REVERSE_SUBTRACT};L[rh]=i.MIN,L[sh]=i.MAX;let q={[oh]:i.ZERO,[ah]:i.ONE,[ch]:i.SRC_COLOR,[cl]:i.SRC_ALPHA,[ph]:i.SRC_ALPHA_SATURATE,[fh]:i.DST_COLOR,[uh]:i.DST_ALPHA,[lh]:i.ONE_MINUS_SRC_COLOR,[ll]:i.ONE_MINUS_SRC_ALPHA,[dh]:i.ONE_MINUS_DST_COLOR,[hh]:i.ONE_MINUS_DST_ALPHA,[mh]:i.CONSTANT_COLOR,[gh]:i.ONE_MINUS_CONSTANT_COLOR,[xh]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function O(re,Te,Ie,Fe,Oe,He,je,Le,ct,Ve){if(re===mi){x===!0&&(te(i.BLEND),x=!1);return}if(x===!1&&(z(i.BLEND),x=!0),re!==th){if(re!==m||Ve!==I){if((M!==Qi||N!==Qi)&&(i.blendEquation(i.FUNC_ADD),M=Qi,N=Qi),Ve)switch(re){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFunc(i.ONE,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case al:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",re);break}else switch(re){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ol:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case al:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",re);break}T=null,g=null,E=null,p=null,b.set(0,0,0),D=0,m=re,I=Ve}return}Oe=Oe||Te,He=He||Ie,je=je||Fe,(Te!==M||Oe!==N)&&(i.blendEquationSeparate(L[Te],L[Oe]),M=Te,N=Oe),(Ie!==T||Fe!==g||He!==E||je!==p)&&(i.blendFuncSeparate(q[Ie],q[Fe],q[He],q[je]),T=Ie,g=Fe,E=He,p=je),(Le.equals(b)===!1||ct!==D)&&(i.blendColor(Le.r,Le.g,Le.b,ct),b.copy(Le),D=ct),m=re,I=!1}function j(re,Te){re.side===Vt?te(i.CULL_FACE):z(i.CULL_FACE);let Ie=re.side===Xt;Te&&(Ie=!Ie),he(Ie),re.blending===Gr&&re.transparent===!1?O(mi):O(re.blending,re.blendEquation,re.blendSrc,re.blendDst,re.blendEquationAlpha,re.blendSrcAlpha,re.blendDstAlpha,re.blendColor,re.blendAlpha,re.premultipliedAlpha),o.setFunc(re.depthFunc),o.setTest(re.depthTest),o.setMask(re.depthWrite),s.setMask(re.colorWrite);let Fe=re.stencilWrite;c.setTest(Fe),Fe&&(c.setMask(re.stencilWriteMask),c.setFunc(re.stencilFunc,re.stencilRef,re.stencilFuncMask),c.setOp(re.stencilFail,re.stencilZFail,re.stencilZPass)),P(re.polygonOffset,re.polygonOffsetFactor,re.polygonOffsetUnits),re.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(re){K!==re&&(re?i.frontFace(i.CW):i.frontFace(i.CCW),K=re)}function _(re){re!==Qu?(z(i.CULL_FACE),re!==ae&&(re===sl?i.cullFace(i.BACK):re===ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),ae=re}function C(re){re!==ne&&($&&i.lineWidth(re),ne=re)}function P(re,Te,Ie){re?(z(i.POLYGON_OFFSET_FILL),(ce!==Te||B!==Ie)&&(ce=Te,B=Ie,o.getReversed()&&(Te=-Te,Ie=-Ie),i.polygonOffset(Te,Ie))):te(i.POLYGON_OFFSET_FILL)}function V(re){re?z(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function X(re){re===void 0&&(re=i.TEXTURE0+Z-1),W!==re&&(i.activeTexture(re),W=re)}function R(re,Te,Ie){Ie===void 0&&(W===null?Ie=i.TEXTURE0+Z-1:Ie=W);let Fe=se[Ie];Fe===void 0&&(Fe={type:void 0,texture:void 0},se[Ie]=Fe),(Fe.type!==re||Fe.texture!==Te)&&(W!==Ie&&(i.activeTexture(Ie),W=Ie),i.bindTexture(re,Te||ve[re]),Fe.type=re,Fe.texture=Te)}function xe(){let re=se[W];re!==void 0&&re.type!==void 0&&(i.bindTexture(re.type,null),re.type=void 0,re.texture=void 0)}function Ce(){try{i.compressedTexImage2D(...arguments)}catch(re){nt("WebGLState:",re)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(re){nt("WebGLState:",re)}}function ge(){try{i.texSubImage2D(...arguments)}catch(re){nt("WebGLState:",re)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(re){nt("WebGLState:",re)}}function Ee(){try{i.compressedTexSubImage2D(...arguments)}catch(re){nt("WebGLState:",re)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(re){nt("WebGLState:",re)}}function S(){try{i.texStorage2D(...arguments)}catch(re){nt("WebGLState:",re)}}function y(){try{i.texStorage3D(...arguments)}catch(re){nt("WebGLState:",re)}}function ee(){try{i.texImage2D(...arguments)}catch(re){nt("WebGLState:",re)}}function pe(){try{i.texImage3D(...arguments)}catch(re){nt("WebGLState:",re)}}function de(re){return f[re]!==void 0?f[re]:i.getParameter(re)}function Me(re,Te){f[re]!==Te&&(i.pixelStorei(re,Te),f[re]=Te)}function be(re){H.equals(re)===!1&&(i.scissor(re.x,re.y,re.z,re.w),H.copy(re))}function me(re){G.equals(re)===!1&&(i.viewport(re.x,re.y,re.z,re.w),G.copy(re))}function Se(re,Te){let Ie=l.get(Te);Ie===void 0&&(Ie=new WeakMap,l.set(Te,Ie));let Fe=Ie.get(re);Fe===void 0&&(Fe=i.getUniformBlockIndex(Te,re.name),i.uniformBlockBinding(Te,Fe,Fe),Ie.set(re,Fe))}function Ne(re,Te,Ie){let Oe=l.get(Te).get(re);a[Oe]!==Ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,Oe,Ie),a[Oe]=Ie)}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},W=null,se={},h={},a={},d=new WeakMap,v=[],A=null,x=!1,m=null,M=null,T=null,g=null,N=null,E=null,p=null,b=new qe(0,0,0),D=0,I=!1,K=null,ae=null,ne=null,ce=null,B=null,H.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),c.reset()}return{buffers:{color:s,depth:o,stencil:c},enable:z,disable:te,bindFramebuffer:le,getBoundFramebuffer:w,drawBuffers:k,useProgram:J,setBlending:O,setMaterial:j,setFlipSided:he,setCullFace:_,setLineWidth:C,setPolygonOffset:P,setScissorTest:V,activeTexture:X,bindTexture:R,unbindTexture:xe,compressedTexImage2D:Ce,compressedTexImage3D:_e,texImage2D:ee,texImage3D:pe,pixelStorei:Me,getParameter:de,updateUBOMapping:Se,uniformBlockBinding:Ne,texStorage2D:S,texStorage3D:y,texSubImage2D:ge,texSubImage3D:Ae,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:be,viewport:me,reset:ze}}function rx(i,e,t,n,r,s,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,u=new WeakMap,f=new Set,h,d=new WeakMap,v=new Set,A=new FinalizationRegistry(S=>v.delete(S)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,y){return x?new OffscreenCanvas(S,y):Ar("canvas")}function M(S,y,ee){let pe=1,de=De(S);if((de.width>ee||de.height>ee)&&(pe=ee/Math.max(de.width,de.height)),pe<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let Me=Math.floor(pe*de.width),be=Math.floor(pe*de.height);h===void 0&&(h=m(Me,be));let me=y?m(Me,be):h;return me.width=Me,me.height=be,me.getContext("2d").drawImage(S,0,0,Me,be),it("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Me+"x"+be+")."),me}else return"data"in S&&it("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),S;return S}function T(S){return S.type===mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function g(S){i.generateMipmap(S)}function N(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(S,y,ee,pe,de,Me=!1){if(S!==null){if(i[S]!==void 0)return i[S];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let be;pe&&(be=e.get("EXT_texture_norm16"),be||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=y;if(y===i.RED&&(ee===i.FLOAT&&(me=i.R32F),ee===i.HALF_FLOAT&&(me=i.R16F),ee===i.UNSIGNED_BYTE&&(me=i.R8),ee===i.UNSIGNED_SHORT&&be&&(me=be.R16_EXT),ee===i.SHORT&&be&&(me=be.R16_SNORM_EXT)),y===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.R8UI),ee===i.UNSIGNED_SHORT&&(me=i.R16UI),ee===i.UNSIGNED_INT&&(me=i.R32UI),ee===i.BYTE&&(me=i.R8I),ee===i.SHORT&&(me=i.R16I),ee===i.INT&&(me=i.R32I)),y===i.RG&&(ee===i.FLOAT&&(me=i.RG32F),ee===i.HALF_FLOAT&&(me=i.RG16F),ee===i.UNSIGNED_BYTE&&(me=i.RG8),ee===i.UNSIGNED_SHORT&&be&&(me=be.RG16_EXT),ee===i.SHORT&&be&&(me=be.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.RG8UI),ee===i.UNSIGNED_SHORT&&(me=i.RG16UI),ee===i.UNSIGNED_INT&&(me=i.RG32UI),ee===i.BYTE&&(me=i.RG8I),ee===i.SHORT&&(me=i.RG16I),ee===i.INT&&(me=i.RG32I)),y===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(me=i.RGB16UI),ee===i.UNSIGNED_INT&&(me=i.RGB32UI),ee===i.BYTE&&(me=i.RGB8I),ee===i.SHORT&&(me=i.RGB16I),ee===i.INT&&(me=i.RGB32I)),y===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),ee===i.UNSIGNED_INT&&(me=i.RGBA32UI),ee===i.BYTE&&(me=i.RGBA8I),ee===i.SHORT&&(me=i.RGBA16I),ee===i.INT&&(me=i.RGBA32I)),y===i.RGB&&(ee===i.UNSIGNED_SHORT&&be&&(me=be.RGB16_EXT),ee===i.SHORT&&be&&(me=be.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(me=i.R11F_G11F_B10F)),y===i.RGBA){let Se=Me?ps:pt.getTransfer(de);ee===i.FLOAT&&(me=i.RGBA32F),ee===i.HALF_FLOAT&&(me=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(me=Se===St?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&be&&(me=be.RGBA16_EXT),ee===i.SHORT&&be&&(me=be.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function p(S,y){let ee;return S?y===null||y===Hn||y===ji?ee=i.DEPTH24_STENCIL8:y===mn?ee=i.DEPTH32F_STENCIL8:y===kr&&(ee=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Hn||y===ji?ee=i.DEPTH_COMPONENT24:y===mn?ee=i.DEPTH_COMPONENT32F:y===kr&&(ee=i.DEPTH_COMPONENT16),ee}function b(S,y){return T(S)===!0||S.isFramebufferTexture&&S.minFilter!==Ot&&S.minFilter!==Gt?Math.log2(Math.max(y.width,y.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?y.mipmaps.length:1}function D(S){let y=new WeakRef(S);n.get(S).__ref=y,v.add(y),A.register(S,y,y)}function I(S){let y=n.get(S).__ref;y!==void 0&&(v.delete(y),A.unregister(y))}function K(S){ne(S.target)}function ae(S){ce(S.target)}function ne(S){S.removeEventListener("dispose",K),I(S),Z(S),S.isVideoTexture&&u.delete(S),S.isHTMLTexture&&f.delete(S)}function ce(S){S.removeEventListener("dispose",ae),I(S),F(S)}function B(){for(let S of v){let y=S.deref();y!==void 0&&(y.isRenderTarget===!0?ce(y):ne(y))}v.clear(),f.clear()}function Z(S){let y=n.get(S);if(y.__webglInit===void 0)return;let ee=S.source,pe=d.get(ee);if(pe){let de=pe[y.__cacheKey];de.usedTimes--,de.usedTimes===0&&$(S),Object.keys(pe).length===0&&d.delete(ee)}n.remove(S)}function $(S){let y=n.get(S);i.deleteTexture(y.__webglTexture);let ee=S.source,pe=d.get(ee);delete pe[y.__cacheKey],o.memory.textures--}function F(S){let y=n.get(S);y.__depthDisposeCallback&&y.__depthDisposeCallback();let ee=S.depthTexture;if(ee&&ee.renderTarget===S&&ne(ee),S.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(y.__webglFramebuffer[de]))for(let Me=0;Me<y.__webglFramebuffer[de].length;Me++)i.deleteFramebuffer(y.__webglFramebuffer[de][Me]);else i.deleteFramebuffer(y.__webglFramebuffer[de]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[de])}else{if(Array.isArray(y.__webglFramebuffer))for(let de=0;de<y.__webglFramebuffer.length;de++)i.deleteFramebuffer(y.__webglFramebuffer[de]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let de=0;de<y.__webglColorRenderbuffer.length;de++)y.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[de]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let pe=S.textures;for(let de=0,Me=pe.length;de<Me;de++){let be=n.get(pe[de]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove(pe[de])}n.remove(S)}let Y=0;function W(){Y=0}function se(){return Y}function Q(S){Y=S}function oe(){let S=Y;return S>=r.maxTextures&&it("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+r.maxTextures),Y+=1,S}function H(S){let y=[];return y.push(S.wrapS),y.push(S.wrapT),y.push(S.wrapR||0),y.push(S.magFilter),y.push(S.minFilter),y.push(S.anisotropy),y.push(S.internalFormat),y.push(S.format),y.push(S.type),y.push(S.generateMipmaps),y.push(S.mipmapsAutoUpdate),y.push(S.premultiplyAlpha),y.push(S.flipY),y.push(S.unpackAlignment),y.push(S.colorSpace),y.join()}function G(S,y){let ee=n.get(S);if(S.isVideoTexture&&Ae(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&ee.__version!==S.version){let pe=S.image;if(pe===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{O(ee,S,y);return}}else S.isExternalTexture&&(ee.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+y)}function ue(S,y){let ee=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&ee.__version!==S.version){O(ee,S,y);return}else S.isExternalTexture&&(ee.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+y)}function ve(S,y){let ee=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&ee.__version!==S.version){O(ee,S,y);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+y)}function z(S,y){let ee=n.get(S);if(S.version>0&&ee.__version!==S.version){j(ee,S,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+y)}let te={[jt]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[Wt]:i.MIRRORED_REPEAT},le={[Ot]:i.NEAREST,[_a]:i.NEAREST_MIPMAP_NEAREST,[xl]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[Mh]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},w={[Ah]:i.NEVER,[Tl]:i.ALWAYS,[Th]:i.LESS,[wl]:i.LEQUAL,[Eh]:i.EQUAL,[Al]:i.GEQUAL,[Rh]:i.GREATER,[Ch]:i.NOTEQUAL};function k(S,y){let ee=y.magFilter,pe=y.minFilter;if(y.type===mn&&y.format!==Zn&&y.format!==jn&&e.has("OES_texture_float_linear")===!1&&((ee!==Ot||pe!==Ot&&pe!==_a)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=Ot,pe=pe!==Ot&&pe!==Gt&&y.mipmaps.length>0?_a:Ot),i.texParameteri(S,i.TEXTURE_WRAP_S,te[y.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,te[y.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,te[y.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,le[ee]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,le[pe]),y.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,w[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ot||y.minFilter!==xl&&y.minFilter!==vi||y.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function J(S,y){let ee=!1;S.__webglInit===void 0&&(S.__webglInit=!0,y.addEventListener("dispose",K),D(y));let pe=y.source,de=d.get(pe);de===void 0&&(de={},d.set(pe,de));let Me=H(y);if(Me!==S.__cacheKey){de[Me]===void 0&&(de[Me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),de[Me].usedTimes++;let be=de[S.__cacheKey];be!==void 0&&(de[S.__cacheKey].usedTimes--,be.usedTimes===0&&$(y)),S.__cacheKey=Me,S.__webglTexture=de[Me].texture}return ee}function L(S,y,ee){return Math.floor(Math.floor(S/ee)/y)}function q(S,y,ee,pe){let Me=S.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,ee,pe,y.data);else{Me.sort((ze,re)=>ze.start-re.start);let be=0;for(let ze=1;ze<Me.length;ze++){let re=Me[be],Te=Me[ze],Ie=re.start+re.count,Fe=L(Te.start,y.width,4),Oe=L(re.start,y.width,4);Te.start<=Ie+1&&Fe===Oe&&L(Te.start+Te.count-1,y.width,4)===Fe?re.count=Math.max(re.count,Te.start+Te.count-re.start):(++be,Me[be]=Te)}Me.length=be+1;let me=t.getParameter(i.UNPACK_ROW_LENGTH),Se=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ze=0,re=Me.length;ze<re;ze++){let Te=Me[ze],Ie=Math.floor(Te.start/4),Fe=Math.ceil(Te.count/4),Oe=Ie%y.width,He=Math.floor(Ie/y.width),je=Fe,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,Oe,He,je,Le,ee,pe,y.data)}S.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,me),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function O(S,y,ee){let pe=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(pe=i.TEXTURE_3D);let de=J(S,y),Me=y.source;t.bindTexture(pe,S.__webglTexture,i.TEXTURE0+ee);let be=n.get(Me);if(Me.version!==be.__version||de===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let Le=pt.getPrimaries(pt.workingColorSpace),ct=y.colorSpace===Nt?null:pt.getPrimaries(y.colorSpace),Ve=y.colorSpace===Nt||Le===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let Se=M(y.image,!1,r.maxTextureSize);Se=Ee(y,Se);let Ne=s.convert(y.format,y.colorSpace),ze=s.convert(y.type),re=E(y.internalFormat,Ne,ze,y.normalized,y.colorSpace,y.isVideoTexture);k(pe,y);let Te,Ie=y.mipmaps,Fe=y.isVideoTexture!==!0,Oe=be.__version===void 0||de===!0,He=Me.dataReady,je=b(y,Se);if(y.isDepthTexture)re=p(y.format===jn,y.type),Oe&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,re,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,re,Se.width,Se.height,0,Ne,ze,null));else if(y.isDataTexture)if(Ie.length>0){Fe&&Oe&&t.texStorage2D(i.TEXTURE_2D,je,re,Ie[0].width,Ie[0].height);for(let Le=0,ct=Ie.length;Le<ct;Le++)Te=Ie[Le],Fe?He&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,ze,Te.data):t.texImage2D(i.TEXTURE_2D,Le,re,Te.width,Te.height,0,Ne,ze,Te.data);y.generateMipmaps=!1}else Fe?(Oe&&t.texStorage2D(i.TEXTURE_2D,je,re,Se.width,Se.height),He&&q(y,Se,Ne,ze)):t.texImage2D(i.TEXTURE_2D,0,re,Se.width,Se.height,0,Ne,ze,Se.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Fe&&Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,re,Ie[0].width,Ie[0].height,Se.depth);for(let Le=0,ct=Ie.length;Le<ct;Le++)if(Te=Ie[Le],y.format!==wn)if(Ne!==null)if(Fe){if(He)if(y.layerUpdates.size>0){let Ve=Nl(Te.width,Te.height,y.format,y.type);for(let Be of y.layerUpdates){let tt=Te.data.subarray(Be*Ve/Te.data.BYTES_PER_ELEMENT,(Be+1)*Ve/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,Be,Te.width,Te.height,1,Ne,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Te.width,Te.height,Se.depth,Ne,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,re,Te.width,Te.height,Se.depth,0,Te.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Te.width,Te.height,Se.depth,Ne,ze,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,re,Te.width,Te.height,Se.depth,0,Ne,ze,Te.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Fe&&Oe&&t.texStorage2D(i.TEXTURE_2D,je,re,Ie[0].width,Ie[0].height);for(let Le=0,ct=Ie.length;Le<ct;Le++)Te=Ie[Le],y.format!==wn?Ne!==null?Fe?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,re,Te.width,Te.height,0,Te.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?He&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,ze,Te.data):t.texImage2D(i.TEXTURE_2D,Le,re,Te.width,Te.height,0,Ne,ze,Te.data)}else if(y.isDataArrayTexture)if(Fe){if(Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,re,Se.width,Se.height,Se.depth),He)if(y.layerUpdates.size>0){let Le=Nl(Se.width,Se.height,y.format,y.type);for(let ct of y.layerUpdates){let Ve=Se.data.subarray(ct*Le/Se.data.BYTES_PER_ELEMENT,(ct+1)*Le/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,Se.width,Se.height,1,Ne,ze,Ve)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ne,ze,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,Se.width,Se.height,Se.depth,0,Ne,ze,Se.data);else if(y.isData3DTexture)Fe?(Oe&&t.texStorage3D(i.TEXTURE_3D,je,re,Se.width,Se.height,Se.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ne,ze,Se.data)):t.texImage3D(i.TEXTURE_3D,0,re,Se.width,Se.height,Se.depth,0,Ne,ze,Se.data);else if(y.isFramebufferTexture){if(Oe)if(Fe)t.texStorage2D(i.TEXTURE_2D,je,re,Se.width,Se.height);else{let Le=Se.width,ct=Se.height;for(let Ve=0;Ve<je;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,re,Le,ct,0,Ne,ze,null),Le>>=1,ct>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Le=i.canvas;if(Le.getAttribute("content")!=="drawable"&&Le.setAttribute("content","drawable"),Se.hasAttribute("drawable")||Se.setAttribute("drawable",""),Se.parentNode!==Le){Le.appendChild(Se),f.add(y),Le.onpaint=tt=>{let It=tt.changedElements;for(let Yt of f)It.includes(Yt.image)&&(Yt.needsUpdate=!0)},Le.requestPaint();return}let ct;try{ct=Le.getElementImageDefaultSize(Se)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;Le.requestPaint();return}let Ve=Math.ceil(ct.width),Be=Math.ceil(ct.height);if(Ve===0||Be===0)return;(Oe||S.__width!==Ve||S.__height!==Be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ve,Be,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=Ve,S.__height=Be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Se,{width:Ve,height:Be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(Fe&&Oe){let Le=De(Ie[0]);t.texStorage2D(i.TEXTURE_2D,je,re,Le.width,Le.height)}for(let Le=0,ct=Ie.length;Le<ct;Le++)Te=Ie[Le],Fe?He&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Ne,ze,Te):t.texImage2D(i.TEXTURE_2D,Le,re,Ne,ze,Te);y.generateMipmaps=!1}else if(Fe){if(Oe){let Le=De(Se);t.texStorage2D(i.TEXTURE_2D,je,re,Le.width,Le.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,ze,Se)}else t.texImage2D(i.TEXTURE_2D,0,re,Ne,ze,Se);T(y)&&y.mipmapsAutoUpdate===!0&&g(pe),be.__version=Me.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function j(S,y,ee){if(y.image.length!==6)return;let pe=J(S,y),de=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+ee);let Me=n.get(de);if(de.version!==Me.__version||pe===!0){t.activeTexture(i.TEXTURE0+ee);let be=pt.getPrimaries(pt.workingColorSpace),me=y.colorSpace===Nt?null:pt.getPrimaries(y.colorSpace),Se=y.colorSpace===Nt||be===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ne=y.isCompressedTexture||y.image[0].isCompressedTexture,ze=y.image[0]&&y.image[0].isDataTexture,re=[];for(let Be=0;Be<6;Be++)!Ne&&!ze?re[Be]=M(y.image[Be],!0,r.maxCubemapSize):re[Be]=ze?y.image[Be].image:y.image[Be],re[Be]=Ee(y,re[Be]);let Te=re[0],Ie=s.convert(y.format,y.colorSpace),Fe=s.convert(y.type),Oe=E(y.internalFormat,Ie,Fe,y.normalized,y.colorSpace),He=y.isVideoTexture!==!0,je=Me.__version===void 0||pe===!0,Le=de.dataReady,ct=b(y,Te);k(i.TEXTURE_CUBE_MAP,y);let Ve;if(y.isDepthTexture){if(Oe=p(y.format===jn,y.type),je)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Oe,Te.width,Te.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Oe,Te.width,Te.height,0,Ie,Fe,null)}else if(Ne){He&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Oe,Te.width,Te.height);for(let Be=0;Be<6;Be++){Ve=re[Be].mipmaps;for(let tt=0;tt<Ve.length;tt++){let It=Ve[tt];y.format!==wn?Ie!==null?He?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt,0,0,It.width,It.height,Ie,It.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt,Oe,It.width,It.height,0,It.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt,0,0,It.width,It.height,Ie,Fe,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt,Oe,It.width,It.height,0,Ie,Fe,It.data)}}}else{if(Ve=y.mipmaps,He&&je){Ve.length>0&&ct++;let Be=De(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Oe,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(ze){He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,re[Be].width,re[Be].height,Ie,Fe,re[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Oe,re[Be].width,re[Be].height,0,Ie,Fe,re[Be].data);for(let tt=0;tt<Ve.length;tt++){let Yt=Ve[tt].image[Be].image;He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt+1,0,0,Yt.width,Yt.height,Ie,Fe,Yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt+1,Oe,Yt.width,Yt.height,0,Ie,Fe,Yt.data)}}else{He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ie,Fe,re[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Oe,Ie,Fe,re[Be]);for(let tt=0;tt<Ve.length;tt++){let It=Ve[tt];He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt+1,0,0,Ie,Fe,It.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt+1,Oe,Ie,Fe,It.image[Be])}}}T(y)&&y.mipmapsAutoUpdate===!0&&g(i.TEXTURE_CUBE_MAP),Me.__version=de.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function he(S,y,ee,pe,de,Me){let be=s.convert(ee.format,ee.colorSpace),me=s.convert(ee.type),Se=E(ee.internalFormat,be,me,ee.normalized,ee.colorSpace),Ne=n.get(y),ze=n.get(ee);if(ze.__renderTarget=y,!Ne.__hasExternalTextures){let re=Math.max(1,y.width>>Me),Te=Math.max(1,y.height>>Me);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,Me,Se,re,Te,y.depth,0,be,me,null):t.texImage2D(de,Me,Se,re,Te,0,be,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),ge(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,de,ze.__webglTexture,0,_e(y)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,de,ze.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _(S,y,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,S),y.depthBuffer){let pe=y.depthTexture,de=pe&&pe.isDepthTexture?pe.type:null,Me=p(y.stencilBuffer,de),be=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(y),Me,y.width,y.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(y),Me,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Me,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,S)}else{let pe=y.textures;for(let de=0;de<pe.length;de++){let Me=pe[de],be=s.convert(Me.format,Me.colorSpace),me=s.convert(Me.type),Se=E(Me.internalFormat,be,me,Me.normalized,Me.colorSpace);ge(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(y),Se,y.width,y.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(y),Se,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Se,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function C(S,y,ee){let pe=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(y.depthTexture);de.__renderTarget=y;let Me=pe?y.depthTexture.image[0]:y.depthTexture.image;(!de.__webglTexture||Me.width!==y.width||Me.height!==y.height)&&(Me.width=y.width,Me.height=y.height,y.depthTexture.needsUpdate=!0),pe?z(y.depthTexture,0):G(y.depthTexture,0);let be=de.__webglTexture,me=_e(y),Se=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,Ne=y.depthTexture.format===jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Zn)ge(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,Se,be,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,Se,be,0);else if(y.depthTexture.format===jn)ge(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,Se,be,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,Se,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function P(S){let y=n.get(S),ee=S.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==S.depthTexture){let pe=S.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),pe){let de=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,pe.removeEventListener("dispose",de)};pe.addEventListener("dispose",de),y.__depthDisposeCallback=de}y.__boundDepthTexture=pe}if(S.depthTexture&&!y.__autoAllocateDepthBuffer)if(ee)for(let pe=0;pe<6;pe++)C(y.__webglFramebuffer[pe],S,pe);else S.texture.mipmaps.length>0?C(y.__webglFramebuffer[0],S,0):C(y.__webglFramebuffer,S,0);else if(ee){y.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[pe]),y.__webglDepthbuffer[pe]===void 0)y.__webglDepthbuffer[pe]=i.createRenderbuffer(),_(y.__webglDepthbuffer[pe],S,!1);else{let de=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=y.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Me)}}else if(S.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),_(y.__webglDepthbuffer,S,!1);else{let de=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function V(S,y,ee){let pe=n.get(S);y!==void 0&&he(pe.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&P(S)}function X(S){let y=S.texture,ee=n.get(S),pe=n.get(y);S.addEventListener("dispose",ae),D(S);let de=S.textures,Me=S.isWebGLCubeRenderTarget===!0,be=de.length>1;if(be||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=y.version,o.memory.textures++),Me){ee.__webglFramebuffer=[];for(let me=0;me<6;me++)if(y.mipmaps.length>0){ee.__webglFramebuffer[me]=[];for(let Se=0;Se<y.mipmaps.length;Se++)ee.__webglFramebuffer[me][Se]=i.createFramebuffer()}else ee.__webglFramebuffer[me]=i.createFramebuffer()}else{if(y.mipmaps.length>0){ee.__webglFramebuffer=[];for(let me=0;me<y.mipmaps.length;me++)ee.__webglFramebuffer[me]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(be)for(let me=0,Se=de.length;me<Se;me++){let Ne=n.get(de[me]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&ge(S)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let me=0;me<de.length;me++){let Se=de[me];ee.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[me]);let Ne=s.convert(Se.format,Se.colorSpace),ze=s.convert(Se.type),re=E(Se.internalFormat,Ne,ze,Se.normalized,Se.colorSpace,S.isXRRenderTarget===!0),Te=_e(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,re,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ee.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),_(ee.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),k(i.TEXTURE_CUBE_MAP,y);for(let me=0;me<6;me++)if(y.mipmaps.length>0)for(let Se=0;Se<y.mipmaps.length;Se++)he(ee.__webglFramebuffer[me][Se],S,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Se);else he(ee.__webglFramebuffer[me],S,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);T(y)?g(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(be){for(let me=0,Se=de.length;me<Se;me++){let Ne=de[me],ze=n.get(Ne),re=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(re=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,ze.__webglTexture),k(re,Ne),he(ee.__webglFramebuffer,S,Ne,i.COLOR_ATTACHMENT0+me,re,0),T(Ne)&&g(re)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(me=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,pe.__webglTexture),k(me,y),y.mipmaps.length>0)for(let Se=0;Se<y.mipmaps.length;Se++)he(ee.__webglFramebuffer[Se],S,y,i.COLOR_ATTACHMENT0,me,Se);else he(ee.__webglFramebuffer,S,y,i.COLOR_ATTACHMENT0,me,0);T(y)?g(me):y.mipmaps.length>0&&i.texParameteri(me,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}S.depthBuffer&&P(S)}function R(S){let y=S.textures;for(let ee=0,pe=y.length;ee<pe;ee++){let de=y[ee];if(T(de)&&de.mipmapsAutoUpdate===!0){let Me=N(S),be=n.get(de).__webglTexture;t.bindTexture(Me,be),g(Me),t.unbindTexture()}}}let xe=[];function Ce(S){if(S.samples>0){if(ge(S)===!1){let y=S.textures,ee=S.width,pe=S.height,de=i.COLOR_BUFFER_BIT,Me=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(S),me=y.length>1;if(me)for(let Ne=0;Ne<y.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ne=0;Ne<y.length;Ne++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Ne]);let ze=n.get(y[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,ee,pe,0,0,ee,pe,de,i.NEAREST),a===!0&&(xe.length=0,xe.push(i.COLOR_ATTACHMENT0+Ne),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&xe.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Ne=0;Ne<y.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,be.__webglColorRenderbuffer[Ne]);let ze=n.get(y[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&a){let y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function _e(S){return Math.min(r.maxSamples,S.samples)}function ge(S){let y=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ae(S){let y=o.render.frame;u.get(S)!==y&&(u.set(S,y),S.update())}function Ee(S,y){let ee=S.colorSpace,pe=S.format,de=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||ee!==ds&&ee!==Nt&&(pt.getTransfer(ee)===St?(pe!==wn||de!==nn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",ee)),y}function De(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=oe,this.resetTextureUnits=W,this.getTextureUnits=se,this.setTextureUnits=Q,this.setTexture2D=G,this.setTexture2DArray=ue,this.setTexture3D=ve,this.setTextureCube=z,this.rebindTextures=V,this.setupRenderTarget=X,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=P,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ge,this.dispose=B}function sx(i,e){function t(n,r=Nt){let s,o=pt.getTransfer(r);if(n===nn)return i.UNSIGNED_BYTE;if(n===Ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ml)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vl)return i.BYTE;if(n===_l)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===ya)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===Sl)return i.ALPHA;if(n===bl)return i.RGB;if(n===wn)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===jn)return i.DEPTH_STENCIL;if(n===Vr)return i.RED;if(n===ba)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===wa)return i.RG_INTEGER;if(n===Aa)return i.RGBA_INTEGER;if(n===Gs||n===ks||n===Vs||n===Hs)if(o===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Gs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Gs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ks)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ta||n===Ea||n===Ra||n===Ca)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ta)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ea)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===Ia||n===La||n===Da||n===Na||n===Ws||n===Ua)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Pa||n===Ia)return o===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===La)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Da)return s.COMPRESSED_R11_EAC;if(n===Na)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ws)return s.COMPRESSED_RG11_EAC;if(n===Ua)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fa||n===Ba||n===Oa||n===za||n===Ga||n===ka||n===Va||n===Ha||n===Wa||n===qa||n===Xa||n===Ya||n===Za||n===Ja)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Fa)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ba)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oa)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ga)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ka)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Va)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ha)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qa)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xa)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ka||n===$a||n===Qa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ka)return o===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$a)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ja||n===ec||n===qs||n===tc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ja)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qs)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ax=`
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

}`,Wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new en({vertexShader:ox,fragmentShader:ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ql=class extends Jn{constructor(e,t){super();let n=this,r=null,s=1,o=null,c="local-floor",a=1,l=null,u=null,f=null,h=null,d=null,v=null,A=typeof XRWebGLBinding<"u",x=new Wl,m={},M=t.getContextAttributes(),T=null,g=null,N=[],E=[],p=new Pe,b=null,D=null,I=new fn;I.viewport=new At;let K=new fn;K.viewport=new At;let ae=[I,K],ne=new xa,ce=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let G=N[H];return G===void 0&&(G=new Cr,N[H]=G),G.getTargetRaySpace()},this.getControllerGrip=function(H){let G=N[H];return G===void 0&&(G=new Cr,N[H]=G),G.getGripSpace()},this.getHand=function(H){let G=N[H];return G===void 0&&(G=new Cr,N[H]=G),G.getHandSpace()};function Z(H){let G=E.indexOf(H.inputSource);if(G===-1)return;let ue=N[G];ue!==void 0&&(ue.update(H.inputSource,H.frame,l||o),ue.dispatchEvent({type:H.type,data:H.inputSource}))}function $(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",F);for(let H=0;H<N.length;H++){let G=E[H];G!==null&&(E[H]=null,N[H].disconnect(G))}ce=null,B=null,x.reset();for(let H in m)delete m[H];if(e.setRenderTarget(T),d=null,h=null,f=null,r=null,g=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(p.width,p.height,!1),D!==null){let H=D.camera;H.fov=D.fov,H.zoom=D.zoom,H.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){c=H,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&A&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",$),r.addEventListener("inputsourceschange",F),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(p),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,ve=null,z=null;M.depth&&(z=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=M.stencil?jn:Zn,ve=M.stencil?ji:Hn);let te={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(te),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),g=new dn(h.textureWidth,h.textureHeight,{format:wn,type:nn,depthTexture:new di(h.textureWidth,h.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ue={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new dn(d.framebufferWidth,d.framebufferHeight,{format:wn,type:nn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await r.requestReferenceSpace(c),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(H){for(let G=0;G<H.removed.length;G++){let ue=H.removed[G],ve=E.indexOf(ue);ve>=0&&(E[ve]=null,N[ve].disconnect(ue))}for(let G=0;G<H.added.length;G++){let ue=H.added[G],ve=E.indexOf(ue);if(ve===-1){for(let te=0;te<N.length;te++)if(te>=E.length){E.push(ue),ve=te;break}else if(E[te]===null){E[te]=ue,ve=te;break}if(ve===-1)break}let z=N[ve];z&&z.connect(ue)}}function Y(H,G){G===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(G.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let G=H.near,ue=H.far;x.texture!==null&&(x.depthNear>0&&(G=x.depthNear),x.depthFar>0&&(ue=x.depthFar)),ne.near=K.near=I.near=G,ne.far=K.far=I.far=ue,(ce!==ne.near||B!==ne.far)&&(r.updateRenderState({depthNear:ne.near,depthFar:ne.far}),ce=ne.near,B=ne.far),ne.layers.mask=H.layers.mask|6,I.layers.mask=ne.layers.mask&-5,K.layers.mask=ne.layers.mask&-3;let ve=H.parent,z=ne.cameras;Y(ne,ve);for(let te=0;te<z.length;te++)Y(z[te],ve);ne.projectionMatrix.copy(I.projectionMatrix),ne.projectionMatrixInverse.copy(I.projectionMatrixInverse),D===null&&H.isPerspectiveCamera&&(D={camera:H,fov:H.fov,zoom:H.zoom}),W(H,ne,ve)};function W(H,G,ue){ue===null?H.matrix.copy(G.matrixWorld):(H.matrix.copy(ue.matrixWorld),H.matrix.invert(),H.matrix.multiply(G.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(G.projectionMatrix),H.projectionMatrixInverse.copy(G.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Xo*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return ne},this.getFoveation=function(){if(!(h===null&&d===null))return a},this.setFoveation=function(H){a=H,h!==null&&(h.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(ne)},this.getCameraTexture=function(H){return m[H]};let se=null;function Q(H,G){if(u=G.getViewerPose(l||o),v=G,u!==null){let ue=u.views;d!==null&&(e.setRenderTargetFramebuffer(g,d.framebuffer),e.setRenderTarget(g));let ve=!1;ue.length!==ne.cameras.length&&(ne.cameras.length=0,ve=!0);for(let w=0;w<ue.length;w++){let k=ue[w],J=null;if(d!==null)J=d.getViewport(k);else{let q=f.getViewSubImage(h,k);J=q.viewport,w===0&&(e.setRenderTargetTextures(g,q.colorTexture,q.depthStencilTexture),e.setRenderTarget(g))}let L=ae[w];L===void 0&&(L=new fn,L.layers.enable(w),L.viewport=new At,ae[w]=L),L.matrix.fromArray(k.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(k.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(J.x,J.y,J.width,J.height),w===0&&(ne.matrix.copy(L.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale)),ve===!0&&ne.cameras.push(L)}let z=r.enabledFeatures;if(z&&z.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&A){f=n.getBinding();let w=f.getDepthInformation(ue[0]);w&&w.isValid&&w.texture&&x.init(w,r.renderState)}if(z&&z.includes("camera-access")&&A){e.state.unbindTexture(),f=n.getBinding();for(let w=0;w<ue.length;w++){let k=ue[w].camera;if(k){let J=m[k];J||(J=new bs,m[k]=J);let L=f.getCameraImage(k);J.sourceTexture=L}}}}for(let ue=0;ue<N.length;ue++){let ve=E[ue],z=N[ue];ve!==null&&z!==void 0&&z.update(ve,G,l||o)}se&&se(H,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),v=null}let oe=new hf;oe.setAnimationLoop(Q),this.setAnimationLoop=function(H){se=H},this.dispose=function(){}}},cx=new ot,Mf=new at;Mf.set(-1,0,0,0,1,0,0,0,1);function lx(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Il(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function r(x,m,M,T,g){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(x,m):m.isMeshLambertMaterial?(s(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(x,m),f(x,m)):m.isMeshPhongMaterial?(s(x,m),u(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(x,m),h(x,m),m.isMeshPhysicalMaterial&&d(x,m,g)):m.isMeshMatcapMaterial?(s(x,m),v(x,m)):m.isMeshDepthMaterial?s(x,m):m.isMeshDistanceMaterial?(s(x,m),A(x,m)):m.isMeshNormalMaterial?s(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&c(x,m)):m.isPointsMaterial?a(x,m,M,T):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Xt&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Xt&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let M=e.get(m),T=M.envMap,g=M.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(g)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Mf),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function c(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function a(x,m,M,T){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*M,x.scale.value=T*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function u(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function h(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,M){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xt&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,m){m.matcap&&(x.matcap.value=m.matcap)}function A(x,m){let M=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function ux(i,e,t,n){let r={},s={};function o(M,T){let g=T.program;n.uniformBlockBinding(M,g,r[M.id])}function c(M,T){let g=r[M.id];g===void 0&&(v(M),g=a(M),r[M.id]=g,M.addEventListener("dispose",x));let N=T.program;n.updateUBOMapping(M,N);let E=e.render.frame;s[M.id]!==E&&(l(M),s[M.id]=E)}function a(M){let T=i.createBuffer(),g=M.__size,N=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,g,N),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(M){let T=r[M.id],g=M.uniforms,N=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,p=g.length;E<p;E++){let b=g[E];if(Array.isArray(b))for(let D=0,I=b.length;D<I;D++)u(b[D],E,D,N);else u(b,E,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,T,g,N){if(h(M,T,g,N)===!0){let E=M.__offset,p=M.value;if(Array.isArray(p)){let b=0;for(let D=0;D<p.length;D++){let I=p[D],K=A(I,!0);f(I,M.__data,b),b+=K.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,M.__data)}}function f(M,T,g){typeof M=="number"||typeof M=="boolean"?T[g]=M:M.isMatrix3?(T[g]=M.elements[0],T[g+1]=M.elements[1],T[g+2]=M.elements[2],T[g+3]=0,T[g+4]=M.elements[3],T[g+5]=M.elements[4],T[g+6]=M.elements[5],T[g+7]=0,T[g+8]=M.elements[6],T[g+9]=M.elements[7],T[g+10]=M.elements[8],T[g+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-g),g):M.toArray(T,g)}function h(M,T,g,N){let E=M.value,p=T+"_"+g;if(Array.isArray(E)){N[p]===void 0&&(N[p]=[]);let b=N[p],D=!1;for(let I=0;I<E.length;I++)d(E[I],b,I)===!0&&(D=!0);return D}return d(E,N,p)}function d(M,T,g){if(T[g]===void 0)return typeof M=="number"||typeof M=="boolean"?T[g]=M:ArrayBuffer.isView(M)?T[g]=M.slice():T[g]=M.clone(),!0;{let N=T[g];if(typeof M=="number"||typeof M=="boolean"){if(N!==M)return T[g]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(N.equals(M)===!1)return N.copy(M),!0}}return!1}function v(M){let T=M.uniforms,g=0,N=16;for(let p=0,b=T.length;p<b;p++){let D=Array.isArray(T[p])?T[p]:[T[p]];for(let I=0,K=D.length;I<K;I++){let ae=D[I],ne=Array.isArray(ae.value)?ae.value:[ae.value],ce=Array.isArray(T[p])||Array.isArray(ae.value),B=g;for(let $=0,F=ne.length;$<F;$++){let Y=ne[$],W=A(Y,ce),se=g%N,Q=se%W.boundary,oe=se+Q;g+=Q,oe!==0&&N-oe<W.storage&&(g+=N-oe),$===0&&(B=g),g+=W.storage}let Z=ae.type==="int"?Int32Array:ae.type==="uint"?Uint32Array:Float32Array;ae.__data=new Z((g-B)/Float32Array.BYTES_PER_ELEMENT),ae.__offset=B}}let E=g%N;return E>0&&(g+=N-E),M.__size=g,M.__cache={},this}function A(M,T){let g={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(g.boundary=4,g.storage=4):M.isVector2?(g.boundary=8,g.storage=8):M.isVector3||M.isColor?(g.boundary=16,g.storage=12):M.isVector4?(g.boundary=16,g.storage=16):M.isMatrix3?(g.boundary=16,g.storage=48):M.isMatrix4?(g.boundary=16,g.storage=64):M.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(g.boundary=16,g.storage=M.byteLength):it("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function x(M){let T=M.target;T.removeEventListener("dispose",x),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function m(){for(let M in r)i.deleteBuffer(r[M]);r={},s={}}return{bind:o,update:c,dispose:m}}var hx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function fx(){return ei===null&&(ei=new _s(hx,16,16,Fi,bn),ei.name="DFG_LUT",ei.minFilter=Gt,ei.magFilter=Gt,ei.wrapS=Rn,ei.wrapT=Rn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var ac=class{constructor(e={}){let{canvas:t=Ih(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=nn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let A=d,x=new Set([Aa,wa,ba]),m=new Set([nn,Hn,kr,ji,Ma,Sa]),M=new Uint32Array(4),T=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,E=null,p=[],b=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,K=!1,ae=null,ne=null,ce=null,B=null;this._outputColorSpace=wt;let Z=0,$=0,F=null,Y=-1,W=null,se=new At,Q=new At,oe=null,H=new qe(0),G=0,ue=t.width,ve=t.height,z=1,te=null,le=null,w=new At(0,0,ue,ve),k=new At(0,0,ue,ve),J=!1,L=new Ci,q=new Jo,O=!1,j=!1,he=new ot,_=new ie,C=new At,P={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function X(){return F===null?z:1}let R=n;function xe(U,fe){return t.getContext(U,fe)}let Ce,_e,ge,Ae,Ee,De,S,y,ee,pe,de,Me,be,me,Se,Ne,ze,re,Te,Ie,Fe,Oe,He;try{let U={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Be,!1),R===null){let fe="webgl2";if(R=xe(fe,U),R===null)throw xe(fe)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(U){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),nt("WebGLRenderer: "+U.message),U}function je(){Ce=new bg(R),Ce.init(),Fe=new sx(R,Ce),_e=new fg(R,Ce,e,Fe),ge=new ix(R,Ce),_e.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),ne=R.createFramebuffer(),ce=R.createFramebuffer(),B=R.createFramebuffer(),Ae=new Tg(R),Ee=new H1,De=new rx(R,Ce,ge,Ee,_e,Fe,Ae),S=new Sg(I),y=new Ap(R),Oe=new ug(R,y),ee=new wg(R,y,Ae,Oe),pe=new Rg(R,ee,y,Oe,Ae),re=new Eg(R,_e,De),Se=new dg(Ee),de=new V1(I,S,Ce,_e,Oe,Se),Me=new lx(I,Ee),be=new q1,me=new $1(Ce),ze=new lg(I,S,ge,pe,v,a),Ne=new nx(I,pe,_e),He=new ux(R,Ae,_e,ge),Te=new hg(R,Ce,Ae),Ie=new Ag(R,Ce,Ae),Ae.programs=de.programs,I.capabilities=_e,I.extensions=Ce,I.properties=Ee,I.renderLists=be,I.shadowMap=Ne,I.state=ge,I.info=Ae}A!==nn&&(D=new Pg(A,t.width,t.height,c,r,s));let Le=new ql(I,R);this.xr=Le,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let U=Ce.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Ce.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(U){U===void 0||U===z||(z=U,this.setSize(ue,ve,!1))},this.getSize=function(U){return U.set(ue,ve)},this.setSize=function(U,fe,Re=!0){if(Le.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=U,ve=fe,t.width=Math.floor(U*z),t.height=Math.floor(fe*z),Re===!0&&(t.style.width=U+"px",t.style.height=fe+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,U,fe)},this.getDrawingBufferSize=function(U){return U.set(ue*z,ve*z).floor()},this.setDrawingBufferSize=function(U,fe,Re){ue=U,ve=fe,z=Re,t.width=Math.floor(U*Re),t.height=Math.floor(fe*Re),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,U,fe)},this.setEffects=function(U){if(A===nn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let fe=0;fe<U.length;fe++)if(U[fe].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(se)},this.getViewport=function(U){return U.copy(w)},this.setViewport=function(U,fe,Re,ye){U.isVector4?w.set(U.x,U.y,U.z,U.w):w.set(U,fe,Re,ye),ge.viewport(se.copy(w).multiplyScalar(X()).round())},this.getScissor=function(U){return U.copy(k)},this.setScissor=function(U,fe,Re,ye){U.isVector4?k.set(U.x,U.y,U.z,U.w):k.set(U,fe,Re,ye),ge.scissor(Q.copy(k).multiplyScalar(X()).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(U){ge.setScissorTest(J=U)},this.setOpaqueSort=function(U){te=U},this.setTransparentSort=function(U){le=U},this.getClearColor=function(U){return U.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(U=!0,fe=!0,Re=!0){let ye=0;if(U){let we=!1;if(F!==null){let Ge=F.texture.format;we=x.has(Ge)}if(we){let Ge=F.texture.type,Ze=m.has(Ge),ke=ze.getClearColor(),Xe=ze.getClearAlpha(),et=ke.r,rt=ke.g,dt=ke.b;Ze?(M[0]=et,M[1]=rt,M[2]=dt,M[3]=Xe,R.clearBufferuiv(R.COLOR,0,M)):(T[0]=et,T[1]=rt,T[2]=dt,T[3]=Xe,R.clearBufferiv(R.COLOR,0,T))}else ye|=R.COLOR_BUFFER_BIT}fe&&(ye|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Re&&(ye|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ye!==0&&R.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),ae=U},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),D!==null&&D.dispose(),ze.dispose(),be.dispose(),me.dispose(),De.dispose(),Ee.dispose(),S.dispose(),pe.dispose(),ee.dispose(),Oe.dispose(),He.dispose(),de.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",su),Le.removeEventListener("sessionend",ou),zi.stop()};function ct(U){U.preventDefault(),Rl("WebGLRenderer: Context Lost."),K=!0}function Ve(){Rl("WebGLRenderer: Context Restored."),K=!1;let U=Ae.autoReset,fe=Ne.enabled,Re=Ne.autoUpdate,ye=Ne.needsUpdate,we=Ne.type;je(),Ae.autoReset=U,Ne.enabled=fe,Ne.autoUpdate=Re,Ne.needsUpdate=ye,Ne.type=we}function Be(U){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function tt(U){let fe=U.target;fe.removeEventListener("dispose",tt),It(fe)}function It(U){Yt(U),Ee.remove(U)}function Yt(U){let fe=Ee.get(U).programs;fe!==void 0&&(fe.forEach(function(Re){de.releaseProgram(Re)}),(U.isShaderMaterial||U.isNodeMaterial)&&de.releaseShaderCache(U))}this.renderBufferDirect=function(U,fe,Re,ye,we,Ge){fe===null&&(fe=P);let Ze=we.isMesh&&we.matrixWorld.determinantAffine()<0,ke=ed(U,fe,Re,ye,we);ge.setMaterial(ye,Ze);let Xe=Re.index,et=1;if(ye.wireframe===!0){if(Xe=ee.getWireframeAttribute(Re),Xe===void 0)return;et=2}let rt=Re.drawRange,dt=Re.attributes.position,$e=rt.start*et,ft=(rt.start+rt.count)*et;Ge!==null&&($e=Math.max($e,Ge.start*et),ft=Math.min(ft,(Ge.start+Ge.count)*et)),Xe!==null?($e=Math.max($e,0),ft=Math.min(ft,Xe.count)):dt!=null&&($e=Math.max($e,0),ft=Math.min(ft,dt.count));let zt=ft-$e;if(zt<0||zt===1/0)return;Oe.setup(we,ye,ke,Re,Xe);let Ct,Et=Te;if(Xe!==null&&(Ct=y.get(Xe),Et=Ie,Et.setIndex(Ct)),we.isMesh)ye.wireframe===!0?(ge.setLineWidth(ye.wireframeLinewidth*X()),Et.setMode(R.LINES)):Et.setMode(R.TRIANGLES);else if(we.isLine){let rn=ye.linewidth;rn===void 0&&(rn=1),ge.setLineWidth(rn*X()),we.isLineSegments?Et.setMode(R.LINES):we.isLineLoop?Et.setMode(R.LINE_LOOP):Et.setMode(R.LINE_STRIP)}else we.isPoints?Et.setMode(R.POINTS):we.isSprite&&Et.setMode(R.TRIANGLES);if(we.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))Et.renderMultiDraw(we._multiDrawStarts,we._multiDrawCounts,we._multiDrawCount);else{let rn=we._multiDrawStarts,Je=we._multiDrawCounts,hn=we._multiDrawCount,vt=Xe?y.get(Xe).bytesPerElement:1,Gi=Ee.get(ye).currentProgram.getUniforms();for(let sn=0;sn<hn;sn++)Gi.setValue(R,"_gl_DrawID",sn),Et.render(rn[sn]/vt,Je[sn])}else if(we.isInstancedMesh)Et.renderInstances($e,zt,we.count);else if(Re.isInstancedBufferGeometry){let rn=Re._maxInstanceCount!==void 0?Re._maxInstanceCount:1/0,Je=Math.min(Re.instanceCount,rn);Et.renderInstances($e,zt,Je)}else Et.render($e,zt)};function ru(U,fe,Re,ye){ae!==null&&U.isNodeMaterial&&ae.setObject(ye,U),O===!0&&Se.setState(U,Re,!1),U.transparent===!0&&U.side===Vt&&U.forceSinglePass===!1?(U.side=Xt,U.needsUpdate=!0,ns(U,fe,ye),U.side=Ni,U.needsUpdate=!0,ns(U,fe,ye),U.side=Vt):ns(U,fe,ye)}this.compile=function(U,fe,Re=null){Re===null&&(Re=U),ae!==null&&ae.renderStart(U,fe,Re),E=me.get(Re),E.init(fe),b.push(E),Re.traverseVisible(function(we){we.isLight&&we.layers.test(fe.layers)&&(E.pushLight(we),we.castShadow&&E.pushShadow(we))}),U!==Re&&U.traverseVisible(function(we){we.isLight&&we.layers.test(fe.layers)&&(E.pushLight(we),we.castShadow&&E.pushShadow(we))}),E.setupLights(),ae!==null&&ae.updateLights(E.state.lightsArray),j=this.localClippingEnabled,O=Se.init(this.clippingPlanes,j),O===!0&&Se.setGlobalState(this.clippingPlanes,fe),ae!==null&&Ne.render(E.state.shadowsArray,Re,fe);let ye=new Set;return U.traverse(function(we){if(!(we.isMesh||we.isPoints||we.isLine||we.isSprite))return;let Ge=we.material;if(Ge)if(Array.isArray(Ge))for(let Ze=0;Ze<Ge.length;Ze++){let ke=Ge[Ze];ru(ke,Re,fe,we),ye.add(ke)}else ru(Ge,Re,fe,we),ye.add(Ge)}),E=b.pop(),ae!==null&&ae.renderEnd(),ye},this.compileAsync=function(U,fe,Re=null){let ye=this.compile(U,fe,Re);return new Promise(we=>{function Ge(){if(ye.forEach(function(Ze){let Xe=Ee.get(Ze).currentProgram;(Xe===void 0||Xe.isReady())&&ye.delete(Ze)}),ye.size===0){we(U);return}setTimeout(Ge,10)}Ce.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let _c=null;function Qf(U){_c&&_c(U)}function su(){zi.stop()}function ou(){zi.start()}let zi=new hf;zi.setAnimationLoop(Qf),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(U){_c=U,Le.setAnimationLoop(U),U===null?zi.stop():zi.start()},Le.addEventListener("sessionstart",su),Le.addEventListener("sessionend",ou),this.render=function(U,fe){if(fe!==void 0&&fe.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(K===!0)return;ae!==null&&ae.renderStart(U,fe);let Re=Le.enabled===!0&&Le.isPresenting===!0,ye=D!==null&&(F===null||Re)&&D.begin(I,F);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),fe.parent===null&&fe.matrixWorldAutoUpdate===!0&&fe.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(fe),fe=Le.getCamera()),U.isScene===!0&&U.onBeforeRender(I,U,fe,F),E=me.get(U,b.length),E.init(fe),E.state.textureUnits=De.getTextureUnits(),b.push(E),he.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),fe.isArrayCamera?q.setFromArrayCamera(fe):L.setFromProjectionMatrix(he,Cn,fe.reversedDepth),j=this.localClippingEnabled,O=Se.init(this.clippingPlanes,j),N=be.get(U,p.length),N.init(),p.push(N),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Ze=I.xr.getDepthSensingMesh();Ze!==null&&yc(Ze,fe,-1/0,I.sortObjects)}yc(U,fe,0,I.sortObjects),N.finish(),ae!==null&&ae.updateLights(E.state.lightsArray),I.sortObjects===!0&&N.sort(te,le),V=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,V&&ze.addToRenderList(N,U),this.info.autoReset===!0&&this.info.reset(),O===!0&&Se.beginShadows();let we=E.state.shadowsArray;if(Ne.render(we,U,fe),O===!0&&Se.endShadows(),(ye&&D.hasRenderPass())===!1){let Ze=N.opaque,ke=N.transmissive;if(E.setupLights(),fe.isArrayCamera){let Xe=fe.cameras;if(ke.length>0)for(let et=0,rt=Xe.length;et<rt;et++){let dt=Xe[et];cu(Ze,ke,U,dt)}V&&ze.render(U);for(let et=0,rt=Xe.length;et<rt;et++){let dt=Xe[et];au(N,U,dt,dt.viewport)}}else ke.length>0&&cu(Ze,ke,U,fe),V&&ze.render(U),au(N,U,fe)}F!==null&&$===0&&(De.updateMultisampleRenderTarget(F),De.updateRenderTargetMipmap(F)),ye&&D.end(I),U.isScene===!0&&U.onAfterRender(I,U,fe),Oe.resetDefaultState(),Y=-1,W=null,b.pop(),b.length>0?(E=b[b.length-1],De.setTextureUnits(E.state.textureUnits),O===!0&&Se.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,p.pop(),p.length>0?N=p[p.length-1]:N=null,ae!==null&&ae.renderEnd()};function yc(U,fe,Re,ye){if(U.visible===!1)return;if(U.layers.test(fe.layers)){if(U.isGroup)Re=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(fe);else if(U.isLight)E.pushLight(U),U.castShadow&&E.pushShadow(U);else if(U.isSprite){let Ze=fe.isArrayCamera?q:L;if(!U.frustumCulled||U.intersectsFrustum(Ze)){ye&&C.setFromMatrixPosition(U.matrixWorld).applyMatrix4(he);let ke=pe.update(U),Xe=U.material;Xe.visible&&N.push(U,ke,Xe,Re,C.z,null,fe)}}else if(U.isMesh||U.isLine||U.isPoints){let Ze=fe.isArrayCamera?q:L;if(!U.frustumCulled||U.intersectsFrustum(Ze)){let ke=pe.update(U),Xe=U.material;if(ye&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),C.copy(U.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),C.copy(ke.boundingSphere.center)),C.applyMatrix4(U.matrixWorld).applyMatrix4(he)),Array.isArray(Xe)){let et=ke.groups;for(let rt=0,dt=et.length;rt<dt;rt++){let $e=et[rt],ft=Xe[$e.materialIndex];ft&&ft.visible&&N.push(U,ke,ft,Re,C.z,$e,fe)}}else Xe.visible&&N.push(U,ke,Xe,Re,C.z,null,fe)}}}let Ge=U.children;for(let Ze=0,ke=Ge.length;Ze<ke;Ze++)yc(Ge[Ze],fe,Re,ye)}function au(U,fe,Re,ye){let{opaque:we,transmissive:Ge,transparent:Ze}=U;E.setupLightsView(Re),O===!0&&Se.setGlobalState(I.clippingPlanes,Re),ye&&ge.viewport(se.copy(ye)),we.length>0&&no(we,fe,Re),Ge.length>0&&no(Ge,fe,Re),Ze.length>0&&no(Ze,fe,Re),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function cu(U,fe,Re,ye){if((Re.isScene===!0?Re.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ye.id]===void 0){let $e=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ye.id]=new dn(1,1,{generateMipmaps:!0,type:$e?bn:nn,minFilter:vi,samples:Math.max(4,_e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Ge=E.state.transmissionRenderTarget[ye.id],Ze=ye.viewport||se;Ge.setSize(Ze.z*I.transmissionResolutionScale,Ze.w*I.transmissionResolutionScale);let ke=I.getRenderTarget(),Xe=I.getActiveCubeFace(),et=I.getActiveMipmapLevel();I.setRenderTarget(Ge),I.getClearColor(H),G=I.getClearAlpha(),G<1&&I.setClearColor(16777215,.5),I.clear(),V&&ze.render(Re);let rt=I.toneMapping;I.toneMapping=Qn;let dt=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),E.setupLightsView(ye),O===!0&&Se.setGlobalState(I.clippingPlanes,ye),no(U,Re,ye),De.updateMultisampleRenderTarget(Ge),De.updateRenderTargetMipmap(Ge),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ft=0,zt=fe.length;ft<zt;ft++){let Ct=fe[ft],{object:Et,geometry:rn,material:Je,group:hn}=Ct;if(Je.side===Vt&&Et.layers.test(ye.layers)){let vt=Je.side;Je.side=Xt,Je.needsUpdate=!0,lu(Et,Re,ye,rn,Je,hn),Je.side=vt,Je.needsUpdate=!0,$e=!0}}$e===!0&&(De.updateMultisampleRenderTarget(Ge),De.updateRenderTargetMipmap(Ge))}I.setRenderTarget(ke,Xe,et),I.setClearColor(H,G),dt!==void 0&&(ye.viewport=dt),I.toneMapping=rt}function no(U,fe,Re){let ye=fe.isScene===!0?fe.overrideMaterial:null;for(let we=0,Ge=U.length;we<Ge;we++){let Ze=U[we],{object:ke,geometry:Xe,group:et}=Ze,rt=Ze.material;rt.allowOverride===!0&&ye!==null&&(rt=ye),ke.layers.test(Re.layers)&&lu(ke,fe,Re,Xe,rt,et)}}function lu(U,fe,Re,ye,we,Ge){ae!==null&&we.isNodeMaterial&&ae.setObject(U,we),U.onBeforeRender(I,fe,Re,ye,we,Ge),U.modelViewMatrix.multiplyMatrices(Re.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),we.onBeforeRender(I,fe,Re,ye,U,Ge),we.transparent===!0&&we.side===Vt&&we.forceSinglePass===!1?(we.side=Xt,we.needsUpdate=!0,I.renderBufferDirect(Re,fe,ye,we,U,Ge),we.side=Ni,we.needsUpdate=!0,I.renderBufferDirect(Re,fe,ye,we,U,Ge),we.side=Vt):I.renderBufferDirect(Re,fe,ye,we,U,Ge),U.onAfterRender(I,fe,Re,ye,we,Ge)}function uu(U){let fe=0;for(let Re of U)Re.texture!==null&&fe++;return fe}function ns(U,fe,Re){fe.isScene!==!0&&(fe=P);let ye=Ee.get(U),we=E.state.lights,Ge=E.state.shadowsArray,Ze=we.state.version,ke=de.getParameters(U,we.state,Ge,fe,Re,E.state.lightProbeGridArray),Xe=de.getProgramCacheKey(ke),et=ye.programs;ye.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?fe.environment:null,ye.fog=fe.fog;let rt=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;ye.envMap=S.get(U.envMap||ye.environment,rt),ye.envMapRotation=ye.environment!==null&&U.envMap===null?fe.environmentRotation:U.envMapRotation,et===void 0&&(U.addEventListener("dispose",tt),et=new Map,ye.programs=et,ye.programVariants=new Map);let dt=et.get(Xe);if(dt!==void 0){if(ye.currentProgram===dt&&ye.lightsStateVersion===Ze)return fu(U,ke),dt}else ke.uniforms=de.getUniforms(U),ae!==null&&U.isNodeMaterial&&ae.build(U,Re,ke),U.onBeforeCompile(ke,I),dt=de.acquireProgram(ke,Xe),et.set(Xe,dt),ye.uniforms=ke.uniforms;let $e=ye.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&($e.clippingPlanes=Se.uniform),fu(U,ke),ye.needsLights=nd(U),ye.lightsStateVersion=Ze,ye.needsLights&&($e.ambientLightColor.value=we.state.ambient,$e.sunLights.value=we.state.sun,$e.sunLightShadows.value=we.state.sunShadow,$e.directionalLights.value=we.state.directional,$e.directionalLightShadows.value=we.state.directionalShadow,$e.spotLights.value=we.state.spot,$e.spotLightShadows.value=we.state.spotShadow,$e.rectAreaLights.value=we.state.rectArea,$e.ltc_1.value=we.state.rectAreaLTC1,$e.ltc_2.value=we.state.rectAreaLTC2,$e.pointLights.value=we.state.point,$e.pointLightShadows.value=we.state.pointShadow,$e.hemisphereLights.value=we.state.hemi,$e.sunShadowMatrix.value=we.state.sunShadowMatrix,$e.sunShadowCascade.value=we.state.sunShadowCascade,$e.directionalShadowMatrix.value=we.state.directionalShadowMatrix,$e.spotLightMatrix.value=we.state.spotLightMatrix,$e.spotLightMap.value=we.state.spotLightMap,$e.pointShadowMatrix.value=we.state.pointShadowMatrix),ye.numLightProbeGrids=uu(E.state.lightProbeGridArray),ye.currentProgram=dt,ye.uniformsList=null,dt}function jf(U,fe,Re,ye,we){let Ge=Ee.get(U),Ze=Ge.currentProgram.id+","+ye+","+we,ke=Ge.programVariants.get(Ze);return ke===void 0?(ke=ns(U,fe,Re),Ge.programVariants.set(Ze,ke)):(Ge.currentProgram=ke,Ge.uniformsList=null,Ge.outputColorSpace=ye,Ge.toneMapping=we),ke}function hu(U){if(U.uniformsList===null){let fe=U.currentProgram.getUniforms();U.uniformsList=Wr.seqWithValue(fe.seq,U.uniforms)}return U.uniformsList}function fu(U,fe){let Re=Ee.get(U);Re.outputColorSpace=fe.outputColorSpace,Re.batching=fe.batching,Re.batchingColor=fe.batchingColor,Re.instancing=fe.instancing,Re.instancingColor=fe.instancingColor,Re.instancingMorph=fe.instancingMorph,Re.skinning=fe.skinning,Re.morphTargets=fe.morphTargets,Re.morphNormals=fe.morphNormals,Re.morphColors=fe.morphColors,Re.morphTargetsCount=fe.morphTargetsCount,Re.numClippingPlanes=fe.numClippingPlanes,Re.numIntersection=fe.numClipIntersection,Re.vertexAlphas=fe.vertexAlphas,Re.vertexTangents=fe.vertexTangents,Re.toneMapping=fe.toneMapping}function ed(U,fe,Re,ye,we){fe.isScene!==!0&&(fe=P),De.resetTextureUnits();let Ge=fe.fog,Ze=ye.isMeshStandardMaterial||ye.isMeshLambertMaterial||ye.isMeshPhongMaterial?fe.environment:null,ke=F===null?I.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:pt.workingColorSpace,Xe=ye.isMeshStandardMaterial||ye.isMeshLambertMaterial&&!ye.envMap||ye.isMeshPhongMaterial&&!ye.envMap,et=S.get(ye.envMap||Ze,Xe),rt=ye.vertexColors===!0&&!!Re.attributes.color&&Re.attributes.color.itemSize===4,dt=!!Re.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),$e=!!Re.morphAttributes.position,ft=!!Re.morphAttributes.normal,zt=!!Re.morphAttributes.color,Ct=Qn;ye.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ct=I.toneMapping);let Et=Re.morphAttributes.position||Re.morphAttributes.normal||Re.morphAttributes.color,rn=Et!==void 0?Et.length:0,Je=Ee.get(ye),hn=E.state.lights;if(O===!0&&(j===!0||U!==W)){let Lt=U===W&&ye.id===Y;Se.setState(ye,U,Lt)}let vt=!1,Gi=!1;ye.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==hn.state.version||we.isBatchedMesh&&Je.batching===!1||!we.isBatchedMesh&&Je.batching===!0||we.isBatchedMesh&&Je.batchingColor===!0&&we._colorsTexture===null||we.isBatchedMesh&&Je.batchingColor===!1&&we._colorsTexture!==null||we.isInstancedMesh&&Je.instancing===!1||!we.isInstancedMesh&&Je.instancing===!0||we.isSkinnedMesh&&Je.skinning===!1||!we.isSkinnedMesh&&Je.skinning===!0||we.isInstancedMesh&&Je.instancingColor===!0&&we.instanceColor===null||we.isInstancedMesh&&Je.instancingColor===!1&&we.instanceColor!==null||we.isInstancedMesh&&Je.instancingMorph===!0&&we.morphTexture===null||we.isInstancedMesh&&Je.instancingMorph===!1&&we.morphTexture!==null||Je.envMap!==et||ye.fog===!0&&Je.fog!==Ge||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Se.numPlanes||Je.numIntersection!==Se.numIntersection)||Je.vertexAlphas!==rt||Je.vertexTangents!==dt||Je.morphTargets!==$e||Je.morphNormals!==ft||Je.morphColors!==zt||Je.morphTargetsCount!==rn||Je.numLightProbeGrids!==uu(E.state.lightProbeGridArray)?vt=!0:(Je.outputColorSpace!==ke||Je.toneMapping!==Ct)&&(Gi=!0):(vt=!0,Je.__version=ye.version);let sn=Je.currentProgram;(vt===!0||Gi===!0)&&(sn=Gi===!0?jf(ye,fe,we,ke,Ct):ns(ye,fe,we),ae&&ye.isNodeMaterial&&ae.onUpdateProgram(ye,sn,Je));let io=!1,wi=!1,ki=!1,mt=sn.getUniforms(),Qt=Je.uniforms;if(ge.useProgram(sn.program)&&(io=!0,wi=!0,ki=!0),ye.id!==Y&&(Y=ye.id,wi=!0),io||W!==U){ge.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),mt.setValue(R,"projectionMatrix",U.projectionMatrix),mt.setValue(R,"viewMatrix",U.matrixWorldInverse);let Zt=mt.map.cameraPosition;Zt!==void 0&&Zt.setValue(R,_.setFromMatrixPosition(U.matrixWorld)),_e.logarithmicDepthBuffer&&mt.setValue(R,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&mt.setValue(R,"isOrthographic",U.isOrthographicCamera===!0),W!==U&&(W=U,wi=!0,ki=!0)}if(Je.needsLights&&(hn.state.sunShadowMap.length>0&&mt.setValue(R,"sunShadowMap",hn.state.sunShadowMap,De),hn.state.directionalShadowMap.length>0&&mt.setValue(R,"directionalShadowMap",hn.state.directionalShadowMap,De),hn.state.spotShadowMap.length>0&&mt.setValue(R,"spotShadowMap",hn.state.spotShadowMap,De),hn.state.pointShadowMap.length>0&&mt.setValue(R,"pointShadowMap",hn.state.pointShadowMap,De)),we.isSkinnedMesh){mt.setOptional(R,we,"bindMatrix"),mt.setOptional(R,we,"bindMatrixInverse");let Lt=we.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),mt.setValue(R,"boneTexture",Lt.boneTexture,De))}we.isBatchedMesh&&(mt.setOptional(R,we,"batchingTexture"),mt.setValue(R,"batchingTexture",we._matricesTexture,De),mt.setOptional(R,we,"batchingIdTexture"),mt.setValue(R,"batchingIdTexture",we._indirectTexture,De),mt.setOptional(R,we,"batchingColorTexture"),we._colorsTexture!==null&&mt.setValue(R,"batchingColorTexture",we._colorsTexture,De));let Un=Re.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&re.update(we,Re,sn),(wi||Je.receiveShadow!==we.receiveShadow)&&(Je.receiveShadow=we.receiveShadow,mt.setValue(R,"receiveShadow",we.receiveShadow)),(ye.isMeshStandardMaterial||ye.isMeshLambertMaterial||ye.isMeshPhongMaterial)&&ye.envMap===null&&fe.environment!==null&&(Qt.envMapIntensity.value=fe.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=fx()),wi){if(mt.setValue(R,"toneMappingExposure",I.toneMappingExposure),Je.needsLights&&td(Qt,ki),Ge&&ye.fog===!0&&Me.refreshFogUniforms(Qt,Ge),Me.refreshMaterialUniforms(Qt,ye,z,ve,E.state.transmissionRenderTarget[U.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Lt=g,Zt=0;for(let Wn of E.state.lightProbeGridArray)Wn.texture!==null&&(Lt.textures[Zt]=Wn.texture,Lt.min[Zt]=Wn.boundingBox.min,Lt.max[Zt]=Wn.boundingBox.max,Lt.resolution[Zt]=Wn.resolution,Lt.intensity[Zt]=Wn.intensity,Zt++);for(let Wn in Lt)Lt[Wn].length=Zt;Qt.probesSH.value=Lt.textures,Qt.probesMin.value=Lt.min,Qt.probesMax.value=Lt.max,Qt.probesResolution.value=Lt.resolution,Qt.probesIntensity.value=Lt.intensity}Wr.upload(R,hu(Je),Qt,De)}if(ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(Wr.upload(R,hu(Je),Qt,De),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&mt.setValue(R,"center",we.center),mt.setValue(R,"modelViewMatrix",we.modelViewMatrix),mt.setValue(R,"normalMatrix",we.normalMatrix),mt.setValue(R,"modelMatrix",we.matrixWorld),ye.uniformsGroups!==void 0){let Lt=ye.uniformsGroups;for(let Zt=0,Wn=Lt.length;Zt<Wn;Zt++){let pu=Lt[Zt];He.update(pu,sn),He.bind(pu,sn)}}return sn}function td(U,fe){U.ambientLightColor.needsUpdate=fe,U.sunLights.needsUpdate=fe,U.sunLightShadows.needsUpdate=fe,U.directionalLights.needsUpdate=fe,U.directionalLightShadows.needsUpdate=fe,U.pointLights.needsUpdate=fe,U.pointLightShadows.needsUpdate=fe,U.spotLights.needsUpdate=fe,U.spotLightShadows.needsUpdate=fe,U.rectAreaLights.needsUpdate=fe,U.hemisphereLights.needsUpdate=fe}function nd(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(U,fe,Re){let ye=Ee.get(U);ye.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,ye.__autoAllocateDepthBuffer===!1&&(ye.__useRenderToTexture=!1),Ee.get(U.texture).__webglTexture=fe,Ee.get(U.depthTexture).__webglTexture=ye.__autoAllocateDepthBuffer?void 0:Re,ye.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,fe){let Re=Ee.get(U);Re.__webglFramebuffer=fe,Re.__useDefaultFramebuffer=fe===void 0},this.setRenderTarget=function(U,fe=0,Re=0){F=U,Z=fe,$=Re;let ye=null,we=!1,Ge=!1;if(U){let ke=Ee.get(U);if(ke.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(R.FRAMEBUFFER,ke.__webglFramebuffer),se.copy(U.viewport),Q.copy(U.scissor),oe=U.scissorTest,ge.viewport(se),ge.scissor(Q),ge.setScissorTest(oe),Y=-1;return}else if(ke.__webglFramebuffer===void 0)De.setupRenderTarget(U);else if(ke.__hasExternalTextures)De.rebindTextures(U,Ee.get(U.texture).__webglTexture,Ee.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let rt=U.depthTexture;if(ke.__boundDepthTexture!==rt){if(rt!==null&&Ee.has(rt)&&(U.width!==rt.image.width||U.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(U)}}let Xe=U.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ge=!0);let et=Ee.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(et[fe])?ye=et[fe][Re]:ye=et[fe],we=!0):U.samples>0&&De.useMultisampledRTT(U)===!1?ye=Ee.get(U).__webglMultisampledFramebuffer:Array.isArray(et)?ye=et[Re]:ye=et,se.copy(U.viewport),Q.copy(U.scissor),oe=U.scissorTest}else se.copy(w).multiplyScalar(z).round(),Q.copy(k).multiplyScalar(z).round(),oe=J;if(Re!==0&&(ye=ne),ge.bindFramebuffer(R.FRAMEBUFFER,ye)&&ge.drawBuffers(U,ye),ge.viewport(se),ge.scissor(Q),ge.setScissorTest(oe),we){let ke=Ee.get(U.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke.__webglTexture,Re)}else if(Ge){let ke=fe;for(let Xe=0;Xe<U.textures.length;Xe++){let et=Ee.get(U.textures[Xe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Xe,et.__webglTexture,Re,ke)}}else if(U!==null&&Re!==0){let ke=Ee.get(U.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ke.__webglTexture,Re)}Y=-1};function du(U){let fe=Ee.get(U);return(fe.__readFormat!==U.format||fe.__readType!==U.type)&&(fe.__readFormat=U.format,fe.__readType=U.type,fe.__formatReadable=_e.textureFormatReadable(U.format),fe.__typeReadable=_e.textureTypeReadable(U.type)),fe}this.readRenderTargetPixels=function(U,fe,Re,ye,we,Ge,Ze,ke=0){if(!(U&&U.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Ee.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ze!==void 0&&(Xe=Xe[Ze]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe){let et=ge.getBoundFramebuffer(R.READ_FRAMEBUFFER);ge.bindFramebuffer(R.READ_FRAMEBUFFER,Xe);try{let rt=U.textures[ke],dt=rt.format,$e=rt.type;U.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+ke);let ft=du(rt);if(ft.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}fe>=0&&fe<=U.width-ye&&Re>=0&&Re<=U.height-we&&R.readPixels(fe,Re,ye,we,Fe.convert(dt),Fe.convert($e),Ge)}finally{ge.bindFramebuffer(R.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(U,fe,Re,ye,we,Ge,Ze,ke=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Ee.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ze!==void 0&&(Xe=Xe[Ze]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe)if(fe>=0&&fe<=U.width-ye&&Re>=0&&Re<=U.height-we){let et=ge.getBoundFramebuffer(R.READ_FRAMEBUFFER);ge.bindFramebuffer(R.READ_FRAMEBUFFER,Xe);let rt=U.textures[ke],dt=rt.format,$e=rt.type;U.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+ke);let ft=du(rt);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,zt),R.bufferData(R.PIXEL_PACK_BUFFER,Ge.byteLength,R.STREAM_READ),R.readPixels(fe,Re,ye,we,Fe.convert(dt),Fe.convert($e),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(R.READ_FRAMEBUFFER,et);let Ct=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Dh(R,Ct,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,zt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Ge),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(zt),R.deleteSync(Ct),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,fe=null,Re=0){let ye=Math.pow(2,-Re),we=Math.floor(U.image.width*ye),Ge=Math.floor(U.image.height*ye),Ze=fe!==null?fe.x:0,ke=fe!==null?fe.y:0;De.setTexture2D(U,0),ge.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,Re,0,0,Ze,ke,we,Ge),ge.unbindTexture()},this.copyTextureToTexture=function(U,fe,Re=null,ye=null,we=0,Ge=0){let Ze,ke,Xe,et,rt,dt,$e,ft,zt,Ct=U.isCompressedTexture?U.mipmaps[Ge]:U.image;if(Re!==null)Ze=Re.max.x-Re.min.x,ke=Re.max.y-Re.min.y,Xe=Re.isBox3?Re.max.z-Re.min.z:1,et=Re.min.x,rt=Re.min.y,dt=Re.isBox3?Re.min.z:0;else{let mt=Math.pow(2,-we);Ze=Math.floor(U.width*mt),ke=Math.floor(U.height*mt),U.isDataArrayTexture?Xe=Ct.depth:U.isData3DTexture?Xe=Math.floor(Ct.depth*mt):Xe=1,et=0,rt=0,dt=0}ye!==null?($e=ye.x,ft=ye.y,zt=ye.z):($e=0,ft=0,zt=0);let Et=Fe.convert(fe.format),rn=Fe.convert(fe.type),Je;fe.isData3DTexture?(De.setTexture3D(fe,0),Je=R.TEXTURE_3D):fe.isDataArrayTexture||fe.isCompressedArrayTexture?(De.setTexture2DArray(fe,0),Je=R.TEXTURE_2D_ARRAY):(De.setTexture2D(fe,0),Je=R.TEXTURE_2D),ge.activeTexture(R.TEXTURE0),ge.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,fe.flipY),ge.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,fe.premultiplyAlpha),ge.pixelStorei(R.UNPACK_ALIGNMENT,fe.unpackAlignment);let hn=ge.getParameter(R.UNPACK_ROW_LENGTH),vt=ge.getParameter(R.UNPACK_IMAGE_HEIGHT),Gi=ge.getParameter(R.UNPACK_SKIP_PIXELS),sn=ge.getParameter(R.UNPACK_SKIP_ROWS),io=ge.getParameter(R.UNPACK_SKIP_IMAGES);ge.pixelStorei(R.UNPACK_ROW_LENGTH,Ct.width),ge.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ct.height),ge.pixelStorei(R.UNPACK_SKIP_PIXELS,et),ge.pixelStorei(R.UNPACK_SKIP_ROWS,rt),ge.pixelStorei(R.UNPACK_SKIP_IMAGES,dt);let wi=U.isDataArrayTexture||U.isData3DTexture,ki=fe.isDataArrayTexture||fe.isData3DTexture;if(U.isDepthTexture){let mt=Ee.get(U),Qt=Ee.get(fe),Un=Ee.get(mt.__renderTarget),Lt=Ee.get(Qt.__renderTarget);ge.bindFramebuffer(R.READ_FRAMEBUFFER,Un.__webglFramebuffer),ge.bindFramebuffer(R.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Zt=0;Zt<Xe;Zt++)wi&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ee.get(U).__webglTexture,we,dt+Zt),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ee.get(fe).__webglTexture,Ge,zt+Zt)),R.blitFramebuffer(et,rt,et+Ze,rt+ke,$e,ft,$e+Ze,ft+ke,R.DEPTH_BUFFER_BIT,R.NEAREST);ge.bindFramebuffer(R.READ_FRAMEBUFFER,null),ge.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(we!==0||U.isRenderTargetTexture||Ee.has(U)){let mt=Ee.get(U),Qt=Ee.get(fe);ge.bindFramebuffer(R.READ_FRAMEBUFFER,ce),ge.bindFramebuffer(R.DRAW_FRAMEBUFFER,B);for(let Un=0;Un<Xe;Un++)wi?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,mt.__webglTexture,we,dt+Un):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,mt.__webglTexture,we),ki?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Qt.__webglTexture,Ge,zt+Un):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Qt.__webglTexture,Ge),we!==0?R.blitFramebuffer(et,rt,et+Ze,rt+ke,$e,ft,$e+Ze,ft+ke,R.COLOR_BUFFER_BIT,R.NEAREST):ki?R.copyTexSubImage3D(Je,Ge,$e,ft,zt+Un,et,rt,Ze,ke):R.copyTexSubImage2D(Je,Ge,$e,ft,et,rt,Ze,ke);ge.bindFramebuffer(R.READ_FRAMEBUFFER,null),ge.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else ki?U.isDataTexture||U.isData3DTexture?R.texSubImage3D(Je,Ge,$e,ft,zt,Ze,ke,Xe,Et,rn,Ct.data):fe.isCompressedArrayTexture?R.compressedTexSubImage3D(Je,Ge,$e,ft,zt,Ct.width,Ct.height,Xe,Et,Ct.data):R.texSubImage3D(Je,Ge,$e,ft,zt,Ze,ke,Xe,Et,rn,Ct):U.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Ge,$e,ft,Ze,ke,Et,rn,Ct.data):U.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Ge,$e,ft,Ct.width,Ct.height,Et,Ct.data):R.texSubImage2D(R.TEXTURE_2D,Ge,$e,ft,Ze,ke,Et,rn,Ct);ge.pixelStorei(R.UNPACK_ROW_LENGTH,hn),ge.pixelStorei(R.UNPACK_IMAGE_HEIGHT,vt),ge.pixelStorei(R.UNPACK_SKIP_PIXELS,Gi),ge.pixelStorei(R.UNPACK_SKIP_ROWS,sn),ge.pixelStorei(R.UNPACK_SKIP_IMAGES,io),Ge===0&&fe.generateMipmaps===!0&&fe.mipmapsAutoUpdate===!0&&R.generateMipmap(Je),ge.unbindTexture()},this.initRenderTarget=function(U){Ee.get(U).__webglFramebuffer===void 0&&De.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?De.setTextureCube(U,0):U.isData3DTexture?De.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?De.setTexture2DArray(U,0):De.setTexture2D(U,0),ge.unbindTexture()},this.resetState=function(){Z=0,$=0,F=null,ge.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var Xl=2560,Yl=896,Yr=32,uc=8,dx=`const float RT=6371.,RA=6471.;const vec3 BR=vec3(5.8e-3,13.6e-3,33.1e-3);const float BM=5.5e-3;
vec2 sph(vec3 o,vec3 d,float r){float b=dot(o,d),c=dot(o,o)-r*r,h=b*b-c;if(h<0.)return vec2(1e9,-1e9);h=sqrt(h);return vec2(-b-h,-b+h);}
// epaisseur d'air traversee vers une direction (formule de Chapman approchee)
vec2 ep(vec3 p,vec3 d){float h=length(p)-RT,c=dot(normalize(p),d);vec2 K=vec2(8.,1.2);vec2 x=vec2(RT+h)/K;vec2 q=sqrt(1.5708*x);vec2 k=q/((q-1.)*max(c,0.)+1.);if(c<0.)k=q*(1.+ -c*6.);return K*exp(-max(h,0.)/K)*k;}
vec3 tr(vec2 o){return exp(-(BR*o.x*1.+vec3(.00065,.00188,.00008)*o.x*.9+BM*1.11*o.y*uBr));}
vec3 air(vec3 d,vec3 s,float mx,out vec3 T){vec3 p=vec3(0.,RT+.03,0.);float t=min(sph(p,d,RA).y,mx),c=dot(d,s);vec3 R=vec3(0.),M=vec3(0.);vec2 o=vec2(0.);float a=0.;const int N=18;
for(int i=0;i<N;i++){float b=t*pow(float(i+1)/float(N),2.),dt=b-a;vec3 x=p+d*(a+b)*.5;a=b;float h=length(x)-RT;vec2 e=exp(-max(h,0.)/vec2(8.,1.2))*dt;vec3 w=tr(o+e*.5+ep(x,s));R+=w*e.x;M+=w*e.y;o+=e;}T=tr(o);
float pr=.0597*(1.+c*c),g=.76,pm=.1194*((1.-g*g)*(1.+c*c))/((2.+g*g)*pow(1.+g*g-2.*g*c,1.5));vec3 ms=(R*BR*.055+M*BM*.05)*vec3(1.,1.,1.1);return 20.*(R*BR*pr+M*BM*pm*uBr+ms);}`,px=`precision highp float;precision highp sampler3D;varying vec2 v;uniform sampler3D N;uniform sampler2D av;uniform vec3 s;uniform float t,gr,mel,uBr,couv;uniform vec2 dec;
${dx}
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
 vec3 fi=(ciel*tv+C)*.40;fi=max(mix(vec3(dot(fi,vec3(.25,.6,.15))),fi,1.10),0.);vec4 r=vec4(fi,tv*(1.-ci*.8));vec4 b=texture2D(av,v);gl_FragColor=mix(b,r,mel);}`;async function Sf(i,e,t){let n=await new Promise((I,K)=>{let ae=new Image;ae.onload=()=>I(ae),ae.onerror=K,ae.src=t}),r=96,s=document.createElement("canvas");s.width=n.width,s.height=n.height;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0);let c=o.getImageData(0,0,s.width,s.height).data,a=new Uint8Array(r*r*r);for(let I=0;I<r;I++){let K=I%12*r,ae=(I/12|0)*r;for(let ne=0;ne<r;ne++)for(let ce=0;ce<r;ce++)a[I*r*r+ne*r+ce]=c[((ae+ne)*s.width+K+ce)*4]}let l=new Rr(a,r,r,r);l.format=Vr,l.type=nn,l.minFilter=l.magFilter=Gt,l.wrapS=l.wrapT=l.wrapR=jt,l.unpackAlignment=1,l.needsUpdate=!0;let u=()=>{let I=new dn(Xl,Yl,{type:bn,minFilter:Gt,magFilter:Gt,depthBuffer:!1,generateMipmaps:!1});return I.texture.wrapS=jt,I.texture.wrapT=Rn,I},f=u(),h=u(),d=u(),v=0,A=0,x=0,m=0,M=new en({depthTest:!1,depthWrite:!1,blending:mi,uniforms:{N:{value:l},av:{value:h.texture},s:{value:e},t:{value:0},gr:{value:0},mel:{value:1},uBr:{value:1.5},couv:{value:.385},dec:{value:{x:3.1,y:7.4}}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:px}),T=new ui,g=new Ki(-1,1,1,-1,0,1),N=new Ye(new xt(2,2),M);N.frustumCulled=!1,T.add(N);let E=new en({side:Xt,depthWrite:!1,uniforms:{a:{value:h.texture},b:{value:d.texture},f:{value:1},s:{value:e},bas:{value:null}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform sampler2D a,b;uniform vec3 s;uniform float f;float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 v=normalize(d);float e=asin(clamp(v.y,0.,1.));vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,sqrt(e/1.5707963));u.y=max(u.y,.006);vec4 c=mix(texture2D(a,u),texture2D(b,u),f);vec3 k=c.rgb;float m=dot(v,s),an=acos(clamp(m,-1.,1.));
 #ifndef SANS_SOLEIL
 k+=c.a*c.a*vec3(1.,.58,.27)*(60.*smoothstep(.0062,.0050,an)+1.1*exp(-an*26.)+.22*exp(-an*7.));
 #endif
 gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),p=new Ye(new Ft(500,64,32),E);p.frustumCulled=!1,p.renderOrder=10;function b(){let I=v%Yr,K=v/Yr|0,ae=Xl/Yr,ne=Yl/uc,ce=i.getRenderTarget(),B=i.autoClear;if(i.autoClear=!1,d.scissorTest=!0,d.scissor.set(I*ae,K*ne,ae,ne),d.viewport.set(0,0,Xl,Yl),M.uniforms.av.value=h.texture,M.uniforms.t.value=m,M.uniforms.gr.value=A%8,M.uniforms.mel.value=A?.34:1,i.setRenderTarget(d),i.render(T,g),i.setRenderTarget(ce),i.autoClear=B,++v===Yr*uc){v=0,A++;let Z=f;return f=A>1?h:d,h=d,d=Z,A===1&&(f=u()),m=x,E.uniforms.b.value=h.texture,E.uniforms.a.value=A>1?f.texture:h.texture,E.uniforms.f.value=0,!0}return E.uniforms.f.value=v/(Yr*uc),!1}let D=null;return{voute:p,dome:E,m:M,carreau:b,get carte(){return h.texture},get cible(){return h},get cycles(){return A},avance(I){x+=I},temps(I){x=m=I},total:Yr*uc}}var Zl=4.627578119180662,mx=-1.25,Jl={calme:{a:[.01,.022,.0016],prof:[.01,.04,.046],clair:[.05,.17,.15],ecume:0,voir:0,bord:.45,vit:.8},clapot:{a:[.009,.013,.0012],prof:[.006,.034,.034],clair:[.05,.2,.15],ecume:0,voir:0,bord:.3,vit:.28},mistral:{a:[.07,.2,.007],prof:[.005,.026,.05],clair:[.05,.21,.23],ecume:1,voir:0,bord:1.5,vit:1.25},calanque:{a:[.018,.03,.0022],prof:[.006,.08,.1],clair:[.06,.34,.32],ecume:0,voir:1,bord:.35,vit:.85}},bf=`uniform sampler2DArray W;uniform float t,vit;uniform vec3 am;
// une echelle de vagues : pente (xy) et hauteur (z), lissee entre deux instants
vec3 va(vec2 p,float L,float a,float c,float s,float dec){vec2 q=mat2(c,s,-s,c)*p/L;float f=fract(t*vit*sqrt(14./L)/4.8+dec)*24.,i=floor(f);vec3 v=mix(texture(W,vec3(q,i)).xyz,texture(W,vec3(q,mod(i+1.,24.))).xyz,f-i);v=vec3((v.xy-.5)*7.5*${Zl.toFixed(4)}*14./L,(v.z-.5)*8.)*a;v.xy=mat2(c,-s,s,c)*v.xy;return v;}`;async function wf(i,e,t,n="clapot"){let r=await new Promise((M,T)=>{let g=new Image;g.onload=()=>M(g),g.onerror=T,g.src=i}),s=256,o=document.createElement("canvas");o.width=r.width,o.height=r.height;let c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(r,0,0);let a=new Uint8Array(s*s*4*24);for(let M=0;M<24;M++)a.set(c.getImageData(M%6*s,(M/6|0)*s,s,s).data,M*s*s*4);let l=new Zi(a,s,s,24);l.format=wn,l.type=nn,l.magFilter=Gt,l.minFilter=vi,l.generateMipmaps=!0,l.wrapS=l.wrapT=jt,l.anisotropy=2,l.needsUpdate=!0;let u=150,f=130,h=[],d=[];for(let M=0;M<=f;M++)for(let T=0;T<=u;T++){let g=T/u*2-1,N=M/f;h.push(Math.sign(g)*(Math.abs(g)*34+Math.pow(Math.abs(g),5)*2400),0,-.02-N*42-Math.pow(N,5)*2600)}for(let M=0;M<f;M++)for(let T=0;T<u;T++){let g=M*(u+1)+T,N=g+u+1;d.push(g,g+1,N,N,g+1,N+1)}let v=new st;v.setAttribute("position",new Ke(new Float32Array(h),3)),v.setIndex(d);let A=new en({uniforms:{W:{value:l},t:{value:0},vit:{value:1},am:{value:new ie},ca:t.dome.uniforms.a,cb:t.dome.uniforms.b,cf:t.dome.uniforms.f,sol:{value:e},prof:{value:new qe},clair:{value:new qe},ecume:{value:0},voir:{value:0},bord:{value:1},bat:{value:0},gau:{value:0},dig:{value:[new Pe,new Pe,new Pe]}},vertexShader:`${bf}varying vec3 w;void main(){vec3 p=position;float d=length(p-cameraPosition),k=exp(-d*.03);if(k>.02)p.y+=(va(p.xz,14.,am.x,1.,0.,0.).z+va(p.xz,61.,am.y,.83,.557,.37).z)*k;p.y+=${mx.toFixed(2)};w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`precision highp sampler2DArray;${bf}varying vec3 w;uniform sampler2D ca,cb;uniform float cf,ecume,voir,bord;uniform vec3 sol,prof,clair;uniform float bat,gau;uniform vec2 dig[3];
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
 vec2 S=a.xy*wi.x+b.xy*wi.y+c.xy*wi.z;if(bat>.5&&w.z>-9.&&w.x>-12.&&D<45.){float ge=smoothstep(-12.,2.,w.x)*smoothstep(-9.,-1.2,w.z);vec3 e=va(p*vec2(1.,1.35),2.3,.0021,.35,.937,.13);S+=(e.xy*1.25+c.xy*2.6*wi.z)*ge*exp(-fw*9.);}vec3 vv=${(Zl*Zl).toFixed(4)}*vec3(am.x*am.x,am.y*am.y*.0527,am.z*am.z*12.9);float al=sqrt(.0030+2.*dot(vv,1.-wi*wi)),per=1.-wi.x;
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
 gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),x=M=>{let T=Jl[M],g=A.uniforms;g.am.value.set(...T.a),g.prof.value.setRGB(...T.prof),g.clair.value.setRGB(...T.clair);for(let N of["ecume","voir","bord","vit"])g[N].value=T[N]};x(n);let m=new Ye(v,A);return m.frustumCulled=!1,m.renderOrder=1,{mer:m,m:A,choix:x}}function yt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},c=i[0].morphTargetsRelative,a=new st;a.morphTargetsRelative=c;let l=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let v in f.attributes){if(!n.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(f.attributes[v]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let v in f.morphAttributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[v].length!==i[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;o[v]===void 0&&(o[v]=[]),o[v].push(f.morphAttributes[v]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let v;if(t)v=f.index.count;else if(f.attributes.position!==void 0)v=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,v,u),l+=v}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let v=0;v<d.count;++v)f.push(d.getX(v)+u);u+=i[h].attributes.position.count}a.setIndex(f)}for(let u in s){let f=Af(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let A=0;A<o[u].length;++A)d.push(o[u][A][h]);let v=Af(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(v)}}}return a}function Af(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?mn:u.gpuType;if(r===-1&&(r=f),r!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),c=new Ke(o,t,n),a=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=a/t;for(let h=0,d=u.count;h<d;h++)for(let v=0;v<t;v++){let A=u.getComponent(h,v);c.setComponent(h+f,v,A)}}else o.set(u.array,a);a+=u.count*t}return r!==void 0&&(c.gpuType=r),c}var gx=new Float64Array(1),U2=new Int32Array(gx.buffer);var Tf={nuit:["#21405f","#7a2a20","#e9e4d8"],rouge:["#8a2a1e","#3a3f45","#efe9dc"],vert:["#17473f","#7c2d22","#efe9dc"],noir:["#2a2d31","#8c2f22","#e9e4d8"]},Zr=-1.15,Kl=8.1,Ue=Zr-Kl,Ef=-1.25,Ln=5.2,$l=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),xx=i=>Ln+2.9*(1-$l(-2.2,1.2,i))+.5*(1-$l(-12,-3,i)),Ks=i=>{let e=Math.max(0,(i-Ef)/9.9);return-7.2-4.6*Math.pow(e,1.15)};function nr(i,e){let t=Math.min(1,Math.max(0,(e-Ef)/9)),n=21-9*t,r=Math.min(1,Math.max(0,(i-Ks(e))/n)),s=1.55+1.25*t,o=Kl*(1-Math.pow(1-r,s));o=Math.sqrt(o*o+.02);let c=$l(60,74,i);return Math.min(Kl,o)*(1-c*(.34-.26*t))}var Rf=(i=>{let e=i.indexOf("getDirectionalLightInfo(");return i.slice(0,e)+i.slice(e).replace("( directLight.visible && receiveShadow ) ? getShadow(","( directLight.visible && receiveShadow && dot(geometryNormal,directLight.direction)>0. ) ? getShadow(").replace("RE_Direct( directLight,","if(dot(geometryNormal,directLight.direction)>0.)RE_Direct( directLight,")})(lt.lights_fragment_begin),_i=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",Rf).replace("#include <lights_fragment_maps>","{vec3 nm=inverseTransformDirection(geometryNormal,viewMatrix),rm=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);irradiance+=cube_(nm);radiance+=cube_(rm)*.3183;}")},ir=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",Rf).replace("#include <lights_fragment_maps>","irradiance+=cube_(inverseTransformDirection(geometryNormal,viewMatrix));")};async function Cf(i,e,t={}){let n=new kt,r=S=>new Promise((y,ee)=>n.load("quai/"+S+".webp?v=1",pe=>{pe.colorSpace=Nt,pe.anisotropy=Math.min(S.endsWith("_r")?1:4,i.capabilities.getMaxAnisotropy()),y(pe)},0,ee)),[s,o,c,a]=await Promise.all(["coque","coque_r","boite","boite_r"].map(r)),l=new Mt,u="vec3 rou(float r,float g){return mix(vec3(.16,.052,.019),vec3(.055,.021,.012),g)*(.7+.6*r);}",f=t.cube,h={c1:{value:new qe},c2:{value:new qe},c3:{value:new qe}},d=S=>{let y=Tf[S]||Tf.rouge;h.c1.value.set(y[0]),h.c2.value.set(y[1]),h.c3.value.set(y[2])};d(t.coque||"rouge");let v=96,A=16,x=[],m=[],M=[],T=S=>{let y=x.length/3;for(let ee=0;ee<=v;ee++){let pe=ee/v,de=pe<.55?.24*pe/.55:.24+.76*(pe-.55)/.45;for(let Me=0;Me<=A;Me++){let be=Me/A,me=-2.4+(Ln+2.4)*be,Se;Se=Ks(me)+(74-Ks(me))*de,me=-2.4+(xx(Se)+2.4)*be,Se=Ks(me)+(74+.07*(me-2)-Ks(me))*de,x.push(Se,me,Ue+S*nr(Se,me)),m.push((Se+12)/86,(me+2.5)/11.5)}}for(let ee=0;ee<v;ee++)for(let pe=0;pe<A;pe++){let de=y+ee*(A+1)+pe,Me=de+A+1;S>0?M.push(de,Me,de+1,de+1,Me,Me+1):M.push(de,de+1,Me,de+1,Me+1,Me)}};T(1),T(-1);{let S=x.length/3;for(let y=0;y<=A;y++){let ee=-2.4+(Ln+2.4)*y/A,pe=74+.07*(ee-2),de=nr(74,ee);for(let Me of[1,-1])x.push(pe,ee,Ue+Me*de),m.push((60+Me*de)/86,(ee+2.5)/11.5)}for(let y=0;y<A;y++){let ee=S+y*2;M.push(ee,ee+1,ee+2,ee+2,ee+1,ee+3)}}let g=new st;g.setAttribute("position",new Ke(new Float32Array(x),3)),g.setAttribute("uv",new Ke(new Float32Array(m),2)),g.setIndex(M),g.computeVertexNormals();let N=new _t({map:s,normalMap:o,normalScale:new Pe(.3,.3),roughness:.5,side:Vt});N.onBeforeCompile=S=>{Object.assign(S.uniforms,h),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;uniform vec3 c1,c2,c3;float rgB;${u}`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(map,vMapUv*vec2(9.3,4.1)+.37).rgb;float d2=exp(-length(vViewPosition)*.07);float lg=smoothstep(-.14,-.10,pB.y+.05*(K.g-.5));
vec3 c=mix(c2,c1,lg);c*=.62+.76*K.g;c=mix(c,c*1.6+.012,smoothstep(.55,.95,K.g)*.35);c*=1.+(K2.g-.5)*.5*d2;
c=mix(c,c3*(.72+.5*K.g),K.b*.92);float r=clamp(K.r+(K2.r-.1)*.35*d2*smoothstep(.08,.4,K.r),0.,1.);c=mix(c,rou(r,K2.g),smoothstep(.16,.75,r));
float al=smoothstep(.15,-.15,pB.y+1.0+.35*(K.g-.5));c=mix(c,vec3(.018,.026,.012),al*.85);c*=mix(1.,.55,smoothstep(-.55,-1.0,pB.y));
if(!gl_FrontFacing)c=vec3(.05,.10,.075);rgB=mix(mix(.44,.62,1.-K.g),.92,smoothstep(.15,.6,r));rgB=mix(rgB,.22,smoothstep(-.6,-1.,pB.y));diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),_i(S,f)};let E=new Ye(g,N);l.add(E);let p=[],b=[],D=new qe,I=(S,y)=>{let ee=S.attributes.position.count,pe=new Float32Array(ee*3);D.set(y);for(let de=0;de<ee;de++)pe.set([D.r,D.g,D.b],de*3);return S.setAttribute("color",new Ke(pe,3)),S.deleteAttribute("uv"),S.index?S.toNonIndexed():S},K=(S,y,ee,pe,de,Me,be,me=p)=>{let Se=new Tt(y-S,pe-ee,Me-de);Se.translate((S+y)/2,(ee+pe)/2,(de+Me)/2),me.push(I(Se,be))},ae=new Pt,ne=new ie(0,1,0),ce=(S,y,ee,pe,de=6)=>{let Me=new ie(...S),be=new ie(...y).sub(Me),me=be.length(),Se=new Qe(ee,ee,me,de,1);Se.applyQuaternion(ae.setFromUnitVectors(ne,be.normalize())),Se.translate((S[0]+y[0])/2,(S[1]+y[1])/2,(S[2]+y[2])/2),p.push(I(Se,pe))},B="#d9d4c6",Z="#5c6266",$="#5a2c22",F="#17191b",Y="#c08a1e",W=(S,y,ee=B,pe=1.5,de=1.05)=>{for(let Me=0;Me<S.length-1;Me++){let[be,me]=S[Me],[Se,Ne]=S[Me+1],ze=Math.hypot(Se-be,Ne-me),re=Math.max(1,Math.round(ze/pe));for(let Te=0;Te<=re;Te++){let Ie=be+(Se-be)*Te/re,Fe=me+(Ne-me)*Te/re;ce([Ie,y,Fe],[Ie,y+de,Fe],.022,ee,4)}for(let Te of[.38,.72,1.05])ce([be,y+Te*de,me],[Se,y+Te*de,Ne],Te>1?.026:.016,ee,4)}};{let S=[],y=[],ee=(de,Me,be,me,Se)=>{let Ne=S.length/3;for(let ze=0;ze<=me;ze++){let re=de+(Me-de)*ze/me,Te=nr(re,be)-.05;S.push(re,be,Ue+Te,re,be,Ue-Te)}for(let ze=0;ze<me;ze++){let re=Ne+ze*2;y.push(re,re+2,re+1,re+1,re+2,re+3)}};ee(-11.1,-2.3,7,26),ee(-2.6,74,Ln,44);let pe=new st;pe.setAttribute("position",new Ke(new Float32Array(S),3)),pe.setIndex(y),pe.computeVertexNormals(),p.push(I(pe.toNonIndexed(),$))}K(-2.4,-2.25,Ln,7.02,Ue-nr(-2.45,5.2)+.12,Ue+nr(-2.45,5.2)-.12,B),K(2.4,55.2,Ln,6.5,Ue-6.4,Ue+6.4,"#3c4246");let se=[2.9,16,29.1,42.2],Q=12.19,oe=2.59;for(let S of se){for(let y of[S+.15,S+Q-.15])for(let ee of[1,-1])K(y-.16,y+.16,Ln,6.6,Ue+ee*7.35-.16,Ue+ee*7.35+.16,Z),ce([y,Ln,Ue+ee*6.5],[y,6.5,Ue+ee*7.3],.05,Z,4);K(S,S+Q,6.48,6.6,Ue-7.5,Ue+7.5,Z)}for(let S of[15.1,28.2,41.3]){for(let y=0;y<=6;y++)K(S+.38,S+.52,Ln,11.6,Ue-7.5+y*2.5-.07,Ue-7.5+y*2.5+.07,Z);for(let y of[6.6,9.1,11.6])K(S+.12,S+.78,y-.08,y,Ue-7.6,Ue+7.6,Z);W([[S+.45,Ue+7.6],[S+.45,Ue-7.6]],11.6,Y,2.5)}W([[1.3,Zr-.12],[43.4,Zr-.12]],Ln,B,1.55),W([[47.2,Zr-.12],[62,Zr-.14],[73.6,Ue+7.2],[73.9,Ue-7.2]],Ln,B,1.55);for(let S of[1,-1]){let y=new Qe(.55,.55,1.2,18);y.rotateX(Math.PI/2),y.translate(-4.4,7.75,Ue+S*1.5),p.push(I(y,"#3c5a4a")),K(-5.1,-3.7,7,7.35,Ue+S*1.5-.75,Ue+S*1.5+.75,Z);for(let ee of[0,.55])ce([-7.6+ee,7,Ue+S*2.2],[-7.6+ee,7.55,Ue+S*2.2],.14,F,10)}ce([-6.3,7,Ue],[-6.3,15.5,Ue],.16,B,10),ce([-6.3,14.2,Ue-1],[-6.3,14.2,Ue+1],.05,B),K(-6.5,-6.1,15.4,15.75,Ue-.18,Ue+.18,F),ce([-6.3,13.5,Ue],[-2.5,7,Ue],.05,B);{let ee=Ue+nr(-5.6,5.55),pe=new Qe(.55,.6,.3,18);pe.rotateX(Math.PI/2),pe.rotateX(.42),pe.rotateY(-.52),pe.translate(-5.6,5.55,ee-.02),p.push(I(pe,"#2a2d30")),ce([-5.6,5.55+.25,ee+.16],[-5.6-.05,5.55-.9,ee-.16],.13,F,8),ce([-5.6-.75,5.55-.72,ee-.24],[-5.6+.62,5.55-.85,ee+.18],.17,F,8),ce([-5.6-.75,5.55-.72,ee-.24],[-5.6-.85,5.55-.05,ee-.08],.1,F,6),ce([-5.6+.62,5.55-.85,ee+.18],[-5.6+.72,5.55-.15,ee+.3],.1,F,6)}let H=56.2,G=65.4,ue=7.1;[[5.2,ue],[7.9,ue],[10.6,6.6],[13.3,6.6],[16,6.6]].forEach(([S,y],ee)=>{K(H+(ee>1?.5:0),G-ee*.25,S,S+2.7,Ue-y,Ue+y,B),K(H-.35+(ee>1?.5:0),G+.7-ee*.25,S+2.6,S+2.74,Ue-y-.75,Ue+y+.75,"#b9b5a8"),ee<4&&W([[G+.6-ee*.25,Ue+y+.7],[H-.3+(ee>1?.5:0),Ue+y+.7]],S+2.74,B,1.6);for(let pe=0;pe<4;pe++){let de=H+1.35+(ee>1?.4:0)+pe*1.95;K(de,de+.62,S+1.15,S+1.95,Ue+y-.02,Ue+y+.035,"#0d1216",b),K(de-.07,de+.69,S+1.08,S+2.02,Ue+y-.02,Ue+y+.022,"#9f9b8f")}for(let pe=0;pe<6;pe++){let de=Ue-y+1+pe*2.25;K(H+(ee>1?.5:0)-.035,H+(ee>1?.5:0)+.02,S+1.15,S+1.95,de,de+.7,"#0d1216",b)}}),K(H+.2,G-2.6,18.7,21.5,Ue-5.6,Ue+5.6,B),K(H+.1,G-2.5,19.75,20.75,Ue-5.65,Ue+5.65,"#0a0f13",b);for(let S=0;S<=10;S++)K(H+.05,H+.14,19.7,20.8,Ue-5.66+S*1.13-.05,Ue-5.66+S*1.13+.05,B);for(let S=0;S<=5;S++)K(H+.15+S*1.32,H+.25+S*1.32,19.7,20.8,Ue+5.6,Ue+5.69,B);K(H-.1,G-2.2,21.5,21.66,Ue-5.9,Ue+5.9,"#b9b5a8"),K(H+.3,H+2.6,18.56,18.7,Ue-8.7,Ue+8.7,"#b9b5a8");for(let S of[1,-1])K(H+.35,H+.42,18.7,19.8,Ue+S*5.6+(S>0?0:-3.1),Ue+S*5.6+(S>0?3.1:0),B),K(H+.35,H+2.55,18.7,19.8,Ue+S*8.66-.03,Ue+S*8.66+.03,B),ce([H+1.4,16,Ue+S*6.6],[H+1.4,18.56,Ue+S*8.3],.09,B);W([[G-2.3,Ue+5.8],[H,Ue+5.8],[H,Ue-5.8]],21.66),ce([H+3.2,21.6,Ue],[H+3.2,28.5,Ue],.2,B,10);for(let[S,y]of[[24.2,1.7],[26.4,1.2]])ce([H+3.2,S,Ue-y],[H+3.2,S,Ue+y],.06,B),K(H+2.3,H+2.55,S+.25,S+.47,Ue-y,Ue+y,"#e9e4d8"),ce([H+2.42,S,Ue],[H+2.42,S+.25,Ue],.1,Z);for(let S of[1,-1])ce([H+3.2,27,Ue],[H+5.2,21.6,Ue+S*1.6],.05,B);for(let[S,y,ee]of[[2,3.5,3.2],[2.4,-3.8,4.1],[5.1,4.4,2.2]])ce([H+S,21.6,Ue+y],[H+S,21.6+ee,Ue+y],.025,B,4);K(66.6,70.2,Ln,14.2,Ue-2.4,Ue+2.4,B),K(66.9,70,14.2,19,Ue-1.7,Ue+1.7,"#16263b"),K(66.88,70.02,15.9,17.2,Ue-1.72,Ue+1.72,"#c9782b");for(let S of[-.8,0,.8])ce([68.3,19,Ue+S],[68.5,20,Ue+S],.22,F,10);{let S=new Qe(.95,.95,4.4,16);S.scale(1,1,1),S.rotateZ(Math.PI/2),S.translate(61,9.4,Ue+8.55);let y=I(S,"#c4561c");K(59.4,60.1,10.2,10.7,Ue+8.2,Ue+8.9,"#c4561c"),p.push(y);for(let ee of[59.3,62.7])ce([ee,7.9,Ue+7.1],[ee,11.6,Ue+8.5],.11,B),ce([ee,11.6,Ue+8.5],[ee,10.2,Ue+8.55],.03,F,4);for(let ee of[-1,1]){let pe=new Qe(.25,.95,1,16);pe.rotateZ(-ee*Math.PI/2),pe.translate(61+ee*2.7,9.4,Ue+8.55),p.push(I(pe,"#c4561c"))}}{let S=[45.6,5.1,-.55],y=[35.4,.28,.55];for(let ee of[0,.8]){ce([S[0],S[1],S[2]+ee],[y[0],y[1],y[2]+ee],.07,"#a9adb0"),ce([S[0],S[1]+1,S[2]+ee],[y[0],y[1]+1,y[2]+ee],.03,"#a9adb0");for(let pe=0;pe<=8;pe++){let de=pe/8,Me=S[0]+(y[0]-S[0])*de,be=S[1]+(y[1]-S[1])*de,me=S[2]+(y[2]-S[2])*de+ee;ce([Me,be,me],[Me,be+1,me],.022,"#a9adb0",4)}}for(let ee=0;ee<30;ee++){let pe=(ee+.5)/30,de=S[0]+(y[0]-S[0])*pe,Me=S[1]+(y[1]-S[1])*pe,be=S[2]+(y[2]-S[2])*pe;K(de-.13,de+.13,Me-.02,Me+.02,be,be+.8,"#777c80")}K(45.3,47.2,5.1,5.2,Zr-.3,.3,Z)}for(let S=-15;S<70;S+=8.5)if(S>-4){let y=new Qe(.5,.5,2.1,16);y.rotateZ(Math.PI/2),y.translate(S,-.55,-.58),p.push(I(y,"#131313"))}let z=[-16.5,-5.5,12.5,27.5];for(let S of z){let y=new Vn([[0,0],[.34,0],[.34,.05],[.24,.08],[.2,.13],[.19,.35],[.2,.58],[.28,.64],[.3,.7],[.28,.77],[.2,.82],[0,.84]].map(ee=>new Pe(...ee)),40);y.translate(S,0,.78),p.push(I(y,"#4a4f52"));{let ee=new Qe(.308,.3,.05,40);ee.translate(S,.7,.78),p.push(I(ee,"#c9921f"))}K(S-.42,S+.42,0,.035,.36,1.2,"#33302c")}let te=new _t({vertexColors:!0,roughness:.62,side:Vt});te.onBeforeCompile=S=>{S.uniforms.cq={value:s},S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;nB=normal;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;uniform sampler2D cq;float rgB;${u}`).replace("#include <color_fragment>",`#include <color_fragment>
{vec2 u=vec2((pB.x+pB.z*1.3)*.031,pB.y*.083);if(abs(nB.y)>.7)u=pB.xz*.07;vec3 K=texture2D(cq,u).rgb;vec3 c=diffuseColor.rgb*(.72+.5*K.g);float r=smoothstep(.25,.9,K.r)*smoothstep(.02,.10,dot(diffuseColor.rgb,vec3(.333)));diffuseColor.rgb=mix(c,rou(K.r,K.g),r*.75);rgB=mix(mix(.97,.55,smoothstep(.01,.06,dot(c,vec3(.333)))),.9,r);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),_i(S,f)};let le=new Ye(yt(p),te);l.add(le);let w=new _t({vertexColors:!0,roughness:.07,metalness:0,emissive:"#ffb45e",emissiveIntensity:1});w.onBeforeCompile=S=>{S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <emissivemap_fragment>","{vec3 i=floor(vec3(pB.x/1.95-.3,(pB.y-5.2)/2.7,pB.z/2.25));float h=fract(sin(dot(i,vec3(12.9,78.2,37.7)))*43758.5);totalEmissiveRadiance*=pB.y<18.?step(.72,h)*1.3:.10;}")};let k=new Ye(yt(b),w);l.add(k);let J=.036,L=[],q=(S,y,ee,pe,de=1)=>{let be=.2+J,me=S[0]-y,Se=S[2]-.78,Ne=Math.hypot(me,Se),ze=Math.atan2(Se,me)+de*Math.acos(be/Ne),re=[y+Math.cos(ze)*be,ee,.78+Math.sin(ze)*be],Te=[];for(let Ve=0;Ve<=18;Ve++){let Be=1-Math.pow(1-Ve/18,1.6);Te.push(new ie(S[0]+(re[0]-S[0])*Be,S[1]+(re[1]-S[1])*Be-pe*4*Be*(1-Be),S[2]+(re[2]-S[2])*Be))}let Ie=46,Fe=2.85;for(let Ve=1;Ve<=Ie;Ve++){let Be=Ve/Ie,tt=ze+de*Be*Fe*6.2832,It=ee-Be*Fe*J*2.02;Te.push(new ie(y+Math.cos(tt)*be,It,.78+Math.sin(tt)*be))}let Oe=ze+de*Fe*6.2832,He=ee-Fe*J*2.02;for(let[Ve,Be,tt]of[[.25,-.02,.03],[.5,-.06,.1],[.75,-.12,.2],[1,-.2,.32]])Te.push(new ie(y+Math.cos(Oe+de*Ve)*(be+tt),Math.max(J+.02,He+Be),.78+Math.sin(Oe+de*Ve)*(be+tt)));let je=new pi(new In(Te,!1,"centripetal"),230,J,8),Le=je.attributes.uv,ct=new Float32Array(Le.count*3);for(let Ve=0;Ve<Le.count;Ve++){let Be=.72+.28*Math.abs(Math.sin(Le.getY(Ve)*12.566));ct.set([.5*Be,.4*Be,.25*Be],Ve*3)}je.setAttribute("color",new Ke(ct,3)),je.userData.l=1,L.push(je.toNonIndexed());{let Ve=Te[Te.length-1],Be=new Ft(J*1.12,10,8);Be.translate(Ve.x,Ve.y,Ve.z);let tt=Be.attributes.uv;for(let Yt=0;Yt<tt.count;Yt++)tt.setXY(Yt,0,0);let It=new Float32Array(tt.count*3);for(let Yt=0;Yt<tt.count;Yt++)It.set([.1,.085,.06],Yt*3);Be.setAttribute("color",new Ke(It,3)),L.push(Be.toNonIndexed())}},O=S=>Ue+nr(S,7.3)+.05;q([-9.2,7.25,O(-9.2)],-16.5,.55,.55),q([-8.6,7.25,O(-8.6)],-16.5,.325,.8),q([-3.4,7.25,O(-3.4)],-5.5,.5,.12),q([-2.2,7.2,O(-2.2)],12.5,.5,.6,-1);let j=new Ye(yt(L),(()=>{let S=new _t({vertexColors:!0,roughness:.95});return S.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uT=uv;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <color_fragment>",`#include <color_fragment>
{float L=LONG;float a=uT.x*230.*1.;float w=fwidth(uT.y*3.+uT.x*260.);float h=abs(fract(uT.y*3.+uT.x*260.)-.5)*2.;diffuseColor.rgb*=mix(1.,.45+.75*sqrt(h),clamp(1.2-w*2.,0.,1.));}`.replace("float L=LONG;float a=uT.x*230.*1.;","")),_i(y,f)},S})());l.add(j);let he=new Tt(Q,oe,2.44),_=he.attributes.uv,C={px:[1024,0,205,218],nx:[1024,256,205,218],py:[1024,512,1024,205],ny:[1024,512,1024,205],pz:[0,0,1024,218],nz:[0,0,1024,218]},P=new Float32Array(48);["px","nx","py","ny","pz","nz"].forEach((S,y)=>{let[ee,pe,de,Me]=C[S];for(let be=0;be<4;be++){let me=y*4+be,Se=_.getX(me),Ne=_.getY(me);_.setXY(me,(ee+1+Se*(de-2))/2048,1-(pe+1+(1-Ne)*(Me-2))/1024),y<2?P[me*2]=256/2048:y>3&&(P[me*2+1]=-256/1024)}}),he.setAttribute("saut",new Ke(P,2));let V=["#8a3a28","#27476b","#2f6a63","#b57d2c","#bdb6a4","#6d767c","#a84d22","#3d6244","#1f3350","#7b2a2a"],X=7,R=()=>(X=X*16807%2147483647)/2147483647,xe=[],Ce=[3,4,5,5];se.forEach((S,y)=>{for(let ee=0;ee<6;ee++){let pe=Ce[y]-(R()<.3?1:0);ee===0&&(pe=[2,4,3,5][y]);for(let de=0;de<pe;de++)xe.push([S,6.6+de*(oe+.012),Ue+7.5-1.25-ee*2.5])}});let _e=new _t({map:c,normalMap:a,normalScale:new Pe(1,1),roughness:.6});_e.onBeforeCompile=S=>{S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 teinte;attribute vec2 saut;varying vec4 vT;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vT=teinte;vMapUv+=saut*teinte.w;vNormalMapUv+=saut*teinte.w;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vT;float rgB;${u}`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb;vec3 c=vT.rgb*(.45+1.1*K.g);c=mix(c,vec3(.62,.60,.55)*(.5+K.g),K.b*.9);c=mix(c,rou(K.r,K.g),smoothstep(.18,.8,K.r));rgB=mix(.56,.92,smoothstep(.15,.6,K.r));diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),_i(S,f)};let ge=new vn(he,_e,xe.length),Ae=new Float32Array(xe.length*4),Ee=new ot;return xe.forEach(([S,y,ee],pe)=>{let de=R()*4|0,Me=de===0?[1,8,0][R()*3|0]:de===1?[2,6,7][R()*3|0]:R()*V.length|0;D.set(V[Me]).multiplyScalar(.8+.4*R()),Ae.set([D.r,D.g,D.b,de],pe*4),Ee.makeTranslation(S+Q/2+(R()-.5)*.03,y+oe/2,ee+(R()-.5)*.03),ge.setMatrixAt(pe,Ee)}),he.setAttribute("teinte",new fi(Ae,4)),ge.frustumCulled=!1,l.add(ge),l.traverse(S=>{S.isMesh&&(S.castShadow=S.receiveShadow=!0,S.renderOrder=-1)}),k.castShadow=!1,{pile:S=>{let y=he.clone(),ee=new vn(y,_e,S.length),pe=new Float32Array(S.length*4);return S.forEach(([de,Me,be,me],Se)=>{let Ne=R()*4|0;D.set(V[R()*V.length|0]).multiplyScalar(.8+.4*R()),pe.set([D.r,D.g,D.b,Ne],Se*4),Ee.makeRotationY(me||0).setPosition(de,Me+oe/2,be),ee.setMatrixAt(Se,Ee)}),y.setAttribute("teinte",new fi(pe,4)),ee.computeBoundingSphere(),ee.castShadow=ee.receiveShadow=!0,ee},G:l,BO:z,vitres:k,pieces:le,cq:s,couleur:d,n:xe.length,tri:()=>l.children.reduce((S,y)=>S+(y.geometry.index?y.geometry.index.count:y.geometry.attributes.position.count)/3*(y.count||1),0)}}async function Pf(i,{leger:e,cube:t,pieces:n,brume:r,grain:s,sansCloture:o,sansRoute:c,sansPins:a,sansVille:l}){let u=new Mt,f=[],h=[],d=new qe,v=11,A=()=>(v=v*16807%2147483647)/2147483647,x=(G,ue)=>{let ve=G.attributes.position.count,z=new Float32Array(ve*3);d.set(ue);for(let te=0;te<ve;te++)z.set([d.r,d.g,d.b],te*3);return G.setAttribute("color",new Ke(z,3)),G.deleteAttribute("uv"),G.index?G.toNonIndexed():G},m=(G,ue,ve,z,te,le,w,k=f)=>{let J=new Tt(ue-G,z-ve,le-te);J.translate((G+ue)/2,(ve+z)/2,(te+le)/2),k.push(x(J,w))},M=new Pt,T=new ie(0,1,0),g=(G,ue,ve,z,te=6,le=ve)=>{let w=new ie(...G),k=new ie(...ue).sub(w),J=k.length(),L=new Qe(le,ve,J,te,1);L.applyQuaternion(M.setFromUnitVectors(T,k.normalize())),L.translate((G[0]+ue[0])/2,(G[1]+ue[1])/2,(G[2]+ue[2])/2),f.push(x(L,z))},N=(G,ue,ve,z,te,le,w=Math.PI)=>{let k=document.createElement("canvas");k.width=512,k.height=Math.round(512*ue/G);let J=k.getContext("2d");ve(J,k.width,k.height);let L=new pn(k);L.colorSpace=wt,L.anisotropy=4;let q=new _t({map:L,roughness:.6});q.onBeforeCompile=j=>e(j,t);let O=new Ye(new xt(G,ue),q);O.rotation.y=w,O.position.set(z,te,le),u.add(O)},E=(G,ue,ve,z,te,le)=>{G.fillStyle=le,G.font=`700 ${te}px Oswald`,G.textAlign="center",G.textBaseline="middle",G.fillText(ue,ve,z)};try{await document.fonts.load("700 40px Oswald")}catch{}let p=[],b=(G,ue,ve)=>p.push([G,ue,ve]),D="#6f777b",I=33.6,K=[],ae=[],ne=[],ce=[],B=[],Z=["#d9b98a","#cfa27a","#e0cba4","#c98f6c","#d8c3b0","#c7b08e","#dcae80"],$=(G,ue,ve,z,te,le,w,k)=>{let J=new ie(...G),L=new ie(...ue).sub(J).cross(new ie(...ve).sub(J)).normalize();for(let[q,O]of[[G,z],[ue,te],[ve,le]])K.push(...q),ae.push(...O),ne.push(w.r,w.g,w.b),ce.push(k),B.push(L.x,L.y,L.z)},F=(G,ue,ve,z,te,le,w,k)=>{$(G,ue,ve,[0,0],[te,0],[te,le],w,k),$(G,ve,z,[0,0],[te,le],[0,le],w,k)},Y=(G,ue,ve,z,te,le=0)=>{let w=new qe(Z[A()*Z.length|0]).lerp(new qe("#a39c92"),.35).multiplyScalar(.4+.2*A()),k=1+Math.floor(A()*90),J=new qe("#a65a3c").lerp(new qe("#8a7566"),.35).multiplyScalar(.42+.25*A()),L=G+ve,q=ue+z,O=le+te;F([L,le,ue],[G,le,ue],[G,O,ue],[L,O,ue],ve,te,w,k),F([G,le,ue],[G,le,q],[G,O,q],[G,O,ue],z,te,w,k),F([L,le,q],[L,le,ue],[L,O,ue],[L,O,q],z,te,w,k);let j=.5,he=1.1+z*.1,_=ue+z/2;if(F([L+j,O-.1,ue-j],[G-j,O-.1,ue-j],[G-j,O+he,_],[L+j,O+he,_],ve,1,J,-k),F([G-j,O-.1,q+j],[L+j,O-.1,q+j],[L+j,O+he,_],[G-j,O+he,_],ve,1,J,-k),$([G,O,ue],[G,O,q],[G,O+he,_],[0,0],[0,0],[0,0],w,-.5),$([L,O,q],[L,O,ue],[L,O+he,_],[0,0],[0,0],[0,0],w,-.5),A()<.7){let C=new qe("#b98d6e"),P=G+ve*(.2+.6*A());F([P+1.1,O,_-.3],[P,O,_-.3],[P,O+he+1.1,_-.3],[P+1.1,O+he+1.1,_-.3],1,1,C,-.5)}};for(let[G,ue,ve,z]of[[66,0,11.5,1],[86,2,16,1],[112,6,17,1],[146,13,16,1.15],[186,22,15,1.3]]){let te=-G*1.55;for(;te<G*1.55;){let le=(8+A()*9)*z;A()>.06&&Y(te,G+A()*3,le-.05,12,ve*(.72+.5*A()),ue),te+=le}}let W=new st;for(let[G,ue,ve]of[["position",K,3],["uv",ae,2],["color",ne,3],["graine",ce,1],["normal",B,3]])W.setAttribute(G,new Ke(new Float32Array(ue),ve));let se=new _t({vertexColors:!0,roughness:.9});se.onBeforeCompile=G=>{G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
attribute float graine;varying float gS;varying vec2 uF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gS=graine;uF=uv;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
varying float gS;varying vec2 uF;vec3 feu=vec3(0.);float hf(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float bo_(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*smoothstep(b+w,b-w,p);return q.x*q.y;}`).replace("#include <color_fragment>",`#include <color_fragment>
if(gS>0.){float gS=floor(gS+.5);vec2 u=uF/vec2(2.55,3.05),c=floor(u),f=u-c,w=max(fwidth(u)*.6,vec2(.004));float h=hf(c+gS),rz=step(c.y,.5);vec3 b=diffuseColor.rgb;b*=.86+.14*hf(c*.0+gS)+.10*sin(uF.x*.7+gS)*sin(uF.y*.5);
vec3 vo=hf(vec2(gS,3.))<.5?vec3(.25,.31,.30):(hf(vec2(gS,5.))<.5?vec3(.16,.22,.17):vec3(.42,.38,.33));
float fe=bo_(f,vec2(.31,.14),vec2(.69,.80),w),vg=bo_(f,vec2(.13,.13),vec2(.30,.81),w)+bo_(f,vec2(.70,.13),vec2(.87,.81),w),ca=bo_(f,vec2(.27,.09),vec2(.73,.85),w),cl=step(.72,h);
vec3 e=mix(b,b*1.18,ca);e=mix(e,mix(vec3(.035,.045,.055),vo,cl),fe);e=mix(e,vo*.9,vg);float li=step(.60,h)*step(h,.72)*fe;feu=vec3(1.,.58,.24)*li*.55;
float bd=smoothstep(.06,.0,abs(f.y-.985))*.5;e*=1.-bd*.45;vec3 rc=mix(b*.72,vec3(.05,.05,.05),bo_(fract(uF/vec2(3.8,3.05)),vec2(.14,.02),vec2(.86,.78),w));diffuseColor.rgb=mix(e,rc,rz);}
else if(gS<-.6){diffuseColor.rgb*=.80+.20*sin(uF.x*9.)*smoothstep(1.,.2,fwidth(uF.x)*6.);}`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),e(G,t),r(G,46e3)};let Q=new Ye(W,se);l||u.add(Q);{let G=[],ue=[],z=j=>62*Math.exp(-Math.pow((j+70)/85,2))+36*Math.exp(-Math.pow((j-190)/120,2))+30*Math.exp(-Math.pow((j+330)/130,2))+5*Math.sin(j*.045)+2.6*Math.sin(j*.13+1)+14;for(let j=0;j<=120;j++){let he=-520+1040*j/120;G.push(he,-2,232,he,z(he)*.55,262,he,z(he),310)}for(let j=0;j<120;j++)for(let he=0;he<2;he++){let _=j*3+he;ue.push(_,_+1,_+3,_+3,_+1,_+4)}let te=new st;te.setAttribute("position",new Ke(new Float32Array(G),3)),te.setIndex(ue),te.computeVertexNormals();let le=[];le.push(x(te,"#5d6147"));let w=(j,he,_,C,P,V,X)=>m(j,he,_,C,P,V,X,le),k=-70,J=78;w(k-16,k+16,J-8,J+1,300,318,"#7d7263"),w(k-5,k+12,J,J+11,303,313,"#8f8474"),w(k-11,k-5,J,J+27,304,312,"#948977");let L=new Qe(.6,3.1,5,10);L.translate(k-8,J+29.5,308),le.push(x(L,"#c9b48c")),w(k-8.7,k-7.3,J+32,J+38,307.3,308.7,"#d9a441");let q=new kn(5.2,2);q.scale(1,1.1,1),q.translate(k+7,J+11,308),le.push(x(q,"#a9a79c"));let O=new _t({vertexColors:!0,roughness:1,side:Vt});O.onBeforeCompile=j=>{e(j,t),r(j,12e4)},u.add(new Ye(yt(le),O))}if(i==="a"){if(!c){let ue=new xt(420,32);ue.rotateX(-Math.PI/2),ue.translate(0,.012,50.2);let ve=new _t({map:s,roughness:.9});ve.onBeforeCompile=w=>{w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,wP.xz*.55).rgb,K2=texture2D(map,wP.xz*.037+.3).rgb;float z=wP.z,x=wP.x,w=fwidth(z)+.01;vec3 c=vec3(.060,.058,.057)*(.55+.9*K.r)*(.6+.8*K2.r);float tro=smoothstep(39.,39.+w,z)*1.;
c=mix(vec3(.19,.165,.14)*(.5+K.r)*(.6+.8*K2.r),c,tro);c=mix(c,vec3(.20,.175,.15)*(.5+K.r),smoothstep(56.,56.+w,z));float li=smoothstep(.07+w,.07,abs(z-47.5))*step(.45,fract(x/6.))+smoothstep(.06+w,.06,abs(z-39.6))+smoothstep(.06+w,.06,abs(z-55.4));c=mix(c,vec3(.5,.47,.42),clamp(li,0.,1.)*(.35+.7*K2.r)*step(39.2,z));diffuseColor.rgb=c;`),e(w,t),r(w,6e4)};let z=new Ye(ue,ve);if(u.add(z),m(-210,210,0,.14,38.8,39.05,"#8d8479"),m(-210,210,0,.14,55.95,56.2,"#8d8479"),!o){let w=[-11.2,-3.6];for(let[L,q]of[[-80,w[0]-.3],[w[1]+.3,80]]){m(L,q,0,.42,I-.14,I+.14,"#67625a");let O=Math.round((q-L)/2.6);for(let V=0;V<=O;V++){let X=L+(q-L)*V/O;g([X,.3,I],[X,2.9,I],.036,D,8),g([X,2.9,I],[X,3.25,I+.3],.024,D,5)}for(let V of[.5,1.7,2.86])g([L,V,I],[q,V,I],.018,D,5);for(let V of[.25,.6,.95])g([L,2.9+.35*V,I+.3*V],[q,2.9+.35*V,I+.3*V],.008,"#8d9397",4);let j=q-L,he=new xt(j,2.4),_=he.attributes.uv;for(let V=0;V<_.count;V++)_.setXY(V,_.getX(V)*j,_.getY(V)*2.4);he.translate(0,1.68,0),he.translate((L+q)/2,0,I);let C=new _t({color:"#8f989c",roughness:.5,transparent:!0,side:Vt,depthWrite:!1});C.onBeforeCompile=V=>{V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <color_fragment>","vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.085,w=fwidth(k);vec2 d=abs(fract(k)-.5);vec2 l=smoothstep(.5-.05-w,vec2(.5-.05)+w*.4,d)*min(vec2(1.),.10/max(w,vec2(.10))*1.15);diffuseColor.a=clamp(max(l.x,l.y)+.0*l.x,0.,1.)*.95;"),e(V,t)};let P=new Ye(he,C);P.renderOrder=20,u.add(P)}for(let L of w)m(L-.3,L+.3,0,3.1,I-.3,I+.3,"#6f675c"),m(L-.37,L+.37,3.1,3.24,I-.37,I+.37,"#7d7467");let k=w[0]+.35,J=w[1]-.35;for(let L of[.18,1.2,2.55])m(k,J,L-.05,L+.05,I-.04,I+.04,"#2f4d5e");for(let L of[k,(k+J)/2,J])m(L-.05,L+.05,.13,2.6,I-.04,I+.04,"#2f4d5e");for(let L=k+.16;L<J;L+=.16)g([L,.2,I],[L,2.55,I],.014,"#37596c",5);N(1.5,.9,(L,q,O)=>{L.fillStyle="#e7e2d4",L.fillRect(0,0,q,O),L.fillStyle="#8a2a1e",L.fillRect(0,0,q,O*.34),E(L,"QUAI 3",q/2,O*.18,80,"#f2ecdd"),E(L,"ACC\xC8S R\xC9SERV\xC9",q/2,O*.55,64,"#23282c"),E(L,"AUX DOCKERS",q/2,O*.82,64,"#23282c")},(k+J)/2+1.9,1.75,I-.06)}let te=-1.6,le=36.2;m(te,te+2.8,0,.16,le,le+2.6,"#67625a"),m(te+.08,te+2.72,.16,1.05,le+.08,le+2.52,"#9c9686"),m(te+.08,te+2.72,2.25,2.55,le+.08,le+2.52,"#9c9686"),m(te-.2,te+3,2.55,2.68,le-.25,le+2.85,"#8a2a1e");for(let w of[te+.08,te+1.36,te+2.62])m(w,w+.1,1.05,2.25,le+.08,le+.18,"#9c9686");m(te+.14,te+2.66,1.05,2.25,le+.12,le+2.48,"#1a1d1f",h),g([-3.2,0,37],[-3.2,1.05,37],.11,"#c9921f",10);for(let w=0;w<9;w++)g([-3.2-w*.75,1,37],[-3.95-w*.75,1,37],.045,w%2?"#a52a1c":"#e9e4d8",8);g([-9.9,0,37],[-9.9,.95,37],.05,D);for(let[w,k]of[[-24,39.6],[-13,39.6],[4,39.6],[17,39.6],[30,39.6],[-34,55.2],[-6,55.2],[22,55.2]]){let J=k<45?1:-1;g([w,0,k],[w,7.2,k],.085,"#3c4448",8,.05),g([w,7.1,k],[w,7.5,k+J*1.5],.04,"#3c4448",6),m(w-.14,w+.14,7.42,7.54,k+J*1.35,k+J*2,"#3c4448"),b(w,7.38,k+J*1.7)}}let G=(ue,ve,z)=>{g([ue,0,ve],[ue+.5,z*.72,ve],.2,"#4b3a2c",7,.13);for(let te=0;te<4;te++){let le=te*1.57+A();g([ue+.5,z*.68,ve],[ue+.5+Math.cos(le)*1.7,z*.9,ve+Math.sin(le)*1.5],.07,"#4b3a2c",5,.04)}for(let te=0;te<34;te++){let le=.45+A()*.65,w=new kn(le,1),k=w.attributes.position,J=w.attributes.normal;for(let O=0;O<k.count;O++){let j=Math.round(k.getX(O)/le*9),he=Math.round(k.getY(O)/le*9),_=Math.round(k.getZ(O)/le*9),C=.72+.5*Math.abs(Math.sin(j*1.7+he*3.1+_*2.3+te)),P=Math.hypot(j,he,_)||1;k.setXYZ(O,k.getX(O)*C,k.getY(O)*C*.55,k.getZ(O)*C),J.setXYZ(O,j/P,he/P+.25,_/P)}let L=A()*6.28,q=Math.sqrt(A())*2.9;w.translate(ue+.5+Math.cos(L)*q,z*.95+A()*.75-q*.13,ve+Math.sin(L)*q),f.push(x(w,["#2b361f","#38442a","#434c2c","#323c22"][A()*4|0]))}};a||(G(-29,58.6,9),G(-17.5,59,10.5),G(8.5,58.7,9.6),G(13.5,60,8.4),G(29,58.8,10.2),G(-44,59,9),G(44,59,9.6))}else{let G=O=>new Promise((j,he)=>new kt().load("quai/"+O+".webp?v=1",_=>{_.colorSpace=Nt,_.wrapS=Wt,_.anisotropy=4,j(_)},0,he)),[ue,ve]=await Promise.all([G("mur"),G("mur_r")]),z=160,te=4.6,le=[-11.4,-4.2],w=[];for(let[O,j,he]of[[-80,le[0],0],[le[1],80,0],[le[0],le[1],3.55]]){let _=new xt(j-O,te-he);_.rotateY(Math.PI);let C=_.attributes.uv;_.translate((O+j)/2,(te+he)/2,I);for(let P=0;P<C.count;P++)C.setXY(P,(-_.attributes.position.getX(P)+80)/18,_.attributes.position.getY(P)/te);w.push(_)}let k=(O,j,he,_)=>{let C=new Tt(j-O,he,.3+I-_);C.translate((O+j)/2,he/2,(_+I+.3)/2);let P=C.attributes.uv,V=C.attributes.position;for(let X=0;X<P.count;X++)P.setXY(X,(V.getX(X)+V.getZ(X)*.6+O*2.7)/18,Math.min(.935,V.getY(X)/te));w.push(C)};for(let O=-77;O<80;O+=7.6){let j=O+.6;j>le[0]-.9&&j<le[1]+.9||k(j-.32,j+.32,4.6,I-.22)}for(let O of le)k(O-.32,O+.32,4.95,I-.26);let J=new _t({map:ue,normalMap:ve,normalScale:new Pe(1,1),roughness:.92});J.onBeforeCompile=O=>{O.uniforms.gra={value:s},O.vertexShader=O.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),O.fragmentShader=O.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(gra,wP.xy*.9).rgb;float ba=smoothstep(1.27,1.25,wP.y);vec3 c=mix(vec3(.30,.245,.18),vec3(.165,.072,.045),K.b);c=mix(c,vec3(.215,.19,.155),ba);if(wP.y>4.36)c=vec3(.21,.195,.17);c*=(.38+1.24*K.g)*(.78+.44*K2.r);c=mix(c,vec3(.055,.048,.038),K.r*.85);c*=.72+.28*smoothstep(0.,.5,wP.y);diffuseColor.rgb=c;"),e(O,t)};let L=new Ye(yt(w),J);u.add(L),m(-80,80,4.6,4.74,I-.12,I+.5,"#6e6658");for(let O=0;O<18;O++){let j=le[0]+.32+O*(le[1]-le[0]-.64)/18,he=j+(le[1]-le[0]-.64)/18;m(j+.012,he-.012,.08,3.5,I+(O%2?.1:.13),I+.2,"#2c5a63")}for(let O of[.35,1.8,3.3])m(le[0]+.32,le[1]-.32,O-.07,O+.07,I+.03,I+.14,"#264d55");m((le[0]+le[1])/2-.04,(le[0]+le[1])/2+.04,.08,3.5,I,I+.14,"#1e3d44"),g([(le[0]+le[1])/2-.5,1.3,I-.02],[(le[0]+le[1])/2+.5,1.3,I-.02],.03,"#1b1d1f"),N(2.5,.8,(O,j,he)=>{O.fillStyle="#8a2a1e",O.fillRect(0,0,j,he),E(O,"QUAI 3",j/2,he*.53,120,"#f0e8d6")},(le[0]+le[1])/2,4.08,I-.03);for(let O of[-16.5,-1.2,6.4,14,21.6]){g([O,3.75,I],[O,3.95,I-.55],.025,"#24282a");let j=new Qe(.06,.24,.2,14);j.translate(O,3.86,I-.6),f.push(x(j,"#24404a")),b(O,3.76,I-.6)}g([10.9,0,I-.09],[10.9,4.5,I-.09],.06,"#5d4a3a",8),g([-19,0,I-.09],[-19,4.5,I-.09],.06,"#5d4a3a",8);let q=(O,j,he)=>{for(let _=0;_<he;_++){let C=_*.15,P=(A()-.5)*.08;for(let V=0;V<6;V++)m(O+P+V*.205,O+P+V*.205+.15,C+.12,C+.145,j,j+.8,"#8a6a45");for(let V of[0,.36,.7])m(O+P,O+P+1.18,C+.02,C+.12,j+V,j+V+.09,"#6f5435")}};q(2.2,32.55,7),q(3.6,32.5,4)}let oe=n.clone();oe.onBeforeCompile=n.onBeforeCompile;let H=new Ye(yt(f.length?f:[x(new Tt(.01,.01,.01),"#000")]),oe);if(H.castShadow=H.receiveShadow=!0,u.add(H),h.length){let G=new _t({color:"#0c1114",roughness:.12,emissive:"#ffb060",emissiveIntensity:.05});G.onBeforeCompile=ue=>e(ue,t),u.add(new Ye(yt(h),G))}if(p.length){let G=p.map(([ue,ve,z])=>{let te=new kn(i==="a"?.16:.1,1);return te.scale(1,.45,1),te.translate(ue,ve,z),x((te.index,te),"#ffffff")});u.add(new Ye(yt(G),new qt({color:new qe(6,3.6,1.5)})))}return u.children.forEach(G=>{G.material.isMeshStandardMaterial&&G!==Q&&(G.receiveShadow=!0)}),Q.renderOrder=2,u}var ut=33.6,Dn=[-11.2,-3.6];async function If({leger:i,cube:e,usure:t,grain:n}){let r=new Mt,s=[],o=[],c=new qe,a=5,l=()=>(a=a*16807%2147483647)/2147483647,u=(F,Y,W=0)=>{let se=F.attributes.position.count,Q=new Float32Array(se*4);c.set(Y);for(let oe=0;oe<se;oe++)Q.set([c.r,c.g,c.b,W],oe*4);return F.setAttribute("peint",new Ke(Q,4)),F.deleteAttribute("uv"),F.index?F.toNonIndexed():F},f=(F,Y,W,se,Q,oe,H,G=0)=>{let ue=new Tt(Y-F,se-W,oe-Q);ue.translate((F+Y)/2,(W+se)/2,(Q+oe)/2),s.push(u(ue,H,G))},h=new Pt,d=new ie(0,1,0),v=(F,Y,W,se,Q=6,oe=0)=>{let H=new ie(...F),G=new ie(...Y).sub(H),ue=G.length(),ve=new Qe(W,W,ue,Q,1);ve.applyQuaternion(h.setFromUnitVectors(d,G.normalize())),ve.translate((F[0]+Y[0])/2,(F[1]+Y[1])/2,(F[2]+Y[2])/2),s.push(u(ve,se,oe))},A=F=>new Promise((Y,W)=>new kt().load("quai/"+F+".webp?v=1",se=>{se.colorSpace=Nt,se.wrapS=Wt,se.anisotropy=4,Y(se)},0,W)),[x,m]=await Promise.all([A("mur"),A("mur_r")]),M=(F,Y,W,se,Q,oe,H,G=0,ue=.018)=>{let ve=Y-F,z=se-W,te=oe-Q,le=[],w=[],k=[],J=(he,_,C,P,V,X,R)=>{let xe=le.length/3;for(let[Ce,_e]of[[0,0],[1,0],[1,1],[0,1]])le.push(he[0]+_[0]*P*Ce+C[0]*V*_e,he[1]+_[1]*P*Ce+C[1]*V*_e,he[2]+_[2]*P*Ce+C[2]*V*_e),w.push(X+P*Ce/18,R+V*_e/4.6);k.push(xe,xe+1,xe+2,xe,xe+2,xe+3)},L=G*.42/4.6+5e-4,q=ue;J([Y-q,W,Q],[-1,0,0],[0,1,0],ve-2*q,z-q,H,L),J([F+q,W,oe],[1,0,0],[0,1,0],ve-2*q,z-q,H+.21,L),J([F,W,Q+q],[0,0,1],[0,1,0],te-2*q,z-q,H+.37,L),J([Y,W,oe-q],[0,0,-1],[0,1,0],te-2*q,z-q,H+.55,L),J([Y-q,se,Q+q],[-1,0,0],[0,0,1],ve-2*q,te-2*q,H+.1,L+.006);let O=(he,_,C,P)=>{let V=le.length/3;for(let X of[he,_,C,P])le.push(...X),w.push(H+(X[0]+X[2])/18,L+Math.min(.08,(X[1]-W)/4.6));k.push(V,V+1,V+2,V,V+2,V+3)};O([Y-q,se-q,Q],[F+q,se-q,Q],[F+q,se,Q+q],[Y-q,se,Q+q]),O([F+q,W,Q],[F,W,Q+q],[F,se-q,Q+q],[F+q,se-q,Q]),O([Y,W,Q+q],[Y-q,W,Q],[Y-q,se-q,Q],[Y,se-q,Q+q]),O([F,se-q,oe-q],[F,se-q,Q+q],[F+q,se,Q+q],[F+q,se,oe-q]),O([Y,se-q,Q+q],[Y,se-q,oe-q],[Y-q,se,oe-q],[Y-q,se,Q+q]);let j=new st;j.setAttribute("position",new Ke(new Float32Array(le),3)),j.setAttribute("uv",new Ke(new Float32Array(w),2)),j.setIndex(k),j.computeVertexNormals(),o.push(j)},T=new _t({map:x,normalMap:m,normalScale:new Pe(1.2,1.2),side:Vt,roughness:.94});T.onBeforeCompile=F=>{F.uniforms.gra={value:n},F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb;vec2 g=vec2(wP.x+wP.z*.7,wP.y+wP.z*.3);vec3 A=texture2D(gra,g*1.4).rgb,B=texture2D(gra,g*.21+.3).rgb;vec3 c=mix(vec3(.165,.150,.128),vec3(.125,.118,.108),B.r);c*=(.30+1.4*K.g)*(.55+.9*A.r);
float bas=smoothstep(.55,.0,wP.y+.25*(B.r-.5)),hau=smoothstep(.15,.75,B.g*.5+A.r*.5);c=mix(c,c*vec3(.34,.33,.27),bas*.85);c=mix(c,vec3(.050,.056,.026)*(.5+A.r),bas*smoothstep(.45,.7,B.r)*.7);c=mix(c,c*.55,K.r*.5);diffuseColor.rgb=c;`),i(F,e)};let g=[[Dn[0]-.62,Dn[0]],[Dn[1],Dn[1]+.62]];g.forEach(([F,Y],W)=>{f(F+.02,Y-.02,.3,3.2,ut-.292,ut+.292,"#2e2a24"),M(F-.06,Y+.06,0,.34,ut-.38,ut+.38,.11+W*.3,0,.03);{let se=W?[.44,.36,.41,.35,.45,.38,.41]:[.38,.45,.36,.43,.37,.44,.37],Q=.34;se.forEach((oe,H)=>{let G=()=>l()*.018;M(F+G(),Y-G(),Q,Q+oe-.004-l()*.006,ut-.31+G(),ut+.31-G(),.07+H*.173+W*.41,H%3,.012+l()*.022),Q+=oe})}M(F-.09,Y+.09,3.14,3.27,ut-.41,ut+.41,.5+W*.2,1,.03),M(F+.03,Y-.03,3.27,3.36,ut-.28,ut+.28,.8+W*.1,2,.04)});let N=[[-46,g[0][0]],[g[1][1],46]];for(let[F,Y]of N){f(F,Y,.02,.45,ut-.13,ut+.13,"#2e2a24");let W=Math.round((Y-F)/1.5);for(let Q=0;Q<W;Q++){let oe=F+(Y-F)*Q/W;M(oe+.003,oe+(Y-F)/W-.003,0,.36,ut-.15+(l()-.5)*.008,ut+.15,l()*4,l()*3|0,.014)}let se=Math.round((Y-F)/1.1);for(let Q=0;Q<se;Q++){let oe=F+(Y-F)*Q/se;M(oe+.003,oe+(Y-F)/se-.003,.36,.47,ut-.2+(l()-.5)*.008,ut+.2,l()*4,l()*3|0,.022)}}let E=new Ye(yt(o),T);r.add(E);let p="#59626a",b="#043650",D="#14181a",I=(F,Y)=>{let W=new xt(Y-F,2.42,Math.ceil((Y-F)/.65),4),se=W.attributes.position,Q=W.attributes.uv,oe=Y-F;for(let H=0;H<se.count;H++){let G=se.getX(H)+(F+Y)/2,ue=se.getY(H)+1.7,ve=G*1.31%1,z=Math.sin(Math.PI*(ue-.49)/2.42)*(.035+.03*Math.sin(G*.83)+.02*Math.sin(G*2.1));Q.setXY(H,G,ue+.012*Math.sin(G*1.3)),se.setXYZ(H,G,ue,ut+z)}return W.computeVertexNormals(),W},K=[];for(let[F,Y]of N){let W=Math.round((Y-F)/2.6),se=(Y-F-.1)/W;for(let Q=0;Q<=W;Q++){let oe=F+.05+se*Q,H=(l()-.5)*.02;v([oe,.44,ut-.02],[oe+H,2.93,ut-.02],.032,p,10),v([oe+H,2.92,ut-.02],[oe+H,3.28,ut-.3],.02,p,8);let G=new Ft(.034,10,6);G.translate(oe+H,2.935,ut-.02),s.push(u(G,p)),f(oe-.07,oe+.07,.47,.485,ut-.1,ut+.08,p);for(let ue of[.62,1.15,1.7,2.25,2.8])f(oe-.037,oe+.037,ue-.012,ue+.012,ut-.057,ut+.02,"#747d84");Q%4===2&&v([oe,2.5,ut],[oe+1.05,.5,ut+.02],.02,p,8)}for(let Q of[.56,1.7,2.86])v([F,Q,ut+.012],[Y,Q,ut+.012],.0065,"#7c858b",5);for(let Q of[.18,.58,.98]){let oe=2.92+.36*Q,H=ut-.02-.28*Q;for(let G=0;G<W;G++){let ue=F+.05+se*G;for(let ve=0;ve<4;ve++){let z=te=>-.2*te*(1-te);v([ue+se*ve/4,oe+z(ve/4),H],[ue+se*(ve+1)/4,oe+z((ve+1)/4),H],.0045,"#6a7076",4)}if(Math.abs(ue)<24)for(let ve=0;ve<12;ve++){let z=(ve+.5)/12,te=ue+se*z,le=oe-.05*4*z*(1-z);v([te-.018,le-.022,H],[te+.018,le+.022,H],.0028,"#6a7076",3),v([te+.016,le-.018,H-.014],[te-.016,le+.018,H+.014],.0028,"#6a7076",3)}}}K.push(I(F+.02,Y-.02))}let ae=new _t({color:"#656e75",roughness:.5,transparent:!0,side:Vt,depthWrite:!1});ae.onBeforeCompile=F=>{F.uniforms.usu={value:t},F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;uniform sampler2D usu;`).replace("#include <color_fragment>",`// fil losange de 5 cm : deux brins qui passent l'un sur l'autre ; au loin il devient un simple voile
vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.0735,w=max(fwidth(k),vec2(1e-4));vec2 c=abs(fract(k)-.5);float e=.040;vec2 l=clamp((e-(.5-c))/w+.5,0.,1.)*min(vec2(1.),1.);vec2 loin=vec2(2.*e);l=mix(l,loin,smoothstep(.30,.75,w));float a=1.-(1.-l.x)*(1.-l.y);if(a<.01)discard;
vec3 R=texture2D(usu,uG*vec2(.05,.16)).rgb;vec2 s=(fract(k)-.5);float cr=clamp(1.-(.5-max(c.x,c.y))/e,0.,1.);diffuseColor.rgb*=mix(1.,.45+.9*cr,1.-smoothstep(.2,.5,w.x));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.045,.020),clamp(R.r*1.1+smoothstep(.95,.55,uG.y)*.5*R.g,0.,1.));diffuseColor.a=a;`),i(F,e)};let ne=new Ye(yt(K),ae);ne.renderOrder=20,r.add(ne);{let F=Dn[0]+.06,Y=Dn[1]-.06,W=ut-.02,se=.16,Q=2.72;f(F-7,Y,0,.022,W-.03,W+.03,"#3a3330"),f(F,Y,se,se+.14,W-.05,W+.05,b,1),f(F,Y,Q-.08,Q,W-.04,W+.04,b,1),f(F,Y,1.18,1.24,W-.03,W+.03,b,1);for(let H of[F,F+(Y-F)/3,F+(Y-F)*2/3,Y-.08])f(H,H+.08,se+.14,Q-.08,W-.04,W+.04,b,1);let oe=Math.round((Y-F)/.125);for(let H=1;H<oe;H++){let G=F+.04+(Y-F-.08)*H/oe;f(G-.011,G+.011,se+.14,Q+.17,W-.011,W+.011,b,1);let ue=new Qe(.001,.0165,.08,4);ue.rotateY(Math.PI/4),ue.translate(G,Q+.21,W),s.push(u(ue,b,1))}for(let H=0;H<3;H++){let G=F+(Y-F)*H/3+.08,ue=F+(Y-F)*(H+1)/3;v([G,se+.14,W+.035],[ue,1.18,W+.035],.014,b,6,1)}for(let H of[F+.9,Y-.9]){let G=new Qe(.085,.085,.05,20);G.rotateX(Math.PI/2),G.translate(H,.105,W),s.push(u(G,D)),f(H-.13,H+.13,.13,.2,W-.045,W+.045,b,1)}f(Y-.3,Y-.06,1.02,1.4,W-.07,W+.07,"#20282c",1),v([Y-.2,1.28,W-.07],[Y-.2,1.28,W-.13],.011,"#8a8f92",8),v([Y-.2,1.28,W-.125],[Y-.33,1.28,W-.125],.011,"#8a8f92",8);for(let H of[2.45])f(Dn[1]-.02,Dn[1]+0,H-.2,H+.2,W-.1,W+.1,p);for(let[H,G]of g){let ue=(H+G)/2;v([ue,2.62,ut-.31],[ue,2.62,ut-.47],.016,D,8),f(ue-.03,ue+.03,2.54,2.7,ut-.325,ut-.305,D);let ve=new Qe(.03,.15,.11,18);ve.translate(ue,2.66,ut-.5),s.push(u(ve,D))}}let ce=new _t({roughness:.5});ce.onBeforeCompile=F=>{F.uniforms.usu={value:t},F.uniforms.gra={value:n},F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>",`vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,B=texture2D(gra,u*.43+.2).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.8+.4*A.r);
float ec=smoothstep(.60,.66,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y)),ha=smoothstep(.53,.60,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y));vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r)*(.7+.6*B.g);c=mix(c,c*1.5+.03,(ha-ec)*vC.a*.8);float r=mix(smoothstep(.35,.9,R.r+.35*smoothstep(.8,.1,wP.y)*A.r)*.75,ec,vC.a);c=mix(c,ro,r);rgM=mix(mix(.48,.85,vC.a)+.2*(A.r-.5),.93,r);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(F,e)};let B=new Ye(yt(s),ce);r.add(B);try{await document.fonts.load("700 40px Oswald")}catch{}let Z=(F,Y,W,se,Q,oe)=>{let H=document.createElement("canvas");H.width=640,H.height=Math.round(640*Y/F);let G=H.getContext("2d"),ue=H.width,ve=H.height;oe(G,ue,ve);let z=3,te=()=>(z=z*16807%2147483647)/2147483647;for(let J=0;J<46;J++){let L=te()*ue,q=20+te()*ve*.5,O=G.createLinearGradient(0,0,0,q);O.addColorStop(0,`rgba(60,38,22,${.05+.14*te()})`),O.addColorStop(1,"rgba(60,38,22,0)"),G.save(),G.translate(L,te()<.6?0:te()*ve*.6),G.fillStyle=O,G.fillRect(0,0,1+te()*5,q),G.restore()}for(let[J,L]of[[22,22],[ue-22,22],[22,ve-22],[ue-22,ve-22]]){let q=G.createRadialGradient(J,L+4,3,J,L+6,26);q.addColorStop(0,"rgba(74,30,12,.95)"),q.addColorStop(1,"rgba(74,30,12,0)"),G.fillStyle=q,G.fillRect(J-28,L-22,56,60),G.fillStyle="#4a4f52",G.beginPath(),G.arc(J,L,8,0,7),G.fill()}for(let J=0;J<9;J++){let L=te()<.5?te()*14:ue-te()*14,q=te()*ve;G.fillStyle="#3b2115",G.beginPath(),G.ellipse(L,q,3+te()*9,2+te()*7,te()*3,0,7),G.fill()}let le=new pn(H);le.colorSpace=wt,le.anisotropy=8;let w=new _t({map:le,color:"#8c8c8c",roughness:.8});w.onBeforeCompile=J=>i(J,e);let k=new Ye(new xt(F,Y),w);k.rotation.y=Math.PI,k.position.set(W,se,Q),k.receiveShadow=!0,r.add(k)},$=(F,Y,W,se,Q,oe,H=2)=>{F.fillStyle=oe,F.font=`700 ${Q}px Oswald`,F.letterSpacing=H+"px",F.textAlign="center",F.textBaseline="middle",F.fillText(Y,W+H/2,se)};Z(1.35,.9,(Dn[0]+Dn[1])/2,1.82,ut-.075,(F,Y,W)=>{F.fillStyle="#d9d3c2",F.fillRect(0,0,Y,W),F.fillStyle="#7c2018",F.fillRect(0,0,Y,W*.4),F.strokeStyle="#22282c",F.lineWidth=7,F.strokeRect(9,9,Y-18,W-18),$(F,"QUAI 3",Y/2,W*.22,128,"#ece5d3",6),$(F,"ACC\xC8S R\xC9SERV\xC9",Y/2,W*.56,70,"#22282c",3),$(F,"AUX DOCKERS",Y/2,W*.79,70,"#22282c",3)}),Z(.46,.46,g[1][0]+.31,1.72,ut-.322,(F,Y,W)=>{F.fillStyle="#b7862a",F.fillRect(0,0,Y,W),F.strokeStyle="#1c1e1f",F.lineWidth=18,F.strokeRect(20,20,Y-40,W-40),$(F,"DANGER",Y/2,W*.27,128,"#1c1e1f",4),$(F,"ENGINS EN",Y/2,W*.55,92,"#1c1e1f",3),$(F,"MAN\u0152UVRE",Y/2,W*.76,92,"#1c1e1f",3)});{let F=g.map(([Y,W])=>{let se=new Ft(.052,12,8);return se.translate((Y+W)/2,2.575,ut-.5),se});r.add(new Ye(yt(F),new qt({color:new qe(7,4.2,1.8)})))}{let F=new xt(92,.9);F.rotateX(-Math.PI/2),F.translate(0,.012,ut-.42);let Y=new qt({color:"#0c0906",transparent:!0,depthWrite:!1});Y.onBeforeCompile=se=>{se.vertexShader=se.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),se.fragmentShader=se.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <color_fragment>",`float d=${(ut-.15).toFixed(2)}-wP.z;diffuseColor.a=.62*exp(-max(d,0.)*7.)*mix(1.,.25,step(${Dn[0].toFixed(2)},wP.x)*step(wP.x,${Dn[1].toFixed(2)}));`)};let W=new Ye(F,Y);W.renderOrder=12,r.add(W)}return E.castShadow=E.receiveShadow=B.castShadow=B.receiveShadow=ne.receiveShadow=!0,r}var hc=[[-45.5,1],[-29.5,1],[-13.5,1],[2.5,1],[18.5,1],[34.5,1],[-37.5,-1],[-21.5,-1],[-5.5,-1],[10.5,-1],[26.5,-1],[42.5,-1]],fc=33.75,vx=38.9,ni=39.2,Jr=55.4,dc=6.9,Lf=i=>i>0?38.35:56.15,Df=1.75;async function Nf({leger:i,cube:e,brume:t,usure:n,grain:r}){let s=new Mt,o=[],c=[],a=new qe,l=17,u=()=>(l=l*16807%2147483647)/2147483647,f=(B,Z,$=0)=>{let F=B.attributes.position.count,Y=new Float32Array(F*4);a.set(Z);for(let W=0;W<F;W++)Y.set([a.r,a.g,a.b,$],W*4);return B.setAttribute("peint",new Ke(Y,4)),B.deleteAttribute("uv"),B.index?B.toNonIndexed():B},h=(B,Z,$,F,Y,W,se,Q=0,oe=o)=>{let H=new Tt(Z-B,F-$,W-Y);H.translate((B+Z)/2,($+F)/2,(Y+W)/2),oe.push(f(H,se,Q))},d=new Pt,v=new ie(0,1,0),A=(B,Z,$,F,Y=8,W=0,se=$)=>{let Q=new ie(...B),oe=new ie(...Z).sub(Q),H=oe.length(),G=new Qe(se,$,H,Y,1);G.applyQuaternion(d.setFromUnitVectors(v,oe.normalize())),G.translate((B[0]+Z[0])/2,(B[1]+Z[1])/2,(B[2]+Z[2])/2),o.push(f(G,F,W))},x=await new Promise((B,Z)=>new kt().load("quai/route.webp?v=1",$=>{$.colorSpace=Nt,$.wrapS=$.wrapT=Wt,$.anisotropy=4,B($)},0,Z)),m=new xt(900,110);m.rotateX(-Math.PI/2),m.translate(0,0,fc+55);let M=new _t({map:r,roughness:.9});M.onBeforeCompile=B=>{B.uniforms.rou={value:x},B.uniforms.lam={value:hc.map(([Z,$])=>new Pe(Z,Lf($)+$*Df))},B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D rou;uniform vec2 lam[${hc.length}];float rgS;vec3 nS;float hr(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`float x=wP.x,z=wP.z,D=length(vViewPosition),pr=1.-smoothstep(16.,34.,D);vec2 w=fwidth(wP.xz)+.002;
vec3 A=texture2D(map,wP.xz*.9).rgb,B=texture2D(map,wP.xz*.083+.3).rgb,R=texture2D(rou,wP.xz/14.).rgb,R2=texture2D(rou,wP.xz/53.+.37).rgb;A=mix(vec3(.5),A,pr);
float ro=smoothstep(${ni.toFixed(2)},${ni.toFixed(2)}+w.y,z)*smoothstep(${Jr.toFixed(2)}+w.y,${Jr.toFixed(2)},z),en=smoothstep(.06,-.06,abs(x+7.4)-4.2)*step(z,${ni.toFixed(2)});
// chaussee : enrobe use, plus clair dans les traces de roues, fissures et joints de goudron
float zc=z-${((ni+Jr)/2).toFixed(2)},vo=abs(abs(zc)-3.9),pn=exp(-pow((vo-.85)/.34,2.));vec3 c=vec3(.040,.039,.040)*(.45+1.1*R.r)*(.62+.76*A.r)*(.75+.5*R2.r);c=mix(c,c*1.45+.006,pn*.55);c*=1.-.30*exp(-vo*vo*6.)*R2.r;
float gou=R.g,fis=R.b*pr;c=mix(c,vec3(.010),gou*.85);c*=1.-.72*fis;float rg=mix(.90,.52,gou);
// caniveau sale et marquages uses
float cnv=exp(-max(0.,z-${ni.toFixed(2)})*3.2)+exp(-max(0.,${Jr.toFixed(2)}-z)*3.2);c=mix(c,vec3(.048,.040,.030)*(.5+A.r),clamp(cnv,0.,1.)*.7);
#define TR(a,l,e) (smoothstep((l)+(e),(l)-(e),abs(a)))
float ma=TR(zc,.06,w.y*.6)*TR(abs(fract(x/9.)-.5)*9.,1.5,w.x)+TR(abs(zc)-7.35,.055,w.y*.6);float pas=step(3.3,x)*step(x,7.9);ma=mix(ma,TR(abs(fract((zc+.05)/1.)-.5)*1.,.25,w.y*.6)*step(abs(zc),7.),pas);
float us=smoothstep(.30,.62,A.r*.45+B.r*.35+R.r*.25-.22*pn+.06);c=mix(c,vec3(.34,.325,.29)*(.65+.6*A.r),clamp(ma,0.,1.)*us*(1.-.6*gou)*(1.-.5*fis));
// trottoir : dalles de beton 1,2 m x 0,9 m, joints, entree d'engins en enrobe
vec2 d=vec2(x/1.2+.5*mod(floor(z/.9),2.),z/.9),f=(abs(fract(d)-.5)-.5)*vec2(1.2,.9);vec2 jw=w*.7;float jo=max(smoothstep(-.011-jw.x,-.006,f.x)*min(1.,.02/w.x),smoothstep(-.011-jw.y,-.006,f.y)*min(1.,.02/w.y));float hd=hr(floor(d)+3.);
vec3 t=vec3(.135,.125,.110)*(.72+.42*hd)*(.55+.9*A.r)*(.70+.6*B.r);t=mix(t,t*.5,smoothstep(.56,.72,B.r*.6+R2.r*.4)*.6);t=mix(t,vec3(.022,.021,.014)*(.6+A.r),jo*.9);t*=1.-.45*R.b*pr*step(.7,hd);t=mix(t,vec3(.040,.046,.020)*(.5+A.r),smoothstep(.55,.0,z-${fc.toFixed(2)}+.5*(B.r-.5))*.8);
vec3 e=vec3(.046,.044,.043)*(.6+.8*A.r)*(.6+.8*R.r);e=mix(e,vec3(.30,.20,.05)*(.5+A.r),step(.5,fract((x+z)*.55))*smoothstep(1.,.9,(z-${(fc+.35).toFixed(2)})*1.9)*step(${(fc+.35).toFixed(2)},z)*us*.8);t=mix(t,e,en);
c=mix(t,c,ro);rgS=mix(.93,rg,ro);vec2 n=(A.gb-.5)*mix(.9,1.5,ro)*pr;n.y+=0.;nS=normalize(vec3(n.y,1.,n.x));diffuseColor.rgb=c;vec3 lu=vec3(0.);for(int i=0;i<${hc.length};i++){vec2 k=wP.xz-lam[i];float r2=dot(k,k);if(r2<90.)lu+=vec3(1.,.55,.22)*pow(${(dc*dc).toFixed(1)}/(r2+${(dc*dc).toFixed(1)}),2.)*(1.-r2/90.);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgS;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nS,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*lu*1.1;"),i(B,e),t(B,6e4)};let T=new Ye(m,M);s.add(T);let g="#4f4a42",N=(B,Z)=>{for(let $=-90;$<90;$+=1){let F=B<45&&$>-12&&$<-3,Y=F?.035:.15;if(Math.abs($)>46&&$%2)continue;let W=Math.abs($)>46?2:1;h($+.004,$+W-.004,-.02,Y+(u()-.5)*.008,B+(u()-.5)*.012,Z,a.set(g).multiplyScalar(.8+.4*u()).getStyle())}};N(vx,ni),N(Jr,Jr+.3);let E=(B,Z,$)=>{let F=new Qe($,$,.012,28);F.translate(B,.004,Z),o.push(f(F,"#1b1c1d"));let Y=new Qe($*.82,$*.82,.004,28);Y.translate(B,.012,Z),o.push(f(Y,"#2c2e2f"));for(let W=-3;W<4;W++)h(B-$*.72,B+$*.72,.012,.018,Z+W*$*.2-.012,Z+W*$*.2+.012,"#1a1b1c")};E(-1.4,43.2,.36),E(12.2,50.8,.36),E(-17,45,.36);for(let B of[-2.2,15.5,-20.5]){h(B,B+.75,0,.01,ni+.02,ni+.4,"#151617");for(let Z=0;Z<9;Z++)h(B+.04+Z*.08,B+.065+Z*.08,.008,.02,ni+.05,ni+.37,"#2e3031")}let p="#1d3a36",b=[],D=[];hc.forEach(([B,Z])=>{let $=Lf(Z),F=0;A([B,F,$],[B,F+.14,$],.17,p,14,1,.15),A([B,.14,$],[B,1.1,$],.105,p,14,1,.098),A([B,1.1,$],[B,1.16,$],.115,p,14,1,.1),A([B,1.16,$],[B,6.2,$],.078,p,12,1,.05);for(let G of[2.9,6.1])A([B,G,$],[B,G+.05,$],.082,p,12,1);h(B-.055,B+.055,.42,.78,$-.108*Z-.012,$-.108*Z+.012,"#16302c",1);let Y=new In([[0,6.15],[.02,6.75],[.28,7.22],[.85,7.38],[1.45,7.28]].map(([G,ue])=>new ie(B,ue,$+Z*G))),W=new pi(Y,18,.036,8);o.push(f(W,p,1)),A([B,6.45,$+Z*.03],[B,7.24,$+Z*.62],.014,p,6,1);let se=$+Z*Df,Q=new Qe(.07,.23,.2,18);Q.scale(.9,1,1.35),Q.translate(B,7.24,se),o.push(f(Q,p,1));let oe=new Qe(.24,.24,.03,18);oe.scale(.9,1,1.35),oe.translate(B,7.13,se),o.push(f(oe,"#12211f",1));let H=new Ft(.17,16,8);H.scale(.9,.42,1.35),H.translate(B,7.11,se),D.push(H),b.push([B,7.08,se])});{let Y="#625c4d",W="#0a3a52";h(-1.9-.12,.9+.12,0,.13,35-.12,37.3+.12,"#57524a"),h(-1.9,.9,.13,1.02,35,37.3,Y,1),h(-1.9-.02,.9+.02,1,1.06,35-.03,37.3+.03,"#6e6858",1),h(-1.9-.015,.9+.015,.13,.36,35-.015,37.3+.015,W,1);for(let Q of[-1.9,(-1.9+.9)/2-.035,.9-.07])for(let oe of[35,37.3-.07])h(Q,Q+.07,1.06,2.3,oe,oe+.07,Y,1);for(let Q of[-1.9,.9-.07])h(Q,Q+.07,1.06,2.3,(35+37.3)/2-.035,(35+37.3)/2+.035,Y,1);h(-1.9,.9,2.22,2.42,35,37.3,Y,1),h(-1.9-.32,.9+.32,2.42,2.5,35-.34,37.3+.3,W,1),h(-1.9-.26,.9+.26,2.5,2.56,35-.28,37.3+.24,"#4b4a45");for(let Q=0;Q<14;Q++)h(-1.9-.25+Q*.245,-1.9-.2+Q*.245,2.56,2.585,35-.28,37.3+.24,"#55534d");A([.9+.03,2.42,35-.04],[.9+.03,.15,35-.04],.028,"#4d5558"),h(-1.9+.35,-1.9+1,2.58,2.9,37.3-.9,37.3-.35,"#77776f"),h(-1.9+.02,.9-.02,1.03,2.24,37.3-.06,37.3-.04,"#6b6350"),h(-1.9+.08,.9-.08,1,1.05,35+.1,35+.62,"#4a3524"),h(-1.9+.5,-1.9+.92,1.05,1.36,35+.3,35+.34,"#15181a"),h(-1.9+.68,-1.9+.74,1.05,1.1,35+.28,35+.4,"#15181a"),h(.9-1,.9-.45,1.35,1.95,37.3-.075,37.3-.06,"#a8a08a"),h(-1.9+1.4,-1.9+1.85,1.02,1.62,35+1.3,35+1.36,"#3a2018");for(let[Q,oe,H,G]of[[-1.9+.07,.9-.07,35+.03,35+.036],[-1.9+.07,.9-.07,37.3-.036,37.3-.03]])h(Q,oe,1.06,2.22,H,G,"#ffffff",0,c);for(let Q of[-1.9+.03,.9-.036])h(Q,Q+.006,1.06,2.22,35+.07,37.3-.07,"#ffffff",0,c);let se=new Ft(.07,10,6);se.scale(1.6,.5,1),se.translate((-1.9+.9)/2,2.18,(35+37.3)/2),D.push(se)}{h(-2.75-.19,-2.75+.19,0,.05,37.9-.19,37.9+.19,"#2b2e30"),h(-2.75-.15,-2.75+.15,.05,1.02,37.9-.13,37.9+.13,"#a3640e",1),h(-2.75-.17,-2.75+.17,1.02,1.06,37.9-.15,37.9+.15,"#1f2223"),h(-2.75-.11,-2.75+.11,.62,.8,37.9-.136,37.9-.13,"#1f2223"),h(-2.75-.06,-2.75+.62,.84,1,37.9-.21,37.9-.15,"#1f2223",1),h(-2.75+.42,-2.75+.78,.78,1.06,37.9-.24,37.9-.12,"#33383b",1);for(let F=0;F<16;F++)h(-2.75-.1-(F+1)*.5,-2.75-.1-F*.5,.87,.97,37.9-.2,37.9-.16,F%2?"#a39f92":"#7d160d",1);let $=-2.75-8.2;A([$,0,37.9-.18],[$,.84,37.9-.18],.03,"#2b2e30");for(let F of[1,-1])A([$,.84,37.9-.18],[$,1,37.9-.18+F*.07],.014,"#2b2e30")}for(let B=-26;B<27;B+=1.9){if(B>-13&&B<-2.2||Math.abs(B-2.5)<.8||Math.abs(B+13.5)<.8||Math.abs(B-18.5)<.8)continue;A([B,0,38.62],[B,.86,38.62],.04,"#14191b",10,1),A([B,.86,38.62],[B,.9,38.62],.052,"#14191b",10,1);let Z=new Ft(.05,10,6);Z.translate(B,.92,38.62),o.push(f(Z,"#14191b",1)),A([B,.7,38.62],[B,.745,38.62],.042,"#8f8b80",10)}let I=new _t({roughness:.5});I.onBeforeCompile=B=>{B.uniforms.usu={value:n},B.uniforms.gra={value:r},B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>","vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.72+.56*A.r);float e=C.r*.66+A.r*.16+R.r*.3+.12*smoothstep(.9,.05,wP.y),ec=smoothstep(.70,.75,e)*vC.a;vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r);c=mix(c,ro,ec);c*=mix(.62,1.,smoothstep(0.,.35,wP.y));rgM=mix(mix(.85,.62,vC.a),.93,ec);diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(B,e),t(B,6e4)};let K=new Ye(yt(o),I);s.add(K);let ae=new _t({color:"#05090b",roughness:.06,transparent:!0,opacity:.34,depthWrite:!1});ae.onBeforeCompile=B=>i(B,e);let ne=new Ye(yt(c),ae);ne.renderOrder=15,s.add(ne);let ce=B=>yt(B.map(Z=>(Z=Z.index?Z.toNonIndexed():Z,Z.deleteAttribute("uv"),Z)));s.add(new Ye(ce(D),new qt({color:new qe(7,4.1,1.7)})));{let B=b.map(([F,Y,W])=>{let se=new xt(2.6,2.6);return se.rotateY(Math.PI),se.translate(F,Y,W-.25),se}),Z=new qt({color:new qe(1,.5,.18),transparent:!0,depthWrite:!1,blending:gi,toneMapped:!1});Z.onBeforeCompile=F=>{F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=.34*pow(1.-r,2.6)+.25*exp(-r*r*90.);")};let $=new Ye(yt(B),Z);$.renderOrder=16,s.add($)}return T.receiveShadow=K.receiveShadow=K.castShadow=!0,s}var Kr=[[-45,59.4,0,1.02,.4],[-30.4,59.2,1,.94,2.1],[-15.6,59.5,2,1.06,.2],[1.6,59.2,0,.9,3.5],[16.8,59.5,1,1.04,5.2],[32.6,59.3,2,.96,2.6],[46,59.4,0,1,1.3]];async function Uf({mat:i,leger:e,cube:t,brume:n,grain:r,temps:s}){let o=new Mt,c=(g,N)=>new Promise((E,p)=>new kt().load("quai/"+g+".webp?v=2",b=>{b.colorSpace=wt,N&&(b.wrapS=b.wrapT=jt),b.anisotropy=N?2:1,E(b)},0,p)),[a,l]=await Promise.all([c("aiguilles"),c("ecorce",1)]),u=new tn({map:l});u.onBeforeCompile=g=>{i(g,t),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float om;varying float oM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vec3(.40,.42,.43)*oM;`),n(g,6e4)};let f=new tn({map:a,alphaTest:.36,side:2});f.alphaToCoverage=!0,f.onBeforeCompile=g=>{i(g,t),g.uniforms.tps=s,g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float om;uniform float tps;varying float oM;varying vec3 nF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;vec3 imo=(instanceMatrix*vec4(position,1.)).xyz;float ph=imo.x*.35+imo.z*.5;transformed.x+=(sin(tps*.8+ph)*.05+sin(tps*2.1+ph*3.1)*.016)*smoothstep(4.,10.,position.y);transformed.y+=sin(tps*1.5+ph*2.3)*.018;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <map_fragment>","vec4 K=texture2D(map,vMapUv);vec2 tz=vMapUv*512.;float ni=max(0.,.5*log2(max(dot(dFdx(tz),dFdx(tz)),dot(dFdy(tz),dFdy(tz)))));diffuseColor.a=K.a*(1.+ni*.10);diffuseColor.rgb=K.rgb*vec3(.36,.56,.44)*mix(.22,1.05,oM*oM);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=K.rgb*vec3(.14,.17,.05)*oM*oM*.20;"),n(g,6e4)};let h=29,d=()=>(h=h*16807%2147483647)/2147483647,v=()=>d()*2-1,A=(g,N,E,p,b=1,D=.7)=>{let I=new In(g.map(se=>new ie(...se))),K=Math.max(4,g.length*3),ae=N>.12?11:6,ne=[],ce=[],B=[],Z=[],$=[],F=I.computeFrenetFrames(K,!1),Y=I.getLength();for(let se=0;se<=K;se++){let Q=se/K,oe=I.getPointAt(Q),H=(N+(E-N)*Math.pow(Q,.8))*(1+(N>.2?.75*Math.exp(-Q*16):0));for(let G=0;G<=ae;G++){let ue=G/ae*6.2832,ve=F.normals[se].clone().multiplyScalar(Math.cos(ue)).addScaledVector(F.binormals[se],Math.sin(ue)),z=N>.15?1+.05*Math.sin(ue*3+Q*9)+.04*Math.sin(ue*5-Q*13):1;ne.push(oe.x+ve.x*H*z,oe.y+ve.y*H*z,oe.z+ve.z*H*z),B.push(ve.x,ve.y,ve.z),ce.push(G/ae*Math.max(1,Math.round(N*6)),Q*Y*.42),Z.push(b+(D-b)*Q)}}for(let se=0;se<K;se++)for(let Q=0;Q<ae;Q++){let oe=se*(ae+1)+Q,H=oe+ae+1;$.push(oe,oe+1,H,H,oe+1,H+1)}let W=new st;W.setAttribute("position",new Ke(new Float32Array(ne),3)),W.setAttribute("normal",new Ke(new Float32Array(B),3)),W.setAttribute("uv",new Ke(new Float32Array(ce),2)),W.setAttribute("om",new Ke(new Float32Array(Z),1)),W.setIndex($),p.push(W)},x=g=>{let N=[],E=[],p=[],b=[],D=[],I=[],K=[11.2,10,12.1][g],ae=[.9,-1.3,.5][g],ne=K*.64,ce=[5.2,4.7,5.7][g],Z=[ae*1.15*.86,ne,ae*.18];A([[0,-.1,0],[ae*.1,ne*.25,.05],[ae*.46,ne*.55,-.08],[ae*.8,ne*.82,.1],Z],.3,.19,N,.75,.95);let $=[],F=[5,4,6][g];for(let G=0;G<F;G++){let ue=G/F*6.283+d()*.6,ve=ce*(.38+.14*d()),z=[Z[0]+Math.cos(ue)*ve,K*.865+d()*.3,Z[2]+Math.sin(ue)*ve];A([[Z[0]+v()*.03,ne-.35,Z[2]],[Z[0]+Math.cos(ue)*ve*.3,ne+(z[1]-ne)*.42,Z[2]+Math.sin(ue)*ve*.3],[Z[0]+Math.cos(ue)*ve*.68,ne+(z[1]-ne)*.8,Z[2]+Math.sin(ue)*ve*.68],z],.125,.055,N,.85,.5);for(let te=0;te<4;te++){let le=ue+(te-1.5)*.42+v()*.15,w=ce*(.66+.24*d()),k=[Z[0]+Math.cos(le)*w,K*.895+v()*.16-w/ce*.25,Z[2]+Math.sin(le)*w];A([[Z[0]+Math.cos(ue)*ve*.62,ne+(z[1]-ne)*.74,Z[2]+Math.sin(ue)*ve*.62],[(z[0]+k[0])/2,(z[1]+k[1])/2-.12,(z[2]+k[2])/2],k],.05,.018,N,.55,.35),$.push(k)}$.push(z)}let Y=[];for(let G of $)Y.push([G[0],G[1]+.28,G[2],.85+d()*.35]);for(let G=0;G<30;G++){let ue=G*2.39996,ve=Math.sqrt((G+.5)/30)*ce*.86;Y.push([Z[0]+Math.cos(ue)*ve+v()*.25,K-.25-ve/ce*(ve/ce)*.55+d()*.22,Z[2]+Math.sin(ue)*ve+v()*.25,.8+d()*.42])}let W=new ie,se=new ie,Q=new ie,oe=new ie;for(let[G,ue,ve,z]of Y){let te=Math.round(17*z);for(let le=0;le<te;le++){let w=1-1.62*(le+.5)/te,k=Math.sqrt(Math.max(0,1-w*w)),J=le*2.39996+G*3;oe.set(Math.cos(J)*k,w,Math.sin(J)*k);let L=G+oe.x*z*.72,q=ue+oe.y*z*.4,O=ve+oe.z*z*.72;Q.copy(oe),Q.x+=v()*.5,Q.y+=.25+v()*.4,Q.z+=v()*.5,Q.normalize(),W.set(v(),v()*.5,v()).cross(Q).normalize(),se.copy(Q).cross(W);let j=z*(.46+.2*d()),he=d()*4|0,_=he%2*.5+.004,C=(he>>1)*.5+.004,P=E.length/3,V=(L-Z[0])/ce,X=(O-Z[2])/ce,R=Math.min(1,Math.hypot(V,X)),xe=Math.min(1,Math.max(.05,.3+.52*oe.y+.25*R+(q-K*.93)*.22));for(let[Ce,_e]of[[-1,-1],[1,-1],[1,1],[-1,1]]){E.push(L+(W.x*Ce+se.x*_e)*j,q+(W.y*Ce+se.y*_e)*j,O+(W.z*Ce+se.z*_e)*j);let ge=new ie(oe.x*.8+V*.5+(W.x*Ce+se.x*_e)*.35,oe.y*.75+.35+(W.y*Ce+se.y*_e)*.35,oe.z*.8+X*.5+(W.z*Ce+se.z*_e)*.35).normalize();p.push(ge.x,ge.y,ge.z),b.push(_+(Ce+1)/2*.492,C+(_e+1)/2*.492),D.push(Math.min(1,Math.max(.03,xe+_e*.04)))}I.push(P,P+1,P+2,P,P+2,P+3)}}let H=new st;return H.setAttribute("position",new Ke(new Float32Array(E),3)),H.setAttribute("normal",new Ke(new Float32Array(p),3)),H.setAttribute("uv",new Ke(new Float32Array(b),2)),H.setAttribute("om",new Ke(new Float32Array(D),1)),H.setIndex(I),[yt(N),H]},m=new ot,M=new Pt,T=new ie(0,1,0);for(let g=0;g<3;g++){let N=Kr.filter(b=>b[2]===g),[E,p]=x(g);for(let[b,D]of[[E,u],[p,f]]){let I=new vn(b,D,N.length);N.forEach(([K,ae,,ne,ce],B)=>{m.compose(new ie(K,0,ae),M.setFromAxisAngle(T,ce),new ie(ne,ne,ne)),I.setMatrixAt(B,m)}),I.frustumCulled=!1,I.renderOrder=D===f?3:2,o.add(I)}}{let g=[];for(let[D,I]of Kr){let K=(ae,ne,ce,B,Z)=>{let $=new Tt(ne-ae,Z,B-ce);$.translate((ae+ne)/2,Z/2,(ce+B)/2),g.push($)};for(let ae of[-1,1]){K(D-.85,D+.85,I+ae*.85-.05,I+ae*.85+.05,.03),K(D+ae*.85-.05,D+ae*.85+.05,I-.85,I+.85,.03);for(let ne=0;ne<5;ne++)K(D+ae*(.38+ne*.1)-.018,D+ae*(.38+ne*.1)+.018,I-.8,I+.8,.022)}}let N=new _t({color:"#1c2022",roughness:.7});N.onBeforeCompile=D=>{e(D,t),n(D,6e4)},o.add(new Ye(yt(g),N));let E=Kr.map(([D,I,,K])=>{let ae=new xt(11*K,7);return ae.rotateX(-Math.PI/2),ae.translate(D+.8,.016,I+1.1),ae}),p=new qt({color:"#0a0805",transparent:!0,depthWrite:!1});p.onBeforeCompile=D=>{D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uO=uv*2.-1.;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <color_fragment>","float r=length(uO);if(r>1.)discard;diffuseColor.a=.42*smoothstep(1.,.1,r);")};let b=new Ye(yt(E),p);b.renderOrder=11,o.add(b)}return o}var _x=[[-20,0],[20,0],[-20,33],[20,33],[0,16]];function pc(i,e,t,n){let r=[];for(let a=0;a<e.length;a+=3){let l=e[a],u=e[a+1],f=e[a+2],h=i[u*3]-i[l*3],d=i[u*3+1]-i[l*3+1],v=i[u*3+2]-i[l*3+2],A=i[f*3]-i[l*3],x=i[f*3+1]-i[l*3+1],m=i[f*3+2]-i[l*3+2],M=d*m-v*x,T=v*A-h*m,g=h*x-d*A,N=(i[l*3]+i[u*3]+i[f*3])/3,E=(i[l*3+1]+i[u*3+1]+i[f*3+1])/3,p=(i[l*3+2]+i[u*3+2]+i[f*3+2])/3;if(!_x.some(([I,K])=>M*(I-N)+T*(1.7-E)+g*(K-p)>0))continue;let b=Math.max(i[l*3+2],i[u*3+2],i[f*3+2]),D=Math.max(i[l*3+1],i[u*3+1],i[f*3+1]);b>n&&(D-1.7)/b<=.14||r.push([l,u,f,p])}r.sort((a,l)=>a[3]-l[3]),e.length=0;for(let[a,l,u]of r)e.push(a,l,u);let s=new Int32Array(i.length/3).fill(-1),o=t.map(()=>[]),c=0;for(let a=0;a<e.length;a++){let l=e[a];s[l]<0&&(s[l]=c++,t.forEach(([u,f],h)=>{for(let d=0;d<f;d++)o[h].push(u[l*f+d])})),e[a]=s[l]}t.forEach(([a],l)=>{a.length=0;for(let u of o[l])a.push(u)})}function $r(i){let e=i.geometry.index?i.geometry.toNonIndexed():i.geometry,t=e.attributes.position.array,n=t.length/9,r=[],s=[[-20,.3],[19.6,.3],[-20,32.6],[19.6,32.6]];for(let a=0;a<n;a++){let l=a*9,u=t[l+3]-t[l],f=t[l+4]-t[l+1],h=t[l+5]-t[l+2],d=t[l+6]-t[l],v=t[l+7]-t[l+1],A=t[l+8]-t[l+2],x=f*A-h*v,m=h*d-u*A,M=u*v-f*d,T=!1;for(let[g,N]of s)for(let E of[.3,1.72])if(x*(g-t[l])+m*(E-t[l+1])+M*(N-t[l+2])>0){T=!0;break}if(T){let g=(t[l]+t[l+3]+t[l+6])/3,N=(t[l+2]+t[l+5]+t[l+8])/3;r.push([a,Math.hypot(Math.max(0,-20-g,g-19.6),Math.max(0,-N,N-32.6))])}}r.sort((a,l)=>a[1]-l[1]);let o=e.clone();for(let a in e.attributes){let l=e.attributes[a],u=l.itemSize*3,f=new l.array.constructor(r.length*u);r.forEach(([h],d)=>f.set(l.array.subarray(h*u,h*u+u),d*u)),o.setAttribute(a,new l.constructor(f,l.itemSize))}let c=i.geometry;return i.geometry=o,o.boundingSphere=null,c.dispose(),[n,r.length]}var Ff=66;async function Bf({mat:i,cube:e,brume:t,grain:n}){let r=new Mt,s=97,o=()=>(s=s*16807%2147483647)/2147483647,c=()=>o()*2-1,a=z=>z[o()*z.length|0],l=new qe,u=(z,te=jt,le)=>new Promise((w,k)=>new kt().load(z,J=>{J.colorSpace=le?wt:Nt,J.wrapS=J.wrapT=te,J.anisotropy=2,w(J)},0,k)),[f,h]=await Promise.all([u("tex/tuiles.jpg",jt,1),u("quai/mur.webp?v=1",Wt)]),d=[["BAR DES DOCKS","#6d1f17","#f0e2c0"],["\xC9PICERIE","#1f4a3a","#f0e2c0"],["H\xD4TEL DU BASSIN","#1d3350","#ead9b4"],["BOULANGERIE","#7a4a1c","#f6e8c8"],["CORDONNIER","#2d2a28","#e2c68a"],["COIFFEUR","#8a8272","#1d2a38"],["QUINCAILLERIE","#274a63","#f1e5c9"],["CHEZ LUCETTE","#5d2440","#f2e0c8"]];try{await document.fonts.load("700 40px Oswald")}catch{}let v=document.createElement("canvas");v.width=1024,v.height=512;{let z=v.getContext("2d");z.fillStyle="#777",z.fillRect(0,0,1024,512),d.forEach(([te,le,w],k)=>{let J=k%2*512,L=(k>>1)*128;z.fillStyle=le,z.fillRect(J,L,512,128),z.strokeStyle=w,z.globalAlpha=.5,z.lineWidth=4,z.strokeRect(J+12,L+12,488,104),z.globalAlpha=1,z.fillStyle=w,z.font="700 74px Oswald",z.letterSpacing="5px",z.textAlign="center",z.textBaseline="middle",z.fillText(te,J+258,L+69,452);for(let q=0;q<26;q++)z.fillStyle=`rgba(40,26,14,${.05+o()*.12})`,z.fillRect(J+o()*512,L+o()*60,1+o()*4,30+o()*70)})}let A=new pn(v);A.colorSpace=wt,A.anisotropy=4;let x=[],m=[],M=[],T=[],g=[],N=[],E=(z,te,le,w,k,J,L,q,O=0)=>{let j=x.length/3;l.set(L),[z,te,le,w].forEach((he,_)=>{x.push(...he),m.push(...k),M.push(...J[_]),T.push(l.r,l.g,l.b),g.push(q,O)}),N.push(j,j+1,j+2,j,j+2,j+3)},p=(z,te,le=0,w=0)=>[[le,w],[le+z,w],[le+z,w+te],[le,w+te]],b=(z,te,le,w,k,J,L,q,O)=>E([te,le,k],[z,le,k],[z,w,k],[te,w,k],[0,0,-1],O||p(te-z,w-le,-te,le),J,L,q),D=(z,te,le,w,k,J,L,q,O=0,j)=>{b(z,te,le,w,k,L,q,O,j);let he=J-k,_=w-le;E([z,le,k],[z,le,J],[z,w,J],[z,w,k],[-1,0,0],p(he,_),L,q,O),E([te,le,J],[te,le,k],[te,w,k],[te,w,J],[1,0,0],p(he,_),L,q,O),E([te,w,k],[z,w,k],[z,w,J],[te,w,J],[0,1,0],p(te-z,he),L,q,O),E([z,le,k],[te,le,k],[te,le,J],[z,le,J],[0,-1,0],p(te-z,he),L,q,O)},I=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#786b58","#8f7740","#6b4a44"],K=["#3c4a48","#26382c","#4b4239","#2f4656","#5a5347","#3a2c22","#45564a"],ae="#756b5a",ne="#14171a",ce="#4a5054",B=(z,te,le,w,k,J,L,q)=>{let O=1+(o()*997|0),j=o();b(z-le/2,z+le/2,te,te+w,k-.012,"#ffffff",2,O,p(1,1));let he=.13,_=k-.055;D(z-le/2-he,z-le/2,te-.02,te+w+he,_,k,L,1),D(z+le/2,z+le/2+he,te-.02,te+w+he,_,k,L,1),D(z-le/2,z+le/2,te+w,te+w+he,_,k,L,1),D(z-le/2-he-.06,z+le/2+he+.06,te-.11,te-.02,k-.16,k,L,1),q>1&&j>.5&&D(z-.14,z+.14,te+w+.01,te+w+he+.07,k-.1,k,L,1);let C=o(),P=le/2;if(C<.52)for(let V of[-1,1]){let X=z+V*(le/2+.05),R=z+V*(le/2+.05+P),xe=o()<.25?.16:.03;E([Math.max(X,R),te,k-.07-(R>X?xe:0)],[Math.min(X,R),te,k-.07-(R>X?0:xe)],[Math.min(X,R),te+w,k-.07-(R>X?0:xe)],[Math.max(X,R),te+w,k-.07-(R>X?xe:0)],[V*.1*(xe>.1?2:0),0,-1],p(P,w),J,3,O),E([Math.max(X,R),te,k-.06],[Math.max(X,R),te,k-.06],[Math.max(X,R),te+w,k-.06],[Math.max(X,R),te+w,k-.06],[1,0,0],p(.04,w),J,3,O)}else if(C<.8)for(let V of[0,1])b(z-le/2+V*P+.012,z-le/2+(V+1)*P-.012,te+.01,te+w-.01,k-.045,J,3,O,p(P,w));else for(let V of[-1,1]){let X=z+V*le/2,R=P*.55,xe=P*.84,Ce=[[X,k-.03],[X-V*R*.35,k-.03-xe]],_e=Ce[0][0]>Ce[1][0]?Ce:[Ce[1],Ce[0]];E([_e[0][0],te,_e[0][1]],[_e[1][0],te,_e[1][1]],[_e[1][0],te+w,_e[1][1]],[_e[0][0],te+w,_e[0][1]],[-V*.9,0,-.43],p(P,w),J,3,O)}},Z=(z,te,le,w,k)=>{for(let q of[0,.1,.95])D(z,te,le+q,le+q+(q===.95?.045:.025),w-k-.025,w-k,ne,4);let L=Math.round((te-z)/.125);for(let q=0;q<=L;q++){let O=z+(te-z)*q/L;b(O-.009,O+.009,le,le+.95,w-k-.012,ne,4)}for(let q of[z,te])for(let O of[.1,.95])D(q-.012,q+.012,le+O,le+O+.03,w-k,w,ne,4)},$=(z,te,le,w,k,J)=>{let q=le-.62;E([te,q,w-1.25],[z,q,w-1.25],[z,le,w-.03],[te,le,w-.03],[0,.9,-.45],p(te-z,1.3),k,10,J),b(z,te,q-.24,q,w-1.25,k,10,J,p(te-z,.24,0,1.3));for(let O of[z,te])E([O,q,w-1.25],[O,le,w],[O,le,w],[O,q,w-.02],[O===z?-1:1,0,0],p(.1,.1),k,10,J)},F=["#8c8a82","#7a3a30","#3a5a78","#a08b56","#8f9a9c","#48604c"],Y=0,W=[],se=(z,te,le)=>{let w=z+te,k=Math.max(2,Math.round(te/2.38)),J=te/k,L=I[(le*4+2)%9],q=K[(le*3+1)%7],O=o()<.35?"#8a7f6c":ae,j=Ff+(o()<.3?.12:0),he=[4.05,3.45,3.15,2.75],_=o()<.28?2:o()<.75?3:4,C=1+(o()*97|0),P=he[0],V=he.slice(1,1+Math.min(3,_)).reduce((_e,ge)=>_e+ge,he[0])+(_>3?2.5:0)+.35;if(b(z,w,0,V,j,L,0,C),E([z,0,j],[z,0,j+12],[z,V,j+12],[z,V,j],[-1,0,0],p(12,V),L,0,C),E([w,0,j+12],[w,0,j],[w,V,j],[w,V,j+12],[1,0,0],p(12,V),L,0,C),W.push([z,w,V]),D(z,w,0,.55,j-.05,j,"#4c463b",1),D(z,w,he[0]-.16,he[0],j-.1,j,O,1),o()<.45)for(let _e of[z+.02,w-.34])for(let ge=0;ge<(V-.7)/.42;ge++)D(_e+(ge%2?.06:0),_e+.32-(ge%2?0:.06),.56+ge*.42,.94+ge*.42,j-.035,j,O,1);for(let _e=1;_e<=_;_e++){let ge=_e>3?2.5:he[_e],Ae=_e===1?2.28:_e===2?1.95:_e===3?1.55:1.05,Ee=_e>3?.82:1.04,De=P+(_e===1?.42:_e===2?.72:_e===3?.66:.78),S=_e===1&&k>=3&&o()<.42;for(let y=0;y<k;y++){let ee=z+J*(y+.5);if(B(ee,De,Ee,Ae,j,q,O,_e),(_e===1&&!S&&o()<.6||_e===2&&o()<.35)&&Z(ee-.62,ee+.62,De-.02,j,.2),_e>1&&o()<.1){let pe=a(["#8d8b84","#9a968c"]);D(ee+.72,ee+1.42,De-.15,De+.32,j-.32,j,pe,4)}if(_e>1&&_e<4&&o()<.11){let pe=De-.28;D(ee-.95,ee+.95,pe,pe+.012,j-.52,j-.505,"#55595c",4);for(let de=-.85;de<.7;){let Me=.28+o()*.4,be=.4+o()*.5;b(ee+de,ee+de+Me,pe-be,pe,j-.51,a(F),11,o()*50,p(Me,be)),de+=Me+.05+o()*.12}}}if(S){D(z+J*.28,w-J*.28,De-.2,De-.06,j-.78,j,O,1);for(let y=0;y<k;y++){let ee=z+J*(y+.5);for(let pe of[-.42,.42])D(ee+pe-.07,ee+pe+.07,De-.52,De-.2,j-.52,j,O,1)}if(Z(z+J*.3,w-J*.3,De-.06,j,.74),o()<.8)for(let y=z+J*.5;y<w-J*.5;y+=.5+o()*1.4)D(y,y+.34,De-.06,De+.16,j-.66,j-.44,"#6a3722",1),D(y-.05,y+.39,De+.16,De+.42+o()*.22,j-.7,j-.4,"#2b3a1d",12)}P+=ge,_e<_&&o()<.6&&D(z,w,P-.06,P+.05,j-.06,j,O,1)}D(z,w,V-.38,V-.2,j-.2,j,"#8a5a42",6),D(z,w,V-.2,V,j-.4,j,"#8a5a42",6);let X=2.5,R=j-.55;E([w+.04,V+.02,R],[z-.04,V+.02,R],[z-.04,V+X,j+6],[w+.04,V+X,j+6],[0,.93,-.36],p(te,6.9),"#ffffff",5,C),b(z-.04,w+.04,V-.02,V+.09,R,"#7a4330",6);for(let _e of[z,w])E(_e===z?[_e,V,j]:[_e,V,j+12],_e===z?[_e,V,j+12]:[_e,V,j],[_e,V+X,j+6],[_e,V+X,j+6],[_e===z?-1:1,0,0],p(3,1),L,0,C);if(D(z,w,V+.03,V+.12,R-.1,R-.01,ce,4),D(z+.1,z+.2,.5,V-.1,j-.17,j-.07,ce,4),o()<.85){let _e=z+te*(.2+.6*o()),ge=V+X*.62,Ae=1.3+o()*.7;D(_e,_e+.95,ge,ge+Ae,j+4,j+4.6,"#7b5a48",0,C),D(_e-.06,_e+1.01,ge+Ae,ge+Ae+.1,j+3.94,j+4.66,ae,1);for(let Ee=0;Ee<3;Ee++)D(_e+.1+Ee*.28,_e+.28+Ee*.28,ge+Ae+.1,ge+Ae+.42,j+4.2,j+4.38,"#8a4a33",1)}if(o()<.7){let _e=z+te*(.15+.7*o()),ge=V+X*.75,Ae=2.1+o();b(_e-.02,_e+.02,ge,ge+Ae,j+5,ne,4),b(_e-.62,_e+.62,ge+Ae-.1,ge+Ae-.07,j+5,ne,4);for(let Ee=0;Ee<6;Ee++)b(_e-.56+Ee*.22,_e-.545+Ee*.22,ge+Ae-.3+Ee*.012,ge+Ae+.12-Ee*.012,j+5,ne,4)}let xe=o()<.55&&Y<d.length,Ce=he[0]-.16;if(xe){let _e=Y++,ge=d[_e][1],Ae=o()<.5?0:1,Ee=z+.28,De=w-.28;D(Ee,De,.12,Ce-.1,j-.14,j,ge,13,C);let S=Ae?Ee+.16:De-1.16;b(S,S+1,.16,2.72,j-.155,"#ffffff",9,C,p(1,1));let y=Ae?S+1.14:Ee+.16,ee=Ae?De-.16:S-.14,pe=Math.max(1,Math.round((ee-y)/1.9));for(let be=0;be<pe;be++){let me=y+(ee-y)*be/pe+.04,Se=y+(ee-y)*(be+1)/pe-.04;b(me,Se,.72,2.72,j-.155,"#ffffff",7,C+be,p(Se-me,2))}let de=Math.min(4.2,De-Ee-.5),Me=(Ee+De)/2;b(Me-de/2,Me+de/2,2.86,2.86+de*.18,j-.16,"#ffffff",8,0,(()=>{let be=_e%2*.5,me=1-((_e>>1)+1)*.25;return[[be,me],[be+.5,me],[be+.5,me+.25],[be,me+.25]]})()),o()<.72&&$(y-.1,ee+.1,2.86,j-.16,a(["#7a2018","#234a3c","#2a4460","#8a6a2a"]),C)}else for(let _e=0;_e<k;_e++){let ge=z+J*(_e+.5),Ae=o();if(_e===0||Ae<.18)D(ge-.66,ge+.66,.1,2.95,j-.06,j,O,1),b(ge-.52,ge+.52,.12,2.25,j-.07,a(["#323c36","#3f2e24","#2e3946","#4c2e28"]),13,C),b(ge-.52,ge+.52,2.3,2.82,j-.07,"#ffffff",2,1+(o()*997|0),p(1,.5));else if(Ae<.72){let Ee=Math.min(1,J/2-.14);D(ge-Ee-.1,ge+Ee+.1,.1,3.1,j-.05,j,O,1),b(ge-Ee,ge+Ee,.1,2.98,j-.06,a(["#5d605e","#4a5458","#6a6254","#3f4c44"]),14,1+(o()*97|0),p(Ee*2,2.9))}else{B(ge,1.25,.95,1.5,j,q,O,1);for(let Ee=0;Ee<7;Ee++)b(ge-.42+Ee*.14-.01,ge-.42+Ee*.14+.01,1.27,2.73,j-.09,ne,4)}}};{let z=-63,te=0;for(;z<63;){let le=o()<.68?6.9+o()*.9:o()<.6?9.3+o()*1.2:4.9+o()*.5;se(z,le,te++),z+=le+.02}}let Q=0,oe=(z,te,le,w,k,J)=>{let L=l.set(I[(Q++*4+1)%9]).multiplyScalar(.9+.25*o()).getStyle(),q=1+(o()*97|0),O=z+le,j=J+k;b(z,O,J,j,te,L,20,q,p(le,k)),E([z,J,te],[z,J,te+w],[z,j,te+w],[z,j,te],[-1,0,0],p(w,k),L,20,q+7),E([O,J,te+w],[O,J,te],[O,j,te],[O,j,te+w],[1,0,0],p(w,k),L,20,q+3);let he=1.2+w*.11,_=te+w/2;if(o()<.8){E([O+.2,j-.1,te-.5],[z-.2,j-.1,te-.5],[z-.2,j+he,_],[O+.2,j+he,_],[0,.95,-.31],p(le,w*.55),"#ffffff",5,q),b(z-.2,O+.2,j-.3,j-.08,te-.45,"#7a4330",6);for(let C of[z,O])E(C===z?[C,j,te]:[C,j,te+w],C===z?[C,j,te+w]:[C,j,te],[C,j+he,_],[C,j+he,_],[C===z?-1:1,0,0],p(1,1),L,0,q)}else D(z,O,j,j+.9,te,te+.25,L,0,q),o()<.6&&D(z+le*.3,z+le*.55,j,j+2.5,te+3,te+6,L,0,q);if(o()<.8){let C=z+le*(.15+.6*o()),P=1.2+o();D(C,C+1,j+he*.5,j+he+P*.6,_-.8,_-.2,"#7b5a48",0,q)}if(o()<.5){let C=z+le*o();b(C-.03,C+.03,j+he*.7,j+he+2,_,ne,4),b(C-.6,C+.6,j+he+1.8,j+he+1.86,_,ne,4)}};for(let[z,te,le,w,k]of[[66,0,13,-92,-63],[66,0,13,63,92]]){let J=w;for(;J<k;){let L=7+o()*5;oe(J,z,Math.min(L,k-J)-.03,12,le*(.8+.35*o()),te),J+=L}}for(let[z,te,le,w]of[[88,3,16.5,1],[112,8,16,1.05],[144,15,15,1.15],[184,24,14,1.3]]){let k=-118;for(;k<118;){let J=(7+o()*8)*w;o()>.05&&oe(k,z+o()*4,J-.05,11,le*(.72+.5*o()),te),k+=J}}pc(x,N,[[x,3],[m,3],[M,2],[T,3],[g,2]],80);let H=new st;for(let[z,te,le]of[["position",x,3],["normal",m,3],["uv",M,2],["teinte",T,3],["genre",g,2]])H.setAttribute(z,new Ke(new Float32Array(te),le));H.setIndex(N);let G=Kr.map(([z,te,le,w])=>{let k=[11.2,10,12.1][le]*w,J=(Ff-te)/.9;return new At(z+J*.4+[.9,-1.3,.5][le]*.9*w,k*.915-J*.15,[5.2,4.7,5.7][le]*w*.93,z+J*.4)}),ue=new tn({map:f});ue.onBeforeCompile=z=>{Object.assign(z.uniforms,{mur:{value:h},gra:{value:n},ens:{value:A},omb:{value:G}}),z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute vec2 genre;varying vec3 vT,wP;flat varying vec2 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;`),z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP;flat varying vec2 vG;uniform sampler2D mur,gra,ens;uniform vec4 omb[${Kr.length}];float rgF;vec3 feu;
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
diffuseColor.rgb=c;`).replace("float rgF;vec3 feu;","float rgF;vec3 feu;float ombre_=0.;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgF;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),i(z,e),z.fragmentShader=z.fragmentShader.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color*=1.-.86*ombre_;"),t(z,34e3,50)};let ve=new Ye(H,ue);return ve.renderOrder=5,r.add(ve),r.userData={tri:N.length/3},r}async function Of({mat:i,cube:e,brume:t,grain:n}){let r=new Mt,s=61,o=()=>(s=s*16807%2147483647)/2147483647,c=()=>o()*2-1,a=new qe,l=-62,u=312,f=(Z,$)=>Math.sin(Z*.041+$*.02)*3.1+Math.sin(Z*.093-$*.07+1.3)*1.9+Math.sin(Z*.21+$*.16)*.9+Math.sin(Z*.47-$*.39)*.45,h=(Z,$)=>{let F=(Z-l)/74,Y=($-u)/66,W=(Z-165)/120,se=(Z+300)/130,Q=($-330)/80,oe=Math.max(0,($-195)/60);return(84*Math.exp(-(F*F+Y*Y)*.95)+46*Math.exp(-(W*W+Q*Q))+52*Math.exp(-(se*se+Q*Q))+f(Z,$)*Math.min(1,oe)+12)*Math.min(1,.25+oe)},d=[],v=[],A=[],x=[],m=[],M=[],T=(Z,$,F,Y,W)=>{Y&&Z.applyMatrix4(Y);let se=d.length/3,Q=Z.attributes.position,oe=Z.attributes.normal,H=Z.attributes.uv;a.set(F);for(let G=0;G<Q.count;G++){d.push(Q.getX(G),Q.getY(G),Q.getZ(G)),v.push(oe.getX(G),oe.getY(G),oe.getZ(G));let ue=H?H.getX(G):0,ve=H?H.getY(G):0;A.push(...W?W(ue,ve,G):[ue,ve]),x.push(a.r,a.g,a.b),m.push($)}if(Z.index)for(let G of Z.index.array)M.push(se+G);else for(let G=0;G<Q.count;G++)M.push(se+G)};{let F=[],Y=[];for(let se=0;se<=24;se++)for(let Q=0;Q<=110;Q++){let oe=Q/110*2-1,H=l+40+Math.sign(oe)*(Math.abs(oe)*150+Math.pow(Math.abs(oe),3)*330),G=196+Math.pow(se/24,1.1)*150;F.push(H,h(H,G),G)}for(let se=0;se<24;se++)for(let Q=0;Q<110;Q++){let oe=se*111+Q,H=oe+110+1;Y.push(oe,H,oe+1,oe+1,H,H+1)}let W=new st;W.setAttribute("position",new Ke(new Float32Array(F),3)),W.setIndex(Y),W.computeVertexNormals(),T(W,0,"#8d8674")}{let $=[],F=[],Y=se=>{let Q=Math.abs(se);return 142+56*Math.exp(-Math.pow((se-210)/150,2))+66*Math.exp(-Math.pow((se+330)/170,2))-62*Math.exp(-Math.pow((se+70)/130,2))+15*Math.abs(Math.sin(se*.021+.4))+9*Math.abs(Math.sin(se*.057))+3*Math.sin(se*.16)+1.6*Math.sin(se*.41)-Q*.02};for(let se=0;se<=170;se++){let Q=-880+1760*se/170,oe=Y(Q);for(let H=0;H<=5;H++){let G=H/5;$.push(Q+(G<1?Math.sin(Q*.09+H*2.1)*9:0),oe*Math.pow(G,.8)+(G>0&&G<1?Math.sin(Q*.13+H*1.7)*5:0),520+G*85+Math.sin(Q*.07+H)*9+Math.abs(Math.sin(Q*.045+H*.5))*34*(1-G*.6))}}for(let se=0;se<170;se++)for(let Q=0;Q<5;Q++){let oe=se*6+Q;F.push(oe,oe+1,oe+6,oe+6,oe+1,oe+7)}let W=new st;W.setAttribute("position",new Ke(new Float32Array($),3)),W.setIndex(F),W.computeVertexNormals(),T(W.toNonIndexed(),1,"#a39c8c")}let g=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#8a8066"],N=new ot;for(let Z=0;Z<620;Z++){let $=205+Math.pow(o(),.8)*92,F=l+40+c()*($*.95),Y=h(F,$),W=Math.hypot((F-l)/46,($-u)/58);if(Y<16||W<.72||o()<Math.max(0,(Y-38)/46))continue;let se=6+o()*6,Q=5.5+o()*6,oe=7+o()*3;if((Y+Q+2-1.7)/$<.165)continue;let H=c()*.35,G=g[o()*7|0];N.makeRotationY(H).setPosition(F,Y-1.5,$);let ue=new Tt(se,Q+1.5,oe);ue.translate(0,(Q+1.5)/2,0);let ve=[oe,oe,se,se,se,se];T(ue,2,G,N.clone(),(te,le,w)=>[te*ve[w>>2]/2.6,le*(Q+1.5)/3+(w>>2===2||w>>2===3?-9:0)]);let z=new Qe(.01,1,1,4,1,!0);z.rotateY(Math.PI/4),z.scale(se*.76,1.8,oe*.76),z.translate(0,Q+2.3,0),T(z.toNonIndexed(),3,"#7a4634",N.clone())}for(let Z=0;Z<520;Z++){let $=o()*6.283,F=Math.sqrt(o()),Y=l+Math.cos($)*F*96,W=u-18+Math.sin($)*F*72,se=h(Y,W);if(W<206||Math.hypot((Y-l)/30,(W-u)/20)<1||W>u+22)continue;let Q=(o()<.35?2.6:1.3)*(.7+.6*o());if((se+Q*2-1.7)/W<.165)continue;let oe=new kn(Q,Q>2?1:0),H=oe.attributes.position,G=oe.attributes.normal;for(let ue=0;ue<H.count;ue++){let ve=H.getX(ue),z=H.getY(ue),te=H.getZ(ue),le=Math.hypot(ve,z,te),w=.78+.4*Math.abs(Math.sin(Math.round(ve*7/Q)*1.7+Math.round(z*7/Q)*3.1+Math.round(te*7/Q)*2.3+Z));H.setXYZ(ue,ve*w,z*w*.72,te*w),G.setXYZ(ue,ve/le,z/le+.2,te/le)}oe.translate(Y,se+Q*.45,W),T(oe,4,o()<.5?"#2c3a20":"#3a4526")}let E=.86,p=h(l,u)-3,b=new ot().makeRotationY(.42).scale(new ie(E,E,E)).setPosition(l,p,u),D=new ot,I=(Z,$,F,Y,W=0)=>(D.makeRotationY(W).setPosition($,F,Y),Z.applyMatrix4(D),Z),K=(Z,$,F,Y,W,se,Q,oe="#ffffff",H=0,G=0)=>{let ue=new Tt($-Z,Y-F,se-W);ue.translate((Z+$)/2,(F+Y)/2,(W+se)/2),T(ue,Q,oe,b,(ve,z,te)=>{let le=te>>2;return le<2?[ve*(G||H),z]:le<4?[0,-9]:[ve*H,z]})},ae=(Z,$,F,Y,W,se,Q)=>{let oe=new Tt(1,1,1),H=oe.attributes.position;for(let ue=0;ue<H.count;ue++){let ve=H.getX(ue)>0,z=H.getY(ue)>0,te=H.getZ(ue)>0,le=z?0:Q;H.setXYZ(ue,ve?$+le:Z-le,z?se:W,te?Y+le:F-le)}let G=oe.toNonIndexed();G.computeVertexNormals(),T(G,7,"#ffffff",b)};ae(-31,27,-19,17,-10,7.5,3.2),ae(-38,-20,-13,12,-10,4.5,3),ae(16,35,-14,13,-10,5,3),ae(-12,10,-25,-15,-10,3.5,2.6),K(-31.5,27.5,7.5,8.6,-19.5,-18.9,10),K(-31.5,27.5,7.5,8.6,16.9,17.5,10),K(-38.4,-31,4.5,5.5,-13.4,-12.9,10),K(27,35.4,5,6,-14.4,-13.9,10);for(let Z=0;Z<7;Z++)ae(-27+Z*8.4,-25.4+Z*8.4,-20.6,-18,-10,5.6,1.4);K(-20,20,7,14.5,-10.5,10.5,6,"#ffffff",9,5),K(-20.6,20.6,14.5,15.3,-11.1,11.1,10),K(-16,9,15.3,25,-8.6,8.6,6,"#ffffff",3,2),K(-16.5,9,25,25.9,-9.1,9.1,10),K(-16,9,25.9,29.6,-5.4,5.4,6,"#ffffff",6,2),K(-16.4,9.2,29.6,30.3,-5.9,5.9,10);{let Z=new Qe(6,6,25.4,4,1,!1,Math.PI/4);Z.scale(.42,1,1),Z.rotateZ(Math.PI/2),I(Z,-3.5,30.1,0),T(Z,8,"#ffffff",b)}K(8,18,15.3,27.5,-11.5,11.5,6,"#ffffff",1,1),K(7.6,18.4,27.5,28.4,-11.9,11.9,10);{let Z=new Qe(6.2,6.2,10.5,20,1,!0);T(I(Z,18.4,20.2,0),6,"#ffffff",b,(F,Y)=>[F*9,Y]);let $=new Ft(6.2,18,8,0,6.2832,0,1.5708);$.scale(1,.62,1),T(I($,18.4,25.5,0),8,"#ffffff",b)}{let Z=new Qe(6.1,6.1,2.2,8);T(I(Z,13,29.4,0,.39),5,"#ffffff",b,()=>[0,0]);let $=new Qe(5.5,5.5,6.2,24,1,!0);T(I($,13,33.4,0),6,"#ffffff",b,(oe,H)=>[oe*12,H]);let F=new Qe(6,5.9,.7,24);T(I(F,13,36.8,0),10,"#ffffff",b);let Y=new Ft(5.5,32,14,0,6.2832,0,1.5708);Y.scale(1,1.12,1);let W=Y.attributes.position;for(let oe=0;oe<W.count;oe++){let H=Math.atan2(W.getZ(oe),W.getX(oe)),G=1+.035*Math.pow(Math.abs(Math.cos(H*6)),10);W.setX(oe,W.getX(oe)*G),W.setZ(oe,W.getZ(oe)*G)}Y.computeVertexNormals(),T(I(Y,13,37,0),8,"#ffffff",b,(oe,H)=>[oe*12,H]);let se=new Qe(.75,.95,2,10);T(I(se,13,43.9,0),10,"#ffffff",b);let Q=new Ft(.55,10,8);T(I(Q,13,45.3,0),9,"#ffffff",b),K(12.9,13.1,45.6,47.9,-.1,.1,9),K(12.9,13.1,46.9,47.1,-.7,.7,9)}{K(-20.5-5.2-.9,-20.5+5.2+.9,7,15.6,-5.2-.9,5.2+.9,6,"#ffffff",2,2),K(-20.5-5.2-1.2,-20.5+5.2+1.2,15.6,16.4,-5.2-1.2,5.2+1.2,10),K(-20.5-5.2,-20.5+5.2,16.4,29,-5.2,5.2,6,"#ffffff",2,2),K(-20.5-5.2-.6,-20.5+5.2+.6,29,30,-5.2-.6,5.2+.6,10),K(-20.5-5.2+.3,-20.5+5.2-.3,30,33.4,-5.2+.3,5.2-.3,6,"#ffffff",5,5),K(-20.5-5.2-.7,-20.5+5.2+.7,33.4,34.3,-5.2-.7,5.2+.7,10),K(-20.5-5.2+.5,-20.5+5.2-.5,34.3,42,-5.2+.5,5.2-.5,11,"#ffffff",3,3),K(-20.5-5.2-.5,-20.5+5.2+.5,42,43.1,-5.2-.5,5.2+.5,10);for(let Q of[-1,1])for(let oe of[-1,1]){let H=new Vn([[0,0],[.75,0],[.62,1.1],[.42,2.6],[.55,3],[.3,3.5],[.34,3.9],[0,4.3]].map(G=>new Pe(...G)),8);T(I(H,-20.5+Q*(5.2-.3),43.1,oe*(5.2-.3)),10,"#ffffff",b)}for(let[Q,oe,H,G,ue,ve]of[[43.1,45.2,3.9,3.7,5,0],[45.2,51.4,3.1,2.9,6,8],[51.4,52.2,3.5,3.4,10,0],[52.2,54.4,2.5,2.1,5,0]]){let z=new Qe(G,H,oe-Q,16,1);T(I(z,-20.5,(Q+oe)/2,0),ue,"#ffffff",b,(te,le,w)=>ve&&w<34?[te*ve,le]:[0,-9])}let F=new Vn([[0,0],[1.75,0],[1.7,.5],[1.35,2.2],[1.12,4.2],[1.2,5.6],[1.35,6.6],[1.05,7.5],[.48,7.95],[.62,8.5],[.66,9],[.42,9.5],[.55,9.75],[.55,10.2],[0,10.25]].map(Q=>new Pe(...Q)),18),Y=F.attributes.position;for(let Q=0;Q<Y.count;Q++){let oe=Math.atan2(Y.getZ(Q),Y.getX(Q)),H=Y.getY(Q),G=H<5.8?1+.07*Math.sin(oe*9+H*.8):1;Y.setX(Q,Y.getX(Q)*G*(H>5&&H<7.5?1.15:1)),Y.setZ(Q,Y.getZ(Q)*G*.86)}F.computeVertexNormals(),T(I(F,-20.5,54.4,0),9,"#ffffff",b);let W=new Ft(.62,10,8);W.scale(.8,1.5,.8),T(I(W,-20.5+1.15,61.1,-.75),9,"#ffffff",b);let se=new Ft(.36,10,8);T(I(se,-20.5+1.15,62.2,-.8),9,"#ffffff",b)}for(let Z=0;Z<9;Z++)K(-9+Z*.5,-3-Z*.1,-9+Z*1.4,-8+Z*1.4,-31+Z*1.5,-24,10);pc(d,M,[[d,3],[v,3],[A,2],[x,3],[m,1]],0);let ne=new st;for(let[Z,$,F]of[["position",d,3],["normal",v,3],["uv",A,2],["teinte",x,3],["genre",m,1]])ne.setAttribute(Z,new Ke(new Float32Array($),F));ne.setIndex(M);let ce=new tn({map:n});ce.onBeforeCompile=Z=>{Z.vertexShader=Z.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;uB=uv;`),Z.fragmentShader=Z.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;vec3 fe=vec3(0.);float hc(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// une baie en plein cintre : x en cellules, y de 0 a 1
float arc(vec2 f,float l,float b,float h,float r,vec2 w){float x=abs(f.x-.5),y=f.y-h;float c=f.y<h?l-x:l-length(vec2(x,max(0.,y)*l/r));return smoothstep(-w.x,w.x,c)*smoothstep(b-w.y,b+w.y,f.y);}`).replace("#include <map_fragment>",`float ty=vG;vec3 c=vT;float A=texture2D(map,wP.xz*.021+wP.y*.03).r,A2=texture2D(map,vec2(wP.x+wP.z,wP.y)*.11).r,hy=(wP.y-${p.toFixed(2)})/${E.toFixed(2)};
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
diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(Z,e),t(Z,3e5,60)};let B=new Ye(ne,ce);return B.renderOrder=6,r.add(B),r}async function zf({mat:i,cube:e,brume:t,grain:n}){let r=new Mt,s=[],o=[],c=[],a=[],l=[],u=new qe,f=await new Promise((m,M)=>new kt().load("quai/mur.webp?v=1",T=>{T.colorSpace=Nt,T.wrapS=T.wrapT=Wt,m(T)},0,M)),h=(m,M,T)=>{let g=s.length/3,N=m.attributes.position,E=m.attributes.normal;u.set(M);for(let p=0;p<N.count;p++)s.push(N.getX(p),N.getY(p),N.getZ(p)),o.push(E.getX(p),E.getY(p),E.getZ(p)),c.push(u.r,u.g,u.b),a.push(T);for(let p of m.index.array)l.push(g+p)},d=(m,M,T,g,N,E,p,b)=>{let D=new Tt(Math.abs(M-m),g-T,E-N);D.translate((m+M)/2,(T+g)/2,(N+E)/2),h(D,p,b)};for(let m of[-1,1]){let M=g=>m*g;d(M(112),M(140),0,21,30,118,"#7f6a4c",1),d(M(111.5),M(112),20.4,21.4,29.6,118,"#8a7c64",0),d(M(111.6),M(112),4.9,5.3,30,118,"#8a7c64",0);for(let g=30;g<=118;g+=11)d(M(111.5),M(112),0,21,g-.5,g+.5,"#8a7c64",0);d(M(111.8),M(116),21.4,24.6,58,80,"#7f6a4c",1),d(M(111.4),M(116.4),24.6,25.3,57.5,80.5,"#8a7c64",0),d(M(93.5),M(110),0,8.2,57.5,84,"#6d6a5f",2),d(M(93.1),M(110.4),8.2,8.7,57.1,84.4,"#4a4d4c",0);let T=86;for(let g=36.5;g<130;g+=18.5){for(let N of[-3.1,3.1]){let E=new Qe(.75,.85,8.4,14);E.translate(M(T+N),4.2,g),h(E,"#77705f",0)}d(M(T-5),M(T+5),8.3,9.5,g-.9,g+.9,"#77705f",0)}d(M(T-6),M(T+6),9.5,11,27,135,"#7d7665",0),d(M(T-6.3),M(T-5.9),11,11.9,27,135,"#8a8372",0),d(M(T+5.9),M(T+6.3),11,11.9,27,135,"#8a8372",0);for(let g=30;g<135;g+=21){let N=new Qe(.07,.12,8,6);N.translate(M(T-6.1),15.5,g),h(N,"#3e4648",0),d(M(T-6.1),M(T-3.9),19.3,19.45,g-.06,g+.06,"#3e4648",0),d(M(T-4.4),M(T-3.7),19.2,19.32,g-.14,g+.14,"#ffffff",3)}}let v=new st;for(let[m,M,T]of[["position",s,3],["normal",o,3],["teinte",c,3],["genre",a,1]])v.setAttribute(m,new Ke(new Float32Array(M),T));v.setIndex(l);let A=new tn({map:n});A.onBeforeCompile=m=>{m.uniforms.mur={value:f},m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;uniform sampler2D mur;vec3 fe=vec3(0.);float hb(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`vec3 c=vT;vec2 q=abs(wN.x)>.5?wP.zy:abs(wN.y)>.5?wP.xz:wP.xy;float A=texture2D(map,q*.5).r;vec3 M=texture2D(mur,vec2(q.x/21.,.35+q.y/26.)).rgb;c*=(.5+.75*M.g)*(.75+.5*A);c=mix(c,c*.5,M.r*.5);
if(vG>.5&&vG<1.5&&abs(wN.y)<.5){vec2 v=vec2(q.x/2.75,wP.y<5.?wP.y/5.:(wP.y-5.3)/3.0),f=vec2(fract(v.x),fract(v.y)),w=fwidth(v)*.7;bool b=wP.y<5.;float l=b?.34:.21,h0=b?.0:.18,h1=b?.62:.60,r=b?.22:.14;float x=abs(f.x-.5),d=f.y<h1?l-x:l-length(vec2(x,(f.y-h1)*l/r));float o=smoothstep(-w.x,w.x,d)*(b?1.:smoothstep(h0-w.y,h0+w.y,f.y)),d2=f.y<h1?l+.07-x:l+.07-length(vec2(x,(f.y-h1)*(l+.07)/(r+.05)));float e=smoothstep(-w.x,w.x,d2)*(b?1.:smoothstep(h0-.07-w.y,h0-.07+w.y,f.y));c=mix(c,vec3(.19,.085,.055)*(.6+.7*A),step(5.3,wP.y)*.45*(1.-e));c=mix(c,vec3(.27,.24,.19)*(.6+.6*A),e);float h=hb(floor(v)+(b?7.:0.));c=mix(c,vec3(.035,.042,.05)+.03*h,o);fe=vec3(1.,.5,.16)*o*step(.86,h)*.32;}
else if(vG>1.5&&vG<2.5&&abs(wN.y)<.5){float k=.5+.5*sin(q.x*20.);c*=mix(.75+.4*k,.95,smoothstep(.1,.4,fwidth(q.x)*3.));vec2 v=vec2(q.x/6.5,wP.y/8.2),f=fract(v);float p=step(abs(f.x-.5),.28)*step(f.y,.60);c=mix(c,vec3(.075,.12,.14)*(.7+.5*A),p);}
else if(vG>2.5)fe=vec3(1.,.6,.25)*2.;
c*=mix(.6,1.,smoothstep(0.,2.5,wP.y));diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(m,e),t(m,46e3,45)};let x=new Ye(v,A);return x.renderOrder=4,r.add(x),r}async function Gf({mat:i,cube:e,temps:t,pile:n,outils:r}){let{L:s,met:o,bo:c,tige:a,M:l,MP:u,tracteur:f,ROUES:h,formeRoue:d,profil:v}=r,A=new Mt,x=[],m=3,M=21.3,T="#a8721a",g="#8f6118",N="#4a5054",E="#22272a",p="#b9b3a4",b="#6d675c",D=(...w)=>c(...w,x),I=(w,k,J,L,q=13,O=8,j)=>a(w,k,J,L,q,O,x,j),K=(w,k,J="#a8790f")=>{let L=Math.hypot(k[0]-w[0],k[1]-w[1],k[2]-w[2]),q=Math.max(1,Math.round(L/2));for(let O of[.55,1.05])I([w[0],w[1]+O,w[2]],[k[0],k[1]+O,k[2]],.022,J,13,4);for(let O=0;O<=q;O++){let j=O/q,he=w[0]+(k[0]-w[0])*j,_=w[1]+(k[1]-w[1])*j,C=w[2]+(k[2]-w[2])*j;I([he,_,C],[he,_+1.05,C],.022,J,13,4)}},ae=29,ne=46,ce=(w,k,J,L=T,q=g)=>{let j=[w-8.4,w+8.4];for(let P of j)for(let V of[m,M]){D(P-.65,P+.65,2.3,ae+1.6,V-.75,V+.75,L,13.4),D(P-.95,P+.95,2.1,3.1,V-.9,V+.9,q,13.4);for(let X of[9,15.5,22.5])D(P-.7,P+.7,X,X+.18,V-.8,V+.8,q,13.4)}for(let P of[m,M]){D(w-8.4,w+8.4,2.5,3.9,P-.55,P+.55,L,13.4),D(w-8.4,w+8.4,ae-.2,ae+1.5,P-.6,P+.6,L,13.4);for(let V of j){D(V-2.9,V+2.9,1.45,2.15,P-.42,P+.42,q,13.4);for(let X of[-1,1]){D(V+X*1.5-1.15,V+X*1.5+1.15,.62,1.5,P-.36,P+.36,"#000000",16);for(let R of J?[-.62,.62]:[0]){let xe=new Qe(.4,.4,.2,J?18:8);if(xe.rotateX(Math.PI/2),xe.translate(V+X*1.5+R,.41,P),o(xe,"#6a6c6a",5,x),J){let Ce=new Qe(.47,.47,.05,18);Ce.rotateX(Math.PI/2),Ce.translate(V+X*1.5+R,.41,P+.11),o(Ce,N,5,x);let _e=new Qe(.15,.15,.52,10);_e.rotateX(Math.PI/2),_e.translate(V+X*1.5+R,.41,P),o(_e,E,5,x)}}}}if(J)for(let V of[-1,1])I([w+V*(8.4+2.9),.95,P],[w+V*(8.4+3.5),.95,P],.13,E,9,12),D(w+V*(8.4+2.75)-.1,w+V*(8.4+2.75)+.1,.5,1.45,P-.4,P+.4,"#8a1c10",13)}for(let P of j)D(P-.55,P+.55,12.6,14.1,m,M,L,13.4),D(P-.5,P+.5,ae-.2,ae+1.3,m,M,L,13.4),I([P,14,m+.5],[P,ae-.2,(m+M)/2],.34,L,13.4,12),I([P,14,M-.5],[P,ae-.2,(m+M)/2],.34,L,13.4,12);let he=ae+1.5,_=he+1.9;for(let P of[-1,1]){let V=w+P*2.9;D(V-.45,V+.45,he,_,0,34,L,13.4),k?I([V,_-.9,0],[V,_+24.6,-5.2],.62,L,13.4,8):D(V-.45,V+.45,he,_-.1,-25,-.25,L,13.4)}if(!k)for(let P of[-25,-17,-8,-1.5])D(w-2.9,w+2.9,he+.3,_-.3,P,P+.6,q,13.4);for(let P of[9,26,33.3])D(w-2.9,w+2.9,he+.3,_-.3,P,P+.6,q,13.4);let C=5.2;for(let P of[-1,1]){let V=w+P*2.7;I([w+P*8.4,ae+1.4,m],[V,ne,C],.42,L,13.4,12,.34),I([V,ne,C],[w+P*8.4,ae+1.4,M],.24,L,13.4,10),I([V,ne,C],[w+P*2.9,_,32],.1,q,13.4,6),k?I([V,ne,C],[w+P*2.9,_+20,-4.3],.1,q,13.4,6):(I([V,ne,C],[w+P*2.9,_,-11],.1,q,13.4,6),I([V,ne,C],[w+P*2.9,_,-23],.1,q,13.4,6))}D(w-3.2,w+3.2,ne-.35,ne+.45,C-.5,C+.5,L,13.4),D(w-4.9,w+4.9,38.6,39.2,m+.9,m+1.5,q,13.4),D(w-3.5,w+3.5,_,_+.25,15,29,N,13),D(w-3.2,w+3.2,_+.25,_+4.4,16,28,p,13),D(w-3.4,w+3.4,_+4.4,_+4.65,15.8,28.2,"#1c4a5c",13)},B=41,Z=8.4,$=ae+1.5,F=$+1.9;ce(B,!1,!0);{for(let w of[-1,1])K([B+w*3.75,F,-24.5],[B+w*3.75,F,14.6]),D(B+w*3.35,B+w*3.35+.9*(w>0?1:0)+(w<0?-0:0)+.02,F-.08,F,-24.6,15,N,13);K([B-3.9,F+.25,15],[B-3.9,F+.25,29]);for(let w=17.5;w<27;w+=2.2)D(B-3.23,B-3.19,F+2,F+3.1,w,w+1.3,"#000000",14);for(let w=0;w<7;w++)D(B-3.24,B-3.19,F+.7+w*.13,F+.77+w*.13,20,24,E,13);K([B-Z-.55,14.1,m+.9],[B-Z-.55,14.1,M-.9]),K([B+Z+.55,14.1,m+.9],[B+Z+.55,14.1,M-.9]);{let w=B-Z-1.55,k=M-5.6,J=M-1.1,L=3.1,q=1,O=6,j=(ae-3.1+.6)/O;D(w-.5,w+.9,L-.08,L,J-.1,J+1.1,N,13);for(let he=0;he<O;he++){let _=q>0?J:k,C=q>0?k:J,P=w+(he%2?.42:-.42);for(let X of[-.34,.34])I([P+X,L,_],[P+X,L+j,C],.07,g,13,5);for(let X=1;X<15;X++){let R=X/15,xe=_+(C-_)*R;D(P-.34,P+.34,L+j*R-.02,L+j*R+.02,xe-.13,xe+.13,N,13)}K([P+(he%2?.36:-.36),L,_],[P+(he%2?.36:-.36),L+j,C]),L+=j;let V=q>0?k-1.1:J;D(w-.85,w+.85,L-.08,L,V,V+1.1,N,13),K([w-.85,L,V],[w-.85,L,V+1.1]),I([w+.85,L-.06,V+.5],[B-Z,L-.06,V+.5],.06,g,13,5),q=-q}}{let w=[B-Z+4.4,5.9,m+.95];for(let J of[-.22,.22]){let L=new Fr(1.75,.06,6,36);L.translate(w[0],w[1],w[2]+J),o(L,g,13,x);for(let q=0;q<5;q++){let O=q*.6283;I([w[0]-Math.cos(O)*1.72,w[1]-Math.sin(O)*1.72,w[2]+J],[w[0]+Math.cos(O)*1.72,w[1]+Math.sin(O)*1.72,w[2]+J],.035,g,13,4)}}let k=new Qe(1.25,1.25,.34,28);k.rotateX(Math.PI/2),k.translate(...w),o(k,"#17191b",9,x),D(w[0]-.3,w[0]+.3,3.9,5.8,m+.5,m+.75,g,13),I([w[0]-1.25,w[1],w[2]],[w[0]-1.25,.05,w[2]+.1],.04,"#17191b",9,6)}D(B-Z+.66,B-Z+1.3,3.9,5.7,M-.5,M+.4,"#8f8a7c",13);for(let w of[-1,1])for(let k of[6.5,17.5])D(B+w*(Z-.7)-.25,B+w*(Z-.7)+.25,12.15,12.6,k-.4,k+.4,E,13),D(B+w*(Z-.7)-.2,B+w*(Z-.7)+.2,12.1,12.16,k-.34,k+.34,"#f0dcae",15);for(let w of[-20,-5,26])for(let k of[-1,1])D(B+k*2.9-.3,B+k*2.9+.3,$-.45,$,w-.4,w+.4,E,13),D(B+k*2.9-.25,B+k*2.9+.25,$-.5,$-.44,w-.34,w+.34,"#f0dcae",15);for(let w of[-2.7,2.7]){let k=new Ft(.22,12,8);k.translate(B+w,ne+.75,5.2),o(k,"#d0200f",15,x)}for(let w of[B-Z,B+Z])for(let k of[m,M])D(w-.67,w+.67,3.9,5.3,k-.77,k+.77,"#000000",16)}function Y(w){return w}let W=13.4,se=6.6;{D(B-3.3,B+3.3,$-.55,$-.1,W-2.6,W+2.6,N,13);for(let q of[-1,1])for(let O of[-2,2])D(B+q*2.9-.5,B+q*2.9+.5,$-.1,$+0,W+O-.3,W+O+.3,E,5);let w=B-3.6,k=B-1.2,J=W-5.4,L=W-2.9;D(w,k,$-3.4,$-.55,J,L,p,13),D(w-.04,k+.04,$-3,$-1.35,J-.03,L+.03,"#000000",14);for(let q of[w,k])for(let O of[J,L])D(q-.06,q+.06,$-3.4,$-.55,O-.06,O+.06,p,13);D(w-.15,k+.15,$-.6,$-.45,J-.15,L+.15,"#1c4a5c",13),D(B-3.3,B-1,$-.5,$-.2,J,W-2,N,13)}let Q=new Mt,oe=[];{let w=(...q)=>c(...q,oe),k=se+2.59;w(-5.9,5.9,k+.1,k+.42,-.35,.35,"#b0591a",13);for(let q of[-1,1]){w(q*5.95-.16,q*5.95+.16,k+.02,k+.4,-1.22,1.22,"#b0591a",13);for(let O of[-1.16,1.16])w(q*6.02-.12,q*6.02+.12,k-.28,k+.25,O-.1,O+.1,E,13)}w(-1.9,1.9,k+.42,k+.95,-1,1,"#a8690f",13),w(-1.5,1.5,k+.95,k+1.25,-.8,.8,N,13);for(let q of[-1.7,1.7])for(let O of[-.85,.85]){let j=new Qe(.34,.34,.14,16);j.rotateX(Math.PI/2),j.translate(q*.8,k+1.35,O),o(j,E,5,oe);for(let he of[-.3,.3])a([q*.8+he,k+1.35,O],[q*1.5+he,$-.4,O*2.1],.022,"#1b1e20",9,4,oe)}let J=new Ye(yt(oe),l);J.castShadow=J.receiveShadow=!0;let L=n([[0,se,0,0]]);Q.add(J,L),Q.position.set(B,0,W),A.add(Q)}let H=[];{let w=s.length,k=h.length;f(0,0,"#a8690f",1);let J=s.splice(w),L=h.splice(k),q=new ot().makeRotationY(Math.PI/2).setPosition(B-5.3,0,W);for(let O of J)O.applyMatrix4(q),x.push(O);for(let[O,j,he,_,C]of L)H.push([B-5.3+he,j,W-O,_,C]);for(let O of[-.5,.5])D(B-6.2,B+6.4,1.02,1.34,W+O-.08,W+O+.08,"#2b3033",13);for(let O=0;O<8;O++)D(B-6.1+O*1.76,B-5.95+O*1.76,1.2,1.36,W-1.2,W+1.2,"#2b3033",13);for(let O of[-1.2,1.2])D(B-6.2,B+6.4,1.18,1.36,W+O-.05,W+O+.05,"#8a1c10",13);D(B+6.3,B+6.45,.6,1.36,W-1.2,W+1.2,"#000000",16);for(let O of[3.6,4.9])for(let j of[-1,1])H.push([B+O,.5,W+j*.93,.5,.5])}{let w=new vn(d(),l,H.length),k=new ot,J=new Pt().setFromAxisAngle(new ie(0,1,0),Math.PI/2);H.forEach(([L,q,O,j,he],_)=>{k.compose(new ie(L,q,O),J,new ie(he,j,j)),w.setMatrixAt(_,k)}),w.computeBoundingSphere(),w.castShadow=w.receiveShadow=!0,A.add(w)}D(23,170,-.02,.012,M-.16,M+.16,"#1d1b19",9),D(23,170,0,.045,M-.035,M+.035,"#8b8a86",5);for(let w of[m,M])D(23,23.5,0,1.25,w-.45,w+.45,"#000000",16),I([23.5,1,w],[23.8,1,w],.16,E,9,12),D(22.3,23.1,0,.5,w-.35,w+.35,b,17);let G=21;for(let w=1;w<33;w+=2.06){if(w>10.1&&w<16.2)continue;let k=s.length;v(w,w+1.98,G),x.push(...s.splice(k))}{D(G-.22,G+.22,0,1.05,10-.22,10+.18,"#a8690f",13),D(G-.25,G+.25,1.05,1.12,10-.25,10+.21,E,13);for(let k=0;k<13;k++)D(G-.04,G+.04,.9,1.02,10+.25+k*.48,10+.25+(k+1)*.48,k%2?"#9d978a":"#8a1c10",13);I([G,0,10+6.5],[G,.9,10+6.5],.035,"#2b3134",5)}for(let w of[17,19.9,26.6,28.9])I([G+.02,0,w],[G+.02,3.3,w],.045,"#7b8080",5,8);{let w=[];for(let k=0;k<2;k++)for(let J=0;J<2;J++)for(let L=0;L<[[4,3],[3,4]][k][J];L++)w.push([88+k*2.62,L*2.602,12+J*12.8,-Math.PI/2]);A.add(n(w))}ce(118,!0,!1,"#5f6c72","#525e63");{let w=(k,J,L,q,O="#9a8433")=>D(k,J,.004,.011,L,q,O,5);for(let k of[11.55,15.25])for(let J=22;J<84;J+=4.2)w(J,J+2.6,k-.07,k+.07);for(let k of[26.5,64]){w(k,k+2.2,W-.09,W+.09,"#a8a294");for(let J of[-1,1])for(let L=0;L<7;L++)w(k-.62+L*.12,k-.48+L*.12,W+J*(.06+L*.07)-.05,W+J*(.06+L*.07)+.05,"#a8a294")}for(let k of[M-2.3,M+1.9])w(B-Z-3.6,B+Z+3.6,k-.06,k+.06);for(let k=B-Z-3.4;k<B+Z+3;k+=1.5)for(let J of[M-2.1,M+1.05])for(let L=0;L<5;L++)w(k+L*.16,k+.3+L*.16,J+L*.16,J+.17+L*.16)}{let w=(J,L,q)=>{D(J-.62,J+.62,.14,.2,L-.42,L+.42,q,13);for(let O of[-1,1])D(J+O*.6-.03,J+O*.6+.03,.14,.86,L-.42,L+.42,q,13),D(J-.62,J+.62,.14,.86,L+O*.4-.03,L+O*.4+.03,q,13),D(J+O*.45-.08,J+O*.45+.08,0,.14,L-.42,L+.42,E,13);for(let O=0;O<16;O++){let j=O*37%16/16-.5,he=O*53%16/16-.5;D(J+j*1-.07,J+j*1+.07,.68+O%3*.05,.8+O%3*.05,L+he*.62-.05,L+he*.62+.05,O%4?"#8a6a2a":"#5c5f5e",5)}};w(23.1,26.2,"#2c5a78"),w(24.6,26.25,"#8a1c10");let k=(J,L,q=0)=>{for(let O of[-.5,0,.5])D(J-.6,J+.6,q+.02,q+.1,L+O-.05,L+O+.05,"#6a4c2c",9);for(let O=0;O<6;O++)D(J-.6+O*.21,J-.45+O*.21,q+.1,q+.13,L-.5,L+.5,"#8a6a42",9)};k(23.2,29.2),k(23.2,29.2,.13),k(23.25,29.15,.26),k(25.1,29.3);for(let[J,L,q,O]of[[-.55,0,-.45,.45],[.04,.56,-.45,.02],[.04,.56,.06,.46]])D(25.1+J,25.1+L,.13,.13+(J<0?.78:q<0?.55:.62),29.3+q,29.3+O,J<0?"#7d6038":"#8f7045",9);for(let J of[.35,.72])D(24.54,25.11,0+J,J+.05,28.84,29.76,"#4a3a22",9);for(let J=0;J<4;J++){let L=new Fr(.38,.15,8,20);L.rotateX(Math.PI/2),L.translate(27+J%2*.05,.15+J*.28,29.1+J%3*.04),o(L,"#17191b",9,x)}D(28.6,31,.16,.24,27.9,29.5,N,13),D(28.8,29,0,.16,27.9,29.5,E,13),D(30.6,30.8,0,.16,27.9,29.5,E,13);for(let[J,L,q,O]of[[28.6,27.9,31,27.9],[28.6,29.5,31,29.5],[28.6,27.9,28.6,29.5],[31,27.9,31,29.5]])K([J,.24,L],[q,.24,O],"#b8860f");for(let[J,L]of[[28.6,27.9],[31,27.9],[28.6,29.5],[31,29.5]])I([J,.2,L],[29.8,2.5,28.7],.03,E,5,6);for(let J=0;J<6;J++)I([28.9+J*.12,.27,28.9],[30.9,.27+J*.02,28.3+J*.1],.02,"#7d8282",5,5);for(let[J,L]of[[23.4,16.3],[26.2,16.5],[29,16.4],[24.6,10.5],[28.2,10.4]])D(J-.19,J+.19,0,.04,L-.19,L+.19,E,9),I([J,.04,L],[J,.66,L],.14,"#b5401a",9,12,.03),I([J,.3,L],[J,.43,L],.098,"#c9c2b0",9,12,.073);{let L=24.099999999999998;D(25.2-1.15,25.2+1.15,0,.15,L-1.05,L+1.05,b,17),D(25.2-1.05,25.2+1.05,.15,2.55,L-.95,L+.95,"#8f8a7c",13),D(25.2-1.07,25.2+.4,1.15,2.1,L-.97,L+.97,"#000000",14);for(let[q,O]of[[-.8,-.29],[-.25,.26],[.3,.8]])D(25.2-1.076,25.2-1.068,1.25,2,L+q,L+O,"#8a5a24",15);for(let q=0;q<5;q++)D(25.2-1.084,25.2-1.077,1.8+q*.04,1.825+q*.04,L-.8,L-.29,"#8a8272",13);D(25.2-1.084,25.2-1.077,1.25,1.34,L-.8,L+.8,"#1a1511",9),D(25.2-1.084,25.2-1.077,1.34,1.44,L+.42,L+.5,"#1a1511",9),D(25.2-1.084,25.2-1.077,1.34,1.6,L-.16,L+.1,"#1a1511",9),D(25.2-1.084,25.2-1.077,1.34,1.52,L+.6,L+.72,"#8a1c10",13),D(25.2-1.12,25.2-1.05,1.1,1.15,L-.97,L+.97,"#6d7274",13),D(25.2-1.25,25.2+1.25,2.55,2.67,L-1.15,L+1.15,"#1c4a5c",13),D(25.2+.55,25.2+1,.2,2.2,L-.975,L-.955,"#1c4a5c",13),I([25.2+.2,2.67,L+.5],[25.2+.2,4,L+.5],.009,E,5,5),D(25.2-.9,25.2-.4,2.67,3,L-.3,L+.2,"#8a8f90",13)}}{let w=[];for(let J of[-1,1])for(let L of[6.5,17.5])w.push([B+J*(Z-.7),12,L,1,.72,.38]);for(let J of[-20,-5,26])for(let L of[-1,1])w.push([B+L*2.9,$-.6,J,1,.72,.38]);for(let[J,L]of[[-36.7,33],[-59.5,14.5]])for(let q of[-1.1,-.4,.4,1.1])w.push([J+q,14.9,L-.2,1,.72,.38]);let k=(J,L,q)=>{let O=new st;O.setAttribute("position",new Ke(new Float32Array(J.flatMap(V=>V.slice(0,3))),3)),O.setAttribute("color",new Ke(new Float32Array(J.flatMap(V=>V.slice(3))),3));let j=document.createElement("canvas");j.width=j.height=64;let he=j.getContext("2d"),_=he.createRadialGradient(32,32,0,32,32,32);_.addColorStop(0,"rgba(255,255,255,1)"),_.addColorStop(.12,"rgba(255,255,255,.55)"),_.addColorStop(.4,"rgba(255,255,255,.13)"),_.addColorStop(1,"rgba(255,255,255,0)"),he.fillStyle=_,he.fillRect(0,0,64,64);let C=new Lr({size:L,vertexColors:!0,map:new pn(j),transparent:!0,depthWrite:!1,blending:gi,opacity:q,fog:!1}),P=new ys(O,C);return P.renderOrder=18,A.add(P),P};k(w,2.6,.55),A.userData.rouge=k([[B-2.7,ne+.8,5.2,1,.1,.05],[B+2.7,ne+.8,5.2,1,.1,.05],[118-2.7,ne+.8,5.2,1,.1,.05],[118+2.7,ne+.8,5.2,1,.1,.05]],4.2,1)}{let w=[],k=[],J=(C,P,V,X)=>{for(let R of[C,P,V])w.push(...R),k.push(X,X,X*.97)};J([-.07,0,-.02],[.07,0,-.02],[0,.05,.34],.62),J([-.07,0,-.02],[0,-.06,.05],[.07,0,-.02],.42),J([-.07,0,-.02],[.07,0,-.02],[0,.02,-.34],.6),J([-.1,0,-.32],[.1,0,-.32],[0,.02,-.12],.62);for(let C of[-1,1])J([C*.05,.02,.14],[C*.05,.02,-.08],[C*.36,.07,.12],.55),J([C*.05,.02,-.08],[C*.36,.07,-.05],[C*.36,.07,.12],.55),J([C*.36,.07,.12],[C*.36,.07,-.05],[C*.66,.03,-.06],.36),J([C*.66,.03,-.06],[C*.6,.04,.02],[C*.36,.07,.12],.2);let L=new st;L.setAttribute("position",new Ke(new Float32Array(w),3)),L.setAttribute("color",new Ke(new Float32Array(k),3));let q=9,O=new qt({vertexColors:!0,side:Vt}),j=new vn(L,O,q),he=new ot;[[30,17,-14,13,.21],[34,20,-10,17,-.17],[24,14,-22,10,.26],[6,24,-26,20,.14],[-34,13,-12,12,-.22],[-44,19,2,18,.15],[46,38,2,15,.19],[14,11.5,-30,9,.28],[60,27,12,22,-.13]].forEach(([C,P,V,X,R],xe)=>{he.set(C,X,R,0,P,xe*1.7,0,0,V,0,0,0,0,0,0,1),j.setMatrixAt(xe,he)}),O.onBeforeCompile=C=>{C.uniforms.tps=t,C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
uniform float tps;`).replace("#include <begin_vertex>",`vec3 C=instanceMatrix[0].xyz;float R=instanceMatrix[1].x,W=instanceMatrix[2].x,F=instanceMatrix[1].y,a=F+tps*W,sg=sign(W);
vec3 transformed=position*1.35;float ba=smoothstep(.1,.5,sin(tps*.55+F*2.3))*sin(tps*9.+F)*.45+.10;transformed.y+=abs(position.x)*ba*1.35;transformed.x*=1.-.12*abs(ba);
float ro=-.35*sg;transformed.xy=mat2(cos(ro),sin(ro),-sin(ro),cos(ro))*transformed.xy;vec2 av=vec2(-sin(a),cos(a))*sg,co=vec2(av.y,-av.x);transformed=vec3(C.x,C.y+sin(tps*.3+F)*1.2,C.z)+vec3(cos(a)*R+co.x*transformed.x+av.x*transformed.z,transformed.y,sin(a)*R+co.y*transformed.x+av.y*transformed.z);`).replace("#include <project_vertex>","vec4 mvPosition=viewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;")},j.frustumCulled=!1,A.add(j)}let ue=[0,1].map(w=>{let k=new Ye(yt(x.filter(J=>{let L=J.attributes.peint.array[3];return(L<4.5||L>16.5)==!!w})),w?u:l);return k.castShadow=k.receiveShadow=!0,A.add(k),k}),ve=(w,k,J,L,q,O,j)=>{let he=document.createElement("canvas");he.width=1024,he.height=Math.round(1024*k/w);let _=he.getContext("2d");j(_,he.width,he.height,(X,R,xe,Ce,_e)=>{_.fillStyle=_e,_.font=`700 ${Ce}px Oswald`,_.letterSpacing="4px",_.textAlign="center",_.textBaseline="middle",_.fillText(X,R,xe)});let C=new pn(he);C.colorSpace=wt,C.anisotropy=4;let P=new tn({map:C,color:"#c4c4c4",alphaTest:.5});P.onBeforeCompile=X=>i(X,e);let V=new Ye(new xt(w,k),P);V.position.set(J,L,q),V.rotation.y=O,V.receiveShadow=!0,A.add(V)},z="#b7962e",te="#1b1d1f",le="#e6dfcc";return ve(3.3,1.35,G-.05,2.55,18.45,-Math.PI/2,(w,k,J,L)=>{w.fillStyle=z,w.fillRect(0,0,k,J),w.strokeStyle=te,w.lineWidth=14,w.strokeRect(18,18,k-36,J-36),L("ZONE DE LEVAGE",k/2,J*.36,122,te),L("ON NE PASSE PAS SOUS LA CHARGE",k/2,J*.72,56,te)}),ve(9,1.1,B-Z-.56,13.35,(m+M)/2,-Math.PI/2,(w,k,J,L)=>{w.fillStyle=T,w.clearRect(0,0,k,J),L("PORTIQUE 3",k*.36,J*.53,96,"#1b1d1f"),L("45 T",k*.8,J*.53,96,"#1b1d1f")}),ve(2.7,1.9,G-.05,2.25,27.75,-Math.PI/2,(w,k,J,L)=>{w.fillStyle="#d8d2c0",w.fillRect(0,0,k,J),w.fillStyle="#1f5a45",w.fillRect(0,0,k,J*.24),w.strokeStyle="#1f5a45",w.lineWidth=14,w.strokeRect(7,7,k-14,J-14),L("S\xC9CURIT\xC9",k/2,J*.13,118,le),L("JOURS SANS ACCIDENT",k*.36,J*.39,62,te),L("RECORD \xC0 BATTRE",k*.36,J*.62,62,te),L("JOURS SANS PASTIS",k*.36,J*.84,62,te),[["3",.39],["4",.62],["0",.84]].forEach(([q,O])=>{w.fillStyle="#1b1d1f",w.fillRect(k*.74,J*(O-.095),k*.17,J*.19),L(q,k*.825,J*O,110,"#e8c23a")})}),A.userData.allege=()=>ue.forEach(w=>$r(w)),A.userData.vit=w=>{A.userData.rouge.material.opacity=.25+.75*Math.pow(.5+.5*Math.sin(w*2.1),3),Q.rotation.z=0,Q.position.x=B+Math.sin(w*.42)*.1,Q.position.z=W+Math.sin(w*.31+1)*.07,Q.rotation.y=Math.sin(w*.23)*.012},A}var Bi=[[-96,-1],[-97,-44],[-62,-70]],kf={value:1};async function Vf({mat:i,cube:e,brume:t,grain:n,temps:r,pile:s}){let o=new Mt,c=83,a=()=>(c=c*16807%2147483647)/2147483647,l=()=>a()*2-1,u=new qe,f=_=>new Promise((C,P)=>new kt().load("quai/"+_+".webp?v=1",V=>{V.colorSpace=Nt,V.wrapS=V.wrapT=Wt,V.anisotropy=4,C(V)},0,P)),h=await f("mur"),d=_=>{let C=new tn({map:n});return C.onBeforeCompile=P=>{P.uniforms.mur={value:h},P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP,wN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;vec4 wq=vec4(transformed,1.);vec3 nq=normal;
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;nq=mat3(instanceMatrix)*nq;
#endif
wq=modelMatrix*wq;wP=wq.xyz;wN=mat3(modelMatrix)*nq;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP,wN;uniform sampler2D mur;vec3 fe=vec3(0.);`).replace("#include <map_fragment>","float ty=vC.a;vec3 c=vC.rgb,an=abs(wN);vec2 q=an.y>.6*length(wN)?wP.xz:an.x>an.z?wP.zy:wP.xy;"+(_?v:A)+"diffuseColor.rgb=c;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),_&&(P.fragmentShader=P.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
{vec3 a=abs(normalize(wN));vec2 q=a.y>.6?wP.xz:a.x>a.z?wP.zy:wP.xy;float k=(vC.a<.5?1.5:vC.a<2.5?1.:.9)*exp(-length(vViewPosition)*.03);if(k>.1){vec3 g=texture2D(map,q*(vC.a<.5?.55:1.1)).rgb-.5;normal=normalize(normal+(viewMatrix*vec4(g.y*k,(g.y+g.z)*.3*k,g.z*k,0.)).xyz);}}`)),i(P,e),t(P,9e4,40)},C.customProgramCacheKey=()=>"terminal"+_,C},v=`float D=length(vViewPosition),A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r,hE=wP.y+1.25+(B-.5)*.5;
if(ty<.5){c*=(.45+1.1*B)*(.62+.76*A);c=mix(c,c*vec3(.34,.36,.30),smoothstep(.75,.15,hE));c=mix(c,vec3(.030,.042,.014)*(.5+A),smoothstep(.45,.05,hE)*.85);c=mix(c,c*1.25,smoothstep(.55,.95,normalize(wN).y)*.5);} else if(ty<1.5){c*=(.55+.9*A)*(.6+.8*B);float j=min(abs(fract(wP.z/3.1)-.5)*3.1,9.);c*=1.-.5*smoothstep(.03,.0,.0+abs(j-1.55)*1.)*step(.6,an.y);} else if(ty<2.5){vec3 M=texture2D(mur,vec2(q.x/18.,(wP.y+3.3)/4.6*.27)).rgb;c*=(.35+1.25*M.g)*(.6+.8*A);c=mix(c,c*vec3(.45,.47,.42),smoothstep(1.1,.35,hE));c=mix(c,vec3(.030,.045,.014)*(.5+A),smoothstep(.55,.12,hE)*.9);} else {vec3 M2=texture2D(mur,vec2(q.x/15.,.34+wP.y/22.)).rgb;c*=(.50+.8*M2.g)*(.65+.7*A);c=mix(c,c*.5,M2.r*.5);float pr=1.-smoothstep(5.,16.,D);if(pr>0.){float F=texture2D(map,q*4.7).r,E=texture2D(map,q*2.9+.4).g;c*=1.+pr*(F-.5)*.75;c*=1.-pr*.55*smoothstep(.66,.74,E);c=mix(c,vec3(.30,.285,.25)*(.6+.8*F),pr*.5*smoothstep(.74,.83,wP.y+(A-.5)*.14)*step(wP.y,.9));}c=mix(c,vec3(.03,.045,.014)*(.5+A),smoothstep(.45,.1,hE)*.85);}`,A=`if(ty<13.5){float A=texture2D(map,q*1.3).r;if(ty<11.)c*=.7+(ty<7.?.5:.6)*A;else{float B=texture2D(map,q*.19+.3).r;
if(ty<12.5){float a=an.x>an.z?wP.z:wP.x,f=.5+.5*sin(a*11.5+sin(wP.y*2.3+a)*.7),sg=smoothstep(.47,.49,abs(fract(a/.62)-.5));c*=(.62+.34*f)*(.78+.4*B);c=mix(c,c*.45,sg*.6);c=mix(c,vec3(.11,.095,.075)*(.6+.7*A),smoothstep(2.3,1.1,wP.y+(B-.5)*1.2)*.45);float bo=sg*smoothstep(1.52,1.50,wP.y)*smoothstep(1.30,1.32,wP.y);c=mix(c,vec3(.30,.29,.27),bo);c*=mix(.72,1.,smoothstep(3.95,3.70,wP.y));} else {float r=texture2D(map,vec2(q.x*.5,q.y*.07)).r;c*=.66+.5*B+.25*(A-.5);c=mix(c,c*vec3(.55,.48,.42),smoothstep(.48,.75,r)*.6);if(ty>13.2){vec3 h=texture2D(mur,vec2(q.x/17.+.21,wP.y/13.+.1)).rgb;float e=texture2D(map,q*.37).r;c*=.80+.4*e;c=mix(c,vec3(.13,.05,.02)*(.6+.8*A),clamp(smoothstep(.22,.80,h.r)*.8+smoothstep(.475,.53,B*.55+e*.45)*.75,0.,.85));c=mix(c,c*vec3(.5,.45,.42),smoothstep(6.,1.5,wP.y+(B-.5)*3.)*.6);}c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.635,.69,B*.62+A*.38));} c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.74)+.006;}if(ty<7.){float B=texture2D(map,q*.19+.3).r;c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.50,.62,B*.6+A*.4));}}
else if(ty<14.5)c=vec3(.03,.038,.045);
else if(ty<15.5){fe=c*mix(.10,.55,smoothstep(.25,.5,max(c.g,c.b)));c*=.8;}
else{float A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r;float b=step(.5,fract((q.x+q.y)*1.15));c=mix(vec3(.022),vec3(.44,.255,.022),b)*(.6+.6*A);c=mix(c,vec3(.12,.11,.10),smoothstep(.60,.68,B*.6+A*.4)*.7);}`,x=d(0),m=d(1),M=[],T=(_,C,P,V=M)=>{_.index&&(_=_.toNonIndexed()),_.deleteAttribute("uv");let X=_.attributes.position.count,R=new Float32Array(X*4);u.set(C);for(let xe=0;xe<X;xe++)R.set([u.r,u.g,u.b,P],xe*4);return _.setAttribute("peint",new Ke(R,4)),V.push(_),_},g=(_,C,P,V,X,R,xe,Ce,_e)=>{let ge=new Tt(C-_,V-P,R-X);ge.translate((_+C)/2,(P+V)/2,(X+R)/2),T(ge,xe,Ce,_e)},N=(_,C,P,V,X,R,xe=.03,Ce)=>{let _e=new Ds(new Nr(_.map(ge=>new Pe(...ge))),{depth:P-C-2*xe,bevelEnabled:xe>0,bevelSize:xe,bevelThickness:xe,bevelOffset:-xe,bevelSegments:1,curveSegments:1});_e.rotateY(-Math.PI/2),_e.translate(P-xe,0,V),T(_e,X,R,Ce)},E=new Pt,p=new ie(0,1,0),b=(_,C,P,V,X,R=8,xe,Ce=P)=>{let _e=new ie(..._),ge=new ie(...C).sub(_e),Ae=ge.length(),Ee=new Qe(Ce,P,Ae,R,1);Ee.applyQuaternion(E.setFromUnitVectors(p,ge.normalize())),Ee.translate((_[0]+C[0])/2,(_[1]+C[1])/2,(_[2]+C[2])/2),T(Ee,V,X,xe)},D=(_,C,P,V,X=24)=>T(new pi(new In(_.map(R=>new ie(...R))),X,C,6),P,4,V);for(let _ of[13,15.6])b([-20.95,0,_],[-20.95,3.2,_],.05,"#6f7678",5);let I="#6d675c",K=-20.9,ae=(_,C,P)=>{let V=[[-.3,0],[-.3,.1],[-.15,.3],[-.09,.82],[.09,.82],[.15,.3],[.3,.1],[.3,0]],X=[];for(let xe=0;xe<7;xe++){let[Ce,_e]=V[xe],[ge,Ae]=V[xe+1];X.push(Ce,_e,_,Ce,_e,C,ge,Ae,C,Ce,_e,_,ge,Ae,C,ge,Ae,_)}for(let[xe,Ce]of[[_,1],[C,-1]])for(let _e=1;_e<7;_e++){let ge=[...V[0],xe],Ae=[...V[_e],xe],Ee=[...V[_e+1],xe];Ce>0?X.push(...ge,...Ae,...Ee):X.push(...ge,...Ee,...Ae)}let R=new st;R.setAttribute("position",new Ke(new Float32Array(X),3)),R.computeVertexNormals(),R.translate(P,0,0),T(R,I,17)};for(let _=1;_<33;_+=2.06)if(!(_>6.4&&_<12.4)&&(ae(_,_+1.98,K+l()*.05),a()<.45)){let C=_+1;g(K-.055,K+.055,.82,.845,C-.1,C+.1,"#3a3f42",5),g(K-.045,K+.045,.845,.915,C-.075,C+.075,"#a8890f",13),b([K,.915,C],[K,.935,C],.048,"#1d2023",5,14);let P=new Ft(.046,14,7,0,6.2832,0,1.5708);P.scale(1,1.25,1),P.translate(K,.935,C),T(P,"#b8640f",15)}{g(K-.22,K+.22,0,1.05,6.1-.22,6.1+.18,"#a8690f",13),g(K-.25,K+.25,1.05,1.12,6.1-.25,6.1+.21,"#1f2426",13);for(let C=0;C<13;C++)g(K-.04,K+.04,.9,1.02,6.1+.25+C*.48,6.1+.25+(C+1)*.48,C%2?"#9d978a":"#8a1c10",13);b([K,0,6.1+6.5],[K,.9,6.1+6.5],.035,"#2b3134",5)}let ne=[],ce=(_,C,P,V,X)=>ne.push([_,C,P,V,X,_]),B=()=>{let _=[],C=(P,V,X,R)=>{let xe=new Vn(P.map(Ce=>new Pe(...Ce)),R);xe.rotateZ(-Math.PI/2),T(xe,V,X,_)};C([[.6,-.5],[.9,-.5],[.97,-.42],[1,-.3],[1,-.08],[.965,-.06],[.965,.06],[1,.08],[1,.3],[.97,.42],[.9,.5],[.6,.5]],"#17181b",9,20),C([[0,.2],[.16,.2],[.2,.3],[.34,.3],[.4,.14],[.52,.2],[.6,.44],[.63,.5]].reverse(),"#85877f",5,18);for(let P of[1])for(let V=0;V<8;V++){let X=V/8*6.283,R=new Qe(.035,.035,.06,6);R.rotateZ(Math.PI/2),R.translate(P*.32,Math.cos(X)*.27,Math.sin(X)*.27),T(R,"#43474a",5,_)}return yt(_)},Z=["#234c6d","#7c2a1d","#a39c8b","#2e5646","#9a6a1f","#3d4348","#5d2c3f"],$=[],F=(_,C,P,V=1,X=0)=>{$.push([_,C,X]);let R=13.6,xe=C+R,Ce=1.26,_e=1.18,ge=3.96;g(_-Ce,_+Ce,_e+.02,ge-.06,C+.05,xe-.05,P,12),g(_-Ce-.02,_+Ce+.02,ge-.1,ge,C,xe,"#8c8a82",13),g(_-Ce-.02,_+Ce+.02,_e-.1,_e+.06,C,xe,"#4a4f52",13),g(_-Ce,_+Ce,_e,ge-.05,C-.03,C+.06,"#9b978c",13);for(let Ae of[-1,1])g(_+Ae*Ce-.05,_+Ae*Ce+.05,_e,ge,C-.02,C+.08,"#8c8a82",13);g(_-Ce,_+Ce,_e,ge-.05,xe-.06,xe+.03,"#99958a",13),g(_-.012,_+.012,_e+.05,ge-.1,xe+.03,xe+.035,"#17191b",5);for(let Ae of[-.85,-.35,.35,.85])b([_+Ae,_e+.05,xe+.05],[_+Ae,ge-.1,xe+.05],.018,"#6d7274",5,6);for(let Ae of[-.45,.45])g(_+Ae-.06,_+Ae+.06,.78,1.08,C+.3,xe-.2,"#2b3033",13);for(let Ae of[0,1,2])for(let Ee of[-1,1])ce(_+Ee*.98,.5,xe-1.7-Ae*1.32,.5,.4);if(V)for(let Ae of[-.8,.8])g(_+Ae-.06,_+Ae+.06,.05,1.08,C+3.3,C+3.42,"#6b7073",5),g(_+Ae-.16,_+Ae+.16,0,.06,C+3.2,C+3.52,"#4a4f52",5);for(let Ae of[-1,1])g(_+Ae*1.2-.02,_+Ae*1.2+.02,.48,.6,C+4.4,xe-5.2,"#8d918f",5),g(_+Ae*1.2-.02,_+Ae*1.2+.02,.76,.88,C+4.4,xe-5.2,"#8d918f",5);g(_-1.2,_+1.2,.45,.6,xe-.12,xe-.02,"#3a3f42",13);for(let Ae of[-1,1]){g(_+Ae*1-.2,_+Ae*1+.2,.64,.82,xe-.03,xe+.015,"#22262a",13),g(_+Ae*1.08-.09,_+Ae*1.08+.09,.67,.79,xe+.01,xe+.03,"#9c1a12",15),g(_+Ae*.9-.06,_+Ae*.9+.06,.67,.79,xe+.01,xe+.03,"#a8590f",15),g(_+Ae*.95-.3,_+Ae*.95+.3,.12,.62,xe-.52,xe-.5,"#15171a",9);for(let Ee of[0,1,2]){let De=xe-1.7-Ee*1.32;g(_+Ae*.98-.24,_+Ae*.98+.24,1.03,1.06,De-.56,De+.56,"#1d2023",9),g(_+Ae*.98-.24,_+Ae*.98+.24,.86,1.06,De+.55,De+.57,"#1d2023",9)}for(let Ee=0;Ee<7;Ee++)g(_+Ae*1.285-.004,_+Ae*1.285+.004,1.12,1.17,C+.5+Ee*1.9,C+1.5+Ee*1.9,"#9a8a3a",5);g(_+Ae*1.285-.006,_+Ae*1.285+.006,1,1.07,C+6,C+6.14,"#b8640f",15)}g(_-.27,_+.27,.68,.79,xe+.01,xe+.03,"#b3ac98",5);for(let Ae of[-1,1])for(let Ee=0;Ee<3;Ee++)g(_+Ae*(.72+Ee*.14)-.055,_+Ae*(.72+Ee*.14)+.055,1.22,1.72,xe+.032,xe+.036,Ee%2?"#a39d8f":"#8a1c10",13);for(let Ae of[-.85,-.35,.35,.85]){g(_+Ae-.05,_+Ae+.11,1.75,1.8,xe+.05,xe+.09,"#8a8f90",5);for(let Ee of[1.3,2.5,3.7])g(_+Ae-.045,_+Ae+.045,Ee-.04,Ee+.04,xe+.03,xe+.07,"#5d6264",5)}if(V)for(let Ae of[-1,1])N([[0,0],[.34,0],[.1,.24],[0,.24]],_+Ae*.98-.12,_+Ae*.98+.12,xe-1.14,"#a8690f",13,0)},Y=(_,C,P,V)=>N(_,C,P,V,"#000000",14,0),W=(_,C,P,V)=>{{let X=new Qe(.48,.52,.1,20);X.translate(_,1.06,C),T(X,"#202427",5)}if(V){let X=C-4;g(_-.5,_+.5,.52,.92,C-4.5,C+1.15,"#2b3033",13),N([[.1,.92],[0,1.05],[.02,1.62],[.16,2.86],[1.62,2.86],[1.7,1.62],[1.7,.92]],_-1.22,_+.12,X,P,13,.035),Y([[-.015,1.66],[.125,2.72],[.16,2.72],[.03,1.66]],_-1.12,_+.02,X),Y([[1.69,1.72],[1.64,2.66],[1.66,2.66],[1.71,1.72]],_-1.1,_+0,X);for(let R of[_-1.228,_+.113])Y([[.22,1.68],[.32,2.66],[.86,2.66],[.86,1.68]],R,R+.015,X),Y([[.94,1.68],[.94,2.66],[1.52,2.66],[1.56,1.68]],R,R+.015,X);g(_-1.28,_+.18,2.86,2.93,X-.06,X+1.76,"#b9b3a4",13),N([[0,.92],[0,1.42],[.18,1.62],[2,1.62],[2,.92]],_+.2,_+1.2,X-.35,P,13,.04);for(let R=0;R<6;R++)g(_+.34,_+1.06,1+R*.085,1.04+R*.085,X-.375,X-.34,"#191c1e",9);g(_-1.24,_+1.24,.5,.92,X-.62,X-.3,"#000000",16);for(let R of[-.95,.95]){let xe=new Qe(.11,.11,.06,14);xe.rotateX(Math.PI/2),xe.translate(_+R,1.06,X-.33),T(xe,"#e8d9b0",15)}{let R=new Qe(.08,.09,.17,12);R.translate(_-.5,3.02,X+.5),T(R,"#d8761a",15)}b([_+1,1.55,X+1.85],[_+1,3.2,X+1.85],.065,"#777b7b",5,12),b([_+1,3.2,X+1.85],[_+1,3.32,X+2],.065,"#3a3d3e",5,12);for(let R of[0,1,2])g(_-1.34,_-1.06,.4+R*.26,.43+R*.26,X+.95,X+1.5,"#3a4043",5);b([_-1.3,1.05,X+1.6],[_-1.3,2.5,X+1.55],.018,"#a8790f",13,6);for(let R of[-1,1])g(_+R*.95-.32,_+R*.95+.32,1.1,1.14,C-.62,C+.62,"#1d2023",9),ce(_+R*1,.52,C-3.35,.52,.34),ce(_+R*.93,.52,C,.52,.56)}else{let X=C-4.35;N([[.04,.6],[0,.95],[0,1.86],[.2,2.95],[.42,3.46],[2.15,3.52],[2.15,1.02],[1.52,1.02],[1.36,1.17],[.9,1.27],[.44,1.17],[.33,.95],[.33,.6]],_-1.24,_+1.24,X,P,13,.045),N([[.62,3.5],[1.8,3.99],[2.15,3.99],[2.15,3.5]],_-1.12,_+1.12,X,P,13,.04),Y([[-.02,1.94],[.17,2.9],[.21,2.9],[.03,1.94]],_-1.12,_+1.12,X),N([[.08,2.96],[-.1,2.9],[-.1,2.94],[.1,3.06]],_-1.16,_+1.16,X,"#1b1f22",13,0);for(let R of[_-1.248,_+1.233])Y([[.34,1.98],[.48,2.8],[1.3,2.8],[1.3,1.98]],R,R+.015,X);for(let R of[_-1.246,_+1.238]){for(let xe of[.3,1.4])g(R,R+.008,1.3,2.92,X+xe,X+xe+.018,"#120f0e",9);g(R-.012,R+.02,1.78,1.83,X+1.12,X+1.32,"#1b1f22",5)}g(_-.98,_+.98,1.02,1.72,X-.02,X+.02,"#15181a",9);for(let R=0;R<6;R++)g(_-.94,_+.94,1.06+R*.11,1.11+R*.11,X-.05,X+0,"#7b7f7d",5);g(_-1.25,_+1.25,.36,.96,X-.1,X+.24,"#24292c",13),g(_-.3,_+.3,.5,.62,X-.12,X-.09,"#b3ac98",5);for(let R of[-1,1]){g(_+R*.93-.24,_+R*.93+.24,.66,.88,X-.13,X-.09,"#ece0bd",15),g(_+R*1.18-.05,_+R*1.18+.05,.68,.86,X-.125,X-.085,"#b8641a",15),b([_+R*1.24,2.85,X+.28],[_+R*1.46,2.8,X+.1],.016,"#1b1f22",5,6),b([_+R*1.24,2.1,X+.25],[_+R*1.46,2.15,X+.1],.016,"#1b1f22",5,6),N([[0,2.08],[0,2.86],[.12,2.86],[.12,2.08]],_+R*1.46-.12,_+R*1.46+.12,X+.02,"#1b1f22",13,.03),g(_+R*1.1-.16,_+R*1.1+.16,.42,.46,X+1.45,X+1.95,"#555b5d",5),g(_+R*1.1-.16,_+R*1.1+.16,.72,.76,X+1.45,X+1.95,"#555b5d",5);{let xe=new Qe(.33,.33,1.15,18);xe.rotateX(Math.PI/2),xe.translate(_+R*.86,.72,C-1.45),T(xe,"#90938f",5)}g(_+R*.95-.32,_+R*.95+.32,1.1,1.14,C-.62,C+.62,"#1d2023",9),ce(_+R*1.02,.52,C-3.45,.52,.34),ce(_+R*.94,.52,C,.52,.58)}g(_-.45,_+.45,.55,.98,C-4,C+1.2,"#2b3033",13),b([_-.9,1,C-2],[_-.9,3.7,C-2],.075,"#8b8e8b",5,12)}};[[-27.2,0],[-31,1],[-34.8,2],[-42.4,3],[-46.2,4],[-50,5],[-57.6,6],[-61.4,1]].forEach(([_,C],P)=>F(_+l()*.12,17.2+l()*.5,Z[C],1,[0,2,3,5,6,7,1,4][P])),F(-38.6,15.4,Z[2],0,4),W(-38.6,16.6,"#a8690f",1),F(-44.4,1.9+3.2,Z[0],0,1),W(-44.4,6.3,"#8f2a1c",0),W(-54.2,11.5,"#a8690f",1);let se=(_,C,P,V,X="#8d8778")=>{let R=new xt(C-_,V-P);R.rotateX(-Math.PI/2),R.translate((_+C)/2,.014,(P+V)/2),T(R,X,1)};for(let _=0;_<11;_++)se(-25.35-_*3.8,-25.23-_*3.8,16.6,31.4);for(let _ of[-49.1,-39.7])for(let C=1.4;C<15;C+=2.6)se(_,_+.14,C,C+1.5,"#93680f");se(-50,-38.8,1,1.28,"#93680f");let Q=-44.4,oe=5.2,H=-.1,G=-25,ue=.95,ve=_=>ue*(H-_)/(H-G),z=(_,C,P,V,X,R,xe,Ce)=>{let _e=new Tt(1,1,1),ge=_e.attributes.position;for(let Ee=0;Ee<ge.count;Ee++){let De=ge.getZ(Ee)>0?V:P;ge.setXYZ(Ee,ge.getX(Ee)>0?C:_,ve(De)+(ge.getY(Ee)>0?R:X),De)}let Ae=_e.toNonIndexed();Ae.computeVertexNormals(),T(Ae,xe,Ce)},te="#41606a";g(Q-oe-1.6,Q+oe+1.6,-3.2,.02,-2.4,0,I,17),z(Q-oe,Q+oe,G,H-.3,-.16,.02,"#4a4d4c",13);for(let _=-1.2;_>G;_-=1.05)z(Q-oe+.25,Q+oe-.25,_-.05,_+.05,.02,.045,"#5d605e",5);for(let _ of[-1,1]){z(Q+_*oe-.28,Q+_*oe+.28,G,H-.5,-1,.62,te,13),z(Q+_*oe-.4,Q+_*oe+.4,G,H-.5,.58,.7,te,13),z(Q+_*oe-.4,Q+_*oe+.4,G,H-.5,-1.08,-.96,te,13);for(let C=-2;C>G;C-=2.1)z(Q+_*oe-.38,Q+_*oe+.38,C-.03,C+.03,-.96,.58,te,13);for(let C of[1.15,1.65])z(Q+_*oe-.025,Q+_*oe+.025,G,H-.5,C,C+.05,"#a8790f",13);for(let C=-.8;C>G;C-=2.1)z(Q+_*oe-.03,Q+_*oe+.03,C-.03,C+.03,.7,1.68,"#a8790f",13)}for(let _ of[-2.6,0,2.6])z(Q+_-.15,Q+_+.15,G,H-.5,-.8,-.16,"#2e474f",13);for(let _=0;_<9;_++){let C=Q-oe+.5+_*(oe*2-1)/9;z(C+.03,C+(oe*2-1)/9-.03,G-3.1,G-.05,-.1,0,"#000000",16)}{for(let V of[-1,1]){let X=Q+V*(oe+1.5);g(X-1.25,X+1.25,-3.4,1,-21.5-1.9,-21.5+1.9,I,17);for(let R of[-1.1,1.1])g(X-.32,X+.32,1,10.2,-21.5+R-.28,-21.5+R+.28,te,13),g(X-.5,X+.5,.98,1.12,-21.5+R-.45,-21.5+R+.45,"#33393c",13);for(let R=0;R<4;R++){let xe=1.3+R*2.2;b([X,xe,-21.5-1.1],[X,xe+2.1,-21.5+1.1],.07,te,13,8),g(X-.12,X+.12,xe+2.05,xe+2.22,-21.5-1.1,-21.5+1.1,te,13)}b([X-V*.75,ve(-21.5)+.6,-21.5],[X-V*.75,5.6,-21.5],.11,"#9aa0a1",5,12),b([X-V*.75,5.4,-21.5],[X-V*.75,10.2-.2,-21.5],.19,"#a8790f",13,12);{let R=new Qe(.13,.15,.26,12);R.translate(X,10.2+1.03,-21.5),T(R,"#c23015",15)}for(let R of[-1.1,1.1]){g(X-.335,X+.335,1.12,2.5,-21.5+R-.295,-21.5+R+.295,"#000000",16);for(let xe of[3.2,5.4,7.6])for(let Ce of[-.33,.325])g(X+Ce,X+Ce+.01,xe-.25,xe+.25,-21.5+R-.2,-21.5+R+.2,"#35535d",13);g(X-.55,X-.35,10.2-.5,10.2-.1,-21.5+R-.3,-21.5+R+.3,"#22272a",13),g(X-.54,X-.36,10.2-.53,10.2-.49,-21.5+R-.26,-21.5+R+.26,"#f0dcae",15)}for(let R=0;R<22;R++)g(X+V*.36,X+V*.4,1.2+R*.4,1.24+R*.4,-21.5+.9,-21.5+1.3,"#a8790f",13)}g(Q-oe-2.1,Q+oe+2.1,10.2,10.2+.85,-21.5-1.35,-21.5-.85,te,13),g(Q-oe-2.1,Q+oe+2.1,10.2,10.2+.85,-21.5+.85,-21.5+1.35,te,13),g(Q-oe-2.1,Q+oe+2.1,10.2+.85,10.2+.9,-21.5-1.4,-21.5+1.4,"#33464d",13);for(let V of[-1.35,1.35])for(let X of[.5,1])g(Q-oe-2.1,Q+oe+2.1,10.2+.9+X,10.2+.94+X,-21.5+V-.02,-21.5+V+.02,"#a8790f",13);for(let V=0;V<=9;V++)for(let X of[-1.35,1.35])g(Q-oe-2.1+V*1.6-.02,Q-oe-2.1+V*1.6+.02,10.2+.9,10.2+1.92,-21.5+X-.02,-21.5+X+.02,"#a8790f",13);let P=Q+oe+.3;g(P,P+2.3,10.2+.9,10.2+3.3,-21.5-1.1,-21.5+1.1,"#9a9586",13),g(P-.03,P+2.33,10.2+1.8,10.2+2.85,-21.5-1.13,-21.5+1.13,"#000000",14);for(let V of[P,P+1.1,P+2.24])for(let X of[-1.12,1.06])g(V-.03,V+.09,10.2+.9,10.2+3.3,-21.5+X,-21.5+X+.07,"#9a9586",13);g(P-.15,P+2.45,10.2+3.3,10.2+3.42,-21.5-1.25,-21.5+1.25,"#33464d",13)}for(let _ of[-9,-20,-31]){let C=Q+oe+9.5;for(let[V,X]of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]])b([C+V,-3.4,_+X],[C+V*.8,.4,_+X*.8],.34,"#33302c",5,14);g(C-1.6,C+1.6,.3,1.35,_-1.6,_+1.6,I,17);for(let V of[-.8,.8]){let X=new Qe(.42,.6,.7,16);X.rotateZ(Math.PI/2),X.translate(C-1.95,.2,_+V),T(X,"#15161a",9)}g(C-2.45,C-2.3,-1,1.5,_-1.4,_+1.4,"#1b1d20",9);let P=new Vn([[0,0],[.34,0],[.34,.05],[.2,.1],[.18,.45],[.28,.52],[.28,.62],[0,.68]].map(V=>new Pe(...V)),16);P.translate(C,1.35,_),T(P,"#a8790f",13),b([C+1.3,1.35,_+1.3],[C+1.3,3.1,_+1.3],.05,"#8a8f90",5),g(C+1.2,C+1.4,3.05,3.25,_+1.2,_+1.4,"#2f7d52",15)}for(let[_,C]of[[-.3,-7.4],[-10.6,-18.4],[-21.6,-29.4]]){let P=Q+oe+9.9;g(P-.45,P+.45,1.22,1.34,C,_,"#4a4f52",5);for(let V of[-.45,.45]){for(let R of[.5,1])g(P+V-.018,P+V+.018,1.34+R,1.37+R,C,_,"#a8790f",13);let X=Math.ceil((_-C)/1.3);for(let R=0;R<=X;R++){let xe=C+(_-C)*R/X;g(P+V-.022,P+V+.022,1.3,2.37,xe-.022,xe+.022,"#a8790f",13)}g(P+V-.012,P+V+.012,1.34,1.46,C,_,"#a8790f",13)}for(let V=C+.3;V<_;V+=.42)g(P-.44,P+.44,1.34,1.352,V,V+.05,"#6b7073",5);g(P-.36,P-.24,.98,1.22,C,_,"#3b4246",13),g(P+.24,P+.36,.98,1.22,C,_,"#3b4246",13)}g(Q+oe+9.4,Q+oe+10.4,0,1.3,-.6,.3,I,17);let le=(_,C)=>{g(_-.19,_+.19,0,.03,C-.19,C+.19,"#1b1d20",9);let P=new Qe(.035,.14,.62,14);P.translate(_,.34,C),T(P,"#b03d12",13);let V=new Qe(.078,.103,.14,14);V.translate(_,.4,C),T(V,"#b8b2a4",13)};for(let[_,C]of[[-50.6,1.2],[-38.2,1.2],[-50.6,4.6],[-38.4,7.4],[-50.6,8.2],[-38.4,11.2],[-24.2,2.2],[-25.8,2.3],[-27.6,2.2]])le(_,C);let w=(_,C)=>{let P=new st;P.setAttribute("position",new Ke(new Float32Array([-.09,0,0,.09,0,0,.09,0,-2.2,-.09,0,0,.09,0,-2.2,-.09,0,-2.2,-.42,0,-2.1,.42,0,-2.1,0,0,-3.3]),3)),P.computeVertexNormals(),P.translate(_,.016,C),T(P,"#9a9484",1)};w(-47.2,15.4),w(-41.6,15.4),se(-49,-39.8,15.9,16.15,"#9a9484"),g(-330,-92,-3.2,0,-.05,70,I,17),[[-150,"#2c4f66"],[-188,"#8a3524"],[-232,"#2c4f66"]].forEach(([_,C],P)=>{let V=(X,R,xe,Ce,_e=1.1)=>b([_+X,xe,R],[_+X,Ce,R],_e*.6,C,13,4);for(let X of[-9,9])V(X,4,0,40),V(X,26,0,36),b([_+X,36,4],[_+X,36,26],.55,C,13,4),b([_+X,14,4],[_+X,14,26],.6,C,13,4),b([_+X,14,26],[_+X,36,4],.35,C,13,4),b([_+X*.35,58,8],[_+X,40,4],.5,C,13,4),b([_+X*.35,58,8],[_+X,36,26],.45,C,13,4);for(let X of[14,40])b([_-9,X,4],[_+9,X,4],.6,C,13,4);b([_-9,36,26],[_+9,36,26],.55,C,13,4);for(let X of[-2.6,2.6]){b([_+X,38,2],[_+X,39,46],.75,C,13,4);let R=P===1?.12:1.28,xe=42;b([_+X,38,2],[_+X,38+Math.sin(R)*xe,2-Math.cos(R)*xe],.7,C,13,4);for(let Ce=1;Ce<7;Ce++){let _e=Ce/7*xe;X>0&&b([_-2.6,38+Math.sin(R)*_e,2-Math.cos(R)*_e],[_+2.6,38+Math.sin(R)*_e,2-Math.cos(R)*_e],.3,C,13,4)}b([_+X,58,8],[_+X,38+Math.sin(R)*xe*.72,2-Math.cos(R)*xe*.72],.16,C,13,4)}g(_-3.5,_+3.5,39.5,44,32,42,"#a39d8d",13);{let X=new Qe(.5,.5,.8,8);X.translate(_,58.8,8),T(X,"#d03018",15)}});for(let[_,C]of[[-36.7,33],[-59.5,14.5]]){b([_,0,C],[_,15.5,C],.2,"#6f7678",5,10,void 0,.09),g(_-1.3,_+1.3,15.3,15.45,C-.06,C+.06,"#4a4f52",5);for(let P of[-1.1,-.4,.4,1.1])g(_+P-.24,_+P+.24,15,15.3,C-.3,C-.06,"#2b3033",13),g(_+P-.2,_+P+.2,14.97,15.03,C-.28,C-.08,"#f0dcae",15)}{g(-36.5-1.2,-36.5+1.2,0,.2,4.2-1.2,4.2+1.2,I,17),g(-36.5-1.1,-36.5+1.1,.2,2.7,4.2-1.1,4.2+1.1,"#8f8a7c",13),g(-36.5-1.12,-36.5+1.12,1.25,2.25,4.2-1.12,4.2+1.12,"#000000",14);for(let P of[-1.1,1])for(let V of[-1.1,1])g(-36.5+P-.03,-36.5+P+.13,.2,2.7,4.2+V-.03,4.2+V+.13,"#8f8a7c",13);g(-36.5-1.3,-36.5+1.3,2.7,2.84,4.2-1.3,4.2+1.3,"#1c4a5c",13)}{let _=[];for(let C=0;C<2;C++)for(let P=0;P<3;P++){let V=6.9+P*12.7,X=[[3,2,3],[3,3,3]][C][P];for(let R=0;R<X;R++)_.push([-68.5-C*2.62+l()*.04,R*2.602,V+l()*.05,Math.PI/2])}for(let C=0;C<2;C++)for(let P=0;P<2+C;P++)_.push([-71.2-C*.02,P*2.602,0+C*0,Math.PI/2]);o.add(s(_.filter(C=>C[2]>1)))}let k=_=>{let[C,P,V]=Bi,X=Math.hypot(P[0]-C[0],P[1]-C[1]),R=Math.hypot(V[0]-P[0],V[1]-P[1]),xe=_*(X+R);return xe<X?[C[0]+(P[0]-C[0])*xe/X,C[1]+(P[1]-C[1])*xe/X,Math.atan2(P[0]-C[0],P[1]-C[1])]:[P[0]+(V[0]-P[0])*(xe-X)/R,P[1]+(V[1]-P[1])*(xe-X)/R,Math.atan2(V[0]-P[0],V[1]-P[1])]},J=43+43.6;for(let _=0;_<22;_++){let[C,P,V]=k((_+.5)/22),X=J/22+.5,R=(xe,Ce,_e,ge,Ae,Ee)=>{let De=new Tt(Ce-xe,ge-_e,X);De.translate((xe+Ce)/2,(_e+ge)/2,0),De.rotateY(V),De.translate(C,l()*.012,P),T(De,Ae,Ee)};R(-1.5,1.5,-3,.92,"#7d7362",1),R(.95,1.55,.92,1.75,"#8b806d",2),R(.88,1.62,1.75,1.9,"#968a74",1)}{let _=[0,1].map(P=>{let V=new kn(1,1),X=V.attributes.position;for(let R=0;R<X.count;R++){let xe=X.getX(R),Ce=X.getY(R),_e=X.getZ(R),ge=Math.max(Math.abs(xe),Math.abs(Ce),Math.abs(_e)),Ae=.55,Ee=.86+.24*Math.abs(Math.sin(Math.round(xe*50)*.37+Math.round(Ce*50)*.71+Math.round(_e*50)*.53+P*2));X.setXYZ(R,xe*(1-Ae+Ae/ge)*Ee,Ce*(1-Ae+Ae/ge)*Ee,_e*(1-Ae+Ae/ge)*Ee)}return V.computeVertexNormals(),V}),C=[[],[]];for(let P=0;P<300;P++){let V=a(),[X,R,xe]=k(V),Ce=a()<.5?1:-1,_e=a(),ge=Ce*(1.9+_e*3.1),Ae=.85+a()*.8,Ee=.55-_e*2.1+l()*.18;C[P%2].push([X+Math.cos(xe)*ge,Ee,R-Math.sin(xe)*ge,Ae])}for(let P=0;P<46;P++){let V=P/46*6.283*1,X=4.3+a()*2.2;C[P%2].push([Bi[2][0]+Math.cos(V)*X,.35-(X-4.3)*.75,Bi[2][1]+Math.sin(V)*X,.8+a()*.6])}_.forEach((P,V)=>{let X=P;X.deleteAttribute("uv");let R=X.attributes.position.count,xe=new Float32Array(R*4);u.set("#9a8f7c");for(let ge=0;ge<R;ge++)xe.set([u.r,u.g,u.b,0],ge*4);X.setAttribute("peint",new Ke(xe,4));let Ce=new vn(X,m,C[V].length),_e=new ot;C[V].forEach(([ge,Ae,Ee,De],S)=>{_e.compose(new ie(ge,Ae,Ee),new Pt().setFromEuler(new Pn(a()*6,a()*6,a()*6)),new ie(De*(1+.3*l()),De*(.75+.25*a()),De*(1+.3*l()))),Ce.setMatrixAt(S,_e)}),Ce.computeBoundingSphere(),o.add(Ce)})}{let[_,C]=Bi[2];{let P=new Qe(3.4,3.9,4.3,24);P.translate(_,-.95,C),T(P,I,17)}for(let P of[-.55,.55])for(let V of[-.55,.55])b([_+P*1.35,1.2,C+V*1.35],[_+P*.6,8.2,C+V*.6],.055,"#2c6b4a",13,8);for(let P=0;P<6;P++){let V=1.3+P*1.16,X=.72-P*.066,R=X-.066;for(let[xe,Ce,_e,ge]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])b([_+xe*X,V,C+Ce*X],[_+_e*R,V+1.16,C+ge*R],.028,"#2c6b4a",13,5),b([_+xe*X,V,C+Ce*X],[_+_e*X,V,C+ge*X],.028,"#2c6b4a",13,5)}g(_-.9,_+.9,8.15,8.25,C-.9,C+.9,"#2b3134",13);for(let P of[.5,1])for(let V of[-.88,.88])g(_-.9,_+.9,8.25+P,8.29+P,C+V-.02,C+V+.02,"#2c6b4a",13),g(_+V-.02,_+V+.02,8.25+P,8.29+P,C-.9,C+.9,"#2c6b4a",13);{let P=new Qe(.24,.24,.55,14);P.translate(_,8.75,C),T(P,"#3fd084",15)}{let P=new Qe(.05,.32,.22,14);P.translate(_,9.15,C),T(P,"#2b3134",13)}}{let _=B(),C=new vn(_,x,ne.length),P=new ot;ne.forEach(([V,X,R,xe,Ce],_e)=>{P.compose(new ie(V,X,R),new Pt().setFromAxisAngle(new ie(1,0,0),a()*6),new ie(Ce,xe,xe)),C.setMatrixAt(_e,P)}),C.computeBoundingSphere(),C.castShadow=C.receiveShadow=!0,o.add(C)}let L=[0,1].map(_=>{let C=new Ye(yt(M.filter(P=>{let V=P.attributes.peint.array[3];return(V<4.5||V>16.5)==!!_})),_?m:x);return C.castShadow=C.receiveShadow=!0,o.add(C),C});try{await document.fonts.load("700 40px Oswald")}catch{}{let _=[["GAL\xC8RE & CO","On rame pour vous","#e9dfc6","#d9912c","rame"],["FADA EXPRESS","Livr\xE9 un jour, c\u2019est promis","#f0e3c2","#d9912c","soleil"],["TRANS\u2019PIRE","Sans clim depuis 1974","#f1e4cc","#e2b23c","goutte"],["SIESTE & FILS","On livre apr\xE8s la sieste","#274a63","#a8351f","lune"],["PEUCH\xC8RE","Logistique. On fait ce qu\u2019on peut","#7c2a1d","#274a63","coeur"],["DEMAIN","SANS FAUTE. Depuis toujours","#ece2cc","#d9a63c","horloge"],["CARTON PLEIN","Fragile. Enfin, avant","#2b2118","#f0e3c2","carton"],["PAUM\xC9","Transports. On arrive, on cherche","#ece2cc","#d9912c","fleche"]],C=document.createElement("canvas");C.width=2048,C.height=1536;let P=C.getContext("2d");P.textBaseline="middle";let V=(Ae,Ee,De,S,y,ee)=>{P.save(),P.translate(Ee,De),P.scale(S/50,S/50),P.fillStyle=P.strokeStyle=y,P.lineWidth=9,P.lineCap=P.lineJoin="round";let pe=Me=>{P.beginPath(),Me.forEach((be,me)=>me?P.lineTo(...be):P.moveTo(...be))},de=(Me,be,me,Se=0,Ne=7)=>{P.beginPath(),P.arc(Me,be,me,Se,Ne)};if(Ae==="rame")for(let Me of[-1,1])pe([[Me*40,-44],[-Me*22,24]]),P.stroke(),P.save(),P.translate(-Me*30,34),P.rotate(Me*.74),P.beginPath(),P.ellipse(0,0,11,21,0,0,7),P.fill(),P.restore();else if(Ae==="soleil"){de(0,0,23),P.fill();for(let Me=0;Me<10;Me++){let be=Me*.6283;pe([[Math.cos(be)*33,Math.sin(be)*33],[Math.cos(be)*46,Math.sin(be)*46]]),P.stroke()}}else if(Ae==="goutte")for(let[Me,be,me]of[[-14,4,1],[26,-18,.55]])P.beginPath(),P.moveTo(Me,be-44*me),P.bezierCurveTo(Me+10*me,be-14*me,Me+28*me,be,Me+28*me,be+14*me),P.arc(Me,be+14*me,28*me,0,Math.PI),P.bezierCurveTo(Me-28*me,be,Me-10*me,be-14*me,Me,be-44*me),P.fill();else Ae==="lune"?(P.beginPath(),P.arc(-6,4,40,.5,5.2),P.quadraticCurveTo(-22,8,29,23),P.fill(),P.font="700 34px Oswald",P.textAlign="center",P.fillText("z",20,-4),P.font="700 24px Oswald",P.fillText("z",40,-28)):Ae==="coeur"?(P.beginPath(),P.moveTo(0,42),P.bezierCurveTo(-70,-4,-34,-58,0,-22),P.bezierCurveTo(34,-58,70,-4,0,42),P.fill()):Ae==="horloge"?(de(0,0,40),P.stroke(),pe([[0,-24],[0,0],[18,12]]),P.stroke()):Ae==="carton"?(P.lineWidth=8,pe([[-38,-16],[0,-32],[38,-16],[38,26],[0,42],[-38,26],[-38,-16],[0,0],[38,-16]]),P.stroke(),pe([[0,0],[0,42]]),P.stroke()):(pe([[-40,26],[-40,-4],[14,-4],[14,-34],[-14,-34],[-14,34],[36,34]]),P.stroke(),pe([[22,18],[40,34],[22,48]]),P.stroke());P.restore()},X=(Ae,Ee,De,S,y,ee,pe="left")=>{P.fillStyle=ee,P.letterSpacing=S>60?"5px":"2px",P.font=`700 ${S}px Oswald`;let de=P.measureText(Ae).width;de>y&&(P.font=`700 ${Math.floor(S*y/de)}px Oswald`),P.textAlign=pe,P.fillText(Ae,Ee,De)};_.forEach(([Ae,Ee,De,S,y],ee)=>{let pe=ee%2*1024,de=(ee>>1)*256;V(y,pe+118,de+122,84,S),X(Ae,pe+236,de+98,148,760,De),P.fillStyle=S,P.fillRect(pe+238,de+181,70,8),X(Ee,pe+326,de+187,46,670,De);let Me=ee%4*512,be=1024+(ee>>2)*256;V(y,Me+256,be+72,60,["#b0591a","#b86a10","#9c6a10","#a8351f","#a8351f","#9c6a10","#6d4a22","#b0591a"][ee]),X(Ae,Me+256,be+184,96,470,"#1d2f3d","center")}),P.globalCompositeOperation="destination-out";for(let Ae=0;Ae<1500;Ae++)P.globalAlpha=a()*.42,P.fillRect(a()*2048,a()*1536,1+a()*6,14+a()*70);P.globalAlpha=.22;for(let Ae=0;Ae<2048;Ae+=69)P.fillRect(Ae,0,5,1024);let R=new pn(C);R.colorSpace=wt,R.anisotropy=4;let xe=[],Ce=(Ae,Ee,De,S,y,ee,pe,de)=>{let Me=new xt(y,ee),be=Me.attributes.uv,[me,Se,Ne,ze]=de?[Ae%4*.25,1-(1024+(Ae>>2)*256+256)/1536,.25,1/6]:[Ae%2*.5,1-((Ae>>1)*256+256)/1536,.5,1/6];for(let re=0;re<4;re++)be.setXY(re,me+be.getX(re)*Ne,Se+be.getY(re)*ze);Me.rotateY(pe),Me.translate(Ee,De,S),xe.push(Me)};for(let[Ae,Ee,De]of $)Ce(De,Ae+1.286,2.62,Ee+6.8,9.2,2.3,Math.PI/2),Ce(De,Ae,2.55,Ee-.045,2.3,1.15,Math.PI,1);let _e=new tn({map:R,transparent:!0,depthWrite:!1,color:"#b4b4b4",polygonOffset:!0,polygonOffsetFactor:-2});_e.onBeforeCompile=Ae=>i(Ae,e);let ge=new Ye(yt(xe),_e);ge.receiveShadow=!0,ge.renderOrder=3,o.add(ge)}let q=(_,C,P,V,X,R,xe)=>{let Ce=document.createElement("canvas");Ce.width=1024,Ce.height=Math.round(1024*C/_);let _e=Ce.getContext("2d");_e.scale(1.6,1.6),xe(_e,640,Ce.height/1.6);let ge=new pn(Ce);ge.colorSpace=wt,ge.anisotropy=4;let Ae=new tn({map:ge,color:"#c4c4c4",alphaTest:.5});Ae.onBeforeCompile=De=>i(De,e);let Ee=new Ye(new xt(_,C),Ae);Ee.position.set(P,V,X),Ee.rotation.y=R,Ee.receiveShadow=!0,o.add(Ee)},O=(_,C,P,V,X,R,xe="center")=>{_.fillStyle=R,_.font=`700 ${X}px Oswald`,_.letterSpacing="3px",_.textAlign=xe,_.textBaseline="middle",_.fillText(C,P,V)};q(3.2,1.3,-20.86,2.55,14.3,Math.PI/2,(_,C,P)=>{_.fillStyle="#2b6285",_.fillRect(0,0,C,P),_.strokeStyle="#d8d2c0",_.lineWidth=7,_.strokeRect(12,12,C-24,P-24),O(_,"TERMINAL RO-RO",C/2,P*.37,78,"#e6dfcc"),O(_,"ACC\xC8S R\xC9SERV\xC9 AUX CHAUFFEURS",C/2,P*.72,33,"#e6dfcc")}),q(3,.9,Q,10.43,-20.1,0,(_,C,P)=>{_.fillStyle="#b7a13a",_.fillRect(0,0,C,P),_.strokeStyle="#1b1d1f",_.lineWidth=12,_.strokeRect(10,10,C-20,P-20),O(_,"RAMPE 2",C/2,P*.54,128,"#1b1d1f")}),q(.62,.62,-20.84,1.28,9.4,Math.PI/2,(_,C,P)=>{_.fillStyle="#d8d2c0",_.beginPath(),_.arc(C/2,P/2,C*.49,0,7),_.fill(),_.fillStyle="#8a1c10",_.beginPath(),_.arc(C/2,P/2,C*.46,0,7),_.fill(),_.fillStyle="#d8d2c0",_.fillRect(C*.18,P*.42,C*.64,P*.16)});let j=new qt({color:new qe(.25,1,.55),transparent:!0,depthWrite:!1,blending:gi,toneMapped:!1,fog:!1});j.onBeforeCompile=_=>{_.uniforms.lu=kf,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;uniform float lu;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=lu*(.55*pow(1.-r,3.)+.9*exp(-r*r*120.));")};let he=new Ye(new xt(6,6),j);return he.position.set(Bi[2][0],8.75,Bi[2][1]),he.renderOrder=17,o.add(he),o.userData.allege=()=>L.forEach(_=>$r(_)),o.userData.outils={L:M,met:T,bo:g,tige:b,M:x,MP:m,tracteur:W,ROUES:ne,formeRoue:B,profil:ae},o.userData.vit=(_,C)=>{he.quaternion.copy(C.quaternion);let P=_%4/4;kf.value=.22+1.1*Math.exp(-Math.pow((P-.5)*9,2))},o}var sr=new URLSearchParams(location.search),Si=i=>document.getElementById(i),jr=Si("vue"),Rt=new ac({canvas:jr,antialias:!0,powerPreference:"high-performance"});Rt.toneMapping=Bs;Rt.toneMappingExposure=1.42;var $t=new ui,Tn=new fn(62,1,.05,900),or=new ie(-.4,.15,-.9).normalize(),un=new Fs("#ffb878",4.4);un.position.copy(or).multiplyScalar(50);$t.add(un,un.target);$t.environmentIntensity=.8;$t.fog=new gs("#caa081",.0052);$t.fog.color.setRGB(.66,.55,.435);var yx=new kt,Qr=(i,e,t)=>new Promise((n,r)=>yx.load("quai/"+i+".webp?v=3",s=>{s.colorSpace=e?wt:Nt,s.wrapS=s.wrapT=t,s.anisotropy=Math.min(i==="sol"?8:i[0]==="g"?2:4,Rt.capabilities.getMaxAnisotropy()),n(s)},0,r)),Xf={value:new ie(.5,.5,.5)},Ut=null,Nn=null;async function Mx(){Ut=await Sf(Rt,or,"quai/nuages.webp?v=1"),$t.add(Ut.voute);let i=performance.now(),e=0;for(;!Ut.carreau();)(++e%6===0||performance.now()-i>24)&&(await new Promise(n=>requestAnimationFrame(n)),i=performance.now());Zf(),Nn=await wf("quai/vagues.webp?v=1",or,Ut,Jl[sr.get("mer")]?sr.get("mer"):"clapot"),$t.add(Nn.mer),await Sx()}var gn=null,Yf={value:0};async function Sx(){let i=[0,1,2,3,4,5].map(()=>new ie),e=new Uint16Array(2560*4),t=16;for(let m=0;m<t;m++){let M=(m+.5)/t,T=M*M*Math.PI/2,g=Math.cos(T)*M*Math.PI/t*2*Math.PI/160;Rt.readRenderTargetPixels(Ut.cible,0,Math.floor(M*896),2560,1,e);for(let N=0;N<2560;N+=16){let E=(N/2560-.5)*2*Math.PI,p=[Math.sin(E)*Math.cos(T),0,Math.sin(T),0,-Math.cos(E)*Math.cos(T),0],b=[0,1,2].map(D=>Di.fromHalfFloat(e[N*4+D])*g);p[1]=-p[0],p[5]=-p[4];for(let D=0;D<6;D++)p[D]>0&&(i[D].x+=b[0]*p[D],i[D].y+=b[1]*p[D],i[D].z+=b[2]*p[D])}}let n=new ie(.17,.135,.105);for(let m of[0,1,4,5])i[m].addScaledVector(n,Math.PI/2);i[3].addScaledVector(n,Math.PI);for(let m of i)m.multiplyScalar(1.02);gn=await Cf(Rt,or,{coque:sr.get("coque"),cube:i}),Rt.shadowMap.enabled=!0,Rt.shadowMap.type=$i,Rt.shadowMap.autoUpdate=!1,Rt.shadowMap.needsUpdate=!0;let r=new ie(24,3,0);un.target.position.copy(r),un.position.copy(r).addScaledVector(or,140),un.updateMatrixWorld(),un.target.updateMatrixWorld();let s=new ot().lookAt(un.position,r,new ie(0,1,0)).setPosition(un.position).invert(),o=new ie(1e9,1e9,1e9),c=o.clone().negate(),a=new ie;for(let m of[[-13,75,-1.5,22,-18,1],[rr?-64:-24,46,0,5,0,35]])for(let M=0;M<8;M++)a.set(m[M&1],m[2+(M>>1&1)],m[4+(M>>2)]).applyMatrix4(s),o.min(a),c.max(a);let l=un.shadow.camera;l.left=o.x,l.right=c.x,l.bottom=o.y,l.top=c.y,l.near=-c.z-5,l.far=-o.z+5,l.updateProjectionMatrix(),un.shadow.mapSize.set(2048,1024),un.shadow.bias=-6e-4,un.shadow.normalBias=.05,un.shadow.radius=2.2,un.castShadow=!0,$t.traverse(m=>{m.isMesh&&m.material.isMeshStandardMaterial&&(m.receiveShadow=!0)});let u=new ui,f=new en({side:Xt,depthWrite:!1,vertexShader:Ut.dome.vertexShader,fragmentShader:Ut.dome.fragmentShader,defines:{SANS_SOLEIL:1},uniforms:{a:{value:Ut.carte},b:{value:Ut.carte},f:{value:1},s:{value:or}}}),h=new Ye(Ut.voute.geometry,f);u.add(h);let d=new Ye(new xt(900,900).rotateX(-Math.PI/2).translate(0,-2,0),new qt({color:new qe().setRGB(.17,.135,.105)}));u.add(d);let v=Rt.toneMapping;Rt.toneMapping=0;let A=new tr(Rt),x=A.fromScene(u,0,.1,900,{size:128}).texture;gn.vitres.material.envMap=x,gn.vitres.material.envMapIntensity=1.25,$t.add(gn.G),Yf.value=1,Nn&&(Nn.m.uniforms.bat.value=1),Rt.toneMapping=v,A.dispose();{let m=await Qr("grain_b",0,jt),M=sr.get("fond")||"g";M>"f"?yi.add(await Of({mat:ir,cube:i,brume:Mi,grain:m})):yi.add(await Pf(M==="b"?"b":"a",{leger:_i,cube:i,pieces:gn.pieces.material,brume:Mi,grain:m,sansCloture:M>"b",sansRoute:M>"c",sansPins:M>"d",sansVille:M>"e"})),M>"e"&&yi.add(await Bf({mat:ir,cube:i,brume:Mi,grain:m})),M>"d"&&yi.add(await Uf({mat:ir,leger:_i,cube:i,brume:Mi,grain:m,temps:Oi})),M>"c"&&yi.add(await Nf({leger:_i,cube:i,brume:Mi,usure:gn.cq,grain:m})),M>"b"&&yi.add(await If({leger:_i,cube:i,usure:gn.cq,grain:m})),$t.add(yi),yi.add(await zf({mat:ir,cube:i,brume:Mi,grain:m})),rr&&(bi=await Vf({mat:ir,cube:i,brume:Mi,grain:m,temps:Oi,pile:gn.pile}),$t.add(bi),sr.has("sans")||(es=await Gf({mat:ir,cube:i,temps:Oi,pile:gn.pile,outils:bi.userData.outils}),$t.add(es)),Nn&&(Nn.m.uniforms.gau.value=1,Nn.m.uniforms.dig.value.forEach((T,g)=>T.set(...Bi[g])))),Rt.shadowMap.needsUpdate=!0}}function Zf(){let i=new ui,e=new en({side:Xt,depthWrite:!1,vertexShader:Ut.dome.vertexShader,fragmentShader:Ut.dome.fragmentShader,uniforms:{a:{},b:{},f:{value:1},s:{value:or}}});e.defines={SANS_SOLEIL:1},e.uniforms.a.value=e.uniforms.b.value=Ut.carte;let t=new Ye(Ut.voute.geometry,e);i.add(t);let n=Rt.toneMapping;Rt.toneMapping=0;let r=new tr(Rt),s=r.fromScene(i,0,.1,900,{size:512});Rt.toneMapping=n,$t.environment=s.texture,r.dispose();let o=new ie,c=new Uint16Array(2560*4),a=10;for(let l=0;l<a;l++){let u=(l+.5)/a,f=u*u*Math.PI/2,h=Math.sin(f)*Math.cos(f)*u*Math.PI/a*2*Math.PI/160;Rt.readRenderTargetPixels(Ut.cible,0,Math.floor(u*896),2560,1,c);for(let d=0;d<2560;d+=16)o.x+=Di.fromHalfFloat(c[d*4])*h,o.y+=Di.fromHalfFloat(c[d*4+1])*h,o.z+=Di.fromHalfFloat(c[d*4+2])*h}Xf.value.copy(o).multiplyScalar($t.environmentIntensity),window.__irr=o}var bx={get value(){return Ut?Ut.dome.uniforms.a.value:null}},wx={get value(){return Ut?Ut.dome.uniforms.b.value:null}},Ax={get value(){return Ut?Ut.dome.uniforms.f.value:0}},Mi=(i,e=42e3,t=25)=>{Object.assign(i.uniforms,{ca:bx,cb:wx,cf:Ax}),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D ca,cb;uniform float cf;`).replace("#include <tonemapping_fragment>",`{float D=length(vViewPosition)-${t.toFixed(1)};if(D>0.){vec3 v=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,.05);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(texture2D(ca,u),texture2D(cb,u),cf).rgb,1.-exp(-D*D/${e.toFixed(1)}));}}
#include <tonemapping_fragment>`).replace("#include <fog_fragment>","")},rr=!sr.has("sans"),bi=null,es=null,Ql=(sr.get("fond")||"g")>"c"?33.76:1500;async function Tx(){let[i,e,t,n,r]=await Promise.all([Qr("sol",1,Wt),Qr("relief",0,Wt),Qr("masque",0,Wt),Qr("grain_b",0,jt),Qr("grain_c",0,jt)]),s=rr?new xt(1592,Ql):new xt(3e3,Ql);s.rotateX(-Math.PI/2),s.translate(rr?704:0,0,Ql/2);let o=s.attributes.uv,c=s.attributes.position;for(let x=0;x<c.count;x++)o.setXY(x,(c.getX(x)+20)/40,1-c.getZ(x)/33);let a=new _t({map:i,roughness:.9,metalness:0});a.onBeforeCompile=x=>{Object.assign(x.uniforms,{tR:{value:e},tM:{value:t},tB:{value:n},tC:{value:r},tps:Oi,uIrr:Xf,uBat:Yf}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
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
float oc=mix(1.,smoothstep(.0,.55,G.r+.12),.55*pl*pres);diffuseColor.rgb=c*mix(.72,1.,oc);}`).replace("#include <lights_fragment_maps>","float cac=cache_(wP);irradiance+=uIrr*cac;if(roughnessFactor<.62)radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);else radiance+=uIrr*.36*cac;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rg_;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nW,0.)).xyz);"),Mi(x)};{let x=new Ye(s,a);x.renderOrder=7,$t.add(x)}let l=[],u=[],f=[],h=[[0,0],[-.018,-.006],[-.034,-.022],[-.04,-.05],[-.04,-3]];for(let x=0;x<=1;x++)for(let[m,M]of h)l.push(x?1500:rr?-92:-1500,M,m),f.push(((x?1500:rr?-92:-1500)+20)/40,1-Math.min(1.1,.02-M*.5)/33);let d=h.length;for(let x=0;x<d-1;x++)u.push(x,x+1,d+x,d+x,x+1,d+x+1);let v=new st;v.setAttribute("position",new Ke(new Float32Array(l),3)),v.setAttribute("uv",new Ke(new Float32Array(f),2)),v.setIndex(u),v.computeVertexNormals();let A=new _t({map:i,roughness:.85,side:2});A.onBeforeCompile=x=>Mi(x),$t.add(new Ye(v,A))}var Oi={value:0},bt={x:0,z:28,a:0,b:-.16,vx:0,vz:0},ts={},Hf=0,mc=Si("manche"),Jf=Si("bout");function Ex(i,e){ts[i.pointerId]=e}jr.addEventListener("pointerdown",i=>{jr.setPointerCapture(i.pointerId);let e=i.clientX<innerWidth*.5&&!Object.values(ts).some(t=>t.g);Ex(i,{g:e,x0:i.clientX,y0:i.clientY,x:i.clientX,y:i.clientY}),e&&(mc.style.left=i.clientX-58+"px",mc.style.top=i.clientY-58+"px",mc.classList.add("on")),Si("mot").classList.remove("on")});jr.addEventListener("pointermove",i=>{let e=ts[i.pointerId];if(e&&(e.g||(bt.a-=(i.clientX-e.x)*.0052,bt.b=Math.max(-1.35,Math.min(.55,bt.b-(i.clientY-e.y)*.0045))),e.x=i.clientX,e.y=i.clientY,e.g)){let t=e.x-e.x0,n=e.y-e.y0,r=Math.hypot(t,n),s=Math.min(1,46/(r||1));Jf.style.transform=`translate(${t*s}px,${n*s}px)`}});var Kf=i=>{let e=ts[i.pointerId];e&&e.g&&(mc.classList.remove("on"),Jf.style.transform=""),delete ts[i.pointerId]};jr.addEventListener("pointerup",Kf);jr.addEventListener("pointercancel",Kf);var An=Math.min(2,devicePixelRatio||1);function to(){Rt.setPixelRatio(An),Rt.setSize(innerWidth,innerHeight,!1),Tn.aspect=innerWidth/innerHeight,Tn.fov=innerHeight>innerWidth?66:52,Tn.updateProjectionMatrix()}addEventListener("resize",to);to();var yi=new Mt;function Rx(){let i=Tn.fov*Math.PI/360,e=Math.atan(Math.tan(i)*Tn.aspect),t=Math.abs(bt.b)+i,n=t>1.35?4:Math.atan(Math.tan(e)/Math.cos(t))+.06,r=1,s=-1;if(n>3)r=-1,s=1;else for(let a=0;a<=12;a++){let l=Math.cos(bt.a-n+n*a/6);l<r&&(r=l),l>s&&(s=l)}let o=r<.01,c=s>-.01;yi.visible=o,gn&&(gn.G.visible=c||bt.z<4),Nn&&(Nn.mer.visible=c)}function nu(i){let e=0,t=0;for(let u of Object.values(ts))if(u.g){let f=u.x-u.x0,h=u.y-u.y0,d=Math.hypot(f,h);if(d>6){let v=Math.min(1,(d-6)/40)/d;e=f*v,t=h*v}}let n=Math.cos(bt.a),r=Math.sin(bt.a),s=3.1,o=(e*n+t*r)*s,c=(-e*r+t*n)*s,a=1-Math.exp(-i*9);if(bt.vx+=(o-bt.vx)*a,bt.vz+=(c-bt.vz)*a,bt.x=Math.max(rr?-19.9:-19.5,Math.min(19.5,bt.x+bt.vx*i)),bt.z=Math.max(.45,Math.min(32.5,bt.z+bt.vz*i)),gn)for(let u of gn.BO){let f=bt.x-u,h=bt.z-.78,d=Math.hypot(f,h)||.001;d<.72&&(bt.x=u+f/d*.72,bt.z=Math.max(.45,.78+h/d*.72))}let l=Math.hypot(bt.vx,bt.vz);Hf+=l*i*4.3,Tn.position.set(bt.x,1.66+Math.sin(Hf*2)*.012*Math.min(1,l),bt.z),Tn.rotation.set(bt.b,bt.a,0,"YXZ"),window.__pret&&Rx()}var Wf=0,Qs=0,js=0,gc=0,eo=0,vc=!1,xc=5,$s=0,eu=3,qf=An,jl=Math.min(1.15,An);function $f(i){if(eu>0){eu--;return}$s>0&&$s--,i<53?(eo=0,++gc>1&&(gc=0,$s>0?(xc=Math.min(600,xc*4),$s=0,An=Math.max(jl,An-.1),to()):vc?An>jl&&(An=Math.max(jl,An-.2),to()):vc=!0)):(gc=0,i>=57&&An<qf-.01?++eo>=xc&&(eo=0,$s=5,An=Math.min(qf,An+.1),to()):eo=0)}document.addEventListener("visibilitychange",()=>{eu=2,gc=eo=Qs=js=0});function iu(i){let e=(i-Wf)/1e3||0,t=Math.min(.05,e);if(Wf=i,Oi.value+=t,nu(t),bi&&bi.userData.vit(Oi.value,Tn),es&&es.userData.vit(Oi.value),Nn&&(Nn.m.uniforms.t.value=Oi.value),Ut&&(Ut.avance(t),(!vc||Qs&1)&&Ut.carreau()),Rt.render($t,Tn),e<1&&(Qs++,js+=e),js>1){let n=Qs/js;Si("ips").textContent=Math.round(n)+" images/s \xB7 "+An.toFixed(1),$f(n),Qs=js=0}tu||requestAnimationFrame(iu)}var tu=0;Promise.all([Tx(),Mx()]).then(()=>{nu(0),Rt.render($t,Tn),bi&&(bi.userData.allege(),es&&es.userData.allege(),$r(gn.pieces)),Si("mot").classList.add("on"),setTimeout(()=>Si("mot").classList.remove("on"),4200),document.body.classList.add("pret"),window.__pret=1,requestAnimationFrame(iu)}).catch(i=>{if(console.error(i),window.__panne)return window.__panne();Si("mot").textContent="Le sol ne se charge pas. V\xE9rifie ta connexion et recharge la page.",Si("mot").classList.add("on")});window.__q={bat:()=>gn,regle(i){return $f(i),[+An.toFixed(2),vc,xc]},mer:()=>Nn,J:bt,cam:Tn,ciel:()=>Ut,sc:$t,so:un,gl:Rt,ambiance:Zf,voir(i,e,t,n){tu=1,Object.assign(bt,{x:i,z:e,a:t,b:n,vx:0,vz:0}),nu(0),bi&&bi.userData.vit(2.5,Tn),Rt.render($t,Tn)},info:Rt.info,reprend(){tu=0,requestAnimationFrame(iu)}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
