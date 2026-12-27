var Zd=0,gl=1,Qd=2;var ca=1,$d=2,$a=3,$n=0,qt=1,hn=2,la=0,es=1,qs=2,bl=3,xl=4,ts=5;var Si=100,eu=101,tu=102,nu=103,iu=104,ns=200,is=201,au=202,su=203,Xs=204,Oi=205,ru=206,ou=207,cu=208,lu=209,hu=210,du=211,uu=212,fu=213,pu=214,Qr=0,$r=1,eo=2,Na=3,to=4,no=5,io=6,ao=7,vl=0,mu=1,gu=2,ei=0,yl=1,_l=2,Ml=3,Sl=4,wl=5,El=6,Al=7,al="attached",bu="detached",Tl=300,wi=301,zi=302,Ks=303,Js=304,Cn=1e3,on=1001,Pa=1002,ct=1003,as=1004;var Ys=1005;var rt=1006,Mo=1007;var Xt=1008;var dn=1009,Rl=1010,Il=1011,ss=1012,So=1013,bn=1014,Kt=1015,$t=1016,wo=1017,Eo=1018,ha=1020,Cl=35902,Nl=35899,Pl=1021,Ll=1022,Gt=1023,Kn=1026,ti=1027,rs=1028,Ao=1029,Nn=1030,To=1031;var Ro=1033,Zs=33776,Qs=33777,$s=33778,er=33779,Io=35840,Co=35841,No=35842,Po=35843,Lo=36196,ko=37492,Do=37496,Uo=37488,Fo=37489,tr=37490,Oo=37491,zo=37808,Bo=37809,Ho=37810,Go=37811,Vo=37812,Wo=37813,jo=37814,qo=37815,Xo=37816,Ko=37817,Jo=37818,Yo=37819,Zo=37820,Qo=37821,$o=36492,ec=36494,tc=36495,nc=36283,ic=36284,nr=36285,ac=36286;var Qi=2300,$i=2301,Yr=2302,sl=2303,rl=2400,ol=2401,cl=2402,xu=2500;var kl=0,ir=1,os=2,vu=3200;var sc=0,yu=1,Ei="",_t="srgb",an="srgb-linear",Ns="linear",ot="srgb";var Zr=7680;var _u=519,Mu=512,Su=513,wu=514,Dl=515,Eu=516,Au=517,Ul=518,Fl=519,Ol=35044,zl=35048;var Bl="300 es",Tn=2e3,La=2001;function qf(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}var Xf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xf.Float16Array=Float16Array);function Kf(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function ka(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Tu(){let a=ka("canvas");return a.style.display="block",a}var cd={},Da=null;function Ps(...a){let e="THREE."+a.shift();Da?Da("log",e,...a):console.log(e,...a)}function Ru(a){let e=a[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=a[1];t&&t.isStackTrace?a[0]+=" "+t.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function Ne(...a){a=Ru(a);let e="THREE."+a.shift();if(Da)Da("warn",e,...a);else{let t=a[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...a)}}function Be(...a){a=Ru(a);let e="THREE."+a.shift();if(Da)Da("error",e,...a);else{let t=a[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...a)}}function Rn(...a){let e=a.join(" ");e in cd||(cd[e]=!0,Ne(...a))}function Iu(a,e,t){return new Promise(function(n,i){function s(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Cu={[Qr]:Qr,[eo]:io,[to]:to,[Na]:no,[$r]:$r,[io]:eo,[ao]:ao,[no]:Na},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ld=1234567,Is=Math.PI/180,ea=180/Math.PI;function ni(){let a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[a&255]+Zt[a>>8&255]+Zt[a>>16&255]+Zt[a>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Qe(a,e,t){return Math.max(e,Math.min(t,a))}function Hl(a,e){return(a%e+e)%e}function Jf(a,e,t,n,i){return n+(a-e)*(i-n)/(t-e)}function Yf(a,e,t){return a!==e?(t-a)/(e-a):0}function Cs(a,e,t){return(1-t)*a+t*e}function Zf(a,e,t,n){return Cs(a,e,1-Math.exp(-t*n))}function Qf(a,e=1){return e-Math.abs(Hl(a,e*2)-e)}function $f(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function ep(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function tp(a,e){return a+Math.floor(Math.random()*(e-a+1))}function np(a,e){return a+Math.random()*(e-a)}function ip(a){return a*(.5-Math.random())}function ap(a){a!==void 0&&(ld=a);let e=ld+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sp(a){return a*Is}function rp(a){return a*ea}function op(a){return a>0&&Number.isInteger(a)&&2**Math.round(Math.log2(a))===a}function cp(a){return Math.pow(2,Math.ceil(Math.log2(a)))}function ar(a){return Math.pow(2,Math.floor(Math.log2(a)))}function lp(a,e,t,n,i){let s=Math.cos,r=Math.sin,o=s(t/2),c=r(t/2),l=s((e+n)/2),h=r((e+n)/2),u=s((e-n)/2),d=r((e-n)/2),p=s((n-e)/2),m=r((n-e)/2);switch(i){case"XYX":a.set(o*h,c*u,c*d,o*l);break;case"YZY":a.set(c*d,o*h,c*u,o*l);break;case"ZXZ":a.set(c*u,c*d,o*h,o*l);break;case"XZX":a.set(o*h,c*m,c*p,o*l);break;case"YXY":a.set(c*p,o*h,c*m,o*l);break;case"ZYZ":a.set(c*m,c*p,o*h,o*l);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function rc(a){switch(a.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gl(a,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return a;let t=rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(a/t,-1)}function Vl(a,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return a;let t=rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(a*t)}var oc={DEG2RAD:Is,RAD2DEG:ea,generateUUID:ni,clamp:Qe,euclideanModulo:Hl,mapLinear:Jf,inverseLerp:Yf,lerp:Cs,damp:Zf,pingpong:Qf,smoothstep:$f,smootherstep:ep,randInt:tp,randFloat:np,randFloatSpread:ip,seededRandom:ap,degToRad:sp,radToDeg:rp,isPowerOfTwo:op,ceilPowerOfTwo:cp,floorPowerOfTwo:ar,setQuaternionFromProperEuler:lp,normalize:Vl,denormalize:Gl},Le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[r+0],p=s[r+1],m=s[r+2],_=s[r+3];if(u!==_||c!==d||l!==p||h!==m){let b=c*d+l*p+h*m+u*_;b<0&&(d=-d,p=-p,m=-m,_=-_,b=-b);let f=1-o;if(b<.9995){let S=Math.acos(b),w=Math.sin(S);f=Math.sin(f*S)/w,o=Math.sin(o*S)/w,c=c*f+d*o,l=l*f+p*o,h=h*f+m*o,u=u*f+_*o}else{c=c*f+d*o,l=l*f+p*o,h=h*f+m*o,u=u*f+_*o;let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[r],d=s[r+1],p=s[r+2],m=s[r+3];return e[t]=o*m+h*u+c*p-l*d,e[t+1]=c*m+h*d+l*u-o*p,e[t+2]=l*m+h*p+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),d=c(n/2),p=c(i/2),m=c(s/2);switch(r){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(r-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-l)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(r-i)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,r=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*o+i*l-s*c,this._y=i*h+r*c+s*o-n*l,this._z=s*h+r*l+n*c-i*o,this._w=r*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,r=-r,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*i-o*n),h=2*(o*t-s*i),u=2*(s*n-r*t);return this.x=t+c*l+r*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,r=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*r-n*c,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pc.copy(this).projectOnVector(e),this.sub(Pc)}reflect(e){return this.sub(Pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pc=new B,hd=new Rt,Ue=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,o,c,l)}set(e,t,n,i,s,r,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],_=i[0],b=i[3],f=i[6],S=i[1],w=i[4],x=i[7],y=i[2],v=i[5],g=i[8];return s[0]=r*_+o*S+c*y,s[3]=r*b+o*w+c*v,s[6]=r*f+o*x+c*g,s[1]=l*_+h*S+u*y,s[4]=l*b+h*w+u*v,s[7]=l*f+h*x+u*g,s[2]=d*_+p*S+m*y,s[5]=d*b+p*w+m*v,s[8]=d*f+p*x+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*o*l-n*s*h+n*o*c+i*s*l-i*r*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*r-o*l,d=o*c-h*s,p=l*s-r*c,m=t*u+n*d+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(i*l-h*n)*_,e[2]=(o*n-i*r)*_,e[3]=d*_,e[4]=(h*t-i*c)*_,e[5]=(i*s-o*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-i*l,i*c,-i*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lc.makeScale(e,t)),this}rotate(e){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lc.makeRotation(-e)),this}translate(e,t){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lc=new Ue,dd=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ud=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hp(){let a={enabled:!0,workingColorSpace:an,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ot&&(i.r=pi(i.r),i.g=pi(i.g),i.b=pi(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ot&&(i.r=Ca(i.r),i.g=Ca(i.g),i.b=Ca(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ei?Ns:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[an]:{primaries:e,whitePoint:n,transfer:Ns,toXYZ:dd,fromXYZ:ud,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:dd,fromXYZ:ud,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),a}var Je=hp();function pi(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Ca(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var ga,so=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ga===void 0&&(ga=ka("canvas")),ga.width=e.width,ga.height=e.height;let i=ga.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ga}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ka("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=pi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dp=0,Ua=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(kc(i[r].image)):s.push(kc(i[r]))}else s=kc(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function kc(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?so.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var up=0,Dc=new B,Pt=class a extends Jn{constructor(e=a.DEFAULT_IMAGE,t=a.DEFAULT_MAPPING,n=on,i=on,s=rt,r=Xt,o=Gt,c=dn,l=a.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=ni(),this.name="",this.source=new Ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cn:e.x=e.x-Math.floor(e.x);break;case on:e.x=e.x<0?0:1;break;case Pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cn:e.y=e.y-Math.floor(e.y);break;case on:e.y=e.y<0?0:1;break;case Pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Tl;Pt.DEFAULT_ANISOTROPY=1;var Fe=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Qe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],_=c[2],b=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-b)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+b)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,x=(p+1)/2,y=(f+1)/2,v=(h+d)/4,g=(u+_)/4,M=(m+b)/4;return w>x&&w>y?w<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(w),i=v/n,s=g/n):x>y?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=v/i,s=M/i):y<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(y),n=g/s,i=M/s),this.set(n,i,s,t),this}let S=Math.sqrt((b-m)*(b-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(b-m)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ro=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Fe(0,0,e,t),this.scissorTest=!1,this.viewport=new Fe(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Pt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ua(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends ro{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ta=class extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ct,this.minFilter=ct,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ct,this.minFilter=ct,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ke=class a{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,o,c,l,h,u,d,p,m,_,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,o,c,l,h,u,d,p,m,_,b)}set(e,t,n,i,s,r,o,c,l,h,u,d,p,m,_,b){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=_,f[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ba.setFromMatrixColumn(e,0).length(),s=1/ba.setFromMatrixColumn(e,1).length(),r=1/ba.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=r*h,p=r*u,m=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=m+p*l,t[10]=r*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,m=l*h,_=l*u;t[0]=d+_*o,t[4]=m*o-p,t[8]=r*l,t[1]=r*u,t[5]=r*h,t[9]=-o,t[2]=p*o-m,t[6]=_+d*o,t[10]=r*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,m=l*h,_=l*u;t[0]=d-_*o,t[4]=-r*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=r*h,t[9]=_-d*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){let d=r*h,p=r*u,m=o*h,_=o*u;t[0]=c*h,t[4]=m*l-p,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){let d=r*c,p=r*l,m=o*c,_=o*l;t[0]=c*h,t[4]=_-d*u,t[8]=m*u+p,t[1]=u,t[5]=r*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=r*c,p=r*l,m=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=r*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fp,e,pp)}lookAt(e,t,n){let i=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ci.crossVectors(n,fn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ci.crossVectors(n,fn)),Ci.normalize(),yr.crossVectors(fn,Ci),i[0]=Ci.x,i[4]=yr.x,i[8]=fn.x,i[1]=Ci.y,i[5]=yr.y,i[9]=fn.y,i[2]=Ci.z,i[6]=yr.z,i[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],_=n[6],b=n[10],f=n[14],S=n[3],w=n[7],x=n[11],y=n[15],v=i[0],g=i[4],M=i[8],T=i[12],R=i[1],I=i[5],D=i[9],P=i[13],F=i[2],L=i[6],k=i[10],N=i[14],H=i[3],z=i[7],j=i[11],ee=i[15];return s[0]=r*v+o*R+c*F+l*H,s[4]=r*g+o*I+c*L+l*z,s[8]=r*M+o*D+c*k+l*j,s[12]=r*T+o*P+c*N+l*ee,s[1]=h*v+u*R+d*F+p*H,s[5]=h*g+u*I+d*L+p*z,s[9]=h*M+u*D+d*k+p*j,s[13]=h*T+u*P+d*N+p*ee,s[2]=m*v+_*R+b*F+f*H,s[6]=m*g+_*I+b*L+f*z,s[10]=m*M+_*D+b*k+f*j,s[14]=m*T+_*P+b*N+f*ee,s[3]=S*v+w*R+x*F+y*H,s[7]=S*g+w*I+x*L+y*z,s[11]=S*M+w*D+x*k+y*j,s[15]=S*T+w*P+x*N+y*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],m=e[3],_=e[7],b=e[11],f=e[15],S=c*p-l*d,w=o*p-l*u,x=o*d-c*u,y=r*p-l*h,v=r*d-c*h,g=r*u-o*h;return t*(_*S-b*w+f*x)-n*(m*S-b*y+f*v)+i*(m*w-_*y+f*g)-s*(m*x-_*v+b*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(r*h-o*l)-n*(s*h-o*c)+i*(s*l-r*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],_=e[13],b=e[14],f=e[15],S=t*o-n*r,w=t*c-i*r,x=t*l-s*r,y=n*c-i*o,v=n*l-s*o,g=i*l-s*c,M=h*_-u*m,T=h*b-d*m,R=h*f-p*m,I=u*b-d*_,D=u*f-p*_,P=d*f-p*b,F=S*P-w*D+x*I+y*R-v*T+g*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/F;return e[0]=(o*P-c*D+l*I)*L,e[1]=(i*D-n*P-s*I)*L,e[2]=(_*g-b*v+f*y)*L,e[3]=(d*v-u*g-p*y)*L,e[4]=(c*R-r*P-l*T)*L,e[5]=(t*P-i*R+s*T)*L,e[6]=(b*x-m*g-f*w)*L,e[7]=(h*g-d*x+p*w)*L,e[8]=(r*D-o*R+l*M)*L,e[9]=(n*R-t*D-s*M)*L,e[10]=(m*v-_*x+f*S)*L,e[11]=(u*x-h*v-p*S)*L,e[12]=(o*T-r*I-c*M)*L,e[13]=(t*I-n*T+i*M)*L,e[14]=(_*w-m*y-b*S)*L,e[15]=(h*y-u*w+d*S)*L,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,o=e.y,c=e.z,l=s*r,h=s*o;return this.set(l*r+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*r,0,l*c-i*o,h*c+i*r,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,r=t._y,o=t._z,c=t._w,l=s+s,h=r+r,u=o+o,d=s*l,p=s*h,m=s*u,_=r*h,b=r*u,f=o*u,S=c*l,w=c*h,x=c*u,y=n.x,v=n.y,g=n.z;return i[0]=(1-(_+f))*y,i[1]=(p+x)*y,i[2]=(m-w)*y,i[3]=0,i[4]=(p-x)*v,i[5]=(1-(d+f))*v,i[6]=(b+S)*v,i[7]=0,i[8]=(m+w)*g,i[9]=(b-S)*g,i[10]=(1-(d+_))*g,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=ba.set(i[0],i[1],i[2]).length(),o=ba.set(i[4],i[5],i[6]).length(),c=ba.set(i[8],i[9],i[10]).length();s<0&&(r=-r),Un.copy(this);let l=1/r,h=1/o,u=1/c;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,t.setFromRotationMatrix(Un),n.x=r,n.y=o,n.z=c,this}makePerspective(e,t,n,i,s,r,o=Tn,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),m,_;if(c)m=s/(r-s),_=r*s/(r-s);else if(o===Tn)m=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===La)m=-r/(r-s),_=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=Tn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),m,_;if(c)m=1/(r-s),_=r/(r-s);else if(o===Tn)m=-2/(r-s),_=-(r+s)/(r-s);else if(o===La)m=-1/(r-s),_=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ba=new B,Un=new ke,fp=new B(0,0,0),pp=new B(1,1,1),Ci=new B,yr=new B,fn=new B,fd=new ke,pd=new Rt,Hn=class a{constructor(e=0,t=0,n=0,i=a.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pd.setFromEuler(this),this.setFromQuaternion(pd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mp=0,md=new B,xa=new Rt,ci=new ke,_r=new B,vs=new B,gp=new B,bp=new Rt,gd=new B(1,0,0),bd=new B(0,1,0),xd=new B(0,0,1),vd={type:"added"},xp={type:"removed"},va={type:"childadded",child:null},Uc={type:"childremoved",child:null},Fc=!0,Oc=!0,vt=class a extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let e=new B,t=new Hn,n=new Rt,i=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ke},normalMatrix:{value:new Ue}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=Fc,this.matrixWorldAutoUpdate=Oc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.multiply(xa),this}rotateOnWorldAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.premultiply(xa),this}rotateX(e){return this.rotateOnAxis(gd,e)}rotateY(e){return this.rotateOnAxis(bd,e)}rotateZ(e){return this.rotateOnAxis(xd,e)}translateOnAxis(e,t){return md.copy(e).applyQuaternion(this.quaternion),this.position.add(md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gd,e)}translateY(e){return this.translateOnAxis(bd,e)}translateZ(e){return this.translateOnAxis(xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_r.copy(e):_r.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(vs,_r,this.up):ci.lookAt(_r,vs,this.up),this.quaternion.setFromRotationMatrix(ci),i&&(ci.extractRotation(i.matrixWorld),xa.setFromRotationMatrix(ci),this.quaternion.premultiply(xa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vd),va.child=e,this.dispatchEvent(va),va.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xp),Uc.child=e,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vd),va.child=e,this.dispatchEvent(va),va.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,e,gp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),p=r(e.animations),m=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function r(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc=e}};vt.DEFAULT_UP=new B(0,1,0);var In=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},vp={type:"move"},Fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let _ of e.hand.values()){let b=t.getJointPose(_,n),f=this._getHandJoint(l,_);b!==null&&(f.matrix.fromArray(b.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=b.radius),f.visible=b!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function zc(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}var ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Je.workingColorSpace){if(e=Hl(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=zc(r,s,e+1/3),this.g=zc(r,s,e),this.b=zc(r,s,e-1/3)}return Je.colorSpaceToWorking(this,i),this}setStyle(e,t=_t){function n(s){s!==void 0&&parseFloat(s)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=Nu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Ca(e.r),this.g=Ca(e.g),this.b=Ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return Je.workingToColorSpace(Qt.copy(this),e),Math.round(Qe(Qt.r*255,0,255))*65536+Math.round(Qe(Qt.g*255,0,255))*256+Math.round(Qe(Qt.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,i=Qt.g,s=Qt.b,r=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+r)/2;if(o===r)c=0,l=0;else{let u=r-o;switch(l=h<=.5?u/(r+o):u/(2-r-o),r){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=_t){Je.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,i=Qt.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(Xi),Fn.s===0&&(Fn.h=Xi.h),Xi.s===0&&(Xi.h=Fn.h);let n=Cs(Fn.h,Xi.h,t),i=Cs(Fn.s,Xi.s,t),s=Cs(Fn.l,Xi.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new ce;ce.NAMES=Nu;var Gn=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new B,li=new B,Bc=new B,hi=new B,ya=new B,_a=new B,yd=new B,Hc=new B,Gc=new B,Vc=new B,Wc=new Fe,jc=new Fe,qc=new Fe,ks=class a{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),On.subVectors(e,t),i.cross(On);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){On.subVectors(i,t),li.subVectors(n,t),Bc.subVectors(e,t);let r=On.dot(On),o=On.dot(li),c=On.dot(Bc),l=li.dot(li),h=li.dot(Bc),u=r*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,m=(r*h-o*c)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,i,s,r,o,c){return this.getBarycoord(e,t,n,i,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,hi.x),c.addScaledVector(r,hi.y),c.addScaledVector(o,hi.z),c)}static getInterpolatedAttribute(e,t,n,i,s,r){return Wc.setScalar(0),jc.setScalar(0),qc.setScalar(0),Wc.fromBufferAttribute(e,t),jc.fromBufferAttribute(e,n),qc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Wc,s.x),r.addScaledVector(jc,s.y),r.addScaledVector(qc,s.z),r}static isFrontFacing(e,t,n,i){return On.subVectors(n,t),li.subVectors(e,t),On.cross(li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),li.subVectors(this.a,this.b),On.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return a.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return a.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return a.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return a.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return a.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;ya.subVectors(i,n),_a.subVectors(s,n),Hc.subVectors(e,n);let c=ya.dot(Hc),l=_a.dot(Hc);if(c<=0&&l<=0)return t.copy(n);Gc.subVectors(e,i);let h=ya.dot(Gc),u=_a.dot(Gc);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),t.copy(n).addScaledVector(ya,r);Vc.subVectors(e,s);let p=ya.dot(Vc),m=_a.dot(Vc);if(m>=0&&p<=m)return t.copy(s);let _=p*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(_a,o);let b=h*m-p*u;if(b<=0&&u-h>=0&&p-m>=0)return yd.subVectors(s,i),o=(u-h)/(u-h+(p-m)),t.copy(i).addScaledVector(yd,o);let f=1/(b+_+d);return r=_*f,o=d*f,t.copy(n).addScaledVector(ya,r).addScaledVector(_a,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,zn):zn.fromBufferAttribute(s,r),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(e.matrixWorld),this.union(Mr)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ys),Sr.subVectors(this.max,ys),Ma.subVectors(e.a,ys),Sa.subVectors(e.b,ys),wa.subVectors(e.c,ys),!Xc(yp,Ma,Sa,wa,Sr)))return!1;Ni.subVectors(Sa,Ma),Pi.subVectors(wa,Sa),Ki.subVectors(Ma,wa);let t=[0,-Ni.z,Ni.y,0,-Pi.z,Pi.y,0,-Ki.z,Ki.y,Ni.z,0,-Ni.x,Pi.z,0,-Pi.x,Ki.z,0,-Ki.x,-Ni.y,Ni.x,0,-Pi.y,Pi.x,0,-Ki.y,Ki.x,0];return Xc(t,Ma,Sa,wa,Sr)?(wr.crossVectors(Ni,Pi),t=[wr.x,wr.y,wr.z],Xc(t,Ma,Sa,wa,Sr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new B,new B,new B,new B,new B,new B,new B,new B],zn=new B,Mr=new mn,Ma=new B,Sa=new B,wa=new B,Ni=new B,Pi=new B,Ki=new B,ys=new B,Sr=new B,wr=new B,Ji=new B,yp=[1,0,0,0,1,0,0,0,1];function Xc(a,e,t,n,i){for(let s=0,r=a.length-3;s<=r;s+=3){Ji.fromArray(a,s);let o=i.x*Math.abs(Ji.x)+i.y*Math.abs(Ji.y)+i.z*Math.abs(Ji.z),c=e.dot(Ji),l=t.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Nt=new B,Er=new Le,_p=0,qe=class extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_p++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=Kt,this.version=0,this._normalizationScale=e!==void 0?rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix3(e),this.setXY(t,Er.x,Er.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gl(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vl(e,this.array)}};var Oa=class extends qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var za=class extends qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var zt=class extends qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mp=new mn,_s=new B,Kc=new B,sn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mp.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(_s,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(Kc)),this.expandByPoint(_s.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sp=0,An=new ke,Jc=new vt,Ea=new B,pn=new mn,Ms=new mn,jn=new B,Ar=new B,Tr=new B,Mt=class a extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qf(e)?za:Oa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ue().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return Jc.lookAt(e),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ea).negate(),this.translate(Ea.x,Ea.y,Ea.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new zt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ar.addVectors(this.boundingBox.min,pn.min),Tr.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ar),this.boundingBox.expandByPoint(Tr)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Ar.addVectors(pn.min,Ms.min),Tr.addVectors(pn.max,Ms.max),pn.expandByPoint(Ar),pn.expandByPoint(Tr)):(pn.expandByPoint(Ms.min),pn.expandByPoint(Ms.max))}pn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)jn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(jn));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)jn.fromBufferAttribute(o,l),c&&(Ea.fromBufferAttribute(e,l),jn.add(Ea)),i=Math.max(i,n.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],c=[],l=new Uint8Array(n.count);for(let T=0;T<n.count;T++)o[T]=new B,c[T]=new B;let h=new B,u=new B,d=new B,p=new Le,m=new Le,_=new Le,b=new B,f=new B;function S(T,R,I){l[T]=l[R]=l[I]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,I),p.fromBufferAttribute(s,T),m.fromBufferAttribute(s,R),_.fromBufferAttribute(s,I),u.sub(h),d.sub(h),m.sub(p),_.sub(p);let D=1/(m.x*_.y-_.x*m.y);isFinite(D)&&(b.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(D),f.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(D),o[T].add(b),o[R].add(b),o[I].add(b),c[T].add(f),c[R].add(f),c[I].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,R=w.length;T<R;++T){let I=w[T],D=I.start,P=I.count;for(let F=D,L=Math.min(e.count,D+P);F<L;F+=3)S(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let x=new B,y=new B,v=new B,g=new B;function M(T){v.fromBufferAttribute(i,T),g.copy(v);let R=o[T];x.copy(R),x.sub(v.multiplyScalar(v.dot(R))).normalize(),x.lengthSq()===0&&(Math.abs(g.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(g,x).normalize()),y.crossVectors(g,R);let D=y.dot(c[T])<0?-1:1;r.setXYZW(T,x.x,x.y,x.z,D)}for(let T=0,R=n.count;T<R;++T)l[T]&&M(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new B,s=new B,r=new B,o=new B,c=new B,l=new B,h=new B,u=new B;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),_=e.getX(d+1),b=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,b),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(b,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jn.fromBufferAttribute(e,t),jn.normalize(),e.setXYZ(t,jn.x,jn.y,jn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let _=0,b=c.length;_<b;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*h;for(let f=0;f<h;f++)d[m++]=l[p++]}return new qe(d,h,u)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new a,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,c=r.length;o<c;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ba=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ol,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_d(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_d(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _d(a){return a.buffer._uuid===void 0&&(a.buffer._uuid=ni()),a.byteOffset===0&&a.byteLength===a.buffer.byteLength?a.buffer._uuid:a.buffer._uuid+":"+a.byteOffset+":"+a.byteLength}var nn=new B,Ha=class a{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?rc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ps("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new qe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new a(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ps("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gl(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vl(e,this.data.array)}},Yc=new B,wp=new B,Ep=new Ue,Bn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Yc.subVectors(n,t).cross(wp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Yc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ep.getNormalMatrix(e),i=this.coplanarPoint(Yc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ap=0,cn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=es,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xs,this.blendDst=Oi,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zr,this.stencilZFail=Zr,this.stencilZPass=Zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let c=s[o];delete c.metadata,r.push(c)}return r}if(t){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Bn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ui=new B,Zc=new B,Rr=new B,Ir=new B,na=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Zc.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),Ir.copy(this.origin).sub(Zc);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Rr),o=Ir.dot(this.direction),c=-Ir.dot(Rr),l=Ir.lengthSq(),h=Math.abs(1-r*r),u,d,p,m;if(h>0)if(u=r*c-o,d=r*o-c,m=s*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,p=u*(u+r*d+2*o)+d*(r*u+d+2*c)+l}else d=s,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-r*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(r*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=r>0?-s:s,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Zc).addScaledVector(Rr,d),p}intersectSphere(e,t){if(e.radius<0)return null;ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),i=ui.dot(ui)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,r,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-r.x,d=e.y-r.y,p=e.z-r.z,m=t.x-r.x,_=t.y-r.y,b=t.z-r.z,f=n.x-r.x,S=n.y-r.y,w=n.z-r.z,x=Math.abs(c),y=Math.abs(l),v=Math.abs(h),g,M,T,R,I,D,P,F,L,k,N,H;if(x>=y&&x>=v?(T=c,D=u,L=m,H=f,c>=0?(g=l,M=h,R=d,I=p,P=_,F=b,k=S,N=w):(g=h,M=l,R=p,I=d,P=b,F=_,k=w,N=S)):y>=v?(T=l,D=d,L=_,H=S,l>=0?(g=h,M=c,R=p,I=u,P=b,F=m,k=w,N=f):(g=c,M=h,R=u,I=p,P=m,F=b,k=f,N=w)):(T=h,D=p,L=b,H=w,h>=0?(g=c,M=l,R=u,I=d,P=m,F=_,k=f,N=S):(g=l,M=c,R=d,I=u,P=_,F=m,k=S,N=f)),T===0)return null;let z=g/T,j=M/T,ee=1/T,ae=R-z*D,re=I-j*D,X=P-z*L,$=F-j*L,se=k-z*H,_e=N-j*H,de=se*$-_e*X,Ge=ae*_e-re*se,yt=X*re-$*ae;if(i){if(de<0||Ge<0||yt<0)return null}else if((de<0||Ge<0||yt<0)&&(de>0||Ge>0||yt>0))return null;let De=de+Ge+yt;if(De===0)return null;let tt=ee*(de*D+Ge*L+yt*H);return(De>0?tt<0:tt>0)?null:this.at(tt/De,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Md=new ke,Yi=new na,Cr=new sn,Sd=new B,Nr=new B,Pr=new B,Lr=new B,wd=new B,Ed=new B,Ad=new B,kr=new Le,Dr=new Le,Ur=new Le,Qc=new Fe,Fr=new Fe,Td=new B,Or=new B,lt=class extends vt{constructor(e=new Mt,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(r&&c){Fr.setScalar(0);for(let l=0,h=r.length;l<h;l++){let u=c[l];u!==0&&(Qc.fromBufferAttribute(r[l],t),o?Fr.addScaledVector(Qc,u):Fr.addScaledVector(Qc.sub(n),u))}n.add(Fr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(s),Yi.copy(e.ray).recast(e.near),!(Cr.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Cr,Sd)===null||Yi.origin.distanceToSquared(Sd)>(e.far-e.near)**2))&&(Md.copy(s).invert(),Yi.copy(e.ray).applyMatrix4(Md),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){let b=d[m],f=r[b.materialIndex],S=Math.max(b.start,p.start),w=Math.min(o.count,Math.min(b.start+b.count,p.start+p.count));for(let x=S,y=w;x<y;x+=3){let v=o.getX(x),g=o.getX(x+1),M=o.getX(x+2);i=zr(this,f,e,n,l,h,u,v,g,M),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=b.materialIndex,t.push(i))}}else{let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let b=m,f=_;b<f;b+=3){let S=o.getX(b),w=o.getX(b+1),x=o.getX(b+2);i=zr(this,r,e,n,l,h,u,S,w,x),i&&(i.faceIndex=Math.floor(b/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){let b=d[m],f=r[b.materialIndex],S=Math.max(b.start,p.start),w=Math.min(c.count,Math.min(b.start+b.count,p.start+p.count));for(let x=S,y=w;x<y;x+=3){let v=x,g=x+1,M=x+2;i=zr(this,f,e,n,l,h,u,v,g,M),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=b.materialIndex,t.push(i))}}else{let m=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let b=m,f=_;b<f;b+=3){let S=b,w=b+1,x=b+2;i=zr(this,r,e,n,l,h,u,S,w,x),i&&(i.faceIndex=Math.floor(b/3),t.push(i))}}}};function Tp(a,e,t,n,i,s,r,o){let c;if(e.side===qt?c=n.intersectTriangle(r,s,i,!0,o):c=n.intersectTriangle(i,s,r,e.side===$n,o),c===null)return null;Or.copy(o),Or.applyMatrix4(a.matrixWorld);let l=t.ray.origin.distanceTo(Or);return l<t.near||l>t.far?null:{distance:l,point:Or.clone(),object:a}}function zr(a,e,t,n,i,s,r,o,c,l){a.getVertexAttribute("position",o,Nr),a.getVertexAttribute("position",c,Pr),a.getVertexAttribute("position",l,Lr);let h=Tp(a,e,t,n,Nr,Pr,Lr,Td);if(h){let u=new B;ks.getBarycoord(Td,Nr,Pr,Lr,u),i&&(a.getVertexAttribute("uv",o,kr),a.getVertexAttribute("uv",c,Dr),a.getVertexAttribute("uv",l,Ur),h.uv=new Le().addScaledVector(kr,u.x).addScaledVector(Dr,u.y).addScaledVector(Ur,u.z)),s&&(a.getVertexAttribute("uv1",o,kr),a.getVertexAttribute("uv1",c,Dr),a.getVertexAttribute("uv1",l,Ur),h.uv1=new Le().addScaledVector(kr,u.x).addScaledVector(Dr,u.y).addScaledVector(Ur,u.z)),r&&(a.getVertexAttribute("normal",o,wd),a.getVertexAttribute("normal",c,Ed),a.getVertexAttribute("normal",l,Ad),h.normal=new B().addScaledVector(wd,u.x).addScaledVector(Ed,u.y).addScaledVector(Ad,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new B,materialIndex:0};ks.getNormal(Nr,Pr,Lr,d.normal),h.face=d,h.barycoord=u}return h}var Ss=new Fe,Rd=new Fe,Id=new Fe,Cd=new Fe,ws=new Fe,Br=new B,$c=new sn,Nd=new ke,el=new na,Ga=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=al,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Br),this.boundingBox.expandByPoint(Br)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Br),this.boundingSphere.expandByPoint(Br)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$c.copy(this.boundingSphere),$c.applyMatrix4(i),e.ray.intersectsSphere($c)!==!1&&(Nd.copy(i).invert(),el.copy(e.ray).applyMatrix4(Nd),!(this.boundingBox!==null&&el.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,el)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ws.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ws),n.x=ws.x,n.y=ws.y,n.z=ws.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Fe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===al?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Rd.fromBufferAttribute(i.attributes.skinIndex,e),Id.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Ss.copy(t),t.set(0,0,0,0)):(Ss.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ss.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=Id.getComponent(s);if(r!==0){let o=Rd.getComponent(s);Cd.copy(Ss).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Cd,r)}}return t.isVector4&&(t.w=Ss.w),t.applyMatrix4(this.bindMatrixInverse)}},ia=class extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},It=class extends Pt{constructor(e=null,t=1,n=1,i,s,r,o,c,l=ct,h=ct,u,d){super(null,r,o,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pd=new ke,Rp=new ke,Va=class a{constructor(e=[],t=[]){this.uuid=ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let o=e[s]?e[s].matrixWorld:Rp;Pd.multiplyMatrices(o,t[s]),Pd.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new a(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new It(t,e,e,Gt,Kt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],r=t[s];r===void 0&&(Ne("Skeleton: No bone found with UUID:",s),r=new ia),this.bones.push(r),this.boneInverses.push(new ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let r=t[i];e.bones.push(r.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},gn=class extends qe{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Aa=new ke,Ld=new ke,Hr=[],kd=new mn,Ip=new ke,Es=new lt,As=new sn,mi=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ip)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Aa),kd.copy(e.boundingBox).applyMatrix4(Aa),this.boundingBox.union(kd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Aa),As.copy(e.boundingSphere).applyMatrix4(Aa),this.boundingSphere.union(As)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),As.copy(this.boundingSphere),As.applyMatrix4(n),e.ray.intersectsSphere(As)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Aa),Ld.multiplyMatrices(n,Aa),Es.matrixWorld=Ld,Es.raycast(e,Hr);for(let r=0,o=Hr.length;r<o;r++){let c=Hr[r];c.instanceId=s,c.object=this,t.push(c)}Hr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new It(new Float32Array(i*this.count),i,this.count,rs,Kt));let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,c=i*e;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zi=new sn,Cp=new Le(.5,.5),Gr=new B,Di=class{constructor(e=new Bn,t=new Bn,n=new Bn,i=new Bn,s=new Bn,r=new Bn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],m=s[8],_=s[9],b=s[10],f=s[11],S=s[12],w=s[13],x=s[14],y=s[15];if(i[0].setComponents(l-r,p-h,f-m,y-S).normalize(),i[1].setComponents(l+r,p+h,f+m,y+S).normalize(),i[2].setComponents(l+o,p+u,f+_,y+w).normalize(),i[3].setComponents(l-o,p-u,f-_,y-w).normalize(),n)i[4].setComponents(c,d,b,x).normalize(),i[5].setComponents(l-c,p-d,f-b,y-x).normalize();else if(i[4].setComponents(l-c,p-d,f-b,y-x).normalize(),t===Tn)i[5].setComponents(l+c,p+d,f+b,y+x).normalize();else if(t===La)i[5].setComponents(c,d,b,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){Zi.center.set(0,0,0);let t=Cp.distanceTo(e.center);return Zi.radius=.7071067811865476+t,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Gr.x=i.normal.x>0?e.max.x:e.min.x,Gr.y=i.normal.y>0?e.max.y:e.min.y,Gr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dd=new ke,co=class a{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];Dd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Di),n[i].setFromProjectionMatrix(Dd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Di),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new a().copy(this)}};var Wa=class extends cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lo=new B,ho=new B,Ud=new ke,Ts=new na,Vr=new sn,tl=new B,Fd=new B,aa=class extends vt{constructor(e=new Mt,t=new Wa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)lo.fromBufferAttribute(t,i-1),ho.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=lo.distanceTo(ho);e.setAttribute("lineDistance",new zt(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(i),Vr.radius+=s,e.ray.intersectsSphere(Vr)===!1)return;Ud.copy(i).invert(),Ts.copy(e.ray).applyMatrix4(Ud);let o=s/i.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let _=p,b=m-1;_<b;_+=l){let f=h.getX(_),S=h.getX(_+1),w=Wr(this,e,Ts,c,f,S,_);w&&t.push(w)}if(this.isLineLoop){let _=h.getX(m-1),b=h.getX(p),f=Wr(this,e,Ts,c,_,b,m-1);f&&t.push(f)}}else{let p=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let _=p,b=m-1;_<b;_+=l){let f=Wr(this,e,Ts,c,_,_+1,_);f&&t.push(f)}if(this.isLineLoop){let _=Wr(this,e,Ts,c,m-1,p,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Wr(a,e,t,n,i,s,r){let o=a.geometry.attributes.position;if(lo.fromBufferAttribute(o,i),ho.fromBufferAttribute(o,s),t.distanceSqToSegment(lo,ho,tl,Fd)>n)return;tl.applyMatrix4(a.matrixWorld);let l=e.ray.origin.distanceTo(tl);if(!(l<e.near||l>e.far))return{distance:l,point:Fd.clone().applyMatrix4(a.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:a}}var Od=new B,zd=new B,Ds=class extends aa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Od.fromBufferAttribute(t,i),zd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Od.distanceTo(zd);e.setAttribute("lineDistance",new zt(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Us=class extends aa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ja=class extends cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bd=new ke,ll=new na,jr=new sn,qr=new B,Fs=class extends vt{constructor(e=new Mt,t=new ja){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(i),jr.radius+=s,e.ray.intersectsSphere(jr)===!1)return;Bd.copy(i).invert(),ll.copy(e.ray).applyMatrix4(Bd);let o=s/i.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let m=d,_=p;m<_;m++){let b=l.getX(m);qr.fromBufferAttribute(u,b),Hd(qr,b,c,i,e,t,this)}}else{let d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let m=d,_=p;m<_;m++)qr.fromBufferAttribute(u,m),Hd(qr,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Hd(a,e,t,n,i,s,r){let o=ll.distanceSqToPoint(a);if(o<t){let c=new B;ll.closestPointToPoint(a,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Os=class extends Pt{constructor(e=[],t=wi,n,i,s,r,o,c,l,h){super(e,t,n,i,s,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Vn=class extends Pt{constructor(e,t,n=bn,i,s,r,o=ct,c=ct,l,h=Kn,u=1){if(h!==Kn&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,s,r,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ua(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},zs=class extends Vn{constructor(e,t=bn,n=wi,i,s,r=ct,o=ct,c,l=Kn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,s,r,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Bs=class extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qa=class a extends Mt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let c=[],l=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function m(_,b,f,S,w,x,y,v,g,M,T){let R=x/g,I=y/M,D=x/2,P=y/2,F=v/2,L=g+1,k=M+1,N=0,H=0,z=new B;for(let j=0;j<k;j++){let ee=j*I-P;for(let ae=0;ae<L;ae++){let re=ae*R-D;z[_]=re*S,z[b]=ee*w,z[f]=F,l.push(z.x,z.y,z.z),z[_]=0,z[b]=0,z[f]=v>0?1:-1,h.push(z.x,z.y,z.z),u.push(ae/g),u.push(1-j/M),N+=1}}for(let j=0;j<M;j++)for(let ee=0;ee<g;ee++){let ae=d+ee+L*j,re=d+ee+L*(j+1),X=d+(ee+1)+L*(j+1),$=d+(ee+1)+L*j;c.push(ae,re,$),c.push(re,X,$),H+=6}o.addGroup(p,H,T),p+=H,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ui=class a extends Mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,p=[],m=[],_=[],b=[];for(let f=0;f<h;f++){let S=f*d-r;for(let w=0;w<l;w++){let x=w*u-s;m.push(x,-S,0),_.push(0,0,1),b.push(w/o),b.push(1-f/c)}}for(let f=0;f<c;f++)for(let S=0;S<o;S++){let w=S+l*f,x=S+l*(f+1),y=S+1+l*(f+1),v=S+1+l*f;p.push(w,x,v),p.push(x,y,v)}this.setIndex(p),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xa=class a extends Mt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+o,Math.PI),l=0,h=[],u=new B,d=new B,p=[],m=[],_=[],b=[];for(let f=0;f<=n;f++){let S=[],w=f/n,x=r+w*o,y=e*Math.cos(x),v=Math.sqrt(e*e-y*y),g=0;f===0&&r===0?g=.5/t:f===n&&c===Math.PI&&(g=-.5/t);for(let M=0;M<=t;M++){let T=M/t,R=i+T*s;u.x=-v*Math.cos(R),u.y=y,u.z=v*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),b.push(T+g,1-w),S.push(l++)}h.push(S)}for(let f=0;f<n;f++)for(let S=0;S<t;S++){let w=h[f][S+1],x=h[f][S],y=h[f+1][S],v=h[f+1][S+1];(f!==0||r>0)&&p.push(w,x,v),(f!==n-1||c<Math.PI)&&p.push(x,y,v)}this.setIndex(p),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function da(a){let e={};for(let t in a){e[t]={};for(let n in a[t]){let i=a[t][n];if(Gd(i))i.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Gd(i[0])){let s=[];for(let r=0,o=i.length;r<o;r++)s[r]=i[r].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function en(a){let e={};for(let t=0;t<a.length;t++){let n=da(a[t]);for(let i in n)e[i]=n[i]}return e}function Gd(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function Np(a){let e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function Wl(a){let e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var Pu={clone:da,merge:en},Pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=da(e.uniforms),this.uniformsGroups=Np(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ce().setHex(i.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(i.value);break;case"v3":this.uniforms[n].value=new B().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ue().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},uo=class extends Ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rn=class extends cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jt=class extends rn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ka=class extends cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fo=class extends cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ki(a,e){return!a||a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function Rs(a){return a!==void 0&&a.inTangents!==void 0&&a.outTangents!==void 0}function kp(a){function e(i,s){return a[i]-a[s]}let t=a.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Vd(a,e,t){let n=a.length,i=new a.constructor(n);for(let s=0,r=0;r!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)i[r++]=a[o+c]}return i}function Dp(a,e,t,n){let i=1,s=a[0];for(;s!==void 0&&s[n]===void 0;)s=a[i++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push(...r)),s=a[i++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=a[i++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=a[i++];while(s!==void 0)}var Zn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},po=class extends Zn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rl,endingEnd:rl}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],c=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case ol:s=e,o=2*t-n;break;case cl:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ol:r=e,c=2*n-t;break;case cl:r=1,c=n+i[1]-i[0];break;default:r=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),_=m*m,b=_*m,f=-d*b+2*d*_-d*m,S=(1+d)*b+(-1.5-2*d)*_+(-.5+d)*m+1,w=(-1-p)*b+(1.5+p)*_+.5*m,x=p*b-p*_;for(let y=0;y!==o;++y)s[y]=f*r[h+y]+S*r[l+y]+w*r[c+y]+x*r[u+y];return s}},mo=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=r[l+d]*u+r[c+d]*h;return s}},go=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},bo=class extends Zn{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(i-t),_=1-m;for(let b=0;b!==o;++b)s[b]=r[l+b]*_+r[c+b]*m;return s}let d=o*2,p=e-1;for(let m=0;m!==o;++m){let _=r[l+m],b=r[c+m],f=p*d+m*2,S=u[f],w=u[f+1],x=e*d+m*2,y=h[x],v=h[x+1],g=Fp(n,t,S,y,i);s[m]=Lu(g,_,w,v,b)}return s}};function Lu(a,e,t,n,i){let s=1-a;return s*s*s*e+3*s*s*a*t+3*s*a*a*n+a*a*a*i}function Up(a,e,t,n,i){let s=1-a;return 3*s*s*(t-e)+6*s*a*(n-t)+3*a*a*(i-n)}function Fp(a,e,t,n,i){let s=(a-e)/(i-e);for(let r=0;r<8;r++){let o=Lu(s,e,t,n,i)-a;if(Math.abs(o)<1e-10)break;let c=Up(s,e,t,n,i);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var ln=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ki(t,this.TimeBufferType),this.values=ki(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ki(e.times,Array),values:ki(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Rs(e.settings)&&(n.settings={inTangents:ki(e.settings.inTangents,Array),outTangents:ki(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qi:t=this.InterpolantFactoryMethodDiscrete;break;case $i:t=this.InterpolantFactoryMethodLinear;break;case Yr:t=this.InterpolantFactoryMethodSmooth;break;case sl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qi;case this.InterpolantFactoryMethodLinear:return $i;case this.InterpolantFactoryMethodSmooth:return Yr;case this.InterpolantFactoryMethodBezier:return sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Rs(this.settings)&&(Wd(this.settings.inTangents,e),Wd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Rs(this.settings)&&(jd(this.settings.inTangents,e),jd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Be("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){Be("KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(i!==void 0&&Kf(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Yr,s=e.length-1,r=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[d+m]||_!==t[p+m]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];let u=o*n,d=r*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Rs(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Wd(a,e){for(let t=0,n=a.length;t!==n;t+=2)a[t]+=e}function jd(a,e){for(let t=0,n=a.length;t!==n;t+=2)a[t]*=e}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=$i;var gi=class extends ln{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Qi;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}};Hs.prototype.ValueTypeName="color";var bi=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}};bi.prototype.ValueTypeName="number";var xo=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Rt.slerpFlat(s,0,r,l-o,r,l,c);return s}},xi=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends ln{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Qi;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}};Fi.prototype.ValueTypeName="vector";var Gs=class{constructor(e="",t=-1,n=[],i=xu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(zp(n[r]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=n.length;s!==r;++s)t.push(ln.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,r=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=kp(c);c=Vd(c,1,h),l=Vd(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),r.push(new bi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let r=[];for(let o in i)r.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return r}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Op(a){switch(a.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bi;case"vector":case"vector2":case"vector3":case"vector4":return Fi;case"color":return Hs;case"quaternion":return xi;case"bool":case"boolean":return gi;case"string":return vi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+a)}function zp(a){if(a.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Op(a.type);if(a.times===void 0){let n=[],i=[];Dp(a.keys,n,i,"value"),a.times=n,a.values=i}let t;return e.parse!==void 0?t=e.parse(a):t=new e(a.name,a.times,a.values,a.interpolation),Rs(a.settings)&&(t.settings={inTangents:ki(a.settings.inTangents,Float32Array),outTangents:ki(a.settings.outTangents,Float32Array)}),t}var Xn={enabled:!1,files:{},add:function(a,e){this.enabled!==!1&&(qd(a)||(this.files[a]=e))},get:function(a){if(this.enabled!==!1&&!qd(a))return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}};function qd(a){try{let e=a.slice(a.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var vo=class{constructor(e,t,n){let i=this,s=!1,r=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ku=new vo,Qn=class{constructor(e){this.manager=e!==void 0?e:ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Qn.DEFAULT_MATERIAL_NAME="__DEFAULT";var fi={},hl=class extends Error{constructor(e,t){super(e),this.response=t}},Ja=class extends Qn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Xn.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(fi[e]!==void 0){fi[e].push({onLoad:t,onProgress:n,onError:i});return}fi[e]=[],fi[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=fi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,m=p!==0,_=0,b=new ReadableStream({start(f){S();function S(){u.read().then(({done:w,value:x})=>{if(w)f.close();else{_+=x.byteLength;let y=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:p});for(let v=0,g=h.length;v<g;v++){let M=h[v];M.onProgress&&M.onProgress(y)}f.enqueue(x),S()}},w=>{f.error(w)})}}});return new Response(b)}else throw new hl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(m=>p.decode(m))}}}).then(l=>{Xn.add(`file:${e}`,l);let h=fi[e];delete fi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=fi[e];if(h===void 0)throw this.manager.itemError(e),l;delete fi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ta=new WeakMap,yo=class extends Qn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=Xn.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let u=Ta.get(r);u===void 0&&(u=[],Ta.set(r,u)),u.push({onLoad:t,onError:i})}return r}let o=ka("img");function c(){h(),t&&t(this);let u=Ta.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Ta.delete(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),Xn.remove(`image:${e}`);let d=Ta.get(this)||[];for(let p=0;p<d.length;p++){let m=d[p];m.onError&&m.onError(u)}Ta.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xn.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Vs=class extends Qn{constructor(e){super(e)}load(e,t,n,i){let s=new Pt,r=new yo(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Ya=class extends vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var nl=new ke,Xd=new B,Kd=new B,Za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xd),Kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nl,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,c=i?i.x/s.x:0,l=i?i.y/s.y:0;e.coordinateSystem===La||e.reversedDepth?t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xr=new B,Kr=new Rt,qn=new B,Ws=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xr,Kr,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xr,Kr,qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Xr,Kr,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xr,Kr,qn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Li=new B,Jd=new Le,Yd=new Le,Tt=class extends Ws{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Jd,Yd),t.subVectors(Yd,Jd)}setViewOffset(e,t,n,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Is*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/c,t-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dl=class extends Za{constructor(){super(new Tt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ea*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},js=class extends Ya{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new dl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ul=class extends Za{constructor(){super(new Tt(90,1,.5,500)),this.isPointLightShadow=!0}},sa=class extends Ya{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ul}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},yi=class extends Ws{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fl=class extends Za{constructor(){super(new yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_i=class extends Ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new fl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Mi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ra=class extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var il=new WeakMap,oa=class extends Qn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=Xn.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(l=>{il.has(r)===!0?(i&&i(il.get(r)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Xn.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),il.set(c,l),Xn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Xn.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ra=-90,Ia=1,Qa=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Tt(Ra,Ia,e,t);i.layers=this.layers,this.add(i);let s=new Tt(Ra,Ia,e,t);s.layers=this.layers,this.add(s);let r=new Tt(Ra,Ia,e,t);r.layers=this.layers,this.add(r);let o=new Tt(Ra,Ia,e,t);o.layers=this.layers,this.add(o);let c=new Tt(Ra,Ia,e,t);c.layers=this.layers,this.add(c);let l=new Tt(Ra,Ia,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,c]=t;for(let l of t)this.remove(l);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===La)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;e.isWebGLRenderer===!0?b=e.state.buffers.depth.getReversed():b=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,i),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},_o=class extends Tt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jl="\\[\\]\\.:\\/",Bp=new RegExp("["+jl+"]","g"),ql="[^"+jl+"]",Hp="[^"+jl.replace("\\.","")+"]",Gp=/((?:WC+[\/:])*)/.source.replace("WC",ql),Vp=/(WCOD+)?/.source.replace("WCOD",Hp),Wp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ql),jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ql),qp=new RegExp("^"+Gp+Vp+Wp+jp+"$"),Xp=["material","materials","bones","map"],Jr=["__proto__","constructor","prototype"],pl=class{constructor(e,t,n){let i=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class a{constructor(e,t,n){this.path=t,this.parsedPath=n||a.parseTrackName(t),this.node=a.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new a.Composite(e,t,n):new a(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bp,"")}static parseTrackName(e){let t=qp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Xp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=a.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jr.includes(n)||Jr.includes(t.objectIndex)||Jr.includes(i)||Jr.includes(s)){Be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(r[s]===void 0){Be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=pl;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lv=new Float32Array(1);var ml=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};function Xl(a,e,t,n){let i=Kp(n);switch(t){case Pl:return a*e;case rs:return a*e/i.components*i.byteLength;case Ao:return a*e/i.components*i.byteLength;case Nn:return a*e*2/i.components*i.byteLength;case To:return a*e*2/i.components*i.byteLength;case Ll:return a*e*3/i.components*i.byteLength;case Gt:return a*e*4/i.components*i.byteLength;case Ro:return a*e*4/i.components*i.byteLength;case Zs:case Qs:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case $s:case er:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Co:case Po:return Math.max(a,16)*Math.max(e,8)/4;case Io:case No:return Math.max(a,8)*Math.max(e,8)/2;case Lo:case ko:case Uo:case Fo:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Do:case tr:case Oo:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case zo:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Go:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case jo:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case qo:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case Yo:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case Zo:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case $o:case ec:case tc:return Math.ceil(a/4)*Math.ceil(e/4)*16;case nc:case ic:return Math.ceil(a/4)*Math.ceil(e/4)*8;case nr:case ac:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kp(a){switch(a){case dn:case Rl:return{byteLength:1,components:1};case ss:case Il:case $t:return{byteLength:2,components:1};case wo:case Eo:return{byteLength:2,components:4};case bn:case So:case Kt:return{byteLength:4,components:1};case Cl:case Nl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nf(){let a=null,e=!1,t=null,n=null;function i(s,r){n=a.requestAnimationFrame(i),t(s,r)}return{start:function(){e!==!0&&t!==null&&a!==null&&(n=a.requestAnimationFrame(i),e=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){a=s}}}function Yp(a){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,d=h.byteLength,p=a.createBuffer();a.bindBuffer(l,p),a.bufferData(l,h,u),c.onUploadCallback();let m;if(h instanceof Float32Array)m=a.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=a.HALF_FLOAT;else if(h instanceof Uint16Array)m=a.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=a.SHORT;else if(h instanceof Uint32Array)m=a.UNSIGNED_INT;else if(h instanceof Int32Array)m=a.INT;else if(h instanceof Int8Array)m=a.BYTE;else if(h instanceof Uint8Array)m=a.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(a.bindBuffer(h,c),d.length===0)a.bufferSubData(h,0,u);else{d.sort(i);let p=0;for(let m=1;m<d.length;m++){let _=d[p],b=d[m];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++p,d[p]=b)}d.length=p+1;for(let m=0,_=d.length;m<_;m++){let b=d[m];a.bufferSubData(h,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(a.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:s,remove:r,update:o}}var Zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qp=`#ifdef USE_ALPHAHASH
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
#endif`,$p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,im=`#ifdef USE_AOMAP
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
#endif`,am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hm=`#ifdef USE_IRIDESCENCE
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
#endif`,dm=`#ifdef USE_BUMPMAP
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ym=`#define PI 3.141592653589793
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
} // validated`,_m=`vec3 transformedNormal = objectNormal;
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
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Am="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,Om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gm=`#ifdef USE_ANISOTROPY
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
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xm=`PhysicalMaterial material;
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
#endif`,Km=`uniform sampler2D dfgLUT;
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
}`,Jm=`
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rg=`#if defined( USE_POINTS_UV )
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
#endif`,og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hg=`#if defined( USE_MORPHCOLORS )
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
#endif`,dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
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
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vg=`#ifdef USE_NORMALMAP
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
#endif`,yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dg=`float getShadowMask() {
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
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform float backgroundBlurriness;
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
}`,eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nb=`#include <common>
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
}`,ib=`#if DEPTH_PACKING == 3200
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
}`,ab=`#define DISTANCE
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
}`,sb=`#define DISTANCE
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
}`,rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ob=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cb=`uniform float scale;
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
}`,lb=`uniform vec3 diffuse;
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
}`,hb=`#include <common>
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
}`,db=`uniform vec3 diffuse;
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
}`,ub=`#define LAMBERT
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
}`,fb=`#define LAMBERT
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
}`,pb=`#define MATCAP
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
}`,mb=`#define MATCAP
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
}`,gb=`#define NORMAL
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
}`,bb=`#define NORMAL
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
}`,xb=`#define PHONG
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
}`,vb=`#define PHONG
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
}`,yb=`#define STANDARD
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
}`,_b=`#define STANDARD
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
}`,Mb=`#define TOON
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
}`,Sb=`#define TOON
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
}`,wb=`uniform float size;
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
}`,Eb=`uniform vec3 diffuse;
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
}`,Ab=`#include <common>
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
}`,Tb=`uniform vec3 color;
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
}`,Rb=`uniform float rotation;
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
}`,Ib=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Zp,alphahash_pars_fragment:Qp,alphamap_fragment:$p,alphamap_pars_fragment:em,alphatest_fragment:tm,alphatest_pars_fragment:nm,aomap_fragment:im,aomap_pars_fragment:am,batching_pars_vertex:sm,batching_vertex:rm,begin_vertex:om,beginnormal_vertex:cm,bsdfs:lm,iridescence_fragment:hm,bumpmap_pars_fragment:dm,clipping_planes_fragment:um,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:pm,clipping_planes_vertex:mm,color_fragment:gm,color_pars_fragment:bm,color_pars_vertex:xm,color_vertex:vm,common:ym,defaultnormal_vertex:_m,displacementmap_pars_vertex:Mm,displacementmap_vertex:Sm,emissivemap_fragment:wm,emissivemap_pars_fragment:Em,colorspace_fragment:Am,colorspace_pars_fragment:Tm,envmap_fragment:Rm,envmap_common_pars_fragment:Im,envmap_pars_fragment:Cm,envmap_pars_vertex:Nm,envmap_physical_pars_fragment:Gm,envmap_vertex:Pm,fog_vertex:Lm,fog_pars_vertex:km,fog_fragment:Dm,fog_pars_fragment:Um,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Om,lights_lambert_fragment:zm,lights_lambert_pars_fragment:Bm,lights_pars_begin:Hm,lights_toon_fragment:Vm,lights_toon_pars_fragment:Wm,lights_phong_fragment:jm,lights_phong_pars_fragment:qm,lights_physical_fragment:Xm,lights_physical_pars_fragment:Km,lights_fragment_begin:Jm,lights_fragment_maps:Ym,lights_fragment_end:Zm,lightprobes_pars_fragment:Qm,logdepthbuf_fragment:$m,logdepthbuf_pars_fragment:eg,logdepthbuf_pars_vertex:tg,logdepthbuf_vertex:ng,map_fragment:ig,map_pars_fragment:ag,map_particle_fragment:sg,map_particle_pars_fragment:rg,metalnessmap_fragment:og,metalnessmap_pars_fragment:cg,morphinstance_vertex:lg,morphcolor_vertex:hg,morphnormal_vertex:dg,morphtarget_pars_vertex:ug,morphtarget_vertex:fg,normal_fragment_begin:pg,normal_fragment_maps:mg,normal_pars_fragment:gg,normal_pars_vertex:bg,normal_vertex:xg,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:yg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:Sg,opaque_fragment:wg,packing:Eg,premultiplied_alpha_fragment:Ag,project_vertex:Tg,dithering_fragment:Rg,dithering_pars_fragment:Ig,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Lg,shadowmap_vertex:kg,shadowmask_pars_fragment:Dg,skinbase_vertex:Ug,skinning_pars_vertex:Fg,skinning_vertex:Og,skinnormal_vertex:zg,specularmap_fragment:Bg,specularmap_pars_fragment:Hg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Vg,transmission_fragment:Wg,transmission_pars_fragment:jg,uv_pars_fragment:qg,uv_pars_vertex:Xg,uv_vertex:Kg,worldpos_vertex:Jg,background_vert:Yg,background_frag:Zg,backgroundCube_vert:Qg,backgroundCube_frag:$g,cube_vert:eb,cube_frag:tb,depth_vert:nb,depth_frag:ib,distance_vert:ab,distance_frag:sb,equirect_vert:rb,equirect_frag:ob,linedashed_vert:cb,linedashed_frag:lb,meshbasic_vert:hb,meshbasic_frag:db,meshlambert_vert:ub,meshlambert_frag:fb,meshmatcap_vert:pb,meshmatcap_frag:mb,meshnormal_vert:gb,meshnormal_frag:bb,meshphong_vert:xb,meshphong_frag:vb,meshphysical_vert:yb,meshphysical_frag:_b,meshtoon_vert:Mb,meshtoon_frag:Sb,points_vert:wb,points_frag:Eb,shadow_vert:Ab,shadow_frag:Tb,sprite_vert:Rb,sprite_frag:Ib},or=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Os(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qa(5,5,5),s=new Ht({name:"CubemapFromEquirect",uniforms:da(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:la});s.uniforms.tEquirect.value=t;let r=new lt(i,s),o=t.minFilter;return t.minFilter===Xt&&(t.minFilter=rt),new Qa(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}},hc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qa(1,10,null),this._boxMesh=new lt(new qa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===wi||e.mapping===zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Du(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Du(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dc(a,e,t){return new or(a,{minFilter:Xt,generateMipmaps:e,type:$t,colorSpace:an,depthBuffer:t})}function hs(a,e,t){return new Ht({name:a,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:qt,blending:la,depthTest:!1,depthWrite:!1})}function Du(a){return hs(a+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uu(a){return hs(a+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cb=256,Fu=256,Nb=512,Yl=class{constructor(e){this._cubeMapGenerator=new hc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(ar(6/s),16),Cb),o=Math.min(2*r,Fu),c=2/o,l=2/r,h=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=dc(r,!1,!1),n.texture.minFilter=rt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Pb());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===wi||e.mapping===zi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(ar(i),Fu),Nb);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Pb(){return hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},ai={basic:{uniforms:en([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:en([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:en([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:en([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:en([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new ce(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:en([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:en([Me.points,Me.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:en([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:en([Me.common,Me.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:en([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:en([Me.sprite,Me.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:en([Me.common,Me.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:en([Me.lights,Me.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};ai.physical={uniforms:en([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var cc={r:0,b:0,g:0},Lb=new ke,af=new Ue;af.set(-1,0,0,0,1,0,0,0,1);function kb(a,e,t,n,i,s){let r=new ce(0),o=i===!0?0:1,c,l,h=null,u=0,d=null,p=new WeakMap,m=null;function _(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let g=v.mapping;(g===wi||g===zi||g===Ks||g===Js)&&y.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=b(y):v=e.get(v)}return v}function b(y){let v=y.background,g=p.get(y);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(y,g));let M=y.backgroundBlurriness;if(g.texture!==v||g.version!==v.pmremVersion||g.blurriness!==M){let T=v.image;if(!(T&&(v.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;m===null&&(m=new Yl(a)),g.renderTarget=m.fromTexture(v,M,g.renderTarget),g.texture!==v&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),v.addEventListener("dispose",g.onTextureDispose),g.texture=v),g.version=v.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function f(y){let v=!1,g=_(y);g===null?w(r,o):g&&g.isColor&&(w(g,1),v=!0);let M=a.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(a.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function S(y,v){let g=_(v);g&&g.isCubeTexture?(l===void 0&&(l=new lt(new qa(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:da(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Lb.makeRotationFromEuler(v.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(af),l.material.toneMapped=Je.getTransfer(g.colorSpace)!==ot,(h!==g||u!==g.version||d!==a.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=a.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new lt(new Ui(2,2),new Ht({name:"BackgroundMaterial",uniforms:da(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Je.getTransfer(g.colorSpace)!==ot,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==a.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=a.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function w(y,v){y.getRGB(cc,Wl(a)),t.buffers.color.setClear(cc.r,cc.g,cc.b,v,s)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return r},setClearColor:function(y,v=1){r.set(y),o=v,w(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,w(r,o)},render:f,addToRenderList:S,dispose:x}}function Db(a,e){let t=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,r=!1;function o(I,D,P,F,L){let k=!1,N=u(I,F,P,D);s!==N&&(s=N,l(s.object)),k=p(I,F,P,L),k&&m(I,F,P,L),L!==null&&e.update(L,a.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,x(I,D,P,F),L!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return a.createVertexArray()}function l(I){return a.bindVertexArray(I)}function h(I){return a.deleteVertexArray(I)}function u(I,D,P,F){let L=F.wireframe===!0,k=n[D.id];k===void 0&&(k={},n[D.id]=k);let N=I.isInstancedMesh===!0?I.id:0,H=k[N];H===void 0&&(H={},k[N]=H);let z=H[P.id];z===void 0&&(z={},H[P.id]=z);let j=z[L];return j===void 0&&(j=d(c()),z[L]=j),j}function d(I){let D=[],P=[],F=[];for(let L=0;L<t;L++)D[L]=0,P[L]=0,F[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:F,object:I,attributes:{},index:null}}function p(I,D,P,F){let L=s.attributes,k=D.attributes,N=0,H=P.getAttributes();for(let z in H)if(H[z].location>=0){let ee=L[z],ae=k[z];if(ae===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor)),ee===void 0||ee.attribute!==ae||ae&&ee.data!==ae.data)return!0;N++}return s.attributesNum!==N||s.index!==F}function m(I,D,P,F){let L={},k=D.attributes,N=0,H=P.getAttributes();for(let z in H)if(H[z].location>=0){let ee=k[z];ee===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor));let ae={};ae.attribute=ee,ee&&ee.data&&(ae.data=ee.data),L[z]=ae,N++}s.attributes=L,s.attributesNum=N,s.index=F}function _(){let I=s.newAttributes;for(let D=0,P=I.length;D<P;D++)I[D]=0}function b(I){f(I,0)}function f(I,D){let P=s.newAttributes,F=s.enabledAttributes,L=s.attributeDivisors;P[I]=1,F[I]===0&&(a.enableVertexAttribArray(I),F[I]=1),L[I]!==D&&(a.vertexAttribDivisor(I,D),L[I]=D)}function S(){let I=s.newAttributes,D=s.enabledAttributes;for(let P=0,F=D.length;P<F;P++)D[P]!==I[P]&&(a.disableVertexAttribArray(P),D[P]=0)}function w(I,D,P,F,L,k,N){N===!0?a.vertexAttribIPointer(I,D,P,L,k):a.vertexAttribPointer(I,D,P,F,L,k)}function x(I,D,P,F){_();let L=F.attributes,k=P.getAttributes(),N=D.defaultAttributeValues;for(let H in k){let z=k[H];if(z.location>=0){let j=L[H];if(j===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){let ee=j.normalized,ae=j.itemSize,re=e.get(j);if(re===void 0)continue;let X=re.buffer,$=re.type,se=re.bytesPerElement,_e=$===a.INT||$===a.UNSIGNED_INT||j.gpuType===So;if(j.isInterleavedBufferAttribute){let de=j.data,Ge=de.isInterleavedBuffer===!0?de.stride:de.itemSize,yt=j.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let De=0;De<z.locationSize;De++)f(z.location+De,de.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let De=0;De<z.locationSize;De++)b(z.location+De);a.bindBuffer(a.ARRAY_BUFFER,X);for(let De=0;De<z.locationSize;De++)w(z.location+De,ae/z.locationSize,$,ee,Ge*se,(yt+ae/z.locationSize*De)*se,_e)}else{if(j.isInstancedBufferAttribute){for(let de=0;de<z.locationSize;de++)f(z.location+de,j.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let de=0;de<z.locationSize;de++)b(z.location+de);a.bindBuffer(a.ARRAY_BUFFER,X);for(let de=0;de<z.locationSize;de++)w(z.location+de,ae/z.locationSize,$,ee,ae*se,ae/z.locationSize*de*se,_e)}}else if(N!==void 0){let ee=N[H];if(ee!==void 0)switch(ee.length){case 2:a.vertexAttrib2fv(z.location,ee);break;case 3:a.vertexAttrib3fv(z.location,ee);break;case 4:a.vertexAttrib4fv(z.location,ee);break;default:a.vertexAttrib1fv(z.location,ee)}}}}S()}function y(){T();for(let I in n){let D=n[I];for(let P in D){let F=D[P];for(let L in F){let k=F[L];for(let N in k)h(k[N].object),delete k[N];delete F[L]}}delete n[I]}}function v(I){if(n[I.id]===void 0)return;let D=n[I.id];for(let P in D){let F=D[P];for(let L in F){let k=F[L];for(let N in k)h(k[N].object),delete k[N];delete F[L]}}delete n[I.id]}function g(I){for(let D in n){let P=n[D];for(let F in P){let L=P[F];if(L[I.id]===void 0)continue;let k=L[I.id];for(let N in k)h(k[N].object),delete k[N];delete L[I.id]}}}function M(I){for(let D in n){let P=n[D],F=I.isInstancedMesh===!0?I.id:0,L=P[F];if(L!==void 0){for(let k in L){let N=L[k];for(let H in N)h(N[H].object),delete N[H];delete L[k]}delete P[F],Object.keys(P).length===0&&delete n[D]}}}function T(){R(),r=!0,s!==i&&(s=i,l(s.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:R,dispose:y,releaseStatesOfGeometry:v,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:b,disableUnusedAttributes:S}}function Ub(a,e,t){let n;function i(c){n=c}function s(c,l){a.drawArrays(n,c,l),t.update(l,n,1)}function r(c,l,h){h!==0&&(a.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p];t.update(d,n,1)}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function Fb(a,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");i=a.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(g){return!(g!==Gt&&n.convert(g)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===$t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==dn&&g!==Kt&&!M&&n.convert(g)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ne("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),m=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=a.getParameter(a.MAX_TEXTURE_SIZE),b=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),f=a.getParameter(a.MAX_VERTEX_ATTRIBS),S=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),w=a.getParameter(a.MAX_VARYING_VECTORS),x=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),y=a.getParameter(a.MAX_SAMPLES),v=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:b,maxAttributes:f,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:x,maxSamples:y,samples:v}}function Ob(a){let e=this,t=null,n=0,i=!1,s=!1,r=new Bn,o=new Ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,_=u.clipIntersection,b=u.clipShadows,f=a.get(u);if(!i||m===null||m.length===0||s&&!b)s?h(null):l();else{let S=s?0:n,w=S*4,x=f.clippingState||null;c.value=x,x=h(m,d,w,p);for(let y=0;y!==w;++y)x[y]=t[y];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,m){let _=u!==null?u.length:0,b=null;if(_!==0){if(b=c.value,m!==!0||b===null){let f=p+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(b===null||b.length<f)&&(b=new Float32Array(f));for(let w=0,x=p;w!==_;++w,x+=4)r.copy(u[w]).applyMatrix4(S,o),r.normal.toArray(b,x),b[x+3]=r.constant}c.value=b,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,b}}var Ou=256,zb=3,Bb=20,sf=256,rf=16,Hb=3,Gb=new B,Vb=new ce,ls=class a{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:o=Gb}=s,c=this._renderer;this._setSize(r);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(Vb));let b=new Qa(n,i,h);return b.position.copy(o),b.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ou,ar(e))}_fromTexture(e,t){e.mapping===wi||e.mapping===zi?this._setSize(e.image.length===0?Ou:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dc(e,!1,!1),n=Math.log2(e)-zb;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Wb(),this._integrationMaterial=jb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/rf);for(let r=0;r<=n;r++){let o=a.lodToRoughness(r,n);if(r>n-Hb)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(sf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qb());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function Wb(){return hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sf}u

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
	`)}function jb(){return hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rf}},`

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
	`)}function qb(){return hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bb}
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
	`)}function Xb(a){let e=new WeakMap,t=new WeakMap,n=null;function i(d,p=!1){return d==null?null:p?r(d):s(d)}function s(d){if(d&&d.isTexture){let p=d.mapping;if(p===Ks||p===Js)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new or(m.height);return _.fromEquirectangularTexture(a,d),e.set(d,_),d.addEventListener("dispose",l),o(_.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Ks||p===Js,_=p===wi||p===zi;if(m||_){let b=t.get(d),f=b!==void 0?b.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new ls(a)),b=m?n.fromEquirectangular(d,b):n.fromCubemap(d,b),b.texture.pmremVersion=d.pmremVersion,t.set(d,b),b.texture;if(b!==void 0)return b.texture;{let S=d.image;return m&&S&&S.height>0||_&&S&&c(S)?(n===null&&(n=new ls(a)),b=m?n.fromEquirectangular(d):n.fromCubemap(d),b.texture.pmremVersion=d.pmremVersion,t.set(d,b),d.addEventListener("dispose",h),b.texture):null}}}return d}function o(d,p){return p===Ks?d.mapping=wi:p===Js&&(d.mapping=zi),d}function c(d){let p=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&p++;return p===m}function l(d){let p=d.target;p.removeEventListener("dispose",l);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Kb(a){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=a.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Rn("WebGLRenderer: "+n+" extension not supported."),i}}}function Jb(a,e,t,n){let i={},s=new WeakMap,r=new FinalizationRegistry(m=>delete i[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let b in m.attributes)e.remove(m.attributes[b]);m.removeEventListener("dispose",o),delete i[m.id],r.unregister(m);let _=s.get(m);_&&(e.remove(_),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),r.register(_,_.id,_),t.memory.geometries++),_}function h(m){let _=m.attributes;for(let b in _)e.update(_[b],a.ARRAY_BUFFER)}function u(m){let _=m.index,b=m.attributes.position,f=0;if(b===void 0)return;let S=_!==null?_.count:b.count-1,w=b.count>=65535?za:Oa,x=new w(Math.ceil(S/3)*6,1),y=x.array;if(_!==null){let g=_.array;f=_.version;for(let M=0,T=0;M<S;M+=3){let R=g[M+0],I=g[M+1],D=g[M+2];y[T++]=R,y[T++]=I,y[T++]=I,y[T++]=D,y[T++]=D,y[T++]=R}}else{f=b.version;for(let g=0,M=0;g<S;g+=3){let T=g+0,R=g+1,I=g+2;y[M++]=T,y[M++]=R,y[M++]=R,y[M++]=I,y[M++]=I,y[M++]=T}}x.version=f;let v=s.get(m);v&&e.remove(v),s.set(m,x)}function d(m){let _=s.get(m);if(_){let b=m.index;b!==null&&_.version<b.version&&u(m)}else u(m);return s.get(m)}function p(){for(let m in i){let _=i[m].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:p}}function Yb(a,e,t){let n;function i(u){n=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function c(u,d){a.drawElements(n,d,s,u*r),t.update(d,n,1)}function l(u,d,p){p!==0&&(a.drawElementsInstanced(n,d,s,u*r,p),t.update(d,n,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,p);let _=0;for(let b=0;b<p;b++)_+=d[b];t.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Zb(a){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case a.TRIANGLES:t.triangles+=o*(s/3);break;case a.LINES:t.lines+=o*(s/2);break;case a.LINE_STRIP:t.lines+=o*(s-1);break;case a.LINE_LOOP:t.lines+=o*s;break;case a.POINTS:t.points+=o*s;break;default:Be("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Qb(a,e,t){let n=new WeakMap,i=new Fe;function s(r,o,c){let l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let T=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,b=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],w=0;p===!0&&(w=1),m===!0&&(w=2),_===!0&&(w=3);let x=o.attributes.position.count*w,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let v=new Float32Array(x*y*4*u),g=new ta(v,x,y,u);g.type=Kt,g.needsUpdate=!0;let M=w*4;for(let R=0;R<u;R++){let I=b[R],D=f[R],P=S[R],F=x*y*4*R;for(let L=0;L<I.count;L++){let k=L*M;p===!0&&(i.fromBufferAttribute(I,L),v[F+k+0]=i.x,v[F+k+1]=i.y,v[F+k+2]=i.z,v[F+k+3]=0),m===!0&&(i.fromBufferAttribute(D,L),v[F+k+4]=i.x,v[F+k+5]=i.y,v[F+k+6]=i.z,v[F+k+7]=0),_===!0&&(i.fromBufferAttribute(P,L),v[F+k+8]=i.x,v[F+k+9]=i.y,v[F+k+10]=i.z,v[F+k+11]=P.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Le(x,y)},n.set(o,d),o.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(a,"morphTexture",r.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let m=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(a,"morphTargetBaseInfluence",m),c.getUniforms().setValue(a,"morphTargetInfluences",l)}c.getUniforms().setValue(a,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(a,"morphTargetsTextureSize",d.size)}return{update:s}}function $b(a,e,t,n,i){let s=new WeakMap;function r(l){let h=i.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(t.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,a.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function o(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var e0={[yl]:"LINEAR_TONE_MAPPING",[_l]:"REINHARD_TONE_MAPPING",[Ml]:"CINEON_TONE_MAPPING",[Sl]:"ACES_FILMIC_TONE_MAPPING",[El]:"AGX_TONE_MAPPING",[Al]:"NEUTRAL_TONE_MAPPING",[wl]:"CUSTOM_TONE_MAPPING"};function t0(a,e,t,n,i,s){let r=new Bt(e,t,{type:a,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Mt;h.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new zt([0,2,0,0,2,0],2));let u=new uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new lt(h,u),p=new yi(-1,1,1,-1,0,1),m=null,_=null,b=!1,f,S=null,w=[],x=!1,y=performance.now();this.setSize=function(v,g){r.setSize(v,g),o!==null&&o.setSize(v,g),c!==null&&c.setSize(v,g);for(let M=0;M<w.length;M++){let T=w[M];T.setSize&&T.setSize(v,g)}},this.setEffects=function(v){w=v,x=w.length>0&&w[0].isRenderPass===!0;let g=r.width,M=r.height;w.length>0&&o===null&&(o=new Bt(g,M,{type:$t,depthBuffer:!1,stencilBuffer:!1}),c=new Bt(g,M,{type:$t,depthBuffer:!1,stencilBuffer:!1}));let T=i===!0&&w.some(R=>R.needsDepthTexture===!0);T!==(r.depthTexture!==null)&&(T===!0&&l===null&&(l=new Vn(g,M),s===!0&&(l.format=ti,l.type=ha)),r.dispose(),r.depthTexture=T?l:null,r.resolveDepthBuffer=T,r.storeMultisampledDepthBuffer=T);for(let R=0;R<w.length;R++){let I=w[R];I.setSize&&I.setSize(g,M),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(v,g){if(b||v.toneMapping===ei&&w.length===0)return!1;if(S=g,g!==null){let M=g.width,T=g.height;(r.width!==M||r.height!==T)&&this.setSize(M,T)}return x===!1&&v.setRenderTarget(r),f=v.toneMapping,v.toneMapping=ei,!0},this.hasRenderPass=function(){return x},this.end=function(v){v.toneMapping=f,b=!0;let g=performance.now(),M=(g-y)/1e3;y=g;let T=r,R=o;for(let I=0;I<w.length;I++){let D=w[I];D.enabled!==!1&&(D.render(v,R,T,M),D.needsSwap!==!1&&(T=R,R=R===o?c:o))}if(m!==v.outputColorSpace||_!==v.toneMapping){m=v.outputColorSpace,_=v.toneMapping,u.defines={},Je.getTransfer(m)===ot&&(u.defines.SRGB_TRANSFER="");let I=e0[_];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,v.setRenderTarget(S),v.render(d,p),S=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var of=new Pt,cf=new Vn(1,1),lf=new zs(1),hf=new ta,df=new oo,uf=new Os,zu=[],Bu=[],Hu=new Float32Array(16),Gu=new Float32Array(9),Vu=new Float32Array(4);function ds(a,e,t){let n=a[0];if(n<=0||n>0)return a;let i=e*t,s=zu[i];if(s===void 0&&(s=new Float32Array(i),zu[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,a[r].toArray(s,o)}return s}function Dt(a,e){if(a.length!==e.length)return!1;for(let t=0,n=a.length;t<n;t++)if(a[t]!==e[t])return!1;return!0}function Ut(a,e){for(let t=0,n=e.length;t<n;t++)a[t]=e[t]}function fc(a,e){let t=Bu[e];t===void 0&&(t=new Int32Array(e),Bu[e]=t);for(let n=0;n!==e;++n)t[n]=a.allocateTextureUnit();return t}function n0(a,e){let t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function i0(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;a.uniform2fv(this.addr,e),Ut(t,e)}}function a0(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;a.uniform3fv(this.addr,e),Ut(t,e)}}function s0(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;a.uniform4fv(this.addr,e),Ut(t,e)}}function r0(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;Vu.set(n),a.uniformMatrix2fv(this.addr,!1,Vu),Ut(t,n)}}function o0(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;Gu.set(n),a.uniformMatrix3fv(this.addr,!1,Gu),Ut(t,n)}}function c0(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;Hu.set(n),a.uniformMatrix4fv(this.addr,!1,Hu),Ut(t,n)}}function l0(a,e){let t=this.cache;e=Number(e),t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function h0(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;a.uniform2iv(this.addr,e),Ut(t,e)}}function d0(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;a.uniform3iv(this.addr,e),Ut(t,e)}}function u0(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;a.uniform4iv(this.addr,e),Ut(t,e)}}function f0(a,e){let t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function p0(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;a.uniform2uiv(this.addr,e),Ut(t,e)}}function m0(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;a.uniform3uiv(this.addr,e),Ut(t,e)}}function g0(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;a.uniform4uiv(this.addr,e),Ut(t,e)}}function pc(a){return a.version===0&&(a.compareFunction=Fl,a.needsUpdate=!0),a}function b0(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let s;this.type===a.SAMPLER_2D_SHADOW?s=pc(cf):s=of,t.setTexture2D(e||s,i)}function x0(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||df,i)}function v0(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let s;this.type===a.SAMPLER_CUBE_SHADOW?s=pc(lf):s=uf,t.setTextureCube(e||s,i)}function y0(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||hf,i)}function _0(a){switch(a){case 5126:return n0;case 35664:return i0;case 35665:return a0;case 35666:return s0;case 35674:return r0;case 35675:return o0;case 35676:return c0;case 5124:case 35670:return l0;case 35667:case 35671:return h0;case 35668:case 35672:return d0;case 35669:case 35673:return u0;case 5125:return f0;case 36294:return p0;case 36295:return m0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return x0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return y0}}function M0(a,e){a.uniform1fv(this.addr,e)}function S0(a,e){let t=ds(e,this.size,2);a.uniform2fv(this.addr,t)}function w0(a,e){let t=ds(e,this.size,3);a.uniform3fv(this.addr,t)}function E0(a,e){let t=ds(e,this.size,4);a.uniform4fv(this.addr,t)}function A0(a,e){let t=ds(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function T0(a,e){let t=ds(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function R0(a,e){let t=ds(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function I0(a,e){a.uniform1iv(this.addr,e)}function C0(a,e){a.uniform2iv(this.addr,e)}function N0(a,e){a.uniform3iv(this.addr,e)}function P0(a,e){a.uniform4iv(this.addr,e)}function L0(a,e){a.uniform1uiv(this.addr,e)}function k0(a,e){a.uniform2uiv(this.addr,e)}function D0(a,e){a.uniform3uiv(this.addr,e)}function U0(a,e){a.uniform4uiv(this.addr,e)}function F0(a,e,t){let n=this.cache,i=e.length,s=fc(t,i);Dt(n,s)||(a.uniform1iv(this.addr,s),Ut(n,s));let r;this.type===a.SAMPLER_2D_SHADOW?r=pc(cf):r=of;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||r,s[o])}function O0(a,e,t){let n=this.cache,i=e.length,s=fc(t,i);Dt(n,s)||(a.uniform1iv(this.addr,s),Ut(n,s));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||df,s[r])}function z0(a,e,t){let n=this.cache,i=e.length,s=fc(t,i);Dt(n,s)||(a.uniform1iv(this.addr,s),Ut(n,s));let r;this.type===a.SAMPLER_CUBE_SHADOW?r=pc(lf):r=uf;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||r,s[o])}function B0(a,e,t){let n=this.cache,i=e.length,s=fc(t,i);Dt(n,s)||(a.uniform1iv(this.addr,s),Ut(n,s));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||hf,s[r])}function H0(a){switch(a){case 5126:return M0;case 35664:return S0;case 35665:return w0;case 35666:return E0;case 35674:return A0;case 35675:return T0;case 35676:return R0;case 5124:case 35670:return I0;case 35667:case 35671:return C0;case 35668:case 35672:return N0;case 35669:case 35673:return P0;case 5125:return L0;case 36294:return k0;case 36295:return D0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return B0}}var Zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_0(t.type)}},Ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=H0(t.type)}},$l=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Kl=/(\w+)(\])?(\[|\.)?/g;function Wu(a,e){a.seq.push(e),a.map[e.id]=e}function G0(a,e,t){let n=a.name,i=n.length;for(Kl.lastIndex=0;;){let s=Kl.exec(n),r=Kl.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===i){Wu(t,l===void 0?new Zl(o,a,e):new Ql(o,a,e));break}else{let u=t.map[o];u===void 0&&(u=new $l(o),Wu(t,u)),t=u}}}var cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);G0(o,c,this)}let i=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):s.push(r);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in t&&n.push(r)}return n}};function ju(a,e,t){let n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n}var V0=37297,W0=0;function j0(a,e){let t=a.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=i;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var qu=new Ue;function q0(a){Je._getMatrix(qu,Je.workingColorSpace,a);let e=`mat3( ${qu.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(a)){case Ns:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function Xu(a,e,t){let n=a.getShaderParameter(e,a.COMPILE_STATUS),s=(a.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+j0(a.getShaderSource(e),o)}else return s}function X0(a,e){let t=q0(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var K0={[yl]:"Linear",[_l]:"Reinhard",[Ml]:"Cineon",[Sl]:"ACESFilmic",[El]:"AgX",[Al]:"Neutral",[wl]:"Custom"};function J0(a,e){let t=K0[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lc=new B;function Y0(){Je.getLuminanceCoefficients(lc);let a=lc.x.toFixed(4),e=lc.y.toFixed(4),t=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z0(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function Q0(a){let e=[];for(let t in a){let n=a[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $0(a,e){let t={},n=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=a.getActiveAttrib(e,i),r=s.name,o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:a.getAttribLocation(e,r),locationSize:o}}return t}function rr(a){return a!==""}function Ku(a,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ju(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(a){return a.replace(ex,tx)}function tx(a,e){let t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return eh(t)}var nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(a){return a.replace(nx,ix)}function ix(a,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Zu(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var ax={[ca]:"SHADOWMAP_TYPE_PCF",[$a]:"SHADOWMAP_TYPE_VSM"};function sx(a){return ax[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rx={[zi]:"ENVMAP_MODE_REFRACTION"};function ox(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":rx[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cx={[vl]:"ENVMAP_BLENDING_MULTIPLY",[mu]:"ENVMAP_BLENDING_MIX",[gu]:"ENVMAP_BLENDING_ADD"};function lx(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":cx[a.combine]||"ENVMAP_BLENDING_NONE"}function hx(a,e,t,n){let i=a.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,c=sx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ox(t),u=lx(t),d=Z0(t),p=Q0(s),m=i.createProgram(),_,b,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(rr).join(`
`),_.length>0&&(_+=`
`),b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(rr).join(`
`),b.length>0&&(b+=`
`)):(_=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),b=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?We.tonemapping_pars_fragment:"",t.toneMapping!==ei?J0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,X0("linearToOutputTexel",t.outputColorSpace),Y0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rr).join(`
`)),r=eh(r),r=Ku(r,t),r=Ju(r,t),o=eh(o),o=Ku(o,t),o=Ju(o,t),r=Yu(r),o=Yu(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,b=["#define varying in",t.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let S=f+_+r,w=f+b+o,x=ju(i,i.VERTEX_SHADER,S),y=ju(i,i.FRAGMENT_SHADER,w);i.attachShader(m,x),i.attachShader(m,y),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function v(R){if(a.debug.checkShaderErrors){let I=i.getProgramInfoLog(m)||"",D=i.getShaderInfoLog(x)||"",P=i.getShaderInfoLog(y)||"",F=I.trim(),L=D.trim(),k=P.trim(),N=!0,H=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(N=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,m,x,y);else{let z=Xu(i,x,"vertex"),j=Xu(i,y,"fragment");Be("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+z+`
`+j)}else F!==""?Ne("WebGLProgram: Program Info Log:",F):(L===""||k==="")&&(H=!1);H&&(R.diagnostics={runnable:N,programLog:F,vertexShader:{log:L,prefix:_},fragmentShader:{log:k,prefix:b}})}i.deleteShader(x),i.deleteShader(y),g=new cs(i,m),M=$0(i,m)}let g;this.getUniforms=function(){return g===void 0&&v(this),g};let M;this.getAttributes=function(){return M===void 0&&v(this),M};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,V0)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W0++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=y,this}var dx=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nh(e),t.set(e,n)),n}},nh=class{constructor(e){this.id=dx++,this.code=e,this.usedTimes=0}};function ux(a){return a===Nn||a===tr||a===nr}function fx(a,e,t,n,i,s){let r=new Ls,o=new th,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return c.add(g),g===0?"uv":`uv${g}`}function m(g,M,T,R,I,D){let P=R.fog,F=I.geometry,L=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,N=e.get(g.envMap||L,k),H=d[g.type],z=n.precision;g.precision!==null&&(z=n.getMaxPrecision(g.precision),z!==g.precision&&Ne("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead."));let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ee=j!==void 0?j.length:0,ae=0;F.morphAttributes.position!==void 0&&(ae=1),F.morphAttributes.normal!==void 0&&(ae=2),F.morphAttributes.color!==void 0&&(ae=3);let re,X,$,se;if(H){let ye=ai[H];re=ye.vertexShader,X=ye.fragmentShader}else{re=g.vertexShader,X=g.fragmentShader;let ye=o.getVertexShaderStage(g),Xe=o.getFragmentShaderStage(g);o.update(g,ye,Xe),$=ye.id,se=Xe.id}let _e=a.getRenderTarget(),de=a.state.buffers.depth.getReversed(),Ge=I.isInstancedMesh===!0,yt=I.isBatchedMesh===!0,De=!!g.map,tt=!!g.matcap,dt=!!N,Ke=dt&&N.isPMREMTexture===!0,Vt=!!g.aoMap,wt=!!g.lightMap,Mn=!!g.bumpMap&&g.wireframe===!1,gt=!!g.normalMap,Ln=!!g.displacementMap,Wt=!!g.emissiveMap,un=!!g.metalnessMap,Sn=!!g.roughnessMap,wn=g.anisotropy>0,G=g.clearcoat>0,En=g.diffuseRoughness>0,bt=g.dispersion>0,xt=g.retroreflectivity>0,ue=g.iridescence>0,Lt=g.sheen>0,Oe=g.transmission>0,Ve=wn&&!!g.anisotropyMap,C=G&&!!g.clearcoatMap,E=G&&!!g.clearcoatNormalMap,V=G&&!!g.clearcoatRoughnessMap,te=En&&!!g.diffuseRoughnessMap,Q=ue&&!!g.iridescenceMap,le=ue&&!!g.iridescenceThicknessMap,fe=Lt&&!!g.sheenColorMap,Y=Lt&&!!g.sheenRoughnessMap,Z=!!g.specularMap,he=!!g.specularColorMap,Ee=!!g.specularIntensityMap,U=Oe&&!!g.transmissionMap,J=Oe&&!!g.thicknessMap,ne=!!g.gradientMap,oe=!!g.alphaMap,ge=g.alphaTest>0,ve=!!g.alphaHash,ze=!!g.extensions,ie=ei;g.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(ie=a.toneMapping);let je=Ke?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Ce={shaderID:H,shaderType:g.type,shaderName:g.name,vertexShader:re,fragmentShader:X,defines:g.defines,customVertexShaderID:$,customFragmentShaderID:se,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:yt,batchingColor:yt&&I._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&I.instanceColor!==null,instancingMorph:Ge&&I.morphTexture!==null,outputColorSpace:_e===null?a.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:De,matcap:tt,envMap:dt,envMapMode:dt&&N.mapping,envMapPMREM:Ke,envMapMaxLod:Ke?je.length-1:null,envMapSize:Ke?je[0].width:null,aoMap:Vt,lightMap:wt,bumpMap:Mn,normalMap:gt,displacementMap:Ln,emissiveMap:Wt,normalMapObjectSpace:gt&&g.normalMapType===yu,normalMapTangentSpace:gt&&g.normalMapType===sc,packedNormalMap:gt&&g.normalMapType===sc&&ux(g.normalMap.format),metalnessMap:un,roughnessMap:Sn,anisotropy:wn,anisotropyMap:Ve,clearcoat:G,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:En,diffuseRoughnessMap:te,dispersion:bt,retroreflection:xt,iridescence:ue,iridescenceMap:Q,iridescenceThicknessMap:le,sheen:Lt,sheenColorMap:fe,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:he,specularIntensityMap:Ee,transmission:Oe,transmissionMap:U,thicknessMap:J,gradientMap:ne,opaque:g.transparent===!1&&g.blending===es&&g.alphaToCoverage===!1,alphaMap:oe,alphaTest:ge,alphaHash:ve,combine:g.combine,mapUv:De&&p(g.map.channel),aoMapUv:Vt&&p(g.aoMap.channel),lightMapUv:wt&&p(g.lightMap.channel),bumpMapUv:Mn&&p(g.bumpMap.channel),normalMapUv:gt&&p(g.normalMap.channel),displacementMapUv:Ln&&p(g.displacementMap.channel),emissiveMapUv:Wt&&p(g.emissiveMap.channel),metalnessMapUv:un&&p(g.metalnessMap.channel),roughnessMapUv:Sn&&p(g.roughnessMap.channel),anisotropyMapUv:Ve&&p(g.anisotropyMap.channel),clearcoatMapUv:C&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:le&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(g.sheenRoughnessMap.channel),specularMapUv:Z&&p(g.specularMap.channel),specularColorMapUv:he&&p(g.specularColorMap.channel),specularIntensityMapUv:Ee&&p(g.specularIntensityMap.channel),transmissionMapUv:U&&p(g.transmissionMap.channel),thicknessMapUv:J&&p(g.thicknessMap.channel),alphaMapUv:oe&&p(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(gt||wn),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(De||oe),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&gt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ae,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(ye=>ye.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:a.shadowMap.enabled&&T.length>0,shadowMapType:a.shadowMap.type,toneMapping:ie,decodeVideoTexture:De&&g.map.isVideoTexture===!0&&Je.getTransfer(g.map.colorSpace)===ot,decodeVideoTextureEmissive:Wt&&g.emissiveMap.isVideoTexture===!0&&Je.getTransfer(g.emissiveMap.colorSpace)===ot,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===hn,flipSided:g.side===qt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ze&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&g.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function _(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let T in g.defines)M.push(T),M.push(g.defines[T]);return g.isRawShaderMaterial===!1&&(b(M,g),f(M,g)),M.push(g.customProgramCacheKey),M.join()}function b(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function f(g,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.diffuseRoughness&&r.enable(25),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function S(g){let M=d[g.type],T;if(M){let R=ai[M];T=Pu.clone(R.uniforms)}else T=g.uniforms;return T}function w(g,M){let T=h.get(M);return T!==void 0?++T.usedTimes:(T=new hx(a,M,g,i),l.push(T),h.set(M,T)),T}function x(g){if(--g.usedTimes===0){let M=l.indexOf(g);l[M]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function y(g){o.remove(g)}function v(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:S,acquireProgram:w,releaseProgram:x,releaseShaderCache:y,programs:l,dispose:v}}function px(){let a=new WeakMap;function e(r){return a.has(r)}function t(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function n(r){a.delete(r)}function i(r,o,c){a.get(r)[o]=c}function s(){a=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function mx(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.materialVariant!==e.materialVariant?a.materialVariant-e.materialVariant:a.z!==e.z?a.z-e.z:a.id-e.id}function Qu(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function $u(){let a=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function r(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,_,b,f){let S=a[e];return S===void 0?(S={id:d.id,object:d,geometry:p,material:m,materialVariant:r(d),groupOrder:_,renderOrder:d.renderOrder,z:b,group:f},a[e]=S):(S.id=d.id,S.object=d,S.geometry=p,S.material=m,S.materialVariant=r(d),S.groupOrder=_,S.renderOrder=d.renderOrder,S.z=b,S.group=f),e++,S}function c(d,p,m,_,b,f,S){S.reversedDepth===!0&&(b=-b);let w=o(d,p,m,_,b,f);m.transmission>0?n.push(w):m.transparent===!0?i.push(w):t.push(w)}function l(d,p,m,_,b,f){let S=o(d,p,m,_,b,f);m.transmission>0?n.unshift(S):m.transparent===!0?i.unshift(S):t.unshift(S)}function h(d,p){t.length>1&&t.sort(d||mx),n.length>1&&n.sort(p||Qu),i.length>1&&i.sort(p||Qu)}function u(){for(let d=e,p=a.length;d<p;d++){let m=a[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:c,unshift:l,finish:u,sort:h}}function gx(){let a=new WeakMap;function e(n,i){let s=a.get(n),r;return s===void 0?(r=new $u,a.set(n,[r])):i>=s.length?(r=new $u,s.push(r)):r=s[i],r}function t(){a=new WeakMap}return{get:e,dispose:t}}function bx(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new ce};break;case"SpotLight":t={position:new B,direction:new B,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":t={color:new ce,position:new B,halfWidth:new B,halfHeight:new B};break}return a[e.id]=t,t}}}function xx(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}var vx=0;function yx(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function _x(a){let e=new bx,t=xx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,s=new ke,r=new ke;function o(l){let h=0,u=0,d=0,p=0,m=0,_=0,b=0,f=0,S=0,w=0,x=0,y=0,v=0,g=0,M=0,T=0;l.sort(yx);for(let I=0,D=l.length;I<D;I++){let P=l[I],F=P.color,L=P.intensity,k=P.distance,N=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Nn?N=P.shadow.map.texture:N=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*L,u+=F.g*L,d+=F.b*L;else if(P.isSunLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,j=t.get(P);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[m]=j,n.sunShadowMap[m]=N;let ee=z.getViewportCount();for(let ae=0;ae<ee;ae++)n.sunShadowMatrix[_+ae]=z.getMatrix(ae),n.sunShadowCascade[_+ae]=z._cascadeData[ae];_+=ee,m++}n.sun[p]=H,p++}else if(P.isDirectionalLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,j=t.get(P);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,n.directionalShadow[b]=j,n.directionalShadowMap[b]=N,n.directionalShadowMatrix[b]=P.shadow.matrix,y++}n.directional[b]=H,b++}else if(P.isSpotLight){let H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(F).multiplyScalar(L),H.distance=k,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[S]=H;let z=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,z.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[S]=z.matrix,P.castShadow){let j=t.get(P);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,n.spotShadow[S]=j,n.spotShadowMap[S]=N,g++}S++}else if(P.isRectAreaLight){let H=e.get(P);H.color.copy(F).multiplyScalar(L),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=H,w++}else if(P.isPointLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let z=P.shadow,j=t.get(P);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,j.shadowCameraNear=z.camera.near,j.shadowCameraFar=z.camera.far,n.pointShadow[f]=j,n.pointShadowMap[f]=N,n.pointShadowMatrix[f]=P.shadow.matrix,v++}n.point[f]=H,f++}else if(P.isHemisphereLight){let H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(L),H.groundColor.copy(P.groundColor).multiplyScalar(L),n.hemi[x]=H,x++}}w>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==p||R.directionalLength!==b||R.pointLength!==f||R.spotLength!==S||R.rectAreaLength!==w||R.hemiLength!==x||R.numSunShadows!==m||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==g||R.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=b,n.spot.length=S,n.rectArea.length=w,n.point.length=f,n.hemi.length=x,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,R.sunLength=p,R.directionalLength=b,R.pointLength=f,R.spotLength=S,R.rectAreaLength=w,R.hemiLength=x,R.numSunShadows=m,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=g,R.numSpotMaps=M,n.version=vx++)}function c(l,h){let u=0,d=0,p=0,m=0,_=0,b=0,f=h.matrixWorldInverse;for(let S=0,w=l.length;S<w;S++){let x=l[S];if(x.isSunLight){let y=n.sun[u];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(f),u++}else if(x.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(f),d++}else if(x.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(f),m++}else if(x.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(f),r.identity(),s.copy(x.matrixWorld),s.premultiply(f),r.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),_++}else if(x.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(f),p++}else if(x.isHemisphereLight){let y=n.hemi[b];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(f),b++}}}return{setup:o,setupView:c,state:n}}function ef(a){let e=new _x(a),t=[],n=[],i=[];function s(u){h.camera=u,t.length=0,n.length=0,i.length=0}function r(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function Mx(a){let e=new WeakMap;function t(i,s=0){let r=e.get(i),o;return r===void 0?(o=new ef(a),e.set(i,[o])):s>=r.length?(o=new ef(a),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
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
}`,Ex=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Ax=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],tf=new ke,sr=new B,Jl=new B;function Tx(a,e,t){let n=new Di,i=new Le,s=new Le,r=new Fe,o=new Ka,c=new fo,l={},h=t.maxTextureSize,u={[$n]:qt,[qt]:$n,[hn]:hn},d=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:Sx,fragmentShader:wx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Mt;m.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new lt(m,d),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ca;let f=this.type;this.render=function(v,g,M){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||v.length===0)return;this.type===$d&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ca);let T=a.getRenderTarget(),R=a.getActiveCubeFace(),I=a.getActiveMipmapLevel(),D=a.state;D.setBlending(la),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=f!==this.type;P&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(L=>L.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,L=v.length;F<L;F++){let k=v[F],N=k.shadow;if(N===void 0){Ne("WebGLShadowMap:",k,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);let H=N.getFrameExtents();i.multiply(H),s.copy(N.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/H.x),i.x=s.x*H.x,N.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/H.y),i.y=s.y*H.y,N.mapSize.y=s.y));let z=a.state.buffers.depth.getReversed();if(N.camera._reversedDepth=z,N.map===null||P===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===$a){if(k.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Bt(i.x,i.y,{format:Nn,type:$t,minFilter:rt,magFilter:rt,generateMipmaps:!1}),N.map.texture.name=k.name+".shadowMap",N.map.depthTexture=new Vn(i.x,i.y,Kt),N.map.depthTexture.name=k.name+".shadowMapDepth",N.map.depthTexture.format=Kn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ct,N.map.depthTexture.magFilter=ct}else k.isPointLight?(N.map=new or(i.x),N.map.depthTexture=new zs(i.x,bn)):(N.map=new Bt(i.x,i.y),N.map.depthTexture=new Vn(i.x,i.y,bn)),N.map.depthTexture.name=k.name+".shadowMap",N.map.depthTexture.format=Kn,this.type===ca?(N.map.depthTexture.compareFunction=z?Ul:Dl,N.map.depthTexture.minFilter=rt,N.map.depthTexture.magFilter=rt):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ct,N.map.depthTexture.magFilter=ct);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==i.x||N.map.height!==i.y)&&N.map.setSize(i.x,i.y);let j=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();k.isPointLight!==!0&&N.updateMatrices(k,M);let ee=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:M.layers;for(let ae=0;ae<j;ae++){let re=N.getCamera(ae);if(k.isPointLight){let X=N.camera,$=N.matrix,se=k.distance||X.far;se!==X.far&&(X.far=se,X.updateProjectionMatrix()),sr.setFromMatrixPosition(k.matrixWorld),X.position.copy(sr),Jl.copy(X.position),Jl.add(Ex[ae]),X.up.copy(Ax[ae]),X.lookAt(Jl),X.updateMatrixWorld(),$.makeTranslation(-sr.x,-sr.y,-sr.z),tf.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),N._frustum.setFromProjectionMatrix(tf,X.coordinateSystem,X.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)a.setRenderTarget(N.map,ae),a.clear();else{ae===0&&(a.setRenderTarget(N.map),a.clear());let X=N.getViewport(ae);r.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),D.viewport(r)}n=N.getFrustum(ae),x(g,M,re,k,ee,this.type)}N.isPointLightShadow!==!0&&this.type===$a&&S(N,M),N.needsUpdate=!1}f=this.type,b.needsUpdate=!1,a.setRenderTarget(T,R,I)};function S(v,g){let M=e.update(_);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null?v.mapPass=new Bt(i.x,i.y,{format:Nn,type:$t}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,a.setRenderTarget(v.mapPass),a.clear(),a.renderBufferDirect(g,null,M,d,_,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value.set(v.map.width,v.map.height),p.uniforms.radius.value=v.radius,a.setRenderTarget(v.map),a.clear(),a.renderBufferDirect(g,null,M,p,_,null)}function w(v,g,M,T){let R=null,I=M.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?c:o,a.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=R.uuid,P=g.uuid,F=l[D];F===void 0&&(F={},l[D]=F);let L=F[P];L===void 0&&(L=R.clone(),F[P]=L,g.addEventListener("dispose",y)),R=L}if(R.visible=g.visible,R.wireframe=g.wireframe,T===$a?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:u[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=a.properties.get(R);D.light=M}return R}function x(v,g,M,T,R,I){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===$a)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,v.matrixWorld);let F=e.update(v),L=v.material;if(Array.isArray(L)){let k=F.groups;for(let N=0,H=k.length;N<H;N++){let z=k[N],j=L[z.materialIndex];if(j&&j.visible){let ee=w(v,j,T,I);v.onBeforeShadow(a,v,g,M,F,ee,z),a.renderBufferDirect(M,null,F,ee,v,z),v.onAfterShadow(a,v,g,M,F,ee,z)}}}else if(L.visible){let k=w(v,L,T,I);v.onBeforeShadow(a,v,g,M,F,k,null),a.renderBufferDirect(M,null,F,k,v,null),v.onAfterShadow(a,v,g,M,F,k,null)}}let P=v.children;for(let F=0,L=P.length;F<L;F++)x(P[F],g,M,T,R,I)}function y(v){v.target.removeEventListener("dispose",y);for(let M in l){let T=l[M],R=v.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}function Rx(a,e){function t(){let U=!1,J=new Fe,ne=null,oe=new Fe(0,0,0,0);return{setMask:function(ge){ne!==ge&&!U&&(a.colorMask(ge,ge,ge,ge),ne=ge)},setLocked:function(ge){U=ge},setClear:function(ge,ve,ze,ie,je){je===!0&&(ge*=ie,ve*=ie,ze*=ie),J.set(ge,ve,ze,ie),oe.equals(J)===!1&&(a.clearColor(ge,ve,ze,ie),oe.copy(J))},reset:function(){U=!1,ne=null,oe.set(-1,0,0,0)}}}function n(){let U=!1,J=!1,ne=null,oe=null,ge=null;return{setReversed:function(ve){if(J!==ve){let ze=e.get("EXT_clip_control");ve?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),J=ve;let ie=ge;ge=null,this.setClear(ie)}},getReversed:function(){return J},setTest:function(ve){ve?de(a.DEPTH_TEST):Ge(a.DEPTH_TEST)},setMask:function(ve){ne!==ve&&!U&&(a.depthMask(ve),ne=ve)},setFunc:function(ve){if(J&&(ve=Cu[ve]),oe!==ve){switch(ve){case Qr:a.depthFunc(a.NEVER);break;case $r:a.depthFunc(a.ALWAYS);break;case eo:a.depthFunc(a.LESS);break;case Na:a.depthFunc(a.LEQUAL);break;case to:a.depthFunc(a.EQUAL);break;case no:a.depthFunc(a.GEQUAL);break;case io:a.depthFunc(a.GREATER);break;case ao:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}oe=ve}},setLocked:function(ve){U=ve},setClear:function(ve){ge!==ve&&(ge=ve,J&&(ve=1-ve),a.clearDepth(ve))},reset:function(){U=!1,ne=null,oe=null,ge=null,J=!1}}}function i(){let U=!1,J=null,ne=null,oe=null,ge=null,ve=null,ze=null,ie=null,je=null;return{setTest:function(Ce){U||(Ce?de(a.STENCIL_TEST):Ge(a.STENCIL_TEST))},setMask:function(Ce){J!==Ce&&!U&&(a.stencilMask(Ce),J=Ce)},setFunc:function(Ce,ye,Xe){(ne!==Ce||oe!==ye||ge!==Xe)&&(a.stencilFunc(Ce,ye,Xe),ne=Ce,oe=ye,ge=Xe)},setOp:function(Ce,ye,Xe){(ve!==Ce||ze!==ye||ie!==Xe)&&(a.stencilOp(Ce,ye,Xe),ve=Ce,ze=ye,ie=Xe)},setLocked:function(Ce){U=Ce},setClear:function(Ce){je!==Ce&&(a.clearStencil(Ce),je=Ce)},reset:function(){U=!1,J=null,ne=null,oe=null,ge=null,ve=null,ze=null,ie=null,je=null}}}let s=new t,r=new n,o=new i,c={},l=new WeakMap,h={},u={},d={},p=new WeakMap,m=[],_=null,b=!1,f=null,S=null,w=null,x=null,y=null,v=null,g=null,M=new ce(0,0,0),T=0,R=!1,I=null,D=null,P=null,F=null,L=null,k=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,H=0,z=a.getParameter(a.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=H>=2);let j=null,ee={},ae=a.getParameter(a.SCISSOR_BOX),re=a.getParameter(a.VIEWPORT),X=new Fe().fromArray(ae),$=new Fe().fromArray(re);function se(U,J,ne,oe){let ge=new Uint8Array(4),ve=a.createTexture();a.bindTexture(U,ve),a.texParameteri(U,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(U,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let ze=0;ze<ne;ze++)U===a.TEXTURE_3D||U===a.TEXTURE_2D_ARRAY?a.texImage3D(J,0,a.RGBA,1,1,oe,0,a.RGBA,a.UNSIGNED_BYTE,ge):a.texImage2D(J+ze,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ge);return ve}let _e={};_e[a.TEXTURE_2D]=se(a.TEXTURE_2D,a.TEXTURE_2D,1),_e[a.TEXTURE_CUBE_MAP]=se(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[a.TEXTURE_2D_ARRAY]=se(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),_e[a.TEXTURE_3D]=se(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),de(a.DEPTH_TEST),r.setFunc(Na),gt(!1),Ln(gl),de(a.CULL_FACE),wt(la);function de(U){h[U]!==!0&&(a.enable(U),h[U]=!0)}function Ge(U){h[U]!==!1&&(a.disable(U),h[U]=!1)}function yt(U,J){return U===a.FRAMEBUFFER?d[a.DRAW_FRAMEBUFFER]===J&&d[a.READ_FRAMEBUFFER]===J?!1:(a.bindFramebuffer(a.FRAMEBUFFER,J),d[a.DRAW_FRAMEBUFFER]=J,d[a.READ_FRAMEBUFFER]=J,!0):d[U]===J?!1:(a.bindFramebuffer(U,J),d[U]=J,!0)}function De(U){return U===a.FRAMEBUFFER&&(U=a.DRAW_FRAMEBUFFER),d[U]||null}function tt(U,J){let ne=m,oe=!1;if(U){ne=p.get(J),ne===void 0&&(ne=[],p.set(J,ne));let ge=U.textures;if(ne.length!==ge.length||ne[0]!==a.COLOR_ATTACHMENT0){for(let ve=0,ze=ge.length;ve<ze;ve++)ne[ve]=a.COLOR_ATTACHMENT0+ve;ne.length=ge.length,oe=!0}}else ne[0]!==a.BACK&&(ne[0]=a.BACK,oe=!0);oe&&a.drawBuffers(ne)}function dt(U){return _!==U?(a.useProgram(U),_=U,!0):!1}let Ke={[Si]:a.FUNC_ADD,[eu]:a.FUNC_SUBTRACT,[tu]:a.FUNC_REVERSE_SUBTRACT};Ke[nu]=a.MIN,Ke[iu]=a.MAX;let Vt={[ns]:a.ZERO,[is]:a.ONE,[au]:a.SRC_COLOR,[Xs]:a.SRC_ALPHA,[hu]:a.SRC_ALPHA_SATURATE,[cu]:a.DST_COLOR,[ru]:a.DST_ALPHA,[su]:a.ONE_MINUS_SRC_COLOR,[Oi]:a.ONE_MINUS_SRC_ALPHA,[lu]:a.ONE_MINUS_DST_COLOR,[ou]:a.ONE_MINUS_DST_ALPHA,[du]:a.CONSTANT_COLOR,[uu]:a.ONE_MINUS_CONSTANT_COLOR,[fu]:a.CONSTANT_ALPHA,[pu]:a.ONE_MINUS_CONSTANT_ALPHA};function wt(U,J,ne,oe,ge,ve,ze,ie,je,Ce){if(U===la){b===!0&&(Ge(a.BLEND),b=!1);return}if(b===!1&&(de(a.BLEND),b=!0),U!==ts){if(U!==f||Ce!==R){if((S!==Si||y!==Si)&&(a.blendEquation(a.FUNC_ADD),S=Si,y=Si),Ce)switch(U){case es:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case qs:a.blendFunc(a.ONE,a.ONE);break;case bl:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case xl:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:Be("WebGLState: Invalid blending: ",U);break}else switch(U){case es:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case qs:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case bl:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xl:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",U);break}w=null,x=null,v=null,g=null,M.set(0,0,0),T=0,f=U,R=Ce}return}ge=ge||J,ve=ve||ne,ze=ze||oe,(J!==S||ge!==y)&&(a.blendEquationSeparate(Ke[J],Ke[ge]),S=J,y=ge),(ne!==w||oe!==x||ve!==v||ze!==g)&&(a.blendFuncSeparate(Vt[ne],Vt[oe],Vt[ve],Vt[ze]),w=ne,x=oe,v=ve,g=ze),(ie.equals(M)===!1||je!==T)&&(a.blendColor(ie.r,ie.g,ie.b,je),M.copy(ie),T=je),f=U,R=!1}function Mn(U,J){U.side===hn?Ge(a.CULL_FACE):de(a.CULL_FACE);let ne=U.side===qt;J&&(ne=!ne),gt(ne),U.blending===es&&U.transparent===!1?wt(la):wt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);let oe=U.stencilWrite;o.setTest(oe),oe&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),un(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?de(a.SAMPLE_ALPHA_TO_COVERAGE):Ge(a.SAMPLE_ALPHA_TO_COVERAGE)}function gt(U){I!==U&&(U?a.frontFace(a.CW):a.frontFace(a.CCW),I=U)}function Ln(U){U!==Zd?(de(a.CULL_FACE),U!==D&&(U===gl?a.cullFace(a.BACK):U===Qd?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Ge(a.CULL_FACE),D=U}function Wt(U){U!==P&&(N&&a.lineWidth(U),P=U)}function un(U,J,ne){U?(de(a.POLYGON_OFFSET_FILL),(F!==J||L!==ne)&&(F=J,L=ne,r.getReversed()&&(J=-J,ne=-ne),a.polygonOffset(J,ne))):Ge(a.POLYGON_OFFSET_FILL)}function Sn(U){U?de(a.SCISSOR_TEST):Ge(a.SCISSOR_TEST)}function wn(U){U===void 0&&(U=a.TEXTURE0+k-1),j!==U&&(a.activeTexture(U),j=U)}function G(U,J,ne){ne===void 0&&(j===null?ne=a.TEXTURE0+k-1:ne=j);let oe=ee[ne];oe===void 0&&(oe={type:void 0,texture:void 0},ee[ne]=oe),(oe.type!==U||oe.texture!==J)&&(j!==ne&&(a.activeTexture(ne),j=ne),a.bindTexture(U,J||_e[U]),oe.type=U,oe.texture=J)}function En(){let U=ee[j];U!==void 0&&U.type!==void 0&&(a.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function bt(){try{a.compressedTexImage2D(...arguments)}catch(U){Be("WebGLState:",U)}}function xt(){try{a.compressedTexImage3D(...arguments)}catch(U){Be("WebGLState:",U)}}function ue(){try{a.texSubImage2D(...arguments)}catch(U){Be("WebGLState:",U)}}function Lt(){try{a.texSubImage3D(...arguments)}catch(U){Be("WebGLState:",U)}}function Oe(){try{a.compressedTexSubImage2D(...arguments)}catch(U){Be("WebGLState:",U)}}function Ve(){try{a.compressedTexSubImage3D(...arguments)}catch(U){Be("WebGLState:",U)}}function C(){try{a.texStorage2D(...arguments)}catch(U){Be("WebGLState:",U)}}function E(){try{a.texStorage3D(...arguments)}catch(U){Be("WebGLState:",U)}}function V(){try{a.texImage2D(...arguments)}catch(U){Be("WebGLState:",U)}}function te(){try{a.texImage3D(...arguments)}catch(U){Be("WebGLState:",U)}}function Q(U){return u[U]!==void 0?u[U]:a.getParameter(U)}function le(U,J){u[U]!==J&&(a.pixelStorei(U,J),u[U]=J)}function fe(U){X.equals(U)===!1&&(a.scissor(U.x,U.y,U.z,U.w),X.copy(U))}function Y(U){$.equals(U)===!1&&(a.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function Z(U,J){let ne=l.get(J);ne===void 0&&(ne=new WeakMap,l.set(J,ne));let oe=ne.get(U);oe===void 0&&(oe=a.getUniformBlockIndex(J,U.name),a.uniformBlockBinding(J,oe,oe),ne.set(U,oe))}function he(U,J,ne){let ge=l.get(J).get(U);c[ge]!==ne&&(a.bindBufferBase(a.UNIFORM_BUFFER,ge,ne),c[ge]=ne)}function Ee(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,ee={},d={},c={},p=new WeakMap,m=[],_=null,b=!1,f=null,S=null,w=null,x=null,y=null,v=null,g=null,M=new ce(0,0,0),T=0,R=!1,I=null,D=null,P=null,F=null,L=null,X.set(0,0,a.canvas.width,a.canvas.height),$.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:de,disable:Ge,bindFramebuffer:yt,getBoundFramebuffer:De,drawBuffers:tt,useProgram:dt,setBlending:wt,setMaterial:Mn,setFlipSided:gt,setCullFace:Ln,setLineWidth:Wt,setPolygonOffset:un,setScissorTest:Sn,activeTexture:wn,bindTexture:G,unbindTexture:En,compressedTexImage2D:bt,compressedTexImage3D:xt,texImage2D:V,texImage3D:te,pixelStorei:le,getParameter:Q,updateUBOMapping:Z,uniformBlockBinding:he,texStorage2D:C,texStorage3D:E,texSubImage2D:ue,texSubImage3D:Lt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ve,scissor:fe,viewport:Y,reset:Ee}}function Ix(a,e,t,n,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,h=new WeakMap,u=new Set,d,p=new WeakMap,m=new Set,_=new FinalizationRegistry(C=>m.delete(C)),b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,E){return b?new OffscreenCanvas(C,E):ka("canvas")}function S(C,E,V){let te=1,Q=Ve(C);if((Q.width>V||Q.height>V)&&(te=V/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let le=Math.floor(te*Q.width),fe=Math.floor(te*Q.height);d===void 0&&(d=f(le,fe));let Y=E?f(le,fe):d;return Y.width=le,Y.height=fe,Y.getContext("2d").drawImage(C,0,0,le,fe),Ne("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+le+"x"+fe+")."),Y}else return"data"in C&&Ne("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function w(C){return C.type===Kt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function x(C){a.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?a.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function v(C,E,V,te,Q,le=!1){if(C!==null){if(a[C]!==void 0)return a[C];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let fe;te&&(fe=e.get("EXT_texture_norm16"),fe||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=E;if(E===a.RED&&(V===a.FLOAT&&(Y=a.R32F),V===a.HALF_FLOAT&&(Y=a.R16F),V===a.UNSIGNED_BYTE&&(Y=a.R8),V===a.UNSIGNED_SHORT&&fe&&(Y=fe.R16_EXT),V===a.SHORT&&fe&&(Y=fe.R16_SNORM_EXT)),E===a.RED_INTEGER&&(V===a.UNSIGNED_BYTE&&(Y=a.R8UI),V===a.UNSIGNED_SHORT&&(Y=a.R16UI),V===a.UNSIGNED_INT&&(Y=a.R32UI),V===a.BYTE&&(Y=a.R8I),V===a.SHORT&&(Y=a.R16I),V===a.INT&&(Y=a.R32I)),E===a.RG&&(V===a.FLOAT&&(Y=a.RG32F),V===a.HALF_FLOAT&&(Y=a.RG16F),V===a.UNSIGNED_BYTE&&(Y=a.RG8),V===a.UNSIGNED_SHORT&&fe&&(Y=fe.RG16_EXT),V===a.SHORT&&fe&&(Y=fe.RG16_SNORM_EXT)),E===a.RG_INTEGER&&(V===a.UNSIGNED_BYTE&&(Y=a.RG8UI),V===a.UNSIGNED_SHORT&&(Y=a.RG16UI),V===a.UNSIGNED_INT&&(Y=a.RG32UI),V===a.BYTE&&(Y=a.RG8I),V===a.SHORT&&(Y=a.RG16I),V===a.INT&&(Y=a.RG32I)),E===a.RGB_INTEGER&&(V===a.UNSIGNED_BYTE&&(Y=a.RGB8UI),V===a.UNSIGNED_SHORT&&(Y=a.RGB16UI),V===a.UNSIGNED_INT&&(Y=a.RGB32UI),V===a.BYTE&&(Y=a.RGB8I),V===a.SHORT&&(Y=a.RGB16I),V===a.INT&&(Y=a.RGB32I)),E===a.RGBA_INTEGER&&(V===a.UNSIGNED_BYTE&&(Y=a.RGBA8UI),V===a.UNSIGNED_SHORT&&(Y=a.RGBA16UI),V===a.UNSIGNED_INT&&(Y=a.RGBA32UI),V===a.BYTE&&(Y=a.RGBA8I),V===a.SHORT&&(Y=a.RGBA16I),V===a.INT&&(Y=a.RGBA32I)),E===a.RGB&&(V===a.UNSIGNED_SHORT&&fe&&(Y=fe.RGB16_EXT),V===a.SHORT&&fe&&(Y=fe.RGB16_SNORM_EXT),V===a.UNSIGNED_INT_5_9_9_9_REV&&(Y=a.RGB9_E5),V===a.UNSIGNED_INT_10F_11F_11F_REV&&(Y=a.R11F_G11F_B10F)),E===a.RGBA){let Z=le?Ns:Je.getTransfer(Q);V===a.FLOAT&&(Y=a.RGBA32F),V===a.HALF_FLOAT&&(Y=a.RGBA16F),V===a.UNSIGNED_BYTE&&(Y=Z===ot?a.SRGB8_ALPHA8:a.RGBA8),V===a.UNSIGNED_SHORT&&fe&&(Y=fe.RGBA16_EXT),V===a.SHORT&&fe&&(Y=fe.RGBA16_SNORM_EXT),V===a.UNSIGNED_SHORT_4_4_4_4&&(Y=a.RGBA4),V===a.UNSIGNED_SHORT_5_5_5_1&&(Y=a.RGB5_A1)}return(Y===a.R16F||Y===a.R32F||Y===a.RG16F||Y===a.RG32F||Y===a.RGBA16F||Y===a.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function g(C,E){let V;return C?E===null||E===bn||E===ha?V=a.DEPTH24_STENCIL8:E===Kt?V=a.DEPTH32F_STENCIL8:E===ss&&(V=a.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===bn||E===ha?V=a.DEPTH_COMPONENT24:E===Kt?V=a.DEPTH_COMPONENT32F:E===ss&&(V=a.DEPTH_COMPONENT16),V}function M(C,E){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==ct&&C.minFilter!==rt?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function T(C){let E=new WeakRef(C);n.get(C).__ref=E,m.add(E),_.register(C,E,E)}function R(C){let E=n.get(C).__ref;E!==void 0&&(m.delete(E),_.unregister(E))}function I(C){P(C.target)}function D(C){F(C.target)}function P(C){C.removeEventListener("dispose",I),R(C),k(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function F(C){C.removeEventListener("dispose",D),R(C),H(C)}function L(){for(let C of m){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?F(E):P(E))}m.clear(),u.clear()}function k(C){let E=n.get(C);if(E.__webglInit===void 0)return;let V=C.source,te=p.get(V);if(te){let Q=te[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&N(C),Object.keys(te).length===0&&p.delete(V)}n.remove(C)}function N(C){let E=n.get(C);a.deleteTexture(E.__webglTexture);let V=C.source,te=p.get(V);delete te[E.__cacheKey],r.memory.textures--}function H(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&P(V),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let le=0;le<E.__webglFramebuffer[Q].length;le++)a.deleteFramebuffer(E.__webglFramebuffer[Q][le]);else a.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&a.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)a.deleteFramebuffer(E.__webglFramebuffer[Q]);else a.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&a.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&a.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&a.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&a.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let te=C.textures;for(let Q=0,le=te.length;Q<le;Q++){let fe=n.get(te[Q]);fe.__webglTexture&&(a.deleteTexture(fe.__webglTexture),r.memory.textures--),n.remove(te[Q])}n.remove(C)}let z=0;function j(){z=0}function ee(){return z}function ae(C){z=C}function re(){let C=z;return C>=i.maxTextures&&Ne("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),z+=1,C}function X(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function $(C,E){let V=n.get(C);if(C.isVideoTexture&&Lt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let te=C.image;if(te===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(V,C,E);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(a.TEXTURE_2D,V.__webglTexture,a.TEXTURE0+E)}function se(C,E){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){wt(V,C,E);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(a.TEXTURE_2D_ARRAY,V.__webglTexture,a.TEXTURE0+E)}function _e(C,E){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){wt(V,C,E);return}t.bindTexture(a.TEXTURE_3D,V.__webglTexture,a.TEXTURE0+E)}function de(C,E){let V=n.get(C);if(C.version>0&&V.__version!==C.version){Mn(V,C,E);return}t.bindTexture(a.TEXTURE_CUBE_MAP,V.__webglTexture,a.TEXTURE0+E)}let Ge={[Cn]:a.REPEAT,[on]:a.CLAMP_TO_EDGE,[Pa]:a.MIRRORED_REPEAT},yt={[ct]:a.NEAREST,[as]:a.NEAREST_MIPMAP_NEAREST,[Ys]:a.NEAREST_MIPMAP_LINEAR,[rt]:a.LINEAR,[Mo]:a.LINEAR_MIPMAP_NEAREST,[Xt]:a.LINEAR_MIPMAP_LINEAR},De={[Mu]:a.NEVER,[Fl]:a.ALWAYS,[Su]:a.LESS,[Dl]:a.LEQUAL,[wu]:a.EQUAL,[Ul]:a.GEQUAL,[Eu]:a.GREATER,[Au]:a.NOTEQUAL};function tt(C,E){let V=E.magFilter,te=E.minFilter;if(E.type===Kt&&E.format!==Kn&&E.format!==ti&&e.has("OES_texture_float_linear")===!1&&((V!==ct||te!==ct&&te!==as)&&Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=ct,te=te!==ct&&te!==rt&&E.mipmaps.length>0?as:ct),a.texParameteri(C,a.TEXTURE_WRAP_S,Ge[E.wrapS]),a.texParameteri(C,a.TEXTURE_WRAP_T,Ge[E.wrapT]),(C===a.TEXTURE_3D||C===a.TEXTURE_2D_ARRAY)&&a.texParameteri(C,a.TEXTURE_WRAP_R,Ge[E.wrapR]),a.texParameteri(C,a.TEXTURE_MAG_FILTER,yt[V]),a.texParameteri(C,a.TEXTURE_MIN_FILTER,yt[te]),E.compareFunction&&(a.texParameteri(C,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(C,a.TEXTURE_COMPARE_FUNC,De[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ct||E.minFilter!==Ys&&E.minFilter!==Xt||E.type===Kt&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");a.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function dt(C,E){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",I),T(E));let te=E.source,Q=p.get(te);Q===void 0&&(Q={},p.set(te,Q));let le=X(E);if(le!==C.__cacheKey){Q[le]===void 0&&(Q[le]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,V=!0),Q[le].usedTimes++;let fe=Q[C.__cacheKey];fe!==void 0&&(Q[C.__cacheKey].usedTimes--,fe.usedTimes===0&&N(E)),C.__cacheKey=le,C.__webglTexture=Q[le].texture}return V}function Ke(C,E,V){return Math.floor(Math.floor(C/V)/E)}function Vt(C,E,V,te){let le=C.updateRanges;if(le.length===0)t.texSubImage2D(a.TEXTURE_2D,0,0,0,E.width,E.height,V,te,E.data);else{le.sort((Ee,U)=>Ee.start-U.start);let fe=0;for(let Ee=1;Ee<le.length;Ee++){let U=le[fe],J=le[Ee],ne=U.start+U.count,oe=Ke(J.start,E.width,4),ge=Ke(U.start,E.width,4);J.start<=ne+1&&oe===ge&&Ke(J.start+J.count-1,E.width,4)===oe?U.count=Math.max(U.count,J.start+J.count-U.start):(++fe,le[fe]=J)}le.length=fe+1;let Y=t.getParameter(a.UNPACK_ROW_LENGTH),Z=t.getParameter(a.UNPACK_SKIP_PIXELS),he=t.getParameter(a.UNPACK_SKIP_ROWS);t.pixelStorei(a.UNPACK_ROW_LENGTH,E.width);for(let Ee=0,U=le.length;Ee<U;Ee++){let J=le[Ee],ne=Math.floor(J.start/4),oe=Math.ceil(J.count/4),ge=ne%E.width,ve=Math.floor(ne/E.width),ze=oe,ie=1;t.pixelStorei(a.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(a.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(a.TEXTURE_2D,0,ge,ve,ze,ie,V,te,E.data)}C.clearUpdateRanges(),t.pixelStorei(a.UNPACK_ROW_LENGTH,Y),t.pixelStorei(a.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(a.UNPACK_SKIP_ROWS,he)}}function wt(C,E,V){let te=a.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(te=a.TEXTURE_2D_ARRAY),E.isData3DTexture&&(te=a.TEXTURE_3D);let Q=dt(C,E),le=E.source;t.bindTexture(te,C.__webglTexture,a.TEXTURE0+V);let fe=n.get(le);if(le.version!==fe.__version||Q===!0){if(t.activeTexture(a.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ie=Je.getPrimaries(Je.workingColorSpace),je=E.colorSpace===Ei?null:Je.getPrimaries(E.colorSpace),Ce=E.colorSpace===Ei||ie===je?a.NONE:a.BROWSER_DEFAULT_WEBGL;t.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(a.UNPACK_ALIGNMENT,E.unpackAlignment);let Z=S(E.image,!1,i.maxTextureSize);Z=Oe(E,Z);let he=s.convert(E.format,E.colorSpace),Ee=s.convert(E.type),U=v(E.internalFormat,he,Ee,E.normalized,E.colorSpace,E.isVideoTexture);tt(te,E);let J,ne=E.mipmaps,oe=E.isVideoTexture!==!0,ge=fe.__version===void 0||Q===!0,ve=le.dataReady,ze=M(E,Z);if(E.isDepthTexture)U=g(E.format===ti,E.type),ge&&(oe?t.texStorage2D(a.TEXTURE_2D,1,U,Z.width,Z.height):t.texImage2D(a.TEXTURE_2D,0,U,Z.width,Z.height,0,he,Ee,null));else if(E.isDataTexture)if(ne.length>0){oe&&ge&&t.texStorage2D(a.TEXTURE_2D,ze,U,ne[0].width,ne[0].height);for(let ie=0,je=ne.length;ie<je;ie++)J=ne[ie],oe?ve&&t.texSubImage2D(a.TEXTURE_2D,ie,0,0,J.width,J.height,he,Ee,J.data):t.texImage2D(a.TEXTURE_2D,ie,U,J.width,J.height,0,he,Ee,J.data);E.generateMipmaps=!1}else oe?(ge&&t.texStorage2D(a.TEXTURE_2D,ze,U,Z.width,Z.height),ve&&Vt(E,Z,he,Ee)):t.texImage2D(a.TEXTURE_2D,0,U,Z.width,Z.height,0,he,Ee,Z.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){oe&&ge&&t.texStorage3D(a.TEXTURE_2D_ARRAY,ze,U,ne[0].width,ne[0].height,Z.depth);for(let ie=0,je=ne.length;ie<je;ie++)if(J=ne[ie],E.format!==Gt)if(he!==null)if(oe){if(ve)if(E.layerUpdates.size>0){let Ce=Xl(J.width,J.height,E.format,E.type);for(let ye of E.layerUpdates){let Xe=J.data.subarray(ye*Ce/J.data.BYTES_PER_ELEMENT,(ye+1)*Ce/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,ie,0,0,ye,J.width,J.height,1,he,Xe)}}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,ie,0,0,0,J.width,J.height,Z.depth,he,J.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,ie,U,J.width,J.height,Z.depth,0,J.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ve&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,ie,0,0,0,J.width,J.height,Z.depth,he,Ee,J.data):t.texImage3D(a.TEXTURE_2D_ARRAY,ie,U,J.width,J.height,Z.depth,0,he,Ee,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{oe&&ge&&t.texStorage2D(a.TEXTURE_2D,ze,U,ne[0].width,ne[0].height);for(let ie=0,je=ne.length;ie<je;ie++)J=ne[ie],E.format!==Gt?he!==null?oe?ve&&t.compressedTexSubImage2D(a.TEXTURE_2D,ie,0,0,J.width,J.height,he,J.data):t.compressedTexImage2D(a.TEXTURE_2D,ie,U,J.width,J.height,0,J.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ve&&t.texSubImage2D(a.TEXTURE_2D,ie,0,0,J.width,J.height,he,Ee,J.data):t.texImage2D(a.TEXTURE_2D,ie,U,J.width,J.height,0,he,Ee,J.data)}else if(E.isDataArrayTexture)if(oe){if(ge&&t.texStorage3D(a.TEXTURE_2D_ARRAY,ze,U,Z.width,Z.height,Z.depth),ve)if(E.layerUpdates.size>0){let ie=Xl(Z.width,Z.height,E.format,E.type);for(let je of E.layerUpdates){let Ce=Z.data.subarray(je*ie/Z.data.BYTES_PER_ELEMENT,(je+1)*ie/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,je,Z.width,Z.height,1,he,Ee,Ce)}E.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,he,Ee,Z.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,U,Z.width,Z.height,Z.depth,0,he,Ee,Z.data);else if(E.isData3DTexture)oe?(ge&&t.texStorage3D(a.TEXTURE_3D,ze,U,Z.width,Z.height,Z.depth),ve&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,he,Ee,Z.data)):t.texImage3D(a.TEXTURE_3D,0,U,Z.width,Z.height,Z.depth,0,he,Ee,Z.data);else if(E.isFramebufferTexture){if(ge)if(oe)t.texStorage2D(a.TEXTURE_2D,ze,U,Z.width,Z.height);else{let ie=Z.width,je=Z.height;for(let Ce=0;Ce<ze;Ce++)t.texImage2D(a.TEXTURE_2D,Ce,U,ie,je,0,he,Ee,null),ie>>=1,je>>=1}}else if(E.isHTMLTexture){if(typeof a.texElementSubImage2D=="function"){let ie=a.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ie){ie.appendChild(Z),u.add(E),ie.onpaint=Xe=>{let Ct=Xe.changedElements;for(let kn of u)Ct.includes(kn.image)&&(kn.needsUpdate=!0)},ie.requestPaint();return}let je;try{je=ie.getElementImageDefaultSize(Z)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;ie.requestPaint();return}let Ce=Math.ceil(je.width),ye=Math.ceil(je.height);if(Ce===0||ye===0)return;(ge||C.__width!==Ce||C.__height!==ye)&&(t.texImage2D(a.TEXTURE_2D,0,a.RGBA8,Ce,ye,0,a.RGBA,a.UNSIGNED_BYTE,null),C.__width=Ce,C.__height=ye),a.texElementSubImage2D(a.TEXTURE_2D,0,0,0,Z,{width:Ce,height:ye}),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(ne.length>0){if(oe&&ge){let ie=Ve(ne[0]);t.texStorage2D(a.TEXTURE_2D,ze,U,ie.width,ie.height)}for(let ie=0,je=ne.length;ie<je;ie++)J=ne[ie],oe?ve&&t.texSubImage2D(a.TEXTURE_2D,ie,0,0,he,Ee,J):t.texImage2D(a.TEXTURE_2D,ie,U,he,Ee,J);E.generateMipmaps=!1}else if(oe){if(ge){let ie=Ve(Z);t.texStorage2D(a.TEXTURE_2D,ze,U,ie.width,ie.height)}ve&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,he,Ee,Z)}else t.texImage2D(a.TEXTURE_2D,0,U,he,Ee,Z);w(E)&&E.mipmapsAutoUpdate===!0&&x(te),fe.__version=le.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Mn(C,E,V){if(E.image.length!==6)return;let te=dt(C,E),Q=E.source;t.bindTexture(a.TEXTURE_CUBE_MAP,C.__webglTexture,a.TEXTURE0+V);let le=n.get(Q);if(Q.version!==le.__version||te===!0){t.activeTexture(a.TEXTURE0+V);let fe=Je.getPrimaries(Je.workingColorSpace),Y=E.colorSpace===Ei?null:Je.getPrimaries(E.colorSpace),Z=E.colorSpace===Ei||fe===Y?a.NONE:a.BROWSER_DEFAULT_WEBGL;t.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(a.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let he=E.isCompressedTexture||E.image[0].isCompressedTexture,Ee=E.image[0]&&E.image[0].isDataTexture,U=[];for(let ye=0;ye<6;ye++)!he&&!Ee?U[ye]=S(E.image[ye],!0,i.maxCubemapSize):U[ye]=Ee?E.image[ye].image:E.image[ye],U[ye]=Oe(E,U[ye]);let J=U[0],ne=s.convert(E.format,E.colorSpace),oe=s.convert(E.type),ge=v(E.internalFormat,ne,oe,E.normalized,E.colorSpace),ve=E.isVideoTexture!==!0,ze=le.__version===void 0||te===!0,ie=Q.dataReady,je=M(E,J);tt(a.TEXTURE_CUBE_MAP,E);let Ce;if(E.isDepthTexture){if(ge=g(E.format===ti,E.type),ze)if(ve)t.texStorage2D(a.TEXTURE_CUBE_MAP,1,ge,J.width,J.height);else for(let ye=0;ye<6;ye++)t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ge,J.width,J.height,0,ne,oe,null)}else if(he){ve&&ze&&t.texStorage2D(a.TEXTURE_CUBE_MAP,je,ge,J.width,J.height);for(let ye=0;ye<6;ye++){Ce=U[ye].mipmaps;for(let Xe=0;Xe<Ce.length;Xe++){let Ct=Ce[Xe];E.format!==Gt?ne!==null?ve?ie&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe,0,0,Ct.width,Ct.height,ne,Ct.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe,ge,Ct.width,Ct.height,0,Ct.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?ie&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe,0,0,Ct.width,Ct.height,ne,oe,Ct.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe,ge,Ct.width,Ct.height,0,ne,oe,Ct.data)}}}else{if(Ce=E.mipmaps,ve&&ze){Ce.length>0&&je++;let ye=Ve(U[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,je,ge,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ee){ve?ie&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,U[ye].width,U[ye].height,ne,oe,U[ye].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ge,U[ye].width,U[ye].height,0,ne,oe,U[ye].data);for(let Xe=0;Xe<Ce.length;Xe++){let kn=Ce[Xe].image[ye].image;ve?ie&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe+1,0,0,kn.width,kn.height,ne,oe,kn.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe+1,ge,kn.width,kn.height,0,ne,oe,kn.data)}}else{ve?ie&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ne,oe,U[ye]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ge,ne,oe,U[ye]);for(let Xe=0;Xe<Ce.length;Xe++){let Ct=Ce[Xe];ve?ie&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe+1,0,0,ne,oe,Ct.image[ye]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe+1,ge,ne,oe,Ct.image[ye])}}}w(E)&&E.mipmapsAutoUpdate===!0&&x(a.TEXTURE_CUBE_MAP),le.__version=Q.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function gt(C,E,V,te,Q,le){let fe=s.convert(V.format,V.colorSpace),Y=s.convert(V.type),Z=v(V.internalFormat,fe,Y,V.normalized,V.colorSpace),he=n.get(E),Ee=n.get(V);if(Ee.__renderTarget=E,!he.__hasExternalTextures){let U=Math.max(1,E.width>>le),J=Math.max(1,E.height>>le);Q===a.TEXTURE_3D||Q===a.TEXTURE_2D_ARRAY?t.texImage3D(Q,le,Z,U,J,E.depth,0,fe,Y,null):t.texImage2D(Q,le,Z,U,J,0,fe,Y,null)}t.bindFramebuffer(a.FRAMEBUFFER,C),ue(E)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,te,Q,Ee.__webglTexture,0,xt(E)):(Q===a.TEXTURE_2D||Q>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,te,Q,Ee.__webglTexture,le),t.bindFramebuffer(a.FRAMEBUFFER,null)}function Ln(C,E,V){if(a.bindRenderbuffer(a.RENDERBUFFER,C),E.depthBuffer){let te=E.depthTexture,Q=te&&te.isDepthTexture?te.type:null,le=g(E.stencilBuffer,Q),fe=E.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;ue(E)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,xt(E),le,E.width,E.height):V?a.renderbufferStorageMultisample(a.RENDERBUFFER,xt(E),le,E.width,E.height):a.renderbufferStorage(a.RENDERBUFFER,le,E.width,E.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,fe,a.RENDERBUFFER,C)}else{let te=E.textures;for(let Q=0;Q<te.length;Q++){let le=te[Q],fe=s.convert(le.format,le.colorSpace),Y=s.convert(le.type),Z=v(le.internalFormat,fe,Y,le.normalized,le.colorSpace);ue(E)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,xt(E),Z,E.width,E.height):V?a.renderbufferStorageMultisample(a.RENDERBUFFER,xt(E),Z,E.width,E.height):a.renderbufferStorage(a.RENDERBUFFER,Z,E.width,E.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Wt(C,E,V){let te=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(a.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(E.depthTexture);Q.__renderTarget=E;let le=te?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||le.width!==E.width||le.height!==E.height)&&(le.width=E.width,le.height=E.height,E.depthTexture.needsUpdate=!0),te?de(E.depthTexture,0):$(E.depthTexture,0);let fe=Q.__webglTexture,Y=xt(E),Z=te?a.TEXTURE_CUBE_MAP_POSITIVE_X+V:a.TEXTURE_2D,he=E.depthTexture.format===ti?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(E.depthTexture.format===Kn)ue(E)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,he,Z,fe,0,Y):a.framebufferTexture2D(a.FRAMEBUFFER,he,Z,fe,0);else if(E.depthTexture.format===ti)ue(E)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,he,Z,fe,0,Y):a.framebufferTexture2D(a.FRAMEBUFFER,he,Z,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(C){let E=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let te=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),te){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=te}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let te=0;te<6;te++)Wt(E.__webglFramebuffer[te],C,te);else C.texture.mipmaps.length>0?Wt(E.__webglFramebuffer[0],C,0):Wt(E.__webglFramebuffer,C,0);else if(V){E.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(a.FRAMEBUFFER,E.__webglFramebuffer[te]),E.__webglDepthbuffer[te]===void 0)E.__webglDepthbuffer[te]=a.createRenderbuffer(),Ln(E.__webglDepthbuffer[te],C,!1);else{let Q=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer[te];a.bindRenderbuffer(a.RENDERBUFFER,le),a.framebufferRenderbuffer(a.FRAMEBUFFER,Q,a.RENDERBUFFER,le)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(a.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(a.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=a.createRenderbuffer(),Ln(E.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,le),a.framebufferRenderbuffer(a.FRAMEBUFFER,Q,a.RENDERBUFFER,le)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function Sn(C,E,V){let te=n.get(C);E!==void 0&&gt(te.__webglFramebuffer,C,C.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),V!==void 0&&un(C)}function wn(C){let E=C.texture,V=n.get(C),te=n.get(E);C.addEventListener("dispose",D),T(C);let Q=C.textures,le=C.isWebGLCubeRenderTarget===!0,fe=Q.length>1;if(fe||(te.__webglTexture===void 0&&(te.__webglTexture=a.createTexture()),te.__version=E.version,r.memory.textures++),le){V.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0){V.__webglFramebuffer[Y]=[];for(let Z=0;Z<E.mipmaps.length;Z++)V.__webglFramebuffer[Y][Z]=a.createFramebuffer()}else V.__webglFramebuffer[Y]=a.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let Y=0;Y<E.mipmaps.length;Y++)V.__webglFramebuffer[Y]=a.createFramebuffer()}else V.__webglFramebuffer=a.createFramebuffer();if(fe)for(let Y=0,Z=Q.length;Y<Z;Y++){let he=n.get(Q[Y]);he.__webglTexture===void 0&&(he.__webglTexture=a.createTexture(),r.memory.textures++)}if(C.samples>0&&ue(C)===!1){V.__webglMultisampledFramebuffer=a.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){let Z=Q[Y];V.__webglColorRenderbuffer[Y]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,V.__webglColorRenderbuffer[Y]);let he=s.convert(Z.format,Z.colorSpace),Ee=s.convert(Z.type),U=v(Z.internalFormat,he,Ee,Z.normalized,Z.colorSpace,C.isXRRenderTarget===!0),J=xt(C);a.renderbufferStorageMultisample(a.RENDERBUFFER,J,U,C.width,C.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Y,a.RENDERBUFFER,V.__webglColorRenderbuffer[Y])}a.bindRenderbuffer(a.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=a.createRenderbuffer(),Ln(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(le){t.bindTexture(a.TEXTURE_CUBE_MAP,te.__webglTexture),tt(a.TEXTURE_CUBE_MAP,E);for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)gt(V.__webglFramebuffer[Y][Z],C,E,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else gt(V.__webglFramebuffer[Y],C,E,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);w(E)?x(a.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Y=0,Z=Q.length;Y<Z;Y++){let he=Q[Y],Ee=n.get(he),U=a.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(U=C.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(U,Ee.__webglTexture),tt(U,he),gt(V.__webglFramebuffer,C,he,a.COLOR_ATTACHMENT0+Y,U,0),w(he)&&x(U)}t.unbindTexture()}else{let Y=a.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Y=C.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(Y,te.__webglTexture),tt(Y,E),E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)gt(V.__webglFramebuffer[Z],C,E,a.COLOR_ATTACHMENT0,Y,Z);else gt(V.__webglFramebuffer,C,E,a.COLOR_ATTACHMENT0,Y,0);w(E)?x(Y):E.mipmaps.length>0&&a.texParameteri(Y,a.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&un(C)}function G(C){let E=C.textures;for(let V=0,te=E.length;V<te;V++){let Q=E[V];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let le=y(C),fe=n.get(Q).__webglTexture;t.bindTexture(le,fe),x(le),t.unbindTexture()}}}let En=[];function bt(C){if(C.samples>0){if(ue(C)===!1){let E=C.textures,V=C.width,te=C.height,Q=a.COLOR_BUFFER_BIT,le=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,fe=n.get(C),Y=E.length>1;if(Y)for(let he=0;he<E.length;he++)t.bindFramebuffer(a.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+he,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,fe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+he,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(a.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(a.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let he=0;he<E.length;he++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=a.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=a.STENCIL_BUFFER_BIT)),Y){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let Ee=n.get(E[he]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Ee,0)}a.blitFramebuffer(0,0,V,te,0,0,V,te,Q,a.NEAREST),c===!0&&(En.length=0,En.push(a.COLOR_ATTACHMENT0+he),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&En.push(le),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,En))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),Y)for(let he=0;he<E.length;he++){t.bindFramebuffer(a.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+he,a.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let Ee=n.get(E[he]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,fe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+he,a.TEXTURE_2D,Ee,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let E=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[E])}}}function xt(C){return Math.min(i.maxSamples,C.samples)}function ue(C){let E=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Lt(C){let E=r.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Oe(C,E){let V=C.colorSpace,te=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==an&&V!==Ei&&(Je.getTransfer(V)===ot?(te!==Gt||Q!==dn)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",V)),E}function Ve(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=re,this.resetTextureUnits=j,this.getTextureUnits=ee,this.setTextureUnits=ae,this.setTexture2D=$,this.setTexture2DArray=se,this.setTexture3D=_e,this.setTextureCube=de,this.rebindTextures=Sn,this.setupRenderTarget=wn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ue,this.dispose=L}function Cx(a,e){function t(n,i=Ei){let s,r=Je.getTransfer(i);if(n===dn)return a.UNSIGNED_BYTE;if(n===wo)return a.UNSIGNED_SHORT_4_4_4_4;if(n===Eo)return a.UNSIGNED_SHORT_5_5_5_1;if(n===Cl)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===Nl)return a.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rl)return a.BYTE;if(n===Il)return a.SHORT;if(n===ss)return a.UNSIGNED_SHORT;if(n===So)return a.INT;if(n===bn)return a.UNSIGNED_INT;if(n===Kt)return a.FLOAT;if(n===$t)return a.HALF_FLOAT;if(n===Pl)return a.ALPHA;if(n===Ll)return a.RGB;if(n===Gt)return a.RGBA;if(n===Kn)return a.DEPTH_COMPONENT;if(n===ti)return a.DEPTH_STENCIL;if(n===rs)return a.RED;if(n===Ao)return a.RED_INTEGER;if(n===Nn)return a.RG;if(n===To)return a.RG_INTEGER;if(n===Ro)return a.RGBA_INTEGER;if(n===Zs||n===Qs||n===$s||n===er)if(r===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Zs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===er)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Zs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$s)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===er)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Io||n===Co||n===No||n===Po)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Io)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===No)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Po)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lo||n===ko||n===Do||n===Uo||n===Fo||n===tr||n===Oo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Lo||n===ko)return r===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Do)return r===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Uo)return s.COMPRESSED_R11_EAC;if(n===Fo)return s.COMPRESSED_SIGNED_R11_EAC;if(n===tr)return s.COMPRESSED_RG11_EAC;if(n===Oo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zo||n===Bo||n===Ho||n===Go||n===Vo||n===Wo||n===jo||n===qo||n===Xo||n===Ko||n===Jo||n===Yo||n===Zo||n===Qo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===zo)return r===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bo)return r===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return r===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return r===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vo)return r===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wo)return r===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return r===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return r===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xo)return r===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ko)return r===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return r===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yo)return r===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zo)return r===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qo)return r===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$o||n===ec||n===tc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===$o)return r===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nc||n===ic||n===nr||n===ac)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===nc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ha?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:t}}var Nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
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

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Bs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ht({vertexShader:Nx,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends Jn{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null,_=typeof XRWebGLBinding<"u",b=new ih,f={},S=t.getContextAttributes(),w=null,x=null,y=[],v=[],g=new Le,M=null,T=null,R=new Tt;R.viewport=new Fe;let I=new Tt;I.viewport=new Fe;let D=[R,I],P=new _o,F=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let $=y[X];return $===void 0&&($=new Fa,y[X]=$),$.getTargetRaySpace()},this.getControllerGrip=function(X){let $=y[X];return $===void 0&&($=new Fa,y[X]=$),$.getGripSpace()},this.getHand=function(X){let $=y[X];return $===void 0&&($=new Fa,y[X]=$),$.getHandSpace()};function k(X){let $=v.indexOf(X.inputSource);if($===-1)return;let se=y[$];se!==void 0&&(se.update(X.inputSource,X.frame,l||r),se.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",H);for(let X=0;X<y.length;X++){let $=v[X];$!==null&&(v[X]=null,y[X].disconnect($))}F=null,L=null,b.reset();for(let X in f)delete f[X];if(e.setRenderTarget(w),p=null,d=null,u=null,i=null,x=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),T!==null){let X=T.camera;X.fov=T.fov,X.zoom=T.zoom,X.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(w=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",N),i.addEventListener("inputsourceschange",H),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,_e=null,de=null;S.depth&&(de=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=S.stencil?ti:Kn,_e=S.stencil?ha:bn);let Ge={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ge),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Bt(d.textureWidth,d.textureHeight,{format:Gt,type:dn,depthTexture:new Vn(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Bt(p.framebufferWidth,p.framebufferHeight,{format:Gt,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(o),re.setContext(i),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function H(X){for(let $=0;$<X.removed.length;$++){let se=X.removed[$],_e=v.indexOf(se);_e>=0&&(v[_e]=null,y[_e].disconnect(se))}for(let $=0;$<X.added.length;$++){let se=X.added[$],_e=v.indexOf(se);if(_e===-1){for(let Ge=0;Ge<y.length;Ge++)if(Ge>=v.length){v.push(se),_e=Ge;break}else if(v[Ge]===null){v[Ge]=se,_e=Ge;break}if(_e===-1)break}let de=y[_e];de&&de.connect(se)}}function z(X,$){$===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices($.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let $=X.near,se=X.far;b.texture!==null&&(b.depthNear>0&&($=b.depthNear),b.depthFar>0&&(se=b.depthFar)),P.near=I.near=R.near=$,P.far=I.far=R.far=se,(F!==P.near||L!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,L=P.far),P.layers.mask=X.layers.mask|6,R.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let _e=X.parent,de=P.cameras;z(P,_e);for(let Ge=0;Ge<de.length;Ge++)z(de[Ge],_e);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),T===null&&X.isPerspectiveCamera&&(T={camera:X,fov:X.fov,zoom:X.zoom}),j(X,P,_e)};function j(X,$,se){se===null?X.matrix.copy($.matrixWorld):(X.matrix.copy(se.matrixWorld),X.matrix.invert(),X.matrix.multiply($.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy($.projectionMatrix),X.projectionMatrixInverse.copy($.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ea*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(P)},this.getCameraTexture=function(X){return f[X]};let ee=null;function ae(X,$){if(h=$.getViewerPose(l||r),m=$,h!==null){let se=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let _e=!1;se.length!==P.cameras.length&&(P.cameras.length=0,_e=!0);for(let De=0;De<se.length;De++){let tt=se[De],dt=null;if(p!==null)dt=p.getViewport(tt);else{let Vt=u.getViewSubImage(d,tt);dt=Vt.viewport,De===0&&(e.setRenderTargetTextures(x,Vt.colorTexture,Vt.depthStencilTexture),e.setRenderTarget(x))}let Ke=D[De];Ke===void 0&&(Ke=new Tt,Ke.layers.enable(De),Ke.viewport=new Fe,D[De]=Ke),Ke.matrix.fromArray(tt.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(tt.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(dt.x,dt.y,dt.width,dt.height),De===0&&(P.matrix.copy(Ke.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),_e===!0&&P.cameras.push(Ke)}let de=i.enabledFeatures;if(de&&de.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let De=u.getDepthInformation(se[0]);De&&De.isValid&&De.texture&&b.init(De,i.renderState)}if(de&&de.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let De=0;De<se.length;De++){let tt=se[De].camera;if(tt){let dt=f[tt];dt||(dt=new Bs,f[tt]=dt);let Ke=u.getCameraImage(tt);dt.sourceTexture=Ke}}}}for(let se=0;se<y.length;se++){let _e=v[se],de=y[se];_e!==null&&de!==void 0&&de.update(_e,$,l||r)}ee&&ee(X,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}let re=new nf;re.setAnimationLoop(ae),this.setAnimationLoop=function(X){ee=X},this.dispose=function(){}}},Lx=new ke,ff=new Ue;ff.set(-1,0,0,0,1,0,0,0,1);function kx(a,e){function t(b,f){b.matrixAutoUpdate===!0&&b.updateMatrix(),f.value.copy(b.matrix)}function n(b,f){f.color.getRGB(b.fogColor.value,Wl(a)),f.isFog?(b.fogNear.value=f.near,b.fogFar.value=f.far):f.isFogExp2&&(b.fogDensity.value=f.density)}function i(b,f,S,w,x){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(b,f):f.isMeshLambertMaterial?(s(b,f),f.envMap&&(b.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(b,f),u(b,f)):f.isMeshPhongMaterial?(s(b,f),h(b,f),f.envMap&&(b.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(b,f),d(b,f),f.isMeshPhysicalMaterial&&p(b,f,x)):f.isMeshMatcapMaterial?(s(b,f),m(b,f)):f.isMeshDepthMaterial?s(b,f):f.isMeshDistanceMaterial?(s(b,f),_(b,f)):f.isMeshNormalMaterial?s(b,f):f.isLineBasicMaterial?(r(b,f),f.isLineDashedMaterial&&o(b,f)):f.isPointsMaterial?c(b,f,S,w):f.isSpriteMaterial?l(b,f):f.isShadowMaterial?(b.color.value.copy(f.color),b.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(b,f){b.opacity.value=f.opacity,f.color&&b.diffuse.value.copy(f.color),f.emissive&&b.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(b.map.value=f.map,t(f.map,b.mapTransform)),f.alphaMap&&(b.alphaMap.value=f.alphaMap,t(f.alphaMap,b.alphaMapTransform)),f.bumpMap&&(b.bumpMap.value=f.bumpMap,t(f.bumpMap,b.bumpMapTransform),b.bumpScale.value=f.bumpScale,f.side===qt&&(b.bumpScale.value*=-1)),f.normalMap&&(b.normalMap.value=f.normalMap,t(f.normalMap,b.normalMapTransform),b.normalScale.value.copy(f.normalScale),f.side===qt&&b.normalScale.value.negate()),f.displacementMap&&(b.displacementMap.value=f.displacementMap,t(f.displacementMap,b.displacementMapTransform),b.displacementScale.value=f.displacementScale,b.displacementBias.value=f.displacementBias),f.emissiveMap&&(b.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,b.emissiveMapTransform)),f.specularMap&&(b.specularMap.value=f.specularMap,t(f.specularMap,b.specularMapTransform)),f.alphaTest>0&&(b.alphaTest.value=f.alphaTest);let S=e.get(f),w=S.envMap,x=S.envMapRotation;w&&(b.envMap.value=w,b.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(x)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(ff),b.reflectivity.value=f.reflectivity,b.ior.value=f.ior,b.refractionRatio.value=f.refractionRatio),f.lightMap&&(b.lightMap.value=f.lightMap,b.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,b.lightMapTransform)),f.aoMap&&(b.aoMap.value=f.aoMap,b.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,b.aoMapTransform))}function r(b,f){b.diffuse.value.copy(f.color),b.opacity.value=f.opacity,f.map&&(b.map.value=f.map,t(f.map,b.mapTransform))}function o(b,f){b.dashSize.value=f.dashSize,b.totalSize.value=f.dashSize+f.gapSize,b.scale.value=f.scale}function c(b,f,S,w){b.diffuse.value.copy(f.color),b.opacity.value=f.opacity,b.size.value=f.size*S,b.scale.value=w*.5,f.map&&(b.map.value=f.map,t(f.map,b.uvTransform)),f.alphaMap&&(b.alphaMap.value=f.alphaMap,t(f.alphaMap,b.alphaMapTransform)),f.alphaTest>0&&(b.alphaTest.value=f.alphaTest)}function l(b,f){b.diffuse.value.copy(f.color),b.opacity.value=f.opacity,b.rotation.value=f.rotation,f.map&&(b.map.value=f.map,t(f.map,b.mapTransform)),f.alphaMap&&(b.alphaMap.value=f.alphaMap,t(f.alphaMap,b.alphaMapTransform)),f.alphaTest>0&&(b.alphaTest.value=f.alphaTest)}function h(b,f){b.specular.value.copy(f.specular),b.shininess.value=Math.max(f.shininess,1e-4)}function u(b,f){f.gradientMap&&(b.gradientMap.value=f.gradientMap)}function d(b,f){b.metalness.value=f.metalness,f.metalnessMap&&(b.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,b.metalnessMapTransform)),b.roughness.value=f.roughness,f.roughnessMap&&(b.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,b.roughnessMapTransform)),f.envMap&&(b.envMapIntensity.value=f.envMapIntensity)}function p(b,f,S){b.ior.value=f.ior,f.diffuseRoughness>0&&(b.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),f.sheen>0&&(b.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),b.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(b.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,b.sheenColorMapTransform)),f.sheenRoughnessMap&&(b.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,b.sheenRoughnessMapTransform))),f.clearcoat>0&&(b.clearcoat.value=f.clearcoat,b.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(b.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,b.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(b.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qt&&b.clearcoatNormalScale.value.negate())),f.dispersion>0&&(b.dispersion.value=f.dispersion),f.retroreflectivity>0&&(b.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(b.iridescence.value=f.iridescence,b.iridescenceIOR.value=f.iridescenceIOR,b.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(b.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,b.iridescenceMapTransform)),f.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),f.transmission>0&&(b.transmission.value=f.transmission,b.transmissionSamplerMap.value=S.texture,b.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(b.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,b.transmissionMapTransform)),b.thickness.value=f.thickness,f.thicknessMap&&(b.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=f.attenuationDistance,b.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(b.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(b.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=f.specularIntensity,b.specularColor.value.copy(f.specularColor),f.specularColorMap&&(b.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,b.specularColorMapTransform)),f.specularIntensityMap&&(b.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,b.specularIntensityMapTransform))}function m(b,f){f.matcap&&(b.matcap.value=f.matcap)}function _(b,f){let S=e.get(f).light;b.referencePosition.value.setFromMatrixPosition(S.matrixWorld),b.nearDistance.value=S.shadow.camera.near,b.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Dx(a,e,t,n){let i={},s={};function r(S,w){let x=w.program;n.uniformBlockBinding(S,x,i[S.id])}function o(S,w){let x=i[S.id];x===void 0&&(m(S),x=c(S),i[S.id]=x,S.addEventListener("dispose",b));let y=w.program;n.updateUBOMapping(S,y);let v=e.render.frame;s[S.id]!==v&&(l(S),s[S.id]=v)}function c(S){let w=a.createBuffer(),x=S.__size,y=S.usage;return a.bindBuffer(a.UNIFORM_BUFFER,w),a.bufferData(a.UNIFORM_BUFFER,x,y),a.bindBuffer(a.UNIFORM_BUFFER,null),w}function l(S){let w=i[S.id],x=S.uniforms,y=S.__cache;a.bindBuffer(a.UNIFORM_BUFFER,w);for(let v=0,g=x.length;v<g;v++){let M=x[v];if(Array.isArray(M))for(let T=0,R=M.length;T<R;T++)h(M[T],v,T,y);else h(M,v,0,y)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function h(S,w,x,y){if(d(S,w,x,y)===!0){let v=S.__offset,g=S.value;if(Array.isArray(g)){let M=0;for(let T=0;T<g.length;T++){let R=g[T],I=_(R,!0);u(R,S.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,S.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,v,S.__data)}}function u(S,w,x){typeof S=="number"||typeof S=="boolean"?w[x]=S:S.isMatrix3?(w[x]=S.elements[0],w[x+1]=S.elements[1],w[x+2]=S.elements[2],w[x+3]=0,w[x+4]=S.elements[3],w[x+5]=S.elements[4],w[x+6]=S.elements[5],w[x+7]=0,w[x+8]=S.elements[6],w[x+9]=S.elements[7],w[x+10]=S.elements[8],w[x+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-x),x):S.toArray(w,x)}function d(S,w,x,y){let v=S.value,g=w+"_"+x;if(Array.isArray(v)){y[g]===void 0&&(y[g]=[]);let M=y[g],T=!1;for(let R=0;R<v.length;R++)p(v[R],M,R)===!0&&(T=!0);return T}return p(v,y,g)}function p(S,w,x){if(w[x]===void 0)return typeof S=="number"||typeof S=="boolean"?w[x]=S:ArrayBuffer.isView(S)?w[x]=S.slice():w[x]=S.clone(),!0;{let y=w[x];if(typeof S=="number"||typeof S=="boolean"){if(y!==S)return w[x]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(y.equals(S)===!1)return y.copy(S),!0}}return!1}function m(S){let w=S.uniforms,x=0,y=16;for(let g=0,M=w.length;g<M;g++){let T=Array.isArray(w[g])?w[g]:[w[g]];for(let R=0,I=T.length;R<I;R++){let D=T[R],P=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(w[g])||Array.isArray(D.value),L=x;for(let N=0,H=P.length;N<H;N++){let z=P[N],j=_(z,F),ee=x%y,ae=ee%j.boundary,re=ee+ae;x+=ae,re!==0&&y-re<j.storage&&(x+=y-re),N===0&&(L=x),x+=j.storage}let k=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new k((x-L)/Float32Array.BYTES_PER_ELEMENT),D.__offset=L}}let v=x%y;return v>0&&(x+=y-v),S.__size=x,S.__cache={},this}function _(S,w){let x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=16,x.storage=48):S.isMatrix4?(x.boundary=16,x.storage=64):S.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(x.boundary=16,x.storage=S.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function b(S){let w=S.target;w.removeEventListener("dispose",b),a.deleteBuffer(i[w.id]),delete i[w.id],delete s[w.id]}function f(){for(let S in i)a.deleteBuffer(i[S]);i={},s={}}return{bind:r,update:o,dispose:f}}var Ux=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function Fx(){return ii===null&&(ii=new It(Ux,16,16,Nn,$t),ii.name="DFG_LUT",ii.minFilter=rt,ii.magFilter=rt,ii.wrapS=on,ii.wrapT=on,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var uc=class{constructor(e={}){let{canvas:t=Tu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=dn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let _=p,b=new Set([Ro,To,Ao]),f=new Set([dn,bn,ss,ha,wo,Eo]),S=new Uint32Array(4),w=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,v=null,g=[],M=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,D=null,P=null,F=null,L=null;this._outputColorSpace=_t;let k=0,N=0,H=null,z=-1,j=null,ee=new Fe,ae=new Fe,re=null,X=new ce(0),$=0,se=t.width,_e=t.height,de=1,Ge=null,yt=null,De=new Fe(0,0,se,_e),tt=new Fe(0,0,se,_e),dt=!1,Ke=new Di,Vt=new co,wt=!1,Mn=!1,gt=new ke,Ln=new B,Wt=new Fe,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Sn=!1;function wn(){return H===null?de:1}let G=n;function En(A,O){return t.getContext(A,O)}let bt,xt,ue,Lt,Oe,Ve,C,E,V,te,Q,le,fe,Y,Z,he,Ee,U,J,ne,oe,ge,ve;try{let A={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ye,!1),G===null){let O="webgl2";if(G=En(O,A),G===null)throw En(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(A){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Be("WebGLRenderer: "+A.message),A}function ze(){bt=new Kb(G),bt.init(),oe=new Cx(G,bt),xt=new Fb(G,bt,e,oe),ue=new Rx(G,bt),xt.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),P=G.createFramebuffer(),F=G.createFramebuffer(),L=G.createFramebuffer(),Lt=new Zb(G),Oe=new px,Ve=new Ix(G,bt,ue,Oe,xt,oe,Lt),C=new Xb(R),E=new Yp(G),ge=new Db(G,E),V=new Jb(G,E,Lt,ge),te=new $b(G,V,E,ge,Lt),U=new Qb(G,xt,Ve),Z=new Ob(Oe),Q=new fx(R,C,bt,xt,ge,Z),le=new kx(R,Oe),fe=new gx,Y=new Mx(bt),Ee=new kb(R,C,ue,te,m,c),he=new Tx(R,te,xt),ve=new Dx(G,Lt,xt,ue),J=new Ub(G,bt,Lt),ne=new Yb(G,bt,Lt),Lt.programs=Q.programs,R.capabilities=xt,R.extensions=bt,R.properties=Oe,R.renderLists=fe,R.shadowMap=he,R.state=ue,R.info=Lt}_!==dn&&(T=new t0(_,t.width,t.height,o,i,s));let ie=new ah(R,G);this.xr=ie,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=bt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=bt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(A){A===void 0||A===de||(de=A,this.setSize(se,_e,!1))},this.getSize=function(A){return A.set(se,_e)},this.setSize=function(A,O,K=!0){if(ie.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}se=A,_e=O,t.width=Math.floor(A*de),t.height=Math.floor(O*de),K===!0&&(t.style.width=A+"px",t.style.height=O+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(se*de,_e*de).floor()},this.setDrawingBufferSize=function(A,O,K){se=A,_e=O,de=K,t.width=Math.floor(A*K),t.height=Math.floor(O*K),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(_===dn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ee)},this.getViewport=function(A){return A.copy(De)},this.setViewport=function(A,O,K,W){A.isVector4?De.set(A.x,A.y,A.z,A.w):De.set(A,O,K,W),ue.viewport(ee.copy(De).multiplyScalar(wn()).round())},this.getScissor=function(A){return A.copy(tt)},this.setScissor=function(A,O,K,W){A.isVector4?tt.set(A.x,A.y,A.z,A.w):tt.set(A,O,K,W),ue.scissor(ae.copy(tt).multiplyScalar(wn()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(A){ue.setScissorTest(dt=A)},this.setOpaqueSort=function(A){Ge=A},this.setTransparentSort=function(A){yt=A},this.getClearColor=function(A){return A.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,K=!0){let W=0;if(A){let q=!1;if(H!==null){let pe=H.texture.format;q=b.has(pe)}if(q){let pe=H.texture.type,Ae=f.has(pe),me=Ee.getClearColor(),Se=Ee.getClearAlpha(),Pe=me.r,He=me.g,$e=me.b;Ae?(S[0]=Pe,S[1]=He,S[2]=$e,S[3]=Se,G.clearBufferuiv(G.COLOR,0,S)):(w[0]=Pe,w[1]=He,w[2]=$e,w[3]=Se,G.clearBufferiv(G.COLOR,0,w))}else W|=G.COLOR_BUFFER_BIT}O&&(W|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&G.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),T!==null&&T.dispose(),Ee.dispose(),fe.dispose(),Y.dispose(),Ve.dispose(),Oe.dispose(),C.dispose(),te.dispose(),V.dispose(),ge.dispose(),ve.dispose(),Q.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Qh),ie.removeEventListener("sessionend",$h),Wi.stop()};function je(A){A.preventDefault(),Ps("WebGLRenderer: Context Lost."),I=!0}function Ce(){Ps("WebGLRenderer: Context Restored."),I=!1;let A=Lt.autoReset,O=he.enabled,K=he.autoUpdate,W=he.needsUpdate,q=he.type;ze(),Lt.autoReset=A,he.enabled=O,he.autoUpdate=K,he.needsUpdate=W,he.type=q}function ye(A){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Xe(A){let O=A.target;O.removeEventListener("dispose",Xe),Ct(O)}function Ct(A){kn(A),Oe.remove(A)}function kn(A){let O=Oe.get(A).programs;O!==void 0&&(O.forEach(function(K){Q.releaseProgram(K)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,K,W,q,pe){O===null&&(O=un);let Ae=q.isMesh&&q.matrixWorld.determinantAffine()<0,me=Vf(A,O,K,W,q);ue.setMaterial(W,Ae);let Se=K.index,Pe=1;if(W.wireframe===!0){if(Se=V.getWireframeAttribute(K),Se===void 0)return;Pe=2}let He=K.drawRange,$e=K.attributes.position,Ie=He.start*Pe,Ze=(He.start+He.count)*Pe;pe!==null&&(Ie=Math.max(Ie,pe.start*Pe),Ze=Math.min(Ze,(pe.start+pe.count)*Pe)),Se!==null?(Ie=Math.max(Ie,0),Ze=Math.min(Ze,Se.count)):$e!=null&&(Ie=Math.max(Ie,0),Ze=Math.min(Ze,$e.count));let Et=Ze-Ie;if(Et<0||Et===1/0)return;ge.setup(q,W,me,K,Se);let pt,ut=J;if(Se!==null&&(pt=E.get(Se),ut=ne,ut.setIndex(pt)),q.isMesh)W.wireframe===!0?(ue.setLineWidth(W.wireframeLinewidth*wn()),ut.setMode(G.LINES)):ut.setMode(G.TRIANGLES);else if(q.isLine){let Jt=W.linewidth;Jt===void 0&&(Jt=1),ue.setLineWidth(Jt*wn()),q.isLineSegments?ut.setMode(G.LINES):q.isLineLoop?ut.setMode(G.LINE_LOOP):ut.setMode(G.LINE_STRIP)}else q.isPoints?ut.setMode(G.POINTS):q.isSprite&&ut.setMode(G.TRIANGLES);if(q.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))ut.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Jt=q._multiDrawStarts,Te=q._multiDrawCounts,tn=q._multiDrawCount,st=Se?E.get(Se).bytesPerElement:1,ji=Oe.get(W).currentProgram.getUniforms();for(let Yt=0;Yt<tn;Yt++)ji.setValue(G,"_gl_DrawID",Yt),ut.render(Jt[Yt]/st,Te[Yt])}else if(q.isInstancedMesh)ut.renderInstances(Ie,Et,q.count);else if(K.isInstancedBufferGeometry){let Jt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Te=Math.min(K.instanceCount,Jt);ut.renderInstances(Ie,Et,Te)}else ut.render(Ie,Et)};function Zh(A,O,K,W){D!==null&&A.isNodeMaterial&&D.setObject(W,A),wt===!0&&Z.setState(A,K,!1),A.transparent===!0&&A.side===hn&&A.forceSinglePass===!1?(A.side=qt,A.needsUpdate=!0,xs(A,O,W),A.side=$n,A.needsUpdate=!0,xs(A,O,W),A.side=hn):xs(A,O,W)}this.compile=function(A,O,K=null){K===null&&(K=A),D!==null&&D.renderStart(A,O,K),v=Y.get(K),v.init(O),M.push(v),K.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),A!==K&&A.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),v.setupLights(),D!==null&&D.updateLights(v.state.lightsArray),Mn=this.localClippingEnabled,wt=Z.init(this.clippingPlanes,Mn),wt===!0&&Z.setGlobalState(this.clippingPlanes,O),D!==null&&he.render(v.state.shadowsArray,K,O);let W=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let pe=q.material;if(pe)if(Array.isArray(pe))for(let Ae=0;Ae<pe.length;Ae++){let me=pe[Ae];Zh(me,K,O,q),W.add(me)}else Zh(pe,K,O,q),W.add(pe)}),v=M.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(A,O,K=null){let W=this.compile(A,O,K);return new Promise(q=>{function pe(){if(W.forEach(function(Ae){let Se=Oe.get(Ae).currentProgram;(Se===void 0||Se.isReady())&&W.delete(Ae)}),W.size===0){q(A);return}setTimeout(pe,10)}bt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Cc=null;function Hf(A){Cc&&Cc(A)}function Qh(){Wi.stop()}function $h(){Wi.start()}let Wi=new nf;Wi.setAnimationLoop(Hf),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(A){Cc=A,ie.setAnimationLoop(A),A===null?Wi.stop():Wi.start()},ie.addEventListener("sessionstart",Qh),ie.addEventListener("sessionend",$h),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(A,O);let K=ie.enabled===!0&&ie.isPresenting===!0,W=T!==null&&(H===null||K)&&T.begin(R,H);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(O),O=ie.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,O,H),v=Y.get(A,M.length),v.init(O),v.state.textureUnits=Ve.getTextureUnits(),M.push(v),gt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Vt.setFromArrayCamera(O):Ke.setFromProjectionMatrix(gt,Tn,O.reversedDepth),Mn=this.localClippingEnabled,wt=Z.init(this.clippingPlanes,Mn),y=fe.get(A,g.length),y.init(),g.push(y),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Ae=R.xr.getDepthSensingMesh();Ae!==null&&Nc(Ae,O,-1/0,R.sortObjects)}Nc(A,O,0,R.sortObjects),y.finish(),D!==null&&D.updateLights(v.state.lightsArray),R.sortObjects===!0&&y.sort(Ge,yt),Sn=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Sn&&Ee.addToRenderList(y,A),this.info.autoReset===!0&&this.info.reset(),wt===!0&&Z.beginShadows();let q=v.state.shadowsArray;if(he.render(q,A,O),wt===!0&&Z.endShadows(),(W&&T.hasRenderPass())===!1){let Ae=y.opaque,me=y.transmissive;if(v.setupLights(),O.isArrayCamera){let Se=O.cameras;if(me.length>0)for(let Pe=0,He=Se.length;Pe<He;Pe++){let $e=Se[Pe];td(Ae,me,A,$e)}Sn&&Ee.render(A);for(let Pe=0,He=Se.length;Pe<He;Pe++){let $e=Se[Pe];ed(y,A,$e,$e.viewport)}}else me.length>0&&td(Ae,me,A,O),Sn&&Ee.render(A),ed(y,A,O)}H!==null&&N===0&&(Ve.updateMultisampleRenderTarget(H),Ve.updateRenderTargetMipmap(H)),W&&T.end(R),A.isScene===!0&&A.onAfterRender(R,A,O),ge.resetDefaultState(),z=-1,j=null,M.pop(),M.length>0?(v=M[M.length-1],Ve.setTextureUnits(v.state.textureUnits),wt===!0&&Z.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,g.pop(),g.length>0?y=g[g.length-1]:y=null,D!==null&&D.renderEnd()};function Nc(A,O,K,W){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){let Ae=O.isArrayCamera?Vt:Ke;if(!A.frustumCulled||A.intersectsFrustum(Ae)){W&&Wt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(gt);let me=te.update(A),Se=A.material;Se.visible&&y.push(A,me,Se,K,Wt.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Ae=O.isArrayCamera?Vt:Ke;if(!A.frustumCulled||A.intersectsFrustum(Ae)){let me=te.update(A),Se=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Wt.copy(A.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Wt.copy(me.boundingSphere.center)),Wt.applyMatrix4(A.matrixWorld).applyMatrix4(gt)),Array.isArray(Se)){let Pe=me.groups;for(let He=0,$e=Pe.length;He<$e;He++){let Ie=Pe[He],Ze=Se[Ie.materialIndex];Ze&&Ze.visible&&y.push(A,me,Ze,K,Wt.z,Ie,O)}}else Se.visible&&y.push(A,me,Se,K,Wt.z,null,O)}}}let pe=A.children;for(let Ae=0,me=pe.length;Ae<me;Ae++)Nc(pe[Ae],O,K,W)}function ed(A,O,K,W){let{opaque:q,transmissive:pe,transparent:Ae}=A;v.setupLightsView(K),wt===!0&&Z.setGlobalState(R.clippingPlanes,K),W&&ue.viewport(ee.copy(W)),q.length>0&&xr(q,O,K),pe.length>0&&xr(pe,O,K),Ae.length>0&&xr(Ae,O,K),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function td(A,O,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[W.id]===void 0){let Ie=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[W.id]=new Bt(1,1,{generateMipmaps:!0,type:Ie?$t:dn,minFilter:Xt,samples:Math.max(4,xt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let pe=v.state.transmissionRenderTarget[W.id],Ae=W.viewport||ee;pe.setSize(Ae.z*R.transmissionResolutionScale,Ae.w*R.transmissionResolutionScale);let me=R.getRenderTarget(),Se=R.getActiveCubeFace(),Pe=R.getActiveMipmapLevel();R.setRenderTarget(pe),R.getClearColor(X),$=R.getClearAlpha(),$<1&&R.setClearColor(16777215,.5),R.clear(),Sn&&Ee.render(K);let He=R.toneMapping;R.toneMapping=ei;let $e=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),v.setupLightsView(W),wt===!0&&Z.setGlobalState(R.clippingPlanes,W),xr(A,K,W),Ve.updateMultisampleRenderTarget(pe),Ve.updateRenderTargetMipmap(pe),bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Ze=0,Et=O.length;Ze<Et;Ze++){let pt=O[Ze],{object:ut,geometry:Jt,material:Te,group:tn}=pt;if(Te.side===hn&&ut.layers.test(W.layers)){let st=Te.side;Te.side=qt,Te.needsUpdate=!0,nd(ut,K,W,Jt,Te,tn),Te.side=st,Te.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ve.updateMultisampleRenderTarget(pe),Ve.updateRenderTargetMipmap(pe))}R.setRenderTarget(me,Se,Pe),R.setClearColor(X,$),$e!==void 0&&(W.viewport=$e),R.toneMapping=He}function xr(A,O,K){let W=O.isScene===!0?O.overrideMaterial:null;for(let q=0,pe=A.length;q<pe;q++){let Ae=A[q],{object:me,geometry:Se,group:Pe}=Ae,He=Ae.material;He.allowOverride===!0&&W!==null&&(He=W),me.layers.test(K.layers)&&nd(me,O,K,Se,He,Pe)}}function nd(A,O,K,W,q,pe){D!==null&&q.isNodeMaterial&&D.setObject(A,q),A.onBeforeRender(R,O,K,W,q,pe),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(R,O,K,W,A,pe),q.transparent===!0&&q.side===hn&&q.forceSinglePass===!1?(q.side=qt,q.needsUpdate=!0,R.renderBufferDirect(K,O,W,q,A,pe),q.side=$n,q.needsUpdate=!0,R.renderBufferDirect(K,O,W,q,A,pe),q.side=hn):R.renderBufferDirect(K,O,W,q,A,pe),A.onAfterRender(R,O,K,W,q,pe)}function id(A){let O=0;for(let K of A)K.texture!==null&&O++;return O}function xs(A,O,K){O.isScene!==!0&&(O=un);let W=Oe.get(A),q=v.state.lights,pe=v.state.shadowsArray,Ae=q.state.version,me=Q.getParameters(A,q.state,pe,O,K,v.state.lightProbeGridArray),Se=Q.getProgramCacheKey(me),Pe=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let He=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=C.get(A.envMap||W.environment,He),W.envMapRotation=W.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Pe===void 0&&(A.addEventListener("dispose",Xe),Pe=new Map,W.programs=Pe,W.programVariants=new Map);let $e=Pe.get(Se);if($e!==void 0){if(W.currentProgram===$e&&W.lightsStateVersion===Ae)return sd(A,me),$e}else me.uniforms=Q.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,K,me),A.onBeforeCompile(me,R),$e=Q.acquireProgram(me,Se),Pe.set(Se,$e),W.uniforms=me.uniforms;let Ie=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ie.clippingPlanes=Z.uniform),sd(A,me),W.needsLights=jf(A),W.lightsStateVersion=Ae,W.needsLights&&(Ie.ambientLightColor.value=q.state.ambient,Ie.sunLights.value=q.state.sun,Ie.sunLightShadows.value=q.state.sunShadow,Ie.directionalLights.value=q.state.directional,Ie.directionalLightShadows.value=q.state.directionalShadow,Ie.spotLights.value=q.state.spot,Ie.spotLightShadows.value=q.state.spotShadow,Ie.rectAreaLights.value=q.state.rectArea,Ie.ltc_1.value=q.state.rectAreaLTC1,Ie.ltc_2.value=q.state.rectAreaLTC2,Ie.pointLights.value=q.state.point,Ie.pointLightShadows.value=q.state.pointShadow,Ie.hemisphereLights.value=q.state.hemi,Ie.sunShadowMatrix.value=q.state.sunShadowMatrix,Ie.sunShadowCascade.value=q.state.sunShadowCascade,Ie.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ie.spotLightMatrix.value=q.state.spotLightMatrix,Ie.spotLightMap.value=q.state.spotLightMap,Ie.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=id(v.state.lightProbeGridArray),W.currentProgram=$e,W.uniformsList=null,$e}function Gf(A,O,K,W,q){let pe=Oe.get(A),Ae=pe.currentProgram.id+","+W+","+q,me=pe.programVariants.get(Ae);return me===void 0?(me=xs(A,O,K),pe.programVariants.set(Ae,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=W,pe.toneMapping=q),me}function ad(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=cs.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function sd(A,O){let K=Oe.get(A);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function Vf(A,O,K,W,q){O.isScene!==!0&&(O=un),Ve.resetTextureUnits();let pe=O.fog,Ae=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,me=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Je.workingColorSpace,Se=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Pe=C.get(W.envMap||Ae,Se),He=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,$e=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ie=!!K.morphAttributes.position,Ze=!!K.morphAttributes.normal,Et=!!K.morphAttributes.color,pt=ei;W.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(pt=R.toneMapping);let ut=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Jt=ut!==void 0?ut.length:0,Te=Oe.get(W),tn=v.state.lights;if(wt===!0&&(Mn===!0||A!==j)){let mt=A===j&&W.id===z;Z.setState(W,A,mt)}let st=!1,ji=!1;W.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==tn.state.version||q.isBatchedMesh&&Te.batching===!1||!q.isBatchedMesh&&Te.batching===!0||q.isBatchedMesh&&Te.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Te.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Te.instancing===!1||!q.isInstancedMesh&&Te.instancing===!0||q.isSkinnedMesh&&Te.skinning===!1||!q.isSkinnedMesh&&Te.skinning===!0||q.isInstancedMesh&&Te.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Te.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Te.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Te.instancingMorph===!1&&q.morphTexture!==null||Te.envMap!==Pe||W.fog===!0&&Te.fog!==pe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Z.numPlanes||Te.numIntersection!==Z.numIntersection)||Te.vertexAlphas!==He||Te.vertexTangents!==$e||Te.morphTargets!==Ie||Te.morphNormals!==Ze||Te.morphColors!==Et||Te.morphTargetsCount!==Jt||Te.numLightProbeGrids!==id(v.state.lightProbeGridArray)?st=!0:(Te.outputColorSpace!==me||Te.toneMapping!==pt)&&(ji=!0):(st=!0,Te.__version=W.version);let Yt=Te.currentProgram;(st===!0||ji===!0)&&(Yt=ji===!0?Gf(W,O,q,me,pt):xs(W,O,q),D&&W.isNodeMaterial&&D.onUpdateProgram(W,Yt,Te));let vr=!1,Ii=!1,qi=!1,it=Yt.getUniforms(),Ot=Te.uniforms;if(ue.useProgram(Yt.program)&&(vr=!0,Ii=!0,qi=!0),W.id!==z&&(z=W.id,Ii=!0),vr||j!==A){ue.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),it.setValue(G,"projectionMatrix",A.projectionMatrix),it.setValue(G,"viewMatrix",A.matrixWorldInverse);let kt=it.map.cameraPosition;kt!==void 0&&kt.setValue(G,Ln.setFromMatrixPosition(A.matrixWorld)),xt.logarithmicDepthBuffer&&it.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&it.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),j!==A&&(j=A,Ii=!0,qi=!0)}if(Te.needsLights&&(tn.state.sunShadowMap.length>0&&it.setValue(G,"sunShadowMap",tn.state.sunShadowMap,Ve),tn.state.directionalShadowMap.length>0&&it.setValue(G,"directionalShadowMap",tn.state.directionalShadowMap,Ve),tn.state.spotShadowMap.length>0&&it.setValue(G,"spotShadowMap",tn.state.spotShadowMap,Ve),tn.state.pointShadowMap.length>0&&it.setValue(G,"pointShadowMap",tn.state.pointShadowMap,Ve)),q.isSkinnedMesh){it.setOptional(G,q,"bindMatrix"),it.setOptional(G,q,"bindMatrixInverse");let mt=q.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),it.setValue(G,"boneTexture",mt.boneTexture,Ve))}q.isBatchedMesh&&(it.setOptional(G,q,"batchingTexture"),it.setValue(G,"batchingTexture",q._matricesTexture,Ve),it.setOptional(G,q,"batchingIdTexture"),it.setValue(G,"batchingIdTexture",q._indirectTexture,Ve),it.setOptional(G,q,"batchingColorTexture"),q._colorsTexture!==null&&it.setValue(G,"batchingColorTexture",q._colorsTexture,Ve));let Dn=K.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&U.update(q,K,Yt),(Ii||Te.receiveShadow!==q.receiveShadow)&&(Te.receiveShadow=q.receiveShadow,it.setValue(G,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Ot.envMapIntensity.value=O.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=Fx()),Ii){if(it.setValue(G,"toneMappingExposure",R.toneMappingExposure),Te.needsLights&&Wf(Ot,qi),pe&&W.fog===!0&&le.refreshFogUniforms(Ot,pe),le.refreshMaterialUniforms(Ot,W,de,_e,v.state.transmissionRenderTarget[A.id]),Te.needsLights&&Te.numLightProbeGrids>0){let mt=x,kt=0;for(let Wn of v.state.lightProbeGridArray)Wn.texture!==null&&(mt.textures[kt]=Wn.texture,mt.min[kt]=Wn.boundingBox.min,mt.max[kt]=Wn.boundingBox.max,mt.resolution[kt]=Wn.resolution,mt.intensity[kt]=Wn.intensity,kt++);for(let Wn in mt)mt[Wn].length=kt;Ot.probesSH.value=mt.textures,Ot.probesMin.value=mt.min,Ot.probesMax.value=mt.max,Ot.probesResolution.value=mt.resolution,Ot.probesIntensity.value=mt.intensity}cs.upload(G,ad(Te),Ot,Ve)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(cs.upload(G,ad(Te),Ot,Ve),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&it.setValue(G,"center",q.center),it.setValue(G,"modelViewMatrix",q.modelViewMatrix),it.setValue(G,"normalMatrix",q.normalMatrix),it.setValue(G,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let mt=W.uniformsGroups;for(let kt=0,Wn=mt.length;kt<Wn;kt++){let od=mt[kt];ve.update(od,Yt),ve.bind(od,Yt)}}return Yt}function Wf(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function jf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,O,K){let W=Oe.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Oe.get(A.texture).__webglTexture=O,Oe.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let K=Oe.get(A);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,K=0){H=A,k=O,N=K;let W=null,q=!1,pe=!1;if(A){let me=Oe.get(A);if(me.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(G.FRAMEBUFFER,me.__webglFramebuffer),ee.copy(A.viewport),ae.copy(A.scissor),re=A.scissorTest,ue.viewport(ee),ue.scissor(ae),ue.setScissorTest(re),z=-1;return}else if(me.__webglFramebuffer===void 0)Ve.setupRenderTarget(A);else if(me.__hasExternalTextures)Ve.rebindTextures(A,Oe.get(A.texture).__webglTexture,Oe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(me.__boundDepthTexture!==He){if(He!==null&&Oe.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(A)}}let Se=A.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(pe=!0);let Pe=Oe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Pe[O])?W=Pe[O][K]:W=Pe[O],q=!0):A.samples>0&&Ve.useMultisampledRTT(A)===!1?W=Oe.get(A).__webglMultisampledFramebuffer:Array.isArray(Pe)?W=Pe[K]:W=Pe,ee.copy(A.viewport),ae.copy(A.scissor),re=A.scissorTest}else ee.copy(De).multiplyScalar(de).round(),ae.copy(tt).multiplyScalar(de).round(),re=dt;if(K!==0&&(W=P),ue.bindFramebuffer(G.FRAMEBUFFER,W)&&ue.drawBuffers(A,W),ue.viewport(ee),ue.scissor(ae),ue.setScissorTest(re),q){let me=Oe.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+O,me.__webglTexture,K)}else if(pe){let me=O;for(let Se=0;Se<A.textures.length;Se++){let Pe=Oe.get(A.textures[Se]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Se,Pe.__webglTexture,K,me)}}else if(A!==null&&K!==0){let me=Oe.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,me.__webglTexture,K)}z=-1};function rd(A){let O=Oe.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=xt.textureFormatReadable(A.format),O.__typeReadable=xt.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,K,W,q,pe,Ae,me=0){if(!(A&&A.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Se=Se[Ae]),Array.isArray(Se)&&(Se=Se[0]),Se){let Pe=ue.getBoundFramebuffer(G.READ_FRAMEBUFFER);ue.bindFramebuffer(G.READ_FRAMEBUFFER,Se);try{let He=A.textures[me],$e=He.format,Ie=He.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+me);let Ze=rd(He);if(Ze.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-W&&K>=0&&K<=A.height-q&&G.readPixels(O,K,W,q,oe.convert($e),oe.convert(Ie),pe)}finally{ue.bindFramebuffer(G.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(A,O,K,W,q,pe,Ae,me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Se=Se[Ae]),Array.isArray(Se)&&(Se=Se[0]),Se)if(O>=0&&O<=A.width-W&&K>=0&&K<=A.height-q){let Pe=ue.getBoundFramebuffer(G.READ_FRAMEBUFFER);ue.bindFramebuffer(G.READ_FRAMEBUFFER,Se);let He=A.textures[me],$e=He.format,Ie=He.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+me);let Ze=rd(He);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Et),G.bufferData(G.PIXEL_PACK_BUFFER,pe.byteLength,G.STREAM_READ),G.readPixels(O,K,W,q,oe.convert($e),oe.convert(Ie),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(G.READ_FRAMEBUFFER,Pe);let pt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Iu(G,pt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Et),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,pe),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Et),G.deleteSync(pt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,K=0){let W=Math.pow(2,-K),q=Math.floor(A.image.width*W),pe=Math.floor(A.image.height*W),Ae=O!==null?O.x:0,me=O!==null?O.y:0;Ve.setTexture2D(A,0),ue.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,K,0,0,Ae,me,q,pe),ue.unbindTexture()},this.copyTextureToTexture=function(A,O,K=null,W=null,q=0,pe=0){let Ae,me,Se,Pe,He,$e,Ie,Ze,Et,pt=A.isCompressedTexture?A.mipmaps[pe]:A.image;if(K!==null)Ae=K.max.x-K.min.x,me=K.max.y-K.min.y,Se=K.isBox3?K.max.z-K.min.z:1,Pe=K.min.x,He=K.min.y,$e=K.isBox3?K.min.z:0;else{let it=Math.pow(2,-q);Ae=Math.floor(A.width*it),me=Math.floor(A.height*it),A.isDataArrayTexture?Se=pt.depth:A.isData3DTexture?Se=Math.floor(pt.depth*it):Se=1,Pe=0,He=0,$e=0}W!==null?(Ie=W.x,Ze=W.y,Et=W.z):(Ie=0,Ze=0,Et=0);let ut=oe.convert(O.format),Jt=oe.convert(O.type),Te;O.isData3DTexture?(Ve.setTexture3D(O,0),Te=G.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ve.setTexture2DArray(O,0),Te=G.TEXTURE_2D_ARRAY):(Ve.setTexture2D(O,0),Te=G.TEXTURE_2D),ue.activeTexture(G.TEXTURE0),ue.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,O.flipY),ue.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ue.pixelStorei(G.UNPACK_ALIGNMENT,O.unpackAlignment);let tn=ue.getParameter(G.UNPACK_ROW_LENGTH),st=ue.getParameter(G.UNPACK_IMAGE_HEIGHT),ji=ue.getParameter(G.UNPACK_SKIP_PIXELS),Yt=ue.getParameter(G.UNPACK_SKIP_ROWS),vr=ue.getParameter(G.UNPACK_SKIP_IMAGES);ue.pixelStorei(G.UNPACK_ROW_LENGTH,pt.width),ue.pixelStorei(G.UNPACK_IMAGE_HEIGHT,pt.height),ue.pixelStorei(G.UNPACK_SKIP_PIXELS,Pe),ue.pixelStorei(G.UNPACK_SKIP_ROWS,He),ue.pixelStorei(G.UNPACK_SKIP_IMAGES,$e);let Ii=A.isDataArrayTexture||A.isData3DTexture,qi=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let it=Oe.get(A),Ot=Oe.get(O),Dn=Oe.get(it.__renderTarget),mt=Oe.get(Ot.__renderTarget);ue.bindFramebuffer(G.READ_FRAMEBUFFER,Dn.__webglFramebuffer),ue.bindFramebuffer(G.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let kt=0;kt<Se;kt++)Ii&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Oe.get(A).__webglTexture,q,$e+kt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Oe.get(O).__webglTexture,pe,Et+kt)),G.blitFramebuffer(Pe,He,Pe+Ae,He+me,Ie,Ze,Ie+Ae,Ze+me,G.DEPTH_BUFFER_BIT,G.NEAREST);ue.bindFramebuffer(G.READ_FRAMEBUFFER,null),ue.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Oe.has(A)){let it=Oe.get(A),Ot=Oe.get(O);ue.bindFramebuffer(G.READ_FRAMEBUFFER,F),ue.bindFramebuffer(G.DRAW_FRAMEBUFFER,L);for(let Dn=0;Dn<Se;Dn++)Ii?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,it.__webglTexture,q,$e+Dn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,it.__webglTexture,q),qi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ot.__webglTexture,pe,Et+Dn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ot.__webglTexture,pe),q!==0?G.blitFramebuffer(Pe,He,Pe+Ae,He+me,Ie,Ze,Ie+Ae,Ze+me,G.COLOR_BUFFER_BIT,G.NEAREST):qi?G.copyTexSubImage3D(Te,pe,Ie,Ze,Et+Dn,Pe,He,Ae,me):G.copyTexSubImage2D(Te,pe,Ie,Ze,Pe,He,Ae,me);ue.bindFramebuffer(G.READ_FRAMEBUFFER,null),ue.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else qi?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(Te,pe,Ie,Ze,Et,Ae,me,Se,ut,Jt,pt.data):O.isCompressedArrayTexture?G.compressedTexSubImage3D(Te,pe,Ie,Ze,Et,pt.width,pt.height,Se,ut,pt.data):G.texSubImage3D(Te,pe,Ie,Ze,Et,Ae,me,Se,ut,Jt,pt):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,pe,Ie,Ze,Ae,me,ut,Jt,pt.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,pe,Ie,Ze,pt.width,pt.height,ut,pt.data):G.texSubImage2D(G.TEXTURE_2D,pe,Ie,Ze,Ae,me,ut,Jt,pt);ue.pixelStorei(G.UNPACK_ROW_LENGTH,tn),ue.pixelStorei(G.UNPACK_IMAGE_HEIGHT,st),ue.pixelStorei(G.UNPACK_SKIP_PIXELS,ji),ue.pixelStorei(G.UNPACK_SKIP_ROWS,Yt),ue.pixelStorei(G.UNPACK_SKIP_IMAGES,vr),pe===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&G.generateMipmap(Te),ue.unbindTexture()},this.initRenderTarget=function(A){Oe.get(A).__webglFramebuffer===void 0&&Ve.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ve.setTextureCube(A,0):A.isData3DTexture?Ve.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ve.setTexture2DArray(A,0):Ve.setTexture2D(A,0),ue.unbindTexture()},this.resetState=function(){k=0,N=0,H=null,ue.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var us={n:8};function Ox(a=256){let e=1337,t=()=>(e=Math.imul(e^e>>>15,739982445)+2654435769|0,((e^e>>>13)>>>0)/4294967296),n=u=>Array.from({length:u*u},t),i=(u,d)=>{let p=n(u);return(m,_)=>{m=m/a*u,_=_/a*u;let b=Math.floor(m),f=Math.floor(_),S=m-b,w=_-f;S=S*S*S*(S*(S*6-15)+10),w=w*w*w*(w*(w*6-15)+10);let x=(y,v)=>p[v%u*u+y%u];return d*((x(b,f)*(1-S)+x(b+1,f)*S)*(1-w)+(x(b,f+1)*(1-S)+x(b+1,f+1)*S)*w)}},s=[i(4,.5),i(8,.26),i(16,.14),i(32,.07),i(64,.035)],r=[i(16,.42),i(32,.28),i(64,.18),i(128,.12)],o=12,c=Array.from({length:o*o},()=>[t(),t()]),l=new Uint8Array(a*a*4);for(let u=0;u<a;u++)for(let d=0;d<a;d++){let p=0,m=0;for(let v of s)p+=v(d,u);for(let v of r)m+=v(d,u);let _=d/a*o,b=u/a*o,f=Math.floor(_),S=Math.floor(b),w=9;for(let v=-1;v<2;v++)for(let g=-1;g<2;g++){let M=c[(S+v+o)%o*o+(f+g+o)%o],T=f+g+M[0]-_,R=S+v+M[1]-b;w=Math.min(w,T*T+R*R)}let x=(u*a+d)*4,y=v=>Math.max(0,Math.min(255,v*255));l[x]=y((p-.5)*1.7+.5),l[x+1]=y((m-.5)*1.8+.5),l[x+2]=y(Math.sqrt(w)),l[x+3]=t()*255}let h=new It(l,a,a);return h.wrapS=h.wrapT=Cn,h.minFilter=Xt,h.magFilter=rt,h.generateMipmaps=!0,h.needsUpdate=!0,h}var at={uZeit:{value:0},uSonneR:{value:new B(0,1,0)},uNebel:{value:new Fe(.01,.3,0,0)},uNebelF:{value:new ce},uNebelS:{value:new ce},uWolken:{value:new Fe(.03,.5,.3,0)},uLoch:{value:new Fe(0,0,8,0)},uWetter:{value:new Fe},uStaubF:{value:new ce(.3,.2,.12)},uStil:{value:new Fe},uRand:{value:new ce},tRausch:{value:null},tSicht:{value:null},uSicht:{value:new Fe(0,56,56,0)},uSichtF:{value:new ce(.012,.016,.022)}};function pf(){if(at.tRausch.value=Ox(),!at.tSicht.value){let a=new It(new Uint8Array([255,255,255,255]),1,1);a.needsUpdate=!0,at.tSicht.value=a}}var rh=`
uniform float uZeit; uniform vec3 uSonneR; uniform vec4 uNebel; uniform vec3 uNebelF, uNebelS; uniform vec4 uWolken, uLoch, uWetter, uStil; uniform vec3 uStaubF, uRand; uniform sampler2D tRausch, tSicht; uniform vec4 uSicht; uniform vec3 uSichtF;
vec3 kriegsnebel(vec3 c, vec3 p) {
  if (uSicht.x < .5) return c;
  float r = texture2D(tRausch, p.xz * .045 + uZeit * .004).r; vec2 q = p.xz + (texture2D(tRausch, p.xz * .11).rg - .5) * 1.1;
  float s = texture2D(tSicht, (q + 1.) / (uSicht.yz + 2.)).r; vec2 a = max(max(-p.xz, p.xz - uSicht.yz), 0.); s *= 1. - .5 * smoothstep(1., 9., max(a.x, a.y));
  float g = dot(c, vec3(.2126, .7152, .0722)); c = mix(mix(vec3(g), c, .7) * vec3(.50, .53, .59), c, smoothstep(.52, .96, s));
  return mix(uSichtF * (.55 + .9 * r), c, smoothstep(.06, .44, s));
}
float wolkenLicht(vec3 p) {
  vec2 q = p.xz - uSonneR.xz / max(uSonneR.y, .15) * p.y;
  float n = texture2D(tRausch, q * uWolken.x + uZeit * uWolken.z * .004).r;
  float l = mix(1., smoothstep(.36, .62, n), uWolken.y);
  if (uLoch.w > 0.) { vec2 d = (q - uLoch.xy) / uLoch.z; float r = length(d * vec2(1., 1.35)) + (texture2D(tRausch, q * .035).r - .5) * .9; l = mix(l * (1. - uLoch.w), 1., smoothstep(1.15, .45, r)); }
  return l;
}
vec3 nebel(vec3 c, vec3 wp) {
  vec3 d = wp - cameraPosition; float L = length(d); vec3 v = d / L; float ky = abs(cameraPosition.y); if (cameraPosition.y < 0.) v.y = (wp.y - ky) / L; // Spiegelkamera unter dem Boden
  float fy = max(abs(v.y), 1e-3) * sign(v.y + 1e-6);
  float h = uNebel.x * exp(-uNebel.y * (ky - uNebel.z)) * (1. - exp(-uNebel.y * v.y * L)) / (uNebel.y * fy);
  float f = 1. - exp(-max(h, 0.) - max(L - uNebel.w, 0.) * .004);
  float s = pow(max(dot(v, uSonneR), 0.), 5.);
  return kriegsnebel(mix(c, mix(uNebelF, uNebelS, s * .8 + .08), clamp(f, 0., 1.)), wp);
}
`,sh=We.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= sonneWP;").replace("RE_Direct( directLight,","if ( directLight.visible ) RE_Direct( directLight,");if(!sh.includes("sonneWP")||!sh.includes("visible ) RE_Direct"))throw new Error("Lichtbaustein hat sich ge\xE4ndert");function Ai(a,{kopf:e="",haut:t="",vkopf:n="",vert:i="",uniforms:s={},key:r="",ende:o=""}={}){return a.onBeforeCompile=c=>{Object.assign(c.uniforms,at,s),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vON;
${n}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vON = objectNormal;`).replace("#include <project_vertex>",`${i}
      vec4 wpp = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        wpp = instanceMatrix * wpp;
      #endif
      vWP = (modelMatrix * wpp).xyz;
      #include <project_vertex>`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vON;
${rh}
${e}`).replace("#include <map_fragment>",`#ifdef USE_MAP
 diffuseColor *= texture2D(map, vMapUv, uStil.x);
#endif`).replace("#include <lights_physical_fragment>",`${t}
 float sonneWP = wolkenLicht(vWP);
#include <lights_physical_fragment>`).replace("#include <lights_fragment_begin>",sh).replace("#include <opaque_fragment>",`${o}
#include <opaque_fragment>`).replace("#include <fog_fragment>","gl_FragColor.rgb = nebel(gl_FragColor.rgb, vWP);")},a.customProgramCacheKey=()=>r,a}var cr=`
  vec3 nW = inverseTransformDirection(normal, viewMatrix);
  vec3 rz = texture2D(tRausch, vWP.xz * .9 + vWP.y * .37).rgb;
  float oben = nW.y;
  { // Staub
    float st = clamp((schmutz * .75 + smoothstep(.45, 1., oben) * (.15 + rz.r * .55)) * uWetter.z, 0., 1.);
    diffuseColor.rgb = mix(diffuseColor.rgb, uStaubF * (.75 + rz.g * .5), st); roughnessFactor = mix(roughnessFactor, .95, st); metalnessFactor *= 1. - st;
  }
  { // N\xE4sse
    float nass = uWetter.y; diffuseColor.rgb *= 1. - nass * .30;
    float lache = smoothstep(.75, .97, oben) * smoothstep(.42, .6, rz.r) * nass;
    roughnessFactor = mix(roughnessFactor, roughnessFactor * .55, nass); roughnessFactor = mix(roughnessFactor, .30, lache * .6);
    normal = normalize(mix(normal, normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz), lache * .35));
  }
  { // Schnee
    float g = texture2D(tRausch, vWP.xz * 3.1).g;
    float sn = smoothstep(.52, .70, oben + (rz.r - .5) * .55 + (g - .5) * .25 + schmutz * .25) * uWetter.x * schneeHaft;
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80, .86, .95), sn); roughnessFactor = mix(roughnessFactor, .8, sn); metalnessFactor *= 1. - sn; schneeAn = sn;
  }
`;var zx=new Float64Array(1),xM=new Int32Array(zx.buffer);function oh(a,e){if(e===kl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),a;if(e===os||e===ir){let t=a.getIndex();if(t===null){let s=[],r=a.getAttribute("position");if(r!==void 0){for(let o=0;o<r.count;o++)s.push(o);a.setIndex(s),t=a.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),a}let n=t.count-2,i=[];if(e===os)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),a.setIndex(i),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),a}function mf(a){let e=new Map,t=new Map,n=a.clone();return gf(a,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,r=e.get(i),o=r.skeleton.bones;s.skeleton=r.skeleton.clone(),s.bindMatrix.copy(r.bindMatrix),s.skeleton.bones=o.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function gf(a,e,t){t(a,e);for(let n=0;n<a.children.length;n++)gf(a.children[n],e.children[n],t)}var ps=class extends Qn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ph(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new mc(t,Ye.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new mc(t,Ye.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rh(t)})}load(e,t,n,i){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let l=Mi.extractUrlBase(e);r=Mi.resolveURL(l,this.path)}else r=Mi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Ja(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,r,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,r={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===_f){try{r[Ye.KHR_BINARY_GLTF]=new Ih(e)}catch(u){i&&i(u);return}s=JSON.parse(r[Ye.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Uh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,r[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Ye.KHR_MATERIALS_UNLIT:r[u]=new uh;break;case Ye.KHR_DRACO_MESH_COMPRESSION:r[u]=new Ch(s,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:r[u]=new Nh;break;case Ye.KHR_MESH_QUANTIZATION:r[u]=new Ph;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function Bx(){let a={};return{get:function(e){return a[e]},add:function(e,t){a[e]=t},remove:function(e){delete a[e]},removeAll:function(){a={}}}}function St(a,e,t){let n=a.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},dh=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new ce(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],an);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new _i(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new sa(h),l.distance=u;break;case"spot":l=new js(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ri(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},uh=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return Yn}extendParams(e,t,n){let i=[];e.color=new ce(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],an),e.opacity=r[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,_t))}return Promise.all(i)}},fh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ph=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return St(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(s,s)}return Promise.all(i)}},mh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return St(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},gh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},bh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return St(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},xh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){return St(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],an)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,_t)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},vh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},yh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){return St(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new ce().setRGB(s[0],s[1],s[2],an),Promise.all(i)}},_h=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){return St(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Mh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){return St(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new ce().setRGB(s[0],s[1],s[2],an),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,_t)),Promise.all(i)}},Sh=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){return St(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},wh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return St(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Eh=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}},Ah=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],o=i.images[r.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,r.source,c)}},Th=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],o=i.images[r.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,r.source,c)}},mc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):r.ready.then(function(){let p=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},Rh=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Pn.TRIANGLES&&l.mode!==Pn.TRIANGLE_STRIP&&l.mode!==Pn.TRIANGLE_FAN&&l.mode!==void 0)return null;let r=n.extensions[this.name].attributes,o=[],c={};for(let l in r)o.push(this.parser.getDependency("accessor",r[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,p=[];for(let m of u){let _=new ke,b=new B,f=new Rt,S=new B(1,1,1),w=new mi(m.geometry,m.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&b.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,y),c.SCALE&&S.fromBufferAttribute(c.SCALE,y),w.setMatrixAt(y,_.compose(b,f,S));let x=null;for(let y in c)if(y==="_COLOR_0"){let v=c[y];w.instanceColor=new gn(v.array,v.itemSize,v.normalized)}else if(y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"){if(x===null){let g=w.geometry;x=new Mt,x.name=g.name;for(let M in g.attributes)x.setAttribute(M,g.attributes[M]);for(let M in g.morphAttributes)x.morphAttributes[M]=g.morphAttributes[M];g.index!==null&&x.setIndex(g.index),x.morphTargetsRelative=g.morphTargetsRelative;for(let M of g.groups)x.addGroup(M.start,M.count,M.materialIndex);g.boundingBox!==null&&(x.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(x.boundingSphere=g.boundingSphere.clone()),x.drawRange.start=g.drawRange.start,x.drawRange.count=g.drawRange.count,x.userData=Object.assign({},g.userData),w.geometry=x}let v=c[y];x.setAttribute(y,new gn(v.array,v.itemSize,v.normalized))}vt.prototype.copy.call(w,m),this.parser.assignFinalMaterial(w),p.push(w)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},_f="glTF",lr=12,bf={JSON:1313821514,BIN:5130562},Ih=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,lr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_f)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-lr,s=new DataView(e,lr),r=0;for(;r<i;){let o=s.getUint32(r,!0);r+=4;let c=s.getUint32(r,!0);if(r+=4,c===bf.JSON){let l=new Uint8Array(e,lr+r,o);this.content=n.decode(l)}else if(c===bf.BIN){let l=lr+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ch=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},c={},l={};for(let h in r){let u=kh[h]||h.toLowerCase();o[u]=r[h]}for(let h in e.attributes){let u=kh[h]||h.toLowerCase();if(r[h]!==void 0){let d=n.accessors[e.attributes[h]],p=fs[d.componentType];l[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let m in p.attributes){let _=p.attributes[m],b=c[m];b!==void 0&&(_.normalized=b)}u(p)},o,l,an,d)})})}},Nh=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ph=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},gc=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,m=e*l,_=m-l,b=-2*p+3*d,f=p-d,S=1-b,w=f-d+u;for(let x=0;x!==o;x++){let y=r[_+x+o],v=r[_+x+c]*h,g=r[m+x+o],M=r[m+x]*h;s[x]=S*y+w*v+b*g+f*M}return s}},Hx=new Rt,Lh=class extends gc{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Hx.fromArray(s).normalize().toArray(s),s}},Pn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xf={9728:ct,9729:rt,9984:as,9985:Mo,9986:Ys,9987:Xt},vf={33071:on,33648:Pa,10497:Cn},ch={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},kh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Gx={CUBICSPLINE:void 0,LINEAR:$i,STEP:Qi},lh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Vx(a){return a.DefaultMaterial===void 0&&(a.DefaultMaterial=new rn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),a.DefaultMaterial}function ua(a,e,t){for(let n in t.extensions)a[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ri(a,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(a.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Wx(a,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(a);let r=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):a.attributes.position;r.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):a.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):a.attributes.color;c.push(d)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(a.morphAttributes.position=h),i&&(a.morphAttributes.normal=u),s&&(a.morphAttributes.color=d),a.morphTargetsRelative=!0,a})}function jx(a,e){if(a.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)a.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(a.morphTargetInfluences.length===t.length){a.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)a.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function qx(a){let e,t=a.extensions&&a.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hh(t.attributes):e=a.indices+":"+hh(a.attributes)+":"+a.mode,a.targets!==void 0)for(let n=0,i=a.targets.length;n<i;n++)e+=":"+hh(a.targets[n]);return e}function hh(a){let e="",t=Object.keys(a).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+a[t[n]]+";";return e}function Dh(a){switch(a){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Xx(a){return a.search(/\.jpe?g($|\?)/i)>0||a.search(/^data\:image\/jpeg/)===0?"image/jpeg":a.search(/\.webp($|\?)/i)>0||a.search(/^data\:image\/webp/)===0?"image/webp":a.search(/\.ktx2($|\?)/i)>0||a.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Kx=new ke,Uh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Bx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&r<98?(this.textureLoader=new Vs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new oa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ja(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let o={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return ua(s,o,i),ri(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i].joints;for(let o=0,c=r.length;o<c;o++)e[r[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(r,o)=>{let c=this.associations.get(r);c!=null&&this.associations.set(o,c);for(let[l,h]of r.children.entries())s(h,o.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,r){n.load(Mi.resolveURL(t.uri,i.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=ch[i.type],o=fs[i.componentType],c=i.normalized===!0,l=new o(i.count*r);return Promise.resolve(new qe(l,r,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(r){let o=r[0],c=ch[i.type],l=fs[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,_,b;if(p&&p!==u){let f=Math.floor(d/p),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count,w=t.cache.get(S);w||(_=new l(o,f*p,i.count*p/h),w=new Ba(_,p/h),t.cache.add(S,w)),b=new Ha(w,c,d%p/h,m)}else o===null?_=new l(i.count*c):_=new l(o,d,i.count*c),b=new qe(_,c,m);if(i.sparse!==void 0){let f=ch.SCALAR,S=fs[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,y=new S(r[1],w,i.sparse.count*f),v=new l(r[2],x,i.sparse.count*c);o!==null&&(b=new qe(b.array.slice(),b.itemSize,b.normalized)),b.normalized=!1;for(let g=0,M=y.length;g<M;g++){let T=y[g];if(b.setX(T,v[g*c]),c>=2&&b.setY(T,v[g*c+1]),c>=3&&b.setZ(T,v[g*c+2]),c>=4&&b.setW(T,v[g*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}b.normalized=m}return b})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s],o=this.textureLoader;if(r.uri){let c=n.manager.getHandler(r.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,r=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[r.sampler]||{};return h.magFilter=xf[d.magFilter]||rt,h.minFilter=xf[d.minFilter]||Xt,h.wrapS=vf[d.wrapS]||Cn,h.wrapT=vf[d.wrapT]||Cn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ct&&h.minFilter!==rt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let r=i.images[e],o=self.URL||self.webkitURL,c=r.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)h=n.getDependency("bufferView",r.bufferView).then(function(d){return new Promise(function(p,m){t.parse(d,p,m)})});else{if(r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(d){l=!0;let p=new Blob([d],{type:r.mimeType});return c=o.createObjectURL(p),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(p,m){let _=p;t.isImageBitmapLoader===!0&&(_=function(b){let f=new Pt(b);f.needsUpdate=!0,p(f)}),t.load(Mi.resolveURL(d,s.path),_,void 0,m)})})}let u=h.then(function(d){return l===!0&&o.revokeObjectURL(c),ri(d,r),d.userData.mimeType=r.mimeType||Xx(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(r);r=s.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,c)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ja,cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Wa,cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||s||r){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),r&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return rn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],r,o={},c=s.extensions||{},l=[];if(c[Ye.KHR_MATERIALS_UNLIT]){let u=i[Ye.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),l.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new ce(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],an),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,_t)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=hn);let h=s.alphaMode||lh.OPAQUE;if(h===lh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===lh.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==Yn&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Le(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&r!==Yn&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==Yn){let u=s.emissiveFactor;o.emissive=new ce().setRGB(u[0],u[1],u[2],an)}return s.emissiveTexture!==void 0&&r!==Yn&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,_t)),Promise.all(l).then(function(){let u=new r(o);return s.name&&(u.name=s.name),ri(u,s),t.associations.set(u,{materials:e}),s.extensions&&ua(i,u,s),u})}createUniqueName(e){let t=ft.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return yf(c,o,t)})}let r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=qx(l),u=i[h];if(u)r.push(u.promise);else{let d;l.extensions&&l.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=yf(new Mt,l,t),l.mode===Pn.TRIANGLE_STRIP?d=d.then(p=>oh(p,ir)):l.mode===Pn.TRIANGLE_FAN&&(d=d.then(p=>oh(p,os))),i[h]={primitive:l,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],r=s.primitives,o=[];for(let c=0,l=r.length;c<l;c++){let h=r[c].material===void 0?Vx(this.cache):this.getDependency("material",r[c].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,m=h.length;p<m;p++){let _=h[p],b=r[p],f,S=l[p];if(b.mode===Pn.TRIANGLES||b.mode===Pn.TRIANGLE_STRIP||b.mode===Pn.TRIANGLE_FAN||b.mode===void 0){let w=s.isSkinnedMesh===!0,x=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");w&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),f=w&&x?new Ga(_,S):new lt(_,S),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(b.mode===Pn.LINES)f=new Ds(_,S);else if(b.mode===Pn.LINE_STRIP)f=new aa(_,S);else if(b.mode===Pn.LINE_LOOP)f=new Us(_,S);else if(b.mode===Pn.POINTS)f=new Fs(_,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+b.mode);Object.keys(f.geometry.morphAttributes).length>0&&jx(f,s),f.name=t.createUniqueName(s.name||"mesh_"+e),ri(f,s),b.extensions&&ua(i,f,b),t.assignFinalMaterial(f),u.push(f)}for(let p=0,m=u.length;p<m;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&ua(i,u[0],s),u[0];let d=new In;s.extensions&&ua(i,d,s),t.associations.set(d,{meshes:e});for(let p=0,m=u.length;p<m;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Tt(oc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new yi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ri(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),r=i,o=[],c=[];for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u){o.push(u);let d=new ke;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Va(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],m=i.samplers[p.sampler],_=p.target,b=_.node,f=i.parameters!==void 0?i.parameters[m.input]:m.input,S=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(r.push(this.getDependency("node",b)),o.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",S)),l.push(m),h.push(_))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],m=u[2],_=u[3],b=u[4],f=[];for(let w=0,x=d.length;w<x;w++){let y=d[w],v=p[w],g=m[w],M=_[w],T=b[w];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let R=n._createAnimationTracks(y,v,g,M,T);if(R)for(let I=0;I<R.length;I++)f.push(R[I])}let S=new Gs(s,void 0,f);return ri(S,i),S})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let r=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),r})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),r=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)r.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Kx)});for(let p=0,m=u.length;p<m;p++)h.add(u[p]);if(h.userData.pivot!==void 0&&u.length>0){let p=h.userData.pivot,m=u[0];h.pivot=new B().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new ia:l.length>1?h=new In:l.length===1?h=l[0]:h=new vt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=r),ri(h,s),s.extensions&&ua(n,h,s),s.matrix!==void 0){let u=new ke;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new In;n.name&&(s.name=i.createUniqueName(n.name)),ri(s,n),n.extensions&&ua(t,s,n);let r=n.nodes||[],o=[];for(let c=0,l=r.length;c<l;c++)o.push(i.getDependency("node",r[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?s.add(mf(d)):s.add(d)}let l=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof cn||d instanceof Pt)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let r=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}Bi[s.path]===Bi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(Bi[s.path]){case Bi.weights:h=bi;break;case Bi.rotation:h=xi;break;case Bi.translation:case Bi.scale:h=Fi;break;default:n.itemSize===1?h=bi:h=Fi;break}let u=i.interpolation!==void 0?Gx[i.interpolation]:$i,d=this._getArrayFromAccessor(n);for(let p=0,m=c.length;p<m;p++){let _=new h(c[p]+"."+Bi[s.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),r.push(_)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Dh(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof xi?Lh:gc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Jx(a,e,t){let n=e.attributes,i=new mn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new B(c[0],c[1],c[2]),new B(l[0],l[1],l[2])),o.normalized){let h=Dh(fs[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new B,c=new B;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,m=d.max;if(p!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),d.normalized){let _=Dh(fs[d.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}a.boundingBox=i;let r=new sn;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,a.boundingSphere=r}function yf(a,e,t){let n=e.attributes,i=[];function s(r,o){return t.getDependency("accessor",r).then(function(c){a.setAttribute(o,c)})}for(let r in n){let o=kh[r]||r.toLowerCase();o in a.attributes||i.push(s(n[r],o))}if(e.indices!==void 0&&!a.index){let r=t.getDependency("accessor",e.indices).then(function(o){a.setIndex(o)});i.push(r)}return Je.workingColorSpace!==an&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),ri(a,e),Jx(a,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Wx(a,e.targets,t):a})}var bc=(function(){var a="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(a),s,r=WebAssembly.instantiate(i,{}).then(function(f){s=f.instance,s.exports.__wasm_call_ctors()});function o(f){for(var S=new Uint8Array(f.length),w=0;w<f.length;++w){var x=f.charCodeAt(w);S[w]=x>96?x-97:x>64?x-39:x+4}for(var y=0,w=0;w<f.length;++w)S[y++]=S[w]<60?n[S[w]]:(S[w]-60)*64+S[++w];return S.buffer.slice(0,y)}function c(f,S,w,x,y,v,g){var M=f.exports.sbrk,T=x+3&-4,R=M(T*y),I=M(v.length),D=new Uint8Array(f.exports.memory.buffer);D.set(v,I);var P=S(R,x,y,I,v.length);if(P==0&&g&&g(R,T,y),w.set(D.subarray(R,R+x*y)),M(R-M(0)),P!=0)throw new Error("Malformed buffer data: "+P)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(f){var S={object:new Worker(f),pending:0,requests:{}};return S.object.onmessage=function(w){var x=w.data;S.pending-=x.count,S.requests[x.id][x.action](x.value),delete S.requests[x.id]},S}function m(f){for(var S="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+b.name+";"+c.toString()+b.toString(),w=new Blob([S],{type:"text/javascript"}),x=URL.createObjectURL(w),y=u.length;y<f;++y)u[y]=p(x);for(var y=f;y<u.length;++y)u[y].object.postMessage({});u.length=f,URL.revokeObjectURL(x)}function _(f,S,w,x,y){for(var v=u[0],g=1;g<u.length;++g)u[g].pending<v.pending&&(v=u[g]);return new Promise(function(M,T){var R=new Uint8Array(w),I=++d;v.pending+=f,v.requests[I]={resolve:M,reject:T},v.object.postMessage({id:I,count:f,size:S,source:R,mode:x,filter:y},[R.buffer])})}function b(f){var S=f.data;self.ready.then(function(w){if(!S.id)return self.close();try{var x=new Uint8Array(S.count*S.size);c(w,w.exports[S.mode],x,S.count,S.size,S.source,w.exports[S.filter]),self.postMessage({id:S.id,count:S.count,action:"resolve",value:x},[x.buffer])}catch(y){self.postMessage({id:S.id,count:S.count,action:"reject",value:y})}})}return{ready:r,supported:!0,useWorkers:function(f){m(f)},decodeVertexBuffer:function(f,S,w,x,y){c(s,s.exports.meshopt_decodeVertexBuffer,f,S,w,x,s.exports[l[y]])},decodeIndexBuffer:function(f,S,w,x){c(s,s.exports.meshopt_decodeIndexBuffer,f,S,w,x)},decodeIndexSequence:function(f,S,w,x){c(s,s.exports.meshopt_decodeIndexSequence,f,S,w,x)},decodeGltfBuffer:function(f,S,w,x,y,v){c(s,s.exports[h[y]],f,S,w,x,s.exports[l[v]])},decodeGltfBufferAsync:function(f,S,w,x,y){return u.length>0?_(f,S,w,h[x],l[y]):r.then(function(){var v=new Uint8Array(f*S);return c(s,s.exports[h[x]],v,f,S,w,s.exports[l[y]]),v})}}})();var xc=(function(){var a="b9H79Tebbbe;veC9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999GDuuuuuuuuueu9Gkuuuuuuuu99uub9Gluuuueu9Gluuuub9Giuuueui3EdilvorlwDiqkrxmPszdHObAAbeAlve9Weiiviebeoweuecj:Gdkr:Sdmo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbmQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bPX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbsP9TW79O9V9Wt9FVW9TW79Obza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbA59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9WbCl79IV9RbXDwebcekdKYq:p:1dElbzOk:Q:tekYue99iuQ99eui99Due99xue9:w998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkdnamcdGTmbalcrfci4cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd;y:L:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:xjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd;C:L:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhKasc:Cefasyd;8egecdtfaKBdbasaKBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd;y:L:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egOcdtfaHBdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhXasc:Cefasyd;8egOcdtfaXBdbasaOcefBd;8eaHaXaialavazasc:Cefz:djjjbalcbyd;y:L:cjbHjjjjbbh5asc:Cefasyd;8egOcdtfa5BdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhOasc:Cefasyd;8egAcdtfaOBdbasaAcefBd;8ea3cbyd;y:L:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaOcFeaez:xjjjbh8EaAcFeaez:xjjjbh8FdnalTmbindnaKa8AgAcefg8AcdtfydbgCaKaAcdtgefydbgOSmbaCaO9RhYaEaOcitfhaa8Faefhha8EaefhLcbhCindndnaaaCcitfydbgQaA9hmbaLaABdbahaABdbxekdnaKaQcdtggfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheinaeydbaASmdaecwfheaOcufgOmbkka8FagfgeaAaQaeydbcuSEBdbaLaQaAaLydbcuSEBdbkaCcefgCaY9hmbkka8Aal9hmbkaHhOaXhAa8EhQa8FhCcbheindndnaeaOydbgL9hmbdnaeaAydbgL9hmbaQydbhLdnaCydbgYcu9hmbaLcu9hmba5aefcb86bbxikdnaYcuSmbaLcuSmbaeaYSmbaHaYcdtfydbaHaLcdtfydb9hmba5aefcd86bbxika5aefhadnaeaYSmbaeaLSmbaace86bbxikaacv86bbxdkdnaeaXaLcdtgYfydb9hmbdnaCydbgacuSmbaeaaSmbaQydbggcuSmbaeagSmba8FaYfydbghcuSmbahaLSmba8EaYfydbgYcuSmbaYaLSmbaHaacdtfydbgLaHaYcdtfydb9hmbaLaHagcdtfydbgYSmbaYaHahcdtfydb9hmba5aefcd86bbxika5aefcv86bbxdka5aefcv86bbxeka5aefa5aLfRbb86bbkaOclfhOaAclfhAaQclfhQaCclfhCalaecefge9hmbkdnamcaGTmbcbh8Jindndna5a8Jfg8KRbbg8Lc9:fPlbeebekdndndnaHa8Jcdtfydbgea8J9hmbcbhYcbh8MaqTmednazTmbcbh8Ma8JheinaqazaecdtgefydbfRbbce4a8MVceGh8MaXaefydbgea8J9hmbxikkcbh8Ma8JheinaqaefRbbce4a8MVceGh8MaXaecdtfydbgea8J9hmbxdkka5aefRbbhexeka8JheindnaKaecdtg8AfgeclfydbgOaeydbgeSmbaOae9RhgaEaecitfhhaHa8AfhacbhLinahaLcitfydbgQhednindnaKaecdtgCfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheaaydbhAdninaHaeydbcdtfydbaASmeaecwfheaOcufgOTmdxbkkcbhexdkaXaCfydbgeaQ9hmbkcehekaYaeVhYaLcefgLag9hmbkkaXa8Afydbgea8J9hmbka8LclciaYceGEa8MEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaHhOalhAindnaqaeydbfRbbceGTmba5aOydbfcv86bbkaeclfheaOclfhOaAcufgAmbxdkkaqheaHhOalhAindnaeRbbceGTmba5aOydbfcv86bbkaecefheaOclfhOaAcufgAmbkkaHhealhAa5hOindna5aeydbfRbbcv9hmbaOcv86bbkaeclfheaOcefhOaAcufgAmbkkamceGTmba5healhOindndnaeRbbcufPlbeebekaecv86bbkaecefheaOcufgOmbkkcbh8Ncualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh8Kasc:Cefasyd;8egecdtfa8KBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Kaialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhaxekcbhaawhecbhOindnaeIdbJbbbb9ETmbasaacdtfaOBdbaacefhakaeclfheaDaOcefgO9hmbkcuaaal2gecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaambcbhaxekarcd4hgdnazTmbaacdthhcbhLa8PhYinaoazaLcdtfydbag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbxdkkaacdthhcbhLa8PhYinaoaLag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbkkcualc8S2gOalc;D;O;f8U0EgCcbyd;y:L:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaOz:xjjjbhIcbh8RcbhgdnaaTmbcbh8NaCcbyd;y:L:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaOz:xjjjb8Acuaaal2gecltgOaecFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaOz:xjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Nasc:Cefasyd;8egOcdtfa8NBdbasaOcefBd;8ea8Ncbaez:xjjjb8AkdnadTmbcbhQabhOina8KaOclfydbgLcx2fgeIdba8KaOydbgYcx2fgAIdbg8S:tgRa8KaOcwfydbghcx2fgCIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaCIdba8S:tg8XN:tg8Ya8YNa8WaCIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaHaYcdtfydbgCc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaHaLcdtfydbgLc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaHahcdtfydbgYc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8NTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8NaCcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8NaLcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8NaYcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaOcxfhOaQcifgQad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhOaHhCazhQaIhea8KhAindnaOaCydb9hmbaOhLdnazTmbaQydbhLka80hRdnaqTmbJbbjZa80aqaLfRbbclGEhRkaecxfgLaLIdbJbbbbMUdbaeczfgLaLIdbJbbbbMUdbaecCfgLaLIdbJbbbbMUdbaeaRaecyfgLIdbg8YNgRaeIdbMUdbaeclfgYaRaYIdbMUdbaecwfgYaRaYIdbMUdbaecKfgYaYIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgYaYIdbaRaAclfIdbg8XN:tUdbaecafgYaYIdbaRa8VN:tUdbaec8KfgYIdbh81aLa8YaRMUdbaYa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaCclfhCaQclfhQaec8SfheaAcxfhAalaOcefgO9hmbkkdnadTmbcbh8AabhLinaba8AcdtfhYcbheindna5aLaefydbgCfRbbgOTmba5aYaec:G:G:cjbfydbcdtfydbgQfRbbcFeGgATmbdnaOclSghmbaOci6mbaAclSmbaAcd0mekdnaOcd0mba8EaCcdtfydbaQ9hmekdnaAcd0mba8FaQcdtfydbaC9hmekdndnahmbaAcl9hmekaOciSmeaAciSmekJbbbZJbbbZJbbacaAcdSEaOcdSEhUdna8KaYaec:K:G:cjbfydbcdtfydbcx2fgOIdwa8KaCcx2fgAIdwg86:tg8Sa8KaQcx2fghIdwa86:tg8Xa8XNahIdbaAIdbg8U:tg80a80NahIdlaAIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaOIdba8U:tg83a80Na8VaOIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaHaCcdtfydbc8S2fgOaOIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaOa8Wa8XaRa8XNg8SNMg83aOIdlMUdlaOa8Ya81aRa81Ng8WNMg8YaOIdwMUdwaOaca8Va8SNMg8SaOIdxMUdxaOaZa8Wa8VNMgUaOIdzMUdzaOa8:a8Xa8WNMg8WaOIdCMUdCaOa87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaOIdKMUdKaOa89a8XaRNMg8XaOId3MUd3aOa85a81aRNMg81aOIdaMUdaaOa88a86aRN:tgRaOId8KMUd8KaOaBaOIdyMUdyaIaHaQcdtfydbc8S2fgOa80aOIdbMUdbaOa83aOIdlMUdlaOa8YaOIdwMUdwaOa8SaOIdxMUdxaOaUaOIdzMUdzaOa8WaOIdCMUdCaOa8VaOIdKMUdKaOa8XaOId3MUd3aOa81aOIdaMUdaaOaRaOId8KMUd8KaOaBaOIdyMUdykaeclfgecx9hmbkaLcxfhLa8Acifg8Aad6mbkkdnamcjeGTmbalTmbcbh9cindnaKa9cgecdtgOfydbghaKaecefg9ccdtfydbg8M9pmba8Kaecx2fhDaIaHaOfydbgCc8S2fh8AindnaHaEahcitfgeydbgLcdtfydbg8JaC0mbaeydlh8LcuhAaLheindnaKaecdtgYfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheindnaHaeydbcdtfydbaC9hmbaAcu9hhQaLhAaQmbaeclfydbhAkaecwfheaOcufgOmbkkaXaYfydbgeaL9hmbkaAaLSmbaAcuSmba8KaLcx2fgeIdbaDIdbg81:tgRa8Ka8Lcx2fgOIdlaDIdlg80:tg8XNaeIdla80:tg8VaOIdba81:tg8YN:tg86a8KaAcx2fgAIdba81:tg8Za8VNaAIdla80:tg83aRN:tg8SNa8VaOIdwaDIdwgB:tg8UNaeIdwaB:tg8Wa8XN:tg85a83a8WNaAIdwaB:tg87a8VN:tgUNa8Wa8YNaRa8UN:tg88a87aRNa8Za8WN:tg89NMMa86a86Na85a85Na88a88NMM:rJ:A:z9z:;Na8Sa8SNaUaUNa89a89NMM:rN9Gmbdna8Ua8Wa8WNaRaRNa8Va8VNMMg8SNa8Wa8Ua8WNa8YaRNa8Va8XNMMg86N:tg8Ua8UNa8Ya8SNaRa86N:tg8Ya8YNa8Xa8SNa8Va86N:tg86a86NMMg8XJbbbb9ETmba8Ua8X:rg8X:vh8Ua86a8X:vh86a8Ya8X:vh8Yka8S:rg8Xa8UaBNa8Ya81Na80a86NMM:mgUNg85aUNhUa8Ua85Nh88a86a85Nh89a8Ya85Nh8:a86a8Xa8UNg85NhZa85a8YNhna8Ya8Xa86NgcNhJa8Ua85Nh8Ua86acNh86a8Ya8Xa8YNNh85dna87a8SNa8Wa87a8WNa8ZaRNa8Va83NMMg8YN:tg8Wa8WNa8Za8SNaRa8YN:tgRaRNa83a8SNa8Va8YN:tg8Va8VNMMg8YJbbbb9ETmba8Wa8Y:rg8Y:vh8Wa8Va8Y:vh8VaRa8Y:vhRka8Aa8AIdba85aRa8XaRNNMg8SMUdba8Aa86a8Va8Xa8VNg8ZNMg86a8AIdlMUdla8Aa8Ua8Wa8Xa8WNg8YNMg8Ua8AIdwMUdwa8AaJaRa8ZNMg8Za8AIdxMUdxa8Aana8YaRNMg83a8AIdzMUdza8AaZa8Va8YNMg85a8AIdCMUdCa8Aa8:aRa8Xa8WaBNaRa81Na80a8VNMMg81:mNg8YNMgRa8AIdKMUdKa8Aa89a8Va8YNMg8Va8AId3MUd3a8Aa88a8Wa8YNMg8Wa8AIdaMUdaa8AaUa81a8YN:tg8Ya8AId8KMUd8Ka8Aa8Xa8XMg8Xa8AIdyMUdyaIa8Jc8S2fgea8SaeIdbMUdbaea86aeIdlMUdlaea8UaeIdwMUdwaea8ZaeIdxMUdxaea83aeIdzMUdzaea85aeIdCMUdCaeaRaeIdKMUdKaea8VaeId3MUd3aea8WaeIdaMUdaaea8YaeId8KMUd8Kaea8XaeIdyMUdykahcefgha8M9hmbkka9cal9hmbkkdnadTmbaaTmbcbhYinJbbbbh80a8KabaYcdtfgeclfydbgLcx2fgOIdwa8Kaeydbghcx2fgAIdwg8Z:tg8Va8VNaOIdbaAIdbg83:tg8Wa8WNaOIdlaAIdlg85:tg8Xa8XNMMg8Sa8Kaecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8Pahaa2g8JcdtfhOa8Pa8Aaa2g8McdtfhAa8PaLaa2gDcdtfhCa8Z:mhJa85:mh9ea83:mhTascjdfheaahQJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aCIdbaOIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRaJa8VNa9ea8WNa8YaTa8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aOclfhOaCclfhCaAclfhAaeczfheaQcufgQmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyagaLc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8JcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8RaDcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8Ra8McltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbkaYcifgYad6mbkkcbhAdndnamcwGgSmbJbbbbh86cbh9hcbh9icbh6xekcbh9ha3cbyd;y:L:cjbHjjjjbbh6asc:Cefasyd;8egecdtfa6BdbasaecefBd;8ecua6alabadaHz:fjjjbgCcltaCcjjjjiGEcbyd;y:L:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ea9iaCa6a8Kalz:gjjjbJFFuuh86aCTmba9iheaChOinaeIdbgRa86a86aR9EEh86aeclfheaOcufgOmbkaCh9hkdnalTmbaKclfheaKydbhCa5hOalhQcbhAincbaeydbgLaC9RaORbbcpeGEaAfhAaOcefhOaeclfheaLhCaQcufgQmbkaAce4hAkcuadaA9Rcifg9kcx2a9kc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ecua9kcdta9kcFFFFi0Ecbyd;y:L:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ea3cbyd;y:L:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8ealcbyd;y:L:cjbHjjjjbbh9oasc:Cefasyd;8egecdtfa9oBdbasaecefBd;8eaxaxNayJbbjZamclGEg9pa9pN:vh87JbbbbhUdnadak9nmbdna9kci6mbamcjdGh9qaaclth9ra0cwfh9sJbbbbh85JbbbbhUinascNefabadalaHz:cjjjbabh8Acbh3cbh9tinaba9tcdtfh8McbheindnaHa8AaefydbgAcdtghfydbgCaHa8Maec:W:G:cjbfydbcdtfydbgOcdtg8JfydbgQSmba5aOfRbbgYco2a5aAfRbbgLfRb;a:G:cjbg8LaLco2aYfgDRb;a:G:cjbg9cVcFeGTmbdnaQaC9nmbaDRb;W:G:cjbcFeGmekdnaLcufcFeGce0mbaYTmba8EahfydbaO9hmekdnaLTmbaYcufcFeGce0mba8Fa8JfydbaA9hmeka0a3cx2fgCaOaAa9ccFeGgQEBdlaCaAaOaQEBdbaCaQa8LGcb9hBdwa3cefh3kaeclfgecx9hmbkdna9tcifg9tad9pmba8Acxfh8Aa3cifa9k9nmekka3TmdcbhDinaIaHa0aDcx2fghydbgLcdtgCfydbg8Jc8S2fgeIdwa8KahydlgYcx2fgOIdwg8WNaeIdzaOIdbg8XNaeIdaMgRaRMMa8WNaeIdlaOIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8Vdndnahydwg8MmbJFFuuhBxekJbbbbJbbjZaIaHaYcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8KaLcx2fgOIdwg81NaeIdzaOIdbg80NaeIdaMgBaBMMa81NaeIdlaOIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNhBka8VaRNh80dnaaTmbagaLc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaYaa2gQcdtfhOa8RaLaa2g8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaYc8S2fgAIdwa8KaLcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8AcdtfhOa8RaQcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBdndndna5aLfRbbc9:fPibeedkdna8Fa8Ea8EaCfydbaYSEaXaCfydbgQcdtfydbgCcu9hmbaXaYcdtfydbhCkagaQc8S2fgAIdwa8KaCcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaCaa2g8AcdtfhOa8RaQaa2g8JcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaCc8S2fgAIdwa8KaQcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8JcdtfhOa8Ra8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBxdkaXaCfydbgCaLSmbaHaYcdtfydbh8Aindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8ASmekdna8FaQfydbgecuSmbaHaecdtfydba8ASmekaYhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbka80aR:lgRa81aRa819DEaRa9qEMh80aXaQfydbgCaL9hmbkkdna5aYfRbbgeciSmbaecl9hmeka8MTmbaXaYcdtfydbgCaYSmbindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8JSmekdna8FaQfydbgecuSmbaHaecdtfydba8JSmekaLhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaBaR:lgRa81aRa819DEaRa9qEMhBaXaQfydbgCaY9hmbkkahaBa80aBa809DgeEUdwahaLaYaea8Mcb9hGgeEBdlahaYaLaeEBdbaDcefgDa39hmbkascjdfcbcj;qbz:xjjjb8Aa9shea3hOinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaOcufgOmbkcbhecbhOinascjdfaefgAydbhCaAaOBdbaCaOfhOaeclfgecj;qb9hmbkcbhea9shOinascjdfaOydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba9maAcdtfaeBdbaOcxfhOa3aecefge9hmbkadak9RgAci9Uh9udnalTmbcbhea9nhOinaOaeBdbaOclfhOalaecefge9hmbkkcbh9va9ocbalz:xjjjbh9caAcO9Uh9wa9uce4h9tcbh8Lcbh8Mdnina0a9ma8Mcdtfydbcx2fg8JIdwgRa879Emea8La9u9pmeJFFuuh8Vdna9ta39pmba0a9ma9tcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9w0mdkdna9caHa8JydlgDcdtg9xfg8AydbgAfg9yRbba9caHa8Jydbghcdtg9zfydbgefg9ARbbVmba5ahfRbbh9BdndnaKaecdtfgOclfydbgCaOydbgOSmbaCaO9RhCa8KaAcx2fhLa8Kaecx2fhYaEaOcitfheindna9naeydbcdtfydbgOaASmba9naeclfydbcdtfydbgQaASmbaOaQSmba8KaQcx2fgQIdba8KaOcx2fgOIdbg8W:tgRaYIdlaOIdlg8X:tg80NaQIdla8X:tg8VaYIdba8W:tgBN:tg8YaRaLIdla8X:tg8SNa8VaLIdba8W:tg8UN:tg8XNa8VaYIdwaOIdwg81:tg8ZNaQIdwa81:tg8Wa80N:tg80a8VaLIdwa81:tg83Na8Wa8SN:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaCcufgCmbkkdndna9Bc99fcFeGce0mba9na9zfaDBdbaXa9zfydbgeahSmeina8AydbhAdndna8EaecdtgOfydbgecuSmbaHaecdtfydbaASmekdna8FaOfydbgecuSmbaHaecdtfydbaASmekaDheka9naOfaeBdbaXaOfydbgeah9hmbxdkkdndna9BcFeGcdSmbaDhexekdna8Fa8Ea8Ea9zfydbaDSEaXa9zfydbghcdtfydbgecu9hmbaXa9xfydbheka9na9zfaDBdbka9nahcdtfaeBdbka9Ace86bba9yce86bba8JIdwgRaUaUaR9DEhUa9vcefh9vcecda9BcFeGceSEa8Lfh8Lxeka9tcefh9tka8Mcefg8Ma39hmbkka9vTmddnalTmbcbhLcbhhindna9nahcdtgefydbgAahSmbaHaAcdtfydbh8AdnahaHaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya8NTmba8Na8Acltfgea8NahcltfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxkaaTmbagaAc8S2fgeagahc8S2g8MfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya9raA2hYa8RhOaahCinaOaYfgeaOaLfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8JmbJbbbbJbbjZaIa8MfgeIdygR:vaRJbbbb9BEaeIdwa8Ka8Acx2fgOIdwgRNaeIdzaOIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaOIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85kaLa9rfhLahcefghal9hmbkcbhOa8EheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8EaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkcbhOa8FheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8FaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkka85aUaaEh85cbhOabhecbhAindnaHa9naeydbcdtfydbgLcdtfydbgCaHa9naeclfydbcdtfydbgYcdtfydbgQSmbaCaHa9naecwfydbcdtfydbg8AcdtfydbghSmbaQahSmbabaOcdtfgCaLBdbaCcwfa8ABdbaCclfaYBdbaOcifhOkaecxfheaAcifgAad6mbkdndnaSmbaOhdxekdnaOak0mbaOhdxekdna86a859FmbaOhdxekJFFuuh86cbhdabhecbhAindna9ia6aeydbgCcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9CabadcdtfgQaCBdbaQclfa9C83dbaRa86a86aR9EEh86adcifhdkaecxfheaAcifgAaO6mbkkadak0mbxdkkascNefabadalaHz:cjjjbkdndnadak0mbadhYxekdnaSmbadhYxekdna86a879FmbadhYxekcehQina86Jbb;aZNgRa87aRa879DEh8WJbbbbhRdna9hTmba9ihea9hhOinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaOcufgOmbkkJFFuuh86cbhYabhecbhOindna9ia6aeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9CabaYcdtfgCaABdbaCclfa9C83dba8Va86a86a8V9EEh86aYcifhYkaecxfheaOcifgOad6mbkdnaQaYad9hVceGmbadhYxdkaRaUaUaR9DEhUaYak9nmecbhQaYhda86a879FmbkkdnamcjjjjdGTmba9ocbalz:xjjjbh8AdnaYTmbabheaYhOina8AaeydbgAfce86bba8AaHaAcdtfydbfce86bbaeclfheaOcufgOmbkkascNefabaYalaHz:cjjjbdndnalTmbcbhCindna8AaCfRbbTmbdna5aCfRbbPlbeebekdnaHaCcdtgLfydbgeaCSmba8KaCcx2fgOa8Kaecx2fgeydwBdwaOae8Pdb83dbxekaIaCc8S2fgQIdygnanJL:3;rUNgRMh87aQIdwgxaRMh8SaQIdlg9DaRMh8UaQIdbg9EaRMh81aQIdag9FaRa8KaCcx2fg8JIdwg88N:th8ZaQId3g9GaRa8JIdlg89N:th83aQIdKg9Ha8JIdbg8:aRN:th80JbbbbhZaQIdCg9IJbbbbMh85aQIdzg9JJbbbbMhBaQIdxg9KJbbbbMh86dndnaaTmbaChAinJbbbba87agaAc8S2fgOIdygR:vaRJbbbb9BEhRa8RaAaa2cltfheaOIdaa87Na8ZMh8ZaOId3a87Na83Mh83aOIdKa87Na80Mh80aOIdCa87Na85Mh85aOIdza87NaBMhBaOIdxa87Na86Mh86aOIdwa87Na8SMh8SaOIdla87Na8UMh8UaOIdba87Na81Mh81aahOina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaOcufgOmbkaXaAcdtfydbgAaC9hmbka8NTmba8NaCcltfgeIdxhTaeIdwhcaeIdlhJaeIdbhRxekJbbbbhTJbbbbhcJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83acaRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vgc:mhJdnJbbbbaRaRa81:vg9eN:ta86acN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80NaT:tMMa86:vhZka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:maZNa8W:ma8ZaZNa83aB:vMgBNa8V:maJaZNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aKaLfgeclfydbgOaeydbge9RhhaEaecitfhLJbbbbhRdnaOaeSg8MmbJbbbbhRaLheahhAina8Kaeclfydbcx2fgOIdwa88:tg8Va8VNaOIdba8::tg8Va8VNaOIdla89:tg8Va8VNMMg8Va8Kaeydbcx2fgOIdwa88:tg8Wa8WNaOIdba8::tg8Wa8WNaOIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaQId8KhZdna8Mmbina8KaLclfydbcx2fgeIdba8KaLydbcx2fgOIdbg8W:tgRa89aOIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aOIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmdaLcwfhLahcufghmbkkJbbbbJbbjZan:vanJbbbb9BEgRaxaBNa9Ja87Na9FMg8Va8VMMaBNa9Da85Na9IaBNa9GMg8Va8VMMa85Na9Ea87Na9Ka85Na9HMg8Va8VMMa87NaZMMM:lNaRaxa88Na9Ja8:Na9FMg8Va8VMMa88Na9Da89Na9Ia88Na9GMg8Va8VMMa89Na9Ea8:Na9Ka89Na9HMg8Va8VMMa8:NaZMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaCcefgCal9hmbkdnaambcbhaxdkcbhQindna8AaQfRbbTmbaHaQcdtgefydbaQ9hmba5aQfhhaXaefh8Ja8KaQcx2fhAa8PaQaa2cdtfh8McbhEincuhCdnahRbbc99fcFeGce0mbaQhCa8JydbgeaQSmba8PaEcdtgOfhLa8MaOfIdbhRaQhCinaChOcuhCdnaLaeaa2cdtfIdbaR9CmbaOcuSmbaOhCagaec8S2fIdyagaOc8S2fIdy9ETmbaehCkaXaecdtfydbgeaQ9hmbkka8PaEcdtfhLa8RaEcltfhKaQheinaLaeaa2cdtfJbbbbJbbjZagaeaCaCcuSEgOc8S2fIdygR:vaRJbbbb9BEaKaOaa2cltfgOIdwaAIdwNaOIdbaAIdbNaOIdlaAIdlNMMaOIdxMNUdbaXaecdtfydbgeaQ9hmbkaEcefgEaa9hmbkkaQcefgQal9hmbxdkkaambcbhakaiavaoarawaaala8Ka8Pazasayasc1efa5a8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaYTmbabhecbhLina5aeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna8EaAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8FaOcdtfydbaASEhCkaeaQaCVaAVBdba5aOfRbbc3thacjjjj94hCcjjjj94hQdna8EaOcdtfydbaHSmbcjjjj94cba8FaHcdtfydbaOSEhQkaKaaaQVaOVBdba5aHfRbbc3thOdna8EaHcdtfydbaASmbcjjjj94cba8FaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaY6mbkkdnazTmbaYTmbaYheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPa9paU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd;C:L:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8KjjjjbaYk;Yieouabydlhvabydbclfcbaicdtz:xjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd;y:L:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:xjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd;C:L:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:xjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbcvSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbcvSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbcvSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbcvSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:vgoque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:xjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd;y:L:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkaqcuavcdtavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgYBdCaqciBd2aqamcbyd;y:L:cjbHjjjjbbgzBdKaqclBd2dnalTmbaPcuf:YhwdnaoTmbcbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxdkkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaqcuaYavazaialz:mjjjbgXc8S2gvaXc;D;O;f8U0Ecbyd;y:L:cjbHjjjjbbgiBd3aqcvBd2aicbavz:xjjjbhOdnadTmbcbhraehiinaxaiclfydbgocx2fgvIdbaxaiydbgPcx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaPcdtfydbgvazaocdtfydbgASavazaYcdtfydbgoSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOaoc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiarcifgrad6mbkkcbhAaqcuaXcdtgvaXcFFFFi0Egicbyd;y:L:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd;y:L:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:xjjjbhPdnalTmbazhHinJbbbbJbbjZaOaHydbgrc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaParcdtgvfgrydbcuSmbaiavfIdbaw9ETmekaraABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaXmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaXcufgXmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgHBdyaHcFeaiz:xjjjbhXdnadTmbavcufhrcbhkcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaPavcdtfydbhAdndnaPaOcdtfydbgvaPaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabakcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavakBdbakcefhkkaxcifgxad6mbkakci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd;C:L:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:0iewuabcFeaecdtz:xjjjbhbdnalmbcbskaecufhvdndnaiTmbcbhocbhrindndndnabaiarcdtgwfydbgDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbceheinaiaxcdtgxfydbaDSmdaqaefhxaecefheabaxavGgqcdtfgkydbgxcu9hmbkkakarBdbaoheaocefhoxekadaxfydbhekadawfaeBdbarcefgral9hmbxdkkcbhocbhDindnabaDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbaxaDSmbceheinabaqaefavGgqcdtfgkydbgxcuSmeaecefheaxaD9hmbkkdndnaxcu9hmbakaDBdbaoheaocefhoxekadaxcdtfydbhekadaDcdtfaeBdbaDcefgDal9hmbkkaok:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkarcualcdtalcFFFFi0EgDcbyd;y:L:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd;y:L:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd;y:L:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd;C:L:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk;lOoDud99oue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:xjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd;y:L:cjbHjjjjbbgxBdzawcdBd2adcd4adfhecehiinaigmcethiamae6mbkcbhPawcuamcdtgsamcFFFFi0Ecbyd;y:L:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohixekcjjjj94hikamcufhAc:bwhCcbhXadhQcbhLinaiaCcufgeaiae9iEaPcefaiaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhKindndnaiIdbaONJbbbZMgY:lJbbb9p9DTmbaY:Oh8Axekcjjjj94h8Aka8AcCth8AdndnaiclfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaEcqta8AVh8AdndnaicwfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaea8AaEVBdbaicxfhiaeclfheaKcufgKmbkazcFeasz:xjjjbh3cbh5cbh8Eindna3axa8Ecdtfydbg8Acm4a8A7c:v;t;h;Ev2gics4ai7aAGgKcdtfgEydbgecuSmbaea8ASmbcehiina3aKaifaAGgKcdtfgEydbgecuSmeaicefhiaea8A9hmbkkaEa8ABdba5aecuSfh5a8Ecefg8Ead9hmbxdkkazcFeasz:xjjjb8Acbh5kdnaQ:ZgYaH:taD:YgOaC:Y:tg8FNaX:Zgaa5:Zgh:tNaaaH:taOaP:Y:tggNahaY:tNMg8JJbbbb9BmbaYaa:taga8FahaH:tNNNa8J:vaOMhOkaPaDa5ar0geEhPaXa5aeEhXdna5arSmbaDaCaeEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohixdkcjjjj94hixekaPaCfcd9Thika5aQaeEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekawakcbyd;y:L:cjbHjjjjbbg8ABdKawclBd2aPcuf:YhYdnadTmbaqhiaxheadhKindndnaiIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaEcCthEdndnaiclfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3ka3cqtaEVhEdndnaicwfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3kaeaEa3VBdbaicxfhiaeclfheaKcufgKmbkkawcuazama8Aaxadz:mjjjbgDc32giaDc;j:KM;jb0Ecbyd;y:L:cjbHjjjjbbgeBd3awcvBd2aecbaiz:xjjjbh3avcd4hxdnadTmbdnalTmbaxcdth8Ea8AhEaqhealhKadhAina3aEydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaKIdbaiIdxMUdxaiaKclfIdbaiIdzMUdzaiaKcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaEclfhEaecxfheaKa8EfhKaAcufgAmbxdkka8AhKaqheadhEina3aKydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKaKclfhKaecxfheaEcufgEmbkkdnaDTmba3hiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgKaOaKIdbNUdbaicwfgKaOaKIdbNUdbaicxfgKaOaKIdbNUdbaiczfgKaOaKIdbNUdbaicCfgKaOaKIdbNUdbaic3fhiaecufgembkkcbhEawcuaDcdtgCaDcFFFFi0Egicbyd;y:L:cjbHjjjjbbgeBdaawcoBd2awaicbyd;y:L:cjbHjjjjbbg8EBd8KaecFeaCz:xjjjbh5dnadTmbaoJbbjZJbbjZaY:vaPceSENgOaONhYaxcdthxalheinaYaecN:H:cjbalEgKIdwa3a8AydbgAc32fgiIdC:tgOaONaKIdbaiIdx:tgOaONaKIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna5aAcdtgifgKydbcuSmba8EaifIdbaO9ETmekaKaEBdba8EaifaOUdbka8Aclfh8AaqcxfhqaeaxfheadaEcefgE9hmbkkaba5aCz:wjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd;C:L:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk:H8Modui99lud99Aus998Jjjjjbcji9RgD8KjjjjbcbhqaDcxfcbc;Kbz:xjjjb8AaDcbBdwaD9cb83ibaDcbyd;i:L:cjbBd1eaDcb8Pd;a:L:cjb83ijeaDcbyd;u:L:cjbBd94aDcb8Pd;m:L:cjb83i9WdndnavmbJbbjFhkJbbjFhxJbbjFhmxekaocd4cdthPalhsincbhzinaDcjefazfgHasazfIdbgkaHIdbgxaxak9EEUdbaDc;WbfazfgHakaHIdbgxaxak9DEUdbazclfgzcx9hmbkasaPfhsaqcefgqav9hmbkaDId94aDId1e:thmaDIdtaDId:ee:thxaDId9WaDIdje:thkkJbbbbhOdnar:YgAJq;x8J88MaA:vJbbbbakakJbbbb9DEgkaxaxak9DEgkamamak9DENgxJbbbb9Bmbarc9:f:Yax:vhOkaDcCfhCaDcxfcxfhXcbhzinaDazfaDcjefazfIdbgkaxaDc;WbfazfIdbak:t:tJbbb:;NMUdbazclfgzcx9hmbkcbhQaDarar2gLar2gzcbyd;y:L:cjbHjjjjbbgHBdxaDceBd2aHcbazz:xjjjbgKcbcbadaialaoaraOaDawz:rjjjbcdhYaDcuaLcdtaLcFFFFi0Eg8Acbyd;y:L:cjbHjjjjbbgEBdzaDcdBd2aDcjefcbarz:xjjjb8Acbh3dnaLTmbdnarcb9kmbaKhzaEhHaLhsincbh3aHcbcuazaDcjefarz:AjjjbEBdbazarfhzaHclfhHascufgsmbxdkkaKhPcbh3cbhvindndnaKavar2faDcjefarz:AjjjbTmbcbhHaPhzarhsinazaHazRbbgqfgHcbaqE86bbazcefhzascufgsmbkaEavcdtfa3BdbaHa3fh3xekaEavcdtfcuBdbkaParfhPavcefgvaL9hmbkkdnabTmbaDcua3cotgza3cFFF8F0Ecbyd;y:L:cjbHjjjjbbgQBdCcihYaDciBd2aQcbazz:xjjjb8AaXhCkdnawceGmbaCa8Acbyd;y:L:cjbHjjjjbbg5BdbaDaYcefgzBd2aDcxfazcdtfaLcbyd;y:L:cjbHjjjjbbgzBdbaDaYcdfgYBd2azcbaLz:xjjjbh8EarcufhXdnarci9imbarc9:fhCararcef2aKfcefh8Aceh8Fina8Far2hPa8AhvcehqindnaEaqaPfcdtfydbcuSmbavhzaChHinazazRbbgscuasE86bbazcefhzaHcufgHmbkkavarfhvaqcefgqaX9hmbka8AaLfh8Aa8Fcefg8FaX9hmbkkarce9imbcbh8Acbhqcbhvina8EaqfhscbhzindnasazfgHRbbmbaHce86bba5a8AcdtfaqazfBdba8Acefh8Akarazcefgz9hmbkaqarfhqavcefgvar9hmbka8ATmbaKcefhaaKc9:fhharc9:fhgarci9ih8Jina8Ea5a8Acufg8Acdtfydbgvfcb86bbavar2hPdna8JmbaEavcdtfydbcuSmbaKaPfhHaghqindnaHcefgzRbbgscFe9hmbaHRbbmbcbhskazas86bbazhHaqcufgqmbkaharavcef2fhzaXhsindnazRbbgHcFe9hmbazcefRbbmbcbhHkazaH86bbazcufhzascufgsce9kmbkkaaaPfh8Kavavar9Ug8Lar29Rh8FcbhCindnaCceScuaCEa8Ffgzce9imbazaX9ombcuaCciSaCcdSEa8LfgHce9imbaHaX9ombaEaHar2azfg8McdtfydbcuSmba8Jmbaaa8Mar2fhzcbhqa8KhsaghvinazazRbbgHcbaHaHcFeSEasRbbEgP86bbascefhsazcefhzaPaH7aqVhqavcufgvmbkaqcFeGTmba8Ea8MfgzRbbmbazce86bba5a8Acdtfa8MBdba8Acefh8AkaCcefgCcl9hmbka8AmbkkdnaQTmbaKaEaQadaialaoaraOaDawz:rjjjba3TmbJbbjZaO:vhkawcjjjjlGhPdnawcdGTmbJbbnnaOaON:vh8NakJbbbZNhyaQhzinazczfgsIdbg8PazcCfIdbgx:vhmazcxfgqIdbgIax:vhAazcwfgvIdbg8Rax:vh8SakazydbgHcFrG:ZNhRakaHcq4cFrG:ZNh8UakaHcC4cFrG:ZNh8VdnaxJ:p;c;188Ng8WazcKfIdbMg8X:laxJ:983:g81Ngx9ETmba8Wazc3fIdbMazc8KfIdbg8Ya8Ya8X:vg8YN:tg8Z:lax9ETmba8WazcafIdbMazcyfIdbg8Wa8Wa8X:vg80N:tazc8SfIdba8Wa8YN:tg8Wa8Wa8Z:vg8WN:tg81:lax9ETmba8PJ:p;c;188NazcUfIdb:ta80a8RJ:p;c;188Nazc8WfIdb:tg8PN:ta8WaIJ:p;c;188Nazc80fIdb:ta8Ya8PN:tgIN:ta81:vgxam:tg8Ra8RNa8Pa8X:va8YaIa8Z:va8WaxN:tg8XN:ta80axN:tg8Wa8S:tg8Ya8YNa8XaA:tg8Ya8YNMMa8N9DTmbaxaRaxaR9EEgxakaRMgmaxam9DEhma8Xa8Ua8Xa8U9EEgxaka8UMgAaxaA9DEhAa8Wa8Va8Wa8V9EEgxaka8VMg8Saxa8S9DEh8SkdnaPTmbayaRMhmaya8UMhAaya8VMh8SkasamUdbaqaAUdbava8SUdbazc;abfhza3cufg3mbxdkkdnaPTmbakJbbbZNhxaQhzinazczfaxakazydbgHcFrG:ZNMUdbazcxfaxakaHcq4cFrG:ZNMUdbazcwfaxakaHcC4cFrG:ZNMUdbazc;abfhza3cufg3mbxdkkaQcCfhzinazc98fgHaHIdbazIdbgk:vUdbazc94fgHaHIdbak:vUdbazctfgHaHIdbak:vUdbazc;abfhza3cufg3mbkkcbhsdndnarcd9imbarcufh3aEarcdtfhadnabmbaKcefg8Mararcefgz2fh8JaKazfhba8MaLfh8Ecbhscbh8Kina8Kar2h8La8Mheabh8Aa8Eh8Fa8Jh5cbhXindnaEaXa8LfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbclcbaKaqar2fgzarfRbbEazRbbcb9hVczcbazaLfgzRbbEVc;abcbazarfRbbEVhPaehza8AhHa8Fhqa5hva3hQindnaPclcbaHRbbEazRbbcb9hVczcbaqRbbEVc;abcbavRbbEVgPcetVgCTmbaCcFeSmbasaCRb;W;p:cjbfhskazcefhzaHcefhHaqcefhqavcefhvaQcufgQmbkkaearfhea8Aarfh8Aa8Farfh8Fa5arfh5aXcefgXa39hmbka8MaLfh8MabaLfhba8EaLfh8Ea8JaLfh8Ja8Kcefg8Ka39hmbxdkkJbbjZaO:vgkakJk;x8J88NNh8RawcdGh8EaDIdwhkaDIdlhxaDIdbhmcbhscbhPinaPar2h8KcbhvindnaEava8KfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbcbh8AclcbaKaqar2fgYarfRbbEaYRbbcb9hVczcbaYaLfg8JRbbEVc;abcba8JarfRbbEVh8Lindna8LclcbaYa8Ag8Mcefg8AfgzarfRbbEazRbbcb9hVczcba8Ja8AfgzRbbEVc;abcbazarfRbbEVg8LcetVgCTmbaCcFeSmbcbhqdndndnaCRb;W;n:cjbcufPdebdka8ETmeaCcC2gz8Ve;W:L:cjbcltaz8Ve;Y:L:cjbcsGVh8FaKa8Mfh5cxhzaDcjefhHinaHaQaEa8Faz4gqce4ceGavfaqcd4ceGaPfar2fgXcdtfydbcotfa5aqceGfaXar2fRbbcotfcnfBdbaHclfhHazc98fgzc989hmbkaDydjegzIdyaDyd:megHIdyMaDyd:eegqIdyaDyd1egXIdyMMg8XaqIdwaXIdwMJbbbZNgANazIdUaHIdUMaqIdUaXIdUMMg8WMg8Sa8SMazIdaaHIdaMaqIdaaXIdaMMg8YaqIdzaXIdzMJbbbZNg8SNMa8SNazId8SaHId8SMaqId8SaXId8SMMgRa8SNazId80aHId80MaqId80aXId80MMg8UMg8Sa8SMazId3aHId3MaqId3aXId3MMg8VaqIdxaXIdxMJbbbZNg8SNMa8SNazId8KaHId8KMaqId8KaXId8KMMg8Za8SNazId8WaHId8WMaqId8WaXId8WMMg80Mg8Sa8SMazIdKaHIdKMaqIdKaXIdKMMgyaANMaANazId88aHId88MaqId88aXId88MMg8PMMM:lgIa8RazIdCaHIdCMaqIdCaXIdCMMN9Ea8XazIdwaHIdwMJbbbZNgANa8WMg8Sa8SMa8YazIdzaHIdzMJbbbZNg8SNMa8SNaRa8SNa8UMg8Sa8SMa8VazIdxaHIdxMJbbbZNg8SNMa8SNa8Za8SNa80Mg8Sa8SMayaANMaANa8PMMM:laIJ;d;1UZN9DGhqxekaKa8Mfh8FcbhzcrhHindnaCaz4ceGTmba8FazceGfazce4ceGavfazcd4aPfar2fgqar2fRbbgXcFeSmbaQaEaqcdtfydbcotfaXcotfc9efRbbaH4ceGTmbcbhqxdkaHcufhHcehqazcefgzcw9hmbkkaCcC2aqcq2fgH8Ve;W:L:cjbgzTmbaHc;Y:L:cjbfhqaKa8MfhCabasc8K2fhHindnasae9pmbaHaQaEazcD4ceGavfazcq4ceGaPfar2fgXcdtfydbcotfaCazcw4ceGfaXar2fRbbcotfgXc9ifIdbamMUdbaHclfaXc9mfIdbaxMUdbaHcwfaXc9qfIdbakMUdbaHcxfamaQaEazcv4ceGavfazco4ceGaPfar2fgXcdtfydbcotfaCazcl4ceGfaXar2fRbbcotfgXc9ifIdbMUdbaHczfaxaXc9mfIdbMUdbaHcCfakaXc9qfIdbMUdbaHcKfamaQaEazce4ceGavfazcd4ceGaPfar2fgXcdtfydbcotfaCazceGfaXar2fRbbcotfgzc9ifIdbMUdbaHc3faxazc9mfIdbMUdbaHcafakazc9qfIdbMUdbkaHc8KfhHascefhsaq8Vebhzaqcdfhqazmbkka8Aa39hmbkkavcefgva39hmbkaPcefgPa39hmbkaDyd2gYTmekaYcdtaDcxffc98fhzinazydbcbyd;C:L:cjbH:bjjjbbazc98fhzaYcufgYmbkkaDcjif8Kjjjjbask;Kxmiue99due99euz99eui99eud99dud99oudnalTmbaocd4hkaqcdGhxarc99fhqarcethmawawMhPcbhsindndnawavaiascdtfgoclfydbak2cdtfgzIdwgHavaoydbak2cdtfgOIdwgA:tgCaCNazIdbgXaOIdbgQ:tgLaLNazIdlgKaOIdlgY:tg8Aa8ANMMgEavaocwfydbak2cdtfgoIdwg3aA:tg5a5NaoIdbg8EaQ:tg8Fa8FNaoIdlgaaY:tghahNMMggaEag9EEgEa3aH:tgHaHNa8EaX:tgHaHNaaaK:tgHaHNMMgHaEaH9EE:rNgHaHMgH:lJbbb9p9DTmbaH:Ohoxekcjjjj94hokdnaLahNa8Aa8FN:tgHaHNa8Aa5NaCahN:tgXaXNaCa8FNaLa5N:tgKaKNMMg3Jbbbb9BmbJbbjZhEdnaoceaoce9kEgoamaoam9iEg8Jcd9imbJbbjZa8J:Z:vhEkarcb9imbaAaDIdw:th8KaYaDIdl:th8LaQaDIdb:th8Ma8Jcba8Jcb9kEh8NdnadTmbaHJbbjZa3:rgA:vgQNg3aAa8Jcefa8Jcdf2:Y:vgANh8EaKaQNgKaANhyaXaQNgXaXaANNh8PcbhIina8Jcba8Jcb9kEcefh8RaEaI:ZNgQaCNa8KMhgaQa8ANa8LMh8SaQaLNa8MMhRcbhzindndnaPaEaz:ZNgQahNa8SMgYNgH:lJbbb9p9DTmbaH:OhOxekcjjjj94hOkaOce91goaqaoaq6Eh8UdndnaPaQa5NagMgHNga:lJbbb9p9DTmbaa:Oh8Vxekcjjjj94h8Vka8Ua8Vce91goaqaoaq6Eg8Wcefar2fcefgoar2h8XdndnaPaQa8FNaRMgQNga:lJbbb9p9DTmbaa:Oh8Yxekcjjjj94h8Ykadaeaocdtfydbcotfaba8Yce91goaqaoaq6Eg8Zfa8XfcefRbbcotfgocnfa8Ucqta8ZcCtVa8WVBdbaoc9efg8Ua8URbbcea8YceGaOcetcdGVa8VcdtclGVtV86bbaoc9ifgOaQaANaOIdbMUdbaoc9mfgOaYaANaOIdbMUdbaoc9qfgOaHaANaOIdbMUdbaoc9ufgOaAaOIdbMUdbdnaxTmbaoc9yfgOa8PaOIdbMUdbaoc9CfgOaKayNaOIdbMUdbaoc9GfgOa3a8ENaOIdbMUdbaoc9KfgOaXayNaOIdbMUdbaoc9OfgOaXa8ENaOIdbMUdbaoc2fgOaKa8ENaOIdbMUdbaoc9WfgOaXaAa3aHNaXaQNaKaYNMMgY:mNgQNaOIdbMUdbaoctfgOaKaQNaOIdbMUdbaoc94fgOa3aQNaOIdbMUdbaoc98fgoaoIdbaYaQN:tUdbka8Razcefgz9hmbka8Jcufh8JaIa8NShoaIcefhIaoTmbxdkkcbh8Vina8Jcba8Jcb9kEcefh8UaEa8V:ZNgAaCNa8KMhYaAa8ANa8LMhHaAaLNa8MMhXcbhoindndnaPaEao:ZNgAahNaHMNgQ:lJbbb9p9DTmbaQ:Ohzxekcjjjj94hzkazce91gzaqazaq6EhzdndnaPaAa5NaYMNgQ:lJbbb9p9DTmbaQ:OhOxekcjjjj94hOkazaOce91gOaqaOaq6Ecefar2fcefar2hzdndnaPaAa8FNaXMNgA:lJbbb9p9DTmbaA:OhOxekcjjjj94hOkabaOce91gOaqaOaq6Efazfcefce86bba8Uaocefgo9hmbka8Jcufh8Ja8Va8NShoa8Vcefh8VaoTmbkkascifgsal6mbkkk:Nvezu8Jjjjjbcjd9Rgb8Kjjjjbcbheabcbcjdz:xjjjbhdc:W:H:cjbhbinabRbbgicC2glabcqf8Veb87e;4:L:cjbalabcdfgv8Peb83e;W:L:cjbaiabcefRbb86b;W;n:cjbadaifce86bbalavabcxfceaetc:F:d;avGEgi8Peb83e;6:L:cjbalai8Vew87e:c:M:cjbabcQfhbaecefgecK9hmbkcbhoinc;Y:L:cjbhrcbhvindnadavfgwRbbce9hmbavcC2c;W:L:cjbfhDcbhbcehqavc;W;n:cjbfhkinabcitc:G:H:cjbfhlcbhbcbheinaeavab4ceGalabfRbbtVheabcefgbcw9hmbkdnadaecFeGgxfgmRbbmbaxcC2c;W:L:cjbfhPcbhbcehsindnaDabcq2gif8VebgbTmbaraifheaPaifhiinaialabcl4csGfRbbcltalabcw4csGfRbbcwtValabcsGfRbbV87ebaicdfhiae8VebhbaecdfheabmbkkcehbasceGhecbhsaembkamce86bbaxakRbb86b;W;n:cjbkcehbaqceGhlcbhqalmbkawcd86bbkarcCfhravcefgvcjd9hmbkaocefgoci9hmbkcbhic;W:L:cjbhvincuhlavhbinalcefhlab8Vebheabcdfhbaembkaial86b;W;p:cjbavcCfhvaicefgicjd9hmbkadcjdf8Kjjjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:xjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd;y:L:cjbHjjjjbbgvBdxavcFeaoz:xjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd;C:L:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd;G:L:cjbgeabcifc98GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;G:L:cjbgeabcrfc94GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;G:L:cjbge9Rcifc98GaefgbBd;G:L:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk6eiucbhidnadTmbdninabRbbglaeRbbgv9hmeaecefheabcefhbadcufgdmbxdkkalav9Rhikaikk;0vdbcj:Gdk;yvFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeeebebbeebbebbebbbeeebbbbebbbbbbbbbbbbbbbbbbbeeeeeeebebbbeeebbeebbbbbebbbbbebebbbbbbbbbbbbbbbdiorbelvlbodveribbbbbbbbbbbbbbbbbbbbbbebbbbbbbbbbbbbbbbbbbbbibbbbbbbbbbbbbbbbbbbbbobbbbbbbbbbbbbbbbbbbbbrbaebbbbbbbbbbbbbbbbbbsd8We8YbbbbbbbhiaebbbbbbQe8Ke9cebbbbbbbbbbbbbbbbLb8KebbbbbbbbbbbbbbbbbbKbbbbbbbbbbbbbbbbbbbbbYeJbilbbbbbbbbbbbbbbbbEe80e8WlbbbbbbzlAbbbbbbb5eJdnibbbbbbai8Kbbbbbbb8Ee9ce8Ylcibbbb8Yebbbbbbbb8FdOlAdbbbbbb80e8Ylbbbbbb88eTi8KiJv8Jlbbbbbbbbbbbb89e9td8Kv9qibbbbndlvaibbbbZd8Li8KvbbbbbbJdTibbbbbb9Pe81b9GvoiBvbbbbbbbbbbbb9Re9JbvoWibbbbvibbbbbbbb9VeWi9Gvbbbbbb8WvBbbbbbbb9:b9ceBvbbbbbbbbbbbbbbbbubWibbbbbbbbbbbbbbbbbb;Wd9hvSrbbbbbbWl9NvbbbbbbFbbbbbbbbbbbbbbbbbbbbbFFuuFFuuFFuuFFuFFFuFFFuFbc;y:Ldkxebbbdbbb;W:Obb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(i(a),{}).then(function(x){t=x.instance,t.exports.__wasm_call_ctors()});function i(x){for(var y=new Uint8Array(x.length),v=0;v<x.length;++v){var g=x.charCodeAt(v);y[v]=g>96?g-97:g>64?g-39:g+4}for(var M=0,v=0;v<x.length;++v)y[M++]=y[v]<60?e[y[v]]:(y[v]-60)*64+y[++v];return y.buffer.slice(0,M)}function s(x){if(!x)throw new Error("Assertion failed")}function r(x){return new Uint8Array(x.buffer,x.byteOffset,x.byteLength)}function o(x,y,v,g){var M=t.exports.sbrk,T=M(v*4),R=M(v*g*4),I=new Uint8Array(t.exports.memory.buffer);I.set(r(y),R),x(T,R,v,g*4),I=new Uint8Array(t.exports.memory.buffer);var D=new Uint32Array(v);return new Uint8Array(D.buffer).set(I.subarray(T,T+v*4)),M(T-M(0)),D}function c(x,y,v){var g=t.exports.sbrk,M=g(y.length*4),T=g(v*4),R=new Uint8Array(t.exports.memory.buffer),I=r(y);R.set(I,M);var D=x(T,M,y.length,v);R=new Uint8Array(t.exports.memory.buffer);var P=new Uint32Array(v);new Uint8Array(P.buffer).set(R.subarray(T,T+v*4)),g(M-g(0));for(var F=0;F<y.length;++F)y[F]=P[y[F]];return[P,D]}function l(x){for(var y=0,v=0;v<x.length;++v){var g=x[v];y=y<g?g:y}return y}function h(x,y,v,g,M,T,R,I,D){var P=t.exports.sbrk,F=P(4),L=P(v*4),k=P(M*T),N=P(v*4),H=new Uint8Array(t.exports.memory.buffer);H.set(r(g),k),H.set(r(y),N);var z=x(L,N,v,k,M,T,R,I,D,F);H=new Uint8Array(t.exports.memory.buffer);var j=new Uint32Array(z);r(j).set(H.subarray(L,L+z*4));var ee=new Float32Array(1);return r(ee).set(H.subarray(F,F+4)),P(F-P(0)),[j,ee[0]]}function u(x,y,v,g,M,T,R,I,D,P,F,L,k){var N=t.exports.sbrk,H=N(4),z=N(v*4),j=N(M*T),ee=N(M*I),ae=N(D.length*4),re=N(v*4),X=P?N(M):0,$=new Uint8Array(t.exports.memory.buffer);$.set(r(g),j),$.set(r(R),ee),$.set(r(D),ae),$.set(r(y),re),P&&$.set(r(P),X);var se=x(z,re,v,j,M,T,ee,I,ae,D.length,X,F,L,k,H);$=new Uint8Array(t.exports.memory.buffer);var _e=new Uint32Array(se);r(_e).set($.subarray(z,z+se*4));var de=new Float32Array(1);return r(de).set($.subarray(H,H+4)),N(H-N(0)),[_e,de[0]]}function d(x,y,v,g,M,T,R,I,D,P,F,L,k){var N=t.exports.sbrk,H=N(4),z=N(M*T),j=N(M*I),ee=N(D.length*4),ae=N(v*4),re=P?N(M):0,X=new Uint8Array(t.exports.memory.buffer);X.set(r(g),z),X.set(r(R),j),X.set(r(D),ee),X.set(r(y),ae),P&&X.set(r(P),re);var $=x(ae,v,z,M,T,j,I,ee,D.length,re,F,L,k,H);X=new Uint8Array(t.exports.memory.buffer),r(y).set(X.subarray(ae,ae+$*4)),r(g).set(X.subarray(z,z+M*T)),r(R).set(X.subarray(j,j+M*I));var se=new Float32Array(1);return r(se).set(X.subarray(H,H+4)),N(H-N(0)),[$,se[0]]}function p(x,y,v,g){var M=t.exports.sbrk,T=M(v*g),R=new Uint8Array(t.exports.memory.buffer);R.set(r(y),T);var I=x(T,v,g);return M(T-M(0)),I}function m(x,y,v,g,M,T,R,I){var D=t.exports.sbrk,P=D(I*4),F=D(v*g),L=M?D(v*T):0,k=new Uint8Array(t.exports.memory.buffer);k.set(r(y),F),M&&k.set(r(M),L);var N=x(P,F,v,g,L,T,R,I);k=new Uint8Array(t.exports.memory.buffer);var H=new Uint32Array(N);return r(H).set(k.subarray(P,P+N*4)),D(P-D(0)),H}function _(x,y,v,g,M,T,R,I,D){var P=t.exports.sbrk,F=P(4),L=P(v*4),k=P(M*T),N=P(v*4),H=R?P(M):0,z=new Uint8Array(t.exports.memory.buffer);z.set(r(g),k),z.set(r(y),N),R&&z.set(r(R),H);var j=x(L,N,v,k,M,T,H,I,D,F);z=new Uint8Array(t.exports.memory.buffer);var ee=new Uint32Array(j);r(ee).set(z.subarray(L,L+j*4));var ae=new Float32Array(1);return r(ae).set(z.subarray(F,F+4)),P(F-P(0)),[ee,ae[0]]}function b(x,y,v,g,M,T,R){var I=t.exports.sbrk,D=I(v*4),P=I(M*T),F=I(v*4),L=new Uint8Array(t.exports.memory.buffer);L.set(r(g),P),L.set(r(y),F);var k=x(D,F,v,P,M,T,R);L=new Uint8Array(t.exports.memory.buffer);var N=new Uint32Array(k);return r(N).set(L.subarray(D,D+k*4)),I(D-I(0)),N}function f(x,y,v,g,M,T){var R=t.exports.sbrk,I=R(v.byteLength),D=R(y.byteLength),P=new Uint8Array(t.exports.memory.buffer);P.set(r(v),I),P.set(r(y),D);var F=v.byteLength/g,L=x(0,0,D,y.length,I,F,g,M,T),k=R(L*9*4),N=x(k,L,D,y.length,I,F,g,M,T);s(N<=L),P=new Uint8Array(t.exports.memory.buffer);var H=new Float32Array(N*9);return r(H).set(P.subarray(k,k+H.byteLength)),R(I-R(0)),H}var S={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,RegularizeLight:64,PreserveFolds:128,ErrorClamped:256,_InternalDebug:1<<30},w={Shell:1,Solve:2,Thicken:0,_InternalDebug:1<<30};return{ready:n,supported:!0,compactMesh:function(x){s(x instanceof Uint32Array||x instanceof Int32Array||x instanceof Uint16Array||x instanceof Int16Array),s(x.length%3==0);var y=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x),v=c(t.exports.meshopt_optimizeVertexFetchRemap,y,l(x)+1);if(x!==y)for(var g=0;g<y.length;++g)x[g]=y[g];return v},generatePositionRemap:function(x,y){return s(x instanceof Float32Array),s(x.length%y==0),s(y>=3),o(t.exports.meshopt_generatePositionRemap,x,x.length/y,y)},simplify:function(x,y,v,g,M,T){s(x instanceof Uint32Array||x instanceof Int32Array||x instanceof Uint16Array||x instanceof Int16Array),s(x.length%3==0),s(y instanceof Float32Array),s(y.length%v==0),s(v>=3),s(g>=0&&g<=x.length),s(g%3==0),s(M>=0);for(var R=0,I=0;I<(T?T.length:0);++I)s(T[I]in S),R|=S[T[I]];var D=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x),P=h(t.exports.meshopt_simplify,D,x.length,y,y.length/v,v*4,g,M,R);return P[0]=x instanceof Uint32Array?P[0]:new x.constructor(P[0]),P},simplifyWithAttributes:function(x,y,v,g,M,T,R,I,D,P){s(x instanceof Uint32Array||x instanceof Int32Array||x instanceof Uint16Array||x instanceof Int16Array),s(x.length%3==0),s(y instanceof Float32Array),s(y.length%v==0),s(v>=3),s(g instanceof Float32Array),s(g.length==M*(y.length/v)),s(M>=0),s(R==null||R instanceof Uint8Array),s(R==null||R.length==y.length/v),s(I>=0&&I<=x.length),s(I%3==0),s(D>=0),s(Array.isArray(T)),s(M>=T.length),s(T.length<=32);for(var F=0;F<T.length;++F)s(T[F]>=0);for(var L=0,F=0;F<(P?P.length:0);++F)s(P[F]in S),L|=S[P[F]];var k=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x),N=u(t.exports.meshopt_simplifyWithAttributes,k,x.length,y,y.length/v,v*4,g,M*4,new Float32Array(T),R,I,D,L);return N[0]=x instanceof Uint32Array?N[0]:new x.constructor(N[0]),N},simplifyWithUpdate:function(x,y,v,g,M,T,R,I,D,P){s(x instanceof Uint32Array||x instanceof Int32Array||x instanceof Uint16Array||x instanceof Int16Array),s(x.length%3==0),s(y instanceof Float32Array),s(y.length%v==0),s(v>=3),s(g instanceof Float32Array),s(g.length==M*(y.length/v)),s(M>=0),s(R==null||R instanceof Uint8Array),s(R==null||R.length==y.length/v),s(I>=0&&I<=x.length),s(I%3==0),s(D>=0),s(Array.isArray(T)),s(M>=T.length),s(T.length<=32);for(var F=0;F<T.length;++F)s(T[F]>=0);for(var L=0,F=0;F<(P?P.length:0);++F)s(P[F]in S),L|=S[P[F]];var k=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x),N=d(t.exports.meshopt_simplifyWithUpdate,k,x.length,y,y.length/v,v*4,g,M*4,new Float32Array(T),R,I,D,L);if(x!==k)for(var F=0;F<N[0];++F)x[F]=k[F];return N},getScale:function(x,y){return s(x instanceof Float32Array),s(x.length%y==0),s(y>=3),p(t.exports.meshopt_simplifyScale,x,x.length/y,y*4)},simplifyPoints:function(x,y,v,g,M,T){return s(x instanceof Float32Array),s(x.length%y==0),s(y>=3),s(v>=0&&v<=x.length/y),g?(s(g instanceof Float32Array),s(g.length%M==0),s(M>=3),s(x.length/y==g.length/M),m(t.exports.meshopt_simplifyPoints,x,x.length/y,y*4,g,M*4,T||0,v)):m(t.exports.meshopt_simplifyPoints,x,x.length/y,y*4,void 0,0,0,v)},simplifySloppy:function(x,y,v,g,M,T){s(x instanceof Uint32Array||x instanceof Int32Array||x instanceof Uint16Array||x instanceof Int16Array),s(x.length%3==0),s(y instanceof Float32Array),s(y.length%v==0),s(v>=3),s(g==null||g instanceof Uint8Array),s(g==null||g.length==y.length/v),s(M>=0&&M<=x.length),s(M%3==0),s(T>=0);var R=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x),I=_(t.exports.meshopt_simplifySloppy,R,x.length,y,y.length/v,v*4,g,M,T);return I[0]=x instanceof Uint32Array?I[0]:new x.constructor(I[0]),I},simplifyPrune:function(x,y,v,g){s(x instanceof Uint32Array||x instanceof Int32Array||x instanceof Uint16Array||x instanceof Int16Array),s(x.length%3==0),s(y instanceof Float32Array),s(y.length%v==0),s(v>=3),s(g>=0);var M=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x),T=b(t.exports.meshopt_simplifyPrune,M,x.length,y,y.length/v,v*4,g);return T=x instanceof Uint32Array?T:new x.constructor(T),T},remesh:function(x,y,v,g,M){s(x instanceof Uint32Array||x instanceof Int32Array||x instanceof Uint16Array||x instanceof Int16Array),s(x.length%3==0),s(y instanceof Float32Array),s(y.length%v==0),s(v>=3),s(g>=4&&g<=256);for(var T=0,R=0;R<(M?M.length:0);++R)s(M[R]in w),T|=w[M[R]];var I=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x);return f(t.exports.meshopt_remesh,I,y,v*4,g,T)}}})();var vc={weit:14,d:25};async function yc(a,e,t,n,i,s=.006,r=.012,o=!0){await xc.ready;let c=[n],l=n.length,h={voll:[0,l]},u=a.length/3,d=t?5:3,p=new Float32Array(u*d);for(let f=0;f<u;f++)p[f*d]=e[f*3],p[f*d+1]=e[f*3+1],p[f*d+2]=e[f*3+2],t&&(p[f*d+3]=t[f*2],p[f*d+4]=t[f*2+1]);let m=f=>{let S=l;for(let[w,x]of i){if(!x)continue;let y=f(n.subarray(w,w+x));c.push(y),l+=y.length}return[S,l-S]};h.mittel=m(f=>xc.simplifyWithAttributes(f,a,3,p,d,t?[.006,.006,.006,.5,.5]:[.006,.006,.006],null,0,s,o?["ErrorAbsolute","Permissive"]:["ErrorAbsolute"])[0]),h.schatten=m(f=>xc.simplify(f,a,3,0,r,["ErrorAbsolute","Permissive","Prune"])[0]);let _=new Uint32Array(l),b=0;for(let f of c)_.set(f,b),b+=f.length;return h.ind=_,h}function Fh(a,e){let t=e.userData.lod;t&&(e.setDrawRange(...t.voll),a.onBeforeRender=()=>{let n=vc.d>vc.weit?t.mittel:t.voll;e.setDrawRange(n[0],n[1])},a.onBeforeShadow=()=>e.setDrawRange(t.schatten[0],t.schatten[1]))}var Mf=new ps().setMeshoptDecoder(bc),Yx=new oa().setOptions({imageOrientation:"from-image",premultiplyAlpha:"none",colorSpaceConversion:"none"}),LM={echo:new ce(.028,.12,.5),axiom:new ce(.42,.03,.02)},Ti={teiler:1};async function Hi(a,e,t=9999){let n=await Yx.loadAsync(a);Ti.teiler>1&&(n=await createImageBitmap(n,{resizeWidth:n.width/Ti.teiler,resizeHeight:n.height/Ti.teiler,resizeQuality:"high"})),n.width>t&&(n=await createImageBitmap(n,{resizeWidth:t,resizeHeight:t,resizeQuality:"high"}));let i=new Pt(n);return i.flipY=!1,e&&(i.colorSpace=_t),i.anisotropy=us.n,i.generateMipmaps=!0,i.minFilter=Xt,i.needsUpdate=!0,i}async function Sf(a){a.updateMatrixWorld(!0);let e=[],t=new Map,n=[],i=I=>I.name&&!/^mesh|^Scene|^AuxScene/i.test(I.name),s=I=>{for(;I&&!i(I);)I=I.parent;if(!I)return-1;if(!t.has(I)){let D=I.parent,P=s(D);t.set(I,e.length),e.push({name:I.name.replace(/_\d+$/,""),eltern:P,o:I})}return t.get(I)};a.traverse(I=>{I.isMesh&&n.push([I,s(I)])});let r=0,o=0;for(let[I]of n)r+=I.geometry.attributes.position.count,o+=I.geometry.index.count;let c=new Float32Array(r*3),l=new Float32Array(r*3),h=new Float32Array(r*2),u=new Uint8Array(r*4),d=new Uint8Array(r*4),p=new Uint32Array(o),m=[],_=[],b=0,f=0,S=new B,w=new Ue;for(let[I,D]of n){let P=I.geometry,F=P.attributes,L=F.position.count;w.getNormalMatrix(I.matrixWorld);for(let N=0;N<L;N++)S.fromBufferAttribute(F.position,N).applyMatrix4(I.matrixWorld).toArray(c,(b+N)*3),S.fromBufferAttribute(F.normal,N).applyMatrix3(w).normalize().toArray(l,(b+N)*3),F.uv&&(h[(b+N)*2]=F.uv.getX(N),h[(b+N)*2+1]=F.uv.getY(N)),u[(b+N)*4]=D,d[(b+N)*4]=255;let k=P.morphAttributes.position;if(k&&k.length){let N=new Float32Array(r*3),H=new Ue().setFromMatrix4(I.matrixWorld);for(let z=0;z<L;z++)S.fromBufferAttribute(k[0],z),P.morphTargetsRelative||S.sub(new B().fromBufferAttribute(F.position,z)),S.applyMatrix3(H).toArray(N,(b+z)*3);m.push([e[D].name,N])}for(let N=0;N<P.index.count;N++)p[f+N]=P.index.getX(N)+b;_.push([f,P.index.count]),b+=L,f+=P.index.count}let x=new Mt;x.setAttribute("position",new qe(c,3)),x.setAttribute("normal",new qe(l,3)),x.setAttribute("uv",new qe(h,2)),x.setAttribute("skinIndex",new qe(u,4)),x.setAttribute("skinWeight",new qe(d,4,!0));let y=1e9,v=-1e9;for(let I=0;I<r;I++)y=Math.min(y,c[I*3]),v=Math.max(v,c[I*3]);let g=v-y<1.5,M=await yc(c,l,h,p,_,g?.0024:.006,.012,!g);x.setIndex(new qe(M.ind,1)),x.userData.lod=M,x.setDrawRange(...M.voll),m.sort((I,D)=>I[0]<D[0]?-1:1),m.length&&(x.morphAttributes.position=m.map(I=>new qe(I[1],3)),x.morphTargetsRelative=!0),x.computeBoundingSphere(),x.computeBoundingBox();let T={};e.forEach((I,D)=>{let P=-1e9,F=1e9;for(let N=0;N<r;N++)u[N*4]===D&&(P=Math.max(P,c[N*3]),F=Math.min(F,c[N*3]));let L=new B,k=0;for(let N=0;N<r;N++)u[N*4]===D&&c[N*3]>P-(P-F)*.012&&(L.x+=c[N*3],L.y+=c[N*3+1],L.z+=c[N*3+2],k++);T[I.name]=L.multiplyScalar(1/Math.max(k,1))});let R=e.map(I=>({name:I.name,eltern:I.eltern,welt:new B().setFromMatrixPosition(I.o.matrixWorld)}));return{G:x,T:R,spitze:T,morphe:m.map(I=>I[0])}}var Zx=`
precision highp float; varying vec3 vR; uniform vec3 uOben, uHor, uBoden, uSonF, uWolkF; uniform vec3 uSonne; uniform vec4 uP; // Wolkendichte, Sonnenschein, Horizontsch\xE4rfe, Lochgr\xF6\xDFe
float h(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y), mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p) { float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * n(p); p = p * 2.03 + 7.1; a *= .5; } return s; }
void main() {
  vec3 d = normalize(vR); float y = d.y; float s = max(dot(d, uSonne), 0.);
  vec3 c = mix(uHor, uOben, pow(clamp(y, 0., 1.), uP.z));
  c += uSonF * (pow(s, 6.) * .10 + pow(s, 48.) * .35) * uP.y;
  if (y > .01) { vec3 q = vec3(d.x / (y + .18), 1.7, d.z / (y + .18)); float w = fbm(q * 1.7); w = smoothstep(1. - uP.x, 1.25 - uP.x, w); float li = fbm(q * 1.7 + uSonne * .35); vec3 wf = uWolkF * (.55 + .8 * smoothstep(.7, .3, li)) + uSonF * pow(s, 4.) * .35 * uP.y; c = mix(c, wf, w * smoothstep(.0, .16, y)); if (uP.w > 0.) { float r = acos(clamp(s, 0., 1.)); c += uSonF * smoothstep(uP.w, uP.w * .2, r + (fbm(q * 3.) - .5) * .3) * .9; } }
  c += uSonF * smoothstep(.9985, .9995, s) * 14. * uP.y * (1. - uP.x);
  c = mix(c, uBoden, smoothstep(.02, -.06, y));
  gl_FragColor = vec4(c, 1.);
}`;function Oh(){let a={uOben:{value:new ce},uHor:{value:new ce},uBoden:{value:new ce},uSonF:{value:new ce},uWolkF:{value:new ce},uSonne:{value:new B},uP:{value:new Fe}},e=new Ht({uniforms:a,side:qt,depthWrite:!1,fog:!1,toneMapped:!1,vertexShader:"varying vec3 vR; void main() { vR = (modelMatrix * vec4(position, 0.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Zx}),t=new lt(new Xa(150,48,32),e);t.frustumCulled=!1,t.renderOrder=-10;let n=new Gn,i=new lt(new Xa(40,48,32),e);n.add(i);let s,r;return{kugel:t,setze(o,c,l){a.uOben.value.setRGB(...c.oben),a.uHor.value.setRGB(...c.horizont),a.uBoden.value.setRGB(...c.boden),a.uSonF.value.setRGB(...c.sonne),a.uWolkF.value.setRGB(...c.wolke),a.uSonne.value.copy(l),a.uP.value.set(...c.p),s||=new ls(o);let h=s.fromScene(n,0,.1,100);return r?.dispose(),r=h,h.texture}}}var Qx="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",zh=new Mt;zh.setAttribute("position",new qe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));zh.setAttribute("uv",new qe(new Float32Array([0,0,2,0,0,2]),2));var $x=new yi(-1,1,1,-1,0,1),ms=(a,e,t={})=>{let n=new Ht({vertexShader:Qx,fragmentShader:a,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1,...t}),i=new lt(zh,n);i.frustumCulled=!1;let s=new Gn;return s.add(i),{m:n,u:e,r(r,o){r.setRenderTarget(o),r.render(s,$x)}}},ht=a=>({value:a});function wf(a){let e={ao:!0,bloom:!0,msaa:4,innen:1},t,n,i,s=[],r=0,o=0,c=ms(`
    varying vec2 vUv; uniform sampler2D tT; uniform mat4 uPI; uniform vec2 uG; uniform vec4 uA; uniform mat4 uP; uniform float uF;
    vec3 pos(vec2 u) { vec4 p = uPI * vec4(vec3(u, texture2D(tT, u).r) * 2. - 1., 1.); return p.xyz / p.w; }
    void main() {
      float d = texture2D(tT, vUv).r; if (d > .99999) { gl_FragColor = vec4(1.); return; }
      vec3 p = pos(vUv); vec2 e = 1. / uG;
      vec3 r = pos(vUv + vec2(e.x, 0.)) - p, l = p - pos(vUv - vec2(e.x, 0.)), o = pos(vUv + vec2(0., e.y)) - p, u = p - pos(vUv - vec2(0., e.y));
      vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(o.z) < abs(u.z) ? o : u));
      float g = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))); float a = 0.;
      float rad = uA.x * uP[1][1] / -p.z * .5; float as = uG.y / uG.x;
      for (int i = 0; i < 12; i++) { float fi = float(i) + g; float k = sqrt((float(i) + .5) / 12.) ; float t = fi * 2.399963 + g * 6.283; vec2 q = vUv + vec2(cos(t) * as, sin(t)) * rad * k * k; vec3 s = pos(q) - p; float L = length(s); float f = max(dot(n, s) / (L + 1e-4) - uA.w, 0.) * clamp(1. - L * L / (uA.x * uA.x), 0., 1.); a += f; }
      gl_FragColor = vec4(clamp(1. - a / 12. * uA.y, 0., 1.), -p.z / 200., 0., 1.);
    }`,{tT:ht(null),uPI:ht(new ke),uP:ht(new ke),uG:ht(new Le),uA:ht(new Fe(.55,3.2,0,.12)),uF:ht(0)}),l=ms("varying vec2 vUv; uniform sampler2D tA; uniform vec2 uD; void main() { vec2 c = texture2D(tA, vUv).rg; float s = c.r, w = 1.; for (int i = -3; i <= 3; i++) { if (i == 0) continue; vec2 q = texture2D(tA, vUv + uD * float(i)).rg; float g = exp(-abs(q.g - c.g) * 1600.) * (1. - abs(float(i)) * .18); s += q.r * g; w += g; } gl_FragColor = vec4(s / w, c.g, 0., 1.); }",{tA:ht(null),uD:ht(new Le)}),h=ms("varying vec2 vUv; uniform sampler2D tB; uniform vec2 uE; uniform vec2 uS; void main() { vec3 s = vec3(0.); float w = 0.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 c = min(texture2D(tB, vUv + vec2(x, y) * uE).rgb, vec3(24.)); float l = max(c.r, max(c.g, c.b)); c *= smoothstep(uS.x, uS.x + uS.y, l); float g = 1. / (1. + l); s += c * g; w += g; } gl_FragColor = vec4(s / w, 1.); }",{tB:ht(null),uE:ht(new Le),uS:ht(new Le(1.6,1.2))}),u=ms("varying vec2 vUv; uniform sampler2D tB; uniform vec2 uE; void main() { vec3 s = texture2D(tB, vUv).rgb * 4.; s += texture2D(tB, vUv + uE).rgb + texture2D(tB, vUv - uE).rgb + texture2D(tB, vUv + vec2(uE.x, -uE.y)).rgb + texture2D(tB, vUv - vec2(uE.x, -uE.y)).rgb; gl_FragColor = vec4(s / 8., 1.); }",{tB:ht(null),uE:ht(new Le)}),d=ms("varying vec2 vUv; uniform sampler2D tB; uniform vec2 uE; uniform float uK; void main() { vec3 s = vec3(0.); s += texture2D(tB, vUv + vec2(uE.x * 2., 0.)).rgb + texture2D(tB, vUv - vec2(uE.x * 2., 0.)).rgb + texture2D(tB, vUv + vec2(0., uE.y * 2.)).rgb + texture2D(tB, vUv - vec2(0., uE.y * 2.)).rgb; s += 2. * (texture2D(tB, vUv + uE).rgb + texture2D(tB, vUv - uE).rgb + texture2D(tB, vUv + vec2(uE.x, -uE.y)).rgb + texture2D(tB, vUv - vec2(uE.x, -uE.y)).rgb); gl_FragColor = vec4(s / 12. * uK, 1.); }",{tB:ht(null),uE:ht(new Le),uK:ht(1)},{blending:qs}),p=ms(`
    varying vec2 vUv; uniform sampler2D tB, tA, tL, tT; uniform vec2 uE; uniform vec4 uK, uG; uniform vec3 uSchat, uLicht; uniform float uZeit; uniform vec4 uUmr;
    uniform vec2 uNF; float tiefe(vec2 u) { float z = texture2D(tT, u).r; return uNF.x * uNF.y / (uNF.y - z * (uNF.y - uNF.x)); }
    float lum(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
    vec3 agx(vec3 c) { // AgX nach Sobotka (Polynomn\xE4herung), kontrastreiche Fassung
      const mat3 a = mat3(.842479062253094, .0423282422610123, .0423756549057051, .0784335999999992, .878468636469772, .0784336, .0792237451477643, .0791661274605434, .879142973793104);
      const mat3 b = mat3(1.19687900512017, -.0528968517574562, -.0529716355144438, -.0980208811401368, 1.15190312990417, -.0980434501171241, -.0990297440797205, -.0989611768448433, 1.15107367264116);
      c = a * c; c = clamp((log2(max(c, 1e-10)) + 12.47393) / (4.026069 + 12.47393), 0., 1.);
      vec3 x2 = c * c, x4 = x2 * x2; c = 15.5 * x4 * x2 - 40.14 * x4 * c + 31.96 * x4 - 6.868 * x2 * c + .4298 * x2 + .1191 * c - .00232;
      return max(b * c, 0.);
    }
    void main() {
      vec4 c4 = texture2D(tB, vUv); vec3 c = c4.rgb; float frei = clamp(c4.a, 0., 1.); float A = mix(1., texture2D(tA, vUv).r, frei);
      vec3 n = (texture2D(tB, vUv + vec2(uE.x, 0.)).rgb + texture2D(tB, vUv - vec2(uE.x, 0.)).rgb + texture2D(tB, vUv + vec2(0., uE.y)).rgb + texture2D(tB, vUv - vec2(0., uE.y)).rgb) * .25;
      vec3 sc = c + clamp(c - n, -.25 * (n + .05), .25 * (n + .05)) * uK.w; c = max(sc, 0.);
      float l = lum(c); c *= mix(vec3(1.), mix(vec3(A), sqrt(vec3(A)) * vec3(1.05, .98, .95), .25), clamp(1.4 - l * .55, 0., 1.));
      if (uUmr.x > 0.) { vec2 e = uE * uUmr.y; float d0 = tiefe(vUv), m = 0.; m = max(m, tiefe(vUv + vec2(e.x, 0.)) + tiefe(vUv - vec2(e.x, 0.)) - 2. * d0); m = max(m, tiefe(vUv + vec2(0., e.y)) + tiefe(vUv - vec2(0., e.y)) - 2. * d0); m = max(m, tiefe(vUv + e) + tiefe(vUv - e) - 2. * d0); m = max(m, tiefe(vUv + vec2(e.x, -e.y)) + tiefe(vUv - vec2(e.x, -e.y)) - 2. * d0); c = mix(c, c * vec3(.10, .13, .22), smoothstep(uUmr.z, uUmr.z * 3., m) * uUmr.x * frei * frei); }
      c += texture2D(tL, vUv).rgb * uK.x;
      vec2 q = vUv - .5; c *= 1. - dot(q, q) * uK.z;
      c *= uK.y; vec3 t = agx(c);
      float g = lum(t); t = mix(vec3(g), t, uG.x); t = (t - .5) * uG.y + .5; t = max(t, 0.);
      t = pow(t, vec3(uG.z)); t = mix(t * uSchat, t * uLicht, smoothstep(0., .75, g));
      float r = fract(sin(dot(gl_FragCoord.xy + fract(uZeit) * 61., vec2(12.9898, 78.233))) * 43758.5453) - .5; t += r * uG.w;
      gl_FragColor = vec4(clamp(t, 0., 1.), 1.);
    }`,{tB:ht(null),tA:ht(null),tL:ht(null),tT:ht(null),uE:ht(new Le),uK:ht(new Fe(.05,1,.5,.6)),uG:ht(new Fe(1.1,1.05,1,.012)),uSchat:ht(new ce(1,1,1)),uLicht:ht(new ce(1,1,1)),uUmr:ht(new Fe),uNF:ht(new Le),uZeit:ht(0)}),m=new It(new Uint8Array([255,255,255,255]),1,1);m.needsUpdate=!0;let _=new It(new Uint8Array([0,0,0,255]),1,1);_.needsUpdate=!0;let b=(S,w,x={})=>new Bt(Math.max(1,S),Math.max(1,w),{type:$t,depthBuffer:!1,minFilter:rt,magFilter:rt,...x});function f(S,w){if(S===r&&w===o)return;r=S,o=w;for(let T of[t,n,i,...s])T?.dispose();let x=new Vn(r,o,bn);t=b(r,o,{depthBuffer:!0,samples:e.msaa,depthTexture:x});let y=r>>1,v=o>>1;n=b(y,v,{type:$t,format:Gt}),i=n.clone(),s=[];let g=r>>1,M=o>>1;for(let T=0;T<6&&M>8;T++)s.push(b(g,M)),g>>=1,M>>=1}return{S:e,ende:p,ao:c,hell:h,get H(){return t},neu(){r=0},zeichne(S,w,x,y,v,g=0){f(Math.round(y*e.innen),Math.round(v*e.innen)),a.setRenderTarget(t),a.clear(),a.render(S,w);let M=p.u;if(M.tB.value=t.texture,M.uE.value.set(1/r,1/o),M.uZeit.value=g,M.tT.value=t.depthTexture,M.uNF.value.set(w.near,w.far),e.ao?(c.u.tT.value=t.depthTexture,c.u.uPI.value.copy(w.projectionMatrixInverse),c.u.uP.value.copy(w.projectionMatrix),c.u.uG.value.set(r>>1,o>>1),c.r(a,n),l.u.tA.value=n.texture,l.u.uD.value.set(2/r,0),l.r(a,i),l.u.tA.value=i.texture,l.u.uD.value.set(0,2/o),l.r(a,n),M.tA.value=n.texture):M.tA.value=m,e.bloom){h.u.tB.value=t.texture,h.u.uE.value.set(1/r,1/o),h.r(a,s[0]);for(let T=1;T<s.length;T++)u.u.tB.value=s[T-1].texture,u.u.uE.value.set(1/s[T-1].width,1/s[T-1].height),u.r(a,s[T]);a.autoClear=!1;for(let T=s.length-1;T>0;T--)d.u.tB.value=s[T].texture,d.u.uE.value.set(.5/s[T].width,.5/s[T].height),d.u.uK.value=1,d.r(a,s[T-1]);a.autoClear=!0,M.tL.value=s[0].texture}else M.tL.value=_;p.r(a,x||null)}}}var hr=56,ev=34,dr=28,Mc={erde:0,geroell:1,asphalt:2,schlamm:3,schnee:4,fels:5,platten:6,wand:7,ziegel:8,rost:9},ur=a=>()=>{a=a+1831565813|0;let e=Math.imul(a^a>>>15,1|a);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},_c=(a,e)=>{let t=Math.imul(a,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295},Bh=(a,e)=>{let t=Math.floor(a),n=Math.floor(e),i=a-t,s=e-n;return i=i*i*(3-2*i),s=s*s*(3-2*s),(_c(t,n)*(1-i)+_c(t+1,n)*i)*(1-s)+(_c(t,n+1)*(1-i)+_c(t+1,n+1)*i)*s},Ft=(a,e,t=5)=>{let n=0,i=.5,s=0;for(let r=0;r<t;r++){n+=i*Bh(a,e),s+=i,i*=.5;let o=a*1.62-e*1.18+13.1;e=a*1.18+e*1.62+4.7,a=o}return n/s},tv=(a,e,t)=>(t=Math.min(1,Math.max(0,(t-a)/(e-a))),t*t*(3-2*t));async function Ef(a){let e=Object.keys(Mc),t=1024/Ti.teiler,n=new Uint8Array(t*t*4*e.length),i=new Uint8Array(t*t*2*e.length),s=async o=>{let c=await createImageBitmap(await(await fetch(o)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none",resizeWidth:t,resizeHeight:t,resizeQuality:"high"}),l=new OffscreenCanvas(t,t),h=l.getContext("2d",{willReadFrequently:!0});return h.drawImage(c,0,0),c.close(),h.getImageData(0,0,t,t).data};await Promise.all(e.map(async(o,c)=>{let[l,h]=await Promise.all([s(`${a}${o}-farbe.avif`),s(`${a}${o}-nh.avif`)]),u=c*t*t;for(let d=0;d<t*t;d++)n[(u+d)*4]=l[d*4],n[(u+d)*4+1]=l[d*4+1],n[(u+d)*4+2]=l[d*4+2],n[(u+d)*4+3]=h[d*4+2],i[(u+d)*2]=h[d*4],i[(u+d)*2+1]=h[d*4+1]}));let r=(o,c,l)=>{let h=new ta(o,t,t,e.length);return h.format=c,l&&(h.colorSpace=_t),h.wrapS=h.wrapT=Cn,h.minFilter=Xt,h.magFilter=rt,h.generateMipmaps=!0,h.anisotropy=Math.min(4,us.n),h.needsUpdate=!0,h.onUpdate=()=>{h.image.data=null,h.onUpdate=null},h};return{tFa:{value:r(n,Gt,!0)},tNo:{value:r(i,Nn)}}}var Af=`
precision highp sampler2DArray; uniform sampler2DArray tFa, tNo;
void lese(float L, vec2 uv, out vec4 f, out vec2 n) { // stochastisch versetzt: keine sichtbare Wiederholung
  float k = texture2D(tRausch, uv * .27 + L * .13).r * 7., i = floor(k), t = fract(k), un = mod(i, 2.);
  // gerade Nummern immer in a, ungerade immer in b: ein Versatz springt nur bei Gewicht 0, die automatische Mip-Wahl bleibt sauber
  vec2 a = sin(vec2(3., 7.) * (i + un)) * 3.1, b = sin(vec2(3., 7.) * (i + 1. - un)) * 3.1; if (un > .5) t = 1. - t;
  vec3 ua = vec3(uv + a, L), ub = vec3(uv + b, L); vec4 fa = texture(tFa, ua, -.47), fb = texture(tFa, ub, -.47);
  t = smoothstep(.25, .75, t + (fb.a - fa.a) * .5);
  f = mix(fa, fb, t); n = mix(texture(tNo, ua, -.47).rg, texture(tNo, ub, -.47).rg, t) * 2. - 1.;
}
`,Sc=class{constructor(e,t){this.plan=e,this.felder=t,this.krater=e.krater||[],this.pads=(e.eben||[]).map(([n,i,s,r])=>[n,i,s,r??1.2,e.hoehe(n,i)])}h(e,t){let n=this.plan.hoehe(e,t);for(let i of this.pads){let s=Math.max(Math.abs(e-i[0]),Math.abs(t-i[1]))-i[2];s<i[3]&&(n+=(i[4]-n)*(1-tv(0,i[3],s)))}for(let[i,s,r]of this.krater){let o=Math.hypot(e-i,t-s)/r;if(o<1.9){let c=o+(Bh(e*5,t*5)-.5)*.22;n+=r*(c<1?-.34*(1-c*c)+.1*c*c:.1*Math.exp(-(c-1)*5))}}return n}normal(e,t,n=new B,i=.12){return n.set(this.h(e-i,t)-this.h(e+i,t),2*i,this.h(e,t-i)-this.h(e,t+i)).normalize()}masken(){let e=this.plan,t=ur(77),n=m=>{let _=new OffscreenCanvas(m,m),b=_.getContext("2d",{willReadFrequently:!0});return b.fillStyle="#000",b.fillRect(0,0,m,m),b.setTransform(m/hr,0,0,m/hr,0,0),b.lineCap="butt",b.lineJoin="round",[_,b]},i=(m,_)=>{m.beginPath(),m.moveTo(..._[0]);for(let b=1;b<_.length-1;b++){let f=b<_.length-2?[(_[b][0]+_[b+1][0])/2,(_[b][1]+_[b+1][1])/2]:_[b+1];m.quadraticCurveTo(..._[b],...f)}_.length===2&&m.lineTo(..._[1])},s=m=>{m.globalCompositeOperation="lighter"},r=1024,o=2048/Math.min(2,Ti.teiler),[c,l]=n(r);s(l);for(let m of e.strassen||[])l.filter="blur(3px)",l.strokeStyle="#f00",l.lineWidth=m.b,i(l,m.p),l.stroke();l.filter="blur(2px)",l.fillStyle="#0f0";for(let[m,_,b,f,S=0]of e.platten||[])l.save(),l.translate(m,_),l.rotate(S),l.fillRect(-b/2,-f/2,b,f),l.restore();l.filter="none";let h=(m,_,b,f,S,w)=>{let x=m.createRadialGradient(_,b,0,_,b,f);x.addColorStop(0,S(w)),x.addColorStop(.55,S(w*.75)),x.addColorStop(1,S(0)),m.fillStyle=x,m.fillRect(_-f,b-f,2*f,2*f)};for(let[m,_,b,f=1]of e.geroell||[])h(l,m,_,b,S=>`rgba(0,0,255,${S})`,f);for(let[m,_,b]of this.krater)h(l,m,_,b*1.7,f=>`rgba(0,0,255,${f})`,1);let[u,d]=n(o);s(d);for(let m of e.spuren||[])for(let _ of[-1,1]){let b=[],f=[],S=0;for(let x=0;x<m.p.length-1;x++){let y=m.p[Math.max(0,x-1)],v=m.p[x],g=m.p[x+1],M=m.p[Math.min(m.p.length-1,x+2)];for(let T=0;T<40;T++){let R=T/40,I=D=>.5*(2*v[D]+(g[D]-y[D])*R+(2*y[D]-5*v[D]+4*g[D]-M[D])*R*R+(3*v[D]-y[D]-3*g[D]+M[D])*R*R*R);b.push([I(0),I(1)])}}let w=0;for(let x=1;x<b.length;x++){let[y,v]=b[x-1],[g,M]=b[x],T=Math.hypot(g-y,M-v);if(!T)continue;let R=(g-y)/T,I=(M-v)/T,D=Math.atan2(I,R);for(;w<T;){let P=y+R*w-I*_*m.w/2,F=v+I*w+R*_*m.w/2,L=(m.st??.8)*(.45+.75*Bh(P*1.4,F*1.4));d.save(),d.translate(P,F),d.rotate(D),d.fillStyle=`rgba(255,0,0,${L*.42})`,d.fillRect(-.06,-m.b/2,.12,m.b),d.fillStyle=`rgba(255,0,0,${L*.5})`,d.fillRect(-.021,-m.b/2,.042,m.b),d.restore(),w+=.088}w-=T}}for(let[m,_,b,f=.8]of[...e.russ||[],...this.krater.map(S=>[S[0],S[1],S[2]*2.3,.85])]){h(d,m,_,b,S=>`rgba(0,255,0,${S})`,f*.8);for(let S=0;S<18;S++){let w=t()*6.28,x=b*(.6+t()*.9);d.save(),d.translate(m,_),d.rotate(w);let y=d.createLinearGradient(0,0,x,0);y.addColorStop(.1,`rgba(0,255,0,${f*.4})`),y.addColorStop(1,"rgba(0,255,0,0)"),d.fillStyle=y,d.beginPath(),d.moveTo(0,0),d.lineTo(x,-.05*b),d.lineTo(x,.06*b),d.fill(),d.restore()}}d.strokeStyle="#00f";for(let m of e.strassen||[])if(m.b>1.4&&(d.lineWidth=.045,d.setLineDash([.6,.5]),i(d,m.p),d.stroke(),d.setLineDash([]),m.rand!==!1)){d.save(),d.lineWidth=.035;for(let _ of[-1,1])d.beginPath(),m.p.forEach((b,f)=>{let S=m.p[Math.min(f+1,m.p.length-1)],w=m.p[Math.max(0,f-1)],x=Math.hypot(S[0]-w[0],S[1]-w[1]),y=_*(m.b/2-.16);d[f?"lineTo":"moveTo"](b[0]-(S[1]-w[1])/x*y,b[1]+(S[0]-w[0])/x*y)}),d.stroke();d.restore()}for(let[m,_,b,f]of e.zebra||[]){d.fillStyle="#00f";let S=b>f;for(let w=0;w<7;w++)S?d.fillRect(m-b/2+w*b/7,_-f/2,b/14,f):d.fillRect(m-b/2,_-f/2+w*f/7,b,f/14)}let p=(m,_)=>{let b=m.getContext("2d").getImageData(0,0,_,_).data,f=new It(new Uint8Array(b.buffer),_,_);return f.minFilter=Xt,f.magFilter=rt,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,f.wrapS=f.wrapT=on,f};this.m1=p(c,r),this.m2=p(u,o),this.d1=this.m1.image.data,this.n2=o,this.n1=r}maske(e,t,n){let i=Math.max(0,Math.min(this.n1-1,e/hr*this.n1|0)),s=Math.max(0,Math.min(this.n1-1,t/hr*this.n1|0));return this.d1[(s*this.n1+i)*4+n]/255}bau(e){this.masken();let t=this.plan,n=t.achse?t.achse.n:Ti.teiler>1?230:360,i=new Mt,s=new Float32Array(n*n*3),r=new Float32Array(n*n*3),o=new Uint32Array((n-1)*(n-1)*6),c=new B,[l,h]=t.dicht||[dr,dr],u=t.achse?f=>t.achse.f(f):(f,S)=>{let w=f/(n-1)*2-1;return S+(w*.42+w*w*w*.58)*(dr+ev)},d=0;for(let f=0;f<n;f++)for(let S=0;S<n;S++,d+=3){let w=u(S,l),x=u(f,h);s[d]=w,s[d+1]=this.h(w,x),s[d+2]=x,this.normal(w,x,c,t.achse?.11:.07),r[d]=c.x,r[d+1]=c.y,r[d+2]=c.z}d=0;for(let f=0;f<n-1;f++)for(let S=0;S<n-1;S++){let w=f*n+S;o[d++]=w,o[d++]=w+n,o[d++]=w+1,o[d++]=w+1,o[d++]=w+n,o[d++]=w+n+1}i.setAttribute("position",new qe(s,3)),i.setAttribute("normal",new qe(r,3)),i.setIndex(new qe(o,1));let p=t.boden;this.brand||(this.brand=new It(new Uint8Array(4),1,1),this.brand.needsUpdate=!0),this.u={...this.felder,tBrand:{value:this.brand},tM1:{value:this.m1},tM2:{value:this.m2},uLage:{value:new Fe(Mc[p.basis],Mc[p.zweit],Mc[p.deck],p.deckMenge)},uTon:{value:new ce(...p.ton||[1,1,1])},uTon2:{value:new ce(...p.ton2||[1,1,1])},uTon3:{value:new ce(...p.ton3||[1,1,1])},uTon4:{value:new ce(...p.ton4||[1,1,1])},uPf:{value:new Fe(...p.pfuetzen||[0,0,0,0])},tSpiegel:{value:e||null},uSpM:{value:new ke}};let m=p.deck==="schnee"?1:0,_=Ai(new rn({roughness:.95,metalness:0}),{key:"boden"+(e?"s":"")+m+(p.deck===p.basis?"g":""),uniforms:this.u,kopf:`${Af} uniform sampler2D tM1, tM2, tSpiegel, tBrand; uniform vec4 uLage, uPf; uniform vec3 uTon, uTon2, uTon3, uTon4; uniform mat4 uSpM; float lache = 0.; vec3 nWelt;
        void misch(inout vec4 c, inout vec2 n, float L, vec2 uv, float w, float k) { if (w < .004 || (w - .5) * 2.6 + (1. - c.a) * k * (1. - abs(w * 2. - 1.)) + .5 <= 0.) return; vec4 f; vec2 m; lese(L, uv, f, m); float t = clamp((w - .5) * 2.6 + (f.a - c.a) * k * (1. - abs(w * 2. - 1.)) + .5, 0., 1.); t = smoothstep(0., 1., t); c = mix(c, f, t); n = mix(n, m, t); }`,haut:`
        vec2 uv = vWP.xz * .25; vec2 mu = vWP.xz / ${hr}.;
        vec3 M1 = texture2D(tM1, mu).rgb, M2 = texture2D(tM2, mu).rgb; vec2 br = texture2D(tBrand, mu).rg; M2.g = min(1., M2.g + br.r); M2.r = max(M2.r, br.g); vec3 g0 = texture2D(tRausch, vWP.xz * .017).rgb, g1 = texture2D(tRausch, vWP.xz * .071 + .3).rgb, g2 = texture2D(tRausch, vWP.xz * .31).rgb;
        vec3 Ng = normalize(vON); float steil = smoothstep(.90, .74, Ng.y + (g1.g - .5) * .12);
        vec4 c; vec2 n; lese(uLage.x, uv, c, n); c.rgb *= uTon;
        misch(c, n, uLage.y, uv * 1.13, clamp(M1.b + smoothstep(.58, .78, g1.r) * .62, 0., 1.), 1.7);
        float hart = clamp(max(M1.g, M1.r) * 1.6 - .3, 0., 1.);
        misch(c, n, 6., uv, M1.g, 1.2); c.rgb *= mix(vec3(1.), uTon4, clamp(M1.g * 1.6 - .3, 0., 1.));
        misch(c, n, 2., uv, M1.r, 1.0); c.rgb *= mix(vec3(1.), uTon3, clamp(M1.r * 1.6 - .3, 0., 1.));
        float farb = M2.b * smoothstep(.25, .6, c.a + g2.g * .55 - .1) * M1.r; c.rgb = mix(c.rgb, vec3(.42, .40, .35), farb * .8);
        if (steil > .01) { vec2 q = abs(Ng.x) > abs(Ng.z) ? vWP.zy : vWP.xy; vec4 f; vec2 m; lese(5., q * .30, f, m); c = mix(c, vec4(f.rgb * uTon2, f.a), steil); vec3 t = abs(Ng.x) > abs(Ng.z) ? vec3(0., m.y, m.x) : vec3(m.x, m.y, 0.); Ng = normalize(Ng + t * steil * .8); n *= 1. - steil; }
        // Deckschicht: verwehter Sand / Schnee
        float dk = clamp(uLage.w * (1. - steil * .95) + (g1.r - .5) * 1.5 + (g2.r - .5) * .5 - M1.r * ${m?".42":".55"} - M1.g * .30 - M1.b * ${m?".32":".2"} - M2.r * ${m?".55":".1"} - M2.g * .8, 0., 1.);
        ${p.deck===p.basis?"{ float t = smoothstep(.2, .8, dk); c.rgb = mix(c.rgb, c.rgb * 1.06 + .015, t); n *= 1. - t * .25; }":"misch(c, n, uLage.z, uv * .93, dk, 1.1);"} float rauh = mix(.93, .80, M1.r * (1. - dk));
        // Fahrspuren mit Profil
        vec2 e = vec2(1. / 2048., 0.); float hx = texture2D(tM2, mu + e.xy).r - texture2D(tM2, mu - e.xy).r, hz = texture2D(tM2, mu + e.yx).r - texture2D(tM2, mu - e.yx).r; float weichB = 1. - M1.r * .75; n += vec2(hx, hz) * 1.5 * weichB; c.rgb *= 1. - M2.r * ${m?".34":".42"} * weichB;
        // gro\xDFe Farbflecken, Ru\xDF, Mulden
        c.rgb *= mix(${m?".90, 1.06":".68, 1.30"}, g0.r) * mix(${m?".95, 1.05":".82, 1.16"}, g1.g); c.rgb *= mix(vec3(1.), ${m?"vec3(.97, 1., 1.03)":"vec3(1.10, .98, .86)"}, g0.g);
        c.rgb = mix(c.rgb, vec3(.018, .015, .013), M2.g * (.55 + .4 * g2.r)); 
        diffuseColor.rgb = c.rgb; roughnessFactor = rauh; metalnessFactor = 0.;
        // N\xE4sse und Pf\xFCtzen
        float nass = uPf.x; if (nass > 0.) {
          float lo = smoothstep(uPf.y, uPf.y + .045, g1.r * .34 + g2.r * .40 + g0.r * .10 + (.5 - c.a) * .20 + M2.r * .08 - M1.g * .05 + (uPf.z - vWP.y) * 1.6 ) * (1. - steil); lache = lo * nass;
          float feucht = clamp(nass * (.55 + .45 * smoothstep(uPf.y - .30, uPf.y, g1.r * .62 + g0.r * .22 + .17)), 0., 1.);
          diffuseColor.rgb *= 1. - feucht * .55; n *= 1. - feucht * (.25 + .45 * hart); roughnessFactor = mix(roughnessFactor, mix(.50, .36, M1.r), feucht); roughnessFactor = mix(roughnessFactor, .035, lache); diffuseColor.rgb *= 1. - lache * .45; n *= 1. - lache * .97;
          vec2 rp = texture2D(tRausch, vWP.xz * .55 + uZeit * .012).rg - texture2D(tRausch, vWP.xz * .55 - uZeit * .010 + .37).rg; n += rp * lache * .035;
        }
        nWelt = normalize(Ng + vec3(n.x, 0., n.y)); normal = normalize((viewMatrix * vec4(nWelt, 0.)).xyz);
        ${m?"float gl = texture2D(tRausch, vWP.xz * 9.).a; roughnessFactor = mix(roughnessFactor, .78, dk); totalEmissiveRadiance += vec3(.9, .95, 1.) * step(.9935, gl) * dk * .30 * smoothstep(.1, .5, dot(nWelt, uSonneR));":""}`,ende:e?`outgoingLight -= reflectedLight.indirectSpecular * .72 * (1. - lache); // H\xE4user verdecken den Horizont
        if (lache > .01) { vec4 sq = uSpM * vec4(vWP, 1.); vec4 sp = texture2D(tSpiegel, sq.xy / sq.w + nWelt.xz * vec2(.10, .16)); vec3 rd = reflect(normalize(vWP - cameraPosition), normalize(nWelt + vec3(0., 1.5, 0.))); float wo = texture2D(tRausch, (vWP.xz + rd.xz / max(rd.y, .25) * 9.) * .046).r * .65 + texture2D(tRausch, (vWP.xz + rd.xz / max(rd.y, .25) * 9.) * .13).r * .35; sp.rgb *= mix(.22, 1.0, smoothstep(.32, .74, wo)); /* Wolkendecke */ float F = .10 + .85 * pow(1. - max(dot(nWelt, normalize(cameraPosition - vWP)), 0.), 2.7); outgoingLight = mix(outgoingLight, outgoingLight - reflectedLight.indirectSpecular - (reflectedLight.indirectDiffuse + reflectedLight.directDiffuse) * .62 + sp.rgb * F, lache * sp.a); }`:""}),b=new lt(i,_);return b.receiveShadow=!0,b.castShadow=!1,b.name="boden",b.renderOrder=1,this.mesh=b}};async function Tf(a,e){let t=await new ps().setMeshoptDecoder(bc).loadAsync(a+"umwelt.glb");t.scene.updateMatrixWorld(!0);let n={};t.scene.traverse(d=>{if(!d.isMesh)return;let p=d;for(;p&&(!p.name||/^mesh/i.test(p.name));)p=p.parent;let m=d.geometry,_=m.attributes.position.count,b=new Float32Array(_*3),f=new Float32Array(_*3),S=new Uint8Array(_*4),w=new B,x=new Ue().getNormalMatrix(d.matrixWorld);for(let v=0;v<_;v++){w.fromBufferAttribute(m.attributes.position,v).applyMatrix4(d.matrixWorld).toArray(b,v*3),w.fromBufferAttribute(m.attributes.normal,v).applyMatrix3(x).normalize().toArray(f,v*3);let g=m.attributes.color;S[v*4]=g.getX(v)*255,S[v*4+1]=g.getY(v)*255,S[v*4+2]=g.getZ(v)*255,S[v*4+3]=255}let y=new Mt;y.setAttribute("position",new qe(b,3)),y.setAttribute("normal",new qe(f,3)),y.setAttribute("color",new qe(S,4,!0)),y.setIndex(m.index),n[p.name.replace(/[._]\d+$/,"")]=y});for(let[d,p]of Object.entries(n)){let m=Uint32Array.from(p.index.array),_=await yc(p.attributes.position.array,p.attributes.normal.array,null,m,[[0,m.length]],d.startsWith("turm")?.009:.006,.015);p.setIndex(new qe(_.ind,1)),p.userData.lod=_}let i={value:new ce(1,1,1)},s={value:1},r={value:new ce(1,1,1)},o=Ai(new rn({vertexColors:!0,roughness:.9,metalness:0}),{key:"umwelt",uniforms:{...e,uStein:i,uHaftU:s,uWandF:r},kopf:`${Af} uniform vec3 uStein, uWandF; uniform float uHaftU; float schneeAn = 0.; vec3 nT;
      void dreh(float L, float s, vec3 w, vec3 nw, out vec3 f, out vec3 d) { f = vec3(0.); d = vec3(0.); vec3 p = vWP * s; vec4 a; vec2 n;
        if (w.x > .02) { lese(L, p.zy * vec2(1., -1.), a, n); f += a.rgb * w.x; d += vec3(0., -n.y, n.x) * w.x; }
        if (w.y > .02) { lese(L, p.xz, a, n); f += a.rgb * w.y; d += vec3(n.x, 0., n.y) * w.y; }
        if (w.z > .02) { lese(L, p.xy * vec2(1., -1.), a, n); f += a.rgb * w.z; d += vec3(n.x, -n.y, 0.) * w.z; } }`,haut:`
      vec3 nw = inverseTransformDirection(normal, viewMatrix); vec3 w = pow(abs(nw), vec3(5.)); w /= w.x + w.y + w.z; float bel = vColor.b * 4.; vec3 f, d; float schmutz = 1. - smoothstep(.25, .9, vColor.r), schneeHaft = uHaftU; vec3 gr = texture2D(tRausch, vWP.xz * .23 + vWP.y * .31).rgb;
      if (bel < 1.5) { dreh(7., .62, w, nw, f, d); vec3 vt = texture2D(tRausch, floor(vWP.xz / 7. + .3) * .173).rgb; f *= uWandF * mix(vec3(1.22, 1.0, .76), vec3(.80, .92, 1.02), smoothstep(.3, .7, vt.r)) * mix(.8, 1.2, vt.g); float br = bel > .5 ? 1. : vColor.g; if (br > .02) { vec3 f2, d2; dreh(8., .62 * 1.4, w, nw, f2, d2); float t = smoothstep(.35, .65, br + (gr.g - .5) * .6); f = mix(f, f2, t * .85); d = mix(d, d2, t); } roughnessFactor = .92;
        float lauf = texture2D(tRausch, vec2((vWP.x + vWP.z) * .9, vWP.y * .10)).g; f *= mix(1., .45, smoothstep(.45, .75, lauf) * (1. - w.y) * .8); f = mix(f, f * vec3(.30, .27, .25), smoothstep(.55, .85, gr.r) * .75); }
      else if (bel < 2.5) { dreh(9., 1.3, w, nw, f, d); roughnessFactor = .85; metalnessFactor = .25; }
      else if (bel < 3.5) { dreh(5., .55, w, nw, f, d); f *= uStein; if (uStil.w > 0.) { float q = vWP.y + gr.r * .5 + gr.b * .2, b = texture2D(tRausch, vec2(q * .55, .37)).g, fu = smoothstep(.10, .0, abs(fract(q * 2.6) - .5) - .02); f *= mix(vec3(1.), mix(vec3(.58, .46, .44), vec3(1.42, 1.20, .92), smoothstep(.34, .66, b)) * (1. - .55 * fu * (1. - w.y)), uStil.w); } roughnessFactor = .93; }
      else { f = vec3(.022, .019, .017) * (.6 + gr.g * 1.2); d = vec3(0.); roughnessFactor = .8; }
      diffuseColor.rgb = f * mix(.25, 1., vColor.r); normal = normalize((viewMatrix * vec4(normalize(nw + d * .8), 0.)).xyz);
      ${cr}
      reflectedLight.directDiffuse *= 1.;`.replace("reflectedLight.directDiffuse *= 1.;","")}),c=d=>d,l={value:new ce(.02,.62,.8)},h=Ai(new jt({vertexColors:!0,roughness:.16,metalness:0,clearcoat:.6,clearcoatRoughness:.08}),{key:"kristall",uniforms:{uKf:l,uHaftU:s},kopf:"uniform vec3 uKf; uniform float uHaftU;",haut:`
      vec3 nw = inverseTransformDirection(normal, viewMatrix), vv = normalize(cameraPosition - vWP), rv = refract(-vv, nw, .72); float hh = vColor.r, kk = vColor.g;
      vec3 q = vWP * 1.7 + rv * .45; vec3 t0 = texture2D(tRausch, vec2(dot(q, vec3(.62, .10, -.55)), q.y * .16 + q.x * .2)).rgb; float tr = t0.r, bruch = smoothstep(.42, .92, texture2D(tRausch, vec2(dot(q, vec3(.35, .55, .4)), dot(q, vec3(-.5, .3, .6))) * .55).g);
      float unten = pow(1. - hh, 2.0); vec3 tiefB = uKf * vec3(.35, .30, .48), hellB = uKf * 1.15 + vec3(.0, .05, .07);
      diffuseColor.rgb = mix(tiefB * .30, uKf * .42, hh * .6 + .3 * tr); totalEmissiveRadiance += (mix(tiefB * .55, hellB * 1.7, unten) * (.55 + .75 * tr) + hellB * bruch * (.10 + unten * .35)) * .42
        + vec3(.55, .95, 1.) * smoothstep(.90, 1., kk) * .7 + uKf * pow(1. - max(dot(nw, vv), 0.), 3.) * .6;
      roughnessFactor = .10 + bruch * .25; float sn = smoothstep(.6, .85, nw.y) * uWetter.x * uHaftU; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .87, .95), sn); totalEmissiveRadiance *= 1. - sn * .8;`});return{G:n,mat:o,kristallMat:h,streu:(d,p,m,{mat:_=o,schatten:b=!0,versenk:f=0}={})=>{let S=n[d];if(!S)throw new Error("Umweltteil fehlt: "+d);let w=new mi(S,_,m.length),x=new ke,y=new Rt,v=new Hn,g=new B,M=new B(0,1,0),T=new Rt;return m.forEach(([R,I,D={}],P)=>{let F=D.s??1;y.setFromEuler(v.set(D.nx||0,D.w||0,D.nz||0)),D.an&&(T.setFromUnitVectors(M,p.normal(R,I,g,.2)),y.premultiply(T)),x.compose(new B(R,(D.y??p.h(R,I))-f*F,I),y,new B(F,F*(D.sy??1),F)),w.setMatrixAt(P,x)}),w.castShadow=b,w.receiveShadow=!0,w.computeBoundingSphere(),w.name=d,/^(kies|brocken)/.test(d)?S.setDrawRange(...S.userData.lod.voll):Fh(w,S),w},stein:i,haft:s,wandF:r,kf:l}}var fr=class{constructor(e,{max:t=1400,lichter:n=6}={}){this.max=t,this.p=[],this.szene=e,this.wind=new B(.18,0,-.1),this.staubF=[.42,.32,.22],this.zz=Math.random,this.beben=0,this.menge=1;let i=this.g=new ra;i.setAttribute("position",new qe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]),this.a={};for(let r of["iP","iQ","iF","iD"]){let o=this.a[r]=new gn(new Float32Array(t*4),4);o.setUsage(zl),i.setAttribute(r,o)}this.u={uPx:{value:1e3},...at,tLi:{value:null},tGl:{value:null},uSonF:{value:new ce},uUm:{value:new ce},uSoV:{value:new B},uDunst:{value:1}};let s=new Ht({uniforms:this.u,transparent:!0,depthWrite:!1,side:hn,toneMapped:!1,blending:ts,blendSrc:is,blendDst:Oi,blendEquation:Si,blendSrcAlpha:ns,blendDstAlpha:Oi,vertexShader:`
        uniform float uPx; attribute vec4 iP, iQ, iF, iD; varying float vD; varying vec2 vU; varying vec4 vQ, vF; varying vec3 vW; varying float vB, vS; varying vec2 vR;
        void main() {
          vD = 1.; vS = iP.w; vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), o = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); vec3 w; vU = position.xy; float s = iP.w; vB = iD.w; vR = vec2(1., 0.);
          if (iF.w > .5 && iF.w < 1.5 || iF.w > 3.5) { vec3 v = normalize(cameraPosition - iP.xyz); vec3 q = normalize(cross(iD.xyz, v)); float px = length(cameraPosition - iP.xyz) / (projectionMatrix[1][1] * uPx) * 1.5; vD = min(1., s / px * 1.3); s = max(s, px); w = iP.xyz + iD.xyz * (position.x * .5) + q * position.y * s; }
          else { float c = cos(iQ.x), t = sin(iQ.x); vR = vec2(c, t); vec2 p = mat2(c, t, -t, c) * (position.xy + vec2(0., iF.w < .5 ? iD.x : 0.)); /* iD.x = Fu\xDFpunkt der S\xE4ule */ w = iP.xyz + (r * p.x + o * p.y) * s; if (iF.w > 1.5) w += normalize(cameraPosition - iP.xyz) * s * (iF.w > 2.5 ? 1.02 : .8); }
          vW = w; vQ = iQ; vF = iF; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.);
        }`,fragmentShader:`
        varying float vD; varying vec2 vU; varying vec4 vQ, vF; varying vec3 vW; varying float vB, vS; varying vec2 vR; uniform sampler2D tLi, tGl; uniform vec3 uSonF, uUm, uSoV;
        ${rh}
        vec4 bild(sampler2D t, float f, vec2 u) { vec2 z = vec2(mod(f, 8.), floor(f / 8.)); return texture2D(t, (z + clamp(vec2(u.x, 1. - u.y), .006, .994)) / 8.); }
        vec3 glut(float t) { return vec3(1., .22, .03) * smoothstep(.02, .45, t) * 1.5 + vec3(1.2, .55, .12) * smoothstep(.35, .85, t) * 1.9 + vec3(1., .72, .36) * smoothstep(.80, 1.25, t) * 3.2; }
        void main() {
          float a = vQ.z, art = vF.w; vec3 c = vec3(0.); float al = 0.;
          if (art < .5) {
            vec2 u = vU * .5 + .5; float f = clamp(vQ.y, 0., 62.98), fi = floor(f), ft = f - fi; vec4 li = mix(bild(tLi, fi, u), bild(tLi, fi + 1., u), ft); vec2 gl = mix(bild(tGl, fi, u).rg, bild(tGl, fi + 1., u).rg, ft);
            float grund = smoothstep(-.02, .06 + .42 * vS, vW.y - vB); al = gl.r * a * grund; vec2 sv = vec2(uSoV.x * vR.x + uSoV.y * vR.y, -uSoV.x * vR.y + uSoV.y * vR.x);
            float L = li.r * max(sv.x, 0.) + li.g * max(-sv.x, 0.) + li.b * max(sv.y * .8 + .3, 0.); float A = li.r * .3 + li.g * .3 + li.b * .4;
            c = vF.rgb * (uSonF * L * 1.7 * wolkenLicht(vW) + uUm * (A * .85 + .25)); c = nebel(c, vW) * al; if (vQ.w > .001) c += glut(gl.g * vQ.w * (.42 + 1.0 * A)) * a * grund;
            if (al < .004 && vQ.w < .001) discard;
          } else if (art < 1.5) { float q = 1. - abs(vU.y), k = smoothstep(-1., .7, vU.x) * smoothstep(1., .85, vU.x); c = vF.rgb * (pow(q, 3.) + smoothstep(.55, 1., q) * 2.) * k * a; }
          else if (art < 2.5) { float r = length(vU), w = atan(vU.y, vU.x); float z = .55 + .45 * abs(sin(w * 2.5 + vQ.y)) * abs(sin(w * 1.5 + vQ.y * 3.)); float k = pow(clamp(1. - r / z, 0., 1.), 1.6); c = (vF.rgb * k * 3. + vec3(1.) * pow(clamp(1. - r * 2.2, 0., 1.), 2.) * 5.) * a; }
          else if (art < 3.5) { float r = length(vU); c = vF.rgb * (exp(-r * r * 5.) - .0067) * a; if (r > 1.) discard; }
          else { float q = abs(vU.y); float fl = .8 + .2 * sin(vU.x * 40. - uZeit * 60.); c = (vF.rgb * exp(-q * q * 9.) * 1.6 * fl + mix(vF.rgb, vec3(1.), .18) * smoothstep(.34, .08, q) * 2.6) * a * smoothstep(1., .985, abs(vU.x)); }
          gl_FragColor = vec4(c * vD, al);
        }`});this.mesh=new lt(i,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,e.add(this.mesh),this.L=Array.from({length:n},()=>{let r=new sa(16777215,0,9,1.8);return r.userData={t:1,d:1,k:0},e.add(r),r}),this.feuer=[]}async lade(e){let[t,n]=await Promise.all([Hi(e+"rauch-licht.avif"),Hi(e+"rauch-glut.avif")]);this.u.tLi.value=t,this.u.tGl.value=n}neu(e){this.p.length<this.max&&this.p.push({t:0,d:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:.2,s1:.2,rot:0,dr:0,f:0,f1:0,a:1,ein:.08,glut:0,r:1,g:1,b:1,art:0,bo:-99,zug:0,schwer:0,lx:0,ly:0,lz:0,wind:0,...e})}licht(e,t,n,i,s,r){let o=this.L[0];for(let c of this.L)c.userData.k*(1-c.userData.t/c.userData.d)<o.userData.k*(1-o.userData.t/o.userData.d)&&(o=c);o.position.set(e,t,n),o.color.setRGB(...i),o.userData={t:0,d:r,k:s}}explosion(e,t,n,i=1,{boden:s=t,staub:r=!0,farbe:o}={}){let c=this.zz,l=(c()-.5)*.5,h=(c()<.5,0);this.neu({x:e,y:t+i*.1,z:n,lx:.66,s:i*1.25,s1:i*1.45,vy:.1*i,d:2.3*i**.3,rot:l*.5,f:4,f1:56,glut:1.35,a:1,ein:.01,r:.3,g:.27,b:.24,bo:s,wind:.5});for(let u of[-1,1])this.neu({x:e+u*(.12+c()*.1)*i,y:t+i*.08,z:n-u*.15*i,lx:.62,s:i*(.75+c()*.3),s1:i*1.05,d:1.3+c()*.4,rot:-u*(.45+c()*.35),f:5+c()*5,f1:50,glut:1.2,a:.9,ein:.01,r:.22,g:.2,b:.18,bo:s,wind:.5});if(r)for(let u=0;u<9*this.menge;u++){let d=u/9*6.28+c(),p=(1.1+c()*.9)*i;this.neu({x:e+Math.cos(d)*.2*i,y:t+.1*i,z:n+Math.sin(d)*.2*i,vx:Math.cos(d)*p,vz:Math.sin(d)*p,vy:.12,zug:2.6,s:i*.22,s1:i*(.65+c()*.35),d:1.5+c(),rot:c()*6,f:22,f1:60,a:.55,ein:.05,r:this.staubF[0],g:this.staubF[1],b:this.staubF[2],bo:s,wind:1})}this.neu({x:e,y:t+.25*i,z:n,art:2,s:i*1.5,s1:i*1.9,d:.11,f:c()*9,f1:0,r:1,g:.62,b:.28,a:2.2,ein:.001}),this.neu({x:e,y:t+.2*i,z:n,art:3,s:i*2.3,s1:i*2.8,d:.5,r:1,g:.42,b:.12,a:.8,ein:.01}),this.funken(e,t+.15*i,n,34*i,4.4*i,[1,.55,.18],s);for(let u=0;u<9*this.menge;u++){let d=c()*6.28,p=.6+c(),m=(2+c()*2)*i;this.neu({x:e,y:t+.1,z:n,art:0,vx:Math.cos(d)*m*.7,vz:Math.sin(d)*m*.7,vy:m*p,schwer:7,s:.05*i,s1:.15*i,d:.9+c()*.4,f:8,f1:40,glut:.8,a:.85,rot:c()*6,r:.15,g:.13,b:.12,bo:-99,spur:1})}this.licht(e,t+.7*i,n,o||[1,.5,.18],26*i*i,.85),this.beben=Math.max(this.beben,.5*i)}funken(e,t,n,i,s,r,o=-99){let c=this.zz;for(let l=0;l<i*this.menge;l++){let h=c()*6.28,u=c()*1.4,d=s*(.35+c()*.8);this.neu({x:e,y:t,z:n,art:1,vx:Math.cos(h)*d*Math.cos(u),vz:Math.sin(h)*d*Math.cos(u),vy:Math.sin(u)*d,schwer:7,zug:.7,s:.012,s1:.006,d:.35+c()*.7,r:r[0],g:r[1],b:r[2],a:7,ein:.001,spur:1,bod:o,lang:.035})}}schuss(e,t,n=1,i=1){let s=this.zz;this.neu({x:e.x+t.x*.12*n,y:e.y+t.y*.12*n,z:e.z+t.z*.12*n,art:2,s:.34*n,s1:.42*n,d:.075,f:s()*9,r:1,g:.6,b:.25,a:2.4,ein:.001}),this.neu({x:e.x+t.x*.22*n,y:e.y+t.y*.22*n,z:e.z+t.z*.22*n,art:1,lx:t.x*.75*n,ly:t.y*.75*n,lz:t.z*.75*n,s:.09*n,s1:.05*n,d:.07,r:1,g:.58,b:.22,a:9,ein:.001});for(let r=0;r<5*i*this.menge;r++){let o=.5+s()*1.6;this.neu({x:e.x,y:e.y,z:e.z,vx:t.x*o+(s()-.5)*.3,vy:t.y*o+.1+s()*.15,vz:t.z*o+(s()-.5)*.3,zug:2.5,s:.07*n,s1:(.22+s()*.2)*n,d:.8+s()*.9,rot:s()*6,f:24,f1:62,a:.45,ein:.03,r:.62,g:.6,b:.57,wind:1})}this.licht(e.x+t.x*.3,e.y+.1,e.z+t.z*.3,[1,.58,.24],6*n,.13)}geschoss(e,t,n,i,s,r,o){let c=t.clone().sub(e),l=c.length();c.multiplyScalar(1/l),this.neu({x:e.x,y:e.y,z:e.z,vx:c.x*n,vy:c.y*n,vz:c.z*n,art:1,lx:c.x*r,ly:c.y*r,lz:c.z*r,s,s1:s,d:l/n,r:i[0],g:i[1],b:i[2],a:8,ein:.001,voll:1,fertig:o})}strahl(e,t,n,i,s){let r=t.clone().sub(e);this.neu({x:(e.x+t.x)/2,y:(e.y+t.y)/2,z:(e.z+t.z)/2,lx:r.x,ly:r.y,lz:r.z,art:4,s:i,s1:i*.5,d:s,r:n[0],g:n[1],b:n[2],a:2.4,ein:.001});for(let[o,c]of[[e,1],[t,1.6]])this.neu({x:o.x,y:o.y,z:o.z,art:3,s:i*5*c,s1:i*3*c,d:s*1.2,r:n[0],g:n[1],b:n[2],a:2.2,ein:.001});this.licht(t.x,t.y+.15,t.z,n,9*i/.05,s*1.4)}staub(e,t,n,i,s,r,o=1){let c=this.zz;this.neu({x:e+(c()-.5)*.12,y:t+.05,z:n+(c()-.5)*.12,vx:i+(c()-.5)*.16,vz:s+(c()-.5)*.16,vy:.06+c()*.08,zug:1.1,s:r*.28,s1:r*(.8+c()*.5),d:1.5+c()*1.3,rot:c()*6,f:26,f1:62,a:.25*o,ein:.12,r:this.staubF[0],g:this.staubF[1],b:this.staubF[2],bo:t-.02,wind:.8})}brand(e,t,n,i=1,s=.09,r=1){this.feuer.push({x:e,y:t,z:n,s:i,t:0,k:s,m:r})}brandSchritt(e){let t=this.zz;for(let n of this.feuer)for(n.t-=e*this.menge;n.t<0;){n.t+=.13;let i=n.s;this.neu({x:n.x+(t()-.5)*.3*i,y:n.y+.06*i,lx:.6,z:n.z+(t()-.5)*.25*i,vy:.75*i,vx:(t()-.5)*.1,s:.22*i,s1:.34*i,d:.65+t()*.3,rot:(t()-.5)*.8,f:3+t()*4,f1:26,glut:1.1,a:.8,ein:.15,r:.1,g:.09,b:.08,wind:.6}),t()<.55*n.m&&this.neu({x:n.x+(t()-.5)*.2*i,y:n.y+.5*i,z:n.z+(t()-.5)*.2*i,vy:.62+t()*.2,s:.3*i,s1:1.35*i,d:5.5+t()*2,rot:t()*6,dr:(t()-.5)*.3,f:16,f1:61,a:.3+.3*n.m,ein:.12,r:n.k,g:n.k*.95,b:n.k*.9,wind:1.7})}}schritt(e){this.brandSchritt(e),this.beben*=Math.exp(-e*5);let t=this.wind,n=this.p,i=0;for(let s of n){if(s.t+=e,s.t>=s.d){s.fertig?.();continue}if(s.zug){let r=Math.exp(-s.zug*e);s.vx*=r,s.vy*=r,s.vz*=r}s.vy-=s.schwer*e,s.x+=(s.vx+t.x*s.wind)*e,s.y+=s.vy*e,s.z+=(s.vz+t.z*s.wind)*e,s.rot+=s.dr*e,s.bod>-90&&s.y<s.bod+.01&&s.vy<0&&(s.y=s.bod+.01,s.vy*=-.32,s.vx*=.6,s.vz*=.6),n[i++]=s}n.length=i;for(let s of this.L){let r=s.userData;r.t+=e,s.intensity=r.t<r.d?r.k*(1-r.t/r.d)**1.8:0}}zeige(e){let t=this.p,n=e.position,{iP:i,iQ:s,iF:r,iD:o}=this.a;for(let l of t)l.e=(l.x-n.x)**2+(l.y-n.y)**2+(l.z-n.z)**2-(l.art?3:0);t.sort((l,h)=>h.e-l.e);let c=0;for(let l of t){let h=l.t/l.d,u=c*4,d=Math.min(1,h/l.ein),p=l.art===0?l.s+(l.s1-l.s)*(1-(1-h)**2.2):l.s+(l.s1-l.s)*h;i.array[u]=l.x,i.array[u+1]=l.y,i.array[u+2]=l.z,i.array[u+3]=p,s.array[u]=l.rot,s.array[u+1]=l.f+(l.f1-l.f)*(l.f1?h:0),s.array[u+2]=l.a*(l.voll?1:d*(l.art===0?Math.min(1,(1-h)*2.2):1-h)),s.array[u+3]=l.glut,r.array[u]=l.r,r.array[u+1]=l.g,r.array[u+2]=l.b,r.array[u+3]=l.art,l.spur&&l.art===1?(o.array[u]=l.vx*l.lang,o.array[u+1]=l.vy*l.lang,o.array[u+2]=l.vz*l.lang):(o.array[u]=l.lx,o.array[u+1]=l.ly,o.array[u+2]=l.lz),o.array[u+3]=l.bo,c++}this.g.instanceCount=c;for(let l of Object.values(this.a))l.clearUpdateRanges(),l.addUpdateRange(0,c*4),l.needsUpdate=!0;this.u.uSoV.value.copy(at.uSonneR.value).transformDirection(e.matrixWorldInverse)}};var Rf=`
attribute float aTeil; attribute vec3 aLauf; uniform highp sampler2D tKn; uniform int uNb; varying vec4 vZu, vTf;
mat4 knochen() { int r = gl_InstanceID, b = int(aTeil + .5) * 3; vec4 a = texelFetch(tKn, ivec2(b, r), 0), c = texelFetch(tKn, ivec2(b + 1, r), 0), d = texelFetch(tKn, ivec2(b + 2, r), 0); vZu = texelFetch(tKn, ivec2(uNb * 3, r), 0); vTf = texelFetch(tKn, ivec2(uNb * 3 + 1, r), 0);
  return mat4(a.x, c.x, d.x, 0., a.y, c.y, d.y, 0., a.z, c.z, d.z, 0., a.w, c.w, d.w, 1.); }
`,If=`#include <begin_vertex>
 { mat4 kM = knochen(); transformed = (kM * vec4(position + aLauf * vZu.w, 1.)).xyz; }`,nv="float raster(vec2 p) { p = floor(p); return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }";async function Nf(a,e,{gross:t=1024,glut:n=3.4,schnee:i=.22}={}){let s=x=>`${e}${a}-${x}.avif`,[r,o,c,l,h]=await Promise.all([Mf.loadAsync(`${e}${a}.glb`),Hi(s("farbe"),!0,t),Hi(s("orm"),!1,1024),Hi(s("normal"),!1,t),Hi(s("fx"),!1,1024)]),{G:u,T:d,spitze:p}=await Sf(r.scene),m=u.attributes.position.count,_=new Float32Array(m),b=u.attributes.skinIndex.array;for(let x=0;x<m;x++)_[x]=b[x*4];let f=new Float32Array(m*3),S=0;if(u.morphAttributes.position){let x=0,y=0,v=-9,g=0;for(let M of u.morphAttributes.position)for(let T=0;T<m;T++){let R=M.getX(T),I=M.getY(T),D=M.getZ(T),P=Math.hypot(R,I,D);P<1e-5||(f[T*3]+=R,f[T*3+1]+=I,f[T*3+2]+=D,x+=P,y++,Cf(u,T)>v&&(v=Cf(u,T),g=R))}S=y?x/y*Math.sign(g):0}let w=u.boundingBox;return{name:a,G:u,T:d,spitze:p,kette:S,welt:Object.fromEntries(d.map(x=>[x.name,x.welt])),nr:Object.fromEntries(d.map((x,y)=>[x.name,y])),teil:_,lauf:f,tex:{farbe:o,orm:c,normal:l,fx:h},glut:n,schnee:i,teamK:w.max.y<.75&&w.max.x-w.min.x<.5?.72:1,hoch:w.max.y,kasten:w}}var Cf=(a,e)=>a.attributes.position.getY(e),fa=class{constructor(e,t,n=48){this.typ=t,this.nb=t.T.length;let i=this.g=new ra,s=t.G;for(let d of["position","normal","uv"])i.setAttribute(d,s.attributes[d]);i.setAttribute("aTeil",new qe(t.teil,1)),i.setAttribute("aLauf",new qe(t.lauf,3)),i.setIndex(s.index),this.L=s.userData.lod,i.setDrawRange(...this.L.mittel),this.u={tKn:{value:null},uNb:{value:this.nb}},this.groesse(n);let r=t.tex,o={...this.u,tFx:{value:r.fx},uGlut:{value:t.glut},uHaft:{value:t.schnee},uTeamK:{value:t.teamK??1}};this.u=o;let c=Ai(new rn({map:r.farbe,normalMap:r.normal,roughnessMap:r.orm,metalnessMap:r.orm,aoMap:r.orm,normalScale:new Le(1,-1),roughness:1,metalness:1}),{key:"schar",uniforms:o,vkopf:Rf,kopf:`uniform sampler2D tFx; uniform float uGlut, uHaft, uTeamK; varying vec4 vZu, vTf; float schneeAn = 0.; ${nv}`,haut:`
        if (vZu.y < 1. && vZu.y <= raster(gl_FragCoord.xy)) discard; if (vWP.y > vZu.z) discard;
        vec3 fxv = texture2D(tFx, vMapUv, uStil.x).rgb; float schmutz = fxv.b, tot = step(vTf.a, -.5), leucht = max(vTf.a, 0.); float schneeHaft = uHaft * (1. - fxv.g);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(vTf.rgb, vTf.rgb * uStil.y, uStil.y - 1.), fxv.r * uTeamK);
        totalEmissiveRadiance += diffuseColor.rgb * fxv.g * uGlut * leucht; diffuseColor.rgb *= 1. - fxv.g * .9;
        ${cr}
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.022, .018, .016) + diffuseColor.rgb * .10, tot); roughnessFactor = mix(roughnessFactor, .95, tot * .8);
        diffuseColor.rgb = mix(diffuseColor.rgb, pow(diffuseColor.rgb, vec3(.93)) * 1.06, uStil.z * (1. - tot)); { float gr = dot(diffuseColor.rgb, vec3(.3, .6, .1)); diffuseColor.rgb = max(mix(vec3(gr), diffuseColor.rgb, 1. + .35 * uStil.z), 0.); }
        roughnessFactor = max(roughnessFactor, .40 - uWetter.y * .16); float kante = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.);
        totalEmissiveRadiance += uRand * kante * (.4 + .6 * clamp(nW.y + .4, 0., 1.)) * (diffuseColor.rgb * .7 + .3);
        totalEmissiveRadiance += uStil.z * (1. - tot) * (diffuseColor.rgb * .10 + mix(vec3(.5), vTf.rgb * 2.4 + .08, .75) * kante * .38 * clamp(nW.y + .5, 0., 1.));
        totalEmissiveRadiance += vec3(1.5, .9, .5) * vZu.x * (.25 + kante); if (vZu.z < 90.) totalEmissiveRadiance += vec3(.25, 1.6, 2.2) * smoothstep(.10, .0, vZu.z - vWP.y);`}),l=c.onBeforeCompile;c.onBeforeCompile=(d,p)=>{l(d,p),d.vertexShader=d.vertexShader.replace("vON = objectNormal;","{ mat4 kN = knochen(); objectNormal = normalize(mat3(kN) * objectNormal); } vON = objectNormal;").replace("#include <begin_vertex>",If)};let h=new Ka;h.onBeforeCompile=d=>{Object.assign(d.uniforms,o),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
${Rf} varying float vHo;`).replace("#include <begin_vertex>",If+" vHo = transformed.y;"),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vZu, vTf; varying float vHo;`).replace(/void main\(\) \{/,"void main() { if (vHo > vZu.z || vZu.y < .45) discard;")},h.customProgramCacheKey=()=>"scharTief";let u=this.m=new lt(i,c);u.customDepthMaterial=h,u.castShadow=u.receiveShadow=!0,u.frustumCulled=!1,u.visible=!1,u.name="schar",u.onBeforeRender=()=>{let d=this.fein?this.L.voll:this.L.mittel;i.setDrawRange(d[0],d[1])},u.onBeforeShadow=()=>i.setDrawRange(this.L.schatten[0],this.L.schatten[1]),this.n=0,e.add(u)}groesse(e){this.max=e,this.w=this.nb*3+2,this.d=new Float32Array(this.w*e*4),this.tx?.dispose();let t=this.tx=new It(this.d,this.w,e,Gt,Kt);t.minFilter=t.magFilter=ct,t.generateMipmaps=!1,t.needsUpdate=!0,this.u.tKn.value=t}leer(){this.n=0}dazu(e){if(this.n>=this.max){let o=this.d;this.groesse(this.max*2),this.d.set(o)}let t=this.d,n=this.n++*this.w*4,i=e.kn,s=this.typ.T;for(let o=0;o<i.length;o++){let c=i[o].matrixWorld.elements,l=s[o].welt;for(let h=0;h<3;h++){let u=c[h],d=c[4+h],p=c[8+h];t[n++]=u,t[n++]=d,t[n++]=p,t[n++]=c[12+h]-u*l.x-d*l.y-p*l.z}}let r=e.zu;for(let o=0;o<8;o++)t[n++]=r[o]}fertig(){this.g.instanceCount=this.n,this.m.visible=this.n>0,this.n&&(this.tx.needsUpdate=!0)}weg(){this.m.removeFromParent(),this.tx.dispose(),this.m.material.dispose(),this.m.customDepthMaterial.dispose(),this.g.dispose()}},Gi=class{constructor(e){this.typ=e;let t=this.g=new vt,n=e.T;this.t={},this.zu=new Float32Array([0,1,999,0,1,1,1,1]),this.kn=n.map(i=>{let s=new vt;return s.name=i.name,s}),n.forEach((i,s)=>{let r=i.eltern,o=this.kn[s];o.position.copy(i.welt),r>=0&&o.position.sub(n[r].welt),(r>=0?this.kn[r]:t).add(o),this.t[i.name]=o,o.userData.ruhe=o.position.clone()})}farbe(e){this.zu[4]=e.r,this.zu[5]=e.g,this.zu[6]=e.b}spitze(e,t=new B){let n=this.t[e],i=this.typ;return t.copy(i.spitze[e]).sub(i.welt[e]).applyMatrix4(n.matrixWorld)}};var wc=Math.SQRT1_2,et=dr,xe=(a,e)=>[et+(a-e)*wc,et+(-a-e)*wc],we=(a,e,t,n,i={})=>{let[s,r]=xe(e,t);return{typ:a,x:s,z:r,w:n*Math.PI/180,...i}},be=(a,e,t,n=0,i=1,s={})=>[a,...xe(e,t),{w:n*Math.PI/180,s:i,...s}],pr=(a,e,t)=>(t=Math.min(1,Math.max(0,(t-a)/(e-a))),t*t*(3-2*t)),Pf=(a,e)=>-(a-et+(e-et))*wc,Lf=(a,e)=>(a-et-(e-et))*wc,xn=a=>a.map(([e,t])=>xe(e,t)),mr=[{name:"Realistisch",kamera:{ziel:xe(.1,.2),hoehe:47,fov:27,weit:25.5,min:9,max:36},licht:{az:205,el:25,farbe:[1,.68,.42],k:6,radius:15,weich:2.4},himmel:{oben:[.13,.22,.42],horizont:[.8,.46,.25],boden:[.15,.095,.055],sonne:[3.2,1.5,.62],wolke:[.46,.36,.33],p:[.45,1,.5,0]},um:1.15,nebel:[.0075,.3,0,40],nebelF:[.36,.245,.17],nebelS:[1.05,.55,.26],wolken:[.026,.42,1],loch:[0,0,1,0],wetter:[0,0,.4],staubF:[.27,.175,.105],stil:[-.35,1],rand:[0,0,0],bild:{bloom:.055,bel:1.05,vig:.5,scharf:.55,satt:1.05,kontrast:1.1,gamma:1.05,korn:.014,schatten:[.95,.99,1.07],licht:[1.045,1,.945],schwelle:2,ao:2.9},fx:{sonne:[3.4,2,1.05],um:[.3,.27,.27],staub:[.46,.325,.21],staubk:1,wind:[.16,-.12]},stein:[1.15,.92,.74],wand:[1,.9,.76],glut:5,weste:1,plan:{hoehe(a,e){let t=Pf(a,e),n=Lf(a,e),i=Ft(a*.16+3,e*.16+9,4),s=(Ft(a*.075,e*.075,3)-.5)*1.7+(i-.5)*.5+(Ft(a*.9,e*.9,3)-.5)*.07,r=t-8.6-(Ft(n*.16+40,3,4)-.5)*7-Math.max(0,-n-5)*.1;s+=1.9*pr(0,.95,r)*(.7+i*.6)+1.3*pr(2.5,3.6,r+(i-.5)*3);let o=-t-6.6+(Ft(n*.2+11,7,4)-.5)*4-Math.max(0,n-1)*.55-Math.max(0,-n-6.5)*.4;return s-=1.15*pr(0,1.1,o),s},eben:[[...xe(-4.7,3),2,1.8],[...xe(-8.8,1.3),1.4,1.4],[...xe(-2,-.4),.9,1],[...xe(-1,5.6),.9,1]],krater:[[...xe(1.4,.9),.62],[...xe(3.3,-2),.5],[...xe(.4,-3.7),.42],[...xe(5,4),.7],[...xe(2.7,3.2),.38],[...xe(-3.6,-3.6),.4]],strassen:[{p:xn([[-26,-8.2],[-14,-4.6],[-7,-2.1],[0,-.9],[7,.8],[14,3.4],[28,7.5]]),b:1.7},{p:xn([[-4.8,1],[-4.9,-.6],[-5.6,-1.8]]),b:1}],platten:[[...xe(-4.7,3),4.3,4.3],[...xe(-8.8,1.3),3,3],[...xe(-2,-.4),1.5,1.5],[...xe(-1,5.6),1.5,1.5],[...xe(-6.9,2.1),1.6,3]],geroell:[[...xe(6.4,-3.6),2.6,.9],[...xe(8.2,5.4),3],[...xe(3.4,6.6),2.6],[...xe(-9,-4.5),2.4,.8],[...xe(0,8),3.4,.9],[...xe(-6,9),4,.9],[...xe(9,9),4,.9],[...xe(-3,-7),3,.7]],russ:[[...xe(4.6,-.5),.9,.8],[...xe(-6.6,-3.9),.7,.6]],spuren:[{p:xn([[-9,-3.4],[-5,-2.7],[-2.6,-2.4],[.3,-2],[2.6,-1.4]]),b:.13,w:.42},{p:xn([[-6.5,-4.6],[-3,-4.4],[0,-4.6],[2.4,-4]]),b:.13,w:.42},{p:xn([[-3.4,1],[-2.2,1.5],[0,1.6],[2,2]]),b:.13,w:.42},{p:xn([[-1,-6.5],[2,-5.6],[5,-5],[8,-4.4]]),b:.16,w:.56,st:.9},{p:xn([[-12,-5.6],[-7,-3.5],[-3,-3.2],[1,-3],[4,-3.4],[6,-4.2]]),b:.16,w:.56,st:.6}],boden:{basis:"erde",zweit:"geroell",deck:"erde",deckMenge:.58,ton:[1,.9,.78],ton2:[1.05,.86,.7],ton3:[.88,.85,.82]},einheiten:[we("hq",-4.7,3,0),we("kraftwerk",-8.8,1.3,0),we("turm",-2,-.4,0),we("turm",-1,5.6,0),we("panzer",.2,-2,38,{ph:7.2,weg:1.8}),we("panzer",-1.9,-2.9,20,{ph:5.6,weg:1.5}),we("panzer",-.6,1.7,40,{ph:12,weg:1.7}),we("panzer",-4.6,-4.7,30,{ph:7.8,weg:2.6}),we("ernter",4.7,-4.6,48,{ph:1.5,weg:1.9}),we("soldat",.2,.1,45,{s:1.25,knie:1}),we("soldat",-.25,.5,40,{s:1.25}),we("soldat",1.35,-1.1,50,{s:1.25,ph:3,weg:1.4}),we("soldat",-.5,-.75,40,{s:1.25,knie:1}),we("soldat",-1,-1.35,40,{s:1.25,ph:6,weg:1.2}),we("soldat",1.2,-2.9,50,{s:1.25}),we("soldat",1.55,-3.25,45,{s:1.25,knie:1}),we("soldat",.9,2.5,30,{s:1.25,ph:8,weg:1.2}),we("titan",5.6,2,215,{weg:1.8,ph:3}),we("laeufer",3.9,.5,225,{s:1.25,weg:1.3,ph:1}),we("laeufer",4.6,-.9,215,{s:1.25,weg:.9,ph:7}),we("laeufer",3.6,3.7,230,{s:1.25,weg:1.4,ph:11}),we("laeufer",7.4,.3,220,{s:1.25,weg:1.5,ph:5}),we("drohne",3.1,2.4,225,{h:1.75,ph:0}),we("drohne",6.6,-1.6,215,{h:1.6,ph:2.6})],kristalle:{mitte:[7.6,-4.6],n:17,r:2.3,s:1.5},feld:[[...xe(2.4,.3),1.8],[...xe(1.2,-4.1),1.6],[...xe(2.4,2.6),1.6],[...xe(6.6,3.8),1.4]],braende:[[...xe(-7.6,-1.5),.62,.26,.25],[...xe(8.3,6),1.1,.3,.8]],rauchF:.11,ruinen:[be("ruine0",7.9,6.2,0),be("ruine1",2.6,7.3,0),be("mauer0",1.9,.2,60),be("mauer0",-6.8,-3.4,25),be("mauer0",9.6,2.2,100),be("schutt0",4.7,6,40),be("ruine0",-9.6,-4.6,90,.92)],deko:[be("wrack",3,-1.2,70,1),be("wrack",-7.6,-1.5,160,1),be("laterne",-5.6,-.9,135),be("laterne",.9,.7,130),be("laterne",6.2,2.4,-40),be("baum",-2.8,7.4,30,1),be("baum",9.2,-1.6,80,.85),be("baum",-10.4,-1.6,120,.9),be("baum",.9,-5.8,200,.75),...[0,1,2].map(a=>be("sperre",-2.3+a*.83,-1.62+a*.05,45+a*7)),be("sperre",2.9,1.5,70),be("sperre",3.2,2.1,100)],gross:[be("fels0",-1.6,7.7,20,.8),be("fels1",5.8,8,80,.9),be("fels2",-9.8,5.4,10,.8),be("fels3",9.6,-3.4,50,.55),be("fels0",7.9,-5.6,120,.42),be("fels1",4.2,-6.4,220,.5),be("fels2",-7.9,-6.2,20,.55),be("fels3",.3,7.4,130,.5)],klein:{kies:6e3,felsen:420,brocken:650,felsS:.2}}},{name:"Filmisch",kamera:{ziel:xe(.35,.4),hoehe:31,fov:36,weit:13.6,min:6,max:22},licht:{az:118,el:36,farbe:[1,.86,.64],k:7.4,radius:13,weich:4.2},himmel:{oben:[.16,.26,.42],horizont:[.58,.7,.86],boden:[.09,.09,.09],sonne:[1.9,1.75,1.45],wolke:[.5,.57,.66],p:[.72,.55,.55,.5]},um:1,nebel:[.016,.4,0,22],nebelF:[.36,.45,.56],nebelS:[1,.96,.86],wolken:[.03,.3,1],loch:[...xe(1.6,1),5.6,.72],wetter:[0,.85,.1],staubF:[.16,.145,.125],stil:[-.45,1],rand:[.03,.035,.04],bild:{bloom:.075,bel:1.22,vig:.65,scharf:.6,satt:1.12,kontrast:1.14,gamma:1.03,korn:.02,schatten:[.93,1,1.06],licht:[1.03,1,.955],schwelle:1.7,ao:3.6},fx:{sonne:[1.5,1.4,1.25],um:[.52,.56,.62],staub:[.34,.33,.32],staubk:.3,wind:[.14,-.16]},stein:[.8,.78,.76],wand:[.92,.92,.9],glut:6,plan:{hoehe(a,e){return(Ft(a*.22+1,e*.22+5,4)-.5)*.2+(Ft(a*1.1,e*1.1,3)-.5)*.05+.02},eben:[[...xe(-3.6,5),1.9,1],[...xe(-6.6,1.9),1.3,1],[...xe(-1.9,1.35),.7,.7]],krater:[[...xe(1.9,-.3),.6],[...xe(-.9,-2.9),.42],[...xe(4.7,1.9),.55],[...xe(2.8,3.4),.42]],strassen:[{p:[[et,-30],[et,90]],b:3},{p:[[-30,et-.6],[90,et-.6]],b:3},{p:[[et-11,-30],[et-11,90]],b:2.4},{p:[[-30,et-11],[90,et-11]],b:2.4}],platten:[[et-5.6,et-6.2,7.8,8],[et+6,et-6.2,8.6,8],[et-5.6,et+5.6,7.8,9],[et+6,et+5.6,8.6,9],[et-17,et-6,8,8],[et-6,et-17,8,8],[et-17,et-17,8,8],[et+6,et-17,8,8],[et-17,et+6,8,8]],zebra:[[et,et-2.6,2.6,.55],[et-2,et-.6,.55,2.6]],geroell:[[...xe(5,3.6),2,.9],[...xe(-.6,4.6),1.6,.8],[...xe(4,-2.8),1.6,.8],[...xe(-4.4,-1.7),1.5,.8],[...xe(7.5,1),2.2,.9],[...xe(1.6,6.4),2.2,.9]],russ:[[...xe(3.6,.2),.9,.8],[...xe(.4,3),.8,.6]],spuren:[{p:xn([[-6,-1.2],[-3,-.8],[0,-.6],[3,.3],[6,1.6]]),b:.13,w:.42,st:.5}],boden:{basis:"schlamm",zweit:"geroell",deck:"schlamm",deckMenge:.1,ton:[.62,.64,.68],ton3:[.4,.45,.53],ton4:[.6,.64,.7],pfuetzen:[1,.455,.02,0]},einheiten:[we("hq",-3.6,5,0),we("kraftwerk",-6.6,1.9,0),we("turm",-1.9,1.35,0),we("panzer",-.55,-1.35,22,{ph:7,weg:1.4}),we("panzer",-2.7,-.55,42,{ph:6,weg:1.5}),we("panzer",.5,2.35,38,{ph:10,weg:1.4}),we("ernter",-4.6,-2.3,40,{ph:4,weg:1.6}),we("soldat",.7,-.55,42,{s:1.08,knie:1}),we("soldat",.3,.15,45,{s:1.08}),we("soldat",-.1,.62,40,{s:1.08,ph:2,weg:1}),we("soldat",-1.5,-2.2,35,{s:1.08,ph:5,weg:1.1}),we("soldat",1.05,-2.05,50,{s:1.08,knie:1}),we("soldat",.75,-2.45,50,{s:1.08}),we("soldat",-1,.1,40,{s:1.08,ph:9,weg:1.1}),we("soldat",1.5,1.6,40,{s:1.08,knie:1}),we("titan",4.25,1.7,220,{weg:1.2,ph:3}),we("laeufer",3,-.2,215,{s:1.08,weg:.9,ph:1}),we("laeufer",3.7,-1.3,210,{s:1.08,weg:.9,ph:6}),we("laeufer",3,3.6,230,{s:1.08,weg:1,ph:10}),we("laeufer",5.7,-.3,215,{s:1.08,weg:1,ph:4}),we("drohne",2.6,1.9,220,{h:1.65,ph:0,r:.6}),we("drohne",5,-.9,215,{h:1.45,ph:2.6,r:.6})],kristalle:{mitte:[-2.9,-3.7],n:7,r:1,s:1.15},feld:[[...xe(1.9,-.3),1.2],[...xe(2.4,2.9),1.2],[...xe(5.4,3.2),1.2]],braende:[[...xe(3.55,.15),.55,.24,.15],[...xe(5.35,3.6),.95,.3,.9],[...xe(-.4,9.6),1.3,1.2,.8]],rauchF:.09,ruinen:[be("turmruine0",6.4,5.4,0),be("turmruine1",1.6,8,0),be("turmruine1",9.6,2.6,90),be("turmruine0",-4.4,10.4,90),be("ruine1",8.4,-.4,0),be("ruine0",3.9,5.9,0),be("ruine1",-8.8,5.6,0),be("turmruine0",9.4,9.4,180),be("turmruine1",4.6,12,0),be("ruine1",-.7,11.2,0),be("turmruine1",-9.5,9.6,0),be("mauer0",4.9,-2.4,45),be("mauer0",1.5,1.35,60,.9),be("schutt0",4.9,3.7,0,1.2),be("schutt0",-.6,4.4,50),be("schutt0",6.5,.9,90),be("schutt0",2.2,5.6,10),be("ruine0",-8.6,-1.6,90)],deko:[be("wrack",3.55,.15,60,1),be("wrack",2,-2.6,20,1),be("wrack",-3.7,.35,140,1),be("wrack",1.9,4.6,200,1),be("laterne",1.05,-.95,45),be("laterne",-1.6,3,225),be("laterne",6.7,.9,135),be("laterne",-3.3,-1.9,0),be("laterne",2.4,5,45),be("sperre",1,-1.35,80),be("sperre",.95,-.55,100),be("sperre",1.05,.25,85),be("sperre",1.9,1.75,120),be("sperre",-2.2,-2.5,60)],gross:[],klein:{kies:5200,felsen:60,brocken:1500,felsS:.05,radius:11}}},{name:"Stilisiert",kamera:{ziel:xe(.2,.1),hoehe:43,fov:25,weit:24.5,min:9,max:34},licht:{az:205,el:33,farbe:[1,.9,.74],k:5,radius:14,weich:1.6},himmel:{oben:[.2,.44,.95],horizont:[.72,.86,1],boden:[.5,.58,.7],sonne:[2,1.7,1.25],wolke:[1,1,1],p:[.3,1,.6,0]},um:.86,nebel:[.004,.3,0,44],nebelF:[.62,.78,.98],nebelS:[1,.94,.84],wolken:[.02,.1,1],loch:[0,0,1,0],wetter:[.85,0,0],staubF:[.7,.75,.82],stil:[.9,1.75],rand:[.16,.22,.32],bild:{bloom:.06,bel:.8,vig:.22,scharf:.45,satt:1.32,kontrast:1.14,gamma:1,korn:0,schatten:[.94,.99,1.09],licht:[1.02,1,.985],schwelle:2.2,ao:2.2,umriss:.55},fx:{sonne:[2.7,2.45,2.1],um:[.55,.66,.84],staub:[.62,.69,.8],staubk:.85,wind:[.22,-.1]},stein:[.72,.8,.98],wand:[1,.98,.96],glut:7,plan:{hoehe(a,e){let t=Pf(a,e),n=Lf(a,e),i=Ft(a*.15+60,e*.15+20,4),s=(Ft(a*.085+7,e*.085,3)-.5)*1.9+(i-.5)*.35,r=t-7.4+(Ft(n*.18+9,8,4)-.5)*6-Math.max(0,3-n)*.22;s+=1.6*pr(0,1,r);let o=Math.hypot(n-6.6,t+5.2)-2.6+(i-.5)*2.4;return s-=.35*pr(1,0,o),s},eben:[[...xe(-4.7,2.9),2,1.8],[...xe(-8.4,.6),1.4,1.4],[...xe(-1.7,-.3),.9,1]],krater:[[...xe(1.8,.8),.58],[...xe(3,-2.4),.46],[...xe(.2,-3.6),.4],[...xe(5,3.9),.6]],strassen:[{p:xn([[-26,5],[-15,-1.5],[-7,-2.7],[0,-1.2],[7,1],[14,1.8],[28,9]]),b:1.6,rand:!1}],platten:[[...xe(-4.7,2.9),3.9,3.9],[...xe(-8.4,.6),2.8,2.8],[...xe(-1.7,-.3),1.4,1.4]],geroell:[[...xe(6.2,-4),2.2,.7],[...xe(6.6,5.8),2.4,.7],[...xe(-8.6,-5),2,.6]],russ:[[...xe(4.4,-.4),.8,.6]],spuren:[{p:xn([[-9,-4],[-5,-3.2],[-2.4,-2.5],[.4,-2.1],[2.6,-1.5]]),b:.13,w:.42,st:1},{p:xn([[-6.5,-5],[-3,-4.5],[0,-4.6],[2.4,-4]]),b:.13,w:.42,st:1},{p:xn([[-3,1],[-2,1.5],[0,1.7],[2,2.1]]),b:.13,w:.42,st:1},{p:xn([[-1,-6.6],[2,-5.7],[5,-5],[8,-4.6]]),b:.16,w:.56,st:1}],boden:{basis:"fels",zweit:"geroell",deck:"schnee",deckMenge:1.22,ton:[.62,.72,.95],ton2:[.6,.7,.92],ton3:[.8,.88,1]},einheiten:[we("hq",-4.7,2.9,0),we("kraftwerk",-8.4,.6,0),we("turm",-1.7,-.3,0),we("panzer",.2,-2,34,{ph:7,weg:1.8}),we("panzer",-2.2,-2.9,26,{ph:5.8,weg:1.5}),we("panzer",-.4,1.8,40,{ph:12.5,weg:1.7}),we("panzer",-4.6,-4.8,32,{ph:8,weg:2.4}),we("ernter",4.3,-4.9,42,{ph:1.5,weg:1.8}),we("soldat",.5,.1,45,{s:1.4,knie:1}),we("soldat",0,.5,40,{s:1.4}),we("soldat",1.35,-1,50,{s:1.4,ph:3,weg:1.4}),we("soldat",-.5,-.85,40,{s:1.4,knie:1}),we("soldat",-1,-1.45,40,{s:1.4,ph:6,weg:1.2}),we("soldat",1.2,-3,50,{s:1.4}),we("soldat",1.55,-3.35,45,{s:1.4,knie:1}),we("soldat",1,2.6,30,{s:1.4,ph:8,weg:1.2}),we("titan",5.4,1.8,215,{weg:1.8,ph:3}),we("laeufer",3.8,.3,225,{s:1.4,weg:1.3,ph:1}),we("laeufer",4.5,-1.1,215,{s:1.4,weg:.9,ph:7}),we("laeufer",3.4,3.6,230,{s:1.4,weg:1.4,ph:11}),we("drohne",3,2.3,225,{h:1.75,ph:0}),we("drohne",6.5,-1.7,215,{h:1.6,ph:2.6})],kristalle:{mitte:[7.4,-4.8],n:17,r:2.2,s:1.5},feld:[[...xe(2.4,.3),1.6],[...xe(1.2,-4.1),1.4],[...xe(2.4,2.6),1.4]],braende:[[...xe(3,-1.3),.55,.28,.2]],rauchF:.16,ruinen:[be("ruine0",7.2,5.7,0),be("ruine1",2.2,6.6,0),be("mauer0",1.9,.2,60),be("mauer0",-6.8,-3.9,25),be("mauer0",9.2,1.9,100)],deko:[be("wrack",3,-1.3,70),be("laterne",-5.4,-1.2,135),be("laterne",1,.5,130),be("laterne",6.4,2,-40),...[[-2.2,6.6,1.1],[-.6,7.5,.9],[-8.8,4.6,1.1],[9.2,-2,1],[8.6,3.6,1.1],[-10,-3.2,1],[-7.2,-5.9,.85],[.9,-5.9,.8],[4.6,7.4,1.2],[9.4,6.8,1]].map(([a,e,t],n)=>be("baum",a,e,n*77,t)),...[0,1,2].map(a=>be("sperre",-2.4+a*.83,-1.85+a*.05,45+a*7))],gross:[be("fels0",-3.6,7.2,20,.8),be("fels1",5.6,7.7,80,.9),be("fels2",-10.4,2.8,10,.7),be("fels3",9.4,-3.6,50,.55),be("fels0",8.4,-5.8,120,.42),be("fels1",3.6,-6.8,220,.5),be("fels2",-8.4,-6.4,20,.55),be("fels3",.4,7,130,.6)],klein:{kies:2200,felsen:200,brocken:260,felsS:.2}}}];var nt=56,gs=(a,e,t)=>(t=Math.min(1,Math.max(0,(t-a)/(e-a))),t*t*(3-2*t)),gr=(a,e)=>{let t={...a};for(let n in e)t[n]=e[n]&&typeof e[n]=="object"&&!Array.isArray(e[n])?gr(a[n]||{},e[n]):e[n];return t},[kf,iv,av]=mr,vn={oednis:gr(kf,{kamera:{hoehe:47,fov:27},wolken:[.026,.34,1],stimmung:{huebel:1,rand:3,wasser:[.035,.075,.065],baum:.5},plan:null}),stadt:gr(iv,{kamera:{hoehe:45,fov:30},licht:{az:150,el:40,k:6.2,weich:3},loch:[0,0,1,0],nebel:[.006,.3,0,46],wolken:[.03,.45,1],bild:{bel:1.3,vig:.5,ao:3.2},stimmung:{huebel:.16,rand:.15,wasser:[.02,.035,.04],baum:.15},plan:null}),winter:gr(av,{kamera:{hoehe:45,fov:26},bild:{umriss:.45},stimmung:{huebel:1.1,rand:3.4,eis:1,wasser:[.2,.42,.58],baum:1},plan:null}),schlucht:gr(kf,{name:"Schlucht",kamera:{hoehe:47,fov:27},licht:{az:228,el:38,farbe:[1,.84,.64],k:5.6,weich:1.8},himmel:{oben:[.12,.3,.46],horizont:[.86,.56,.38],boden:[.24,.1,.055],sonne:[2.8,1.9,1.1],wolke:[.62,.46,.38],p:[.34,1,.55,0]},um:1.05,nebel:[.006,.34,0,44],nebelF:[.42,.23,.155],nebelS:[1,.6,.34],wolken:[.022,.3,1],staubF:[.34,.145,.075],bild:{satt:1.14,kontrast:1.12,schatten:[.93,.97,1.1],licht:[1.05,1,.94],bel:1.02},fx:{sonne:[3.2,2.2,1.4],um:[.34,.27,.25],staub:[.56,.3,.18],staubk:1.1,wind:[.2,.1]},stein:[1.35,.66,.44],wand:[1.05,.8,.64],stimmung:{huebel:1.2,rand:6.5,grat:1.9,wasser:[.05,.03,.02],baum:.25},plan:null})};vn.oednis.boden={...mr[0].plan.boden,ton:[.98,1.08,1.12],ton2:[1,.96,.9],ton3:[.86,.92,.96]};vn.stadt.boden={...mr[1].plan.boden,pfuetzen:[1,.53,-.02,0],deckMenge:.16,ton:[.74,.75,.78]};vn.winter.boden=mr[2].plan.boden;vn.schlucht.boden={basis:"erde",zweit:"geroell",deck:"erde",deckMenge:.5,ton:[1.3,.62,.4],ton2:[1.42,.66,.42],ton3:[1,.78,.66]};vn.oednis.rauchF=.11;vn.stadt.rauchF=.09;vn.winter.rauchF=.16;vn.schlucht.rauchF=.11;vn.schlucht.glut=5;vn.schlucht.schichten=1;vn.oednis.schichten=.4;var Hh=a=>(e,t)=>{e-=.5,t-=.5;let n=Math.floor(e),i=Math.floor(t),s=e-n,r=t-i,o=(c,l)=>a(Math.max(0,Math.min(nt-1,c)),Math.max(0,Math.min(nt-1,l)));return(o(n,i)*(1-s)+o(n+1,i)*s)*(1-r)+(o(n,i+1)*(1-s)+o(n+1,i+1)*s)*r};function Df(a,e=1){let t=vn[a.karte]||vn.oednis,n=t.stimmung,i=ur(a.seed|0),s=a.karte==="stadt",r=a.karte==="winter",o=a.karte==="schlucht",c=(L,k)=>a.terr[k*nt+L],l=(L,k)=>L>=0&&k>=0&&L<nt&&k<nt&&!c(L,k)&&!a.road[k*nt+L],h=Hh((L,k)=>c(L,k)===2?1:0),u=Hh((L,k)=>c(L,k)===1?1:0),d=Hh((L,k)=>a.road[k*nt+L]?1:0),p=(L,k)=>{let N=Ft(L*.075+5,k*.075+2,3)-.5,H=Ft(L*.22+9,k*.22+4,3)-.5,z=Math.max(-.26,(N*.95+H*.28)*n.huebel);if(z*=1-.7*d(L,k),n.grat){let _e=u(L,k);_e>0&&(z+=n.grat*gs(.3,.8,_e+H*.35)*(.75+H*1.1))}else r&&(z+=.3*gs(.3,.9,u(L,k))*(1+H));let j=h(L+(Ft(L*.55+71,k*.55,3)-.5)*1.7,k+(Ft(L*.55,k*.55+37,3)-.5)*1.7);j>0&&(z+=(-1-z)*gs(.4,.95,j));let ee=Math.max(-L,0),ae=Math.max(-k,0),re=Math.max(L-nt,0),X=Math.max(k-nt,0),$=Math.max(ee,ae),se=Math.max(re,X);if($>0){let _e=d(Math.max(0,L),Math.max(0,k));z+=n.rand*gs(.6,o?4:13,$+H*3)*(.65+Ft(L*.13,k*.13+30,3)*.9)*(1-_e*.85)}return se>0&&(z+=(o?-.8:n.rand*.16)*gs(.6,12,se+H*3)*(.6+Ft(L*.13+8,k*.13,3)*.9)),z},m=[],_=s?2.25:1.9;for(let L of a.ROWS)m.push({p:[[-34,L+1],[90,L+1]],b:_,rand:s});for(let L of a.COLS)m.push({p:[[L+1,-34],[L+1,90]],b:_,rand:s});let b=[],f=[],S=[],w=[],x=[],y=[],v=[];if(s)for(let L=0;L<=a.ROWS.length;L++)for(let k=0;k<=a.COLS.length;k++){let N=L?a.ROWS[L-1]+2:-2,H=L<a.ROWS.length?a.ROWS[L]:nt+2,z=k?a.COLS[k-1]+2:-2,j=k<a.COLS.length?a.COLS[k]:nt+2,ee=(z+j)/2,ae=(N+H)/2,re=j-z-.5,X=H-N-.5;if(i()<.45)b.push([ee,ae,re,X]);else{b.push([ee,N+.75,re,1],[ee,H-.75,re,1],[z+.75,ae,1,X],[j-.75,ae,1,X]);for(let $=0;$<3;$++)f.push([ee+(i()-.5)*re*.7,ae+(i()-.5)*X*.7,1.2+i()*2,.8]);i()<.5&&S.push([ee+(i()-.5)*re*.5,ae+(i()-.5)*X*.5,1.4+i(),.45])}}for(let[L,k,N]of a.basen)b.push([L,k,N*2,N*2]);let g=new Uint8Array(nt*nt),M=(L,k)=>L<nt&&k<nt&&c(L,k)===1&&!g[k*nt+L],T=(L,k,N,H,z,j={})=>[L,k,N,{w:H,s:z,...j}];for(let L=0;L<nt;L++)for(let k=0;k<nt;k++){if(!M(k,L))continue;let N=1,H=1;for(;N<4&&M(k+N,L);)N++;for(;H<4;H++){let $=!0;for(let se=0;se<N;se++)M(k+se,L+H)||($=!1);if(!$)break}if(N>1&&H===1){let $=1;for(;$<4&&M(k,L+$);)$++;$>N&&(N=1,H=$)}for(let $=0;$<H;$++)for(let se=0;se<N;se++)g[(L+$)*nt+k+se]=1;let z=k+N/2,j=L+H/2,ee=Math.min(N,H),ae=Math.max(N,H),re=N>=H?0:Math.PI/2,X=(i()*2|0)*Math.PI;if(f.push([z,j,ae*.75+.5,.9]),r||o){let $=Math.max(1,Math.round(N*H*.9));for(let se=0;se<$;se++)y.push(T("fels"+(i()*4|0),k+.2+i()*(N-.4),L+.2+i()*(H-.4),i()*6.28,(o?.62:.6)+i()*.42+(se?0:ee*.14),{sy:.9+i()*.7}));r&&i()<.8&&v.push(T("baum",z+(i()-.5)*N*.7,j+(i()-.5)*H*.7,i()*6.28,.75+i()*.45)),o&&i()<.1&&v.push(T("baum",z,j,i()*6.28,.7));continue}if(ee>=2){let se=s&&i()<.62&&ae>=3?"turmruine"+(i()*2|0):"ruine"+(i()*2|0),_e={turmruine0:[5.45,4.13,1.03,.5],turmruine1:[3.58,4.43,-.42,.37],ruine0:[4.13,2.97,.47,.17],ruine1:[2.75,4.39,.15,-.57]}[se],de=_e[0]>=_e[1],Ge=(de===N>=H?0:Math.PI/2)+X,yt=Math.max(_e[0],_e[1]),De=Math.min(_e[0],_e[1]),tt=Math.min((ae+.25)/yt,(ee+.45)/De,1),dt=Math.cos(Ge),Ke=Math.sin(Ge);x.push(T(se,z-(_e[2]*dt+_e[3]*Ke)*tt,j-(-_e[2]*Ke+_e[3]*dt)*tt,Ge,tt)),tt*yt<ae-.8&&x.push(T("schutt0",z+(N>=H?N*.34:0),j+(N>=H?0:H*.34),i()*6.28,.7)),i()<.16&&S.push([z,j,1.6,.5])}else if(ae>=2)for(let $=0;$<ae;$+=2){let se=Math.min(ae-1,$+.5)+.5-ae/2,_e=i()<.55?"mauer0":"schutt0";x.push(T(_e,z+(re?0:se),j+(re?se:0),re+X,_e==="mauer0"?.84:.72,{sy:1.15}))}else{let $=i();$<.34?x.push(T("schutt0",z,j,i()*6.28,.58,{sy:1.2})):$<.66?y.push(T("fels"+(i()*4|0),z,j,i()*6.28,.62+i()*.15)):x.push(T("mauer0",z-.03,j-.06,X+re,.46,{sy:1.5}))}}for(let L of a.ROWS)for(let k=3;k<nt;k+=7)i()<(s?.95:.4)&&v.push(T("laterne",k+i()*2,L-.12,Math.PI*1.5,.8));if(s)for(let L of a.COLS)for(let k=4;k<nt;k+=8)i()<.8&&v.push(T("laterne",L-.12,k+i()*2,0,.8));let R=(L,k)=>{for(let N=0,H=0;N<L&&H<L*20;H++){let z=i()*4|0,j=1.4+i()**1.5*15,ee=-10+i()*76,ae=z===0?-j:z===1?nt+j:ee,re=z===2?-j:z===3?nt+j:ee,X=ae>nt||re>nt,$=(se,_e)=>_e.some(de=>se>de-.8&&se<de+2.8);$(ae,a.COLS)||$(re,a.ROWS)||k(ae,re,X,j)&&N++}};s?R(54,(L,k,N,H)=>N&&H<5?(x.push(T("schutt0",L,k,i()*6,1)),1):x.some(z=>Math.hypot(z[1]-L,z[2]-k)<4.2)?0:(x.push(T((N?"ruine":"turmruine")+(i()*2|0),L,k,(i()*4|0)*Math.PI/2,N?.8:1)),1)):(R(o?120:90,(L,k,N)=>(y.push(T("fels"+(i()*4|0),L,k,i()*6.28,(.4+i()**2*1.5)*(N?.55:1))),1)),R(Math.round(70*n.baum),(L,k,N)=>(v.push(T("baum",L,k,i()*6.28,.7+i()*.5)),1)),!r&&!o&&R(12,(L,k,N,H)=>N?0:(x.push(T("ruine"+(i()*2|0),L,k,(i()*4|0)*Math.PI/2,.85)),1)));let I=[];for(let L=0;L<260&&I.length<26;L++){let k=2+i()*(nt-4),N=2+i()*(nt-4),H=k|0,z=N|0;!l(H,z)||a.basen.some(j=>Math.hypot(j[0]-k,j[1]-N)<5)||I.some(j=>Math.hypot(j[0]-k,j[1]-N)<3)||I.push([k,N,.28+i()*.34])}for(let L=0;L<60;L++)f.push([i()*nt,i()*nt,1+i()*2.2,.35+i()*.4]);for(let L=0;L<16;L++){let k=i()*nt,N=i()*nt,H=i()*6.28,z=[[k,N]];for(let j=0;j<5;j++)H+=(i()-.5)*.8,k+=Math.cos(H)*3.4,N+=Math.sin(H)*3.4,z.push([k,N]);w.push({p:z,b:.13,w:.42,st:.35+i()*.35})}let D=Math.round(300*e),P=Math.round(30*e),F=D+2*P+1;return{S:t,hoehe:p,eben:a.basen.map(([L,k,N])=>[L,k,N,1.6]),krater:I,strassen:m,platten:b,geroell:f,russ:S,spuren:w,boden:t.boden,ruinen:x,fels:y,deko:v,see:a.terr.some(L=>L===2),stadt:s,winter:r,achse:{n:F,f:L=>{let N=nt+1.5;if(L<=P){let H=1-L/P;return-1.5-(H*.35+H*H*.65)*32}if(L>=P+D){let H=(L-P-D)/P;return N+(H*.35+H*H*.65)*32}return-1.5+(L-P)/D*(N- -1.5)}}}}var Ec=class extends Sc{constructor(e,t){super(e,t);let n=this.q=8,i=this.k=(nt+4)*n+1,s=this.H=new Float32Array(i*i);this.R=null;for(let c=0;c<i;c++)for(let l=0;l<i;l++)s[c*i+l]=super.h(l/n-2,c/n-2);this.R=s;let r=this.bn=896;this.bd=new Uint8Array(r*r*2);let o=this.brand=new rv(this.bd,r,r);this.bNeu=!1,this.bZeit=0}h(e,t){let n=this.R;if(!n)return super.h(e,t);let i=(e+2)*this.q,s=(t+2)*this.q,r=this.k;if(i<0||s<0||i>=r-1||s>=r-1)return super.h(e,t);let o=i|0,c=s|0,l=i-o,h=s-c,u=c*r+o;return(n[u]*(1-l)+n[u+1]*l)*(1-h)+(n[u+r]*(1-l)+n[u+r+1]*l)*h}ebne(e,t,n,i){let s=this.h(e,t),r=this.q,o=this.k,c=1.1,l=(w,x)=>{let y=Math.max(Math.abs(w-e)-n/2,Math.abs(x-t)-i/2);return y<=0?1:y>=c?0:1-gs(0,c,y)},h=(w,x)=>Math.max(0,Math.min(o-1,Math.round((w+2)*r+x)));for(let w=h(t-i/2-c,0);w<=h(t+i/2+c,0);w++)for(let x=h(e-n/2-c,0);x<=h(e+n/2+c,0);x++){let y=l(x/r-2,w/r-2);y&&(this.R[w*o+x]+=(s-this.R[w*o+x])*y)}if(!this.mesh)return;let u=this.plan.achse,d=this.mesh.geometry.attributes.position,p=this.mesh.geometry.attributes.normal,m=this.nv||=new sv,_=1e9,b=-1,f=1e9,S=-1;for(let w=0;w<u.n;w++){let x=u.f(w);x>e-n/2-c-.3&&x<e+n/2+c+.3&&(_=Math.min(_,w),b=w),x>t-i/2-c-.3&&x<t+i/2+c+.3&&(f=Math.min(f,w),S=w)}for(let w=f;w<=S;w++)for(let x=_;x<=b;x++){let y=w*u.n+x,v=d.getX(y),g=d.getZ(y);d.setY(y,this.h(v,g)),this.normal(v,g,m,.11),p.setXYZ(y,m.x,m.y,m.z)}if(S>=f)for(let w of[d,p])w.addUpdateRange((f*u.n+_)*3,((S-f)*u.n+b-_+1)*3),w.needsUpdate=!0}tupf(e,t,n,i,s){let r=this.bn,o=r/nt,c=n*o,l=e*o,h=t*o,u=this.bd;for(let d=Math.max(0,Math.floor(h-c));d<=Math.min(r-1,Math.ceil(h+c));d++)for(let p=Math.max(0,Math.floor(l-c));p<=Math.min(r-1,Math.ceil(l+c));p++){let m=Math.hypot(p+.5-l,d+.5-h)/c;if(m>=1)continue;let _=(d*r+p)*2+s,b=i*(1-m*m)*255*(s?1:.7+.5*Ft(p*.4,d*.4,2));u[_]=s?Math.max(u[_],b):Math.min(235,u[_]+b)}this.bNeu=!0}takt(e){if(this.bZeit+=e,this.bZeit>.2&&this.bNeu&&(this.bZeit=0,this.bNeu=!1,this.brand.needsUpdate=!0,this.alt=(this.alt||0)+1,this.alt%24===0)){let t=this.bd;for(let n=1;n<t.length;n+=2)t[n]&&(t[n]=Math.max(0,t[n]-5))}}frei(){this.m1?.dispose(),this.m2?.dispose(),this.brand.dispose(),this.mesh?.geometry.dispose(),this.mesh?.material.dispose()}},sv=B;function rv(a,e,t){let n=new It(a,e,t,Nn);return n.minFilter=n.magFilter=rt,n.generateMipmaps=!1,n.unpackAlignment=1,n.needsUpdate=!0,n}var br=(a=0,e=0,t=0)=>new B(a,e,t),Tc=Math.PI*2,Ac=br(0,1,0),Gh=new Rt,Uf=new Rt,yn=br(),ov=br(),pa=a=>(a=(a+Math.PI)%Tc,(a<0?a+Tc:a)-Math.PI),Vi=(a,e,t)=>{let n=pa(e-a);return a+Math.max(-t,Math.min(t,n))},Vh=a=>a*a*(3-2*a),ma=class{constructor(e,t,n,i=1){this.W=e,this.e=t,this.typ=n,this.sk=i,this.f=new Gi(n),this.t=this.f.t,this.x=t.x,this.z=t.y,this.w=-(t.dir??0),this.zw=this.w,this.y=0,this.gx=null,this.weg=0,this.tempo=0,this.rs=0,this.ph=t.id*2.39%Tc,this.kipp=0,this.kv=0,this.da=0,this.r=t.d.r||.4,this.start()}start(){}lauf(e){let t=this.e;this.gx===null&&(this.gx=t.x,this.gz=t.y);let n=t.x-this.gx,i=t.y-this.gz;this.gx=this.x=t.x,this.gz=this.z=t.y;let s=Math.hypot(n,i);if(s>1.5)return 0;let r=Math.cos(this.w),o=-Math.sin(this.w),c=n*r+i*o,l=e?s*Math.sign(c||1)/e:0;return this.be=l-this.tempo,this.tempo+=(l-this.tempo)*Math.min(1,e*7),this.weg+=s*Math.sign(c||1),s*Math.sign(c||1)}lege(e,t=0){let n=this.f.g;this.y=this.W.gel.h(this.x,this.z),n.position.set(this.x,this.y+t,this.z),Gh.setFromAxisAngle(Ac,this.w),e&&(this.W.gel.normal(this.x,this.z,yn,.35).lerp(Ac,1-e).normalize(),Uf.setFromUnitVectors(Ac,yn),Gh.premultiply(Uf)),n.quaternion.copy(Gh)}zielw(){let e=this.e.target;return e&&!e.dead?Math.atan2(-(e.y-this.z),e.x-this.x):null}schuss(){this.rs=1}muendung(e){let t=this.t;this.nr=(this.nr||0)+1;let n=t.rohrL&&t.rohrR?this.nr&1?"rohrL":"rohrR":t.rohr?"rohr":t.ober?"ober":t.kopf?"kopf":t.turm?"turm":"rumpf";return n==="kopf"&&this.e.kind==="b"||n==="rumpf"?e.set(this.x,this.y+this.typ.hoch*.82*this.sk+(this.schwebe||0),this.z):this.f.spitze(n,e)}schluss(){let e=this.f.g;this.sk!==1&&e.scale.setScalar(this.sk),e.updateMatrixWorld(!0)}},Wh=class extends ma{start(){let e=this.typ;if(this.raeder=Object.keys(this.t).filter(t=>/^rad/.test(t)),!e.radR){e.radR={};for(let t of this.raeder)e.radR[t]=Math.max(.02,e.spitze[t].x-e.welt[t].x)}this.schweb=/seraph|glider|collector/.test(e.name)||this.e.d.schweb,this.dre=0,this.spw=0}schritt(e,t){let n=this.e,i=this.t,s=this.lauf(e),r=this.w;this.w=Vi(this.w,-n.dir,e*5.5),this.kurve=(this.kurve||0)+((e?pa(this.w-r)/e:0)-(this.kurve||0))*Math.min(1,e*5),this.kv+=(-this.kipp*90-this.kv*9-Math.max(-2.4,Math.min(2.4,this.be*30))*.05)*e,this.kipp+=this.kv*e,this.kipp=Math.max(-.12,Math.min(.12,this.kipp)),this.schweb?(this.schwebe=.2+Math.sin(t*1.7+this.ph)*.025,this.lege(.5,this.schwebe),this.f.g.rotateZ(this.kipp-this.tempo*.05),this.f.g.rotateX(this.kurve*.1)):(this.lege(1,Math.abs(this.tempo)>.1?.004*Math.sin(this.weg*24):0),this.f.g.rotateZ(this.kipp));let o=this.sk;for(let c of this.raeder)i[c].rotation.z=-this.weg/(this.typ.radR[c]*o);if(this.typ.kette){let c=this.weg/(this.typ.kette*o)%1;c<0&&(c+=1),this.f.zu[3]=c}if(i.turm){let c=n.type==="tank"?-n.tdir:this.zielw()??this.w;this.zw=Vi(this.zw,c,e*(n.type==="tank"?9:3.2)),i.turm.rotation.y=pa(this.zw-this.w)}if(i.rohr){this.rs=Math.max(0,this.rs-e*1.7);let c=this.rs>.85?(1-this.rs)/.15:this.rs/.85;i.rohr.position.x=i.rohr.userData.ruhe.x-.1*Vh(c)}if(i.walze){let c=n.hs==="harvest"||n.hs==="mine"||this.W.ernte(n);if(this.wa=(this.wa||0)+((c?7:0)-(this.wa||0))*Math.min(1,e*3),i.walze.rotation.z-=e*this.wa,c&&Math.random()<e*16){let l=ov.copy(this.typ.welt.walze).multiplyScalar(o).applyAxisAngle(Ac,this.w);this.W.fx.funken(this.x+l.x,this.y+.08,this.z+l.z,2,1.5,[.15,.85,1],this.y),Math.random()<.4&&this.W.staub(this.x+l.x,this.z+l.z,0,0,.7,.8)}}if(this.da>.5&&!this.schweb){let c=Math.cos(this.w),l=-Math.sin(this.w),h=this.typ.kasten.max.z*.78*o,u=this.typ.kasten.max.x*.55*o;for(this.dre+=Math.abs(s)*9;this.dre>1;){this.dre-=1;let d=Math.random()<.5?-1:1;this.W.staub(this.x-c*u-l*d*h,this.z-l*u+c*d*h,-c*this.tempo*.25,-l*this.tempo*.25,.85,Math.min(1,Math.abs(this.tempo)*.9))}if(this.spw+=Math.abs(s),this.spw>.07){this.spw=0;for(let d of[-1,1])this.W.gel.tupf(this.x-l*d*h,this.z+c*d*h,.085,.42,1)}}else this.schweb&&Math.abs(s)>0&&(this.dre+=Math.abs(s)*4,this.dre>1&&(this.dre=0,this.W.staub(this.x,this.z,(Math.random()-.5)*.8,(Math.random()-.5)*.8,.9,.35)))}schuss(){this.rs=1,this.kv+=Math.cos(this.zw-this.w)*1}},jh=class extends ma{start(){this.hh=this.typ.welt.obL.y,this.knie=0}schritt(e,t){let n=this.t,i=this.lauf(e),s=this.hh*this.sk;this.w=Vi(this.w,-this.e.dir,e*9),this.ph+=i/(s*2.1)*Tc;let r=Math.min(1,Math.abs(this.tempo)/.5),o=Math.min(1,Math.abs(this.tempo)/1.6),c=this.zielw();this.knie+=((c!==null&&r<.1&&this.e.id%3===0&&this.e.type!=="h_avatar"?1:0)-this.knie)*Math.min(1,e*4);let l=this.knie,h=(.55+.2*o)*r,u=0;for(let[m,_]of[["L",0],["R",Math.PI]]){let b=this.ph+_,f=Math.sin(b)*h,S=Math.max(0,Math.cos(b))*1.1*r+.1+(1-r)*.08,w=(m==="L"?.16:-.16)*(1-r),x=m==="L"?1.42:-.12,y=m==="L"?1.42:1.4;n["ob"+m].rotation.z=(f+w+.06)*(1-l)+x*l,n["un"+m].rotation.z=-(S*(1-l)+y*l),m==="L"&&(u=Math.abs(Math.cos(b)))}let d=n.rumpf;d.position.y=d.userData.ruhe.y-this.hh*(.45*l+.035+.03*r*(1-u)),d.rotation.z=-(.08+.1*o)*r,d.rotation.y=Math.sin(this.ph)*.1*r,this.lege(0),this.zw=Vi(this.zw,c??this.w,e*6);let p=pa(this.zw-this.w);this.rs=Math.max(0,this.rs-e*8),n.ober&&(n.ober.rotation.y=Math.max(-1.1,Math.min(1.1,p))-d.rotation.y,n.ober.rotation.z=.02*Math.sin(t*1.7+this.ph)-d.rotation.z*.7+.05*this.rs),n.kopf&&(n.kopf.rotation.y=Math.sin(t*.6+this.e.id)*.25*(c===null?1:.2)),this.typ.name==="h_avatar"&&r>.4&&this.da>.5&&Math.floor(this.ph/Math.PI)!==this.tr&&(this.tr=Math.floor(this.ph/Math.PI),this.W.staub(this.x,this.z,0,0,.8,1))}},qh=class extends ma{start(){this.hoch=1.45,this.ro=Object.keys(this.t).filter(e=>/^rotor/.test(e)),this.vx=this.vz=0}schritt(e,t){let n=this.gx??this.e.x,i=this.gz??this.e.y;this.lauf(e),this.w=Vi(this.w,-this.e.dir,e*6);let s=e?(this.x-n)/e:0,r=e?(this.z-i)/e:0,o=Math.min(1,e*4);this.vx+=(s-this.vx)*o,this.vz+=(r-this.vz)*o;let c=this.W.gel.h(this.x,this.z);this.yg=this.yg===void 0?c:this.yg+(c-this.yg)*o,this.y=c,this.schwebe=this.hoch;let l=Math.cos(this.w),h=Math.sin(this.w),u=this.vx*l-this.vz*h,d=this.vx*h+this.vz*l,p=this.f.g;p.position.set(this.x,this.yg+this.hoch+Math.sin(t*1.6+this.ph)*.06,this.z),p.rotation.set(0,this.w,0),p.rotateZ(-.08-Math.max(-1,Math.min(1,u*.4))*.32),p.rotateX(Math.max(-1,Math.min(1,d*.4))*.32),this.ro.forEach((m,_)=>{this.t[m].rotation.y+=e*(_%2?47:-47)})}muendung(e){return e.set(1.1*.27,-.33*.27,(this.nr=(this.nr||0)+1)&1?.07:-.07).applyMatrix4(this.f.g.matrixWorld)}},Xh=class extends ma{start(){let e=this.typ,t=e.welt;e.beine||(e.beine=["VL","VR","HL","HR"].map((i,s)=>{let r=t["huefte"+i],o=t["ober"+i],c=t["unter"+i],l=t["fuss"+i],h=Math.atan2(-(o.z-r.z),o.x-r.x);return{n:i,i:s,H:r,w:h,lh:Math.hypot(o.x-r.x,o.z-r.z),l1:c.distanceTo(o),l2:l.distanceTo(c),k:br(Math.sin(h),0,Math.cos(h))}}));let n=e.beine[0];this.m=e.masz||=(n.lh+n.l1+n.l2)/1.6,this.heim=e.beine.map(i=>br(i.H.x+Math.cos(i.w)*.8*this.m,0,i.H.z-Math.sin(i.w)*.8*this.m)),this.fu=e.beine.map(()=>({st:1,p:null}))}lok(e,t){let n=this.sk,i=Math.cos(this.w)*n,s=Math.sin(this.w)*n;return t.set(this.x+e.x*i+e.z*s,0,this.z-e.x*s+e.z*i)}schritt(e,t){this.lauf(e),this.w=Vi(this.w,-this.e.dir,e*3);let n=this.W.gel,i=this.m*this.sk,s=Math.max(1,Math.abs(this.tempo)/(i*.9)),r=0;this.typ.beine.forEach((d,p)=>{let m=this.fu[p];this.lok(this.heim[p],yn),(!m.p||Math.hypot(m.p.x-yn.x,m.p.z-yn.z)>1.6*i)&&(m.p=yn.clone(),m.p.y=n.h(yn.x,yn.z),m.st=1);let _=this.fu.filter((b,f)=>(f===0||f===3)!=(p===0||p===3));m.st>=1&&Math.hypot(m.p.x-yn.x,m.p.z-yn.z)>.28*i&&_.every(b=>b.st>=1)&&(m.von=m.p.clone(),m.zu=yn.clone(),m.zu.x+=(yn.x-m.p.x)*.75,m.zu.z+=(yn.z-m.p.z)*.75,m.zu.y=n.h(m.zu.x,m.zu.z),m.st=0),m.st<1&&(m.st=Math.min(1,m.st+e*2.3*s),m.p.lerpVectors(m.von,m.zu,Vh(m.st)),m.p.y+=Math.sin(Math.PI*m.st)*.3*i,m.st>=1&&i>.6&&this.da>.5&&(this.W.stampf(m.p,i),this.kv-=.1)),r+=m.p.y*.25}),this.kv+=(-this.kipp*40-this.kv*7)*e,this.kipp+=this.kv*e,this.y=r;let o=this.f.g,c=this.sk,l=r+(-.16+this.kipp*.5+Math.sin(t*1.3+this.ph)*.012)*i;o.position.set(this.x,l,this.z),o.rotation.set(0,this.w,0),this.typ.beine.forEach((d,p)=>{let m=this.fu[p].p,_=Math.cos(this.w),b=Math.sin(this.w),f=(m.x-this.x)/c,S=(m.z-this.z)/c,w=f*_-S*b-d.H.x,x=f*b+S*_-d.H.z,y=(m.y-l)/c+.084*this.m-d.H.y,v=Math.atan2(-x,w),g=Math.hypot(w,x)-d.lh,M=Math.max(Math.abs(d.l1-d.l2)+.002,Math.min(d.l1+d.l2-.002,Math.hypot(g,y))),T=Math.acos((d.l1**2+M*M-d.l2**2)/(2*d.l1*M)),R=Math.acos((d.l1**2+d.l2**2-M*M)/(2*d.l1*d.l2)),I=Math.atan2(y,g)+T,D=R-Math.PI;this.t["huefte"+d.n].rotation.y=pa(v-d.w),this.t["ober"+d.n].quaternion.setFromAxisAngle(d.k,I),this.t["unter"+d.n].quaternion.setFromAxisAngle(d.k,D),this.t["fuss"+d.n].quaternion.setFromAxisAngle(d.k,-I-D)});let h=this.zielw()??this.w;this.zw=Vi(this.zw,h,e*2.2),this.t.turm&&(this.t.turm.rotation.y=pa(this.zw-this.w)),this.rs=Math.max(0,this.rs-e*1.3);let u=this.t.rohr;u&&(u.position.x=u.userData.ruhe.x-.16*this.m*Vh(this.rs),u.rotation.z=-.05)}},Kh=class extends ma{start(){this.w=0,this.dt=Object.keys(this.t).filter(e=>/^(dreh|schuessel)/.test(e)),this.hb=Object.keys(this.t).filter(e=>/^hub/.test(e)),this.rl=[0,0],this.zw=-(this.e.ang||0),this.tor=0,this.lege(0),this.y0=this.y}schritt(e,t){let n=this.e,i=this.t,s=n.built>=1&&!(n.stun>this.W.frame);this.x=n.x,this.z=n.y,this.lege(0);let r=this.typ.kasten;if(s&&(this.dt.forEach((o,c)=>{i[o].rotation.y+=e*(o==="schuessel"?.22:c%2?-.8:.8)}),this.hb.forEach((o,c)=>{i[o].position.y=i[o].userData.ruhe.y+Math.sin(t*1.6+c*2.1)*.06})),i.kopf){this.zw=Vi(this.zw,-n.ang,e*9),i.kopf.rotation.y=pa(this.zw-this.w);for(let[o,c]of[[0,"rohrL"],[1,"rohrR"],[0,"rohr"]])i[c]&&(this.rl[o]=Math.max(0,this.rl[o]-e*6),i[c].position.x=i[c].userData.ruhe.x-.06*this.rl[o])}i.tor&&(this.tor+=((this.torAuf>this.W.frame?1:0)-this.tor)*Math.min(1,e*3),i.tor.position.y=i.tor.userData.ruhe.y+this.tor*.55)}schuss(){this.rl[(this.nr||0)&1]=1}};function Ff(a,e,t,n){let i=t.nr,s=e.kind==="b"?Kh:i.hueftVL!==void 0||i.huefteVL!==void 0?Xh:i.obL!==void 0?jh:i.rotorVL!==void 0?qh:Wh;return new s(a,e,t,n)}var _n=56,Of=45.2548,Ri=39.2,At=(a=0,e=0,t=0)=>new B(a,e,t),Re=Math.random,Rc={rifle:"soldat",tank:"panzer",harv:"ernter",walker:"laeufer",drone:"drohne",titan:"titan",hq:"hq",power:"kraftwerk",turret:"turm"},Jh={rocket:"soldat",hacker:"soldat",adept:"soldat",preacher:"soldat",phantom:"soldat",raider:"soldat",molotov:"soldat",h_voss:"soldat",h_brakk:"soldat",h_selene:"soldat",h_avatar:"laeufer",spider:"laeufer",collector:"ernter",glider:"ernter",scrapper:"ernter",seraph:"panzer",buggy:"panzer",monster:"panzer"},cv={rifle:1.72,rocket:1.72,hacker:1.72,adept:1.72,preacher:1.72,phantom:1.72,raider:1.72,molotov:1.72,walker:1.38,h_voss:1.72,h_brakk:1.72,h_selene:1.72,tank:.98,titan:.84,drone:1.05,harv:1,spider:1.35},oi={echo:[.016,.11,.56],axiom:[.42,.03,.02],verbund:[.2,.05,.46],schrott:[.86,.27,.015],neutral:[.42,.33,.06],gehackt:[0,.36,.46],fremd:[.5,.5,.5]},Ic={echo:[1,.62,.22],rot:[1,.07,.04],violett:[.58,.18,1],cyan:[.15,.85,1]},zf=a=>{let e=new ce(a);return[e.r,e.g,e.b]},bs=class{constructor(e,t,n,i,s,r={}){this.I=t.streu(n,i,s,r),this.I.frustumCulled=!1,this.a=this.I.instanceMatrix.array.slice(),this.n=s.length,this.p=s.map(o=>[o[0],o[1]]),this.k=new Float32Array(this.n).fill(1),e.add(this.I),t.G[n].boundingSphere||t.G[n].computeBoundingSphere(),this.rad=t.G[n].boundingSphere.radius}zeige(e){let t=this.I.instanceMatrix.array,n=this.a,i=0;for(let s=0;s<this.n;s++){let r=this.k[s];if(r<=0||!e(this.p[s][0],this.p[s][1],this.rad))continue;let o=s*16,c=i*16;for(let l=0;l<16;l++)t[c+l]=n[o+l];if(r!==1)for(let l=0;l<12;l++)t[c+l]*=r;i++}this.I.count=i,this.I.visible=i>0,this.I.instanceMatrix.needsUpdate=!0}},Yh=class a{constructor(e,t=160){let n=new Ui(2,2).rotateX(-Math.PI/2);this.m=new mi(n,new Ht({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:!1,blending:ts,blendSrc:Xs,blendDst:Oi,blendSrcAlpha:ns,blendDstAlpha:is,vertexShader:"varying vec2 vU; varying vec3 vC; varying float vR; void main() { vU = position.xz; vC = instanceColor; vR = length(instanceMatrix[0].xyz); gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 vU; varying vec3 vC; varying float vR; void main() { float r = length(vU), w = fwidth(r) * 1.2, b = .028 / vR + w * .5; float a = smoothstep(b + w, b, abs(r - (1. - b - w))); a += .16 * smoothstep(1., .55, r) * step(r, 1.); if (a < .01) discard; gl_FragColor = vec4(vC * 1.25, min(a, 1.)); }"}),t),this.m.instanceColor=new gn(new Float32Array(t*3),3),this.m.frustumCulled=!1,this.m.renderOrder=5,this.max=t,e.add(this.m)}zeige(e,t){let n=a.M||=new ke,i=a.Q||=new Rt,s=a.n||=At(),r=At(0,1,0),o=0;for(let[c,l,h,u]of e){if(o>=this.max)break;t.normal(c,l,s,h*.8),i.setFromUnitVectors(r,s),n.compose(At(c,t.h(c,l)+.035,l),i,At(h,1,h)),this.m.setMatrixAt(o,n),this.m.instanceColor.setXYZ(o,u[0],u[1],u[2]),o++}this.m.count=o,this.m.visible=o>0,this.m.instanceMatrix.needsUpdate=this.m.instanceColor.needsUpdate=!0}},Bf=class{constructor(e,t={}){let n=this.R=new uc({canvas:e,antialias:!1,powerPreference:"high-performance",stencil:!1});this.c=e,this.basis=t.basis||"grafik3d/";let i=this.handy=t.handy??(matchMedia("(pointer: coarse)").matches&&Math.min(innerWidth,innerHeight)<700);this.ST=i?{pr:2,schatten:2048,msaa:2,ao:!1,dichte:.4,menge:.5,lichter:2,spiegel:0,aniso:4,gross:1024,fein:.66}:{pr:2,schatten:4096,msaa:4,ao:!0,dichte:1,menge:.9,lichter:4,spiegel:.34,aniso:4,gross:1536,fein:1},Ti.teiler=i?2:1,us.n=this.ST.aniso,n.shadowMap.enabled=!0,n.shadowMap.type=ca,n.info.autoReset=!1,n.shadowMap.autoUpdate=!1,this.typen={},this.guete=.85,this.takt=0,this.K=new Tt(27,1,.5,260),this.frame=0,this.ans=new Map,this.leichen=[],this.brenn=[],this.M=new ke,this.zeit=0,this.W=this.Hh=1,this.neuS=!0,this.strecke=0,this.bz=[],vc.d=99}async lade(e=()=>{}){pf();let t=this.basis,n=0,i=c=>c.then(l=>(e(++n/5),l)),[s,r]=await Promise.all([i(Ef(t+"texturen/")),i(fetch(t+"modelle/liste.json").then(c=>c.json()).catch(()=>[]))]);this.felder=s,this.liste=new Set(r),this.UW=await i(Tf(t+"modelle/",s)),this.H=Oh(),this.N=wf(this.R),this.N.S.msaa=this.ST.msaa,this.N.S.ao=this.ST.ao;let o=new fr(new Gn,{max:1,lichter:0});await i(o.lade(t+"texturen/")),this.rauch=[o.u.tLi.value,o.u.tGl.value],this.spRT=new Bt(8,8,{type:$t}),this.SK=new Tt,i(Promise.resolve())}datei(e){let t=Rc[e]||e;return this.liste.has(t)?t:this.liste.has(Jh[e])?Jh[e]:null}async hole(e,t={},n=()=>{}){Object.assign(Jh,t);let i=new Set(e.map(c=>this.datei(c)).filter(Boolean));this.lad||={},this.sz&&this.raeume();for(let c of Object.keys(this.typen))if(!i.has(c)&&this.typen[c]&&!(this.typen[c]instanceof Promise)){let l=this.typen[c];for(let h of Object.values(l.tex))h.image?.close?.(),h.dispose();l.G.dispose(),l.schar?.weg(),delete this.typen[c],delete this.lad[c]}let s=0,r=[...i],o=async()=>{for(;r.length;){let c=r.shift();if(!this.typen[c]){let l=await this.holeTyp(c);if(l)this.typen[c]=l;else{let h=this.datei(c);h&&h!==c&&!i.has(h)&&(i.add(h),r.push(h))}}n(++s/i.size)}};await Promise.all([o(),o(),o(),o()])}holeTyp(e){return(this.lad||={})[e]||=(async()=>{for(let t=0;t<3;t++)try{return await Nf(e,this.basis+"modelle/",{gross:this.ST.gross})}catch{await new Promise(i=>setTimeout(i,400*(t+1)))}return console.warn("3D-Modell fehlt",e),this.liste.delete(e),delete this.lad[e],null})()}typ(e){let t=this.datei(e),n=t&&this.typen[t];return n||(t&&n===void 0&&(this.typen[t]=null,this.holeTyp(t).then(i=>{i?this.typen[t]=i:delete this.typen[t]})),null)}symbol(e,t,n=180,i=120){let s=Rc[e]||e,r=this.liste.has(s)&&this.typen[s];if(!r||r instanceof Promise)return null;let o=e+t+n;if((this.sy||={})[o])return this.sy[o];let c=this.R,l=new Gn,h={},u={uSicht:[0,_n,_n,0],uNebel:[0,1,0,1],uWolken:[0,0,1,0],uLoch:[0,0,1,0],uWetter:[0,0,0,0],uStil:[-.5,1,.3,0]};for(let re in u)h[re]=at[re].value.clone(),at[re].value.set(...u[re]);let d=at.uSonneR.value.clone(),p=at.uRand.value.clone();at.uSonneR.value.set(.25,.72,.65).normalize(),at.uRand.value.setRGB(.1,.16,.2),this.symEnv||=Oh().setze(c,{oben:[.5,.6,.75],horizont:[.75,.78,.8],boden:[.16,.16,.17],sonne:[2,1.9,1.7],wolke:[.8,.85,.9],p:[.5,.6,.5,0]},At(.3,.75,.6).normalize()),l.environment=this.symEnv,l.environmentIntensity=.55,l.background=new ce(.006,.012,.018);let m=new _i(new ce(1,.9,.76),2.9);m.position.set(2.5,7.2,6.5);let _=new _i(new ce(.3,.7,1),2.6);_.position.set(-5,3,-4),l.add(m,_);let b=new fa(l,r,1),f=new Gi(r),S=r.kasten.max.x-r.kasten.min.x>1.5||["hq","turret"].includes(e);f.g.rotation.y=S?0:-Math.PI*.12,f.g.updateMatrixWorld(!0);let w=oi[t]||oi.fremd;for(let re=0;re<3;re++)f.zu[4+re]=w[re];b.fein=!0,b.dazu(f),b.fertig(),b.m.castShadow=!1;let x=new Tt(20,n/i,.1,60),y=r.kasten,v=y.getCenter(At()),g=At(1,S?1.05:.62,1).normalize();x.position.copy(v).addScaledVector(g,10),x.lookAt(v),x.updateMatrixWorld(!0);let M=9,T=-9,R=9,I=-9;for(let re=0;re<8;re++){let X=At(re&1?y.max.x:y.min.x,re&2?y.max.y:y.min.y,re&4?y.max.z:y.min.z).applyMatrix4(f.g.matrixWorld).project(x);M=Math.min(M,X.x),T=Math.max(T,X.x),R=Math.min(R,X.y),I=Math.max(I,X.y)}let D=Math.min(2.15/(T-M),2.2/(I-R));x.setViewOffset(n,i,(M+T)/4*n*1,-(R+I)/4*i,n,i),x.zoom=D,x.setViewOffset(n,i,(M+T)/4*n*D,-(R+I)/4*i*D,n,i),x.updateProjectionMatrix();let P=this.N,F=P.ende.u,L={innen:P.S.innen,ao:P.S.ao,bloom:P.S.bloom,uK:F.uK.value.clone(),uG:F.uG.value.clone(),uUmr:F.uUmr.value.clone(),uSchat:F.uSchat.value.clone(),uLicht:F.uLicht.value.clone()};P.S.innen=1,P.S.ao=P.S.bloom=!1,F.uK.value.set(0,.95,0,.6),F.uG.value.set(1.18,1.12,1,0),F.uUmr.value.set(0,1,.1,0),F.uSchat.value.setRGB(1,1,1),F.uLicht.value.setRGB(1,1,1);let k=2,N=new Bt(n*k,i*k,{depthBuffer:!1}),H=new Uint8Array(n*k*i*k*4);P.zeichne(l,x,N,n*k,i*k,0),c.readRenderTargetPixels(N,0,0,n*k,i*k,H),N.dispose(),b.weg(),c.setRenderTarget(null),Object.assign(P.S,{innen:L.innen,ao:L.ao,bloom:L.bloom});for(let re of["uK","uG","uUmr","uSchat","uLicht"])F[re].value.copy(L[re]);for(let re in h)at[re].value.copy(h[re]);at.uSonneR.value.copy(d),at.uRand.value.copy(p);let z=document.createElement("canvas");z.width=n*k,z.height=i*k;let j=z.getContext("2d"),ee=j.createImageData(n*k,i*k),ae=n*k*4;for(let re=0;re<i*k;re++)ee.data.set(H.subarray(re*ae,(re+1)*ae),(i*k-1-re)*ae);for(let re=3;re<ee.data.length;re+=4)ee.data[re]=255;return j.putImageData(ee,0,0),this.sy[o]=z}karte(e){this.raeume();let t=this.plan=Df(e,this.ST.fein),n=this.S=t.S,i=this.ST,s=this.sz=new Gn,r=this.UW,o=this.N,c=n.licht.az*Math.PI/180,l=n.licht.el*Math.PI/180,h=At(Math.cos(c)*Math.cos(l),Math.sin(l),-Math.sin(c)*Math.cos(l));at.uSonneR.value.copy(h),s.environment=this.H.setze(this.R,n.himmel,h),s.environmentIntensity=n.um,this.H.kugel.position.set(28,0,28),s.add(this.H.kugel);let u=this.sonne=new _i(new ce(...n.licht.farbe),n.licht.k);u.castShadow=!0,u.shadow.mapSize.set(i.schatten,i.schatten),u.shadow.bias=-5e-4,u.shadow.normalBias=.02,u.shadow.radius=n.licht.weich,u.shadow.camera.near=1,u.shadow.camera.far=130,s.add(u,u.target),this.sr=0,at.uNebel.value.set(...n.nebel),at.uNebelF.value.setRGB(...n.nebelF),at.uNebelS.value.setRGB(...n.nebelS),at.uWolken.value.set(...n.wolken,0),at.uLoch.value.set(...n.loch),at.uWetter.value.set(...n.wetter,0),at.uStaubF.value.setRGB(...n.staubF),at.uStil.value.set(n.stil[0],n.stil[1],n.lesbar??1,n.schichten||0),at.uRand.value.setRGB(...n.rand);let d=o.ende.u,p=n.bild;d.uK.value.set(p.bloom,p.bel,p.vig,p.scharf),d.uG.value.set(p.satt,p.kontrast,p.gamma,p.korn),d.uUmr.value.set((p.umriss||0)*(this.handy?.6:1),1.1,.1,0),d.uSchat.value.setRGB(...p.schatten),d.uLicht.value.setRGB(...p.licht),o.hell.u.uS.value.set(p.schwelle,1.6),o.ao.u.uA.value.y=p.ao;let m=this.gel=new Ec(t,this.felder);this.nass=n.wetter[1]>0&&i.spiegel,s.add(m.bau(this.nass?this.spRT.texture:null)),r.stein.value.setRGB(...n.stein),r.wandF.value.setRGB(...n.wand),this.streu=[];let _={};for(let[g,M,T,R]of[...t.ruinen,...t.deko,...t.fels])(_[g]||=[]).push([M,T,R]);for(let g in _)this.streu.push(new bs(s,r,g,m,_[g],{versenk:g.startsWith("fels")?.22:.03}));let b=ur(e.seed+3|0),f=[],S=[],w=(g,M)=>m.maske(g,M,2),x=(g,M)=>m.maske(g,M,0);for(let g=0;g<9e3&&f.length<1500*i.dichte;g++){let M=b()*60-2,T=b()*60-2;b()>.06+w(M,T)*.9||f.push([M,T,{w:b()*6.3,s:.022+.07*b()**2.4,nx:(b()-.5)*1.2}])}for(let g=0;g<6e3&&S.length<420*i.dichte;g++){let M=b()*60-2,T=b()*60-2;b()>(.1+w(M,T)*.9)*(1-x(M,T))||S.push([M,T,{w:b()*6.3,s:.05+.13*b()**3}])}["brocken0","brocken1","brocken2","brocken3"].forEach((g,M)=>{let T=f.filter((R,I)=>I%4===M);T.length&&this.streu.push(new bs(s,r,g,m,T))}),["fels0","fels1","fels2","fels3"].forEach((g,M)=>{let T=S.filter((R,I)=>I%4===M);T.length&&this.streu.push(new bs(s,r,g,m,T,{versenk:.2}))});let y=[[],[],[]];this.erz=[];for(let g=0;g<_n;g++)for(let M=0;M<_n;M++){let T=g*_n+M;if(!(e.oreMax[T]>0))continue;let R=2+(b()*2|0);for(let I=0;I<R;I++){let D=b()*3|0;this.erz.push([T,D,y[D].length,I]),y[D].push([M+.15+b()*.7,g+.15+b()*.7,{w:b()*6.3,s:(.4+.42*b()**1.5)*(I?.72:1),nx:(b()-.5)*.25,nz:(b()-.5)*.25}])}}this.kristall=y.map((g,M)=>g.length?new bs(s,r,"kristall"+M,m,g,{mat:r.kristallMat,versenk:.03}):null),this.erzN=0,this.spiegel=t.see?n.stimmung.eis?-.34:-.42:-9,t.see&&this.wasser(n.stimmung);let v=this.fx=new fr(s,{max:this.handy?700:1800,lichter:i.lichter});v.menge=i.menge,v.u.tLi.value=this.rauch[0],v.u.tGl.value=this.rauch[1],v.u.uSonF.value.setRGB(...n.fx.sonne),v.u.uUm.value.setRGB(...n.fx.um),v.staubF=n.fx.staub,v.wind.set(n.fx.wind[0],0,n.fx.wind[1]),this.ringe=new Yh(s),this.nebelAuf(),this.neuS=!0}wasser(e){let t=new Ui(58,58).rotateX(-Math.PI/2).translate(28,e.eis?-.34:-.42,28),n=!!e.eis,i=Ai(new rn({color:new ce(...e.wasser),roughness:n?.16:.06,metalness:0,transparent:!n,opacity:n?1:.9,envMapIntensity:n?1.3:1.6}),{key:"wasser"+n,haut:n?"vec3 e0 = texture2D(tRausch, vWP.xz * .10).rgb, e1 = texture2D(tRausch, vWP.xz * .42).rgb; float riss = 1. - smoothstep(.0, .035, abs(e0.g - .5 + (e1.r - .5) * .22)); float riss2 = 1. - smoothstep(.0, .03, abs(e1.g - .5)); diffuseColor.rgb = mix(diffuseColor.rgb * (.55 + e0.r * .8), vec3(.80, .92, 1.), clamp(riss * .75 + riss2 * .22 + smoothstep(.60, .75, e0.r) * .6, 0., 1.)); roughnessFactor = mix(roughnessFactor, .6, smoothstep(.56, .74, e0.r)); normal = normalize((viewMatrix * vec4(normalize(vec3((e1.r - .5) * .05, 1., (e1.g - .5) * .05)), 0.)).xyz);":"vec2 w = texture2D(tRausch, vWP.xz * .30 + uZeit * .010).rg + texture2D(tRausch, vWP.xz * .23 - uZeit * .013 + .4).gr - 1.; normal = normalize((viewMatrix * vec4(normalize(vec3(w.x * .16, 1., w.y * .16)), 0.)).xyz);"}),s=new lt(t,i);s.receiveShadow=!0,s.name="wasser",s.renderOrder=2,this.sz.add(s)}raeume(){for(let e of Object.values(this.typen))e?.schar&&(e.schar.weg(),e.schar=null);this.ans.clear(),this.leichen=[],this.brenn=[],this.sz&&(this.sonne.shadow.map?.dispose(),this.sonne.dispose(),this.gel.frei(),this.sz.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.name==="wasser"&&(e.geometry.dispose(),e.material.dispose())}),this.fx.g.dispose(),this.fx.mesh.material.dispose(),this.sz=null)}nebelAuf(){let e=_n+2;if(this.sd||=new Float32Array(e*e),this.sd.fill(0),!this.st){this.sb=new Uint8Array(e*e);let t=this.st=new It(this.sb,e,e,rs);t.minFilter=t.magFilter=rt,t.unpackAlignment=1}at.tSicht.value=this.st,at.uSicht.value.set(1,_n,_n,0),this.erst=!0}nebel(e,t,n){let i=_n+2,s=this.sd,r=this.sb,o=this.erst?1:Math.min(1,n*5);this.erst=!1;for(let c=0;c<i;c++){let l=Math.max(0,Math.min(_n-1,c-1))*_n;for(let h=0;h<i;h++){let u=l+Math.max(0,Math.min(_n-1,h-1)),d=c*i+h,p=t[u]?1:e[u]?.5:0;s[d]+=(p-s[d])*o,r[d]=s[d]*255}}this.st.needsUpdate=!0}kamera(e,t,n,i,s,r=0){let o=this.S.kamera,c=this.K;this.W=i,this.Hh=s;let l=(o.hoehe-5*Math.max(0,Math.min(1,n-1)))*Math.PI/180;this.nei=l,c.fov=o.fov,c.aspect=i/s;let h=this.dist=s/(2*Math.tan(o.fov*Math.PI/360)*Of*n),u=this.yz=this.yz===void 0||this.sprung?this.gel.h(e,t):this.yz+(this.gel.h(e,t)-this.yz)*.12,d=Math.SQRT1_2,p=Math.cos(l)*h;c.near=Math.max(.5,h-40),c.far=h+75,c.position.set(e+d*p,u+Math.sin(l)*h,t+d*p),c.up.set(0,1,0),c.lookAt(e,u,t),r>.001&&(c.position.x+=(Re()-.5)*r,c.position.y+=(Re()-.5)*r),c.updateProjectionMatrix(),c.updateMatrixWorld(!0),this.M.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),this.cx=e,this.cz=t,this.zoom=n;let m=Math.min(38,Math.max(i,s*1.15)/(2*Of*n)*1.22+3),_=Math.ceil(m/3)*3;if(_!==this.sr){this.sr=_;let w=this.sonne.shadow.camera;w.left=w.bottom=-_,w.right=w.top=_,w.updateProjectionMatrix(),this.sonne.shadow.normalBias=.012+_*9e-4,this.neuS=!0}let b=2*_/this.ST.schatten*8,f=e-d*h*.03,S=t-d*h*.03;this.sonne.target.position.set(Math.round(f/b)*b,0,Math.round(S/b)*b),this.sonne.position.copy(this.sonne.target.position).addScaledVector(at.uSonneR.value,60),this.sonne.target.updateMatrixWorld()}bildpunkt(e,t,n,i=[0,0,0]){let s=this.M.elements,r=s[3]*e+s[7]*t+s[11]*n+s[15];return i[0]=((s[0]*e+s[4]*t+s[8]*n+s[12])/r*.5+.5)*this.W,i[1]=(.5-(s[1]*e+s[5]*t+s[9]*n+s[13])/r*.5)*this.Hh,i[2]=this.Hh/(2*Math.tan(this.K.fov*Math.PI/360)*r),i}hoehe(e,t){return this.gel.h(e,t)}boden(e,t){let n=this.va||=At(),i=this.K;n.set(e/this.W*2-1,1-t/this.Hh*2,.5).unproject(i).sub(i.position);let s=this.yz,r=0,o=0;for(let c=0;c<5;c++){let l=(s-i.position.y)/Math.min(n.y,-.001);r=i.position.x+n.x*l,o=i.position.z+n.z*l,s=this.gel.h(r,o)}return{x:r,y:o}}sieht(e,t,n=1){let i=this.bildpunkt(e,this.yz,t,this.pp||=[0,0,0]),s=n*i[2]+30;return i[2]>0&&i[0]>-s&&i[0]<this.W+s&&i[1]>-s&&i[1]<this.Hh+s+n*i[2]}a(e){return this.ans.get(e.id)}ob(e,t){return Math.max(this.gel.h(e,t),this.spiegel??-9)}sichtbar(e,t){return this.sieht(e,t,1.5)&&this.sd[(Math.floor(t)+1)*(_n+2)+Math.floor(e)+1]>.7}staub(e,t,n,i,s,r){this.S.fx.staubk>0&&this.sieht(e,t,0)&&this.fx.staub(e,this.ob(e,t),t,n,i,s,r*this.S.fx.staubk)}stampf(e,t){if(this.sieht(e.x,e.z,0)){this.fx.beben=Math.max(this.fx.beben,.08*t);for(let n=0;n<5;n++){let i=Re()*6.28;this.staub(e.x+Math.cos(i)*.15,e.z+Math.sin(i)*.15,Math.cos(i)*.8,Math.sin(i)*.8,.8*t,1)}}}ernte(e){return e.hs==="mine"}feuer(e,t,n){let i=this.a(e);if(!i||i.da<.5)return null;let s=i.muendung(At());i.schuss();let r=At(t.x,this.gel.h(t.x,t.y)+t.h/Ri+(t.flug?.6:0),t.y),o=r.clone().sub(s),c=Math.max(.01,o.length());o.multiplyScalar(1/c);let l=this.fx,h=e.kind==="u"&&e.d.arm==="inf";if(n==="bullet"||n==="turret")r.x+=(Re()-.5)*.25,r.z+=(Re()-.5)*.25,h?l.neu({x:s.x+o.x*.05,y:s.y,z:s.z+o.z*.05,art:2,s:.13,s1:.16,d:.055,f:Re()*9,r:1,g:.65,b:.3,a:2.2,ein:.001}):l.schuss(s,o,.62,.35),l.geschoss(s,r,26,Ic.echo,h?.012:.018,Math.min(.7,c*.5),()=>{l.funken(r.x,r.y,r.z,h?2:4,1.7,[1,.7,.32],r.y-.15),Re()<.35&&this.staub(r.x,r.z,0,0,.5,.7)});else if(n==="laser"||n==="laserv"){let u=n==="laser"?Ic.rot:Ic.violett,d=e.kind==="b"?.05:.024;l.strahl(s,r,u,d,e.kind==="b"?.22:.13),l.funken(r.x,r.y,r.z,5,1.9,[u[0],u[1]+.2,u[2]+.1],r.y-.15)}else if(n==="shell"||n==="sabot"){l.schuss(s,o,e.type==="tank"||e.d.arm==="veh"?1.1:.6,1);for(let u=0;u<5;u++)this.staub(i.x+o.x*.7,i.z+o.z*.7,o.x*.8+Re()-.5,o.z*.8+Re()-.5,.9,.8)}else n==="rocket"?(l.schuss(s,o,.55,.8),l.schuss(s,At(-o.x,0,-o.z),.5,1)):n==="plasma"&&(l.neu({x:s.x,y:s.y,z:s.z,art:3,s:.5,s1:.2,d:.2,r:.6,g:.2,b:1,a:3,ein:.001}),l.licht(s.x,s.y,s.z,[.5,.2,1],9,.3));return{x:s.x,y:s.z,h:(s.y-this.gel.h(s.x,s.z))*Ri}}explosion(e,t,n,i,s){if(!this.sz||!this.sieht(e,t,2))return;let r=this.fx,o=this.ob(e,t),c=o+Math.max(.03,n/Ri);if(s==="plasma")r.neu({x:e,y:c+.2,z:t,art:3,s:1.1*i,s1:1.8*i,d:.35,r:.55,g:.16,b:1,a:2.6,ein:.001}),r.funken(e,c+.1,t,26*i,4,[.75,.3,1],o),r.licht(e,c+.5,t,[.6,.25,1],18*i,.5),r.explosion(e,c,t,.55*i,{boden:o,farbe:[.75,.45,1]});else if(i<.6){r.neu({x:e,y:c+.1,z:t,art:2,s:.5,s1:.6,d:.09,f:Re()*9,r:1,g:.62,b:.28,a:2,ein:.001}),r.funken(e,c+.05,t,12,2.6,[1,.6,.2],o);for(let l=0;l<3;l++)r.neu({x:e,y:c+.1,z:t,vx:(Re()-.5)*.5,vz:(Re()-.5)*.5,vy:.35,s:.12,s1:.42,d:.9+Re()*.5,rot:Re()*6,f:14,f1:60,glut:.5,a:.7,r:.2,g:.18,b:.16,bo:o,wind:.7});r.licht(e,c+.3,t,[1,.5,.2],6,.25)}else r.explosion(e,c,t,Math.min(3.4,i*.86),{boden:o,staub:this.S.fx.staubk>0})}schlag(e,t,n,i){if(!this.sz)return;let s=this.fx,r=this.ob(t,n),o=Re;if(e==="emp"){s.neu({x:t,y:r+.4,z:n,art:3,s:i*.7,s1:i*1.5,d:.7,r:.22,g:.62,b:1,a:2.2,ein:.001}),s.licht(t,r+1.6,n,[.25,.7,1],60,1.1),s.beben=Math.max(s.beben,.5);for(let c=0;c<18;c++){let l=c/18*6.28+o()*.3,h=i*(.6+o()*.4),u=At(t,r+.5,n);for(let d=1;d<=5;d++){let p=d/5,m=t+Math.cos(l)*h*p+(o()-.5)*.5,_=n+Math.sin(l)*h*p+(o()-.5)*.5,b=At(m,this.ob(m,_)+.08+o()*.35,_);s.strahl(u,b,[.3,.75,1],.02,.22+o()*.5),u=b}s.funken(u.x,u.y,u.z,5,2.4,[.4,.85,1],u.y-.1)}}else if(e==="nuke"){s.licht(t,r+3,n,[1,.55,.22],160,2.4),s.beben=Math.max(s.beben,1.6),s.neu({x:t,y:r+.8,z:n,art:3,s:7,s1:9,d:1.1,r:1,g:.55,b:.22,a:2.6,ein:.001});for(let c=0;c<14;c++)s.neu({x:t+(o()-.5)*.8,y:r+.4+c*.24,z:n+(o()-.5)*.8,vy:2.2+c*.1,zug:.5,s:.9,s1:1.9+(c>9?1.2:0),d:4.5+o()*1.5,rot:o()*6,dr:(o()-.5)*.5,f:5+o()*6,f1:58,glut:1.5,a:.95,ein:.02,r:.26,g:.22,b:.19,bo:r,wind:.4});for(let c=0;c<12;c++){let l=c/12*6.28+o()*.3;s.neu({x:t+Math.cos(l)*.4,y:r+3.4,z:n+Math.sin(l)*.4,vx:Math.cos(l)*1.1,vz:Math.sin(l)*1.1,vy:1.1,zug:.5,s:1,s1:2.3,d:5+o(),rot:o()*6,f:7,f1:59,glut:1.3,a:.95,ein:.25,r:.27,g:.23,b:.2,wind:.4})}for(let c=0;c<30;c++){let l=c/30*6.28;s.neu({x:t+Math.cos(l)*.8,y:r+.15,z:n+Math.sin(l)*.8,vx:Math.cos(l)*6.5,vz:Math.sin(l)*6.5,vy:.15,zug:1.5,s:.5,s1:1.7,d:2.6+o(),rot:o()*6,f:20,f1:60,a:.7,ein:.03,r:this.S.fx.staub[0],g:this.S.fx.staub[1],b:this.S.fx.staub[2],bo:r,wind:.6})}this.russ(t,n,i*.75),this.brand(t,n,1.8,14);for(let c=0;c<5;c++){let l=o()*6.28,h=i*(.3+o()*.5);this.brand(t+Math.cos(l)*h,n+Math.sin(l)*h,.6+o()*.6,7+o()*6)}}else if(e==="mind"){s.neu({x:t,y:r+.6,z:n,art:3,s:i*.5,s1:i*1.4,d:.9,r:.6,g:.2,b:1,a:1.8,ein:.001}),s.licht(t,r+2,n,[.6,.25,1],45,1.2);for(let c=0;c<60;c++){let l=o()*6.28,h=2+o()*3;s.neu({x:t,y:r+.5,z:n,vx:Math.cos(l)*h,vz:Math.sin(l)*h,vy:.6+o(),zug:1.2,art:3,s:.1,s1:.02,d:1+o()*.7,r:.7,g:.35,b:1,a:3,ein:.01})}}else this.russ(t,n,i*.7)}russ(e,t,n){this.gel&&this.gel.tupf(e,t,n,.75,0)}funken(e,t,n,i,s){if(!this.sz||!this.sichtbar(e,t))return;let r=Array.isArray(s)?s:zf(s);this.fx.funken(e,this.ob(e,t)+n/Ri,t,i,1.7,r,this.ob(e,t))}wolke(e,t,n,i,s=0){if(!this.sz||!this.sichtbar(e,t))return;let r=this.ob(e,t)+n/Ri;this.fx.neu({x:e,y:r,z:t,vy:.5,s:i*.5,s1:i*1.5,d:s?.7:2.2+Re(),rot:Re()*6,f:s?4:16,f1:s?30:61,glut:s,a:.75,ein:.08,r:.16,g:.15,b:.14,wind:s?.4:1.2})}brand(e,t,n,i){this.gel&&this.brenn.push({x:e,z:t,s:n,bis:this.zeit+i,dauer:i,t:0})}tot(e,t=1){let n=this.a(e);n&&(this.ans.delete(e.id),!(n.da<.3)&&(n.tod=this.zeit,n.wu=t,n.kr=(Re()-.5)*2,(e.kind==="b"||e.d.fly||e.d.arm==="veh")&&(n.f.zu[7]=-1),this.leichen.push(n),this.leichen.length>70&&this.leichen.shift()))}neuerBau(e){this.gel.ebne(e.x,e.y,e.w-.1,e.h-.1)}torAuf(e){let t=this.a(e);t&&(t.torAuf=this.frame+150)}farbe(e,t,n){let i=e.f.zu,s=t.team===2?oi.neutral:t.hacked?oi.gehackt:n.gleich&&t.team===1?oi.fremd:oi[n.fac[t.team]]||oi.fremd;for(let r=0;r<3;r++)i[4+r]+=(s[r]-i[4+r])*.2}zeichne(e){if(!this.sz)return;let t=Math.min(.05,e.dt),n=this.fx;this.frame=e.frame,this.zeit+=t,at.uZeit.value=this.zeit,n.schritt(t),this.gel.takt(t),this.kamera(e.cx,e.cz,e.zoom,e.W,e.H,e.beben*.012+n.beben*.03),this.nebel(e.seen,e.vis,t);let i=this.lebt||=new Set;i.clear();for(let r of Object.values(this.typen))r?.schar&&r.schar.leer();this.fein=e.zoom*this.pr>2.6;for(let r of e.ents){if(r.dead)continue;let o=this.ans.get(r.id);if(!o){let u=this.typ(r.type);if(!u)continue;r.kind==="b"&&this.gel.ebne(r.x,r.y,r.w-.1,r.h-.1),o=Ff(this,r,u,r.kind==="b"?this.passt(r,u):(cv[r.type]||1)*(r.d.hero&&u.name!==r.type?1.3:1)),this.ans.set(r.id,o),o.da=e.sieht(r)?1:0;let d=r.team===2?oi.neutral:oi[e.F.fac[r.team]]||oi.fremd;o.f.zu[4]=d[0],o.f.zu[5]=d[1],o.f.zu[6]=d[2]}i.add(r.id);let c=e.sieht(r)?1:0;if(o.da+=Math.max(-t*5,Math.min(t*5,c-o.da)),o.da<=0&&!c){o.gx=null;continue}if(!this.sieht(r.x,r.y,r.kind==="b"?3.2:2)){o.gx=null,o.x=r.x,o.z=r.y,o.w=-(r.dir??0),r.kind==="b"&&(o.w=0);continue}o.schritt(t,this.zeit),o.schluss();let l=o.f.zu;this.farbe(o,r,e.F),l[0]=e.frame-(r.hitF||-99)<5?.5*(1-(e.frame-r.hitF)/5):0,l[1]=Math.min(o.da>=.99?1:o.da,e.getarnt(r)?.5:1);let h=r.stun>e.frame||r.kind==="u"&&r.d.mach&&!r.hacked&&!r.online;if(l[7]=h?Re()<.06?.8:.04:r.kind==="b"&&r.team===0&&e.strom?Re()<.1?.15:.5:1,r.kind==="b"){if(l[2]=r.built<1?o.y+Math.max(.03,o.typ.hoch*o.sk*r.built):999,r.built<1&&Re()<t*24){let u=Re()*6.28;n.funken(r.x+Math.cos(u)*r.w*.4,l[2],r.y+Math.sin(u)*r.h*.4,2,1.2,[.3,.9,1],o.y)}this.schaden(r,o,t)}else r.hp<r.max*.4&&r.d.arm==="veh"&&Re()<t*9&&n.neu({x:o.x+(Re()-.5)*.3,y:o.y+(o.schwebe||0)+.4,z:o.z+(Re()-.5)*.3,vy:.6,s:.12,s1:.55,d:1.6+Re(),rot:Re()*6,f:14,f1:61,a:.55,r:.07,g:.065,b:.06,wind:1.2,glut:r.hp<r.max*.2?.5:0});this.zeig(o)}for(let r of this.ans.keys())i.has(r)||this.ans.delete(r);this.totenzug(t),e.geist&&this.geist(e.geist),this.kisten(e.kisten);for(let r of Object.values(this.typen))r?.schar&&(r.schar.fein=this.fein,r.schar.fertig());this.flug(e,t),this.brennt(t),this.zonen(e.zonen,e.frame,t);let s=(r,o,c)=>this.sieht(r,o,c);for(let r of this.streu)r.zeige(s);if(++this.erzN%20===1)for(let[r,o,c,l]of this.erz){let h=e.ore[r]/500,u=h<=0?0:Math.max(0,Math.min(1.15,.45+h*.9-l*.22));this.kristall[o].k[c]=u<.3?h>0&&!l?.35:0:u}for(let r of this.kristall)r?.zeige(s);this.ringe.zeige(e.ringe,this.gel),this.male()}passt(e,t){let n=t.kasten,i=Math.max(n.max.x-n.min.x,.1);return Rc[e.type]||t.name===e.type?1:Math.min(1.5,(Math.min(e.w,e.h)-.06)/Math.min(i,n.max.z-n.min.z))}zeig(e){let t=e.typ;(t.schar||=new fa(this.sz,t)).dazu(e.f)}schaden(e,t,n){if(e.team===2||e.built<1||e.hp>e.max*.55)return;let i=e.hp<e.max*.25?2:1,s=this.fx;t.wund||(t.wund=[0,1,2].map(()=>[(Re()-.5)*e.w*.55,.35+Re()*.4,(Re()-.5)*e.h*.55]));for(let r=0;r<i+(e.w>1?1:0);r++){let o=t.wund[r],c=e.x+o[0],l=t.y+o[1]*t.typ.hoch,h=e.y+o[2];Re()<n*5*i&&s.neu({x:c,y:l,z:h,vy:.75,vx:(Re()-.5)*.1,s:.16,s1:.95,d:2.6+Re()*1.4,rot:Re()*6,f:14,f1:61,a:.6,r:.06,g:.055,b:.05,wind:1.5}),i>1&&Re()<n*9&&s.neu({x:c+(Re()-.5)*.2,y:l,z:h+(Re()-.5)*.2,vy:.55,s:.16,s1:.28,d:.6+Re()*.3,rot:(Re()-.5)*.8,f:3+Re()*4,f1:26,glut:1.1,a:.85,ein:.12,r:.1,g:.09,b:.08,wind:.5})}}totenzug(e){let t=0;for(let n of this.leichen){let i=this.zeit-n.tod,s=n.e,r=n.f.g,o=n.f.zu;o[0]=0;let c=s.kind==="b"?3.2:s.d.arm==="veh"?16:7;if(i>c||(this.leichen[t++]=n,!this.sieht(n.x,n.z,2)))continue;let l=this.gel.h(n.x,n.z);if(s.kind==="b"){let h=i/c;if(r.position.set(n.x+(Re()-.5)*.03*(1-h),l-n.typ.hoch*n.sk*.92*h**1.7,n.z),r.rotation.set(n.kr*.1*h,0,n.kr*.13*h),Re()<e*14){let u=Re()*6.28;this.staub(n.x+Math.cos(u)*s.w*.5,n.z+Math.sin(u)*s.h*.5,Math.cos(u)*.8,Math.sin(u)*.8,1.6,1.3)}}else if(s.d.fly)n.vf=(n.vf||0)+e*5,n.yy=Math.max(l+.06,(n.yy??n.yg+n.hoch)-n.vf*e),r.position.y=n.yy,n.yy>l+.07?(r.rotateY(e*9*n.kr),r.rotateX(e*3),this.fx.neu({x:n.x,y:n.yy,z:n.z,s:.14,s1:.5,d:1.1,f:8,f1:58,glut:.7,a:.7,r:.08,g:.07,b:.07,rot:Re()*6,wind:.6})):n.auf||(n.auf=1,this.explosion(n.x,n.z,2,.8),this.russ(n.x,n.z,.5));else if(s.d.arm==="veh")n.kippt||(n.kippt=1,r.rotateX(n.kr*.1),r.rotateZ((Re()-.5)*.12),n.t.turm&&(n.t.turm.rotation.x=n.kr*.22,n.t.turm.rotation.z=.12,n.t.turm.position.y+=.03)),i>c-3&&(r.position.y=l-(i-c+3)/3*.8*n.typ.hoch);else{let h=Math.min(1,i/.45);n.f.zu[7]=s.d.mach?-1:1,r.position.y=l+.05*h,r.rotation.set(0,n.w,0),r.rotateZ(1.45*h*h*(n.kr>0?1:-1)),i>c-1.5&&(o[1]=(c-i)/1.5)}n.schluss(),this.zeig(n)}this.leichen.length=t}hat(e){return this.liste.has(Rc[e]||e)}kisten(e){if(!e||!e.length||!this.hat("crate"))return;let t=this.typ("crate");if(t){this.kk||=new Map;for(let n of e){if(!this.sieht(n.x,n.y,1))continue;let i=this.kk.get(n);(!i||i.typ!==t)&&(i=new Gi(t),this.kk.set(n,i),i.g.rotation.y=Re()*6),i.g.position.set(n.x,this.gel.h(n.x,n.y),n.y),i.g.updateMatrixWorld(!0),i.zu[4]=.5,i.zu[5]=.33,i.zu[6]=.02,(t.schar||=new fa(this.sz,t)).dazu(i)}if(this.kk.size>e.length+8)for(let n of this.kk.keys())e.includes(n)||this.kk.delete(n)}}geist({type:e,x:t,y:n,w:i,h:s,ok:r}){let o=this.typ(e);if(!o)return;let c=this.gg;(!c||c.typ!==o)&&(c=this.gg=new Gi(o)),c.g.position.set(t,this.gel.h(t,n),n),c.g.scale.setScalar(this.passt({type:e,w:i,h:s},o)),c.g.updateMatrixWorld(!0),c.zu[1]=.55,c.zu[7]=1;let l=r?[.03,.5,.18]:[.6,.03,.03];for(let h=0;h<3;h++)c.zu[4+h]=l[h];(o.schar||=new fa(this.sz,o)).dazu(c)}sofort(e){this.fx.neu({d:1e-9,t:1e-9,ein:1e-9,voll:1,...e})}linie(e,t,n,i,s){let r=t.x-e.x,o=t.y-e.y,c=t.z-e.z;this.sofort({x:e.x+r/2,y:e.y+o/2,z:e.z+c/2,lx:r,ly:o,lz:c,art:4,s:i,s1:i,r:n[0],g:n[1],b:n[2],a:s})}flug(e,t){let n=this.fx;for(let i of e.projs){if(!this.sichtbar(i.x,i.y))continue;let s=i.x,r=i.y,o=this.gel.h(s,r)+i.h/Ri,c=i.lx-s,l=i.ly-r,h=this.gel.h(i.lx,i.ly)+i.lh/Ri-o,u=Math.hypot(c,h,l)||1,d=c/u,p=h/u,m=l/u;if(i.w==="shell"||i.w==="sabot"){let _=i.w==="sabot"?[.7,.35,1]:Ic.echo;this.sofort({x:s,y:o,z:r,lx:d*1,ly:p,lz:m*1,art:1,s:.032,s1:.032,r:_[0],g:_[1],b:_[2],a:8})}else i.w==="rocket"?(this.sofort({x:s,y:o,z:r,lx:d*.26,ly:p*.26,lz:m*.26,art:1,s:.03,s1:.03,r:1,g:.8,b:.6,a:5}),this.sofort({x:s-d*.12,y:o,z:r-m*.12,art:3,s:.22,s1:.22,r:1,g:.5,b:.15,a:2.2}),t&&Re()<t*38&&n.neu({x:s-d*.15,y:o,z:r-m*.15,vx:-d*.3,vz:-m*.3,vy:.05,s:.05,s1:.24,d:1.1+Re()*.5,rot:Re()*6,f:22,f1:61,a:.5,r:.55,g:.53,b:.5,wind:.7,ein:.02})):i.w==="fire"?(this.sofort({x:s,y:o,z:r,art:3,s:.34,s1:.34,r:1,g:.42,b:.1,a:2}),t&&Re()<t*45&&n.neu({x:s,y:o,z:r,vy:.2,s:.1,s1:.22,d:.5,rot:Re()*6,f:3,f1:30,glut:1.1,a:.8,r:.1,g:.09,b:.08})):(this.sofort({x:s,y:o,z:r,art:3,s:.42,s1:.42,r:.55,g:.2,b:1,a:2.4}),this.sofort({x:s,y:o,z:r,art:3,s:.16,s1:.16,r:1,g:.8,b:1,a:5}),this.sofort({x:s,y:o,z:r,lx:d*.7,ly:p*.7,lz:m*.7,art:1,s:.07,s1:.07,r:.6,g:.25,b:1,a:4}))}for(let i of e.beams){if(!this.sichtbar(i.x2,i.y2)&&!this.sichtbar(i.x1,i.y1))continue;let s=i.life/i.max,r=zf(i.c),o=At(i.x1,this.gel.h(i.x1,i.y1)+i.h1/Ri,i.y1),c=At(i.x2,this.gel.h(i.x2,i.y2)+i.h2/Ri,i.y2);if(!i.zig){this.linie(o,c,r,i.w*.024,2.2*s);continue}let l=o;for(let h=1;h<=6;h++){let u=h/6,d=h<6?At(o.x+(c.x-o.x)*u+(Re()-.5)*.2,o.y+(c.y-o.y)*u+(Re()-.5)*.2,o.z+(c.z-o.z)*u+(Re()-.5)*.2):c;this.linie(l,d,r,.018,1.6*s),l=d}}for(let i of e.strikes){let s=i.k,r=this.gel.h(i.x,i.y);if(!this.sieht(i.x,i.y,8)&&i.kind!=="nuke")continue;let o=At(i.x,r,i.y),c=At(i.x,r+24,i.y);if(i.kind==="kin"){let l=Math.min(1,s*1.4);this.linie(c,o,[1,.08,.06],.03+s*.06,l*1.5),this.sofort({x:i.x,y:r+.1,z:i.y,art:3,s:.6+s,s1:.6+s,r:1,g:.12,b:.1,a:l*1.6}),s>.93&&this.linie(c,o,[1,.85,.7],.5,5)}else if(i.kind==="emp"){let l=Math.min(1,s*1.3);this.linie(c,o,[.25,.7,1],.2+s*.9,l*.8),this.sofort({x:i.x,y:r+.3,z:i.y,art:3,s:1+s*3,s1:1+s*3,r:.25,g:.7,b:1,a:l})}else if(i.kind==="mind"){if(this.sofort({x:i.x,y:r+.8,z:i.y,art:3,s:1.2+s*2.4,s1:1.2+s*2.4,r:.55,g:.2,b:1,a:1.2}),t&&Re()<t*50){let l=Re()*6.28,h=i.r*(1-s*.5);n.neu({x:i.x+Math.cos(l)*h,y:r+.1,z:i.y+Math.sin(l)*h,vx:-Math.cos(l)*1.6-Math.sin(l)*1.4,vz:-Math.sin(l)*1.6+Math.cos(l)*1.4,vy:1.2,art:3,s:.1,s1:.03,d:.9,r:.65,g:.3,b:1,a:3,ein:.1})}}else if(i.kind==="nuke"&&s<1){let l=(p=>At(i.sx+(i.x-i.sx)*p,r+Math.sin(Math.PI*p)*15.8+(1-p)*.8,i.sy+(i.y-i.sy)*p)),h=l(s),u=l(Math.min(1,s+.015)),d=u.clone().sub(h).normalize();this.sofort({x:h.x,y:h.y,z:h.z,lx:d.x*1,ly:d.y,lz:d.z*1,art:1,s:.1,s1:.1,r:1,g:.85,b:.7,a:3}),this.sofort({x:h.x-d.x*.5,y:h.y-d.y*.5,z:h.z-d.z*.5,art:3,s:.8,s1:.8,r:1,g:.5,b:.15,a:3}),t&&Re()<t*55&&n.neu({x:h.x-d.x*.6,y:h.y-d.y*.6,z:h.z-d.z*.6,s:.22,s1:.8,d:3+Re(),rot:Re()*6,f:14,f1:61,glut:.4,a:.7,r:.4,g:.38,b:.36,wind:.5,ein:.02})}}}brennt(e){let t=0,n=this.fx;for(let i of this.brenn){if(this.zeit>i.bis||(this.brenn[t++]=i,!this.sieht(i.x,i.z,3))||(i.t-=e*n.menge,i.t>0))continue;i.t=.15;let s=i.s,r=this.gel.h(i.x,i.z),o=(i.bis-this.zeit)/i.dauer,c=Re;o>.35&&n.neu({x:i.x+(c()-.5)*.35*s,y:r+.06*s,z:i.z+(c()-.5)*.3*s,lx:.6,vy:.7*s,s:.2*s,s1:.32*s,d:.6+c()*.3,rot:(c()-.5)*.8,f:3+c()*4,f1:26,glut:1.1,a:.8,ein:.15,r:.1,g:.09,b:.08,wind:.6}),c()<.6&&n.neu({x:i.x+(c()-.5)*.2*s,y:r+.4*s,z:i.z+(c()-.5)*.2*s,vy:.65,s:.26*s,s1:1.15*s,d:4+c()*2,rot:c()*6,dr:(c()-.5)*.3,f:16,f1:61,a:.55*Math.min(1,o*2),ein:.12,r:this.S.rauchF,g:this.S.rauchF*.95,b:this.S.rauchF*.9,wind:1.7})}this.brenn.length=t}zonen(e,t,n){let i=this.fx,s=Re;for(let r of e){if(!this.sichtbar(r.x,r.y)||!n)continue;let o=this.gel.h(r.x,r.y);if(r.k==="smoke"){if(s()<n*14){let c=s()*6.28,l=Math.sqrt(s())*r.r*.85;i.neu({x:r.x+Math.cos(c)*l,y:o+.1,z:r.y+Math.sin(c)*l,vy:.12,s:.5,s1:1.5,d:3,rot:s()*6,f:26,f1:60,a:.62,ein:.2,r:.72,g:.72,b:.74,bo:o,wind:.3})}}else if((r.k==="fire"||r.k==="napalm")&&s()<n*40){let c=s()*6.28,l=Math.sqrt(s())*r.r*.9;i.neu({x:r.x+Math.cos(c)*l,y:o+.04,z:r.y+Math.sin(c)*l,lx:.6,vy:.5,s:.2,s1:.34,d:.7,rot:(s()-.5)*.8,f:3+s()*4,f1:27,glut:1.15,a:.85,ein:.15,r:.1,g:.09,b:.08,wind:.5})}}}groesse(e,t){this.W=e,this.Hh=t,this.pr=Math.min(devicePixelRatio||1,this.ST.pr,this.handy?9:Math.max(1,2560/e)),this.R.setPixelRatio(this.pr),this.R.setSize(e,t,!1)}spiegeln(){let e=this.R,t=e.domElement,n=this.K,i=this.SK,s=Math.round(t.width*this.ST.spiegel),r=Math.round(t.height*this.ST.spiegel);(this.spRT.width!==s||this.spRT.height!==r)&&this.spRT.setSize(s,r),i.copy(n,!1),i.position.y=-n.position.y,i.up.set(0,-1,0);let o=At(0,0,-1).transformDirection(n.matrixWorld);i.lookAt(i.position.x+o.x,i.position.y-o.y,i.position.z+o.z),i.near=.5,i.far=420,i.updateProjectionMatrix(),i.updateMatrixWorld(!0),this.gel.u.uSpM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(i.projectionMatrix).multiply(i.matrixWorldInverse);let c=this.sz.children.filter(l=>l.visible&&(l.name==="boden"||l.name==="wasser"||l.name.startsWith("brocken")||l===this.ringe.m));for(let l of c)l.visible=!1;this.fx.zeige(i),e.setRenderTarget(this.spRT),e.clear(),e.render(this.sz,i);for(let l of c)l.visible=!0}male(){let e=this.R,t=e.domElement;this.N.S.innen=this.guete,e.info.reset(),e.shadowMap.needsUpdate=!(this.takt++&1)||this.neuS,this.neuS=!1,this.nass&&this.spiegeln(),this.fx.u.uPx.value=t.height*this.guete/1,this.fx.zeige(this.K),this.N.zeichne(this.sz,this.K,null,t.width,t.height,this.zeit),this.info={aufrufe:e.info.render.calls,dreiecke:e.info.render.triangles,partikel:this.fx.p.length,guete:this.guete}}tempo(e){let t=this.bz;if(t.push(e),t.length<50)return;let n=t.reduce((i,s)=>i+s)/t.length;t.length=0,n>20.5?this.guete=Math.max(this.handy?.62:.6,this.guete-(n>28?.12:.06)):n<17.2&&this.guete<1&&(this.guete=Math.min(1,this.guete+.03))}};export{Bf as Welt3D};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
