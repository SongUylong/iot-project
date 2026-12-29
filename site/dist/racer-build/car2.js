(()=>{var dd="188",Zi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},$i={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fd=0,lc=1,pd=2;var to=1,ha=2,cr=3,hr=0,fn=1,Hn=2,Ss=0,eo=1,cc=2,hc=3,uc=4,md=5;var ur=100,gd=101,_d=102,xd=103,vd=104,yd=200,bd=201,Sd=202,Md=203,wd=204,Td=205,Ed=206,Ad=207,Rd=208,Cd=209,Pd=210,Id=211,Dd=212,Ld=213,Nd=214,Ud=0,Fd=1,Od=2,dc=3,Bd=4,kd=5,zd=6,Gd=7,Hd=0,Vd=1,Wd=2,_i=0,fc=1,pc=2,mc=3,no=4,gc=5,_c=6,xc=7;var Ms=301,Ji=302,io=303,so=304,Xd=1000,ua=1001,qd=1002,In=1003,da=1004;var vc=1005;var Vn=1006,Yd=1007;var dr=1008;var ni=1009,Zd=1010,$d=1011,ro=1012,yc=1013,Ki=1014,xi=1015,vi=1016,bc=1017,Sc=1018,ws=1020,Jd=35902,Kd=35899,jd=1021,Qd=1022,Fi=1023,Ts=1026,Oi=1027,tf=1028,Mc=1029,Es=1030,wc=1031;var Tc=1033,fa=33776,pa=33777,ma=33778,ga=33779,Ec=35840,Ac=35841,Rc=35842,Cc=35843,Pc=36196,Ic=37492,Dc=37496,Lc=37488,Nc=37489,_a=37490,Uc=37491,Fc=37808,Oc=37809,Bc=37810,kc=37811,zc=37812,Gc=37813,Hc=37814,Vc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,Zc=37820,$c=37821,Jc=36492,Kc=36494,jc=36495,Qc=36283,th=36284,xa=36285,eh=36286;var nh=0,ef=1,As="",va="srgb",ih="srgb-linear",sh="linear",De="srgb";var nf=512,sf=513,rf=514,rh=515,of=516,af=517,oh=518,ah=519;var lh="300 es",ch=2000;function bm(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var Sm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Sm.Float16Array=Float16Array;function Mm(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function $r(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function lf(){let t=$r("canvas");return t.style.display="block",t}var Iu={},or=null;function hh(...t){let e="THREE."+t.shift();if(or)or("log",e,...t);else console.log(e,...t)}function cf(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Kt(...t){t=cf(t);let e="THREE."+t.shift();if(or)or("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Jt(...t){t=cf(t);let e="THREE."+t.shift();if(or)or("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function pi(...t){let e=t.join(" ");if(e in Iu)return;Iu[e]=!0,Kt(...t)}function hf(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var uf={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class yi{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Du=1234567,Xr=Math.PI/180,ar=180/Math.PI;function Rs(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[t&255]+hn[t>>8&255]+hn[t>>16&255]+hn[t>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[n&63|128]+hn[n>>8&255]+"-"+hn[n>>16&255]+hn[n>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function re(t,e,n){return Math.max(e,Math.min(n,t))}function uh(t,e){return(t%e+e)%e}function wm(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function Tm(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function qr(t,e,n){return(1-n)*t+n*e}function Em(t,e,n,i){return qr(t,e,1-Math.exp(-n*i))}function Am(t,e=1){return e-Math.abs(uh(t,e*2)-e)}function Rm(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function Cm(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function Pm(t,e){return t+Math.floor(Math.random()*(e-t+1))}function Im(t,e){return t+Math.random()*(e-t)}function Dm(t){return t*(0.5-Math.random())}function Lm(t){if(t!==void 0)Du=t;let e=Du+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nm(t){return t*Xr}function Um(t){return t*ar}function Fm(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function Om(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function oo(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Bm(t,e,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),m=r((i-e)/2),_=o((i-e)/2);switch(s){case"XYX":t.set(a*h,l*d,l*u,a*c);break;case"YZY":t.set(l*u,a*h,l*d,a*c);break;case"ZXZ":t.set(l*d,l*u,a*h,a*c);break;case"XZX":t.set(a*h,l*_,l*m,a*c);break;case"YXY":t.set(l*m,a*h,l*_,a*c);break;case"ZYZ":t.set(l*_,l*m,a*h,a*c);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dh(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function df(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=dh(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function ff(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=dh(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var fh={DEG2RAD:Xr,RAD2DEG:ar,generateUUID:Rs,clamp:re,euclideanModulo:uh,mapLinear:wm,inverseLerp:Tm,lerp:qr,damp:Em,pingpong:Am,smoothstep:Rm,smootherstep:Cm,randInt:Pm,randFloat:Im,randFloatSpread:Dm,seededRandom:Lm,degToRad:Nm,radToDeg:Um,isPowerOfTwo:Fm,ceilPowerOfTwo:Om,floorPowerOfTwo:oo,setQuaternionFromProperEuler:Bm,normalize:ff,denormalize:df};class at{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],m=s[r+2],_=s[r+3];if(h!==_||a!==d||l!==u||c!==m){let b=a*d+l*u+c*m+h*_;if(b<0)d=-d,u=-u,m=-m,_=-_,b=-b;let p=1-o;if(b<0.9995){let g=Math.acos(b),w=Math.sin(g);p=Math.sin(p*g)/w,o=Math.sin(o*g)/w,a=a*p+d*o,l=l*p+u*o,c=c*p+m*o,h=h*p+_*o}else{a=a*p+d*o,l=l*p+u*o,c=c*p+m*o,h=h*p+_*o;let g=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=g,l*=g,c*=g,h*=g}}t[e]=a,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],m=s[r+3];return t[e]=o*m+c*h+a*u-l*d,t[e+1]=a*m+c*d+l*h-o*u,t[e+2]=l*m+c*u+o*d-a*h,t[e+3]=c*m-o*h-a*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),d=a(n/2),u=a(i/2),m=a(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*m,this._y=l*u*h-d*c*m,this._z=l*c*m+d*u*h,this._w=l*c*h-d*u*m;break;case"YXZ":this._x=d*c*h+l*u*m,this._y=l*u*h-d*c*m,this._z=l*c*m-d*u*h,this._w=l*c*h+d*u*m;break;case"ZXY":this._x=d*c*h-l*u*m,this._y=l*u*h+d*c*m,this._z=l*c*m+d*u*h,this._w=l*c*h-d*u*m;break;case"ZYX":this._x=d*c*h-l*u*m,this._y=l*u*h+d*c*m,this._z=l*c*m-d*u*h,this._w=l*c*h+d*u*m;break;case"YZX":this._x=d*c*h+l*u*m,this._y=l*u*h+d*c*m,this._z=l*c*m-d*u*h,this._w=l*c*h-d*u*m;break;case"XZY":this._x=d*c*h-l*u*m,this._y=l*u*h-d*c*m,this._z=l*c*m+d*u*h,this._w=l*c*h+d*u*m;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10],d=n+o+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-a)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>o&&n>h){let u=2*Math.sqrt(1+n-o-h);this._w=(c-a)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(a+c)/u}else{let u=2*Math.sqrt(1+h-n-o);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(a+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:o,_y:a,_z:l,_w:c}=e;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,o=this.dot(t);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-e;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,e=Math.sin(e*l)/c,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=t,l=2*(r*i-o*n),c=2*(o*e-s*i),h=2*(s*n-r*e);return this.x=e+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:o,z:a}=e;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ul.copy(this).projectOnVector(t),this.sub(Ul)}reflect(t){return this.sub(Ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ul=new P,Lu=new xn;class ee{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l)}set(t,e,n,i,s,r,o,a,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],m=n[8],_=i[0],b=i[3],p=i[6],g=i[1],w=i[4],M=i[7],S=i[2],A=i[5],E=i[8];return s[0]=r*_+o*g+a*S,s[3]=r*b+o*w+a*A,s[6]=r*p+o*M+a*E,s[1]=l*_+c*g+h*S,s[4]=l*b+c*w+h*A,s[7]=l*p+c*M+h*E,s[2]=d*_+u*g+m*S,s[5]=d*b+u*w+m*A,s[8]=d*p+u*M+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=c*r-o*l,d=o*a-c*s,u=l*s-r*a,m=e*h+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=h*_,t[1]=(i*l-c*n)*_,t[2]=(o*n-i*r)*_,t[3]=d*_,t[4]=(c*e-i*a)*_,t[5]=(i*s-o*e)*_,t[6]=u*_,t[7]=(n*a-l*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+t,-i*l,i*a,-i*(-l*r+a*o)+o+e,0,0,1),this}scale(t,e){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fl.makeScale(t,e)),this}rotate(t){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fl.makeRotation(-t)),this}translate(t,e){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fl.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Fl=new ee,Nu=new ee().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Uu=new ee().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function km(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:Nu,fromXYZ:Uu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:Nu,fromXYZ:Uu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var ge=km();function Ui(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function rr(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Xs;class ph{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Xs===void 0)Xs=$r("canvas");Xs.width=t.width,Xs.height=t.height;let i=Xs.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=Xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ui(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Ui(e[n]/255)*255);else e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var zm=0;class ao{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(Ol(i[r].image));else s.push(Ol(i[r]))}else s=Ol(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function Ol(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return ph.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return Kt("Texture: Unable to serialize Texture."),{}}var Gm=0,Bl=new P;class rn extends yi{constructor(t=rn.DEFAULT_IMAGE,e=rn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=rn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Rs(),this.name="",this.source=new ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=300;rn.DEFAULT_ANISOTROPY=1;class Ue{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,o=0.1,a=t.elements,l=a[0],c=a[4],h=a[8],d=a[1],u=a[5],m=a[9],_=a[2],b=a[6],p=a[10];if(Math.abs(c-d)<0.01&&Math.abs(h-_)<0.01&&Math.abs(m-b)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+_)<0.1&&Math.abs(m+b)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,M=(u+1)/2,S=(p+1)/2,A=(c+d)/4,E=(h+_)/4,f=(m+b)/4;if(w>M&&w>S)if(w<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(w),i=A/n,s=E/n;else if(M>S)if(M<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(M),n=A/i,s=f/i;else if(S<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(S),n=E/s,i=f/s;return this.set(n,i,s,e),this}let g=Math.sqrt((b-m)*(b-m)+(h-_)*(h-_)+(d-c)*(d-c));if(Math.abs(g)<0.001)g=1;return this.x=(b-m)/g,this.y=(h-_)/g,this.z=(d-c)/g,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mh extends yi{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new rn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=t,a.height=e,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ao(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends mh{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class ya extends rn{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gh extends rn{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Re{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,o,a,l,c,h,d,u,m,_,b){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l,c,h,d,u,m,_,b)}set(t,e,n,i,s,r,o,a,l,c,h,d,u,m,_,b){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=a,p[2]=l,p[6]=c,p[10]=h,p[14]=d,p[3]=u,p[7]=m,p[11]=_,p[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Re().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/qs.setFromMatrixColumn(t,0).length(),s=1/qs.setFromMatrixColumn(t,1).length(),r=1/qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=r*c,u=r*h,m=o*c,_=o*h;e[0]=a*c,e[4]=-a*h,e[8]=l,e[1]=u+m*l,e[5]=d-_*l,e[9]=-o*a,e[2]=_-d*l,e[6]=m+u*l,e[10]=r*a}else if(t.order==="YXZ"){let d=a*c,u=a*h,m=l*c,_=l*h;e[0]=d+_*o,e[4]=m*o-u,e[8]=r*l,e[1]=r*h,e[5]=r*c,e[9]=-o,e[2]=u*o-m,e[6]=_+d*o,e[10]=r*a}else if(t.order==="ZXY"){let d=a*c,u=a*h,m=l*c,_=l*h;e[0]=d-_*o,e[4]=-r*h,e[8]=m+u*o,e[1]=u+m*o,e[5]=r*c,e[9]=_-d*o,e[2]=-r*l,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let d=r*c,u=r*h,m=o*c,_=o*h;e[0]=a*c,e[4]=m*l-u,e[8]=d*l+_,e[1]=a*h,e[5]=_*l+d,e[9]=u*l-m,e[2]=-l,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let d=r*a,u=r*l,m=o*a,_=o*l;e[0]=a*c,e[4]=_-d*h,e[8]=m*h+u,e[1]=h,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=u*h+m,e[10]=d-_*h}else if(t.order==="XZY"){let d=r*a,u=r*l,m=o*a,_=o*l;e[0]=a*c,e[4]=-h,e[8]=l*c,e[1]=d*h+_,e[5]=r*c,e[9]=u*h-m,e[2]=m*h-u,e[6]=o*c,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hm,t,Vm)}lookAt(t,e,n){let i=this.elements;if(Cn.subVectors(t,e),Cn.lengthSq()===0)Cn.z=1;if(Cn.normalize(),Wi.crossVectors(n,Cn),Wi.lengthSq()===0){if(Math.abs(n.z)===1)Cn.x+=0.0001;else Cn.z+=0.0001;Cn.normalize(),Wi.crossVectors(n,Cn)}return Wi.normalize(),No.crossVectors(Cn,Wi),i[0]=Wi.x,i[4]=No.x,i[8]=Cn.x,i[1]=Wi.y,i[5]=No.y,i[9]=Cn.y,i[2]=Wi.z,i[6]=No.z,i[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],m=n[2],_=n[6],b=n[10],p=n[14],g=n[3],w=n[7],M=n[11],S=n[15],A=i[0],E=i[4],f=i[8],y=i[12],R=i[1],L=i[5],I=i[9],k=i[13],U=i[2],F=i[6],B=i[10],Y=i[14],O=i[3],tt=i[7],X=i[11],J=i[15];return s[0]=r*A+o*R+a*U+l*O,s[4]=r*E+o*L+a*F+l*tt,s[8]=r*f+o*I+a*B+l*X,s[12]=r*y+o*k+a*Y+l*J,s[1]=c*A+h*R+d*U+u*O,s[5]=c*E+h*L+d*F+u*tt,s[9]=c*f+h*I+d*B+u*X,s[13]=c*y+h*k+d*Y+u*J,s[2]=m*A+_*R+b*U+p*O,s[6]=m*E+_*L+b*F+p*tt,s[10]=m*f+_*I+b*B+p*X,s[14]=m*y+_*k+b*Y+p*J,s[3]=g*A+w*R+M*U+S*O,s[7]=g*E+w*L+M*F+S*tt,s[11]=g*f+w*I+M*B+S*X,s[15]=g*y+w*k+M*Y+S*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],l=t[13],c=t[2],h=t[6],d=t[10],u=t[14],m=t[3],_=t[7],b=t[11],p=t[15],g=a*u-l*d,w=o*u-l*h,M=o*d-a*h,S=r*u-l*c,A=r*d-a*c,E=r*h-o*c;return e*(_*g-b*w+p*M)-n*(m*g-b*S+p*A)+i*(m*w-_*S+p*E)-s*(m*M-_*A+b*E)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],a=t[2],l=t[6],c=t[10];return e*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=t[9],d=t[10],u=t[11],m=t[12],_=t[13],b=t[14],p=t[15],g=e*o-n*r,w=e*a-i*r,M=e*l-s*r,S=n*a-i*o,A=n*l-s*o,E=i*l-s*a,f=c*_-h*m,y=c*b-d*m,R=c*p-u*m,L=h*b-d*_,I=h*p-u*_,k=d*p-u*b,U=g*k-w*I+M*L+S*R-A*y+E*f;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/U;return t[0]=(o*k-a*I+l*L)*F,t[1]=(i*I-n*k-s*L)*F,t[2]=(_*E-b*A+p*S)*F,t[3]=(d*A-h*E-u*S)*F,t[4]=(a*R-r*k-l*y)*F,t[5]=(e*k-i*R+s*y)*F,t[6]=(b*M-m*E-p*w)*F,t[7]=(c*E-d*M+u*w)*F,t[8]=(r*I-o*R+l*f)*F,t[9]=(n*R-e*I-s*f)*F,t[10]=(m*A-_*M+p*g)*F,t[11]=(h*M-c*A-u*g)*F,t[12]=(o*y-r*L-a*f)*F,t[13]=(e*L-n*y+i*f)*F,t[14]=(_*w-m*S-b*g)*F,t[15]=(c*S-h*w+d*g)*F,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:o,z:a}=t,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=e,l=s+s,c=r+r,h=o+o,d=s*l,u=s*c,m=s*h,_=r*c,b=r*h,p=o*h,g=a*l,w=a*c,M=a*h,{x:S,y:A,z:E}=n;return i[0]=(1-(_+p))*S,i[1]=(u+M)*S,i[2]=(m-w)*S,i[3]=0,i[4]=(u-M)*A,i[5]=(1-(d+p))*A,i[6]=(b+g)*A,i[7]=0,i[8]=(m+w)*E,i[9]=(b-g)*E,i[10]=(1-(d+_))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=qs.set(i[0],i[1],i[2]).length(),o=qs.set(i[4],i[5],i[6]).length(),a=qs.set(i[8],i[9],i[10]).length();if(s<0)r=-r;jn.copy(this);let l=1/r,c=1/o,h=1/a;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=c,jn.elements[5]*=c,jn.elements[6]*=c,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,e.setFromRotationMatrix(jn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),m,_;if(a)m=s/(r-s),_=r*s/(r-s);else if(o===2000)m=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===2001)m=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),m,_;if(a)m=1/(r-s),_=r/(r-s);else if(o===2000)m=-2/(r-s),_=-(r+s)/(r-s);else if(o===2001)m=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var qs=new P,jn=new Re,Hm=new P(0,0,0),Vm=new P(1,1,1),Wi=new P,No=new P,Cn=new P,Fu=new Re,Ou=new xn;class gi{constructor(t=0,e=0,n=0,i=gi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(e){case"XYZ":if(this._y=Math.asin(re(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-re(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,u),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(re(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-re(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(re(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,u);break;case"XZY":if(this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return Fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gi.DEFAULT_ORDER="XYZ";class ba{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Wm=0,Bu=new P,Ys=new xn,Ci=new Re,Uo=new P,Br=new P,Xm=new P,qm=new xn,ku=new P(1,0,0),zu=new P(0,1,0),Gu=new P(0,0,1),Hu={type:"added"},Ym={type:"removed"},Zs={type:"childadded",child:null},kl={type:"childremoved",child:null},zl=!0,Gl=!0;class _n extends yi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_n.DEFAULT_UP.clone();let t=new P,e=new gi,n=new xn,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Re},normalMatrix:{value:new ee}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=zl,this.matrixWorldAutoUpdate=Gl,this.matrixWorldNeedsUpdate=!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(ku,t)}rotateY(t){return this.rotateOnAxis(zu,t)}rotateZ(t){return this.rotateOnAxis(Gu,t)}translateOnAxis(t,e){return Bu.copy(t).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ku,t)}translateY(t){return this.translateOnAxis(zu,t)}translateZ(t){return this.translateOnAxis(Gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Uo.copy(t);else Uo.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ci.lookAt(Br,Uo,this.up);else Ci.lookAt(Uo,Br,this.up);if(this.quaternion.setFromRotationMatrix(Ci),i)Ci.extractRotation(i.matrixWorld),Ys.setFromRotationMatrix(Ci),this.quaternion.premultiply(Ys.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Jt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hu),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null;else Jt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ym),kl.child=t,this.dispatchEvent(kl),kl.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld);return t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hu),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,Xm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,qm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(t);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(t.shapes,h)}else s(t.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),l=r(t.textures),c=r(t.images),h=r(t.shapes),d=r(t.skeletons),u=r(t.animations),m=r(t.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(m.length>0)n.nodes=m}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gl=t}}_n.DEFAULT_UP=new P(0,1,0);class de extends _n{constructor(){super();this.isGroup=!0,this.type="Group"}}var Zm={type:"move"};class lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let _ of t.hand.values()){let b=e.getJointPose(_,n),p=this._getHandJoint(l,_);if(b!==null)p.matrix.fromArray(b.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=b.radius;p.visible=b!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,m=0.005;if(l.inputState.pinching&&d>u+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&d<=u-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(a!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(o!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(Zm)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},ps={h:0,s:0,l:0};function Hl(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class le{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ge.workingColorSpace){if(t=uh(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Hl(r,s,t+0.3333333333333333),this.g=Hl(r,s,t),this.b=Hl(r,s,t-0.3333333333333333)}return ge.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Kt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=pf[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else Kt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return ge.workingToColorSpace(un.copy(this),t),Math.round(re(un.r*255,0,255))*65536+Math.round(re(un.g*255,0,255))*256+Math.round(re(un.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(un.copy(this),e);let{r:n,g:i,b:s}=un,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=0.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return t.h=a,t.s=l,t.l=c,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t="srgb"){ge.workingToColorSpace(un.copy(this),t);let{r:e,g:n,b:i}=un;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(Qn),t.getHSL(ps),Qn.s===0)Qn.h=ps.h;if(ps.s===0)ps.h=Qn.h;let n=qr(Qn.h,ps.h,e),i=qr(Qn.s,ps.s,e),s=qr(Qn.l,ps.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var un=new le;le.NAMES=pf;class fr extends _n{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var ti=new P,Pi=new P,Vl=new P,Ii=new P,$s=new P,Js=new P,Vu=new P,Wl=new P,Xl=new P,ql=new P,Yl=new Ue,Zl=new Ue,$l=new Ue;class Ni{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ti.subVectors(t,e),i.cross(ti);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ti.subVectors(i,e),Pi.subVectors(n,e),Vl.subVectors(t,e);let r=ti.dot(ti),o=ti.dot(Pi),a=ti.dot(Vl),l=Pi.dot(Pi),c=Pi.dot(Vl),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*a-o*c)*d,m=(r*c-o*a)*d;return s.set(1-u-m,m,u)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Ii)===null)return!1;return Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,i,s,r,o,a){if(this.getBarycoord(t,e,n,i,Ii)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Ii.x),a.addScaledVector(r,Ii.y),a.addScaledVector(o,Ii.z),a}static getInterpolatedAttribute(t,e,n,i,s,r){return Yl.setScalar(0),Zl.setScalar(0),$l.setScalar(0),Yl.fromBufferAttribute(t,e),Zl.fromBufferAttribute(t,n),$l.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Yl,s.x),r.addScaledVector(Zl,s.y),r.addScaledVector($l,s.z),r}static isFrontFacing(t,e,n,i){return ti.subVectors(n,e),Pi.subVectors(t,e),ti.cross(Pi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ti.cross(Pi).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Ni.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ni.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Ni.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Ni.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ni.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;$s.subVectors(i,n),Js.subVectors(s,n),Wl.subVectors(t,n);let a=$s.dot(Wl),l=Js.dot(Wl);if(a<=0&&l<=0)return e.copy(n);Xl.subVectors(t,i);let c=$s.dot(Xl),h=Js.dot(Xl);if(c>=0&&h<=c)return e.copy(i);let d=a*h-c*l;if(d<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),e.copy(n).addScaledVector($s,r);ql.subVectors(t,s);let u=$s.dot(ql),m=Js.dot(ql);if(m>=0&&u<=m)return e.copy(s);let _=u*l-a*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Js,o);let b=c*m-u*h;if(b<=0&&h-c>=0&&u-m>=0)return Vu.subVectors(s,i),o=(h-c)/(h-c+(u-m)),e.copy(i).addScaledVector(Vu,o);let p=1/(b+_+d);return r=_*p,o=d*p,e.copy(n).addScaledVector($s,r).addScaledVector(Js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Bi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(t.isMesh===!0)t.getVertexPosition(r,ei);else ei.fromBufferAttribute(s,r);ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Fo.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Fo.copy(n.boundingBox)}Fo.applyMatrix4(t.matrixWorld),this.union(Fo)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(kr),Oo.subVectors(this.max,kr),Ks.subVectors(t.a,kr),js.subVectors(t.b,kr),Qs.subVectors(t.c,kr),!Jl($m,Ks,js,Qs,Oo))return!1;Xi.subVectors(js,Ks),qi.subVectors(Qs,js),ms.subVectors(Ks,Qs);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ms.z,ms.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ms.z,0,-ms.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ms.y,ms.x,0];if(!Jl(e,Ks,js,Qs,Oo))return!1;return Bo.crossVectors(Xi,qi),e=[Bo.x,Bo.y,Bo.z],Jl(e,Ks,js,Qs,Oo)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(ei).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Di=[new P,new P,new P,new P,new P,new P,new P,new P],ei=new P,Fo=new Bi,Ks=new P,js=new P,Qs=new P,Xi=new P,qi=new P,ms=new P,kr=new P,Oo=new P,Bo=new P,gs=new P,$m=[1,0,0,0,1,0,0,0,1];function Jl(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){gs.fromArray(t,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=e.dot(gs),c=n.dot(gs),h=i.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ze=new P,ko=new at,Jm=0;class mi extends yi{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?dh(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ko.fromBufferAttribute(this,e),ko.applyMatrix3(t),this.setXY(e,ko.x,ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):df(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ff(t,this.array)}}class Sa extends mi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ma extends mi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ce extends mi{constructor(t,e,n){super(new Float32Array(t),e,n)}}var Km=new Bi,zr=new P,Kl=new P;class Cs{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else Km.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);let e=zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(zr,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Kl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(Kl)),this.expandByPoint(zr.copy(t.center).sub(Kl));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var jm=0,zn=new Re,jl=new _n,tr=new P,Pn=new Bi,Gr=new Bi,di=new P,zo=new P,Go=new P;class vn extends yi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((bm(t))?Ma:Sa)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ee().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return jl.lookAt(t),jl.updateMatrix(),this.applyMatrix4(jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Bi;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Pn.setFromBufferAttribute(s),this.morphTargetsRelative)zo.addVectors(this.boundingBox.min,Pn.min),Go.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(zo),this.boundingBox.expandByPoint(Go);else this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Cs;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];if(Gr.setFromBufferAttribute(o),this.morphTargetsRelative)zo.addVectors(Pn.min,Gr.min),Go.addVectors(Pn.max,Gr.max),Pn.expandByPoint(zo),Pn.expandByPoint(Go);else Pn.expandByPoint(Gr.min),Pn.expandByPoint(Gr.max)}Pn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)di.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(di));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(di.fromBufferAttribute(o,l),a)tr.fromBufferAttribute(t,l),di.add(tr);i=Math.max(i,n.distanceToSquared(di))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new mi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let y=0;y<n.count;y++)o[y]=new P,a[y]=new P;let c=new P,h=new P,d=new P,u=new at,m=new at,_=new at,b=new P,p=new P;function g(y,R,L){l[y]=l[R]=l[L]=1,c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,L),u.fromBufferAttribute(s,y),m.fromBufferAttribute(s,R),_.fromBufferAttribute(s,L),h.sub(c),d.sub(c),m.sub(u),_.sub(u);let I=1/(m.x*_.y-_.x*m.y);if(!isFinite(I))return;b.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(I),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(I),o[y].add(b),o[R].add(b),o[L].add(b),a[y].add(p),a[R].add(p),a[L].add(p)}let w=this.groups;if(w.length===0)w=[{start:0,count:t.count}];for(let y=0,R=w.length;y<R;++y){let L=w[y],{start:I,count:k}=L;for(let U=I,F=Math.min(t.count,I+k);U<F;U+=3)g(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new P,S=new P,A=new P,E=new P;function f(y){A.fromBufferAttribute(i,y),E.copy(A);let R=o[y];if(M.copy(R),M.sub(A.multiplyScalar(A.dot(R))).normalize(),M.lengthSq()===0){if(Math.abs(E.x)<0.9)M.set(1,0,0);else M.set(0,1,0);M.crossVectors(E,M).normalize()}S.crossVectors(E,R);let I=S.dot(a[y])<0?-1:1;r.setXYZW(y,M.x,M.y,M.z,I)}for(let y=0,R=n.count;y<R;++y)if(l[y])f(y);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new mi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new P,s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),_=t.getX(d+1),b=t.getX(d+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,m),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),o.add(c),a.add(c),l.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)di.fromBufferAttribute(t,e),di.normalize(),t.setXYZ(e,di.x,di.y,di.z)}toNonIndexed(){function t(o,a){let{array:l,itemSize:c,normalized:h}=o,d=new l.constructor(a.length*c),u=0,m=0;for(let _=0,b=a.length;_<b;_++){if(o.isInterleavedBufferAttribute)u=a[_]*o.data.stride+o.offset;else u=a[_]*c;for(let p=0;p<c;p++)d[m++]=l[u++]}return new mi(d,c,h)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new vn,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=t(a,n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=t(d,n);a.push(u)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)t[l]=a[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let a in n){let l=n[a];t.data.attributes[a]=l.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(t.data))}if(c.length>0)i[a]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)t.data.boundingSphere=o.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=t.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Ql=new P,Qm=new P,tg=new ee;class Gn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ql.subVectors(n,e).cross(Qm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ql),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tg.getNormalMatrix(t),i=this.coplanarPoint(Ql).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var eg=0;class ji extends yi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new le().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new Gn().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new at().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Li=new P,tc=new P,Ho=new P,Vo=new P;class co{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){tc.copy(t).add(e).multiplyScalar(0.5),Ho.copy(e).sub(t).normalize(),Vo.copy(this.origin).sub(tc);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(Ho),o=Vo.dot(this.direction),a=-Vo.dot(Ho),l=Vo.lengthSq(),c=Math.abs(1-r*r),h,d,u,m;if(c>0)if(h=r*a-o,d=r*o-a,m=s*c,h>=0)if(d>=-m)if(d<=m){let _=1/c;h*=_,d*=_,u=h*(h+r*d+2*o)+d*(r*h+d+2*a)+l}else d=s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;else d=-s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;else if(d<=-m)h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-a),s),u=-h*h+d*(d+2*a)+l;else if(d<=m)h=0,d=Math.min(Math.max(-s,-a),s),u=d*(d+2*a)+l;else h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-a),s),u=-h*h+d*(d+2*a)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(tc).addScaledVector(Ho,d);return u}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),i=Li.dot(Li)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,e);return this.at(o,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l;else n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l;if(c>=0)s=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c;else s=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(t.min.z-d.z)*h,a=(t.max.z-d.z)*h;else o=(t.max.z-d.z)*h,a=(t.min.z-d.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,h=t.x-r.x,d=t.y-r.y,u=t.z-r.z,m=e.x-r.x,_=e.y-r.y,b=e.z-r.z,p=n.x-r.x,g=n.y-r.y,w=n.z-r.z,M=Math.abs(a),S=Math.abs(l),A=Math.abs(c),E,f,y,R,L,I,k,U,F,B,Y,O;if(M>=S&&M>=A)if(y=a,I=h,F=m,O=p,a>=0)E=l,f=c,R=d,L=u,k=_,U=b,B=g,Y=w;else E=c,f=l,R=u,L=d,k=b,U=_,B=w,Y=g;else if(S>=A)if(y=l,I=d,F=_,O=g,l>=0)E=c,f=a,R=u,L=h,k=b,U=m,B=w,Y=p;else E=a,f=c,R=h,L=u,k=m,U=b,B=p,Y=w;else if(y=c,I=u,F=b,O=w,c>=0)E=a,f=l,R=h,L=d,k=m,U=_,B=p,Y=g;else E=l,f=a,R=d,L=h,k=_,U=m,B=g,Y=p;if(y===0)return null;let tt=E/y,X=f/y,J=1/y,Ct=R-tt*I,bt=L-X*I,j=k-tt*F,rt=U-X*F,Pt=B-tt*O,ot=Y-X*O,ut=Pt*rt-ot*j,ht=Ct*ot-bt*Pt,Zt=j*bt-rt*Ct;if(i){if(ut<0||ht<0||Zt<0)return null}else if((ut<0||ht<0||Zt<0)&&(ut>0||ht>0||Zt>0))return null;let kt=ut+ht+Zt;if(kt===0)return null;let Nt=J*(ut*I+ht*F+Zt*O);if(kt>0?Nt<0:Nt>0)return null;return this.at(Nt/kt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ho extends ji{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Wu=new Re,_s=new co,Wo=new Cs,Xu=new P,Xo=new P,qo=new P,Yo=new P,qu=new P,Yu=new P,Zu=new P,Zo=new at,$o=new at,Jo=new at,ec=new Ue,Ko=new Ue,$u=new P,jo=new P;class We extends _n{constructor(t=new vn,e=new ho){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ko.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=a[l];if(h===0)continue;if(ec.fromBufferAttribute(r[l],e),o)Ko.addScaledVector(ec,h);else Ko.addScaledVector(ec.sub(n),h)}n.add(Ko)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),_s.copy(t.ray).recast(t.near),Wo.containsPoint(_s.origin)===!1){if(_s.intersectSphere(Wo,Xu)===null)return;if(_s.origin.distanceToSquared(Xu)>(t.far-t.near)**2)return}if(Wu.copy(s).invert(),_s.copy(t.ray).applyMatrix4(Wu),n.boundingBox!==null){if(_s.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,_s)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(o!==null)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){let b=d[m],p=r[b.materialIndex],g=Math.max(b.start,u.start),w=Math.min(o.count,Math.min(b.start+b.count,u.start+u.count));for(let M=g,S=w;M<S;M+=3){let A=o.getX(M),E=o.getX(M+1),f=o.getX(M+2);if(i=Qo(this,p,t,n,l,c,h,A,E,f),i)i.faceIndex=Math.floor(M/3),i.face.materialIndex=b.materialIndex,e.push(i)}}else{let m=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let b=m,p=_;b<p;b+=3){let g=o.getX(b),w=o.getX(b+1),M=o.getX(b+2);if(i=Qo(this,r,t,n,l,c,h,g,w,M),i)i.faceIndex=Math.floor(b/3),e.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){let b=d[m],p=r[b.materialIndex],g=Math.max(b.start,u.start),w=Math.min(a.count,Math.min(b.start+b.count,u.start+u.count));for(let M=g,S=w;M<S;M+=3){let A=M,E=M+1,f=M+2;if(i=Qo(this,p,t,n,l,c,h,A,E,f),i)i.faceIndex=Math.floor(M/3),i.face.materialIndex=b.materialIndex,e.push(i)}}else{let m=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let b=m,p=_;b<p;b+=3){let g=b,w=b+1,M=b+2;if(i=Qo(this,r,t,n,l,c,h,g,w,M),i)i.faceIndex=Math.floor(b/3),e.push(i)}}}}function ng(t,e,n,i,s,r,o,a){let l;if(e.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,e.side===0,a);if(l===null)return null;jo.copy(a),jo.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(jo);if(c<n.near||c>n.far)return null;return{distance:c,point:jo.clone(),object:t}}function Qo(t,e,n,i,s,r,o,a,l,c){t.getVertexAttribute("position",a,Xo),t.getVertexAttribute("position",l,qo),t.getVertexAttribute("position",c,Yo);let h=ng(t,e,n,i,Xo,qo,Yo,$u);if(h){let d=new P;if(Ni.getBarycoord($u,Xo,qo,Yo,d),s)t.getVertexAttribute("uv",a,Zo),t.getVertexAttribute("uv",l,$o),t.getVertexAttribute("uv",c,Jo),h.uv=new at().addScaledVector(Zo,d.x).addScaledVector($o,d.y).addScaledVector(Jo,d.z);if(r)t.getVertexAttribute("uv1",a,Zo),t.getVertexAttribute("uv1",l,$o),t.getVertexAttribute("uv1",c,Jo),h.uv1=new at().addScaledVector(Zo,d.x).addScaledVector($o,d.y).addScaledVector(Jo,d.z);if(o){if(t.getVertexAttribute("normal",a,qu),t.getVertexAttribute("normal",l,Yu),t.getVertexAttribute("normal",c,Zu),h.normal=new P().addScaledVector(qu,d.x).addScaledVector(Yu,d.y).addScaledVector(Zu,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a,b:l,c,normal:new P,materialIndex:0};Ni.getNormal(Xo,qo,Yo,u.normal),h.face=u,h.barycoord=d}return h}class wa extends rn{constructor(t=null,e=1,n=1,i,s,r,o,a,l=1003,c=1003,h,d){super(null,r,o,a,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class la extends mi{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var er=new Re,Ju=new Re,ta=[],Ku=new Bi,ig=new Re,Hr=new We,Vr=new Cs;class Ta extends We{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new la(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ig)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new Bi;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Ku.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(Ku)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Cs;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Vr.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,er),Ju.multiplyMatrices(n,er),Hr.matrixWorld=Ju,Hr.raycast(t,ta);for(let r=0,o=ta.length;r<o;r++){let a=ta[r];a.instanceId=s,a.object=this,e.push(a)}ta.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new la(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new wa(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*t;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var xs=new Cs,sg=new at(0.5,0.5),ea=new P;class ys{constructor(t=new Gn,e=new Gn,n=new Gn,i=new Gn,s=new Gn,r=new Gn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],m=s[8],_=s[9],b=s[10],p=s[11],g=s[12],w=s[13],M=s[14],S=s[15];if(i[0].setComponents(l-r,u-c,p-m,S-g).normalize(),i[1].setComponents(l+r,u+c,p+m,S+g).normalize(),i[2].setComponents(l+o,u+h,p+_,S+w).normalize(),i[3].setComponents(l-o,u-h,p-_,S-w).normalize(),n)i[4].setComponents(a,d,b,M).normalize(),i[5].setComponents(l-a,u-d,p-b,S-M).normalize();else if(i[4].setComponents(l-a,u-d,p-b,S-M).normalize(),e===2000)i[5].setComponents(l+a,u+d,p+b,S+M).normalize();else if(e===2001)i[5].setComponents(a,d,b,M).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=sg.distanceTo(t.center);return xs.radius=0.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ea.x=i.normal.x>0?t.max.x:t.min.x,ea.y=i.normal.y>0?t.max.y:t.min.y,ea.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var ju=new Re;class Ea{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(ju.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new ys;n[i].setFromProjectionMatrix(ju,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new ys;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new Ea().copy(this)}}class Aa extends rn{constructor(t=[],e=301,n,i,s,r,o,a,l,c){super(t,e,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ra extends rn{constructor(t,e,n,i,s,r,o,a,l){super(t,e,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qi extends rn{constructor(t,e,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ao(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Ca extends Qi{constructor(t,e=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,o,a,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Pa extends rn{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Xn extends vn{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,r,s,0),m("z","y","x",1,-1,n,e,-t,r,s,1),m("x","z","y",1,1,t,n,e,i,r,2),m("x","z","y",1,-1,t,n,-e,i,r,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2));function m(_,b,p,g,w,M,S,A,E,f,y){let R=M/E,L=S/f,I=M/2,k=S/2,U=A/2,F=E+1,B=f+1,Y=0,O=0,tt=new P;for(let X=0;X<B;X++){let J=X*L-k;for(let Ct=0;Ct<F;Ct++){let bt=Ct*R-I;tt[_]=bt*g,tt[b]=J*w,tt[p]=U,l.push(tt.x,tt.y,tt.z),tt[_]=0,tt[b]=0,tt[p]=A>0?1:-1,c.push(tt.x,tt.y,tt.z),h.push(Ct/E),h.push(1-X/f),Y+=1}}for(let X=0;X<f;X++)for(let J=0;J<E;J++){let Ct=d+J+F*X,bt=d+J+F*(X+1),j=d+(J+1)+F*(X+1),rt=d+(J+1)+F*X;a.push(Ct,bt,rt),a.push(bt,j,rt),O+=6}o.addGroup(u,O,y),u+=O,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ia extends vn{constructor(t=1,e=1,n=4,i=8,s=1){super();this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],o=[],a=[],l=[],c=e/2,h=Math.PI/2*t,d=e,u=2*h+d,m=n*2+s,_=i+1,b=new P,p=new P;for(let g=0;g<=m;g++){let w=0,M=0,S=0,A=0;if(g<=n){let y=g/n,R=y*Math.PI/2;M=-c-t*Math.cos(R),S=t*Math.sin(R),A=-t*Math.cos(R),w=y*h}else if(g<=n+s){let y=(g-n)/s;M=-c+y*e,S=t,A=0,w=h+y*d}else{let y=(g-n-s)/n,R=y*Math.PI/2;M=c+t*Math.sin(R),S=t*Math.cos(R),A=t*Math.sin(R),w=h+d+y*h}let E=Math.max(0,Math.min(1,w/u)),f=0;if(g===0)f=-0.5/i;else if(g===m)f=0.5/i;for(let y=0;y<=i;y++){let R=y/i,L=R*Math.PI*2,I=Math.sin(L),k=Math.cos(L);p.x=-S*k,p.y=M,p.z=S*I,o.push(p.x,p.y,p.z),b.set(-S*k,A,S*I),b.normalize(),a.push(b.x,b.y,b.z),l.push(R+f,E)}if(g>0){let y=(g-1)*_;for(let R=0;R<i;R++){let L=y+R,I=y+R+1,k=g*_+R,U=g*_+R+1;r.push(L,I,k),r.push(I,U,k)}}}this.setIndex(r),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(a,3)),this.setAttribute("uv",new Ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ia(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class pr extends vn{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],m=0,_=[],b=n/2,p=0;if(g(),r===!1){if(t>0)w(!0);if(e>0)w(!1)}this.setIndex(c),this.setAttribute("position",new Ce(h,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(u,2));function g(){let M=new P,S=new P,A=0,E=(e-t)/n;for(let f=0;f<=s;f++){let y=[],R=f/s,L=R*(e-t)+t;for(let I=0;I<=i;I++){let k=I/i,U=k*a+o,F=Math.sin(U),B=Math.cos(U);S.x=L*F,S.y=-R*n+b,S.z=L*B,h.push(S.x,S.y,S.z),M.set(F,E,B).normalize(),d.push(M.x,M.y,M.z),u.push(k,1-R),y.push(m++)}_.push(y)}for(let f=0;f<i;f++)for(let y=0;y<s;y++){let R=_[y][f],L=_[y+1][f],I=_[y+1][f+1],k=_[y][f+1];if(t>0||y!==0)c.push(R,L,k),A+=3;if(e>0||y!==s-1)c.push(L,I,k),A+=3}l.addGroup(p,A,0),p+=A}function w(M){let S=m,A=new at,E=new P,f=0,y=M===!0?t:e,R=M===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,b*R,0),d.push(0,R,0),u.push(0.5,0.5),m++;let L=m;for(let I=0;I<=i;I++){let U=I/i*a+o,F=Math.cos(U),B=Math.sin(U);E.x=y*B,E.y=b*R,E.z=y*F,h.push(E.x,E.y,E.z),d.push(0,R,0),A.x=F*0.5+0.5,A.y=B*0.5*R+0.5,u.push(A.x,A.y),m++}for(let I=0;I<i;I++){let k=S+I,U=L+I;if(M===!0)c.push(U,U+1,k);else c.push(U+1,U,k);f+=3}l.addGroup(p,f,M===!0?1:2),p+=f}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,u=(r-c)/d;return(i+u)/(s-1)}getTangent(t,e){let i=t-0.0001,s=t+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=e||(r.isVector2?new at:new P);return a.copy(o).sub(r).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],s=[],r=[],o=new P,a=new Re;for(let u=0;u<=t;u++){let m=u/t;i[u]=this.getTangentAt(m,new P)}s[0]=new P,r[0]=new P;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(d<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(re(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(a.makeRotationAxis(o,m))}r[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(re(s[0].dot(s[t]),-1,1));if(u/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0)u=-u;for(let m=1;m<=t;m++)s[m].applyMatrix4(a.makeRotationAxis(i[m],u*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class uo extends qn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(t,e=new at){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=a-this.aX,u=l-this.aY;a=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(a,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class _h extends uo{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function xh(){let t=0,e=0,n=0,i=0;function s(r,o,a,l){t=r,e=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,m*=h,s(o,a,u,m)},calc:function(r){let o=r*r,a=o*r;return t+e*r+n*o+i*a}}}var Qu=new P,td=new P,nc=new xh,ic=new xh,sc=new xh;class Dn extends qn{constructor(t=[],e=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else td.subVectors(i[0],i[1]).add(i[0]),l=td;let h=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else Qu.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Qu;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,m=Math.pow(l.distanceToSquared(h),u),_=Math.pow(h.distanceToSquared(d),u),b=Math.pow(d.distanceToSquared(c),u);if(_<0.0001)_=1;if(m<0.0001)m=_;if(b<0.0001)b=_;nc.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,m,_,b),ic.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,m,_,b),sc.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,m,_,b)}else if(this.curveType==="catmullrom")nc.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),ic.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),sc.initCatmullRom(l.z,h.z,d.z,c.z,this.tension);return n.set(nc.calc(a),ic.calc(a),sc.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ed(t,e,n,i,s){let r=(i-e)*0.5,o=(s-n)*0.5,a=t*t,l=t*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*t+n}function rg(t,e){let n=1-t;return n*n*e}function og(t,e){return 2*(1-t)*t*e}function ag(t,e){return t*t*e}function Yr(t,e,n,i){return rg(t,e)+og(t,n)+ag(t,i)}function lg(t,e){let n=1-t;return n*n*n*e}function cg(t,e){let n=1-t;return 3*n*n*t*e}function hg(t,e){return 3*(1-t)*t*t*e}function ug(t,e){return t*t*t*e}function Zr(t,e,n,i,s){return lg(t,e)+cg(t,n)+hg(t,i)+ug(t,s)}class Da extends qn{constructor(t=new at,e=new at,n=new at,i=new at){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Zr(t,i.x,s.x,r.x,o.x),Zr(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vh extends qn{constructor(t=new P,e=new P,n=new P,i=new P){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Zr(t,i.x,s.x,r.x,o.x),Zr(t,i.y,s.y,r.y,o.y),Zr(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class La extends qn{constructor(t=new at,e=new at){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yh extends qn{constructor(t=new P,e=new P){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Na extends qn{constructor(t=new at,e=new at,n=new at){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Yr(t,i.x,s.x,r.x),Yr(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ua extends qn{constructor(t=new P,e=new P,n=new P){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Yr(t,i.x,s.x,r.x),Yr(t,i.y,s.y,r.y),Yr(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fa extends qn{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(ed(o,a.x,l.x,c.x,h.x),ed(o,a.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new at().fromArray(i))}return this}}var ca=Object.freeze({__proto__:null,ArcCurve:_h,CatmullRomCurve3:Dn,CubicBezierCurve:Da,CubicBezierCurve3:vh,EllipseCurve:uo,LineCurve:La,LineCurve3:yh,QuadraticBezierCurve:Na,QuadraticBezierCurve3:Ua,SplineCurve:Fa});class bh extends qn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ca[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,a=r.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];if(n&&n.equals(c))continue;e.push(c),n=c}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ca[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Jr extends bh{constructor(t){super();if(this.type="Path",this.currentPoint=new at,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new La(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Na(this.currentPoint.clone(),new at(t,e),new at(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let o=new Da(this.currentPoint.clone(),new at(t,e),new at(n,i),new at(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Fa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+o,e+a,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,s,r,o,a),this}absellipse(t,e,n,i,s,r,o,a){let l=new uo(t,e,n,i,s,r,o,a);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ts extends Jr{constructor(t){super(t);this.uuid=Rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Jr().fromJSON(i))}return this}}function dg(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=mf(t,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i)r=_g(t,e,r,n);if(t.length>80*n){a=t[0],l=t[1];let h=a,d=l;for(let u=n;u<s;u+=n){let m=t[u],_=t[u+1];if(m<a)a=m;if(_<l)l=_;if(m>h)h=m;if(_>d)d=_}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Kr(r,o,n,a,l,c,0),o}function mf(t,e,n,i,s){let r;if(s===Rg(t,e,n,i)>0)for(let o=e;o<n;o+=i)r=nd(o/i|0,t[o],t[o+1],r);else for(let o=n-i;o>=e;o-=i)r=nd(o/i|0,t[o],t[o+1],r);if(r&&lr(r,r.next))Qr(r),r=r.next;return r}function bs(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(lr(n,n.next)||ke(n.prev,n,n.next)===0)){if(Qr(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Kr(t,e,n,i,s,r,o){if(!t)return;if(!o&&r)Sg(t,i,s,r);let a=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(r?pg(t,i,s,r):fg(t)){e.push(l.i,t.i,c.i),Qr(t),t=c.next,a=c.next;continue}if(t=c,t===a){if(!o)Kr(bs(t),e,n,i,s,r,1);else if(o===1)t=mg(bs(t),e),Kr(t,e,n,i,s,r,2);else if(o===2)gg(t,e,n,i,s,r);break}}}function fg(t){let e=t.prev,n=t,i=t.next;if(ke(e,n,i)>=0)return!1;let s=e.x,r=n.x,o=i.x,a=e.y,l=n.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),m=Math.max(a,l,c),_=i.next;while(_!==e){if(_.x>=h&&_.x<=u&&_.y>=d&&_.y<=m&&Wr(s,a,r,l,o,c,_.x,_.y)&&ke(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function pg(t,e,n,i){let s=t.prev,r=t,o=t.next;if(ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,m=Math.min(a,l,c),_=Math.min(h,d,u),b=Math.max(a,l,c),p=Math.max(h,d,u),g=oc(m,_,e,n,i),w=oc(b,p,e,n,i),{prevZ:M,nextZ:S}=t;while(M&&M.z>=g&&S&&S.z<=w){if(M.x>=m&&M.x<=b&&M.y>=_&&M.y<=p&&M!==s&&M!==o&&Wr(a,h,l,d,c,u,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;if(M=M.prevZ,S.x>=m&&S.x<=b&&S.y>=_&&S.y<=p&&S!==s&&S!==o&&Wr(a,h,l,d,c,u,S.x,S.y)&&ke(S.prev,S,S.next)>=0)return!1;S=S.nextZ}while(M&&M.z>=g){if(M.x>=m&&M.x<=b&&M.y>=_&&M.y<=p&&M!==s&&M!==o&&Wr(a,h,l,d,c,u,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.prevZ}while(S&&S.z<=w){if(S.x>=m&&S.x<=b&&S.y>=_&&S.y<=p&&S!==s&&S!==o&&Wr(a,h,l,d,c,u,S.x,S.y)&&ke(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function mg(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!lr(i,s)&&_f(i,n,n.next,s)&&jr(i,s)&&jr(s,i))e.push(i.i,n.i,s.i),Qr(n),Qr(n.next),n=t=s;n=n.next}while(n!==t);return bs(n)}function gg(t,e,n,i,s,r){let o=t;do{let a=o.next.next;while(a!==o.prev){if(o.i!==a.i&&Tg(o,a)){let l=xf(o,a);o=bs(o,o.next),l=bs(l,l.next),Kr(o,e,n,i,s,r,0),Kr(l,e,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==t)}function _g(t,e,n,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:t.length,c=mf(t,a,l,i,!1);if(c===c.next)c.steiner=!0;s.push(wg(c))}s.sort(xg);for(let r=0;r<s.length;r++)n=vg(s[r],n);return n}function xg(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function vg(t,e){let n=yg(t,e);if(!n)return e;let i=xf(n,t);return bs(i,i.next),bs(n,n.next)}function yg(t,e){let n=e,{x:i,y:s}=t,r=-1/0,o;if(lr(t,n))return n;do{if(lr(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,o=n.x<n.next.x?n:n.next,d===i)return o}}n=n.next}while(n!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&gf(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(jr(n,t)&&(d<h||d===h&&(n.x>o.x||n.x===o.x&&bg(o,n))))o=n,h=d}n=n.next}while(n!==a);return o}function bg(t,e){return ke(t.prev,t,e.prev)<0&&ke(e.next,t,t.next)<0}function Sg(t,e,n,i){let s=t;do{if(s.z===0)s.z=oc(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,Mg(s)}function Mg(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let o=i,a=0;for(let c=0;c<n;c++)if(a++,o=o.nextZ,!o)break;let l=n;while(a>0||l>0&&o){if(a!==0&&(l===0||!o||i.z<=o.z))s=i,i=i.nextZ,a--;else s=o,o=o.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=o}r.nextZ=null,n*=2}while(e>1);return t}function oc(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function wg(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function gf(t,e,n,i,s,r,o,a){return(s-o)*(e-a)>=(t-o)*(r-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function Wr(t,e,n,i,s,r,o,a){return!(t===o&&e===a)&&gf(t,e,n,i,s,r,o,a)}function Tg(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Eg(t,e)&&(jr(t,e)&&jr(e,t)&&Ag(t,e)&&(ke(t.prev,t,e.prev)||ke(t,e.prev,e))||lr(t,e)&&ke(t.prev,t,t.next)>0&&ke(e.prev,e,e.next)>0)}function ke(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function lr(t,e){return t.x===e.x&&t.y===e.y}function _f(t,e,n,i){let s=ia(ke(t,e,n)),r=ia(ke(t,e,i)),o=ia(ke(n,i,t)),a=ia(ke(n,i,e));if(s!==r&&o!==a)return!0;if(s===0&&na(t,n,e))return!0;if(r===0&&na(t,i,e))return!0;if(o===0&&na(n,t,i))return!0;if(a===0&&na(n,e,i))return!0;return!1}function na(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function ia(t){return t>0?1:t<0?-1:0}function Eg(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&_f(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function jr(t,e){return ke(t.prev,t,t.next)<0?ke(t,e,t.next)>=0&&ke(t,t.prev,e)>=0:ke(t,e,t.prev)<0||ke(t,t.next,e)<0}function Ag(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function xf(t,e){let n=ac(t.i,t.x,t.y),i=ac(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function nd(t,e,n,i){let s=ac(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Qr(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function ac(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rg(t,e,n,i){let s=0;for(let r=e,o=n-i;r<n;r+=i)s+=(t[o]-t[r])*(t[r+1]+t[o+1]),o=r;return s}class vf{static triangulate(t,e,n=2){return dg(t,e,n)}}class vs{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return vs.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];id(t),sd(n,t);let r=t.length;e.forEach(id);for(let a=0;a<e.length;a++)i.push(r),r+=e[a].length,sd(n,e[a]);let o=vf.triangulate(n,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}}function id(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function sd(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Oa extends vn{constructor(t=new ts([new at(0.5,0.5),new at(-0.5,0.5),new at(-0.5,-0.5),new at(0.5,-0.5)]),e={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];r(l)}this.setAttribute("position",new Ce(i,3)),this.setAttribute("uv",new Ce(s,2)),this.computeVertexNormals();function r(o){let a=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:0.2,m=e.bevelSize!==void 0?e.bevelSize:u-0.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,b=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:Cg,w,M=!1,S,A,E,f;if(p){w=p.getSpacedPoints(c),M=!0,d=!1;let Q=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(c,Q),A=new P,E=new P,f=new P}if(!d)b=0,u=0,m=0,_=0;let y=o.extractPoints(l),{shape:R,holes:L}=y;if(!vs.isClockWise(R))R=R.reverse();for(let Q=0,st=L.length;Q<st;Q++){let ct=L[Q];if(vs.isClockWise(ct))L[Q]=ct.reverse()}function k(Q){let Mt=Q[0];for(let St=1;St<=Q.length;St++){let zt=St%Q.length,Gt=Q[zt],ae=Gt.x-Mt.x,he=Gt.y-Mt.y,ve=ae*ae+he*he,N=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Mt.x),Math.abs(Mt.y)),Je=0.000000000000000000010000000000000001*N*N;if(ve<=Je){Q.splice(zt,1),St--;continue}Mt=Gt}}k(R),L.forEach(k);let U=L.length,F=R;for(let Q=0;Q<U;Q++){let st=L[Q];R=R.concat(st)}function B(Q,st,ct){if(!st)Jt("ExtrudeGeometry: vec does not exist");return Q.clone().addScaledVector(st,ct)}let Y=R.length;function O(Q,st,ct){let Mt,St,zt,Gt=Q.x-st.x,ae=Q.y-st.y,he=ct.x-Q.x,ve=ct.y-Q.y,N=Gt*Gt+ae*ae,Je=Gt*ve-ae*he;if(Math.abs(Je)>Number.EPSILON){let ie=Math.sqrt(N),qe=Math.sqrt(he*he+ve*ve),_t=st.x-ae/ie,Te=st.y+Gt/ie,$t=ct.x-ve/qe,te=ct.y+he/qe,Ke=(($t-_t)*ve-(te-Te)*he)/(Gt*ve-ae*he);Mt=_t+Gt*Ke-Q.x,St=Te+ae*Ke-Q.y;let T=Mt*Mt+St*St;if(T<=2)return new at(Mt,St);else zt=Math.sqrt(T/2)}else{let ie=!1;if(Gt>Number.EPSILON){if(he>Number.EPSILON)ie=!0}else if(Gt<-Number.EPSILON){if(he<-Number.EPSILON)ie=!0}else if(Math.sign(ae)===Math.sign(ve))ie=!0;if(ie)Mt=-ae,St=Gt,zt=Math.sqrt(N);else Mt=Gt,St=ae,zt=Math.sqrt(N/2)}return new at(Mt/zt,St/zt)}let tt=[];for(let Q=0,st=F.length,ct=st-1,Mt=Q+1;Q<st;Q++,ct++,Mt++){if(ct===st)ct=0;if(Mt===st)Mt=0;tt[Q]=O(F[Q],F[ct],F[Mt])}let X=[],J,Ct=tt.concat();for(let Q=0,st=U;Q<st;Q++){let ct=L[Q];J=[];for(let Mt=0,St=ct.length,zt=St-1,Gt=Mt+1;Mt<St;Mt++,zt++,Gt++){if(zt===St)zt=0;if(Gt===St)Gt=0;J[Mt]=O(ct[Mt],ct[zt],ct[Gt])}X.push(J),Ct=Ct.concat(J)}let bt;if(b===0)bt=vs.triangulateShape(F,L);else{let Q=[],st=[];for(let ct=0;ct<b;ct++){let Mt=ct/b,St=u*Math.cos(Mt*Math.PI/2),zt=m*Math.sin(Mt*Math.PI/2)+_;for(let Gt=0,ae=F.length;Gt<ae;Gt++){let he=B(F[Gt],tt[Gt],zt);if(ht(he.x,he.y,-St),Mt===0)Q.push(he)}for(let Gt=0,ae=U;Gt<ae;Gt++){let he=L[Gt];J=X[Gt];let ve=[];for(let N=0,Je=he.length;N<Je;N++){let ie=B(he[N],J[N],zt);if(ht(ie.x,ie.y,-St),Mt===0)ve.push(ie)}if(Mt===0)st.push(ve)}}bt=vs.triangulateShape(Q,st)}let j=bt.length,rt=m+_;for(let Q=0;Q<Y;Q++){let st=d?B(R[Q],Ct[Q],rt):R[Q];if(!M)ht(st.x,st.y,0);else E.copy(S.normals[0]).multiplyScalar(st.x),A.copy(S.binormals[0]).multiplyScalar(st.y),f.copy(w[0]).add(E).add(A),ht(f.x,f.y,f.z)}for(let Q=1;Q<=c;Q++)for(let st=0;st<Y;st++){let ct=d?B(R[st],Ct[st],rt):R[st];if(!M)ht(ct.x,ct.y,h/c*Q);else E.copy(S.normals[Q]).multiplyScalar(ct.x),A.copy(S.binormals[Q]).multiplyScalar(ct.y),f.copy(w[Q]).add(E).add(A),ht(f.x,f.y,f.z)}for(let Q=b-1;Q>=0;Q--){let st=Q/b,ct=u*Math.cos(st*Math.PI/2),Mt=m*Math.sin(st*Math.PI/2)+_;for(let St=0,zt=F.length;St<zt;St++){let Gt=B(F[St],tt[St],Mt);ht(Gt.x,Gt.y,h+ct)}for(let St=0,zt=L.length;St<zt;St++){let Gt=L[St];J=X[St];for(let ae=0,he=Gt.length;ae<he;ae++){let ve=B(Gt[ae],J[ae],Mt);if(!M)ht(ve.x,ve.y,h+ct);else ht(ve.x,ve.y+w[c-1].y,w[c-1].x+ct)}}}Pt(),ot();function Pt(){let Q=i.length/3;if(d){let st=0,ct=Y*st;for(let Mt=0;Mt<j;Mt++){let St=bt[Mt];Zt(St[2]+ct,St[1]+ct,St[0]+ct)}st=c+b*2,ct=Y*st;for(let Mt=0;Mt<j;Mt++){let St=bt[Mt];Zt(St[0]+ct,St[1]+ct,St[2]+ct)}}else{for(let st=0;st<j;st++){let ct=bt[st];Zt(ct[2],ct[1],ct[0])}for(let st=0;st<j;st++){let ct=bt[st];Zt(ct[0]+Y*c,ct[1]+Y*c,ct[2]+Y*c)}}n.addGroup(Q,i.length/3-Q,0)}function ot(){let Q=i.length/3,st=0;ut(F,st),st+=F.length;for(let ct=0,Mt=L.length;ct<Mt;ct++){let St=L[ct];ut(St,st),st+=St.length}n.addGroup(Q,i.length/3-Q,1)}function ut(Q,st){let ct=Q.length;while(--ct>=0){let Mt=ct,St=ct-1;if(St<0)St=Q.length-1;for(let zt=0,Gt=c+b*2;zt<Gt;zt++){let ae=Y*zt,he=Y*(zt+1),ve=st+Mt+ae,N=st+St+ae,Je=st+St+he,ie=st+Mt+he;kt(ve,N,Je,ie)}}}function ht(Q,st,ct){a.push(Q),a.push(st),a.push(ct)}function Zt(Q,st,ct){Nt(Q),Nt(st),Nt(ct);let Mt=i.length/3,St=g.generateTopUV(n,i,Mt-3,Mt-2,Mt-1);qt(St[0]),qt(St[1]),qt(St[2])}function kt(Q,st,ct,Mt){Nt(Q),Nt(st),Nt(Mt),Nt(st),Nt(ct),Nt(Mt);let St=i.length/3,zt=g.generateSideWallUV(n,i,St-6,St-3,St-2,St-1);qt(zt[0]),qt(zt[1]),qt(zt[3]),qt(zt[1]),qt(zt[2]),qt(zt[3])}function Nt(Q){i.push(a[Q*3+0]),i.push(a[Q*3+1]),i.push(a[Q*3+2])}function qt(Q){s.push(Q.x),s.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Pg(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new ca[i.type]().fromJSON(i);return new Oa(n,t.options)}}var Cg={generateTopUV:function(t,e,n,i,s){let r=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new at(r,o),new at(a,l),new at(c,h)]},generateSideWallUV:function(t,e,n,i,s,r){let o=e[n*3],a=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],m=e[s*3+1],_=e[s*3+2],b=e[r*3],p=e[r*3+1],g=e[r*3+2];if(Math.abs(a-h)<Math.abs(o-c))return[new at(o,1-l),new at(c,1-d),new at(u,1-_),new at(b,1-g)];else return[new at(a,1-l),new at(h,1-d),new at(m,1-_),new at(p,1-g)]}};function Pg(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class yn extends vn{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=t/o,d=e/a,u=[],m=[],_=[],b=[];for(let p=0;p<c;p++){let g=p*d-r;for(let w=0;w<l;w++){let M=w*h-s;m.push(M,-g,0),_.push(0,0,1),b.push(w/o),b.push(1-p/a)}}for(let p=0;p<a;p++)for(let g=0;g<o;g++){let w=g+l*p,M=g+l*(p+1),S=g+1+l*(p+1),A=g+1+l*p;u.push(w,M,A),u.push(M,S,A)}this.setIndex(u),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(_,3)),this.setAttribute("uv",new Ce(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Mn extends vn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],h=new P,d=new P,u=[],m=[],_=[],b=[];for(let p=0;p<=n;p++){let g=[],w=p/n,M=r+w*o,S=t*Math.cos(M),A=Math.sqrt(t*t-S*S),E=0;if(p===0&&r===0)E=0.5/e;else if(p===n&&a===Math.PI)E=-0.5/e;for(let f=0;f<=e;f++){let y=f/e,R=i+y*s;h.x=-A*Math.cos(R),h.y=S,h.z=A*Math.sin(R),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),b.push(y+E,1-w),g.push(l++)}c.push(g)}for(let p=0;p<n;p++)for(let g=0;g<e;g++){let w=c[p][g+1],M=c[p][g],S=c[p+1][g],A=c[p+1][g+1];if(p!==0||r>0)u.push(w,M,A);if(p!==n-1||a<Math.PI)u.push(M,S,A)}this.setIndex(u),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(_,3)),this.setAttribute("uv",new Ce(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class es extends vn{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],d=new P,u=new P,m=new P;for(let _=0;_<=n;_++){let b=r+_/n*o;for(let p=0;p<=i;p++){let g=p/i*s;u.x=(t+e*Math.cos(b))*Math.cos(g),u.y=(t+e*Math.cos(b))*Math.sin(g),u.z=e*Math.sin(b),l.push(u.x,u.y,u.z),d.x=t*Math.cos(g),d.y=t*Math.sin(g),m.subVectors(u,d).normalize(),c.push(m.x,m.y,m.z),h.push(p/i),h.push(_/n)}}for(let _=1;_<=n;_++)for(let b=1;b<=i;b++){let p=(i+1)*_+b-1,g=(i+1)*(_-1)+b-1,w=(i+1)*(_-1)+b,M=(i+1)*_+b;a.push(p,g,M),a.push(g,w,M)}this.setIndex(a),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new es(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Ln extends vn{constructor(t=new Ua(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new P,a=new P,l=new at,c=new P,h=[],d=[],u=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Ce(h,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(u,2));function _(){for(let w=0;w<e;w++)b(w);b(s===!1?e:0),g(),p()}function b(w){c=t.getPointAt(w/e,c);let M=r.normals[w],S=r.binormals[w];for(let A=0;A<=i;A++){let E=A/i*Math.PI*2,f=Math.sin(E),y=-Math.cos(E);a.x=y*M.x+f*S.x,a.y=y*M.y+f*S.y,a.z=y*M.z+f*S.z,a.normalize(),d.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,h.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=e;w++)for(let M=1;M<=i;M++){let S=(i+1)*(w-1)+(M-1),A=(i+1)*w+(M-1),E=(i+1)*w+M,f=(i+1)*(w-1)+M;m.push(S,A,f),m.push(A,E,f)}}function g(){for(let w=0;w<=e;w++)for(let M=0;M<=i;M++)l.x=w/e,l.y=M/i,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ln(new ca[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Ps(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(rd(s))if(s.isRenderTargetTexture)Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(rd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function pn(t){let e={};for(let n=0;n<t.length;n++){let i=Ps(t[n]);for(let s in i)e[s]=i[s]}return e}function rd(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Ig(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Sh(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return ge.workingColorSpace}var yf={clone:Ps,merge:pn},Dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ki extends ji{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dg,this.fragmentShader=Lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=Ig(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new le().setHex(i.value);break;case"v2":this.uniforms[n].value=new at().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Re().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Mh extends ki{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Is extends ji{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class mr extends ji{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class wh extends ji{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Th extends ji{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function nr(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function sa(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Ds{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];if(t<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let o=n+r>>>1;if(t<e[o])r=o;else n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Eh extends Ds{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,o=2*e-n;break;case 2402:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,a=2*n-e;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(i-e),_=m*m,b=_*m,p=-d*b+2*d*_-d*m,g=(1+d)*b+(-1.5-2*d)*_+(-0.5+d)*m+1,w=(-1-u)*b+(1.5+u)*_+0.5*m,M=u*b-u*_;for(let S=0;S!==o;++S)s[S]=p*r[c+S]+g*r[l+S]+w*r[a+S]+M*r[h+S];return s}}class Ah extends Ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=(n-e)/(i-e),h=1-c;for(let d=0;d!==o;++d)s[d]=r[l+d]*h+r[a+d]*c;return s}}class Rh extends Ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Ch extends Ds{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let m=(n-e)/(i-e),_=1-m;for(let b=0;b!==o;++b)s[b]=r[l+b]*_+r[a+b]*m;return s}let d=o*2,u=t-1;for(let m=0;m!==o;++m){let _=r[l+m],b=r[a+m],p=u*d+m*2,g=h[p],w=h[p+1],M=t*d+m*2,S=c[M],A=c[M+1],E=Ug(n,e,g,S,i);s[m]=bf(E,_,w,A,b)}return s}}function bf(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function Ng(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function Ug(t,e,n,i,s){let r=(t-e)/(s-e);for(let o=0;o<8;o++){let a=bf(r,e,n,i,s)-t;if(Math.abs(a)<0.0000000001)break;let l=Ng(r,e,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Yn{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=nr(e,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:nr(t.times,Array),values:nr(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(sa(t.settings))n.settings={inTangents:nr(t.settings.inTangents,Array),outTangents:nr(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ch(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(sa(this.settings))od(this.settings.inTangents,t),od(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(sa(this.settings))ad(this.settings.inTangents,t),ad(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Jt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Jt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){Jt("KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){Jt("KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0){if(Mm(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){Jt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(!i){let h=o*n,d=h-n,u=h+n;for(let m=0;m!==n;++m){let _=e[h+m];if(_!==e[d+m]||_!==e[u+m]){a=!0;break}}}else a=!0;if(a){if(o!==r){t[r]=t[o];let h=o*n,d=r*n;for(let u=0;u!==n;++u)e[d+u]=e[h+u]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)e[a+l]=e[o+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,sa(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function od(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function ad(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=2301;class Ls extends Yn{constructor(t,e,n){super(t,e,n)}}Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=2300;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;class Ph extends Yn{constructor(t,e,n,i){super(t,e,n,i)}}Ph.prototype.ValueTypeName="color";class Ih extends Yn{constructor(t,e,n,i){super(t,e,n,i)}}Ih.prototype.ValueTypeName="number";class Dh extends Ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),l=t*o;for(let c=l+o;l!==c;l+=4)xn.slerpFlat(s,0,r,l-o,r,l,a);return s}}class Ba extends Yn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Dh(this.times,this.values,this.getValueSize(),t)}}Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;class Ns extends Yn{constructor(t,e,n){super(t,e,n)}}Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=2300;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;class Lh extends Yn{constructor(t,e,n,i){super(t,e,n,i)}}Lh.prototype.ValueTypeName="vector";class Nh{constructor(t,e,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],m=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Sf=new Nh;class Uh{constructor(t){if(this.manager=t!==void 0?t:Sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Uh.DEFAULT_MATERIAL_NAME="__DEFAULT";class ka extends _n{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}var rc=new Re,ld=new P,cd=new P;class za{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ld.setFromMatrixPosition(t.matrixWorld),e.position.copy(ld),cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(rc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);e.multiply(rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var ra=new P,oa=new xn,fi=new P;class Ga extends _n{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(ra,oa,fi),fi.x===1&&fi.y===1&&fi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ra,oa,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(ra,oa,fi),fi.x===1&&fi.y===1&&fi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ra,oa,fi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Yi=new P,hd=new at,ud=new at;class dn extends Ga{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xr*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Xr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,hd,ud),e.subVectors(ud,hd)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xr*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,e-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=t*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Mf extends za{constructor(){super(new dn(90,1,0.5,500));this.isPointLightShadow=!0}}class Ha extends ka{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Mf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Va extends Ga{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class wf extends za{constructor(){super(new Va(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Wa extends ka{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new wf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var ir=-90,sr=1;class fo extends _n{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new dn(ir,sr,t,e);i.layers=this.layers,this.add(i);let s=new dn(ir,sr,t,e);s.layers=this.layers,this.add(s);let r=new dn(ir,sr,t,e);r.layers=this.layers,this.add(r);let o=new dn(ir,sr,t,e);o.layers=this.layers,this.add(o);let a=new dn(ir,sr,t,e);a.layers=this.layers,this.add(a);let l=new dn(ir,sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,a]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;if(t.isWebGLRenderer===!0)b=t.state.buffers.depth.getReversed();else b=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,3,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,4,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),b&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(h,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Fh extends dn{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var Oh="\\[\\]\\.:\\/",Fg=new RegExp("["+Oh+"]","g"),Bh="[^"+Oh+"]",Og="[^"+Oh.replace("\\.","")+"]",Bg=/((?:WC+[\/:])*)/.source.replace("WC",Bh),kg=/(WCOD+)?/.source.replace("WCOD",Og),zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),Gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),Hg=new RegExp("^"+Bg+kg+zg+Gg+"$"),Vg=["material","materials","bones","map"],aa=["__proto__","constructor","prototype"];class Tf{constructor(t,e,n){let i=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ee{constructor(t,e,n){this.path=e,this.parsedPath=n||Ee.parseTrackName(e),this.node=Ee.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Ee(t,e,n);else return new Ee.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fg,"")}static parseTrackName(t){let e=Hg.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Vg.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Ee.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(aa.includes(n)||aa.includes(e.objectIndex)||aa.includes(i)||aa.includes(s)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ee.Composite=Tf;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kb=new Float32Array(1);class po{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=re(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){if(this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(t,n),this.phi=Math.acos(re(e/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class Ef{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}class Xa extends yi{constructor(t,e=null){super();this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(this.domElement!==null)this.disconnect();this.domElement=t}disconnect(){}dispose(){}update(){}}function kh(t,e,n,i){let s=Wg(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Wg(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Kt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Zf(){let t=null,e=!1,n=null,i=null;function s(r,o){i=t.requestAnimationFrame(s),n(r,o)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Xg(t){let e=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,m=t.createBuffer();t.bindBuffer(c,m),t.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=t.HALF_FLOAT;else if(h instanceof Uint16Array)_=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=t.SHORT;else if(h instanceof Uint32Array)_=t.UNSIGNED_INT;else if(h instanceof Int32Array)_=t.INT;else if(h instanceof Int8Array)_=t.BYTE;else if(h instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(t.bindBuffer(h,l),u.length===0)t.bufferSubData(h,0,d);else{u.sort(s);let m=0;for(let _=1;_<u.length;_++){let b=u[m],p=u[_];if(p.start<=b.start+b.count+1)b.count=Math.max(b.count,p.start+p.count-b.start);else++m,u[m]=p}u.length=m+1;for(let _=0,b=u.length;_<b;_++){let p=u[_];t.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=e.get(l);if(!d||d.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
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
#endif`,Zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jg=`#ifdef USE_AOMAP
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
#endif`,Qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t0=`#ifdef USE_BATCHING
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
#endif`,e0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r0=`#ifdef USE_IRIDESCENCE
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
#endif`,o0=`#ifdef USE_BUMPMAP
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,m0=`#define PI 3.141592653589793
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
} // validated`,g0=`vec3 transformedNormal = objectNormal;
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
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",S0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D0=`#ifdef USE_GRADIENTMAP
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
}`,L0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,O0=`#ifdef USE_ANISOTROPY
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
#endif`,B0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H0=`PhysicalMaterial material;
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
#endif`,V0=`uniform sampler2D dfgLUT;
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
}`,W0=`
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e_=`#if defined( USE_POINTS_UV )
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
#endif`,n_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r_=`#if defined( USE_MORPHCOLORS )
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
#endif`,o_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`#ifdef USE_MORPHTARGETS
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
#endif`,l_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p_=`#ifdef USE_NORMALMAP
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
#endif`,m_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,__=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P_=`float getShadowMask() {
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
}`,I_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,L_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N_=`#ifdef USE_SKINNING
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
#endif`,U_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#ifdef USE_TRANSMISSION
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q_=`uniform sampler2D t2D;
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`uniform float backgroundBlurriness;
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`#include <common>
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
}`,j_=`#if DEPTH_PACKING == 3200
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
}`,Q_=`#define DISTANCE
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
}`,tx=`#define DISTANCE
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define MATCAP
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
}`,hx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,dx=`#define NORMAL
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
}`,fx=`#define PHONG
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
}`,px=`#define PHONG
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
}`,_x=`#define TOON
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
}`,xx=`#define TOON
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
}`,vx=`uniform float size;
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
}`,yx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Sx=`uniform vec3 color;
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
}`,Mx=`uniform float rotation;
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
}`,wx=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:qg,alphahash_pars_fragment:Yg,alphamap_fragment:Zg,alphamap_pars_fragment:$g,alphatest_fragment:Jg,alphatest_pars_fragment:Kg,aomap_fragment:jg,aomap_pars_fragment:Qg,batching_pars_vertex:t0,batching_vertex:e0,begin_vertex:n0,beginnormal_vertex:i0,bsdfs:s0,iridescence_fragment:r0,bumpmap_pars_fragment:o0,clipping_planes_fragment:a0,clipping_planes_pars_fragment:l0,clipping_planes_pars_vertex:c0,clipping_planes_vertex:h0,color_fragment:u0,color_pars_fragment:d0,color_pars_vertex:f0,color_vertex:p0,common:m0,defaultnormal_vertex:g0,displacementmap_pars_vertex:_0,displacementmap_vertex:x0,emissivemap_fragment:v0,emissivemap_pars_fragment:y0,colorspace_fragment:b0,colorspace_pars_fragment:S0,envmap_fragment:M0,envmap_common_pars_fragment:w0,envmap_pars_fragment:T0,envmap_pars_vertex:E0,envmap_physical_pars_fragment:O0,envmap_vertex:A0,fog_vertex:R0,fog_pars_vertex:C0,fog_fragment:P0,fog_pars_fragment:I0,gradientmap_pars_fragment:D0,lightmap_pars_fragment:L0,lights_lambert_fragment:N0,lights_lambert_pars_fragment:U0,lights_pars_begin:F0,lights_toon_fragment:B0,lights_toon_pars_fragment:k0,lights_phong_fragment:z0,lights_phong_pars_fragment:G0,lights_physical_fragment:H0,lights_physical_pars_fragment:V0,lights_fragment_begin:W0,lights_fragment_maps:X0,lights_fragment_end:q0,lightprobes_pars_fragment:Y0,logdepthbuf_fragment:Z0,logdepthbuf_pars_fragment:$0,logdepthbuf_pars_vertex:J0,logdepthbuf_vertex:K0,map_fragment:j0,map_pars_fragment:Q0,map_particle_fragment:t_,map_particle_pars_fragment:e_,metalnessmap_fragment:n_,metalnessmap_pars_fragment:i_,morphinstance_vertex:s_,morphcolor_vertex:r_,morphnormal_vertex:o_,morphtarget_pars_vertex:a_,morphtarget_vertex:l_,normal_fragment_begin:c_,normal_fragment_maps:h_,normal_pars_fragment:u_,normal_pars_vertex:d_,normal_vertex:f_,normalmap_pars_fragment:p_,clearcoat_normal_fragment_begin:m_,clearcoat_normal_fragment_maps:g_,clearcoat_pars_fragment:__,iridescence_pars_fragment:x_,opaque_fragment:v_,packing:y_,premultiplied_alpha_fragment:b_,project_vertex:S_,dithering_fragment:M_,dithering_pars_fragment:w_,roughnessmap_fragment:T_,roughnessmap_pars_fragment:E_,shadowmap_pars_fragment:A_,shadowmap_pars_vertex:R_,shadowmap_vertex:C_,shadowmask_pars_fragment:P_,skinbase_vertex:I_,skinning_pars_vertex:D_,skinning_vertex:L_,skinnormal_vertex:N_,specularmap_fragment:U_,specularmap_pars_fragment:F_,tonemapping_fragment:O_,tonemapping_pars_fragment:B_,transmission_fragment:k_,transmission_pars_fragment:z_,uv_pars_fragment:G_,uv_pars_vertex:H_,uv_vertex:V_,worldpos_vertex:W_,background_vert:X_,background_frag:q_,backgroundCube_vert:Y_,backgroundCube_frag:Z_,cube_vert:$_,cube_frag:J_,depth_vert:K_,depth_frag:j_,distance_vert:Q_,distance_frag:tx,equirect_vert:ex,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ox,meshlambert_vert:ax,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:hx,meshnormal_vert:ux,meshnormal_frag:dx,meshphong_vert:fx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:_x,meshtoon_frag:xx,points_vert:vx,points_frag:yx,shadow_vert:bx,shadow_frag:Sx,sprite_vert:Mx,sprite_frag:wx};class $a extends Wn{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Aa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xn(5,5,5),s=new ki({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Ss});s.uniforms.tEquirect.value=e;let r=new We(i,s),o=e.minFilter;if(e.minFilter===dr)e.minFilter=Vn;return new fo(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class Vh{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new fo(1,10,null),this._boxMesh=new We(new Xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===Ms||t.mapping===Ji){if(this._cubemapMaterial===null)this._cubemapMaterial=Rf(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Af(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Rf(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Af(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Za(t,e,n){return new $a(t,{minFilter:dr,generateMipmaps:e,type:vi,colorSpace:ih,depthBuffer:n})}function _r(t,e,n){return new ki({name:t,uniforms:e,vertexShader:ce.cube_vert,fragmentShader:n,side:fn,blending:Ss,depthTest:!1,depthWrite:!1})}function Af(t){return _r(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rf(t){return _r(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tx=256,Cf=256,Ex=512;class $f{constructor(t){this._cubeMapGenerator=new Vh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(oo(6/s),16),Tx),o=Math.min(2*r,Cf),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Za(r,!1,!1),n.texture.minFilter=Vn;let h=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=Ax();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ms||t.mapping===Ji?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(oo(i),Cf),Ex);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Za(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Ax(){return _r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new at(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Si={basic:{uniforms:pn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:pn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:pn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:pn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:pn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new le(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:pn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:pn([Et.points,Et.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:pn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:pn([Et.common,Et.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:pn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:pn([Et.sprite,Et.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:pn([Et.common,Et.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:pn([Et.lights,Et.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Si.physical={uniforms:pn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var qa={r:0,b:0,g:0},Rx=new Re,Jf=new ee;Jf.set(-1,0,0,0,1,0,0,0,1);function Cx(t,e,n,i,s,r){let o=new le(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,m=new WeakMap,_=null;function b(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let f=E.mapping;if((f===Ms||f===Ji||f===io||f===so)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1)E=p(A);else E=e.get(E)}return E}function p(A){let E=A.background,f=m.get(A);if(f===void 0)f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(A,f);let y=A.backgroundBlurriness;if(f.texture!==E||f.version!==E.pmremVersion||f.blurriness!==y){let R=E.image;if(!(R&&(E.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(_===null)_=new $f(t);if(f.renderTarget=_.fromTexture(E,y,f.renderTarget),f.texture!==E){if(f.texture!==null)f.texture.removeEventListener("dispose",f.onTextureDispose);E.addEventListener("dispose",f.onTextureDispose),f.texture=E}f.version=E.pmremVersion,f.blurriness=y}return f.renderTarget.texture}function g(A){let E=!1,f=b(A);if(f===null)M(o,a);else if(f&&f.isColor)M(f,1),E=!0;let y=t.xr.getEnvironmentBlendMode();if(y==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(y==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||E)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function w(A,E){let f=b(E);if(f&&f.isCubeTexture){if(c===void 0)c=new We(new Xn(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:Ps(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(E.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Jf);if(c.material.toneMapped=ge.getTransfer(f.colorSpace)!==De,h!==f||d!==f.version||u!==t.toneMapping)c.material.needsUpdate=!0,h=f,d=f.version,u=t.toneMapping;c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)}else if(f&&f.isTexture){if(l===void 0)l=new We(new yn(2,2),new ki({name:"BackgroundMaterial",uniforms:Ps(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ge.getTransfer(f.colorSpace)!==De,f.matrixAutoUpdate===!0)f.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(f.matrix),h!==f||d!==f.version||u!==t.toneMapping)l.material.needsUpdate=!0,h=f,d=f.version,u=t.toneMapping;l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)}}function M(A,E){A.getRGB(qa,Sh(t)),n.buffers.color.setClear(qa.r,qa.g,qa.b,E,r)}function S(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(m=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return o},setClearColor:function(A,E=1){o.set(A),a=E,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,M(o,a)},render:g,addToRenderList:w,dispose:S}}function Px(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(I,k,U,F,B){let Y=!1,O=d(I,F,U,k);if(r!==O)r=O,c(r.object);if(Y=m(I,F,U,B),Y)_(I,F,U,B);if(B!==null)e.update(B,t.ELEMENT_ARRAY_BUFFER);if(Y||o){if(o=!1,S(I,k,U,F),B!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(B).buffer)}}function l(){return t.createVertexArray()}function c(I){return t.bindVertexArray(I)}function h(I){return t.deleteVertexArray(I)}function d(I,k,U,F){let B=F.wireframe===!0,Y=i[k.id];if(Y===void 0)Y={},i[k.id]=Y;let O=I.isInstancedMesh===!0?I.id:0,tt=Y[O];if(tt===void 0)tt={},Y[O]=tt;let X=tt[U.id];if(X===void 0)X={},tt[U.id]=X;let J=X[B];if(J===void 0)J=u(l()),X[B]=J;return J}function u(I){let k=[],U=[],F=[];for(let B=0;B<n;B++)k[B]=0,U[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:F,object:I,attributes:{},index:null}}function m(I,k,U,F){let B=r.attributes,Y=k.attributes,O=0,tt=U.getAttributes();for(let X in tt)if(tt[X].location>=0){let Ct=B[X],bt=Y[X];if(bt===void 0){if(X==="instanceMatrix"&&I.instanceMatrix)bt=I.instanceMatrix;if(X==="instanceColor"&&I.instanceColor)bt=I.instanceColor}if(Ct===void 0)return!0;if(Ct.attribute!==bt)return!0;if(bt&&Ct.data!==bt.data)return!0;O++}if(r.attributesNum!==O)return!0;if(r.index!==F)return!0;return!1}function _(I,k,U,F){let B={},Y=k.attributes,O=0,tt=U.getAttributes();for(let X in tt)if(tt[X].location>=0){let Ct=Y[X];if(Ct===void 0){if(X==="instanceMatrix"&&I.instanceMatrix)Ct=I.instanceMatrix;if(X==="instanceColor"&&I.instanceColor)Ct=I.instanceColor}let bt={};if(bt.attribute=Ct,Ct&&Ct.data)bt.data=Ct.data;B[X]=bt,O++}r.attributes=B,r.attributesNum=O,r.index=F}function b(){let I=r.newAttributes;for(let k=0,U=I.length;k<U;k++)I[k]=0}function p(I){g(I,0)}function g(I,k){let U=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;if(U[I]=1,F[I]===0)t.enableVertexAttribArray(I),F[I]=1;if(B[I]!==k)t.vertexAttribDivisor(I,k),B[I]=k}function w(){let I=r.newAttributes,k=r.enabledAttributes;for(let U=0,F=k.length;U<F;U++)if(k[U]!==I[U])t.disableVertexAttribArray(U),k[U]=0}function M(I,k,U,F,B,Y,O){if(O===!0)t.vertexAttribIPointer(I,k,U,B,Y);else t.vertexAttribPointer(I,k,U,F,B,Y)}function S(I,k,U,F){b();let B=F.attributes,Y=U.getAttributes(),O=k.defaultAttributeValues;for(let tt in Y){let X=Y[tt];if(X.location>=0){let J=B[tt];if(J===void 0){if(tt==="instanceMatrix"&&I.instanceMatrix)J=I.instanceMatrix;if(tt==="instanceColor"&&I.instanceColor)J=I.instanceColor}if(J!==void 0){let Ct=J.normalized,bt=J.itemSize,j=e.get(J);if(j===void 0)continue;let{buffer:rt,type:Pt,bytesPerElement:ot}=j,ut=Pt===t.INT||Pt===t.UNSIGNED_INT||J.gpuType===yc;if(J.isInterleavedBufferAttribute){let ht=J.data,Zt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,kt=J.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Nt=0;Nt<X.locationSize;Nt++)g(X.location+Nt,ht.meshPerAttribute);if(I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=ht.meshPerAttribute*ht.count}else for(let Nt=0;Nt<X.locationSize;Nt++)p(X.location+Nt);t.bindBuffer(t.ARRAY_BUFFER,rt);for(let Nt=0;Nt<X.locationSize;Nt++)M(X.location+Nt,bt/X.locationSize,Pt,Ct,Zt*ot,(kt+bt/X.locationSize*Nt)*ot,ut)}else{if(J.isInstancedBufferAttribute){for(let ht=0;ht<X.locationSize;ht++)g(X.location+ht,J.meshPerAttribute);if(I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=J.meshPerAttribute*J.count}else for(let ht=0;ht<X.locationSize;ht++)p(X.location+ht);t.bindBuffer(t.ARRAY_BUFFER,rt);for(let ht=0;ht<X.locationSize;ht++)M(X.location+ht,bt/X.locationSize,Pt,Ct,bt*ot,bt/X.locationSize*ht*ot,ut)}}else if(O!==void 0){let Ct=O[tt];if(Ct!==void 0)switch(Ct.length){case 2:t.vertexAttrib2fv(X.location,Ct);break;case 3:t.vertexAttrib3fv(X.location,Ct);break;case 4:t.vertexAttrib4fv(X.location,Ct);break;default:t.vertexAttrib1fv(X.location,Ct)}}}}w()}function A(){R();for(let I in i){let k=i[I];for(let U in k){let F=k[U];for(let B in F){let Y=F[B];for(let O in Y)h(Y[O].object),delete Y[O];delete F[B]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;let k=i[I.id];for(let U in k){let F=k[U];for(let B in F){let Y=F[B];for(let O in Y)h(Y[O].object),delete Y[O];delete F[B]}}delete i[I.id]}function f(I){for(let k in i){let U=i[k];for(let F in U){let B=U[F];if(B[I.id]===void 0)continue;let Y=B[I.id];for(let O in Y)h(Y[O].object),delete Y[O];delete B[I.id]}}}function y(I){for(let k in i){let U=i[k],F=I.isInstancedMesh===!0?I.id:0,B=U[F];if(B===void 0)continue;for(let Y in B){let O=B[Y];for(let tt in O)h(O[tt].object),delete O[tt];delete B[Y]}if(delete U[F],Object.keys(U).length===0)delete i[k]}}function R(){if(L(),o=!0,r===s)return;r=s,c(r.object)}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:f,initAttributes:b,enableAttribute:p,disableUnusedAttributes:w}}function Ix(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;t.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Dx(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){if(f!==Fi&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(f){let y=f===vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(f!==ni&&f!==xi&&!y&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(f){if(f==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";f="mediump"}if(f==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),g=t.getParameter(t.MAX_VERTEX_ATTRIBS),w=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:S,maxSamples:A,samples:E}}function Lx(t){let e=this,n=null,i=0,s=!1,r=!1,o=new Gn,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,m){let{clippingPlanes:_,clipIntersection:b,clipShadows:p}=d,g=t.get(d);if(!s||_===null||_.length===0||r&&!p)if(r)h(null);else c();else{let w=r?0:i,M=w*4,S=g.clippingState||null;l.value=S,S=h(_,u,M,m);for(let A=0;A!==M;++A)S[A]=n[A];g.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=w}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(d,u,m,_){let b=d!==null?d.length:0,p=null;if(b!==0){if(p=l.value,_!==!0||p===null){let g=m+b*4,w=u.matrixWorldInverse;if(a.getNormalMatrix(w),p===null||p.length<g)p=new Float32Array(g);for(let M=0,S=m;M!==b;++M,S+=4)o.copy(d[M]).applyMatrix4(w,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var Pf=256,Nx=3,Ux=20,Kf=256,jf=16,Fx=3,Ox=new P,Bx=new le;class gr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:o=Ox}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:m}=a,_=t.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null)t.background=a.getClearColor(Bx);let b=new fo(n,i,c);if(b.position.copy(o),b.update(a,t),a.autoClear=h,a.autoClearColor=d,a.autoClearDepth=u,a.autoClearStencil=m,t.background=_,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Pf,oo(t))}_fromTexture(t,e){if(t.mapping===Ms||t.mapping===Ji)this._setSize(t.image.length===0?Pf:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Za(t,!1,!1),n=Math.log2(t)-Nx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Za(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=kx(),this._integrationMaterial=zx();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/jf);for(let r=0;r<=n;r++){let o=gr.lodToRoughness(r,n);if(r>n-Fx)s.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let a=o>0?Math.log2(e)+0.5*Math.log2(6/(Kf*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=Gx();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function kx(){return _r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kf}u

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
	`)}function zx(){return _r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jf}},`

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
	`)}function Gx(){return _r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ux}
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
	`)}function Hx(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,m=!1){if(u===null||u===void 0)return null;if(m)return o(u);return r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===io||m===so)if(e.has(u)){let _=e.get(u).texture;return a(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let b=new $a(_.height);return b.fromEquirectangularTexture(t,u),e.set(u,b),u.addEventListener("dispose",c),a(b.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,_=m===io||m===so,b=m===Ms||m===Ji;if(_||b){let p=n.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g){if(i===null)i=new gr(t);return p=_?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),p.texture}else if(p!==void 0)return p.texture;else{let w=u.image;if(_&&w&&w.height>0||b&&w&&l(w)){if(i===null)i=new gr(t);return p=_?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),u.addEventListener("dispose",h),p.texture}else return null}}}return u}function a(u,m){if(m===io)u.mapping=Ms;else if(m===so)u.mapping=Ji;return u}function l(u){let m=0,_=6;for(let b=0;b<_;b++)if(u[b]!==void 0)m++;return m===_}function c(u){let m=u.target;m.removeEventListener("dispose",c);let _=e.get(m);if(_!==void 0)e.delete(m),_.dispose()}function h(u){let m=u.target;m.removeEventListener("dispose",h);let _=n.get(m);if(_!==void 0)n.delete(m),_.dispose()}function d(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function Vx(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)pi("WebGLRenderer: "+i+" extension not supported.");return s}}}function Wx(t,e,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((_)=>delete s[_]);function a(_){l(_.target)}function l(_){if(_.index!==null)e.remove(_.index);for(let p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let b=r.get(_);if(b)e.remove(b),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,b){if(s[b.id]!==void 0)return b;return b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),n.memory.geometries++,b}function h(_){let b=_.attributes;for(let p in b)e.update(b[p],t.ARRAY_BUFFER)}function d(_){let b=_.index,p=_.attributes.position,g=0;if(p===void 0)return;let w=b!==null?b.count:p.count-1,S=new(p.count>=65535?Ma:Sa)(Math.ceil(w/3)*6,1),A=S.array;if(b!==null){let f=b.array;g=b.version;for(let y=0,R=0;y<w;y+=3){let L=f[y+0],I=f[y+1],k=f[y+2];A[R++]=L,A[R++]=I,A[R++]=I,A[R++]=k,A[R++]=k,A[R++]=L}}else{g=p.version;for(let f=0,y=0;f<w;f+=3){let R=f+0,L=f+1,I=f+2;A[y++]=R,A[y++]=L,A[y++]=L,A[y++]=I,A[y++]=I,A[y++]=R}}S.version=g;let E=r.get(_);if(E)e.remove(E);r.set(_,S)}function u(_){let b=r.get(_);if(b){let p=_.index;if(p!==null){if(b.version<p.version)d(_)}}else d(_);return r.get(_)}function m(){for(let _ in s){let b=s[_].deref();if(b!==void 0)l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Xx(t,e,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){t.drawElements(i,u,r,d*o),n.update(u,i,1)}function c(d,u,m){if(m===0)return;t.drawElementsInstanced(i,u,r,d*o,m),n.update(u,i,m)}function h(d,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,m);let b=0;for(let p=0;p<m;p++)b+=u[p];n.update(b,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qx(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Yx(t,e,n){let i=new WeakMap,s=new Ue;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let R=function(){f.dispose(),i.delete(a),a.removeEventListener("dispose",R)};if(u!==void 0)u.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;if(m===!0)M=1;if(_===!0)M=2;if(b===!0)M=3;let S=a.attributes.position.count*M,A=1;if(S>e.maxTextureSize)A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize;let E=new Float32Array(S*A*4*d),f=new ya(E,S,A,d);f.type=xi,f.needsUpdate=!0;let y=M*4;for(let L=0;L<d;L++){let I=p[L],k=g[L],U=w[L],F=S*A*4*L;for(let B=0;B<I.count;B++){let Y=B*y;if(m===!0)s.fromBufferAttribute(I,B),E[F+Y+0]=s.x,E[F+Y+1]=s.y,E[F+Y+2]=s.z,E[F+Y+3]=0;if(_===!0)s.fromBufferAttribute(k,B),E[F+Y+4]=s.x,E[F+Y+5]=s.y,E[F+Y+6]=s.z,E[F+Y+7]=0;if(b===!0)s.fromBufferAttribute(U,B),E[F+Y+8]=s.x,E[F+Y+9]=s.y,E[F+Y+10]=s.z,E[F+Y+11]=U.itemSize===4?s.w:1}}u={count:d,texture:f,size:new at(S,A)},i.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let m=0;for(let b=0;b<c.length;b++)m+=c[b];let _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function Zx(t,e,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h)e.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let m=c.skeleton;if(r.get(m)!==h)m.update(),r.set(m,h)}return u}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var $x={[fc]:"LINEAR_TONE_MAPPING",[pc]:"REINHARD_TONE_MAPPING",[mc]:"CINEON_TONE_MAPPING",[no]:"ACES_FILMIC_TONE_MAPPING",[_c]:"AGX_TONE_MAPPING",[xc]:"NEUTRAL_TONE_MAPPING",[gc]:"CUSTOM_TONE_MAPPING"};function Jx(t,e,n,i,s,r){let o=new Wn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new vn;h.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let d=new Mh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new We(h,d),m=new Va(-1,1,1,-1,0,1),_=null,b=null,p=!1,g,w=null,M=[],S=!1,A=performance.now();this.setSize=function(E,f){if(o.setSize(E,f),a!==null)a.setSize(E,f);if(l!==null)l.setSize(E,f);for(let y=0;y<M.length;y++){let R=M[y];if(R.setSize)R.setSize(E,f)}},this.setEffects=function(E){M=E,S=M.length>0&&M[0].isRenderPass===!0;let{width:f,height:y}=o;if(M.length>0&&a===null)a=new Wn(f,y,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new Wn(f,y,{type:vi,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&M.some((L)=>L.needsDepthTexture===!0);if(R!==(o.depthTexture!==null)){if(R===!0&&c===null){if(c=new Qi(f,y),r===!0)c.format=Oi,c.type=ws}o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R}for(let L=0;L<M.length;L++){let I=M[L];if(I.setSize)I.setSize(f,y);if(R&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(E,f){if(p)return!1;if(E.toneMapping===_i&&M.length===0)return!1;if(w=f,f!==null){let{width:y,height:R}=f;if(o.width!==y||o.height!==R)this.setSize(y,R)}if(S===!1)E.setRenderTarget(o);return g=E.toneMapping,E.toneMapping=_i,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=g,p=!0;let f=performance.now(),y=(f-A)/1000;A=f;let R=o,L=a;for(let I=0;I<M.length;I++){let k=M[I];if(k.enabled===!1)continue;if(k.render(E,L,R,y),k.needsSwap!==!1)R=L,L=L===a?l:a}if(_!==E.outputColorSpace||b!==E.toneMapping){if(_=E.outputColorSpace,b=E.toneMapping,d.defines={},ge.getTransfer(_)===De)d.defines.SRGB_TRANSFER="";let I=$x[b];if(I)d.defines[I]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(w),E.render(u,m),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var Qf=new rn,tp=new Qi(1,1),ep=new Ca(1),np=new ya,ip=new gh,sp=new Aa,If=[],Df=[],Lf=new Float32Array(16),Nf=new Float32Array(9),Uf=new Float32Array(4);function xr(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=If[s];if(r===void 0)r=new Float32Array(s),If[s]=r;if(e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function Qe(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function tn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Ja(t,e){let n=Df[e];if(n===void 0)n=new Int32Array(e),Df[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Kx(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function jx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Qe(n,e))return;t.uniform2fv(this.addr,e),tn(n,e)}}function Qx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Qe(n,e))return;t.uniform3fv(this.addr,e),tn(n,e)}}function tv(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Qe(n,e))return;t.uniform4fv(this.addr,e),tn(n,e)}}function ev(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Qe(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),tn(n,e)}else{if(Qe(n,i))return;Uf.set(i),t.uniformMatrix2fv(this.addr,!1,Uf),tn(n,i)}}function nv(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Qe(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),tn(n,e)}else{if(Qe(n,i))return;Nf.set(i),t.uniformMatrix3fv(this.addr,!1,Nf),tn(n,i)}}function iv(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Qe(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),tn(n,e)}else{if(Qe(n,i))return;Lf.set(i),t.uniformMatrix4fv(this.addr,!1,Lf),tn(n,i)}}function sv(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function rv(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Qe(n,e))return;t.uniform2iv(this.addr,e),tn(n,e)}}function ov(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Qe(n,e))return;t.uniform3iv(this.addr,e),tn(n,e)}}function av(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Qe(n,e))return;t.uniform4iv(this.addr,e),tn(n,e)}}function lv(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function cv(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Qe(n,e))return;t.uniform2uiv(this.addr,e),tn(n,e)}}function hv(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Qe(n,e))return;t.uniform3uiv(this.addr,e),tn(n,e)}}function uv(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Qe(n,e))return;t.uniform4uiv(this.addr,e),tn(n,e)}}function Ka(t){if(t.version===0)t.compareFunction=ah,t.needsUpdate=!0;return t}function dv(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=Ka(tp);else r=Qf;n.setTexture2D(e||r,s)}function fv(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||ip,s)}function pv(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=Ka(ep);else r=sp;n.setTextureCube(e||r,s)}function mv(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||np,s)}function gv(t){switch(t){case 5126:return Kx;case 35664:return jx;case 35665:return Qx;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function _v(t,e){t.uniform1fv(this.addr,e)}function xv(t,e){let n=xr(e,this.size,2);t.uniform2fv(this.addr,n)}function vv(t,e){let n=xr(e,this.size,3);t.uniform3fv(this.addr,n)}function yv(t,e){let n=xr(e,this.size,4);t.uniform4fv(this.addr,n)}function bv(t,e){let n=xr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Sv(t,e){let n=xr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Mv(t,e){let n=xr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function wv(t,e){t.uniform1iv(this.addr,e)}function Tv(t,e){t.uniform2iv(this.addr,e)}function Ev(t,e){t.uniform3iv(this.addr,e)}function Av(t,e){t.uniform4iv(this.addr,e)}function Rv(t,e){t.uniform1uiv(this.addr,e)}function Cv(t,e){t.uniform2uiv(this.addr,e)}function Pv(t,e){t.uniform3uiv(this.addr,e)}function Iv(t,e){t.uniform4uiv(this.addr,e)}function Dv(t,e,n){let i=this.cache,s=e.length,r=Ja(n,s);if(!Qe(i,r))t.uniform1iv(this.addr,r),tn(i,r);let o;if(this.type===t.SAMPLER_2D_SHADOW)o=Ka(tp);else o=Qf;for(let a=0;a!==s;++a)n.setTexture2D(e[a]||o,r[a])}function Lv(t,e,n){let i=this.cache,s=e.length,r=Ja(n,s);if(!Qe(i,r))t.uniform1iv(this.addr,r),tn(i,r);for(let o=0;o!==s;++o)n.setTexture3D(e[o]||ip,r[o])}function Nv(t,e,n){let i=this.cache,s=e.length,r=Ja(n,s);if(!Qe(i,r))t.uniform1iv(this.addr,r),tn(i,r);let o;if(this.type===t.SAMPLER_CUBE_SHADOW)o=Ka(ep);else o=sp;for(let a=0;a!==s;++a)n.setTextureCube(e[a]||o,r[a])}function Uv(t,e,n){let i=this.cache,s=e.length,r=Ja(n,s);if(!Qe(i,r))t.uniform1iv(this.addr,r),tn(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||np,r[o])}function Fv(t){switch(t){case 5126:return _v;case 35664:return xv;case 35665:return vv;case 35666:return yv;case 35674:return bv;case 35675:return Sv;case 35676:return Mv;case 5124:case 35670:return wv;case 35667:case 35671:return Tv;case 35668:case 35672:return Ev;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Pv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Uv}}class rp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gv(e.type)}}class op{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fv(e.type)}}class ap{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(t,e[o.id],n)}}}var zh=/(\w+)(\])?(\[|\.)?/g;function Ff(t,e){t.seq.push(e),t.map[e.id]=e}function Ov(t,e,n){let i=t.name,s=i.length;zh.lastIndex=0;while(!0){let r=zh.exec(i),o=zh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){Ff(n,c===void 0?new rp(a,t,e):new op(a,t,e));break}else{let d=n.map[a];if(d===void 0)d=new ap(a),Ff(n,d);n=d}}}class _o{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=t.getActiveUniform(e,r),a=t.getUniformLocation(e,o.name);Ov(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let o=e[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function Of(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Bv=37297,kv=0;function zv(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Bf=new ee;function Gv(t){ge._getMatrix(Bf,ge.workingColorSpace,t);let e=`mat3( ${Bf.elements.map((n)=>n.toFixed(4))} )`;switch(ge.getTransfer(t)){case sh:return[e,"LinearTransferOETF"];case De:return[e,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function kf(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+zv(t.getShaderSource(e),a)}else return r}function Hv(t,e){let n=Gv(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vv={[fc]:"Linear",[pc]:"Reinhard",[mc]:"Cineon",[no]:"ACESFilmic",[_c]:"AgX",[xc]:"Neutral",[gc]:"Custom"};function Wv(t,e){let n=Vv[e];if(n===void 0)return Kt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ya=new P;function Xv(){ge.getLuminanceCoefficients(Ya);let t=Ya.x.toFixed(4),e=Ya.y.toFixed(4),n=Ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function qv(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function Yv(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function Zv(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;if(r.type===t.FLOAT_MAT2)a=2;if(r.type===t.FLOAT_MAT3)a=3;if(r.type===t.FLOAT_MAT4)a=4;n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function go(t){return t!==""}function zf(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gf(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $v=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(t){return t.replace($v,Jv)}function Jv(t,e){let n=ce[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hh(n)}var Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(t){return t.replace(Kv,jv)}function jv(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vf(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;if(t.precision==="highp")e+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")e+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")e+=`
#define LOW_PRECISION`;return e}var Qv={[to]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function ty(t){return Qv[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ey={[Ji]:"ENVMAP_MODE_REFRACTION"};function ny(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return ey[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iy={[Hd]:"ENVMAP_BLENDING_MULTIPLY",[Vd]:"ENVMAP_BLENDING_MIX",[Wd]:"ENVMAP_BLENDING_ADD"};function sy(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return iy[t.combine]||"ENVMAP_BLENDING_NONE"}function ry(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=ty(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ny(n),d=sy(n),u=qv(n),m=Yv(r),_=s.createProgram(),b,p,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(go).join(`
`),b.length>0)b+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(go).join(`
`),p.length>0)p+=`
`}else b=[Vf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),p=[Vf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==_i?"#define TONE_MAPPING":"",n.toneMapping!==_i?ce.tonemapping_pars_fragment:"",n.toneMapping!==_i?Wv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,Hv("linearToOutputTexel",n.outputColorSpace),Xv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(go).join(`
`);if(o=Hh(o),o=zf(o,n),o=Gf(o,n),a=Hh(a),a=zf(a,n),a=Gf(a,n),o=Hf(o),a=Hf(a),n.isRawShaderMaterial!==!0)g=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",n.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let w=g+b+o,M=g+p+a,S=Of(s,s.VERTEX_SHADER,w),A=Of(s,s.FRAGMENT_SHADER,M);if(s.attachShader(_,S),s.attachShader(_,A),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function E(L){if(t.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(A)||"",F=I.trim(),B=k.trim(),Y=U.trim(),O=!0,tt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,_,S,A);else{let X=kf(s,S,"vertex"),J=kf(s,A,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+X+`
`+J)}else if(F!=="")Kt("WebGLProgram: Program Info Log:",F);else if(B===""||Y==="")tt=!1;if(tt)L.diagnostics={runnable:O,programLog:F,vertexShader:{log:B,prefix:b},fragmentShader:{log:Y,prefix:p}}}s.deleteShader(S),s.deleteShader(A),f=new _o(s,_),y=Zv(s,_)}let f;this.getUniforms=function(){if(f===void 0)E(this);return f};let y;this.getAttributes=function(){if(y===void 0)E(this);return y};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(_,Bv);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=kv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=A,this}var oy=0;class lp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new cp(t),e.set(t,n);return n}}class cp{constructor(t){this.id=oy++,this.code=t,this.usedTimes=0}}function ay(t){return t===Es||t===_a||t===xa}function ly(t,e,n,i,s,r){let o=new ba,a=new lp,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){if(l.add(f),f===0)return"uv";return`uv${f}`}function _(f,y,R,L,I,k){let U=L.fog,F=I.geometry,B=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?L.environment:null,Y=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,O=e.get(f.envMap||B,Y),tt=u[f.type],X=i.precision;if(f.precision!==null){if(X=i.getMaxPrecision(f.precision),X!==f.precision)Kt("WebGLProgram.getParameters:",f.precision,"not supported, using",X,"instead.")}let J=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ct=J!==void 0?J.length:0,bt=0;if(F.morphAttributes.position!==void 0)bt=1;if(F.morphAttributes.normal!==void 0)bt=2;if(F.morphAttributes.color!==void 0)bt=3;let j,rt,Pt,ot;if(tt){let Tt=Si[tt];j=Tt.vertexShader,rt=Tt.fragmentShader}else{j=f.vertexShader,rt=f.fragmentShader;let Tt=a.getVertexShaderStage(f),ue=a.getFragmentShaderStage(f);a.update(f,Tt,ue),Pt=Tt.id,ot=ue.id}let ut=t.getRenderTarget(),ht=t.state.buffers.depth.getReversed(),Zt=I.isInstancedMesh===!0,kt=I.isBatchedMesh===!0,Nt=!!f.map,qt=!!f.matcap,Q=!!O,st=Q&&O.isPMREMTexture===!0,ct=!!f.aoMap,Mt=!!f.lightMap,St=!!f.bumpMap&&f.wireframe===!1,zt=!!f.normalMap,Gt=!!f.displacementMap,ae=!!f.emissiveMap,he=!!f.metalnessMap,ve=!!f.roughnessMap,N=f.anisotropy>0,Je=f.clearcoat>0,ie=f.diffuseRoughness>0,qe=f.dispersion>0,_t=f.retroreflectivity>0,Te=f.iridescence>0,$t=f.sheen>0,te=f.transmission>0,Ke=N&&!!f.anisotropyMap,T=Je&&!!f.clearcoatMap,x=Je&&!!f.clearcoatNormalMap,z=Je&&!!f.clearcoatRoughnessMap,it=ie&&!!f.diffuseRoughnessMap,et=Te&&!!f.iridescenceMap,ft=Te&&!!f.iridescenceThicknessMap,xt=$t&&!!f.sheenColorMap,q=$t&&!!f.sheenRoughnessMap,K=!!f.specularMap,mt=!!f.specularColorMap,Wt=!!f.specularIntensityMap,C=te&&!!f.transmissionMap,Z=te&&!!f.thicknessMap,nt=!!f.gradientMap,dt=!!f.alphaMap,wt=f.alphaTest>0,At=!!f.alphaHash,It=!!f.extensions,pt=_i;if(f.toneMapped){if(ut===null||ut.isXRRenderTarget===!0)pt=t.toneMapping}let se=st?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ht={shaderID:tt,shaderType:f.type,shaderName:f.name,vertexShader:j,fragmentShader:rt,defines:f.defines,customVertexShaderID:Pt,customFragmentShaderID:ot,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:X,batching:kt,batchingColor:kt&&I._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&I.instanceColor!==null,instancingMorph:Zt&&I.morphTexture!==null,outputColorSpace:ut===null?t.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Nt,matcap:qt,envMap:Q,envMapMode:Q&&O.mapping,envMapPMREM:st,envMapMaxLod:st?se.length-1:null,envMapSize:st?se[0].width:null,aoMap:ct,lightMap:Mt,bumpMap:St,normalMap:zt,displacementMap:Gt,emissiveMap:ae,normalMapObjectSpace:zt&&f.normalMapType===ef,normalMapTangentSpace:zt&&f.normalMapType===nh,packedNormalMap:zt&&f.normalMapType===nh&&ay(f.normalMap.format),metalnessMap:he,roughnessMap:ve,anisotropy:N,anisotropyMap:Ke,clearcoat:Je,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:z,diffuseRoughness:ie,diffuseRoughnessMap:it,dispersion:qe,retroreflection:_t,iridescence:Te,iridescenceMap:et,iridescenceThicknessMap:ft,sheen:$t,sheenColorMap:xt,sheenRoughnessMap:q,specularMap:K,specularColorMap:mt,specularIntensityMap:Wt,transmission:te,transmissionMap:C,thicknessMap:Z,gradientMap:nt,opaque:f.transparent===!1&&f.blending===eo&&f.alphaToCoverage===!1,alphaMap:dt,alphaTest:wt,alphaHash:At,combine:f.combine,mapUv:Nt&&m(f.map.channel),aoMapUv:ct&&m(f.aoMap.channel),lightMapUv:Mt&&m(f.lightMap.channel),bumpMapUv:St&&m(f.bumpMap.channel),normalMapUv:zt&&m(f.normalMap.channel),displacementMapUv:Gt&&m(f.displacementMap.channel),emissiveMapUv:ae&&m(f.emissiveMap.channel),metalnessMapUv:he&&m(f.metalnessMap.channel),roughnessMapUv:ve&&m(f.roughnessMap.channel),anisotropyMapUv:Ke&&m(f.anisotropyMap.channel),clearcoatMapUv:T&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:et&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:q&&m(f.sheenRoughnessMap.channel),specularMapUv:K&&m(f.specularMap.channel),specularColorMapUv:mt&&m(f.specularColorMap.channel),specularIntensityMapUv:Wt&&m(f.specularIntensityMap.channel),transmissionMapUv:C&&m(f.transmissionMap.channel),thicknessMapUv:Z&&m(f.thicknessMap.channel),alphaMapUv:dt&&m(f.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(zt||N),vertexNormals:!!F.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Nt||dt),fog:!!U,useFog:f.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||F.attributes.normal===void 0&&zt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ht,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:bt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter((Tt)=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:pt,decodeVideoTexture:Nt&&f.map.isVideoTexture===!0&&ge.getTransfer(f.map.colorSpace)===De,decodeVideoTextureEmissive:ae&&f.emissiveMap.isVideoTexture===!0&&ge.getTransfer(f.emissiveMap.colorSpace)===De,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Hn,flipSided:f.side===fn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:It&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&f.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function b(f){let y=[];if(f.shaderID)y.push(f.shaderID);else y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID);if(f.defines!==void 0)for(let R in f.defines)y.push(R),y.push(f.defines[R]);if(f.isRawShaderMaterial===!1)p(y,f),g(y,f);return y.push(f.customProgramCacheKey),y.join()}function p(f,y){f.push(y.precision),f.push(y.outputColorSpace),f.push(y.envMapMode),f.push(y.envMapPMREM),f.push(y.envMapMaxLod),f.push(y.envMapSize),f.push(y.mapUv),f.push(y.alphaMapUv),f.push(y.lightMapUv),f.push(y.aoMapUv),f.push(y.bumpMapUv),f.push(y.normalMapUv),f.push(y.displacementMapUv),f.push(y.emissiveMapUv),f.push(y.metalnessMapUv),f.push(y.roughnessMapUv),f.push(y.anisotropyMapUv),f.push(y.clearcoatMapUv),f.push(y.clearcoatNormalMapUv),f.push(y.clearcoatRoughnessMapUv),f.push(y.diffuseRoughnessMapUv),f.push(y.iridescenceMapUv),f.push(y.iridescenceThicknessMapUv),f.push(y.sheenColorMapUv),f.push(y.sheenRoughnessMapUv),f.push(y.specularMapUv),f.push(y.specularColorMapUv),f.push(y.specularIntensityMapUv),f.push(y.transmissionMapUv),f.push(y.thicknessMapUv),f.push(y.combine),f.push(y.fogExp2),f.push(y.sizeAttenuation),f.push(y.morphTargetsCount),f.push(y.numSunLights),f.push(y.numDirLights),f.push(y.numPointLights),f.push(y.numSpotLights),f.push(y.numSpotLightMaps),f.push(y.numHemiLights),f.push(y.numRectAreaLights),f.push(y.numSunLightShadows),f.push(y.numDirLightShadows),f.push(y.numPointLightShadows),f.push(y.numSpotLightShadows),f.push(y.numSpotLightShadowsWithMaps),f.push(y.numLightProbeGrids),f.push(y.shadowMapType),f.push(y.toneMapping),f.push(y.numClippingPlanes),f.push(y.numClipIntersection),f.push(y.depthPacking)}function g(f,y){if(o.disableAll(),y.instancing)o.enable(0);if(y.instancingColor)o.enable(1);if(y.instancingMorph)o.enable(2);if(y.matcap)o.enable(3);if(y.envMap)o.enable(4);if(y.normalMapObjectSpace)o.enable(5);if(y.normalMapTangentSpace)o.enable(6);if(y.clearcoat)o.enable(7);if(y.iridescence)o.enable(8);if(y.alphaTest)o.enable(9);if(y.vertexColors)o.enable(10);if(y.vertexAlphas)o.enable(11);if(y.vertexUv1s)o.enable(12);if(y.vertexUv2s)o.enable(13);if(y.vertexUv3s)o.enable(14);if(y.vertexTangents)o.enable(15);if(y.anisotropy)o.enable(16);if(y.alphaHash)o.enable(17);if(y.batching)o.enable(18);if(y.dispersion)o.enable(19);if(y.retroreflection)o.enable(24);if(y.diffuseRoughness)o.enable(25);if(y.batchingColor)o.enable(20);if(y.gradientMap)o.enable(21);if(y.packedNormalMap)o.enable(22);if(y.vertexNormals)o.enable(23);if(f.push(o.mask),o.disableAll(),y.fog)o.enable(0);if(y.useFog)o.enable(1);if(y.flatShading)o.enable(2);if(y.logarithmicDepthBuffer)o.enable(3);if(y.reversedDepthBuffer)o.enable(4);if(y.skinning)o.enable(5);if(y.morphTargets)o.enable(6);if(y.morphNormals)o.enable(7);if(y.morphColors)o.enable(8);if(y.premultipliedAlpha)o.enable(9);if(y.shadowMapEnabled)o.enable(10);if(y.doubleSided)o.enable(11);if(y.flipSided)o.enable(12);if(y.useDepthPacking)o.enable(13);if(y.dithering)o.enable(14);if(y.transmission)o.enable(15);if(y.sheen)o.enable(16);if(y.opaque)o.enable(17);if(y.pointsUvs)o.enable(18);if(y.decodeVideoTexture)o.enable(19);if(y.decodeVideoTextureEmissive)o.enable(20);if(y.alphaToCoverage)o.enable(21);if(y.numLightProbeGrids>0)o.enable(22);if(y.hasPositionAttribute)o.enable(23);f.push(o.mask)}function w(f){let y=u[f.type],R;if(y){let L=Si[y];R=yf.clone(L.uniforms)}else R=f.uniforms;return R}function M(f,y){let R=h.get(y);if(R!==void 0)++R.usedTimes;else R=new ry(t,y,f,s),c.push(R),h.set(y,R);return R}function S(f){if(--f.usedTimes===0){let y=c.indexOf(f);c[y]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function A(f){a.remove(f)}function E(){a.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:w,acquireProgram:M,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:E}}function cy(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);if(a===void 0)a={},t.set(o,a);return a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function hy(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function Wf(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function Xf(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(u){let m=0;if(u.isInstancedMesh)m+=2;if(u.isSkinnedMesh)m+=1;return m}function a(u,m,_,b,p,g){let w=t[e];if(w===void 0)w={id:u.id,object:u,geometry:m,material:_,materialVariant:o(u),groupOrder:b,renderOrder:u.renderOrder,z:p,group:g},t[e]=w;else w.id=u.id,w.object=u,w.geometry=m,w.material=_,w.materialVariant=o(u),w.groupOrder=b,w.renderOrder=u.renderOrder,w.z=p,w.group=g;return e++,w}function l(u,m,_,b,p,g,w){if(w.reversedDepth===!0)p=-p;let M=a(u,m,_,b,p,g);if(_.transmission>0)i.push(M);else if(_.transparent===!0)s.push(M);else n.push(M)}function c(u,m,_,b,p,g){let w=a(u,m,_,b,p,g);if(_.transmission>0)i.unshift(w);else if(_.transparent===!0)s.unshift(w);else n.unshift(w)}function h(u,m){if(n.length>1)n.sort(u||hy);if(i.length>1)i.sort(m||Wf);if(s.length>1)s.sort(m||Wf)}function d(){for(let u=e,m=t.length;u<m;u++){let _=t[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function uy(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;if(r===void 0)o=new Xf,t.set(i,[o]);else if(s>=r.length)o=new Xf,r.push(o);else o=r[s];return o}function n(){t=new WeakMap}return{get:e,dispose:n}}function dy(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new P,color:new le};break;case"SpotLight":n={position:new P,direction:new P,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new le,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new le,groundColor:new le};break;case"RectAreaLight":n={color:new le,position:new P,halfWidth:new P,halfHeight:new P};break}return t[e.id]=n,n}}}function fy(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var py=0;function my(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function gy(t){let e=new dy,n=fy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Re,o=new Re;function a(c){let h=0,d=0,u=0,m=0,_=0,b=0,p=0,g=0,w=0,M=0,S=0,A=0,E=0,f=0,y=0,R=0;c.sort(my);for(let I=0,k=c.length;I<k;I++){let U=c[I],{color:F,intensity:B,distance:Y}=U,O=null;if(U.shadow&&U.shadow.map)if(U.shadow.map.texture.format===Es)O=U.shadow.map.texture;else O=U.shadow.map.depthTexture||U.shadow.map.texture;if(U.isAmbientLight)h+=F.r*B,d+=F.g*B,u+=F.b*B;else if(U.isSunLight){let tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,J=n.get(U);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[_]=J,i.sunShadowMap[_]=O;let Ct=X.getViewportCount();for(let bt=0;bt<Ct;bt++)i.sunShadowMatrix[b+bt]=X.getMatrix(bt),i.sunShadowCascade[b+bt]=X._cascadeData[bt];b+=Ct,_++}i.sun[m]=tt,m++}else if(U.isDirectionalLight){let tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,J=n.get(U);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,i.directionalShadow[p]=J,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=U.shadow.matrix,A++}i.directional[p]=tt,p++}else if(U.isSpotLight){let tt=e.get(U);tt.position.setFromMatrixPosition(U.matrixWorld),tt.color.copy(F).multiplyScalar(B),tt.distance=Y,tt.coneCos=Math.cos(U.angle),tt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),tt.decay=U.decay,i.spot[w]=tt;let X=U.shadow;if(U.map){if(i.spotLightMap[y]=U.map,y++,X.updateMatrices(U),U.castShadow)R++}if(i.spotLightMatrix[w]=X.matrix,U.castShadow){let J=n.get(U);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,i.spotShadow[w]=J,i.spotShadowMap[w]=O,f++}w++}else if(U.isRectAreaLight){let tt=e.get(U);tt.color.copy(F).multiplyScalar(B),tt.halfWidth.set(U.width*0.5,0,0),tt.halfHeight.set(0,U.height*0.5,0),i.rectArea[M]=tt,M++}else if(U.isPointLight){let tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),tt.distance=U.distance,tt.decay=U.decay,U.castShadow){let X=U.shadow,J=n.get(U);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=U.shadow.matrix,E++}i.point[g]=tt,g++}else if(U.isHemisphereLight){let tt=e.get(U);tt.skyColor.copy(U.color).multiplyScalar(B),tt.groundColor.copy(U.groundColor).multiplyScalar(B),i.hemi[S]=tt,S++}}if(M>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2;else i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let L=i.hash;if(L.sunLength!==m||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==w||L.rectAreaLength!==M||L.hemiLength!==S||L.numSunShadows!==_||L.numDirectionalShadows!==A||L.numPointShadows!==E||L.numSpotShadows!==f||L.numSpotMaps!==y)i.sun.length=m,i.directional.length=p,i.spot.length=w,i.rectArea.length=M,i.point.length=g,i.hemi.length=S,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+y-R,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=R,L.sunLength=m,L.directionalLength=p,L.pointLength=g,L.spotLength=w,L.rectAreaLength=M,L.hemiLength=S,L.numSunShadows=_,L.numDirectionalShadows=A,L.numPointShadows=E,L.numSpotShadows=f,L.numSpotMaps=y,i.version=py++}function l(c,h){let d=0,u=0,m=0,_=0,b=0,p=0,g=h.matrixWorldInverse;for(let w=0,M=c.length;w<M;w++){let S=c[w];if(S.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),d++}else if(S.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(S.isSpotLight){let A=i.spot[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),_++}else if(S.isRectAreaLight){let A=i.rectArea[b];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(S.width*0.5,0,0),A.halfHeight.set(0,S.height*0.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),b++}else if(S.isPointLight){let A=i.point[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),m++}else if(S.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function qf(t){let e=new gy(t),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function o(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function a(d){i.push(d)}function l(){e.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _y(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;if(o===void 0)a=new qf(t),e.set(s,[a]);else if(r>=o.length)a=new qf(t),o.push(a);else a=o[r];return a}function i(){e=new WeakMap}return{get:n,dispose:i}}var xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
}`,yy=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],by=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Yf=new Re,mo=new P,Gh=new P;function Sy(t,e,n){let i=new ys,s=new at,r=new at,o=new Ue,a=new wh,l=new Th,c={},h=n.maxTextureSize,d={[hr]:fn,[fn]:hr,[Hn]:Hn},u=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:xy,fragmentShader:vy}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let _=new vn;_.setAttribute("position",new mi(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let b=new We(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=to;let g=this.type;this.render=function(E,f,y){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(E.length===0)return;if(this.type===ha)Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=to;let R=t.getRenderTarget(),L=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),k=t.state;if(k.setBlending(Ss),k.buffers.depth.getReversed()===!0)k.buffers.color.setClear(0,0,0,0);else k.buffers.color.setClear(1,1,1,1);k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=g!==this.type;if(U)f.traverse(function(F){if(F.material)if(Array.isArray(F.material))F.material.forEach((B)=>B.needsUpdate=!0);else F.material.needsUpdate=!0});for(let F=0,B=E.length;F<B;F++){let Y=E[F],O=Y.shadow;if(O===void 0){Kt("WebGLShadowMap:",Y,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let tt=O.getFrameExtents();if(s.multiply(tt),r.copy(O.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,O.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,O.mapSize.y=r.y}let X=t.state.buffers.depth.getReversed();if(O.camera._reversedDepth=X,O.map===null||U===!0){if(O.map!==null){if(O.map.depthTexture!==null)O.map.depthTexture.dispose(),O.map.depthTexture=null;O.map.dispose()}if(this.type===cr){if(Y.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Wn(s.x,s.y,{format:Es,type:vi,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),O.map.texture.name=Y.name+".shadowMap",O.map.depthTexture=new Qi(s.x,s.y,xi),O.map.depthTexture.name=Y.name+".shadowMapDepth",O.map.depthTexture.format=Ts,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=In,O.map.depthTexture.magFilter=In}else{if(Y.isPointLight)O.map=new $a(s.x),O.map.depthTexture=new Ca(s.x,Ki);else O.map=new Wn(s.x,s.y),O.map.depthTexture=new Qi(s.x,s.y,Ki);if(O.map.depthTexture.name=Y.name+".shadowMap",O.map.depthTexture.format=Ts,this.type===to)O.map.depthTexture.compareFunction=X?oh:rh,O.map.depthTexture.minFilter=Vn,O.map.depthTexture.magFilter=Vn;else O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=In,O.map.depthTexture.magFilter=In}O.camera.updateProjectionMatrix()}if(O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y))O.map.setSize(s.x,s.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();if(Y.isPointLight!==!0)O.updateMatrices(Y,y);let Ct=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:y.layers;for(let bt=0;bt<J;bt++){let j=O.getCamera(bt);if(Y.isPointLight){let{camera:rt,matrix:Pt}=O,ot=Y.distance||rt.far;if(ot!==rt.far)rt.far=ot,rt.updateProjectionMatrix();mo.setFromMatrixPosition(Y.matrixWorld),rt.position.copy(mo),Gh.copy(rt.position),Gh.add(yy[bt]),rt.up.copy(by[bt]),rt.lookAt(Gh),rt.updateMatrixWorld(),Pt.makeTranslation(-mo.x,-mo.y,-mo.z),Yf.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Yf,rt.coordinateSystem,rt.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)t.setRenderTarget(O.map,bt),t.clear();else{if(bt===0)t.setRenderTarget(O.map),t.clear();let rt=O.getViewport(bt);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),k.viewport(o)}i=O.getFrustum(bt),S(f,y,j,Y,Ct,this.type)}if(O.isPointLightShadow!==!0&&this.type===cr)w(O,y);O.needsUpdate=!1}g=this.type,p.needsUpdate=!1,t.setRenderTarget(R,L,I)};function w(E,f){let y=e.update(b);if(u.defines.VSM_SAMPLES!==E.blurSamples)u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new Wn(s.x,s.y,{format:Es,type:vi});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(f,null,y,u,b,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(f,null,y,m,b,null)}function M(E,f,y,R){let L=null,I=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)L=I;else if(L=y.isPointLight===!0?l:a,t.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let k=L.uuid,U=f.uuid,F=c[k];if(F===void 0)F={},c[k]=F;let B=F[U];if(B===void 0)B=L.clone(),F[U]=B,f.addEventListener("dispose",A);L=B}if(L.visible=f.visible,L.wireframe=f.wireframe,R===cr)L.side=f.shadowSide!==null?f.shadowSide:f.side;else L.side=f.shadowSide!==null?f.shadowSide:d[f.side];if(L.alphaMap=f.alphaMap,L.alphaTest=f.alphaToCoverage===!0?0.5:f.alphaTest,L.map=f.map,L.clipShadows=f.clipShadows,L.clippingPlanes=f.clippingPlanes,L.clipIntersection=f.clipIntersection,L.displacementMap=f.displacementMap,L.displacementScale=f.displacementScale,L.displacementBias=f.displacementBias,L.wireframeLinewidth=f.wireframeLinewidth,L.linewidth=f.linewidth,y.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let k=t.properties.get(L);k.light=y}return L}function S(E,f,y,R,L,I){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&I===cr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let F=e.update(E),B=E.material;if(Array.isArray(B)){let Y=F.groups;for(let O=0,tt=Y.length;O<tt;O++){let X=Y[O],J=B[X.materialIndex];if(J&&J.visible){let Ct=M(E,J,R,I);E.onBeforeShadow(t,E,f,y,F,Ct,X),t.renderBufferDirect(y,null,F,Ct,E,X),E.onAfterShadow(t,E,f,y,F,Ct,X)}}}else if(B.visible){let Y=M(E,B,R,I);E.onBeforeShadow(t,E,f,y,F,Y,null),t.renderBufferDirect(y,null,F,Y,E,null),E.onAfterShadow(t,E,f,y,F,Y,null)}}}let U=E.children;for(let F=0,B=U.length;F<B;F++)S(U[F],f,y,R,L,I)}function A(E){E.target.removeEventListener("dispose",A);for(let y in c){let R=c[y],L=E.target.uuid;if(L in R)R[L].dispose(),delete R[L]}}}function My(t,e){function n(){let C=!1,Z=new Ue,nt=null,dt=new Ue(0,0,0,0);return{setMask:function(wt){if(nt!==wt&&!C)t.colorMask(wt,wt,wt,wt),nt=wt},setLocked:function(wt){C=wt},setClear:function(wt,At,It,pt,se){if(se===!0)wt*=pt,At*=pt,It*=pt;if(Z.set(wt,At,It,pt),dt.equals(Z)===!1)t.clearColor(wt,At,It,pt),dt.copy(Z)},reset:function(){C=!1,nt=null,dt.set(-1,0,0,0)}}}function i(){let C=!1,Z=!1,nt=null,dt=null,wt=null;return{setReversed:function(At){if(Z!==At){let It=e.get("EXT_clip_control");if(At)It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT);else It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);Z=At;let pt=wt;wt=null,this.setClear(pt)}},getReversed:function(){return Z},setTest:function(At){if(At)ht(t.DEPTH_TEST);else Zt(t.DEPTH_TEST)},setMask:function(At){if(nt!==At&&!C)t.depthMask(At),nt=At},setFunc:function(At){if(Z)At=uf[At];if(dt!==At){switch(At){case Ud:t.depthFunc(t.NEVER);break;case Fd:t.depthFunc(t.ALWAYS);break;case Od:t.depthFunc(t.LESS);break;case dc:t.depthFunc(t.LEQUAL);break;case Bd:t.depthFunc(t.EQUAL);break;case kd:t.depthFunc(t.GEQUAL);break;case zd:t.depthFunc(t.GREATER);break;case Gd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}dt=At}},setLocked:function(At){C=At},setClear:function(At){if(wt!==At){if(wt=At,Z)At=1-At;t.clearDepth(At)}},reset:function(){C=!1,nt=null,dt=null,wt=null,Z=!1}}}function s(){let C=!1,Z=null,nt=null,dt=null,wt=null,At=null,It=null,pt=null,se=null;return{setTest:function(Ht){if(!C)if(Ht)ht(t.STENCIL_TEST);else Zt(t.STENCIL_TEST)},setMask:function(Ht){if(Z!==Ht&&!C)t.stencilMask(Ht),Z=Ht},setFunc:function(Ht,Tt,ue){if(nt!==Ht||dt!==Tt||wt!==ue)t.stencilFunc(Ht,Tt,ue),nt=Ht,dt=Tt,wt=ue},setOp:function(Ht,Tt,ue){if(At!==Ht||It!==Tt||pt!==ue)t.stencilOp(Ht,Tt,ue),At=Ht,It=Tt,pt=ue},setLocked:function(Ht){C=Ht},setClear:function(Ht){if(se!==Ht)t.clearStencil(Ht),se=Ht},reset:function(){C=!1,Z=null,nt=null,dt=null,wt=null,At=null,It=null,pt=null,se=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},d={},u={},m=new WeakMap,_=[],b=null,p=!1,g=null,w=null,M=null,S=null,A=null,E=null,f=null,y=new le(0,0,0),R=0,L=!1,I=null,k=null,U=null,F=null,B=null,Y=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,tt=0,X=t.getParameter(t.VERSION);if(X.indexOf("WebGL")!==-1)tt=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=tt>=1;else if(X.indexOf("OpenGL ES")!==-1)tt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=tt>=2;let J=null,Ct={},bt=t.getParameter(t.SCISSOR_BOX),j=t.getParameter(t.VIEWPORT),rt=new Ue().fromArray(bt),Pt=new Ue().fromArray(j);function ot(C,Z,nt,dt){let wt=new Uint8Array(4),At=t.createTexture();t.bindTexture(C,At),t.texParameteri(C,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(C,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let It=0;It<nt;It++)if(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)t.texImage3D(Z,0,t.RGBA,1,1,dt,0,t.RGBA,t.UNSIGNED_BYTE,wt);else t.texImage2D(Z+It,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,wt);return At}let ut={};ut[t.TEXTURE_2D]=ot(t.TEXTURE_2D,t.TEXTURE_2D,1),ut[t.TEXTURE_CUBE_MAP]=ot(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[t.TEXTURE_2D_ARRAY]=ot(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ut[t.TEXTURE_3D]=ot(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(t.DEPTH_TEST),o.setFunc(dc),zt(!1),Gt(lc),ht(t.CULL_FACE),Mt(Ss);function ht(C){if(h[C]!==!0)t.enable(C),h[C]=!0}function Zt(C){if(h[C]!==!1)t.disable(C),h[C]=!1}function kt(C,Z){if(C===t.FRAMEBUFFER){if(u[t.DRAW_FRAMEBUFFER]===Z&&u[t.READ_FRAMEBUFFER]===Z)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,Z),u[t.DRAW_FRAMEBUFFER]=Z,u[t.READ_FRAMEBUFFER]=Z,!0}if(u[C]===Z)return!1;return t.bindFramebuffer(C,Z),u[C]=Z,!0}function Nt(C){if(C===t.FRAMEBUFFER)C=t.DRAW_FRAMEBUFFER;return u[C]||null}function qt(C,Z){let nt=_,dt=!1;if(C){if(nt=m.get(Z),nt===void 0)nt=[],m.set(Z,nt);let wt=C.textures;if(nt.length!==wt.length||nt[0]!==t.COLOR_ATTACHMENT0){for(let At=0,It=wt.length;At<It;At++)nt[At]=t.COLOR_ATTACHMENT0+At;nt.length=wt.length,dt=!0}}else if(nt[0]!==t.BACK)nt[0]=t.BACK,dt=!0;if(dt)t.drawBuffers(nt)}function Q(C){if(b!==C)return t.useProgram(C),b=C,!0;return!1}let st={[ur]:t.FUNC_ADD,[gd]:t.FUNC_SUBTRACT,[_d]:t.FUNC_REVERSE_SUBTRACT};st[xd]=t.MIN,st[vd]=t.MAX;let ct={[yd]:t.ZERO,[bd]:t.ONE,[Sd]:t.SRC_COLOR,[wd]:t.SRC_ALPHA,[Pd]:t.SRC_ALPHA_SATURATE,[Rd]:t.DST_COLOR,[Ed]:t.DST_ALPHA,[Md]:t.ONE_MINUS_SRC_COLOR,[Td]:t.ONE_MINUS_SRC_ALPHA,[Cd]:t.ONE_MINUS_DST_COLOR,[Ad]:t.ONE_MINUS_DST_ALPHA,[Id]:t.CONSTANT_COLOR,[Dd]:t.ONE_MINUS_CONSTANT_COLOR,[Ld]:t.CONSTANT_ALPHA,[Nd]:t.ONE_MINUS_CONSTANT_ALPHA};function Mt(C,Z,nt,dt,wt,At,It,pt,se,Ht){if(C===Ss){if(p===!0)Zt(t.BLEND),p=!1;return}if(p===!1)ht(t.BLEND),p=!0;if(C!==md){if(C!==g||Ht!==L){if(w!==ur||A!==ur)t.blendEquation(t.FUNC_ADD),w=ur,A=ur;if(Ht)switch(C){case eo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case cc:t.blendFunc(t.ONE,t.ONE);break;case hc:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case uc:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Jt("WebGLState: Invalid blending: ",C);break}else switch(C){case eo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case cc:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case hc:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uc:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",C);break}M=null,S=null,E=null,f=null,y.set(0,0,0),R=0,g=C,L=Ht}return}if(wt=wt||Z,At=At||nt,It=It||dt,Z!==w||wt!==A)t.blendEquationSeparate(st[Z],st[wt]),w=Z,A=wt;if(nt!==M||dt!==S||At!==E||It!==f)t.blendFuncSeparate(ct[nt],ct[dt],ct[At],ct[It]),M=nt,S=dt,E=At,f=It;if(pt.equals(y)===!1||se!==R)t.blendColor(pt.r,pt.g,pt.b,se),y.copy(pt),R=se;g=C,L=!1}function St(C,Z){C.side===Hn?Zt(t.CULL_FACE):ht(t.CULL_FACE);let nt=C.side===fn;if(Z)nt=!nt;zt(nt),C.blending===eo&&C.transparent===!1?Mt(Ss):Mt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let dt=C.stencilWrite;if(a.setTest(dt),dt)a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass);he(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ht(t.SAMPLE_ALPHA_TO_COVERAGE):Zt(t.SAMPLE_ALPHA_TO_COVERAGE)}function zt(C){if(I!==C){if(C)t.frontFace(t.CW);else t.frontFace(t.CCW);I=C}}function Gt(C){if(C!==fd){if(ht(t.CULL_FACE),C!==k)if(C===lc)t.cullFace(t.BACK);else if(C===pd)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Zt(t.CULL_FACE);k=C}function ae(C){if(C!==U){if(O)t.lineWidth(C);U=C}}function he(C,Z,nt){if(C){if(ht(t.POLYGON_OFFSET_FILL),F!==Z||B!==nt){if(F=Z,B=nt,o.getReversed())Z=-Z,nt=-nt;t.polygonOffset(Z,nt)}}else Zt(t.POLYGON_OFFSET_FILL)}function ve(C){if(C)ht(t.SCISSOR_TEST);else Zt(t.SCISSOR_TEST)}function N(C){if(C===void 0)C=t.TEXTURE0+Y-1;if(J!==C)t.activeTexture(C),J=C}function Je(C,Z,nt){if(nt===void 0)if(J===null)nt=t.TEXTURE0+Y-1;else nt=J;let dt=Ct[nt];if(dt===void 0)dt={type:void 0,texture:void 0},Ct[nt]=dt;if(dt.type!==C||dt.texture!==Z){if(J!==nt)t.activeTexture(nt),J=nt;t.bindTexture(C,Z||ut[C]),dt.type=C,dt.texture=Z}}function ie(){let C=Ct[J];if(C!==void 0&&C.type!==void 0)t.bindTexture(C.type,null),C.type=void 0,C.texture=void 0}function qe(){try{t.compressedTexImage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function _t(){try{t.compressedTexImage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function Te(){try{t.texSubImage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function $t(){try{t.texSubImage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function te(){try{t.compressedTexSubImage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function Ke(){try{t.compressedTexSubImage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function T(){try{t.texStorage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function x(){try{t.texStorage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function z(){try{t.texImage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function it(){try{t.texImage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function et(C){if(d[C]!==void 0)return d[C];else return t.getParameter(C)}function ft(C,Z){if(d[C]!==Z)t.pixelStorei(C,Z),d[C]=Z}function xt(C){if(rt.equals(C)===!1)t.scissor(C.x,C.y,C.z,C.w),rt.copy(C)}function q(C){if(Pt.equals(C)===!1)t.viewport(C.x,C.y,C.z,C.w),Pt.copy(C)}function K(C,Z){let nt=c.get(Z);if(nt===void 0)nt=new WeakMap,c.set(Z,nt);let dt=nt.get(C);if(dt===void 0)dt=t.getUniformBlockIndex(Z,C.name),t.uniformBlockBinding(Z,dt,dt),nt.set(C,dt)}function mt(C,Z,nt){let wt=c.get(Z).get(C);if(l[wt]!==nt)t.bindBufferBase(t.UNIFORM_BUFFER,wt,nt),l[wt]=nt}function Wt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,Ct={},u={},l={},m=new WeakMap,_=[],b=null,p=!1,g=null,w=null,M=null,S=null,A=null,E=null,f=null,y=new le(0,0,0),R=0,L=!1,I=null,k=null,U=null,F=null,B=null,rt.set(0,0,t.canvas.width,t.canvas.height),Pt.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Zt,bindFramebuffer:kt,getBoundFramebuffer:Nt,drawBuffers:qt,useProgram:Q,setBlending:Mt,setMaterial:St,setFlipSided:zt,setCullFace:Gt,setLineWidth:ae,setPolygonOffset:he,setScissorTest:ve,activeTexture:N,bindTexture:Je,unbindTexture:ie,compressedTexImage2D:qe,compressedTexImage3D:_t,texImage2D:z,texImage3D:it,pixelStorei:ft,getParameter:et,updateUBOMapping:K,uniformBlockBinding:mt,texStorage2D:T,texStorage3D:x,texSubImage2D:Te,texSubImage3D:$t,compressedTexSubImage2D:te,compressedTexSubImage3D:Ke,scissor:xt,viewport:q,reset:Wt}}function wy(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,d=new Set,u,m=new WeakMap,_=new Set,b=new FinalizationRegistry((T)=>_.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function g(T,x){return p?new OffscreenCanvas(T,x):$r("canvas")}function w(T,x,z){let it=1,et=Ke(T);if(et.width>z||et.height>z)it=z/Math.max(et.width,et.height);if(it<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ft=Math.floor(it*et.width),xt=Math.floor(it*et.height);if(u===void 0)u=g(ft,xt);let q=x?g(ft,xt):u;return q.width=ft,q.height=xt,q.getContext("2d").drawImage(T,0,0,ft,xt),Kt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ft+"x"+xt+")."),q}else{if("data"in T)Kt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+").");return T}return T}function M(T){if(T.type===xi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return T.generateMipmaps}function S(T){t.generateMipmap(T)}function A(T){if(T.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function E(T,x,z,it,et,ft=!1){if(T!==null){if(t[T]!==void 0)return t[T];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let xt;if(it){if(xt=e.get("EXT_texture_norm16"),!xt)Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let q=x;if(x===t.RED){if(z===t.FLOAT)q=t.R32F;if(z===t.HALF_FLOAT)q=t.R16F;if(z===t.UNSIGNED_BYTE)q=t.R8;if(z===t.UNSIGNED_SHORT&&xt)q=xt.R16_EXT;if(z===t.SHORT&&xt)q=xt.R16_SNORM_EXT}if(x===t.RED_INTEGER){if(z===t.UNSIGNED_BYTE)q=t.R8UI;if(z===t.UNSIGNED_SHORT)q=t.R16UI;if(z===t.UNSIGNED_INT)q=t.R32UI;if(z===t.BYTE)q=t.R8I;if(z===t.SHORT)q=t.R16I;if(z===t.INT)q=t.R32I}if(x===t.RG){if(z===t.FLOAT)q=t.RG32F;if(z===t.HALF_FLOAT)q=t.RG16F;if(z===t.UNSIGNED_BYTE)q=t.RG8;if(z===t.UNSIGNED_SHORT&&xt)q=xt.RG16_EXT;if(z===t.SHORT&&xt)q=xt.RG16_SNORM_EXT}if(x===t.RG_INTEGER){if(z===t.UNSIGNED_BYTE)q=t.RG8UI;if(z===t.UNSIGNED_SHORT)q=t.RG16UI;if(z===t.UNSIGNED_INT)q=t.RG32UI;if(z===t.BYTE)q=t.RG8I;if(z===t.SHORT)q=t.RG16I;if(z===t.INT)q=t.RG32I}if(x===t.RGB_INTEGER){if(z===t.UNSIGNED_BYTE)q=t.RGB8UI;if(z===t.UNSIGNED_SHORT)q=t.RGB16UI;if(z===t.UNSIGNED_INT)q=t.RGB32UI;if(z===t.BYTE)q=t.RGB8I;if(z===t.SHORT)q=t.RGB16I;if(z===t.INT)q=t.RGB32I}if(x===t.RGBA_INTEGER){if(z===t.UNSIGNED_BYTE)q=t.RGBA8UI;if(z===t.UNSIGNED_SHORT)q=t.RGBA16UI;if(z===t.UNSIGNED_INT)q=t.RGBA32UI;if(z===t.BYTE)q=t.RGBA8I;if(z===t.SHORT)q=t.RGBA16I;if(z===t.INT)q=t.RGBA32I}if(x===t.RGB){if(z===t.UNSIGNED_SHORT&&xt)q=xt.RGB16_EXT;if(z===t.SHORT&&xt)q=xt.RGB16_SNORM_EXT;if(z===t.UNSIGNED_INT_5_9_9_9_REV)q=t.RGB9_E5;if(z===t.UNSIGNED_INT_10F_11F_11F_REV)q=t.R11F_G11F_B10F}if(x===t.RGBA){let K=ft?sh:ge.getTransfer(et);if(z===t.FLOAT)q=t.RGBA32F;if(z===t.HALF_FLOAT)q=t.RGBA16F;if(z===t.UNSIGNED_BYTE)q=K===De?t.SRGB8_ALPHA8:t.RGBA8;if(z===t.UNSIGNED_SHORT&&xt)q=xt.RGBA16_EXT;if(z===t.SHORT&&xt)q=xt.RGBA16_SNORM_EXT;if(z===t.UNSIGNED_SHORT_4_4_4_4)q=t.RGBA4;if(z===t.UNSIGNED_SHORT_5_5_5_1)q=t.RGB5_A1}if(q===t.R16F||q===t.R32F||q===t.RG16F||q===t.RG32F||q===t.RGBA16F||q===t.RGBA32F)e.get("EXT_color_buffer_float");return q}function f(T,x){let z;if(T){if(x===null||x===Ki||x===ws)z=t.DEPTH24_STENCIL8;else if(x===xi)z=t.DEPTH32F_STENCIL8;else if(x===ro)z=t.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(x===null||x===Ki||x===ws)z=t.DEPTH_COMPONENT24;else if(x===xi)z=t.DEPTH_COMPONENT32F;else if(x===ro)z=t.DEPTH_COMPONENT16;return z}function y(T,x){if(M(T)===!0||T.isFramebufferTexture&&T.minFilter!==In&&T.minFilter!==Vn)return Math.log2(Math.max(x.width,x.height))+1;else if(T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return x.mipmaps.length;else return 1}function R(T){let x=new WeakRef(T);i.get(T).__ref=x,_.add(x),b.register(T,x,x)}function L(T){let x=i.get(T).__ref;if(x===void 0)return;_.delete(x),b.unregister(x)}function I(T){U(T.target)}function k(T){F(T.target)}function U(T){if(T.removeEventListener("dispose",I),L(T),Y(T),T.isVideoTexture)h.delete(T);if(T.isHTMLTexture)d.delete(T)}function F(T){T.removeEventListener("dispose",k),L(T),tt(T)}function B(){for(let T of _){let x=T.deref();if(x===void 0)continue;if(x.isRenderTarget===!0)F(x);else U(x)}_.clear(),d.clear()}function Y(T){let x=i.get(T);if(x.__webglInit===void 0)return;let z=T.source,it=m.get(z);if(it){let et=it[x.__cacheKey];if(et.usedTimes--,et.usedTimes===0)O(T);if(Object.keys(it).length===0)m.delete(z)}i.remove(T)}function O(T){let x=i.get(T);t.deleteTexture(x.__webglTexture);let z=T.source,it=m.get(z);delete it[x.__cacheKey],o.memory.textures--}function tt(T){let x=i.get(T);if(x.__depthDisposeCallback)x.__depthDisposeCallback();let z=T.depthTexture;if(z&&z.renderTarget===T)U(z);if(T.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(x.__webglFramebuffer[et]))for(let ft=0;ft<x.__webglFramebuffer[et].length;ft++)t.deleteFramebuffer(x.__webglFramebuffer[et][ft]);else t.deleteFramebuffer(x.__webglFramebuffer[et]);if(x.__webglDepthbuffer)t.deleteRenderbuffer(x.__webglDepthbuffer[et])}else{if(Array.isArray(x.__webglFramebuffer))for(let et=0;et<x.__webglFramebuffer.length;et++)t.deleteFramebuffer(x.__webglFramebuffer[et]);else t.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer)t.deleteRenderbuffer(x.__webglDepthbuffer);if(x.__webglMultisampledFramebuffer)t.deleteFramebuffer(x.__webglMultisampledFramebuffer);if(x.__webglColorRenderbuffer){for(let et=0;et<x.__webglColorRenderbuffer.length;et++)if(x.__webglColorRenderbuffer[et])t.deleteRenderbuffer(x.__webglColorRenderbuffer[et])}if(x.__webglDepthRenderbuffer)t.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let it=T.textures;for(let et=0,ft=it.length;et<ft;et++){let xt=i.get(it[et]);if(xt.__webglTexture)t.deleteTexture(xt.__webglTexture),o.memory.textures--;i.remove(it[et])}i.remove(T)}let X=0;function J(){X=0}function Ct(){return X}function bt(T){X=T}function j(){let T=X;if(T>=s.maxTextures)Kt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures);return X+=1,T}function rt(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function Pt(T,x){let z=i.get(T);if(T.isVideoTexture)$t(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){let it=T.image;if(it===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(z,T,x);return}}else if(T.isExternalTexture)z.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,z.__webglTexture,t.TEXTURE0+x)}function ot(T,x){let z=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Mt(z,T,x);return}else if(T.isExternalTexture)z.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,z.__webglTexture,t.TEXTURE0+x)}function ut(T,x){let z=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Mt(z,T,x);return}n.bindTexture(t.TEXTURE_3D,z.__webglTexture,t.TEXTURE0+x)}function ht(T,x){let z=i.get(T);if(T.version>0&&z.__version!==T.version){St(z,T,x);return}n.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+x)}let Zt={[Xd]:t.REPEAT,[ua]:t.CLAMP_TO_EDGE,[qd]:t.MIRRORED_REPEAT},kt={[In]:t.NEAREST,[da]:t.NEAREST_MIPMAP_NEAREST,[vc]:t.NEAREST_MIPMAP_LINEAR,[Vn]:t.LINEAR,[Yd]:t.LINEAR_MIPMAP_NEAREST,[dr]:t.LINEAR_MIPMAP_LINEAR},Nt={[nf]:t.NEVER,[ah]:t.ALWAYS,[sf]:t.LESS,[rh]:t.LEQUAL,[rf]:t.EQUAL,[oh]:t.GEQUAL,[of]:t.GREATER,[af]:t.NOTEQUAL};function qt(T,x){let{magFilter:z,minFilter:it}=x;if(x.type===xi&&x.format!==Ts&&x.format!==Oi&&e.has("OES_texture_float_linear")===!1){if(z!==In||it!==In&&it!==da)pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");z=In,it=it!==In&&it!==Vn&&x.mipmaps.length>0?da:In}if(t.texParameteri(T,t.TEXTURE_WRAP_S,Zt[x.wrapS]),t.texParameteri(T,t.TEXTURE_WRAP_T,Zt[x.wrapT]),T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)t.texParameteri(T,t.TEXTURE_WRAP_R,Zt[x.wrapR]);if(t.texParameteri(T,t.TEXTURE_MAG_FILTER,kt[z]),t.texParameteri(T,t.TEXTURE_MIN_FILTER,kt[it]),x.compareFunction)t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,Nt[x.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===In)return;if(x.minFilter!==vc&&x.minFilter!==dr)return;if(x.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let et=e.get("EXT_texture_filter_anisotropic");t.texParameterf(T,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Q(T,x){let z=!1;if(T.__webglInit===void 0)T.__webglInit=!0,x.addEventListener("dispose",I),R(x);let it=x.source,et=m.get(it);if(et===void 0)et={},m.set(it,et);let ft=rt(x);if(ft!==T.__cacheKey){if(et[ft]===void 0)et[ft]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,z=!0;et[ft].usedTimes++;let xt=et[T.__cacheKey];if(xt!==void 0){if(et[T.__cacheKey].usedTimes--,xt.usedTimes===0)O(x)}T.__cacheKey=ft,T.__webglTexture=et[ft].texture}return z}function st(T,x,z){return Math.floor(Math.floor(T/z)/x)}function ct(T,x,z,it){let ft=T.updateRanges;if(ft.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,x.width,x.height,z,it,x.data);else{ft.sort((Wt,C)=>Wt.start-C.start);let xt=0;for(let Wt=1;Wt<ft.length;Wt++){let C=ft[xt],Z=ft[Wt],nt=C.start+C.count,dt=st(Z.start,x.width,4),wt=st(C.start,x.width,4);if(Z.start<=nt+1&&dt===wt&&st(Z.start+Z.count-1,x.width,4)===dt)C.count=Math.max(C.count,Z.start+Z.count-C.start);else++xt,ft[xt]=Z}ft.length=xt+1;let q=n.getParameter(t.UNPACK_ROW_LENGTH),K=n.getParameter(t.UNPACK_SKIP_PIXELS),mt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,x.width);for(let Wt=0,C=ft.length;Wt<C;Wt++){let Z=ft[Wt],nt=Math.floor(Z.start/4),dt=Math.ceil(Z.count/4),wt=nt%x.width,At=Math.floor(nt/x.width),It=dt,pt=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,wt),n.pixelStorei(t.UNPACK_SKIP_ROWS,At),n.texSubImage2D(t.TEXTURE_2D,0,wt,At,It,1,z,it,x.data)}T.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,q),n.pixelStorei(t.UNPACK_SKIP_PIXELS,K),n.pixelStorei(t.UNPACK_SKIP_ROWS,mt)}}function Mt(T,x,z){let it=t.TEXTURE_2D;if(x.isDataArrayTexture||x.isCompressedArrayTexture)it=t.TEXTURE_2D_ARRAY;if(x.isData3DTexture)it=t.TEXTURE_3D;let et=Q(T,x),ft=x.source;n.bindTexture(it,T.__webglTexture,t.TEXTURE0+z);let xt=i.get(ft);if(ft.version!==xt.__version||et===!0){if(n.activeTexture(t.TEXTURE0+z),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let pt=ge.getPrimaries(ge.workingColorSpace),se=x.colorSpace===As?null:ge.getPrimaries(x.colorSpace),Ht=x.colorSpace===As||pt===se?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}n.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment);let K=w(x.image,!1,s.maxTextureSize);K=te(x,K);let mt=r.convert(x.format,x.colorSpace),Wt=r.convert(x.type),C=E(x.internalFormat,mt,Wt,x.normalized,x.colorSpace,x.isVideoTexture);qt(it,x);let Z,nt=x.mipmaps,dt=x.isVideoTexture!==!0,wt=xt.__version===void 0||et===!0,At=ft.dataReady,It=y(x,K);if(x.isDepthTexture){if(C=f(x.format===Oi,x.type),wt)if(dt)n.texStorage2D(t.TEXTURE_2D,1,C,K.width,K.height);else n.texImage2D(t.TEXTURE_2D,0,C,K.width,K.height,0,mt,Wt,null)}else if(x.isDataTexture)if(nt.length>0){if(dt&&wt)n.texStorage2D(t.TEXTURE_2D,It,C,nt[0].width,nt[0].height);for(let pt=0,se=nt.length;pt<se;pt++)if(Z=nt[pt],dt){if(At)n.texSubImage2D(t.TEXTURE_2D,pt,0,0,Z.width,Z.height,mt,Wt,Z.data)}else n.texImage2D(t.TEXTURE_2D,pt,C,Z.width,Z.height,0,mt,Wt,Z.data);x.generateMipmaps=!1}else if(dt){if(wt)n.texStorage2D(t.TEXTURE_2D,It,C,K.width,K.height);if(At)ct(x,K,mt,Wt)}else n.texImage2D(t.TEXTURE_2D,0,C,K.width,K.height,0,mt,Wt,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){if(dt&&wt)n.texStorage3D(t.TEXTURE_2D_ARRAY,It,C,nt[0].width,nt[0].height,K.depth);for(let pt=0,se=nt.length;pt<se;pt++)if(Z=nt[pt],x.format!==Fi)if(mt!==null)if(dt){if(At)if(x.layerUpdates.size>0){let Ht=kh(Z.width,Z.height,x.format,x.type);for(let Tt of x.layerUpdates){let ue=Z.data.subarray(Tt*Ht/Z.data.BYTES_PER_ELEMENT,(Tt+1)*Ht/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,pt,0,0,Tt,Z.width,Z.height,1,mt,ue)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,pt,0,0,0,Z.width,Z.height,K.depth,mt,Z.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,pt,C,Z.width,Z.height,K.depth,0,Z.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(dt){if(At)n.texSubImage3D(t.TEXTURE_2D_ARRAY,pt,0,0,0,Z.width,Z.height,K.depth,mt,Wt,Z.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,pt,C,Z.width,Z.height,K.depth,0,mt,Wt,Z.data);if(x.layerUpdates.size>0)x.clearLayerUpdates()}else{if(dt&&wt)n.texStorage2D(t.TEXTURE_2D,It,C,nt[0].width,nt[0].height);for(let pt=0,se=nt.length;pt<se;pt++)if(Z=nt[pt],x.format!==Fi)if(mt!==null)if(dt){if(At)n.compressedTexSubImage2D(t.TEXTURE_2D,pt,0,0,Z.width,Z.height,mt,Z.data)}else n.compressedTexImage2D(t.TEXTURE_2D,pt,C,Z.width,Z.height,0,Z.data);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(dt){if(At)n.texSubImage2D(t.TEXTURE_2D,pt,0,0,Z.width,Z.height,mt,Wt,Z.data)}else n.texImage2D(t.TEXTURE_2D,pt,C,Z.width,Z.height,0,mt,Wt,Z.data)}else if(x.isDataArrayTexture)if(dt){if(wt)n.texStorage3D(t.TEXTURE_2D_ARRAY,It,C,K.width,K.height,K.depth);if(At)if(x.layerUpdates.size>0){let pt=kh(K.width,K.height,x.format,x.type);for(let se of x.layerUpdates){let Ht=K.data.subarray(se*pt/K.data.BYTES_PER_ELEMENT,(se+1)*pt/K.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,se,K.width,K.height,1,mt,Wt,Ht)}x.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,mt,Wt,K.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,C,K.width,K.height,K.depth,0,mt,Wt,K.data);else if(x.isData3DTexture)if(dt){if(wt)n.texStorage3D(t.TEXTURE_3D,It,C,K.width,K.height,K.depth);if(At)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,mt,Wt,K.data)}else n.texImage3D(t.TEXTURE_3D,0,C,K.width,K.height,K.depth,0,mt,Wt,K.data);else if(x.isFramebufferTexture){if(wt)if(dt)n.texStorage2D(t.TEXTURE_2D,It,C,K.width,K.height);else{let pt=K.width,se=K.height;for(let Ht=0;Ht<It;Ht++)n.texImage2D(t.TEXTURE_2D,Ht,C,pt,se,0,mt,Wt,null),pt>>=1,se>>=1}}else if(x.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let pt=t.canvas;if(pt.getAttribute("content")!=="drawable")pt.setAttribute("content","drawable");if(!K.hasAttribute("drawable"))K.setAttribute("drawable","");if(K.parentNode!==pt){pt.appendChild(K),d.add(x),pt.onpaint=(ue)=>{let Ye=ue.changedElements;for(let kn of d)if(Ye.includes(kn.image))kn.needsUpdate=!0},pt.requestPaint();return}let se;try{se=pt.getElementImageDefaultSize(K)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;pt.requestPaint();return}let Ht=Math.ceil(se.width),Tt=Math.ceil(se.height);if(Ht===0||Tt===0)return;if(wt||T.__width!==Ht||T.__height!==Tt)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Ht,Tt,0,t.RGBA,t.UNSIGNED_BYTE,null),T.__width=Ht,T.__height=Tt;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,K,{width:Ht,height:Tt}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(nt.length>0){if(dt&&wt){let pt=Ke(nt[0]);n.texStorage2D(t.TEXTURE_2D,It,C,pt.width,pt.height)}for(let pt=0,se=nt.length;pt<se;pt++)if(Z=nt[pt],dt){if(At)n.texSubImage2D(t.TEXTURE_2D,pt,0,0,mt,Wt,Z)}else n.texImage2D(t.TEXTURE_2D,pt,C,mt,Wt,Z);x.generateMipmaps=!1}else if(dt){if(wt){let pt=Ke(K);n.texStorage2D(t.TEXTURE_2D,It,C,pt.width,pt.height)}if(At)n.texSubImage2D(t.TEXTURE_2D,0,0,0,mt,Wt,K)}else n.texImage2D(t.TEXTURE_2D,0,C,mt,Wt,K);if(M(x)&&x.mipmapsAutoUpdate===!0)S(it);if(xt.__version=ft.version,x.onUpdate)x.onUpdate(x)}T.__version=x.version}function St(T,x,z){if(x.image.length!==6)return;let it=Q(T,x),et=x.source;n.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+z);let ft=i.get(et);if(et.version!==ft.__version||it===!0){n.activeTexture(t.TEXTURE0+z);let xt=ge.getPrimaries(ge.workingColorSpace),q=x.colorSpace===As?null:ge.getPrimaries(x.colorSpace),K=x.colorSpace===As||xt===q?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let mt=x.isCompressedTexture||x.image[0].isCompressedTexture,Wt=x.image[0]&&x.image[0].isDataTexture,C=[];for(let Tt=0;Tt<6;Tt++){if(!mt&&!Wt)C[Tt]=w(x.image[Tt],!0,s.maxCubemapSize);else C[Tt]=Wt?x.image[Tt].image:x.image[Tt];C[Tt]=te(x,C[Tt])}let Z=C[0],nt=r.convert(x.format,x.colorSpace),dt=r.convert(x.type),wt=E(x.internalFormat,nt,dt,x.normalized,x.colorSpace),At=x.isVideoTexture!==!0,It=ft.__version===void 0||it===!0,pt=et.dataReady,se=y(x,Z);qt(t.TEXTURE_CUBE_MAP,x);let Ht;if(x.isDepthTexture){if(wt=f(x.format===Oi,x.type),It)if(At)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,wt,Z.width,Z.height);else for(let Tt=0;Tt<6;Tt++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,wt,Z.width,Z.height,0,nt,dt,null)}else if(mt){if(At&&It)n.texStorage2D(t.TEXTURE_CUBE_MAP,se,wt,Z.width,Z.height);for(let Tt=0;Tt<6;Tt++){Ht=C[Tt].mipmaps;for(let ue=0;ue<Ht.length;ue++){let Ye=Ht[ue];if(x.format!==Fi)if(nt!==null)if(At){if(pt)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ue,0,0,Ye.width,Ye.height,nt,Ye.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ue,wt,Ye.width,Ye.height,0,Ye.data);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(At){if(pt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ue,0,0,Ye.width,Ye.height,nt,dt,Ye.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ue,wt,Ye.width,Ye.height,0,nt,dt,Ye.data)}}}else{if(Ht=x.mipmaps,At&&It){if(Ht.length>0)se++;let Tt=Ke(C[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,se,wt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Wt){if(At){if(pt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,C[Tt].width,C[Tt].height,nt,dt,C[Tt].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,wt,C[Tt].width,C[Tt].height,0,nt,dt,C[Tt].data);for(let ue=0;ue<Ht.length;ue++){let kn=Ht[ue].image[Tt].image;if(At){if(pt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ue+1,0,0,kn.width,kn.height,nt,dt,kn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ue+1,wt,kn.width,kn.height,0,nt,dt,kn.data)}}else{if(At){if(pt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,nt,dt,C[Tt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,wt,nt,dt,C[Tt]);for(let ue=0;ue<Ht.length;ue++){let Ye=Ht[ue];if(At){if(pt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ue+1,0,0,nt,dt,Ye.image[Tt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ue+1,wt,nt,dt,Ye.image[Tt])}}}if(M(x)&&x.mipmapsAutoUpdate===!0)S(t.TEXTURE_CUBE_MAP);if(ft.__version=et.version,x.onUpdate)x.onUpdate(x)}T.__version=x.version}function zt(T,x,z,it,et,ft){let xt=r.convert(z.format,z.colorSpace),q=r.convert(z.type),K=E(z.internalFormat,xt,q,z.normalized,z.colorSpace),mt=i.get(x),Wt=i.get(z);if(Wt.__renderTarget=x,!mt.__hasExternalTextures){let C=Math.max(1,x.width>>ft),Z=Math.max(1,x.height>>ft);if(et===t.TEXTURE_3D||et===t.TEXTURE_2D_ARRAY)n.texImage3D(et,ft,K,C,Z,x.depth,0,xt,q,null);else n.texImage2D(et,ft,K,C,Z,0,xt,q,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,T),Te(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,it,et,Wt.__webglTexture,0,_t(x));else if(et===t.TEXTURE_2D||et>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,it,et,Wt.__webglTexture,ft);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Gt(T,x,z){if(t.bindRenderbuffer(t.RENDERBUFFER,T),x.depthBuffer){let it=x.depthTexture,et=it&&it.isDepthTexture?it.type:null,ft=f(x.stencilBuffer,et),xt=x.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(Te(x))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(x),ft,x.width,x.height);else if(z)t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(x),ft,x.width,x.height);else t.renderbufferStorage(t.RENDERBUFFER,ft,x.width,x.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,xt,t.RENDERBUFFER,T)}else{let it=x.textures;for(let et=0;et<it.length;et++){let ft=it[et],xt=r.convert(ft.format,ft.colorSpace),q=r.convert(ft.type),K=E(ft.internalFormat,xt,q,ft.normalized,ft.colorSpace);if(Te(x))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(x),K,x.width,x.height);else if(z)t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(x),K,x.width,x.height);else t.renderbufferStorage(t.RENDERBUFFER,K,x.width,x.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ae(T,x,z){let it=x.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(x.depthTexture);et.__renderTarget=x;let ft=it?x.depthTexture.image[0]:x.depthTexture.image;if(!et.__webglTexture||ft.width!==x.width||ft.height!==x.height)ft.width=x.width,ft.height=x.height,x.depthTexture.needsUpdate=!0;if(it)ht(x.depthTexture,0);else Pt(x.depthTexture,0);let xt=et.__webglTexture,q=_t(x),K=it?t.TEXTURE_CUBE_MAP_POSITIVE_X+z:t.TEXTURE_2D,mt=x.depthTexture.format===Oi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ts)if(Te(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,mt,K,xt,0,q);else t.framebufferTexture2D(t.FRAMEBUFFER,mt,K,xt,0);else if(x.depthTexture.format===Oi)if(Te(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,mt,K,xt,0,q);else t.framebufferTexture2D(t.FRAMEBUFFER,mt,K,xt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(T){let x=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let it=T.depthTexture;if(x.__depthDisposeCallback)x.__depthDisposeCallback();if(it){let et=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,it.removeEventListener("dispose",et)};it.addEventListener("dispose",et),x.__depthDisposeCallback=et}x.__boundDepthTexture=it}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let it=0;it<6;it++)ae(x.__webglFramebuffer[it],T,it);else if(T.texture.mipmaps.length>0)ae(x.__webglFramebuffer[0],T,0);else ae(x.__webglFramebuffer,T,0);else if(z){x.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[it]),x.__webglDepthbuffer[it]===void 0)x.__webglDepthbuffer[it]=t.createRenderbuffer(),Gt(x.__webglDepthbuffer[it],T,!1);else{let et=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ft=x.__webglDepthbuffer[it];t.bindRenderbuffer(t.RENDERBUFFER,ft),t.framebufferRenderbuffer(t.FRAMEBUFFER,et,t.RENDERBUFFER,ft)}}else{if(T.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer);if(x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=t.createRenderbuffer(),Gt(x.__webglDepthbuffer,T,!1);else{let et=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ft=x.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ft),t.framebufferRenderbuffer(t.FRAMEBUFFER,et,t.RENDERBUFFER,ft)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ve(T,x,z){let it=i.get(T);if(x!==void 0)zt(it.__webglFramebuffer,T,T.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(z!==void 0)he(T)}function N(T){let x=T.texture,z=i.get(T),it=i.get(x);T.addEventListener("dispose",k),R(T);let et=T.textures,ft=T.isWebGLCubeRenderTarget===!0,xt=et.length>1;if(!xt){if(it.__webglTexture===void 0)it.__webglTexture=t.createTexture();it.__version=x.version,o.memory.textures++}if(ft){z.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){z.__webglFramebuffer[q]=[];for(let K=0;K<x.mipmaps.length;K++)z.__webglFramebuffer[q][K]=t.createFramebuffer()}else z.__webglFramebuffer[q]=t.createFramebuffer()}else{if(x.mipmaps.length>0){z.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)z.__webglFramebuffer[q]=t.createFramebuffer()}else z.__webglFramebuffer=t.createFramebuffer();if(xt)for(let q=0,K=et.length;q<K;q++){let mt=i.get(et[q]);if(mt.__webglTexture===void 0)mt.__webglTexture=t.createTexture(),o.memory.textures++}if(T.samples>0&&Te(T)===!1){z.__webglMultisampledFramebuffer=t.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let q=0;q<et.length;q++){let K=et[q];z.__webglColorRenderbuffer[q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,z.__webglColorRenderbuffer[q]);let mt=r.convert(K.format,K.colorSpace),Wt=r.convert(K.type),C=E(K.internalFormat,mt,Wt,K.normalized,K.colorSpace,T.isXRRenderTarget===!0),Z=_t(T);t.renderbufferStorageMultisample(t.RENDERBUFFER,Z,C,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+q,t.RENDERBUFFER,z.__webglColorRenderbuffer[q])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),T.depthBuffer)z.__webglDepthRenderbuffer=t.createRenderbuffer(),Gt(z.__webglDepthRenderbuffer,T,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ft){n.bindTexture(t.TEXTURE_CUBE_MAP,it.__webglTexture),qt(t.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)zt(z.__webglFramebuffer[q][K],T,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+q,K);else zt(z.__webglFramebuffer[q],T,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);if(M(x))S(t.TEXTURE_CUBE_MAP);else if(x.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}else if(xt){for(let q=0,K=et.length;q<K;q++){let mt=et[q],Wt=i.get(mt),C=t.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)C=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(C,Wt.__webglTexture),qt(C,mt),zt(z.__webglFramebuffer,T,mt,t.COLOR_ATTACHMENT0+q,C,0),M(mt))S(C)}n.unbindTexture()}else{let q=t.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)q=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(q,it.__webglTexture),qt(q,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)zt(z.__webglFramebuffer[K],T,x,t.COLOR_ATTACHMENT0,q,K);else zt(z.__webglFramebuffer,T,x,t.COLOR_ATTACHMENT0,q,0);if(M(x))S(q);else if(x.mipmaps.length>0)t.texParameteri(q,t.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}if(T.depthBuffer)he(T)}function Je(T){let x=T.textures;for(let z=0,it=x.length;z<it;z++){let et=x[z];if(M(et)&&et.mipmapsAutoUpdate===!0){let ft=A(T),xt=i.get(et).__webglTexture;n.bindTexture(ft,xt),S(ft),n.unbindTexture()}}}let ie=[];function qe(T){if(T.samples>0){if(Te(T)===!1){let{textures:x,width:z,height:it}=T,et=t.COLOR_BUFFER_BIT,ft=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xt=i.get(T),q=x.length>1;if(q)for(let mt=0;mt<x.length;mt++)n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+mt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+mt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let mt=0;mt<x.length;mt++){if(T.resolveDepthBuffer){if(T.depthBuffer)et|=t.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)et|=t.STENCIL_BUFFER_BIT}if(q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Wt=i.get(x[mt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Wt,0)}if(t.blitFramebuffer(0,0,z,it,0,0,z,it,et,t.NEAREST),l===!0){if(ie.length=0,ie.push(t.COLOR_ATTACHMENT0+mt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1)ie.push(ft);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ie)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),q)for(let mt=0;mt<x.length;mt++){n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+mt,t.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Wt=i.get(x[mt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+mt,t.TEXTURE_2D,Wt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[x])}}}function _t(T){return Math.min(s.maxSamples,T.samples)}function Te(T){let x=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function $t(T){let x=o.render.frame;if(h.get(T)!==x)h.set(T,x),T.update()}function te(T,x){let{colorSpace:z,format:it,type:et}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return x;if(z!==ih&&z!==As)if(ge.getTransfer(z)===De){if(it!==Fi||et!==ni)Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Jt("WebGLTextures: Unsupported texture color space:",z);return x}function Ke(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)c.width=T.displayWidth,c.height=T.displayHeight;else c.width=T.width,c.height=T.height;return c}this.allocateTextureUnit=j,this.resetTextureUnits=J,this.getTextureUnits=Ct,this.setTextureUnits=bt,this.setTexture2D=Pt,this.setTexture2DArray=ot,this.setTexture3D=ut,this.setTextureCube=ht,this.rebindTextures=ve,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=Te,this.dispose=B}function Ty(t,e){function n(i,s=As){let r,o=ge.getTransfer(s);if(i===ni)return t.UNSIGNED_BYTE;if(i===bc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Sc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Jd)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Kd)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zd)return t.BYTE;if(i===$d)return t.SHORT;if(i===ro)return t.UNSIGNED_SHORT;if(i===yc)return t.INT;if(i===Ki)return t.UNSIGNED_INT;if(i===xi)return t.FLOAT;if(i===vi)return t.HALF_FLOAT;if(i===jd)return t.ALPHA;if(i===Qd)return t.RGB;if(i===Fi)return t.RGBA;if(i===Ts)return t.DEPTH_COMPONENT;if(i===Oi)return t.DEPTH_STENCIL;if(i===tf)return t.RED;if(i===Mc)return t.RED_INTEGER;if(i===Es)return t.RG;if(i===wc)return t.RG_INTEGER;if(i===Tc)return t.RGBA_INTEGER;if(i===fa||i===pa||i===ma||i===ga)if(o===De)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ec||i===Ac||i===Rc||i===Cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pc||i===Ic||i===Dc||i===Lc||i===Nc||i===_a||i===Uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pc||i===Ic)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Dc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Lc)return r.COMPRESSED_R11_EAC;if(i===Nc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===_a)return r.COMPRESSED_RG11_EAC;if(i===Uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fc||i===Oc||i===Bc||i===kc||i===zc||i===Gc||i===Hc||i===Vc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===$c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$c)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jc||i===Kc||i===jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Jc)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qc||i===th||i===xa||i===eh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ws)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ay=`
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

}`;class hp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pa(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new ki({vertexShader:Ey,fragmentShader:Ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new We(new yn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class up extends yi{constructor(t,e){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,d=null,u=null,m=null,_=typeof XRWebGLBinding<"u",b=new hp,p={},g=e.getContextAttributes(),w=null,M=null,S=[],A=[],E=new at,f=null,y=null,R=new dn;R.viewport=new Ue;let L=new dn;L.viewport=new Ue;let I=[R,L],k=new Fh,U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let rt=S[j];if(rt===void 0)rt=new lo,S[j]=rt;return rt.getTargetRaySpace()},this.getControllerGrip=function(j){let rt=S[j];if(rt===void 0)rt=new lo,S[j]=rt;return rt.getGripSpace()},this.getHand=function(j){let rt=S[j];if(rt===void 0)rt=new lo,S[j]=rt;return rt.getHandSpace()};function B(j){let rt=A.indexOf(j.inputSource);if(rt===-1)return;let Pt=S[rt];if(Pt!==void 0)Pt.update(j.inputSource,j.frame,l||r),Pt.dispatchEvent({type:j.type,data:j.inputSource})}function Y(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",O);for(let j=0;j<S.length;j++){let rt=A[j];if(rt===null)continue;A[j]=null,S[j].disconnect(rt)}U=null,F=null,b.reset();for(let j in p)delete p[j];if(t.setRenderTarget(w),u=null,d=null,h=null,i=null,M=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(f),t.setSize(E.width,E.height,!1),y!==null){let j=y.camera;j.fov=y.fov,j.zoom=y.zoom,j.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){if(s=j,n.isPresenting===!0)Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){if(o=j,n.isPresenting===!0)Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&_)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",O),g.xrCompatible!==!0)await e.makeXRCompatible();if(f=t.getPixelRatio(),t.getSize(E),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Pt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,Pt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Wn(u.framebufferWidth,u.framebufferHeight,{format:Fi,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Pt=null,ot=null,ut=null;if(g.depth)ut=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=g.stencil?Oi:Ts,ot=g.stencil?ws:Ki;let ht={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(ht),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Wn(d.textureWidth,d.textureHeight,{format:Fi,type:ni,depthTexture:new Qi(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),bt.setContext(i),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function O(j){for(let rt=0;rt<j.removed.length;rt++){let Pt=j.removed[rt],ot=A.indexOf(Pt);if(ot>=0)A[ot]=null,S[ot].disconnect(Pt)}for(let rt=0;rt<j.added.length;rt++){let Pt=j.added[rt],ot=A.indexOf(Pt);if(ot===-1){for(let ht=0;ht<S.length;ht++)if(ht>=A.length){A.push(Pt),ot=ht;break}else if(A[ht]===null){A[ht]=Pt,ot=ht;break}if(ot===-1)break}let ut=S[ot];if(ut)ut.connect(Pt)}}function tt(j,rt){if(rt===null)j.matrixWorld.copy(j.matrix);else j.matrixWorld.multiplyMatrices(rt.matrixWorld,j.matrix);j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let{near:rt,far:Pt}=j;if(b.texture!==null){if(b.depthNear>0)rt=b.depthNear;if(b.depthFar>0)Pt=b.depthFar}if(k.near=L.near=R.near=rt,k.far=L.far=R.far=Pt,U!==k.near||F!==k.far)i.updateRenderState({depthNear:k.near,depthFar:k.far}),U=k.near,F=k.far;k.layers.mask=j.layers.mask|6,R.layers.mask=k.layers.mask&-5,L.layers.mask=k.layers.mask&-3;let ot=j.parent,ut=k.cameras;tt(k,ot);for(let ht=0;ht<ut.length;ht++)tt(ut[ht],ot);if(k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),y===null&&j.isPerspectiveCamera)y={camera:j,fov:j.fov,zoom:j.zoom};X(j,k,ot)};function X(j,rt,Pt){if(Pt===null)j.matrix.copy(rt.matrixWorld);else j.matrix.copy(Pt.matrixWorld),j.matrix.invert(),j.matrix.multiply(rt.matrixWorld);if(j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse),j.isPerspectiveCamera)j.fov=ar*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1}this.getCamera=function(){return k},this.getFoveation=function(){if(d===null&&u===null)return;return a},this.setFoveation=function(j){if(a=j,d!==null)d.fixedFoveation=j;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=j},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(k)},this.getCameraTexture=function(j){return p[j]};let J=null;function Ct(j,rt){if(c=rt.getViewerPose(l||r),m=rt,c!==null){let Pt=c.views;if(u!==null)t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M);let ot=!1;if(Pt.length!==k.cameras.length)k.cameras.length=0,ot=!0;for(let kt=0;kt<Pt.length;kt++){let Nt=Pt[kt],qt=null;if(u!==null)qt=u.getViewport(Nt);else{let st=h.getViewSubImage(d,Nt);if(qt=st.viewport,kt===0)t.setRenderTargetTextures(M,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(M)}let Q=I[kt];if(Q===void 0)Q=new dn,Q.layers.enable(kt),Q.viewport=new Ue,I[kt]=Q;if(Q.matrix.fromArray(Nt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Nt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(qt.x,qt.y,qt.width,qt.height),kt===0)k.matrix.copy(Q.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale);if(ot===!0)k.cameras.push(Q)}let ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let kt=h.getDepthInformation(Pt[0]);if(kt&&kt.isValid&&kt.texture)b.init(kt,i.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let kt=0;kt<Pt.length;kt++){let Nt=Pt[kt].camera;if(Nt){let qt=p[Nt];if(!qt)qt=new Pa,p[Nt]=qt;let Q=h.getCameraImage(Nt);qt.sourceTexture=Q}}}}for(let Pt=0;Pt<S.length;Pt++){let ot=A[Pt],ut=S[Pt];if(ot!==null&&ut!==void 0)ut.update(ot,rt,l||r)}if(J)J(j,rt);if(rt.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:rt});m=null}let bt=new Zf;bt.setAnimationLoop(Ct),this.setAnimationLoop=function(j){J=j},this.dispose=function(){}}}var Ry=new Re,dp=new ee;dp.set(-1,0,0,0,1,0,0,0,1);function Cy(t,e){function n(p,g){if(p.matrixAutoUpdate===!0)p.updateMatrix();g.value.copy(p.matrix)}function i(p,g){if(g.color.getRGB(p.fogColor.value,Sh(t)),g.isFog)p.fogNear.value=g.near,p.fogFar.value=g.far;else if(g.isFogExp2)p.fogDensity.value=g.density}function s(p,g,w,M,S){if(g.isNodeMaterial)g.uniformsNeedUpdate=!1;else if(g.isMeshBasicMaterial)r(p,g);else if(g.isMeshLambertMaterial){if(r(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshToonMaterial)r(p,g),d(p,g);else if(g.isMeshPhongMaterial){if(r(p,g),h(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshStandardMaterial){if(r(p,g),u(p,g),g.isMeshPhysicalMaterial)m(p,g,S)}else if(g.isMeshMatcapMaterial)r(p,g),_(p,g);else if(g.isMeshDepthMaterial)r(p,g);else if(g.isMeshDistanceMaterial)r(p,g),b(p,g);else if(g.isMeshNormalMaterial)r(p,g);else if(g.isLineBasicMaterial){if(o(p,g),g.isLineDashedMaterial)a(p,g)}else if(g.isPointsMaterial)l(p,g,w,M);else if(g.isSpriteMaterial)c(p,g);else if(g.isShadowMaterial)p.color.value.copy(g.color),p.opacity.value=g.opacity;else if(g.isShaderMaterial)g.uniformsNeedUpdate=!1}function r(p,g){if(p.opacity.value=g.opacity,g.color)p.diffuse.value.copy(g.color);if(g.emissive)p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity);if(g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.bumpMap){if(p.bumpMap.value=g.bumpMap,n(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===fn)p.bumpScale.value*=-1}if(g.normalMap){if(p.normalMap.value=g.normalMap,n(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===fn)p.normalScale.value.negate()}if(g.displacementMap)p.displacementMap.value=g.displacementMap,n(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias;if(g.emissiveMap)p.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,p.emissiveMapTransform);if(g.specularMap)p.specularMap.value=g.specularMap,n(g.specularMap,p.specularMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest;let w=e.get(g),{envMap:M,envMapRotation:S}=w;if(M){if(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(dp);p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio}if(g.lightMap)p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,p.lightMapTransform);if(g.aoMap)p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,p.aoMapTransform)}function o(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map)p.map.value=g.map,n(g.map,p.mapTransform)}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,w,M){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*w,p.scale.value=M*0.5,g.map)p.map.value=g.map,n(g.map,p.uvTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function c(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,0.0001)}function d(p,g){if(g.gradientMap)p.gradientMap.value=g.gradientMap}function u(p,g){if(p.metalness.value=g.metalness,g.metalnessMap)p.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=g.roughness,g.roughnessMap)p.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,p.roughnessMapTransform);if(g.envMap)p.envMapIntensity.value=g.envMapIntensity}function m(p,g,w){if(p.ior.value=g.ior,g.diffuseRoughness>0){if(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap)p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(g.sheen>0){if(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap)p.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,p.sheenColorMapTransform);if(g.sheenRoughnessMap)p.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(g.clearcoat>0){if(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap)p.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,p.clearcoatMapTransform);if(g.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(g.clearcoatNormalMap){if(p.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn)p.clearcoatNormalScale.value.negate()}}if(g.dispersion>0)p.dispersion.value=g.dispersion;if(g.retroreflectivity>0)p.retroreflectivity.value=g.retroreflectivity;if(g.iridescence>0){if(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap)p.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,p.iridescenceMapTransform);if(g.iridescenceThicknessMap)p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(g.transmission>0){if(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap)p.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=g.thickness,g.thicknessMap)p.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)}if(g.anisotropy>0){if(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap)p.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap)p.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,p.specularColorMapTransform);if(g.specularIntensityMap)p.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,p.specularIntensityMapTransform)}function _(p,g){if(g.matcap)p.matcap.value=g.matcap}function b(p,g){let w=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Py(t,e,n,i){let s={},r={};function o(w,M){let S=M.program;i.uniformBlockBinding(w,S,s[w.id])}function a(w,M){let S=s[w.id];if(S===void 0)_(w),S=l(w),s[w.id]=S,w.addEventListener("dispose",p);let A=M.program;i.updateUBOMapping(w,A);let E=e.render.frame;if(r[w.id]!==E)c(w),r[w.id]=E}function l(w){let M=t.createBuffer(),{__size:S,usage:A}=w;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,S,A),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function c(w){let M=s[w.id],{uniforms:S,__cache:A}=w;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let E=0,f=S.length;E<f;E++){let y=S[E];if(Array.isArray(y))for(let R=0,L=y.length;R<L;R++)h(y[R],E,R,A);else h(y,E,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(w,M,S,A){if(u(w,M,S,A)===!0){let{__offset:E,value:f}=w;if(Array.isArray(f)){let y=0;for(let R=0;R<f.length;R++){let L=f[R],I=b(L,!0);d(L,w.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,w.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,w.__data)}}function d(w,M,S){if(typeof w==="number"||typeof w==="boolean")M[S]=w;else if(w.isMatrix3)M[S]=w.elements[0],M[S+1]=w.elements[1],M[S+2]=w.elements[2],M[S+3]=0,M[S+4]=w.elements[3],M[S+5]=w.elements[4],M[S+6]=w.elements[5],M[S+7]=0,M[S+8]=w.elements[6],M[S+9]=w.elements[7],M[S+10]=w.elements[8],M[S+11]=0;else if(ArrayBuffer.isView(w))M.set(w.subarray(0,M.length-S),S);else w.toArray(M,S)}function u(w,M,S,A){let E=w.value,f=M+"_"+S;if(Array.isArray(E)){if(A[f]===void 0)A[f]=[];let y=A[f],R=!1;for(let L=0;L<E.length;L++)if(m(E[L],y,L)===!0)R=!0;return R}return m(E,A,f)}function m(w,M,S){if(M[S]===void 0){if(typeof w==="number"||typeof w==="boolean")M[S]=w;else if(ArrayBuffer.isView(w))M[S]=w.slice();else M[S]=w.clone();return!0}else{let A=M[S];if(typeof w==="number"||typeof w==="boolean"){if(A!==w)return M[S]=w,!0}else if(ArrayBuffer.isView(w))return!0;else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function _(w){let M=w.uniforms,S=0,A=16;for(let f=0,y=M.length;f<y;f++){let R=Array.isArray(M[f])?M[f]:[M[f]];for(let L=0,I=R.length;L<I;L++){let k=R[L],U=Array.isArray(k.value)?k.value:[k.value],F=Array.isArray(M[f])||Array.isArray(k.value),B=S;for(let O=0,tt=U.length;O<tt;O++){let X=U[O],J=b(X,F),Ct=S%A,bt=Ct%J.boundary,j=Ct+bt;if(S+=bt,j!==0&&A-j<J.storage)S+=A-j;if(O===0)B=S;S+=J.storage}let Y=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Y((S-B)/Float32Array.BYTES_PER_ELEMENT),k.__offset=B}}let E=S%A;if(E>0)S+=A-E;return w.__size=S,w.__cache={},this}function b(w,M){let S={boundary:0,storage:0};if(typeof w==="number"||typeof w==="boolean")S.boundary=4,S.storage=4;else if(w.isVector2)S.boundary=8,S.storage=8;else if(w.isVector3||w.isColor)S.boundary=16,S.storage=12;else if(w.isVector4)S.boundary=16,S.storage=16;else if(w.isMatrix3)S.boundary=16,S.storage=48;else if(w.isMatrix4)S.boundary=16,S.storage=64;else if(w.isTexture)Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(w))S.boundary=16,S.storage=w.byteLength;else Kt("WebGLRenderer: Unsupported uniform value type.",w);if(M===!0)S.boundary=16,S.storage=Math.ceil(S.storage/16)*16;return S}function p(w){let M=w.target;M.removeEventListener("dispose",p),t.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let w in s)t.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:g}}var Iy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function Dy(){if(bi===null)bi=new wa(Iy,16,16,Es,vi),bi.name="DFG_LUT",bi.minFilter=Vn,bi.magFilter=Vn,bi.wrapS=ua,bi.wrapT=ua,bi.generateMipmaps=!1,bi.needsUpdate=!0;return bi}class Wh{constructor(t={}){let{canvas:e=lf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ni}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let _=u,b=new Set([Tc,wc,Mc]),p=new Set([ni,Ki,ro,ws,bc,Sc]),g=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,A=null,E=[],f=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,I=null,k=null,U=null,F=null;this._outputColorSpace=va;let B=0,Y=0,O=null,tt=-1,X=null,J=new Ue,Ct=new Ue,bt=null,j=new le(0),rt=0,{width:Pt,height:ot}=e,ut=1,ht=null,Zt=null,kt=new Ue(0,0,Pt,ot),Nt=new Ue(0,0,Pt,ot),qt=!1,Q=new ys,st=new Ea,ct=!1,Mt=!1,St=new Re,zt=new P,Gt=new Ue,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ve(){return O===null?ut:1}let N=n;function Je(v,D){return e.getContext(v,D)}let ie,qe,_t,Te,$t,te,Ke,T,x,z,it,et,ft,xt,q,K,mt,Wt,C,Z,nt,dt,wt;try{let v={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${dd}`);if(e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),N===null){if(N=Je("webgl2",v),N===null)if(Je("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}At()}catch(v){throw e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),Jt("WebGLRenderer: "+v.message),v}function At(){if(ie=new Vx(N),ie.init(),nt=new Ty(N,ie),qe=new Dx(N,ie,t,nt),_t=new My(N,ie),qe.reversedDepthBuffer&&d)_t.buffers.depth.setReversed(!0);k=N.createFramebuffer(),U=N.createFramebuffer(),F=N.createFramebuffer(),Te=new qx(N),$t=new cy,te=new wy(N,ie,_t,$t,qe,nt,Te),Ke=new Hx(R),T=new Xg(N),dt=new Px(N,T),x=new Wx(N,T,Te,dt),z=new Zx(N,x,T,dt,Te),Wt=new Yx(N,qe,te),q=new Lx($t),it=new ly(R,Ke,ie,qe,dt,q),et=new Cy(R,$t),ft=new uy,xt=new _y(ie),mt=new Cx(R,Ke,_t,z,m,a),K=new Sy(R,z,qe),wt=new Py(N,Te,qe,_t),C=new Ix(N,ie,Te),Z=new Xx(N,ie,Te),Te.programs=it.programs,R.capabilities=qe,R.extensions=ie,R.properties=$t,R.renderLists=ft,R.shadowMap=K,R.state=_t,R.info=Te}if(_!==ni)y=new Jx(_,e.width,e.height,o,i,s);let It=new up(R,N);this.xr=It,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let v=ie.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=ie.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(v){if(v===void 0||v===ut)return;ut=v,this.setSize(Pt,ot,!1)},this.getSize=function(v){return v.set(Pt,ot)},this.setSize=function(v,D,W=!0){if(It.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Pt=v,ot=D,e.width=Math.floor(v*ut),e.height=Math.floor(D*ut),W===!0)e.style.width=v+"px",e.style.height=D+"px";if(y!==null)y.setSize(e.width,e.height);this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(Pt*ut,ot*ut).floor()},this.setDrawingBufferSize=function(v,D,W){if(Pt=v,ot=D,ut=W,e.width=Math.floor(v*W),e.height=Math.floor(D*W),y!==null)y.setSize(e.width,e.height);this.setViewport(0,0,v,D)},this.setEffects=function(v){if(_===ni){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let D=0;D<v.length;D++)if(v[D].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(J)},this.getViewport=function(v){return v.copy(kt)},this.setViewport=function(v,D,W,G){if(v.isVector4)kt.set(v.x,v.y,v.z,v.w);else kt.set(v,D,W,G);_t.viewport(J.copy(kt).multiplyScalar(ve()).round())},this.getScissor=function(v){return v.copy(Nt)},this.setScissor=function(v,D,W,G){if(v.isVector4)Nt.set(v.x,v.y,v.z,v.w);else Nt.set(v,D,W,G);_t.scissor(Ct.copy(Nt).multiplyScalar(ve()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(v){_t.setScissorTest(qt=v)},this.setOpaqueSort=function(v){ht=v},this.setTransparentSort=function(v){Zt=v},this.getClearColor=function(v){return v.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(v=!0,D=!0,W=!0){let G=0;if(v){let H=!1;if(O!==null){let vt=O.texture.format;H=b.has(vt)}if(H){let vt=O.texture.type,Ft=p.has(vt),yt=mt.getClearColor(),Rt=mt.getClearAlpha(),{r:Xt,g:jt,b:me}=yt;if(Ft)g[0]=Xt,g[1]=jt,g[2]=me,g[3]=Rt,N.clearBufferuiv(N.COLOR,0,g);else w[0]=Xt,w[1]=jt,w[2]=me,w[3]=Rt,N.clearBufferiv(N.COLOR,0,w)}else G|=N.COLOR_BUFFER_BIT}if(D)G|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(W)G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(G!==0)N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),I=v},this.dispose=function(){if(e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),y!==null)y.dispose();mt.dispose(),ft.dispose(),xt.dispose(),te.dispose(),$t.dispose(),Ke.dispose(),z.dispose(),x.dispose(),dt.dispose(),wt.dispose(),it.dispose(),It.dispose(),It.removeEventListener("sessionstart",bu),It.removeEventListener("sessionend",Su),us.stop()};function pt(v){v.preventDefault(),hh("WebGLRenderer: Context Lost."),L=!0}function se(){hh("WebGLRenderer: Context Restored."),L=!1;let v=Te.autoReset,D=K.enabled,W=K.autoUpdate,G=K.needsUpdate,H=K.type;At(),Te.autoReset=v,K.enabled=D,K.autoUpdate=W,K.needsUpdate=G,K.type=H}function Ht(v){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Tt(v){let D=v.target;D.removeEventListener("dispose",Tt),ue(D)}function ue(v){Ye(v),$t.remove(v)}function Ye(v){let D=$t.get(v).programs;if(D!==void 0){if(D.forEach(function(W){it.releaseProgram(W)}),v.isShaderMaterial||v.isNodeMaterial)it.releaseShaderCache(v)}}this.renderBufferDirect=function(v,D,W,G,H,vt){if(D===null)D=ae;let Ft=H.isMesh&&H.matrixWorld.determinantAffine()<0,yt=xm(v,D,W,G,H);_t.setMaterial(G,Ft);let Rt=W.index,Xt=1;if(G.wireframe===!0){if(Rt=x.getWireframeAttribute(W),Rt===void 0)return;Xt=2}let jt=W.drawRange,me=W.attributes.position,Bt=jt.start*Xt,fe=(jt.start+jt.count)*Xt;if(vt!==null)Bt=Math.max(Bt,vt.start*Xt),fe=Math.min(fe,(vt.start+vt.count)*Xt);if(Rt!==null)Bt=Math.max(Bt,0),fe=Math.min(fe,Rt.count);else if(me!==void 0&&me!==null)Bt=Math.max(Bt,0),fe=Math.min(fe,me.count);let Ve=fe-Bt;if(Ve<0||Ve===1/0)return;dt.setup(H,G,yt,W,Rt);let Le,Ie=C;if(Rt!==null)Le=T.get(Rt),Ie=Z,Ie.setIndex(Le);if(H.isMesh)if(G.wireframe===!0)_t.setLineWidth(G.wireframeLinewidth*ve()),Ie.setMode(N.LINES);else Ie.setMode(N.TRIANGLES);else if(H.isLine){let ln=G.linewidth;if(ln===void 0)ln=1;if(_t.setLineWidth(ln*ve()),H.isLineSegments)Ie.setMode(N.LINES);else if(H.isLineLoop)Ie.setMode(N.LINE_LOOP);else Ie.setMode(N.LINE_STRIP)}else if(H.isPoints)Ie.setMode(N.POINTS);else if(H.isSprite)Ie.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(!ie.get("WEBGL_multi_draw")){let{_multiDrawStarts:ln,_multiDrawCounts:Ot,_multiDrawCount:gn}=H,ye=Rt?T.get(Rt).bytesPerElement:1,ds=$t.get(G).currentProgram.getUniforms();for(let cn=0;cn<gn;cn++)ds.setValue(N,"_gl_DrawID",cn),Ie.render(ln[cn]/ye,Ot[cn])}else Ie.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)Ie.renderInstances(Bt,Ve,H.count);else if(W.isInstancedBufferGeometry){let ln=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ot=Math.min(W.instanceCount,ln);Ie.renderInstances(Bt,Ve,Ot)}else Ie.render(Bt,Ve)};function kn(v,D,W,G){if(I!==null&&v.isNodeMaterial)I.setObject(G,v);if(ct===!0)q.setState(v,W,!1);if(v.transparent===!0&&v.side===Hn&&v.forceSinglePass===!1)v.side=fn,v.needsUpdate=!0,Or(v,D,G),v.side=hr,v.needsUpdate=!0,Or(v,D,G),v.side=Hn;else Or(v,D,G)}this.compile=function(v,D,W=null){if(W===null)W=v;if(I!==null)I.renderStart(v,D,W);if(A=xt.get(W),A.init(D),f.push(A),W.traverseVisible(function(H){if(H.isLight&&H.layers.test(D.layers)){if(A.pushLight(H),H.castShadow)A.pushShadow(H)}}),v!==W)v.traverseVisible(function(H){if(H.isLight&&H.layers.test(D.layers)){if(A.pushLight(H),H.castShadow)A.pushShadow(H)}});if(A.setupLights(),I!==null)I.updateLights(A.state.lightsArray);if(Mt=this.localClippingEnabled,ct=q.init(this.clippingPlanes,Mt),ct===!0)q.setGlobalState(this.clippingPlanes,D);if(I!==null)K.render(A.state.shadowsArray,W,D);let G=new Set;if(v.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let vt=H.material;if(vt)if(Array.isArray(vt))for(let Ft=0;Ft<vt.length;Ft++){let yt=vt[Ft];kn(yt,W,D,H),G.add(yt)}else kn(vt,W,D,H),G.add(vt)}),A=f.pop(),I!==null)I.renderEnd();return G},this.compileAsync=function(v,D,W=null){let G=this.compile(v,D,W);return new Promise((H)=>{function vt(){if(G.forEach(function(Ft){let Rt=$t.get(Ft).currentProgram;if(Rt===void 0||Rt.isReady())G.delete(Ft)}),G.size===0){H(v);return}setTimeout(vt,10)}if(ie.get("KHR_parallel_shader_compile")!==null)vt();else setTimeout(vt,10)})};let Ll=null;function gm(v){if(Ll)Ll(v)}function bu(){us.stop()}function Su(){us.start()}let us=new Zf;if(us.setAnimationLoop(gm),typeof self<"u")us.setContext(self);this.setAnimationLoop=function(v){Ll=v,It.setAnimationLoop(v),v===null?us.stop():us.start()},It.addEventListener("sessionstart",bu),It.addEventListener("sessionend",Su),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(I!==null)I.renderStart(v,D);let W=It.enabled===!0&&It.isPresenting===!0,G=y!==null&&(O===null||W)&&y.begin(R,O);if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(D.parent===null&&D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(It.enabled===!0&&It.isPresenting===!0&&(y===null||y.isCompositing()===!1)){if(It.cameraAutoUpdate===!0)It.updateCamera(D);D=It.getCamera()}if(v.isScene===!0)v.onBeforeRender(R,v,D,O);if(A=xt.get(v,f.length),A.init(D),A.state.textureUnits=te.getTextureUnits(),f.push(A),St.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera)st.setFromArrayCamera(D);else Q.setFromProjectionMatrix(St,ch,D.reversedDepth);if(Mt=this.localClippingEnabled,ct=q.init(this.clippingPlanes,Mt),S=ft.get(v,E.length),S.init(),E.push(S),this.info.render.frame++,It.enabled===!0&&It.isPresenting===!0){let Ft=R.xr.getDepthSensingMesh();if(Ft!==null)Nl(Ft,D,-1/0,R.sortObjects)}if(Nl(v,D,0,R.sortObjects),S.finish(),I!==null)I.updateLights(A.state.lightsArray);if(R.sortObjects===!0)S.sort(ht,Zt);if(he=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,he)mt.addToRenderList(S,v);if(this.info.autoReset===!0)this.info.reset();if(ct===!0)q.beginShadows();let H=A.state.shadowsArray;if(K.render(H,v,D),ct===!0)q.endShadows();if((G&&y.hasRenderPass())===!1){let Ft=S.opaque,yt=S.transmissive;if(A.setupLights(),D.isArrayCamera){let Rt=D.cameras;if(yt.length>0)for(let Xt=0,jt=Rt.length;Xt<jt;Xt++){let me=Rt[Xt];wu(Ft,yt,v,me)}if(he)mt.render(v);for(let Xt=0,jt=Rt.length;Xt<jt;Xt++){let me=Rt[Xt];Mu(S,v,me,me.viewport)}}else{if(yt.length>0)wu(Ft,yt,v,D);if(he)mt.render(v);Mu(S,v,D)}}if(O!==null&&Y===0)te.updateMultisampleRenderTarget(O),te.updateRenderTargetMipmap(O);if(G)y.end(R);if(v.isScene===!0)v.onAfterRender(R,v,D);if(dt.resetDefaultState(),tt=-1,X=null,f.pop(),f.length>0){if(A=f[f.length-1],te.setTextureUnits(A.state.textureUnits),ct===!0)q.setGlobalState(R.clippingPlanes,A.state.camera)}else A=null;if(E.pop(),E.length>0)S=E[E.length-1];else S=null;if(I!==null)I.renderEnd()};function Nl(v,D,W,G){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)W=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(D)}else if(v.isLight){if(A.pushLight(v),v.castShadow)A.pushShadow(v)}else if(v.isSprite){let Ft=D.isArrayCamera?st:Q;if(!v.frustumCulled||v.intersectsFrustum(Ft)){if(G)Gt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(St);let yt=z.update(v),Rt=v.material;if(Rt.visible)S.push(v,yt,Rt,W,Gt.z,null,D)}}else if(v.isMesh||v.isLine||v.isPoints){let Ft=D.isArrayCamera?st:Q;if(!v.frustumCulled||v.intersectsFrustum(Ft)){let yt=z.update(v),Rt=v.material;if(G){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();Gt.copy(v.boundingSphere.center)}else{if(yt.boundingSphere===null)yt.computeBoundingSphere();Gt.copy(yt.boundingSphere.center)}Gt.applyMatrix4(v.matrixWorld).applyMatrix4(St)}if(Array.isArray(Rt)){let Xt=yt.groups;for(let jt=0,me=Xt.length;jt<me;jt++){let Bt=Xt[jt],fe=Rt[Bt.materialIndex];if(fe&&fe.visible)S.push(v,yt,fe,W,Gt.z,Bt,D)}}else if(Rt.visible)S.push(v,yt,Rt,W,Gt.z,null,D)}}}let vt=v.children;for(let Ft=0,yt=vt.length;Ft<yt;Ft++)Nl(vt[Ft],D,W,G)}function Mu(v,D,W,G){let{opaque:H,transmissive:vt,transparent:Ft}=v;if(A.setupLightsView(W),ct===!0)q.setGlobalState(R.clippingPlanes,W);if(G)_t.viewport(J.copy(G));if(H.length>0)Do(H,D,W);if(vt.length>0)Do(vt,D,W);if(Ft.length>0)Do(Ft,D,W);_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function wu(v,D,W,G){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[G.id]===void 0){let Bt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[G.id]=new Wn(1,1,{generateMipmaps:!0,type:Bt?vi:ni,minFilter:dr,samples:Math.max(4,qe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let vt=A.state.transmissionRenderTarget[G.id],Ft=G.viewport||J;vt.setSize(Ft.z*R.transmissionResolutionScale,Ft.w*R.transmissionResolutionScale);let yt=R.getRenderTarget(),Rt=R.getActiveCubeFace(),Xt=R.getActiveMipmapLevel();if(R.setRenderTarget(vt),R.getClearColor(j),rt=R.getClearAlpha(),rt<1)R.setClearColor(16777215,0.5);if(R.clear(),he)mt.render(W);let jt=R.toneMapping;R.toneMapping=_i;let me=G.viewport;if(G.viewport!==void 0)G.viewport=void 0;if(A.setupLightsView(G),ct===!0)q.setGlobalState(R.clippingPlanes,G);if(Do(v,W,G),te.updateMultisampleRenderTarget(vt),te.updateRenderTargetMipmap(vt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let fe=0,Ve=D.length;fe<Ve;fe++){let Le=D[fe],{object:Ie,geometry:ln,material:Ot,group:gn}=Le;if(Ot.side===Hn&&Ie.layers.test(G.layers)){let ye=Ot.side;Ot.side=fn,Ot.needsUpdate=!0,Tu(Ie,W,G,ln,Ot,gn),Ot.side=ye,Ot.needsUpdate=!0,Bt=!0}}if(Bt===!0)te.updateMultisampleRenderTarget(vt),te.updateRenderTargetMipmap(vt)}if(R.setRenderTarget(yt,Rt,Xt),R.setClearColor(j,rt),me!==void 0)G.viewport=me;R.toneMapping=jt}function Do(v,D,W){let G=D.isScene===!0?D.overrideMaterial:null;for(let H=0,vt=v.length;H<vt;H++){let Ft=v[H],{object:yt,geometry:Rt,group:Xt}=Ft,jt=Ft.material;if(jt.allowOverride===!0&&G!==null)jt=G;if(yt.layers.test(W.layers))Tu(yt,D,W,Rt,jt,Xt)}}function Tu(v,D,W,G,H,vt){if(I!==null&&H.isNodeMaterial)I.setObject(v,H);if(v.onBeforeRender(R,D,W,G,H,vt),v.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),H.onBeforeRender(R,D,W,G,v,vt),H.transparent===!0&&H.side===Hn&&H.forceSinglePass===!1)H.side=fn,H.needsUpdate=!0,R.renderBufferDirect(W,D,G,H,v,vt),H.side=hr,H.needsUpdate=!0,R.renderBufferDirect(W,D,G,H,v,vt),H.side=Hn;else R.renderBufferDirect(W,D,G,H,v,vt);v.onAfterRender(R,D,W,G,H,vt)}function Eu(v){let D=0;for(let W of v)if(W.texture!==null)D++;return D}function Or(v,D,W){if(D.isScene!==!0)D=ae;let G=$t.get(v),H=A.state.lights,vt=A.state.shadowsArray,Ft=H.state.version,yt=it.getParameters(v,H.state,vt,D,W,A.state.lightProbeGridArray),Rt=it.getProgramCacheKey(yt),Xt=G.programs;G.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let jt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;if(G.envMap=Ke.get(v.envMap||G.environment,jt),G.envMapRotation=G.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,Xt===void 0)v.addEventListener("dispose",Tt),Xt=new Map,G.programs=Xt,G.programVariants=new Map;let me=Xt.get(Rt);if(me!==void 0){if(G.currentProgram===me&&G.lightsStateVersion===Ft)return Ru(v,yt),me}else{if(yt.uniforms=it.getUniforms(v),I!==null&&v.isNodeMaterial)I.build(v,W,yt);v.onBeforeCompile(yt,R),me=it.acquireProgram(yt,Rt),Xt.set(Rt,me),G.uniforms=yt.uniforms}let Bt=G.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)Bt.clippingPlanes=q.uniform;if(Ru(v,yt),G.needsLights=ym(v),G.lightsStateVersion=Ft,G.needsLights)Bt.ambientLightColor.value=H.state.ambient,Bt.sunLights.value=H.state.sun,Bt.sunLightShadows.value=H.state.sunShadow,Bt.directionalLights.value=H.state.directional,Bt.directionalLightShadows.value=H.state.directionalShadow,Bt.spotLights.value=H.state.spot,Bt.spotLightShadows.value=H.state.spotShadow,Bt.rectAreaLights.value=H.state.rectArea,Bt.ltc_1.value=H.state.rectAreaLTC1,Bt.ltc_2.value=H.state.rectAreaLTC2,Bt.pointLights.value=H.state.point,Bt.pointLightShadows.value=H.state.pointShadow,Bt.hemisphereLights.value=H.state.hemi,Bt.sunShadowMatrix.value=H.state.sunShadowMatrix,Bt.sunShadowCascade.value=H.state.sunShadowCascade,Bt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Bt.spotLightMatrix.value=H.state.spotLightMatrix,Bt.spotLightMap.value=H.state.spotLightMap,Bt.pointShadowMatrix.value=H.state.pointShadowMatrix;return G.numLightProbeGrids=Eu(A.state.lightProbeGridArray),G.currentProgram=me,G.uniformsList=null,me}function _m(v,D,W,G,H){let vt=$t.get(v),Ft=vt.currentProgram.id+","+G+","+H,yt=vt.programVariants.get(Ft);if(yt===void 0)yt=Or(v,D,W),vt.programVariants.set(Ft,yt);else vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=G,vt.toneMapping=H;return yt}function Au(v){if(v.uniformsList===null){let D=v.currentProgram.getUniforms();v.uniformsList=_o.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function Ru(v,D){let W=$t.get(v);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function xm(v,D,W,G,H){if(D.isScene!==!0)D=ae;te.resetTextureUnits();let vt=D.fog,Ft=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,yt=O===null?R.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ge.workingColorSpace,Rt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Xt=Ke.get(G.envMap||Ft,Rt),jt=G.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,me=!!W.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Bt=!!W.morphAttributes.position,fe=!!W.morphAttributes.normal,Ve=!!W.morphAttributes.color,Le=_i;if(G.toneMapped){if(O===null||O.isXRRenderTarget===!0)Le=R.toneMapping}let Ie=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ln=Ie!==void 0?Ie.length:0,Ot=$t.get(G),gn=A.state.lights;if(ct===!0){if(Mt===!0||v!==X){let Ne=v===X&&G.id===tt;q.setState(G,v,Ne)}}let ye=!1,ds=!1;if(G.version===Ot.__version){if(Ot.needsLights&&Ot.lightsStateVersion!==gn.state.version)ye=!0;else if(H.isBatchedMesh&&Ot.batching===!1)ye=!0;else if(!H.isBatchedMesh&&Ot.batching===!0)ye=!0;else if(H.isBatchedMesh&&Ot.batchingColor===!0&&H._colorsTexture===null)ye=!0;else if(H.isBatchedMesh&&Ot.batchingColor===!1&&H._colorsTexture!==null)ye=!0;else if(H.isInstancedMesh&&Ot.instancing===!1)ye=!0;else if(!H.isInstancedMesh&&Ot.instancing===!0)ye=!0;else if(H.isSkinnedMesh&&Ot.skinning===!1)ye=!0;else if(!H.isSkinnedMesh&&Ot.skinning===!0)ye=!0;else if(H.isInstancedMesh&&Ot.instancingColor===!0&&H.instanceColor===null)ye=!0;else if(H.isInstancedMesh&&Ot.instancingColor===!1&&H.instanceColor!==null)ye=!0;else if(H.isInstancedMesh&&Ot.instancingMorph===!0&&H.morphTexture===null)ye=!0;else if(H.isInstancedMesh&&Ot.instancingMorph===!1&&H.morphTexture!==null)ye=!0;else if(Ot.envMap!==Xt)ye=!0;else if(G.fog===!0&&Ot.fog!==vt)ye=!0;else if(Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==q.numPlanes||Ot.numIntersection!==q.numIntersection))ye=!0;else if(Ot.vertexAlphas!==jt)ye=!0;else if(Ot.vertexTangents!==me)ye=!0;else if(Ot.morphTargets!==Bt)ye=!0;else if(Ot.morphNormals!==fe)ye=!0;else if(Ot.morphColors!==Ve)ye=!0;else if(Ot.morphTargetsCount!==ln)ye=!0;else if(Ot.numLightProbeGrids!==Eu(A.state.lightProbeGridArray))ye=!0;else if(Ot.outputColorSpace!==yt||Ot.toneMapping!==Le)ds=!0}else ye=!0,Ot.__version=G.version;let cn=Ot.currentProgram;if(ye===!0||ds===!0){if(cn=ds===!0?_m(G,D,H,yt,Le):Or(G,D,H),I&&G.isNodeMaterial)I.onUpdateProgram(G,cn,Ot)}let Lo=!1,Vi=!1,fs=!1,xe=cn.getUniforms(),sn=Ot.uniforms;if(_t.useProgram(cn.program))Lo=!0,Vi=!0,fs=!0;if(G.id!==tt)tt=G.id,Vi=!0;if(Lo||X!==v){if(_t.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();xe.setValue(N,"projectionMatrix",v.projectionMatrix),xe.setValue(N,"viewMatrix",v.matrixWorldInverse);let je=xe.map.cameraPosition;if(je!==void 0)je.setValue(N,zt.setFromMatrixPosition(v.matrixWorld));if(qe.logarithmicDepthBuffer)xe.setValue(N,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)xe.setValue(N,"isOrthographic",v.isOrthographicCamera===!0);if(X!==v)X=v,Vi=!0,fs=!0}if(Ot.needsLights){if(gn.state.sunShadowMap.length>0)xe.setValue(N,"sunShadowMap",gn.state.sunShadowMap,te);if(gn.state.directionalShadowMap.length>0)xe.setValue(N,"directionalShadowMap",gn.state.directionalShadowMap,te);if(gn.state.spotShadowMap.length>0)xe.setValue(N,"spotShadowMap",gn.state.spotShadowMap,te);if(gn.state.pointShadowMap.length>0)xe.setValue(N,"pointShadowMap",gn.state.pointShadowMap,te)}if(H.isSkinnedMesh){xe.setOptional(N,H,"bindMatrix"),xe.setOptional(N,H,"bindMatrixInverse");let Ne=H.skeleton;if(Ne){if(Ne.boneTexture===null)Ne.computeBoneTexture();xe.setValue(N,"boneTexture",Ne.boneTexture,te)}}if(H.isBatchedMesh){if(xe.setOptional(N,H,"batchingTexture"),xe.setValue(N,"batchingTexture",H._matricesTexture,te),xe.setOptional(N,H,"batchingIdTexture"),xe.setValue(N,"batchingIdTexture",H._indirectTexture,te),xe.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null)xe.setValue(N,"batchingColorTexture",H._colorsTexture,te)}let Kn=W.morphAttributes;if(Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)Wt.update(H,W,cn);if(Vi||Ot.receiveShadow!==H.receiveShadow)Ot.receiveShadow=H.receiveShadow,xe.setValue(N,"receiveShadow",H.receiveShadow);if((G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null)sn.envMapIntensity.value=D.environmentIntensity;if(sn.dfgLUT!==void 0)sn.dfgLUT.value=Dy();if(Vi){if(xe.setValue(N,"toneMappingExposure",R.toneMappingExposure),Ot.needsLights)vm(sn,fs);if(vt&&G.fog===!0)et.refreshFogUniforms(sn,vt);if(et.refreshMaterialUniforms(sn,G,ut,ot,A.state.transmissionRenderTarget[v.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Ne=M,je=0;for(let ui of A.state.lightProbeGridArray){if(ui.texture===null)continue;Ne.textures[je]=ui.texture,Ne.min[je]=ui.boundingBox.min,Ne.max[je]=ui.boundingBox.max,Ne.resolution[je]=ui.resolution,Ne.intensity[je]=ui.intensity,je++}for(let ui in Ne)Ne[ui].length=je;sn.probesSH.value=Ne.textures,sn.probesMin.value=Ne.min,sn.probesMax.value=Ne.max,sn.probesResolution.value=Ne.resolution,sn.probesIntensity.value=Ne.intensity}_o.upload(N,Au(Ot),sn,te)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0)_o.upload(N,Au(Ot),sn,te),G.uniformsNeedUpdate=!1;if(G.isSpriteMaterial)xe.setValue(N,"center",H.center);if(xe.setValue(N,"modelViewMatrix",H.modelViewMatrix),xe.setValue(N,"normalMatrix",H.normalMatrix),xe.setValue(N,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let Ne=G.uniformsGroups;for(let je=0,ui=Ne.length;je<ui;je++){let Pu=Ne[je];wt.update(Pu,cn),wt.bind(Pu,cn)}}return cn}function vm(v,D){v.ambientLightColor.needsUpdate=D,v.sunLights.needsUpdate=D,v.sunLightShadows.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function ym(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(v,D,W){let G=$t.get(v);if(G.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1)G.__useRenderToTexture=!1;$t.get(v.texture).__webglTexture=D,$t.get(v.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:W,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,D){let W=$t.get(v);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(v,D=0,W=0){O=v,B=D,Y=W;let G=null,H=!1,vt=!1;if(v){let yt=$t.get(v);if(yt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(N.FRAMEBUFFER,yt.__webglFramebuffer),J.copy(v.viewport),Ct.copy(v.scissor),bt=v.scissorTest,_t.viewport(J),_t.scissor(Ct),_t.setScissorTest(bt),tt=-1;return}else if(yt.__webglFramebuffer===void 0)te.setupRenderTarget(v);else if(yt.__hasExternalTextures)te.rebindTextures(v,$t.get(v.texture).__webglTexture,$t.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let jt=v.depthTexture;if(yt.__boundDepthTexture!==jt){if(jt!==null&&$t.has(jt)&&(v.width!==jt.image.width||v.height!==jt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(v)}}let Rt=v.texture;if(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)vt=!0;let Xt=$t.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(Xt[D]))G=Xt[D][W];else G=Xt[D];H=!0}else if(v.samples>0&&te.useMultisampledRTT(v)===!1)G=$t.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(Xt))G=Xt[W];else G=Xt;J.copy(v.viewport),Ct.copy(v.scissor),bt=v.scissorTest}else J.copy(kt).multiplyScalar(ut).round(),Ct.copy(Nt).multiplyScalar(ut).round(),bt=qt;if(W!==0)G=k;if(_t.bindFramebuffer(N.FRAMEBUFFER,G))_t.drawBuffers(v,G);if(_t.viewport(J),_t.scissor(Ct),_t.setScissorTest(bt),H){let yt=$t.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,yt.__webglTexture,W)}else if(vt){let yt=D;for(let Rt=0;Rt<v.textures.length;Rt++){let Xt=$t.get(v.textures[Rt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Rt,Xt.__webglTexture,W,yt)}}else if(v!==null&&W!==0){let yt=$t.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yt.__webglTexture,W)}tt=-1};function Cu(v){let D=$t.get(v);if(D.__readFormat!==v.format||D.__readType!==v.type)D.__readFormat=v.format,D.__readType=v.type,D.__formatReadable=qe.textureFormatReadable(v.format),D.__typeReadable=qe.textureTypeReadable(v.type);return D}if(this.readRenderTargetPixels=function(v,D,W,G,H,vt,Ft,yt=0){if(!(v&&v.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=$t.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ft!==void 0)Rt=Rt[Ft];if(Array.isArray(Rt))Rt=Rt[0];if(Rt){let Xt=_t.getBoundFramebuffer(N.READ_FRAMEBUFFER);_t.bindFramebuffer(N.READ_FRAMEBUFFER,Rt);try{let jt=v.textures[yt],{format:me,type:Bt}=jt;if(v.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+yt);let fe=Cu(jt);if(fe.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(D>=0&&D<=v.width-G&&(W>=0&&W<=v.height-H))N.readPixels(D,W,G,H,nt.convert(me),nt.convert(Bt),vt)}finally{_t.bindFramebuffer(N.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(v,D,W,G,H,vt,Ft,yt=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=$t.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ft!==void 0)Rt=Rt[Ft];if(Array.isArray(Rt))Rt=Rt[0];if(Rt)if(D>=0&&D<=v.width-G&&(W>=0&&W<=v.height-H)){let Xt=_t.getBoundFramebuffer(N.READ_FRAMEBUFFER);_t.bindFramebuffer(N.READ_FRAMEBUFFER,Rt);let jt=v.textures[yt],{format:me,type:Bt}=jt;if(v.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+yt);let fe=Cu(jt);if(fe.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ve),N.bufferData(N.PIXEL_PACK_BUFFER,vt.byteLength,N.STREAM_READ),N.readPixels(D,W,G,H,nt.convert(me),nt.convert(Bt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(N.READ_FRAMEBUFFER,Xt);let Le=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await hf(N,Le,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ve),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,vt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ve),N.deleteSync(Le),vt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,D=null,W=0){let G=Math.pow(2,-W),H=Math.floor(v.image.width*G),vt=Math.floor(v.image.height*G),Ft=D!==null?D.x:0,yt=D!==null?D.y:0;te.setTexture2D(v,0),_t.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Ft,yt,H,vt),_t.unbindTexture()},this.copyTextureToTexture=function(v,D,W=null,G=null,H=0,vt=0){let Ft,yt,Rt,Xt,jt,me,Bt,fe,Ve,Le=v.isCompressedTexture?v.mipmaps[vt]:v.image;if(W!==null)Ft=W.max.x-W.min.x,yt=W.max.y-W.min.y,Rt=W.isBox3?W.max.z-W.min.z:1,Xt=W.min.x,jt=W.min.y,me=W.isBox3?W.min.z:0;else{let xe=Math.pow(2,-H);if(Ft=Math.floor(v.width*xe),yt=Math.floor(v.height*xe),v.isDataArrayTexture)Rt=Le.depth;else if(v.isData3DTexture)Rt=Math.floor(Le.depth*xe);else Rt=1;Xt=0,jt=0,me=0}if(G!==null)Bt=G.x,fe=G.y,Ve=G.z;else Bt=0,fe=0,Ve=0;let Ie=nt.convert(D.format),ln=nt.convert(D.type),Ot;if(D.isData3DTexture)te.setTexture3D(D,0),Ot=N.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)te.setTexture2DArray(D,0),Ot=N.TEXTURE_2D_ARRAY;else te.setTexture2D(D,0),Ot=N.TEXTURE_2D;_t.activeTexture(N.TEXTURE0),_t.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),_t.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),_t.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let gn=_t.getParameter(N.UNPACK_ROW_LENGTH),ye=_t.getParameter(N.UNPACK_IMAGE_HEIGHT),ds=_t.getParameter(N.UNPACK_SKIP_PIXELS),cn=_t.getParameter(N.UNPACK_SKIP_ROWS),Lo=_t.getParameter(N.UNPACK_SKIP_IMAGES);_t.pixelStorei(N.UNPACK_ROW_LENGTH,Le.width),_t.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Le.height),_t.pixelStorei(N.UNPACK_SKIP_PIXELS,Xt),_t.pixelStorei(N.UNPACK_SKIP_ROWS,jt),_t.pixelStorei(N.UNPACK_SKIP_IMAGES,me);let Vi=v.isDataArrayTexture||v.isData3DTexture,fs=D.isDataArrayTexture||D.isData3DTexture;if(v.isDepthTexture){let xe=$t.get(v),sn=$t.get(D),Kn=$t.get(xe.__renderTarget),Ne=$t.get(sn.__renderTarget);_t.bindFramebuffer(N.READ_FRAMEBUFFER,Kn.__webglFramebuffer),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let je=0;je<Rt;je++){if(Vi)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$t.get(v).__webglTexture,H,me+je),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$t.get(D).__webglTexture,vt,Ve+je);N.blitFramebuffer(Xt,jt,Xt+Ft,jt+yt,Bt,fe,Bt+Ft,fe+yt,N.DEPTH_BUFFER_BIT,N.NEAREST)}_t.bindFramebuffer(N.READ_FRAMEBUFFER,null),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||v.isRenderTargetTexture||$t.has(v)){let xe=$t.get(v),sn=$t.get(D);_t.bindFramebuffer(N.READ_FRAMEBUFFER,U),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,F);for(let Kn=0;Kn<Rt;Kn++){if(Vi)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xe.__webglTexture,H,me+Kn);else N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xe.__webglTexture,H);if(fs)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,sn.__webglTexture,vt,Ve+Kn);else N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,sn.__webglTexture,vt);if(H!==0)N.blitFramebuffer(Xt,jt,Xt+Ft,jt+yt,Bt,fe,Bt+Ft,fe+yt,N.COLOR_BUFFER_BIT,N.NEAREST);else if(fs)N.copyTexSubImage3D(Ot,vt,Bt,fe,Ve+Kn,Xt,jt,Ft,yt);else N.copyTexSubImage2D(Ot,vt,Bt,fe,Xt,jt,Ft,yt)}_t.bindFramebuffer(N.READ_FRAMEBUFFER,null),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(fs)if(v.isDataTexture||v.isData3DTexture)N.texSubImage3D(Ot,vt,Bt,fe,Ve,Ft,yt,Rt,Ie,ln,Le.data);else if(D.isCompressedArrayTexture)N.compressedTexSubImage3D(Ot,vt,Bt,fe,Ve,Le.width,Le.height,Rt,Ie,Le.data);else N.texSubImage3D(Ot,vt,Bt,fe,Ve,Ft,yt,Rt,Ie,ln,Le);else if(v.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,vt,Bt,fe,Ft,yt,Ie,ln,Le.data);else if(v.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,vt,Bt,fe,Le.width,Le.height,Ie,Le.data);else N.texSubImage2D(N.TEXTURE_2D,vt,Bt,fe,Ft,yt,Ie,ln,Le);if(_t.pixelStorei(N.UNPACK_ROW_LENGTH,gn),_t.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ye),_t.pixelStorei(N.UNPACK_SKIP_PIXELS,ds),_t.pixelStorei(N.UNPACK_SKIP_ROWS,cn),_t.pixelStorei(N.UNPACK_SKIP_IMAGES,Lo),vt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0)N.generateMipmap(Ot);_t.unbindTexture()},this.initRenderTarget=function(v){if($t.get(v).__webglFramebuffer===void 0)te.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)te.setTextureCube(v,0);else if(v.isData3DTexture)te.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)te.setTexture2DArray(v,0);else te.setTexture2D(v,0);_t.unbindTexture()},this.resetState=function(){B=0,Y=0,O=null,_t.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ch}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}var fp={type:"change"},qh={type:"start"},mp={type:"end"},ja=new co,pp=new Gn,Ly=Math.cos(70*fh.DEG2RAD),en=new P,wn=2*Math.PI,be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xh=0.000001;class Yh extends Xa{constructor(t,e=null){super(t,e);if(this.state=be.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zi.ROTATE,MIDDLE:Zi.DOLLY,RIGHT:Zi.PAN},this.touches={ONE:$i.ROTATE,TWO:$i.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new xn,this._lastTargetPosition=new P,this._quat=new xn().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new po,this._sphericalDelta=new po,this._scale=1,this._panOffset=new P,this._rotateStart=new at,this._rotateEnd=new at,this._rotateDelta=new at,this._panStart=new at,this._panEnd=new at,this._panDelta=new at,this._dollyStart=new at,this._dollyEnd=new at,this._dollyDelta=new at,this._dollyDirection=new P,this._mouse=new at,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Uy.bind(this),this._onPointerDown=Ny.bind(this),this._onPointerUp=Fy.bind(this),this._onContextMenu=Vy.bind(this),this._onMouseWheel=ky.bind(this),this._onKeyDown=zy.bind(this),this._onTouchStart=Gy.bind(this),this._onTouchMove=Hy.bind(this),this._onMouseDown=Oy.bind(this),this._onMouseMove=By.bind(this),this._interceptControlDown=Wy.bind(this),this._interceptControlUp=Xy.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(t){if(this._cursorStyle=t,t==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=be.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(fp),this.update(),this.state=be.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;if(en.copy(e).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===be.NONE)this._rotateLeft(this._getAutoRotationAngle(t));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=wn;else if(n>Math.PI)n-=wn;if(i<-Math.PI)i+=wn;else if(i>Math.PI)i-=wn;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),e.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=en.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(ja.origin.copy(this.object.position),ja.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ja.direction))<Ly)this.object.lookAt(this.target);else pp.setFromNormalAndCoplanarPoint(this.object.up,this.target),ja.intersectPlane(pp,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Xh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xh||this._lastTargetPosition.distanceToSquared(this.target)>Xh)return this.dispatchEvent(fp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(t){if(t!==null)return wn/60*this.autoRotateSpeed*t;else return wn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*0.01);return Math.pow(0.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){en.setFromMatrixColumn(e,0),en.multiplyScalar(-t),this._panOffset.add(en)}_panUp(t,e){if(this.screenSpacePanning===!0)en.setFromMatrixColumn(e,1);else en.setFromMatrixColumn(e,0),en.crossVectors(this.object.up,en);en.multiplyScalar(t),this._panOffset.add(en)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;en.copy(i).sub(this.target);let s=en.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){if(this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){if(this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0)this._dollyIn(this._getZoomScale(t.deltaY));else if(t.deltaY>0)this._dollyOut(this._getZoomScale(t.deltaY));this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);e=!0;break;case this.keys.BOTTOM:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);e=!0;break;case this.keys.LEFT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);e=!0;break;case this.keys.RIGHT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);e=!0;break}if(e)t.preventDefault(),this.update()}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enablePan)this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enableRotate)this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=0.5*(t.pageX+n.x),s=0.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(t.pageX+e.x)*0.5,o=(t.pageY+e.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enablePan)this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enableRotate)this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];if(e===void 0)e=new at,this._pointerPositions[t.pointerId]=e;e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(t.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function Ny(t){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(t))return;if(this._addPointer(t),t.pointerType==="touch")this._onTouchStart(t);else this._onMouseDown(t);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function Uy(t){if(this.enabled===!1)return;if(t.pointerType==="touch")this._onTouchMove(t);else this._onMouseMove(t)}function Fy(t){switch(this._removePointer(t),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(mp),this.state=be.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function Oy(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=be.DOLLY;break;case Zi.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=be.ROTATE}break;case Zi.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=be.PAN}break;default:this.state=be.NONE}if(this.state!==be.NONE)this.dispatchEvent(qh)}function By(t){switch(this.state){case be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function ky(t){if(this.enabled===!1||this.enableZoom===!1||this.state!==be.NONE)return;t.preventDefault(),this.dispatchEvent(qh),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(mp)}function zy(t){if(this.enabled===!1)return;this._handleKeyDown(t)}function Gy(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case $i.ROTATE:if(this.enableRotate===!1){this.state=be.NONE;break}this._handleTouchStartRotate(t),this.state=be.TOUCH_ROTATE;break;case $i.PAN:if(this.enablePan===!1){this.state=be.NONE;break}this._handleTouchStartPan(t),this.state=be.TOUCH_PAN;break;default:this.state=be.NONE}break;case 2:switch(this.touches.TWO){case $i.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=be.TOUCH_DOLLY_PAN;break;case $i.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=be.TOUCH_DOLLY_ROTATE;break;default:this.state=be.NONE}break;default:this.state=be.NONE}if(this.state!==be.NONE)this.dispatchEvent(qh)}function Hy(t){switch(this._trackPointer(t),this.state){case be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=be.NONE}}function Vy(t){if(this.enabled===!1)return;t.preventDefault()}function Wy(t){if(t.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Xy(t){if(t.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class Zh extends fr{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let t=new Xn;t.deleteAttribute("uv");let e=new Is({side:fn}),n=new Is,i=new Ha(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new We(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new Ta(t,n,6),o=new _n;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new We(t,vr(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new We(t,vr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new We(t,vr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let h=new We(t,vr(43));h.position.set(-0.462,8.89,14.52),h.scale.set(4.38,5.441,0.088),this.add(h);let d=new We(t,vr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,0.1),this.add(d);let u=new We(t,vr(100));u.position.set(0,20,0),u.scale.set(1,0.1,1),this.add(u)}dispose(){super.dispose();let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function vr(t){return new mr({color:0,emissive:16777215,emissiveIntensity:t})}var xo=new P;function Zn(t,e,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;xo.copy(e),xo[i]=0,xo.normalize();let c=0.5*o/(o+a),h=1-xo.angleTo(t)/l;if(Math.sign(xo[n])===1)return h*c;else return a/(o+a)+c+c*(1-h)}class Qa extends Xn{constructor(t=1,e=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(t/2,e/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new P,l=new P,c=new P(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=h.length/6,_=new P,b=0.5/r;for(let p=0,g=0;p<h.length;p+=3,g+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*b,l.y-=Math.sign(l.y)*b,l.z-=Math.sign(l.z)*b,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*s,h[p+1]=c.y*Math.sign(a.y)+l.y*s,h[p+2]=c.z*Math.sign(a.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:_.set(1,0,0),u[g+0]=Zn(_,l,"z","y",s,n),u[g+1]=1-Zn(_,l,"y","z",s,e);break;case 1:_.set(-1,0,0),u[g+0]=1-Zn(_,l,"z","y",s,n),u[g+1]=1-Zn(_,l,"y","z",s,e);break;case 2:_.set(0,1,0),u[g+0]=1-Zn(_,l,"x","z",s,t),u[g+1]=Zn(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),u[g+0]=1-Zn(_,l,"x","z",s,t),u[g+1]=1-Zn(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),u[g+0]=1-Zn(_,l,"x","y",s,t),u[g+1]=1-Zn(_,l,"y","x",s,e);break;case 5:_.set(0,0,-1),u[g+0]=Zn(_,l,"x","y",s,t),u[g+1]=1-Zn(_,l,"y","x",s,e);break}}static fromJSON(t){return new Qa(t.width,t.height,t.depth,t.segments,t.radius)}}var Lt=Math.PI,lt=(t,e=0.6,n=0,i={})=>new Is({color:t,roughness:e,metalness:n,...i}),Tn=lt(1513243,0.55),gw=lt(2368554,0.7),_e=lt(11843775,0.3,0.95),ii=lt(14725194,0.3,0.95),Nn=lt(1118484,0.4),bn=lt(11580603,0.35,0.9),vo=lt(15921902,0.5),Ut=(t,e,n,i=0)=>i?new Qa(t,e,n,3,i):new Xn(t,e,n),Vt=(t,e,n=32,i=t)=>new pr(t,i,e,n),V=(t,e,n,i=0,s=0,r=0)=>{let o=new We(e,n);return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,t.add(o),o},qy=24,nn=(t,e,n,i=qy)=>{let s=document.createElement("canvas");s.width=t*i,s.height=e*i;let r=s.getContext("2d"),o=new Ra(s);return o.userData.go=()=>{r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,t,e),r.textBaseline="middle",n(r,t,e),o.needsUpdate=!0},o.userData.go(),o.colorSpace=va,o.anisotropy=8,o},ne=(t,e,n,i,s=1.5,r="#f4f4f4",o="center",a=0)=>{t.save(),t.translate(n,i),t.rotate(a),t.fillStyle=r,t.font=`700 ${s}px Cove,Menlo,monospace`,t.textAlign=o,t.fillText(e,0,0),t.restore()},Mi=(t,e,n,i,s,r=1.6,o)=>{let a=lt(i,0.5),l=(c)=>lt(16777215,0.45,0.05,{map:nn(e,n,(h)=>{h.fillStyle="#"+new le(i).getHexString(),h.fillRect(0,0,e,n),c(h,e,n)})});return V(t,Ut(e,r,n),[a,a,s?l(s):a,o?l(o):a,a,a],0,-r/2,0)},tl=(t,e,n,i=0.85,s="#d8b25a")=>{t.fillStyle=s,t.beginPath(),t.arc(e,n,i,0,7),t.fill(),t.fillStyle="#1a1a1a",t.beginPath(),t.arc(e,n,i*0.5,0,7),t.fill()},Us=(t,e,n,i=1.6,s=0.8,r=Nn)=>{V(t,Ut(i,0.6,s),r,e,0.3,n),V(t,Ut(i*0.22,0.64,s),bn,e-i*0.4,0.32,n),V(t,Ut(i*0.22,0.64,s),bn,e+i*0.4,0.32,n)},gp=(t)=>t.traverse((e)=>{for(let n of[].concat(e.material||[]))n.map?.userData.go?.()});function _p(t=470,e=330){return V(new de,Ut(t,3,e,1.4),[0,0,1,0,0,0].map((n)=>n?lt(16777215,0.85,0,{map:nn(t/10,e/10,(i,s,r)=>{i.fillStyle="#1d1838",i.fillRect(0,0,s,r);for(let[o,a,l]of[[1,0.035,"#2a2350"],[5,0.08,"#40357a"]]){i.lineWidth=a,i.strokeStyle=l;for(let c=0;c<=s;c+=o)i.beginPath(),i.moveTo(c,0),i.lineTo(c,r),i.stroke();for(let c=0;c<=r;c+=o)i.beginPath(),i.moveTo(0,c),i.lineTo(s,c),i.stroke()}})}):lt(1906744,0.9)),0,-1.5,8)}function xp(t,e){let n=new Wh({antialias:!0,powerPreference:"low-power"});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=ha,n.toneMapping=no,n.toneMappingExposure=0.82,t.prepend(n.domElement);let i=new fr;i.background=new le(1380395),i.environment=new gr(n).fromScene(new Zh,0.04).texture,i.environmentIntensity=0.55;let s=new dn(30,1,5,4000),r=new Yh(s,n.domElement);r.minDistance=45,r.maxDistance=900,r.maxPolarAngle=1.45,r.zoomToCursor=!0;let o=new Wa(16774114,2.7);return o.position.set(-150,330,140),o.castShadow=!0,o.shadow.mapSize.set(4096,4096),Object.assign(o.shadow.camera,{left:-e,right:e,top:e*0.8,bottom:-e*0.8,near:50,far:800}),o.shadow.bias=-0.0004,o.shadow.normalBias=0.12,o.shadow.radius=4,i.add(o),{ren:n,sc:i,cam:s,ctl:r}}var Yy="3V3 3V3 RST 4 5 6 7 15 16 17 18 8 3 46 9 10 11 12 13 14 5V GND".split(" "),Zy="GND TX RX 1 2 42 41 40 39 38 37 36 35 0 45 48 47 21 20 19 GND GND".split(" "),Se=(t)=>(t-12.5)*2.54,Pe=(t)=>(t-9.5)*2.54,vp=(t)=>23-t,$y=["4","5","6","7","15","16","18","8","9","12","13","14","1","2","42","41","40","0","45","47","21"],Fs={pinBack:2,sockBack:3,sockFront:13,pinFront:14,extra:15,power:17};var Jy=(t)=>{let e=Yy.indexOf(t);return e>=0?{c:vp(e),r:Fs.pinBack,s:Fs.sockBack}:{c:vp(Zy.indexOf(t)),r:Fs.pinFront,s:Fs.sockFront}},vw=$y.map((t)=>({v:t,...Jy(t)})).sort((t,e)=>t.r-e.r||t.c-e.c),yw=[["5V",3,Fs.sockBack,3,14826318],["3V3",23,Fs.sockBack,10,15763770],["GND",23,Fs.sockFront,23,2894390]];var $h=(t,e,n)=>V(t,Vt(0.35,1.5,14,0.95),bn,Se(e),-2.3,Pe(n)).rotation.x=Lt,el=(t,e,n,i,s)=>{for(let r=0;r<n;r++){let o=Se(e+r),a=Pe(i);if(s)V(t,Ut(2.44,8.5,2.5),Tn,o,4.25,a),V(t,Ut(1.1,0.2,1.1),lt(328966,0.9),o,8.5,a),V(t,Ut(0.6,3.4,0.3),ii,o,-1.5,a);else V(t,Ut(2.44,2.5,2.5),Tn,o,1.25,a),V(t,Ut(0.64,8.5,0.64),ii,o,4.25,a),V(t,Ut(0.64,3.2,0.64),ii,o,-1.5,a)}};var pe=(t,e,n)=>{let i=Math.max(0,Math.min(1,(t-e)/(n-e)));return i<0.5?4*i**3:1-(2-2*i)**3/2};function Jh({G:t,P:e,loose:n,tags:i,STEPS:s,onPlay:r=()=>{},area:o=130,matSize:a=[300,220]}){let l=document.getElementById("stage"),c=document.getElementById("lay"),{ren:h,sc:d,cam:u,ctl:m}=xp(l,o),_=_p(...a);_.position.z=6,d.add(_,t);for(let ot in n)d.add(n[ot]);let b=lt(16762967,0.35,0.3,{emissive:16753183,emissiveIntensity:0.35}),p=new Map,g=new P;t.traverse((ot)=>ot.isMesh&&p.set(ot,ot.material));let w=0,M=0,S=0,A=0,E=!1,f=0,y=!1,R=0,L=()=>s[w],I=()=>L().play?.d||0,k=()=>{let ot=L();for(let ut in e)e[ut].visible=ot.on.includes(ut);for(let ut in n)n[ut].visible=ot.loose==ut;t.traverse((ut)=>{if(ut.isMesh)ut.material=p.get(ut)});for(let ut of ot.hot||[])e[ut].traverse((ht)=>{if(ht.isMesh)ht.material=b})},U=()=>{t.rotation.x=M*Lt,t.position.set(0,9+M*13+Math.sin(M*Lt)*22,L().z||0),t.updateMatrixWorld(!0)},F=()=>{let{clientWidth:ot,clientHeight:ut}=l,ht=[...L().lab||[],...L().say?.(f)||[]].map(([Zt,kt,Nt,qt,Q])=>[Zt,t.localToWorld(new P(kt,Nt,qt)),Q]);for(let[Zt,kt,Nt,qt]of i)if(n[qt].visible)kt.updateWorldMatrix(!0,!1),ht.push([Zt,kt.localToWorld(Nt.clone())]);c.innerHTML=ht.map(([Zt,kt,Nt])=>{g.copy(kt).project(u);let qt=Zt.length*4.4+12;return`<span class="${Nt||""}" style="left:${Math.max(qt,Math.min(ot-qt,(g.x+1)/2*ot)).toFixed(1)}px;top:${((1-g.y)/2*ut).toFixed(1)}px">${Zt}</span>`}).join("")},B=new dn(24,1,5,500),Y=()=>{let ot=L().zoom?.(f);if(!ot?.length)return;let{clientWidth:ut,clientHeight:ht}=l,Zt=Math.round(Math.min(190,ut*0.27,ht*0.34)),kt=Math.round(Zt*0.86),Nt="";h.setScissorTest(!0),ot.forEach((qt,Q)=>{let st=ot.length>1?Zt:Zt*2+10,ct=10+Q*(st+10),St=t.localToWorld(new P(...qt.p));B.aspect=st/kt,B.position.copy(St).add(new P(0,0.95,0.3).normalize().multiplyScalar(qt.w/B.aspect/2/Math.tan(B.fov*Lt/360))),B.lookAt(St),B.updateProjectionMatrix(),B.updateMatrixWorld(),h.setViewport(ct,ht-10-kt,st,kt),h.setScissor(ct,ht-10-kt,st,kt),h.render(d,B),Nt+=`<div class="cu ${qt.c||""}" style="left:${ct}px;top:10px;width:${st}px;height:${kt}px"><b>${qt.q}</b></div>`+(qt.marks||[]).map(([zt,Gt,...ae])=>(g.copy(t.localToWorld(new P(...ae))).project(B),`<span class="mk" style="left:${(ct+(g.x+1)/2*st+Gt*st*0.2).toFixed(1)}px;top:${(10+(1-g.y)/2*kt).toFixed(1)}px">${zt}</span>`)).join("")}),h.setScissorTest(!1),h.setViewport(0,0,ut,ht),c.insertAdjacentHTML("beforeend",Nt)},O=()=>{A||=requestAnimationFrame(()=>{A=0,h.render(d,u),F(),Y()})};m.addEventListener("change",O),m.addEventListener("start",()=>E=!0);let tt=()=>{},X=()=>{},J=(ot)=>{tt(L().on),f=Math.max(0,Math.min(I(),ot)),L().play?.f(f),X(),t.updateMatrixWorld(!0),r(I()?f/I():1,y),O()},Ct=(ot)=>{if(!y)return;let ut=Math.min(0.25,(ot-R)/1000);if(R=ot,f+ut>=I())y=!1;if(J(f+ut),y)requestAnimationFrame(Ct)},bt=()=>{if(!I())return;if(f>=I())J(0);y=!0,R=performance.now(),r(f/I(),y),requestAnimationFrame(Ct)},j=()=>{y=!1,r(I()?f/I():1,y)},rt=()=>{let ot=L(),ut=l.clientWidth/l.clientHeight,[ht,Zt,kt,Nt=0]=ot.view||[94,84,2],qt=new P(Nt,6,kt),Q=Math.max(Zt,ht/ut)/2/Math.tan(u.fov*Lt/360)*1.06;return[qt.clone().addScaledVector(new P(0,1,M>0.5?0.34:0.8).normalize(),Q),qt]};function Pt(ot=850,ut){cancelAnimationFrame(S);let ht=M,Zt=L().flip?1:0;M=Zt,U();let[kt,Nt]=rt(),qt=u.position.clone(),Q=m.target.clone(),st=(St)=>{M=ht+(Zt-ht)*St,U(),u.position.lerpVectors(qt,kt,St),m.target.lerpVectors(Q,Nt,St),m.update(),O()};if(!ot)return st(1),ut?.();st(0);let ct=performance.now(),Mt=(St)=>{let zt=Math.max(0,Math.min(1,(St-ct)/ot));if(st(pe(zt,0,1)),zt<1)S=requestAnimationFrame(Mt);else ut?.()};S=requestAnimationFrame(Mt)}return new ResizeObserver(()=>{let{clientWidth:ot,clientHeight:ut}=l;if(!ot||!ut)return;if(h.setSize(ot,ut,!1),u.aspect=ot/ut,u.updateProjectionMatrix(),!E)Pt(0);O()}).observe(l),document.fonts.load("700 20px Cove").then(()=>{gp(d),O()}),k(),U(),{STEPS:s,onPose(ot,ut){tt=ot,X=ut},repose(){J(f)},info:()=>{let ot=performance.now();return h.render(d,u),h.getContext().finish(),[+(performance.now()-ot).toFixed(1),h.info.render.calls]},at:J,play:bt,pause:j,get f(){return M},get t(){return f},get d(){return I()},get on(){return y},toggle(){y?j():bt()},home(){E=!1,Pt(600)},step(ot,ut=!0){let ht=!!L().loose!=!!s[ot].loose||!!L().far!=!!s[ot].far;j(),L().play?.f(I()),w=ot,E=!1,f=0,k(),J(ut?0:I()),Pt(ht?0:850,()=>{if(ut&&w==ot)bt()})}}}var Ky="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),jy="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),Os=1,zi=3,wi=13,Ti={"5V":[1,7,15],BAT:[9,16,15],GND:[1,16,17],"3V3":[2,9,9]},sl=[1,10],Kh=[18,24],bp=[[4,"5V"],[14,"BAT"]],Qy="GND PWMB BIN2 BIN1 STBY AIN1 AIN2 PWMA".split(" "),tb="GND BO1 BO2 AO2 AO1 GND VCC VM".split(" "),eb={"5V":"#ff9f5a",BAT:"#ff5d73",GND:"#9a8fd0","3V3":"#ffe08a"},nb=()=>{let t=new de,s=(a)=>(a-7)*2.54,r=new de;r.position.x=-2.080000000000002,t.add(r),Mi(r,50.4,28,1381658,(a)=>{[[Ky,1.3,1],[jy,26.7,-1]].forEach(([l,c,h])=>l.forEach((d,u)=>{let m=s(u)- -27.28;tl(a,m,c),ne(a,d,m,c+h*2.8,d.length>2?1.1:1.4,"#fff","center",-Lt/2)}))},1.4),V(t,Ut(18,3,16,0.4),_e,10.4,1.5,0);let o=V(t,new yn(15,14),lt(16777215,0.4,0.5,{map:nn(15,14,(a)=>{a.fillStyle="#c3bcb6",a.fillRect(0,0,15,14),ne(a,"ESP-32",7.5,4,2.2,"#444"),ne(a,"WiFi  FCC  CE",7.5,8,1.2,"#555"),ne(a,"ROHS",7.5,11,1.6,"#555")})}),10.4,3.03,0);o.rotation.x=-Lt/2,V(t,Ut(7.6,3.2,9,1.3),_e,-24.68,1.7,0),V(t,Ut(0.3,1.7,6.6,0.1),Nn,-28.53,1.7,0);for(let a of[-9.5,9.5])V(t,Ut(3,1.6,4,0.3),_e,-22.78,0.8,a),V(t,Vt(0.8,0.6),Tn,-22.78,1.8,a);V(t,Ut(5,1,5),Nn,-14,0.5,4),V(t,Ut(6,1.6,3.6),Nn,-13.5,0.8,-5);for(let[a,l]of[[-8,-7],[-8,7],[-5,-4],[-5,0],[-5,4]])Us(t,a,l);for(let a of[-12.7,12.7])for(let l=0;l<15;l++)V(t,Vt(0.75,0.9,10),bn,s(l),0.4,a),V(t,Ut(0.6,8,0.6),ii,s(l),-5,a),V(t,Ut(2.44,2.5,2.5),Tn,s(l),-2.65,a);return t},ib=()=>{let t=new de;Mi(t,18.4,21,11735580,(n)=>{[[Qy,1.58,1],[tb,16.82,-1]].forEach(([i,s,r])=>i.forEach((o,a)=>{let l=10.5+(a-3.5)*2.54;tl(n,s,l,0.95),ne(n,o,s+r*1.35,l,1.05,"#fff",r>0?"left":"right")}))},1.4),V(t,Ut(4.6,1.1,6.6),Nn,0,0.6,-1.5),V(t,Ut(3,1.8,2),lt(13208124,0.5),0,0.9,7.4),Us(t,1.6,4.6),Us(t,-1.6,4.6);for(let n of[-7.62,7.62])for(let i=0;i<8;i++){let s=(i-3.5)*2.54;V(t,Vt(0.7,0.9,10),bn,n,0.4,s),V(t,Ut(0.6,8,0.6),ii,n,-5,s),V(t,Ut(2.5,2.5,2.44),Tn,n,-2.65,s)}return t},sb=()=>{let t=new de;V(t,Vt(4,11.5),lt(16777215,0.45,0,{map:nn(25,11.5,(n)=>{n.fillStyle="#10131f",n.fillRect(0,0,25,11.5);for(let i of[3.2,15.8])ne(n,"330µF",i+3,4.4,2.1),ne(n,"25V",i+3,7.4,2.1)})}),0,7,0),V(t,Vt(3.7,0.3),_e,0,12.8,0);let e=V(t,new pr(4.04,4.04,11.3,16,1,!0,-0.4,0.8),lt(15132910,0.5,0,{side:Hn}),0,7,0);e.castShadow=!1;for(let[n,i]of[[-1.8,3.4],[1.8,2.6]])V(t,Vt(0.35,i),_e,0,1.3-i/2+0.6,n);return t},jh=new de,Dt={},Sp=(t)=>String.fromCharCode(64+t),Yt=(t,e)=>{let n=new de;e(n),jh.add(n),Dt[t]=n},yp=(t,e)=>{let n=(s)=>25+(e?-s:s),i=(s,r,o,a,l,c)=>{t.fillStyle=l,t.beginPath(),t.arc(s,r,o,0,7),t.fill(),t.fillStyle=c,t.beginPath(),t.arc(s,r,a,0,7),t.fill()};for(let s=1;s<=24;s++){for(let r=1;r<=18;r++)i(35+Se(s),n(Pe(r)),0.92,0.5,"#e9ecea","#0b2018");for(let r of[1.4,48.6])if(!(e&&r<9&&s>10&&s<15))ne(t,Sp(e?25-s:s),35+Se(s),r,1.25,"#bfe6d2")}if(e)ne(t,"5X7CM",35,1.4,1.5,"#bfe6d2");t.fillStyle="#e8d9a0";for(let s of[2.7,67.3])for(let r=2;r<=17;r++)t.beginPath(),t.roundRect(s-1.5,n(Pe(r))-0.85,3,1.7,0.85),t.fill();for(let s of[2.7,67.3])for(let r of[2.7,47.3])i(s,r,1.45,1.1,"#cfe3d8","#0b2018")};Yt("board",(t)=>Mi(t,70,50,748359,(e)=>yp(e),1.6,(e)=>yp(e,!0)));Yt("ruler",(t)=>{for(let e of[1,-1]){let n=V(t,new yn(84,62),lt(16777215,0.6,0,{transparent:!0,map:nn(84,62,(i)=>{for(let s=1;s<=24;s++)for(let r of[2.6,59.4])ne(i,Sp(e>0?s:25-s),42+Se(s),r,2.1,"#ffc857");for(let s=1;s<=18;s++)for(let r of[3.4,80.6])ne(i,String(19-s),r,31+e*Pe(s),1.8,"#7cf29a")})}),0,e>0?-0.2:-1.4,0);n.rotation.x=-e*Lt/2,n.castShadow=!1}});Yt("marks",(t)=>{let e=V(t,new yn(70,50),lt(16777215,0.5,0,{transparent:!0,map:nn(70,50,(n)=>{for(let i in Ti){let[s,r,o]=Ti[i],a=35+Se(s)-1.2,l=Se(r)-Se(s)+2.4;n.strokeStyle=eb[i],n.lineWidth=0.5,n.strokeRect(a,25+Pe(o)-1.2,l,2.4)}})}),0,0.06,0);e.rotation.x=-Lt/2,e.castShadow=!1});Yt("sockEsp",(t)=>{el(t,Os,16,zi,1),el(t,Os,16,wi,1)});Yt("sockDrv",(t)=>{for(let e of sl){let n=new de;for(let i of Kh)for(let s=0;s<8;s++)el(n,i,1,e+s,1);t.add(n)}});Yt("joints",(t)=>{for(let e of[zi,wi])for(let n=0;n<16;n++)$h(t,Os+n,e);for(let e of sl)for(let n of Kh)for(let i=0;i<8;i++)$h(t,n,e+i)});var yr=lt(13666894,0.35,0.85);Yt("rails",(t)=>{for(let e in Ti){let[n,i,s]=Ti[e],r=new de,o=Se(i)-Se(n);r.position.set((Se(n)+Se(i))/2,-2.3,Pe(s)),V(r,Vt(0.55,o),yr).rotation.z=Lt/2;for(let a of[-1,1])V(r,new Mn(0.55,12,8),yr,a*o/2,0,0),V(r,Vt(0.5,3.4),yr,a*o/2,1.7,0);t.add(r)}});Yt("railDots",(t)=>{for(let e in Ti){let[n,i,s]=Ti[e];for(let r of[n,Math.round((n+i)/2),i]){let o=V(t,new Mn(1.15,16,12),bn,Se(r),-2.2,Pe(s));o.scale.y=0.8}}});Yt("sleeves",(t)=>{for(let e in Ti){let[n,i]=Ti[e];V(t,Vt(1.05,Se(i)-Se(n)+1.4),lt(14688300,0.45)).rotation.z=Lt/2}});Yt("tRail",(t)=>{for(let e in Ti){let[n,i,s]=Ti[e],r=new de;for(let o of[n,i])V(r,new es(1.25,0.3,8,24),lt(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8}),Se(o),-1.9,Pe(s)).rotation.x=Lt/2;t.add(r)}});Yt("caps",(t)=>{for(let[e]of bp){let n=sb();n.position.set(Se(e),0,Pe(16)),t.add(n)}});Yt("links",(t)=>{let e=(n,i,s,r,o,a=0.6)=>{let l=new de,c=new P(Se(n),-2.4,Pe(i)),h=new P(Se(s),-2.4,Pe(r)),d=new Dn([c,new P(c.x+a,-4.4,c.z+Math.sign(h.z-c.z)*2.2),new P(h.x+a,-4.4,h.z-Math.sign(h.z-c.z)*2.2),h],!1,"centripetal");V(l,new Ln(d,50,0.85,12),o);for(let u of[c,h])V(l,new Mn(1.1,14,10),bn,u.x,u.y,u.z);t.add(l)};e(1,zi,1,15,lt(14826318,0.45),-1.6),e(2,wi,2,17,lt(2894390,0.45)),e(1,wi,2,9,lt(15911244,0.45),0.3)});var rb=lt(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8}),nl=(t,e,n)=>{V(t,new es(1.15,0.28,8,24),rb,Se(e),0.3,Pe(n)).rotation.x=Lt/2};Yt("tEsp",(t)=>{for(let e of[zi,wi])for(let n=0;n<15;n++)nl(t,Os+n,e)});Yt("tDrv",(t)=>{for(let e of sl){let n=new de;for(let i of Kh)for(let s=0;s<8;s++)nl(n,i,e+s);t.add(n)}});Yt("tCap",(t)=>{for(let[e]of bp){let n=new de;nl(n,e,15),nl(n,e,17),t.add(n)}});var is=new P(0,-1,0),br=(t,e,n,i)=>t.quaternion.setFromUnitVectors(is,new P(e,n,i).normalize());Yt("iron",(t)=>{let e=new de;V(e,Vt(1.3,7,20,0.25),lt(13209434,0.35,0.8),0,3.5,0),V(e,Vt(2,16),_e,0,15,0),V(e,Vt(3.4,3),lt(2763312,0.6),0,24,0),V(e,Vt(3,34),lt(4156415,0.5),0,42,0),br(e,0.55,1,0.5),t.add(e);let n=new de;V(n,Vt(0.4,40,10),lt(14672874,0.3,0.9),0,20,0),br(n,-0.9,1,0.35),t.add(n)});var il=(t,e)=>{let n=new de;return V(n,Vt(0.7,9,14,0.12),_e,0,4.5,0),V(n,Vt(2.1,26,20,1.6),lt(e,0.5),0,22,0),V(n,Vt(2.8,1.6),lt(e,0.5),0,10,0),n.scale.setScalar(0.75),t.add(n),n};Yt("probes",(t)=>{br(il(t,14826318),0.45,-1,-0.25),br(il(t,2434348),-0.45,-1,-0.25)});Yt("usb",(t)=>{V(t,Ut(8,2.4,8.4,1),_e,-4,0,0),V(t,Ut(17,6,11,1.6),lt(3355451,0.6),-15.5,0,0);let e=new Dn([new P(-23,0,0),new P(-34,-2,0),new P(-50,-10,8),new P(-75,-14.5,26)]);V(t,new Ln(e,40,1.7,12),lt(3355451,0.6))});Yt("led",(t)=>{V(t,Ut(1.4,0.8,0.9),lt(16722474,0.3,0,{emissive:16720418,emissiveIntensity:3}),-14.6,13,Pe(8)+9.2)});Yt("esp",(t)=>{let e=nb();e.position.set(Se(Os+7),12.5,Pe(8)),t.add(e)});Yt("drv",(t)=>{for(let e of sl){let n=ib();n.position.set(Se(21),12.5,Pe(e+3.5)),t.add(n)}});var si=(t,e)=>t.position.y=e,Bs=(t)=>Dt[t].children,yo=Dt.iron.children,Mp=(t,e,n,i=-1.9)=>{yo[0].position.set(t,i-n,e),yo[1].position.set(t-0.3,i-0.2-n*1.6,e)};for(let t of yo)t.scale.setScalar(0.6);yo[0].quaternion.setFromUnitVectors(is,new P(-0.5,1,0.45).normalize());yo[1].quaternion.setFromUnitVectors(is,new P(0.8,1,0.3).normalize());var ob=[[0.45,-1,-0.25],[-0.45,-1,-0.25]].map((t)=>new xn().setFromUnitVectors(is,new P(...t).normalize())),ab=[[0.45,1,0.3],[-0.45,1,0.3]].map((t)=>new xn().setFromUnitVectors(is,new P(...t).normalize())),wp=(t,e,n,i=1)=>{Dt.probes.children.forEach((h,d)=>h.quaternion.copy((i>0?ob:ab)[d]));let s=Math.max(0,Math.min(t.length-1,Math.floor((e-n)/1.8))),r=e-n-s*1.8,o=t[Math.max(0,s-1)],a=t[s],l=pe(r,0,0.7),c=(s||e>n?Math.sin(l*Lt)*9:0)+(1-pe(e,n-0.6,n+0.3))*30;Dt.probes.children.forEach((h,d)=>h.position.set(o[d][0]+(a[d][0]-o[d][0])*l,o[d][1]+(a[d][1]-o[d][1])*l+c*i,o[d][2]+(a[d][2]-o[d][2])*l))},Tp=(t,e,n)=>{let i=Math.min(t.length-1,Math.floor((e-n)/1.8)),s=e-n-i*1.8;return i<0||s<0.7?[]:[["Meter: "+t[i][2],0,26,Pe(5)]]};var Ge=(t)=>String.fromCharCode(153-t.charCodeAt(0))+t.slice(1),ze=(t,e,n,i,s,r,o)=>({id:t,side:"under",a:e,an:n,b:i,bn:s,col:r,thick:o}),Gi={drvPower:[ze("v1","K4","BAT row","X11","Driver 1, VM","red",1),ze("g1","P2","GND row","X13","Driver 1, GND","black",1),ze("v2","L4","BAT row","X2","Driver 2, VM","red",1),ze("g2","O2","GND row","X4","Driver 2, GND","black",1)],drv3v3:[ze("a1","I10","3V3 row","R11","Driver 1, PWMA","orange"),ze("a2","R11","Driver 1, PWMA","R17","Driver 1, PWMB","orange"),ze("a3","R11","Driver 1, PWMA","X12","Driver 1, VCC","orange"),ze("a4","H10","3V3 row","R8","Driver 2, PWMB","orange"),ze("a5","R8","Driver 2, PWMB","R2","Driver 2, PWMA","orange"),ze("a6","R2","Driver 2, PWMA","X3","Driver 2, VCC","orange")],standby:[ze("s1","E6","ESP32 pin 4","R5","Driver 2, STBY","white"),ze("s2","R5","Driver 2, STBY","R14","Driver 1, STBY","white")],front:[ze("f1","J16","ESP32 pin 32","R13","Driver 1, AIN1","yellow"),ze("f2","I16","ESP32 pin 33","R12","Driver 1, AIN2","green"),ze("f3","H16","ESP32 pin 25","R15","Driver 1, BIN1","blue"),ze("f4","G16","ESP32 pin 26","R16","Driver 1, BIN2","purple")],rear:[ze("r1","F6","ESP32 pin 16 (RX2)","R4","Driver 2, AIN1","yellow"),ze("r2","G6","ESP32 pin 17 (TX2)","R3","Driver 2, AIN2","green"),ze("r3","K6","ESP32 pin 21","R6","Driver 2, BIN1","blue"),ze("r4","N6","ESP32 pin 22","R7","Driver 2, BIN2","purple")],motors:[["Front left","X14","AO1","X15","AO2"],["Front right","X17","BO1","X16","BO2"],["Rear left","X5","AO1","X6","AO2"],["Rear right","X8","BO1","X7","BO2"]],sense:[ze("n1","L3","the 2 resistors","L16","ESP32 pin 34","green")],lights:[ze("l1","I6","ESP32 pin 18","I5","white lights","white"),ze("l2","J6","ESP32 pin 19","J5","red lights","yellow")]},bo=(t)=>Gi[t].map((e)=>[e.a,e.an,e.b,e.bn,["w_"+e.id]]),Ep=["GND","PWMB","BIN2","BIN1","STBY","AIN1","AIN2","PWMA"],Ap=["GND","BO1","BO2","AO2","AO1","GND","VCC","VM"],rl=(t,e,n,i)=>i.slice(1).map((s,r)=>[n+(e-r),`Driver ${t}, ${i[r]}`,n+(e-r-1),`Driver ${t}, ${s}`,[]]),Sr={BAT:["M4","BAT row, row 4"],"5V":["C4","5V row, row 4"],GND:["H2","GND row, row 2"],"3V3":["E10","3V3 row, row 10"]},Qh=[{k:"rows",n:"ESP32 to the power rows",ok:1,p:[["A16","ESP32 pin VIN","C4","5V row, row 4",["links:0"]],["B6","ESP32 pin GND","H2","GND row, row 2",["links:1"]],["A6","ESP32 pin 3V3","E10","3V3 row, row 10",["links:2"]]]},{k:"power",n:"Battery power to the drivers",ok:1,p:bo("drvPower")},{k:"v33",n:"3.3V to the drivers",ok:1,p:bo("drv3v3")},{k:"stby",n:"The on signal",ok:1,p:bo("standby")},{k:"front",n:"Signals for the front wheels",ok:1,p:bo("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,p:bo("rear")},{k:"apart",n:"Power rows",p:[["BAT","3V3"],["BAT","5V"],["BAT","GND"],["5V","GND"],["3V3","GND"],["5V","3V3"]].map(([t,e])=>Sr[t][0]<Sr[e][0]?[...Sr[t],...Sr[e],[]]:[...Sr[e],...Sr[t],[]])},{k:"d1l",n:"Driver 1, ESP32 side",p:rl(1,18,"R",Ep)},{k:"d1r",n:"Driver 1, motor side",p:rl(1,18,"X",Ap)},{k:"d2l",n:"Driver 2, ESP32 side",p:rl(2,9,"R",Ep)},{k:"d2r",n:"Driver 2, motor side",p:rl(2,9,"X",Ap)},{k:"esp",n:"ESP32 legs",p:[["A16","VIN","B16","GND"],["F16","27","G16","26"],["H16","25","I16","33"],["J16","32","K16","35"],["A6","3V3","B6","GND"],["D6","2","E6","4"],["G6","TX2","H6","5"],["J6","19","K6","21"],["K6","21","L6","RX0"],["M6","TX0","N6","22"],["N6","22","O6","23"]].map(([t,e,n,i])=>[t,"ESP32 pin "+e,n,"ESP32 pin "+i,[]])}],lb="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),cb="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),Rp=(t)=>String.fromCharCode(65+t),Cp=(t,e)=>t.map((n,i)=>[Rp(i)+e,"ESP32 pin "+n,Rp(i+1)+e,i<14?"ESP32 pin "+t[i+1]:"empty leg",[]]),Mr=(t)=>Qh.find((e)=>e.k==t),Rw=[{k:"rails",n:"The 4 bare wires, end to end",ok:1,wire:0,p:[["A4","5V row, first end","G4","5V row, other end",[]],["I4","BAT row, first end","P4","BAT row, other end",[]],["A2","GND row, first end","P2","GND row, other end",[]],["B10","3V3 row, first end","I10","3V3 row, other end",[]]]},Mr("rows"),Mr("apart"),{k:"e16",n:"ESP32 legs, row 16",p:Cp(lb,16)},{k:"e6",n:"ESP32 legs, row 6",p:Cp(cb,6)},Mr("d1l"),Mr("d1r"),Mr("d2l"),Mr("d2r")],ol={k:"motor",n:"The 4 motors",ok:1,p:Gi.motors.map(([t,e,n,i,s],r)=>[e,`${t}, ${n}`,i,`${t}, ${s}`,[]])},tu={k:"mgap",n:"Between the motor wires",p:[["X18","Driver 1, GND","X17","Front right, BO1"],["X16","Front right, BO2","X15","Front left, AO2"],["X14","Front left, AO1","X13","Driver 1, GND"],["X9","Driver 2, GND","X8","Rear right, BO1"],["X7","Rear right, BO2","X6","Rear left, AO2"],["X5","Rear left, AO1","X4","Driver 2, GND"]].map((t)=>[...t,[]])},Pp={k:"bridge",n:"The 2 small bridges",ok:1,p:[["I5","white lights","I6","ESP32 pin 18",[]],["J5","red lights","J6","ESP32 pin 19",[]]]},Ip={k:"lgap",n:"Light wires",p:[["I5","white lights","J5","red lights",[]],["C4","5V row, row 4","I5","white lights",[]],["H2","GND row, row 2","J5","red lights",[]]]};function Dp(t){let e=[];for(let a in Dt)if(a.startsWith("w_")){let[,l,c]=Dt[a].children;e.push({id:a,o:[Dt[a]],e:[l.position,c.position]})}for(let a of["mbred","mbblk"])if(Dt[a])e.push({id:a,o:[Dt[a]],e:[]});if(Dt.links?.children.forEach((a,l)=>e.push({id:"links:"+l,o:[a],e:[a.children[1].position,a.children[2].position]})),Dt.mstub)for(let a=0;a<Dt.mstub.children.length;a+=2){let[l,c]=Dt.mstub.children.slice(a,a+2);e.push({id:"mstub",o:[l,c],e:[c.position]})}let n=["dmm","probes"].flatMap((a)=>Dt[a]?a=="dmm"?Dt[a].children.filter((l)=>l.name=="tip"||l.name=="lead"):Dt[a].children:[]),i={mode:"all",tips:!0,pts:[],glow:[]},s=new Set,r=new Map(Object.entries(Dt).map(([a,l])=>[l,a])),o=(a,l)=>Math.hypot(a.x-l[0],a.z-l[2])<1.3&&Math.abs(a.y-l[1])<5;return t.onPose((a)=>{for(let l of s){let c=r.get(l);l.visible=!c||a.includes(c)}s.clear()},()=>{let a=(l)=>{if(l.visible)l.visible=!1,s.add(l)};if(!i.tips)n.forEach(a);if(i.mode=="all")return;for(let l of e)if(i.mode=="none"||!(i.glow.includes(l.id)||l.e.some((c)=>i.pts.some((h)=>o(c,h)))))l.o.forEach(a)}),t.show=(a)=>{Object.assign(i,a),t.repose()},t.shown=()=>e.filter((a)=>a.o[0].visible&&(!a.id.startsWith("links")||Dt.links.visible)&&(a.id!="mstub"||Dt.mstub.visible)).map((a)=>a.id),t}var hb=["OFF","750","200","200u","2000u","20m","200m","10A","hFE","","200","2000","20k","200k","2000k","200m","2000m","20","200","1000"],ub=[[1,2,"#e9e9ee"],[3,6,"#4fc06a"],[7,8,"#ff6b6b"],[10,14,"#4fc06a"],[15,19,"#e9e9ee"]],ul=10,Un=17,ru=0,iu=2,So=(t)=>t*Lt/10,al=(t,e)=>[Math.sin(So(t))*e,iu-Math.cos(So(t))*e],wr=(t)=>new P(...t),su={red:[23,38],black:[23,52]},Tr="",En,ks,Up,ll;Yt("dmm",(t)=>{En=new de,t.add(En),V(En,Ut(70,24,126,5),lt(1710623,0.6),0,12,0);let e=V(En,new yn(66,122),lt(16777215,0.6,0,{map:nn(66,122,(i)=>{i.fillStyle="#16161a",i.fillRect(0,0,66,122),i.translate(33,61);for(let[s,r,o]of ub)i.strokeStyle=o,i.lineWidth=0.6,i.beginPath(),i.arc(0,iu,30,So(s)-Lt/2-0.11,So(r)-Lt/2+0.11),i.stroke();hb.forEach((s,r)=>{let[o,a]=al(r,24.6);ne(i,s,o,a,r==ul||r==Un?4.2:s.length>3?2.3:2.9,r?"#fff":"#ff6b6b"),i.fillStyle="#fff";let[l,c]=al(r,20);i.beginPath(),i.arc(l,c,0.5,0,7),i.fill()});{let[s,r]=al(9,24.6);i.fillStyle="#ff6b6b",i.beginPath(),i.moveTo(s-1.6,r-1.6),i.lineTo(s+1.2,r),i.lineTo(s-1.6,r+1.6),i.fill(),i.fillRect(s+1.2,r-1.6,0.5,3.2)}ne(i,"DCV",-27,-25,3.4,"#fff"),ne(i,"ACV",27,-25,3.4,"#fff"),ne(i,"Ω",-14,32,4.4,"#4fc06a"),ne(i,"DT-830B",-18,42,4,"#fff"),ne(i,"DIGITAL",-18,47,2.6,"#cfcfd6"),ne(i,"MULTIMETER",-18,50.4,2.6,"#cfcfd6"),ne(i,"VΩmA",12.5,38,3.4,"#ff8b8b"),ne(i,"COM",12.5,52,3.4,"#fff"),ne(i,"10A",26,27.5,2.6,"#ff6b6b")},14)}),0,24.06,0);e.rotation.x=-Lt/2,e.castShadow=!1;for(let[i,s]of[[29,32],...Object.values(su)])V(En,Vt(3.4,0.8),Tn,i==29?29:i,24.3,s);let n=V(En,new yn(50,21),lt(16777215,0.35,0,{map:nn(50,21,(i)=>{if(i.fillStyle="#a9bb9f",i.fillRect(0,0,50,21),!Tr)return;i.fillStyle="#141a14",i.font="700 17px Cove,Menlo,monospace",i.textBaseline="middle",i.textAlign=Tr=="1"?"left":"right",i.fillText(Tr,Tr=="1"?5:47,11.6)},10)}),0,24.2,-46);n.rotation.x=-Lt/2,n.castShadow=!1,Up=n.material.map,ks=new de,ks.position.set(0,24,iu),En.add(ks),V(ks,Vt(17,4,48),lt(986899,0.5),0,2,0),V(ks,Ut(8,5,32,1.5),lt(2105382,0.5),0,5.5,0),V(ks,Ut(1.6,0.5,9),lt(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.7}),0,8.1,-10.5),ll=V(En,new es(4.3,0.55,10,32),lt(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.9}),0,24.6,0),ll.rotation.x=Lt/2;for(let[i,s]of[["red",14164783],["black",2434348]]){let[r,o]=su[i];V(En,Vt(3,9),lt(s,0.5),r,28,o)}for(let i of[14826318,2434348]){let s=il(t,i);s.name="tip"}for(let i of[14164783,2434348])V(t,new vn,lt(i,0.5)).name="lead";for(let i of[0,1]){let s=V(t,new es(2.6,0.45,8,32),new ho({color:16762967,depthTest:!1}));s.name="halo",s.renderOrder=9,s.castShadow=!1,s.rotation.x=Lt/2}});var ou=(t)=>Dt.dmm.children.filter((e)=>e.name==t),eu=ou("tip"),db=ou("lead"),fb=ou("halo"),pb=(t)=>{if(t!=Tr)Tr=t,Up.userData.go()},mb=(t)=>{let e=Math.floor(t);return So(e)+(t-e)*Lt/10},gb=(t)=>{ks.rotation.y=-mb(t);let[e,n]=al(Math.round(t),24.6);ll.position.set(e,24.6,n),ll.visible=Math.round(t)!=0},zs=(t,e,n)=>new xn().setFromUnitVectors(is,wr([t,e,n]).normalize()),_b={1:[zs(0.4,-1,-0.75),zs(-0.4,-1,-0.75)],"-1":[zs(0.4,1,0.75),zs(-0.4,1,0.75)]},ri=2.8,oi=1.5;function Fe(t,{to:e=ul,from:n=e,spot:i=[-166,-9,50],scale:s=0.62,size:r=1.5,sg:o=1,cap:a=[-60,24,-76],rest:l,before:c,plain:h,lean:d,halo:u=1,lead:m=oi,good:_=[i[0],i[1]+o*16,i[2]-o*(63*s+7)]}={}){let b=m+t.length*ri+0.2,p=e==Un?"0.00":"1",g=l||[[i[0]+34,i[1]+o*3,i[2]+o*6],[i[0]+40,i[1]+o*3,i[2]+o*16]],w=(A)=>{let E=Math.floor((A-m)/ri);return A<m?[-1,0]:[Math.min(E,t.length-1),A-m-Math.min(E,t.length-1)*ri]};return{play:{d:b,f:(A)=>{c?.(A),En.position.set(...i),En.scale.setScalar(s),En.rotation.x=o>0?0:Lt;let E=pe(A,0.2,1.1);gb(n+(e-n)*E);let[f,y]=w(A),R=f<1?g:t[f-1],L=f<0?g:t[f],I=pe(y,0,0.85),k=f>=0&&y>0.85&&!t[f][7],U=f<0?"":t[f][2];pb(hl&&k?U=="1"?"00.3":p:n==ru&&A<0.5?"":!k?p:y<1.05&&U!="1"&&e==Un?(+U*0.93).toFixed(2):U),eu.forEach((B,Y)=>{if(B.scale.setScalar(r*0.75),B.quaternion.copy((d||_b[o])[Y]),B.position.set(...[0,1,2].map((O)=>R[Y][O]+(L[Y][O]-R[Y][O])*I)),R[Y].some((O,tt)=>Math.abs(O-L[Y][tt])>0.1))B.position.y+=o*Math.sin(I*Lt)*14;B.updateMatrix()}),fb.forEach((B,Y)=>{if(B.visible=k,k)B.position.set(...L[Y]),B.position.y+=o*0.3,B.scale.setScalar(u*r*(0.75+0.3*Math.abs(Math.sin((y-0.85)*4)))),B.material.color.set(hl?16727536:L[3]===!1?16762967:8188570)}),En.updateMatrix(),db.forEach((B,Y)=>{let[O,tt]=su[Y?"black":"red"],X=wr([O,32,tt]).applyMatrix4(En.matrix),J=wr([0,36,0]).applyMatrix4(eu[Y].matrix),Ct=wr([0,1,0]).applyQuaternion(eu[Y].quaternion),bt=i[1]+o*3,j=new Dn([X,X.clone().add(wr([5,o*5,0])),wr([X.x+(J.x-X.x)*0.5,bt+o*(10+Y*3),Math[o>0?"max":"min"](X.z,J.z)+o*(4+Y*5)]),J.clone().addScaledVector(Ct,11),J],!1,"centripetal");B.geometry.dispose(),B.geometry=new Ln(j,48,0.95*r/1.5,8)});let F=new Set(f>=0&&(k||t[f][7]&&y>1.3)?t[f][4]||[]:[]);for(let B of nu)if(!F.has(B))Lp(B).material=Np[B],nu.delete(B);for(let B of F){let Y=Lp(B);if(Y.material!=cl)Np[B]=Y.material,Y.material=cl,nu.add(B)}},lead:m,list:t},say:(A)=>{let[E,f]=w(A);if(E<0)return[];if(t[E][7])return[[t[E][5],...a]];let y=t[E][6]||(t[E][2]=="1"?"only a 1, or above 50":"00.0 to 03.0");return[[(h?"":`${E+1} of ${t.length}: `)+t[E][5],...a],[`Good: ${y}`,..._,"good"]]}}}var Lp=(t)=>{let[e,n]=t.split(":"),i=Dt[e];return n?i.children[n].children[0]:i.children[0]},cl=lt(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),nu=new Set,Np={};var hl=!1,Fp=()=>hl,Op=(t)=>{hl=!!t,cl.color.set(t?16727536:8188570),cl.emissive.set(t?14684368:4186218)};var fl=(t)=>[Se(t.charCodeAt(0)-64),-2.9,Pe(19-+t.slice(1))],ai=(t,e,n)=>[["A number, 00.0 to 03.0","g","ok"],["Only a 1","r","bad",t,e],["It jumps, or it is above 03.0","","bad",n||"The contact is weak. Press harder on bare metal and test again. The same? Heat both ends of this wire again, until the solder flows onto both parts.",e]],Mo=(t)=>[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",t]],lu="Batteries, ESP32 and drivers <b>out</b>, no USB cable. Dial on <b>200 Ω</b>.",Er="Must be connected",pl="Must not touch",Gs="Measure volts",ml="Measure parts";Yt("blob",(t)=>{V(t,new Mn(1,18,12),lt(16727536,0.35,0.2,{emissive:14684368,emissiveIntensity:0.7})).scale.set(0.9,0.7,1.7)});var au=(t)=>/ row/.test(t),xb=[zs(0.95,1,0.12),zs(-0.95,1,0.12)],dl=([t,e])=>Math.hypot(t[0]-e[0],t[2]-e[2])<4;function wo(t,e,n={}){let i=t.p.map(([o,,a])=>[fl(o),fl(a)]),s=(o)=>Math.max(0,Math.min(t.p.length-1,Math.floor((o-oi)/ri))),r=t.p.map(([o,,a,,l],c)=>[...i[c],n.read||(t.ok?"00.4":"1"),!!t.ok,l,t.ok?`${Ge(o)} to ${Ge(a)}`:`${Ge(o)} and ${Ge(a)}, not connected`,n.good]);return{hide:1,h:"",t:"",on:[...e,"dmm","blob"],flip:1,far:1,view:n.view||[134,92,5,-20],lab:[],zoom:(o)=>{let a=s(o),[l,c]=i[a],h=Ge(t.p[a][0]),d=Ge(t.p[a][2]);return dl(i[a])?[{p:l.map((u,m)=>(u+c[m])/2),w:24,q:`Red ${h}, black ${d}`,marks:[[h,-1,...l],[d,1,...c]]}]:[{p:l,w:15,q:`Red tip: ${h}`,c:"rd"},{p:c,w:15,q:`Black tip: ${d}`}]},...Fe(r,{plain:1,sg:-1,spot:[-64,22,-12],scale:0.54,size:0.9,halo:dl(i[0])?0.5:0.75,lean:xb,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-42,19,-10],[-42,19,-18]],before:(o)=>{let[a,l]=i[s(o)],c=Dt.blob.children[0];Dt.blob.visible=Fp()&&!t.ok&&dl([a,l]),c.position.set((a[0]+l[0])/2,-2.9,(a[2]+l[2])/2),c.rotation.y=Math.abs(a[0]-l[0])>1?Lt/2:0}})}}var Bp=(t)=>t.split(",")[0],zp=[["A16","A4"],["B6","B2"],["A6","B10"]],Gp=[...zp,...["drvPower","drv3v3","standby","front","rear"].flatMap((t)=>Gi[t].map((e)=>[e.a,e.b]))],kp=(t,e,n)=>{if(au(e))return"";let i=n.flatMap(([s,r])=>s==t?[Ge(r)]:r==t?[Ge(s)]:[]);return i.length?`${i.length} wire${i.length>1?"s":""} here: to ${i.join(" and ")}`:n==Gp?"No wire here":""},vb=(t,e)=>t.p.map(([n,i,s,r],o)=>{let a=Ge(n),l=Ge(s);return{a:[a,i,e&&kp(n,i,e)],b:[l,r,e&&kp(s,r,e)],q:t.ok?ai(t.wire===0?`The bare wire is not joined at <b>${a}</b> or <b>${l}</b>. Heat both places again and add solder.`:`First press the tips harder on bare solder. Still a 1? One end must be at <b>${a}</b>, the other at <b>${l}</b>. Count the holes again.${au(i)||au(r)?" On the row side, any hole of that row is fine.":""} Then solder the loose end again.`):Mo(dl([fl(n),fl(s)])?`<b>${a}</b> and <b>${l}</b> are joined, but they must be apart. Look for solder or a thin loose strand between them. Clean the iron, then pull its tip through the gap. Do not put in the batteries, the ESP32 or the drivers before this is fixed.`:`The ${Bp(i)} and the ${Bp(r)} are joined. Do <b>not</b> put in the batteries. Wait 5 seconds and read again, because the number can jump first. Still below 50? Send me a photo of this side of the board.`)}}),To=(t,e,n,i,s=lu+" Turn the board over, X at the USB end.")=>({k:t.k,n:t.n,g:t.ok?Er:pl,step:e,s:n,set:t.k=="apart"?s+" Wait until the number stops.":s,items:vb(t,i==1?zp:i==3?Gp:0)});var Ar=new mr({color:16101376}),yb=new mr({color:13209344}),gl=lt(3812352,0.9),cu=lt(1315863,0.38),bb=lt(12172482,0.38,0.75),Hp=lt(14262362,0.3,0.85),Vp=lt(15331826,0.3,0,{transparent:!0,opacity:0.62,side:Hn}),Xp=(t,e,n)=>new We(new Oa(t,{depth:e,bevelEnabled:!1,curveSegments:20}),n),_l=(t,e,n,i,s)=>{let r=Xp(e,n,s);return r.rotation.x=Lt/2,r.position.y=i+n,r.castShadow=r.receiveShadow=!0,t.add(r),r},xl=(t,e,n,i,s)=>{let r=Xp(e,i,s);return r.rotation.y=Lt/2,r.position.set(n,9.4,0),r.castShadow=r.receiveShadow=!0,t.add(r),r},Wp=(t,e,n,i,s)=>{let r=new ts;return r.moveTo(t+i,-n),r.lineTo(e-s,-n),r.quadraticCurveTo(e,-n,e,-n+s),r.lineTo(e,n-s),r.quadraticCurveTo(e,n,e-s,n),r.lineTo(t+i,n),r.quadraticCurveTo(t,n,t,n-i),r.lineTo(t,-n+i),r.quadraticCurveTo(t,-n,t+i,-n),r},vl=(t,e)=>{let n=new Jr;return e(n),t.holes.push(n),t},hu=(t,e)=>{let n=new ts,i=Math.asin(e/t);return n.absarc(0,0,t,-i,i,!1),n.absarc(0,0,t,Lt-i,Lt+i,!1),n},yl=[[-21.2,18.1,-8.9],[-21.2,18.1,8.9]];function uu(){let t=new de;_l(t,Wp(0,37.4,11.25,0.6,4),18.8,0,Ar),xl(t,hu(11.4,9.2),-10.5,10.6,Ar),V(t,Ut(10,15,19.6,0.8),Ar,-5.2,9.4,0);{let e=Wp(37,42.2,2.8,0.2,1.2);vl(e,(n)=>n.absarc(39.8,0,1.5,0,Lt*2,!0)),_l(t,e,2.2,8.3,Ar)}V(t,Ut(37.2,0.12,22.7),yb,18.7,9.4,0);for(let e of[18.85,-0.05])for(let n of[-8.8,8.8])V(t,Vt(1.6,0.1,20),gl,5.4,e,n).castShadow=!1;for(let e of[-9.2,9.2])V(t,Vt(0.9,0.1,16),gl,1.6,18.85,e).castShadow=!1,V(t,Vt(0.7,0.1,16),gl,34.6,18.85,e).castShadow=!1,V(t,Vt(1.7,0.5,16),_e,2.6,-0.2,e*0.66);V(t,Vt(1.9,1.6,20),Ar,14.4,-0.7,0);{let e=V(t,new yn(6,12),lt(16777215,0.6,0,{transparent:!0,map:nn(6,12,(n)=>{n.strokeStyle="#d99f00",n.lineWidth=0.5,n.beginPath(),n.roundRect(0.6,0.6,4.8,10.8,1.6),n.stroke(),n.beginPath();for(let[i,s,r,o]of[[1.7,3,4.3,3],[1.7,5,4.3,5],[3,3,3,5],[1.7,7,4.3,7],[1.7,9,4.3,9],[3,7,3,9]])n.moveTo(i,s),n.lineTo(r,o);n.stroke()})}),4.4,18.87,0);e.rotation.x=-Lt/2,e.castShadow=!1}V(t,Vt(2.7,37,24),vo,25.3,9.4,0),V(t,Vt(1,0.1,16),gl,25.3,27.95,0),xl(t,hu(10,7.7),-18.6,8.4,bb),xl(t,hu(10.05,7.75),-23.6,5.2,cu);{let e=V(t,Vt(6,1.6,32),cu,-24.2,9.4,0);e.rotation.z=Lt/2;let n=V(t,Vt(1,1.6,16),_e,-25.6,9.4,0);n.rotation.z=Lt/2}for(let e of[-9.9,9.9])V(t,Ut(3,3.6,0.5),cu,-19.4,9.4,e);for(let e of[18.5,-0.5]){let n=new ts;for(let[i,[s,r]]of[[-25.4,-4.4],[-13.4,-4.4],[-12.2,-6],[-3.4,-6],[-3.4,6],[-12.2,6],[-13.4,4.4],[-25.4,4.4]].entries())n[i?"lineTo":"moveTo"](s,r);vl(n,(i)=>{i.moveTo(-10.8,-3.2),i.lineTo(-10.8,3.2),i.lineTo(-5.2,3.2),i.lineTo(-5.2,-3.2)}),_l(t,n,0.8,e,Vp).castShadow=!1,V(t,Ut(2.6,1.8,4.6,0.3),Ar,-7,e>0?19.2:-0.4,0)}{let e=new ts;e.absellipse(0,0,8,9.9,0,Lt*2,!1),vl(e,(n)=>n.absellipse(0,0,4.9,6.3,0,Lt*2,!0)),xl(t,e,-26,0.8,Vp).castShadow=!1}for(let e of[-1,1]){let n=new ts;n.moveTo(-22.5,e*4.2),n.lineTo(-19.9,e*4.2),n.lineTo(-19.9,e*10.2),n.lineTo(-20.6,e*10.9),n.lineTo(-21.8,e*10.9),n.lineTo(-22.5,e*10.2),vl(n,(s)=>s.absellipse(-21.2,e*8.9,0.75,1.1,0,Lt*2,!0));let i=_l(t,n,0.4,17.5,Hp);i.material=Hp}return t}function du(){let t=new de,e=V(t,new Mn(3.4,28,18),lt(13202474,0.5),-21.2,21,0);e.scale.y=0.42;let n=V(t,new yn(5,2.6),lt(16777215,0.6,0,{transparent:!0,map:nn(5,2.6,(i)=>ne(i,"104",2.5,1.3,2,"#2a1408"),24)}),-21.2,22.5,0);n.rotation.set(-Lt/2,0,-Lt/2),n.castShadow=!1;for(let[i,s,r]of yl)V(t,new Ln(new Dn([[i,20.6,Math.sign(r)*2.6],[i,20.7,Math.sign(r)*5.4],[i,19.6,r*0.92],[i,s-0.8,r]].map((o)=>new P(...o)),!1,"centripetal"),24,0.3,8),_e);return t}var qp=0.213,Yp=3.5,Eo=(t,e,n,i,s)=>{let r=new de;return r.position.set(e,n,i),r.rotation.y=s,t.position.y=Yp,t.rotation.z=qp,r.add(t),r},fu=(t,e,n,i,s)=>{let r=new P(...t).applyAxisAngle(new P(0,0,1),qp);return r.y+=Yp,r.applyAxisAngle(new P(0,1,0),s),[r.x+e,r.y+n,r.z+i]};var gt=-9,Pl={red:14688300,black:2434348,white:15790314,orange:15764012,yellow:15910962,green:3650394,blue:3836896,purple:10117848},Bn=(t,e)=>[Se(t.charCodeAt(0)-64),e,Pe(19-+t.slice(1))],Lr=(t)=>new P(...t),Ws=(t,e,n,i)=>Yt(t,(s)=>{let r=new de;r.position.set(e,gt,n),i(r),s.add(r)}),xu=(t,e,n,i,s,r)=>{let o=V(t,new yn(e,n),lt(16777215,0.6,0,{transparent:!0,map:nn(e,n,s,r)}),0,i,0);return o.rotation.x=-Lt/2,o.castShadow=!1,o};Ws("holder",-150,-36,(t)=>{V(t,Ut(77,2,41,0.6),Tn,0,1,0);for(let e of[-20,0,20])V(t,Ut(77,14,1.6,0.4),Tn,0,8,e);for(let e of[-37.8,37.8])V(t,Ut(1.6,14,41,0.4),Tn,e,8,0);for(let[e,n]of[[-36,-10],[36,10]])for(let i=0;i<4;i++){let s=V(t,new es(5.4-i*0.9,0.5,8,24),_e,e-Math.sign(e)*i*1.3,10,n);s.rotation.y=Lt/2}for(let[e,n]of[[36,-10],[-36,10]])V(t,Vt(3.6,1.6),ii,e,10,n).rotation.z=Lt/2;for(let[e,n]of[[39,-10],[39,10],[-39,10]])V(t,Vt(2.6,0.9,6),ii,e,10,n).rotation.z=Lt/2;V(t,Vt(0.45,20),_e,-36,7.5,0).rotation.x=Lt/2,xu(t,70,38,2.1,(e)=>{e.save(),ne(e,"-",14,9,7,"#c9c5dd"),ne(e,"+",58,9,7,"#c9c5dd"),ne(e,"+",12,29,7,"#c9c5dd"),ne(e,"-",56,29,7,"#c9c5dd"),e.restore()})});Ws("cells",-150,-36,(t)=>{for(let[e,n]of[[-10,1],[10,-1]]){let i=new de,s=V(i,Vt(9.1,65,40),lt(16777215,0.45,0,{map:nn(57,65,(r)=>{r.fillStyle="#2f9e52",r.fillRect(0,0,57,65);for(let o of[14,42])ne(r,"18650",o,26,5,"#fff"),ne(r,"3.7V",o,34,5,"#fff")},10)}));V(i,Vt(9.12,0.8,40),lt(15263976,0.5),0,32.6,0),V(i,Vt(3,1.6),_e,0,33.6,0),i.rotation.z=-n*Lt/2,i.position.set(0,11.4,e),t.add(i);for(let[r,o]of[["+",n*25],["-",-n*25]]){let a=xu(t,12,12,20.6,(l)=>{l.fillStyle=r=="+"?"#d42b3a":"#15151a",l.beginPath(),l.arc(6,6,5.4,0,7),l.fill(),ne(l,r,6,6.3,9,"#fff")});a.position.x=o,a.position.z=e}}});Ws("fuse",-92,28,(t)=>{let e=(n,i,s,r)=>{V(t,Vt(n,i,32),s,r,7,0).rotation.z=Lt/2};e(6.4,13,lt(1776416,0.5),11),e(7.6,3,lt(2763312,0.5),3.5),e(7,1.6,lt(10134445,0.5),1),e(5.4,9,lt(1776416,0.5),-4),e(4.6,9,lt(2105382,0.5),-12),V(t,Ut(6,0.6,3.6),_e,-20,7,0),V(t,Ut(4,0.6,6),_e,-10,9,5.4)});var Qt={bm:["B-",-18.5,-7.4],mid:["BM",-18.5,0],bp:["B+",-18.5,7.4],pm:["P-",18.5,-4.4],pp:["P+",18.5,4.4]};Ws("bms",-76,-6,(t)=>{t.position.y=gt+1.6,Mi(t,44,22,1195924,(e)=>{for(let n in Qt){let[i,s,r]=Qt[n];e.fillStyle="#c9ced4",e.fillRect(22+s-2.6,11+r-1.9,5.2,3.8),ne(e,i,22+s+(s<0?5.6:-5.6),11+r,3,"#fff")}ne(e,"HX-2S-JH20",22,19.4,2.6,"#cfe0ff")},1.6);for(let e of[-3,6])for(let n of[-6.4,1])V(t,Ut(6,2.2,6,0.3),Nn,e,1.1,n),V(t,Ut(1.4,0.8,5),_e,e+3.6,0.5,n)});Ws("switch",-46,56,(t)=>{V(t,Ut(21,2,15,0.6),lt(1776416,0.5),0,13,0),V(t,Ut(19,12,12.6,0.6),lt(2105382,0.6),0,6.5,0);let e=V(t,Ut(16,4,10,1),lt(2894899,0.4),0,14.4,0);e.rotation.z=0.16,xu(e,14,8,2.05,(n)=>{ne(n,"I",3.4,4,5,"#fff"),ne(n,"O",10.6,4,5,"#fff")});for(let n of[-10.5,10.5])V(t,Ut(5,0.7,4),_e,n+Math.sign(n)*1.6,5,0)});var Vs={ip:["IN+",-9.3,6.6],im:["IN-",-9.3,-6.6],op:["OUT+",9.3,6.6],om:["OUT-",9.3,-6.6]};Ws("buck",26,58,(t)=>{t.position.y=gt+1.6,Mi(t,22.1,16.8,1018445,(n)=>{for(let i in Vs){let[s,r,o]=Vs[i],a=11.05+r,l=Math.sign(o);n.strokeStyle="#f2f5f2",n.lineWidth=0.22,n.strokeRect(a-1.25,8.4+(l>0?2.8:-7.85),2.5,5.05);for(let c of[4.06,6.6]){let h=8.4+l*c;if(n.fillStyle="#d6dade",l>0)n.fillRect(a-0.85,h-0.85,1.7,1.7);else n.beginPath(),n.arc(a,h,0.9,0,7),n.fill();n.fillStyle="#10141a",n.beginPath(),n.arc(a,h,0.5,0,7),n.fill()}ne(n,s,a-Math.sign(r)*3.2,8.4+l*7.3,1.35,"#fff")}},1.4),V(t,Ut(7.4,3.8,7.4,0.7),lt(9276038,0.5,0.3),3.6,1.9,-1.2);let e=V(t,new yn(6,4),lt(16777215,0.6,0,{transparent:!0,map:nn(6,4,(n)=>ne(n,"4R7",3,2.1,2.8,"#26262a"),40)}),3.6,3.83,-1.2);e.rotation.x=-Lt/2,e.castShadow=!1,V(t,Ut(4.9,1.5,3.9,0.2),Nn,-3.4,0.75,0.4);for(let n of[-1.8,2.6])for(let i=0;i<4;i++)V(t,Ut(0.45,0.3,1),_e,-5.3+i*1.27,0.2,n);V(t,Ut(4.4,1.6,2.3,0.2),Nn,-3.8,0.8,-3.5);for(let n of[-9.3,9.3]){V(t,Ut(1.6,1.2,2),lt(12159578,0.5),n,0.6,0);for(let i of[-1.3,1.3])V(t,Ut(1.6,1.25,0.6),bn,n,0.6,i)}for(let n of[-5.6,-3,-0.4])Us(t,n,5.2)});var Nr={gnd:["GND",17.4,-6.6],bat:["BAT",17.4,6.6]};Ws("charge",-76,-56,(t)=>{t.position.y=gt+1.6,Mi(t,39,18,1220698,(e)=>{for(let n in Nr){let[i,s,r]=Nr[n];e.fillStyle="#d6dade",e.beginPath(),e.arc(19.5+s,9+r,1.5,0,7),e.fill(),ne(e,i,19.5+s-4.2,9+r,2.3,"#fff")}},1.6),V(t,Ut(8,3.2,9,1.2),_e,-17.4,1.6,0),V(t,Ut(7,4,7,0.5),lt(10396070,0.5),-5,2,4.4),V(t,Ut(5,1.5,4),Nn,-2,0.7,-4),V(t,Ut(5,1.5,4),Nn,5,0.7,-4)});var ls=[["Front left",-92,-44],["Front right",92,-44],["Rear left",-92,44],["Rear right",92,44]],vu=(t)=>t<0?Lt:0,Sb=(t,e)=>fu(yl[e],ls[t][1],gt,ls[t][2],vu(ls[t][1]));Yt("motors",(t)=>ls.forEach(([,e,n])=>t.add(Eo(uu(),e,gt,n,vu(e)))));Yt("mcaps",(t)=>ls.forEach(([,e,n])=>t.add(Eo(du(),e,gt,n,vu(e)))));var yu=[0,gt,-6,Lt/2],Ur=yl.map((t)=>fu(t,...yu));Yt("mbig",(t)=>t.add(Eo(uu(),...yu)));Yt("mbcap",(t)=>t.add(Eo(du(),...yu)));[["mbred","red",0],["mbblk","black",1]].forEach(([t,e,n])=>Yt(t,(i)=>{let[s,r,o]=Ur[n],a=n?1:-1;V(i,new Ln(new Dn([[s,r+0.3,o],[s+a*4,r+1.6,o+1.5],[s+a*11,r-4,o+6],[s+a*16,gt+2,o+16],[s+a*15,gt+1.4,o+44]].map(Lr),!1,"centripetal"),70,0.95,12),lt(Pl[e],0.45));let l=new Dn([[s-a*1,r-0.4,o],[s,r+0.3,o],[s+a*1.4,r+1.1,o+0.5]].map(Lr));V(i,new Ln(l,12,0.5,8),yr)}));Yt("mbdot",(t)=>Ur.forEach(([e,n,i])=>{let s=V(t,new Mn(1.5,18,12),bn,e,n+0.3,i);s.scale.y=0.6}));Yt("mbglue",(t)=>Ur.forEach(([e,n,i],s)=>{V(t,new Mn(4.2,24,16),lt(16774876,0.25,0,{transparent:!0,opacity:0.5}),e+(s?0.8:-0.8),n+0.6,i+0.4).scale.set(0.85,0.55,0.8)}));Yt("iron2",(t)=>{let e=new de;V(e,Vt(1.3,7,20,0.25),lt(13209434,0.35,0.8),0,3.5,0),V(e,Vt(2,16),_e,0,15,0),V(e,Vt(3.4,3),lt(2763312,0.6),0,24,0),V(e,Vt(3,34),lt(4156415,0.5),0,42,0),e.scale.setScalar(0.7),t.add(e)});var rm=(t,e,n)=>{let i=new de;i.position.set(t,gt+5,e);let s=lt(n,0.25,0,{transparent:!0,opacity:0.85,emissive:n,emissiveIntensity:0.25});return V(i,Vt(2.5,6),s,0,3,0),V(i,new Mn(2.5,20,12),s,0,6,0),V(i,Vt(2.9,1),s,0,0.2,0),V(i,Vt(0.3,6),_e,-1.3,-2.6,0),V(i,Vt(0.3,5),_e,1.3,-2.1,0),i},El=(t,e,n,i,s)=>{let r=new de;return r.position.set(e,n,i),V(r,Vt(1.25,6.4,20),lt(9226208,0.5)),s.forEach((o,a)=>V(r,Vt(1.32,0.7,20),lt(o,0.5),0,2.3-a*1.15,0)),t.add(r),r},Zp=[15764012,15764012,1118481,1118481,8014368],om=[15764012,15764012,1118481,13639712,8014368],am=[8014368,1118481,1118481,13639712,8014368],Xe={w:[-62,-38],r:[38,62]};Yt("white",(t)=>Xe.w.forEach((e)=>t.add(rm(e,62,16053503))));Yt("redl",(t)=>Xe.r.forEach((e)=>t.add(rm(e,62,16724016))));Yt("r330",(t)=>{for(let e of Xe.w)El(t,e+8,gt+3,62,Zp).rotation.z=Lt/2;for(let e of Xe.r)El(t,e-8,gt+3,62,Zp).rotation.z=Lt/2});Yt("glow",(t)=>[...Xe.w,...Xe.r].forEach((e,n)=>V(t,new Mn(4.6,20,14),new ho({color:n<2?16777215:16728128,transparent:!0,opacity:0.55}),e,gt+11,62)));Yt("rsense",(t)=>{for(let[e,n,i]of[["L4","L3",om],["L3","L2",am]]){let s=Bn(e,0),r=Bn(n,0),o=new de,a=e=="L4"?0:1;El(o,0,6,a?0:0,i),o.position.set(s[0]+(a?0:0),0,a?r[2]:s[2]),V(o,Vt(0.3,3),_e,0,1.4,0);let l=a?-2.54:2.54,c=new Dn([[0,9,0],[0,11,l*0.5],[0,9,l],[0,0,l]].map(Lr));V(o,new Ln(c,24,0.3,8),_e),t.add(o)}});var Jn={},Rn=(t,e,n)=>{let i=Dt[t].children[0].position,[,s,r]=e[n];return[i.x+s,gt+2,i.z+r]},He=(t,e,n,i,s,r,o,a)=>{Jn[t]={id:t,col:n,from:s,to:r,under:o,note:a,a:e[0],b:e[e.length-1]},Yt("w_"+t,(l)=>{let c=new Dn(e.map(Lr),!1,"centripetal");V(l,new Ln(c,90,i?0.95:0.62,10),lt(Pl[n],0.45));for(let h of[e[0],e[e.length-1]])V(l,new Mn(i?1.15:0.95,14,10),bn,...h)})},Mb=0,wb=(t)=>{let e=Bn(t.a,-2.5),n=Bn(t.b,-2.5),i=Mb++,s=-4.2-i%4*0.55,r=n[0]-e[0],o=n[2]-e[2],a=Math.abs(r)<2?-3.4-i%3:0;He(t.id,[e,[e[0]+r*0.12+a*0.7,s,e[2]+o*0.2],[e[0]+r*0.5+a,s-0.4,e[2]+o*0.55],[n[0]-r*0.12+a*0.7,s,n[2]-o*0.15],n],t.col,t.thick,t.an+" "+Ge(t.a),t.bn+" "+Ge(t.b),!0)};for(let t of["drvPower","drv3v3","standby","front","rear","sense"])Gi[t].forEach(wb);var Ae=gt+2,Ri=(t,e=9)=>{let n=Bn(t,0);return[[n[0],e,n[2]+2],[n[0],0.4,n[2]]]};He("mid",[[-189.8,gt+10,-26],[-196,gt+6,-16],[-172,Ae,4],[-120,Ae,4],[-104,gt+4,-4],Rn("bms",Qt,"mid")],"white",0,"Holder, gold contact outside, at the end without wires","Protection board BM");He("hm",[[-111,gt+8,-38],[-104,gt+7,-38],[-100,Ae+2,-24],Rn("bms",Qt,"bm")],"black",1,"Holder, black wire","Protection board B-");He("hp",[[-111,gt+8,-34],[-106,gt+6,-26],[-112,Ae,-8],[-122,Ae,12],[-122,gt+6,26],[-113,gt+7,28]],"red",1,"Holder, red wire","Fuse holder, end tab");He("fb",[[-102,gt+9.4,34],[-102,gt+9,42],[-74,Ae+1,42],[-70,Ae+1,18],[-86,gt+6,10],Rn("bms",Qt,"bp")],"red",1,"Fuse holder, side tab","Protection board B+");He("ps",[Rn("bms",Qt,"pp"),[-50,gt+6,2],[-48,Ae,22],[-66,Ae,40],[-68,gt+5,54],[-59,gt+5,56]],"red",1,"Protection board P+","Switch, one tab");He("sb",[[-33,gt+5,56],[-24,gt+5,56],[-14,Ae,48],[-6,6,30],...Ri("J4")],"red",1,"Switch, other tab","BAT row, J4");He("pg",[Rn("bms",Qt,"pm"),[-48,gt+7,-8],[-43,Ae+1,12],[-40,2,34],[-20,7,32],...Ri("G2")],"black",1,"Protection board P-","GND row, G2");He("ip",[Rn("buck",Vs,"ip"),[8,gt+6,66],[0,gt+9,52],[-1,7,34],...Ri("K4",11)],"red",1,"BAT row, K4","5V module IN+");He("im",[Rn("buck",Vs,"im"),[9,gt+7,47],[0,4,34],...Ri("J2",6)],"black",1,"GND row, J2","5V module IN-");He("op",[Rn("buck",Vs,"op"),[44,gt+7,68],[48,gt+9,44],[28,10,36],[-6,12,30],...Ri("F4",12)],"red",1,"5V module OUT+","5V row, F4");He("om",[Rn("buck",Vs,"om"),[41,gt+6,46],[28,4,35],[6,5,32],...Ri("L2",5)],"black",1,"5V module OUT-","GND row, L2");He("cb",[Rn("charge",Nr,"bat"),[-50,gt+6,-46],[-46,Ae+2,-14],[-50,gt+6,0],Rn("bms",Qt,"pp")],"red",1,"Charging board BAT","Protection board P+");He("cg",[Rn("charge",Nr,"gnd"),[-46,gt+6,-60],[-42,Ae+2,-34],[-48,gt+6,-12],Rn("bms",Qt,"pm")],"black",1,"Charging board GND","Protection board P-");Gi.motors.forEach(([t,e,n,i,s],r)=>{let[,o,a]=ls[r],l=o<0?1:-1;[[e,n,"red"],[i,s,"black"]].forEach(([c,h,d],u)=>{let m=Bn(c,-2.6),_=Sb(r,u),b=(_[2]-a)*0.55,p=l<0?[[40,-6,m[2]],[48,Ae+1,(m[2]+a)/2+b]]:[[41,-6,m[2]],[44,Ae,Math.sign(a)*34+b*0.5],[0,Ae,Math.sign(a)*38+b*0.5],[-40,Ae+1,a+b]];He("m"+r+u,[_,[_[0]+l*7,_[1]+0.6,_[2]],...p.reverse(),m],d,1,t+" motor, "+(u?"tab 2":"tab 1"),`Driver ${r<2?1:2}, ${h} ${Ge(c)}`)})});var Fr=(t,e)=>[t+e,gt+1,62];He("wl",[Fr(Xe.w[0],-1.3),[-66,Ae,48],[-44,2,34],...Ri("B4")],"red",0,"White light 1, long leg","5V row, B4");He("wl2",[Fr(Xe.w[1],-1.3),[-46,Ae,54],[-64,Ae,58],Fr(Xe.w[0],-1.3)],"red",0,"White light 2, long leg","White light 1, long leg");He("ws",[[Xe.w[1]+12,gt+3,62],[-14,Ae,50],[-8,8,32],...Ri("I5")],"white",0,"White lights, end of both 330 ohm resistors","I5");He("ws2",[[Xe.w[0]+12,gt+3,62],[-46,Ae,72],[-30,Ae,72],[Xe.w[1]+12,gt+3,62]],"white",0,"White light 1, end of its resistor","White light 2, end of its resistor");He("rs",[[Xe.r[0]-12,gt+3,62],[18,Ae,50],[0,8,32],...Ri("J5")],"yellow",0,"Red lights, end of both 330 ohm resistors","J5");He("rs2",[[Xe.r[1]-12,gt+3,62],[44,Ae,72],[30,Ae,72],[Xe.r[0]-12,gt+3,62]],"yellow",0,"Red light 2, end of its resistor","Red light 1, end of its resistor");He("rg",[Fr(Xe.r[1],1.3),[66,Ae,46],[44,2,33],[16,6,32],...Ri("K2")],"black",0,"Red light 2, short leg","GND row, K2");He("rg2",[Fr(Xe.r[0],1.3),[46,Ae,54],[60,Ae,54],Fr(Xe.r[1],1.3)],"black",0,"Red light 1, short leg","Red light 2, short leg");Yt("bridges",(t)=>{for(let e of["I","J"]){let n=Bn(e+6,-2.3),i=Bn(e+5,-2.3),s=V(t,new Ia(0.75,Math.abs(n[2]-i[2]),6,12),bn,n[0],-2.3,(n[2]+i[2])/2);s.rotation.x=Lt/2}});var Oe=["board","ruler","sockEsp","sockDrv","joints","marks","rails","railDots","caps","links"],$e=(t)=>t.map((e)=>"w_"+e),bl=1.9,Ei=(t,e={})=>({play:{d:t.length*bl+0.6,f:(n)=>{let i=null;if(t.forEach((s,r)=>{let o=r*bl,a=Dt["w_"+s],[l,c,h]=a.children,d=l.geometry.index.count,u=Jn[s];if(a.visible=n>o,l.geometry.setDrawRange(0,Math.floor(d*pe(n,o+0.35,o+1.2)/60)*60),c.visible=n>o+0.2,h.visible=n>o+1.25,u.under){for(let[m,_]of[[c,o+0.02],[h,o+1.2]])if(n>_&&n<_+0.42)i=m.position}}),Dt.iron.visible=!!i)Mp(i.x,i.z,0,-3);e.also?.(n)}},say:(n)=>{let i=Math.min(t.length-1,Math.floor(n/bl)),s=Jn[t[i]];return n>=t.length*bl+0.5?[]:[[`${i+1} of ${t.length}: ${s.from} to ${s.to}`,...e.cap||[0,-4,Pe(e.row||10)]]]}}),Fn=(t,e,n,i=16)=>[t,e,i,n],Sl=[Fn("Battery holder",-150,-66),Fn("Fuse",-92,28,8),Fn("Protection board",-76,-6,4)],ss=[262,158,4,-74],Tb=(t,e={})=>({play:{d:0.7+t.length*1.8+0.2,f:(n)=>wp(t,n,0.7,e.sg||1)},say:(n)=>Tp(t,n,0.7).map(([i])=>[i,...e.cap||[-60,24,-70]])}),oe=(t,e,n)=>{let i=Rn(t,e,n);return[i[0],i[1]+0.4,i[2]]},Al=(t)=>Bn(t,0.5),On=(t)=>`<table><tr><th>Wire</th><th>From</th><th>To</th></tr>${t.map((e)=>`<tr><td>${Jn[e].col}</td><td>${Jn[e].from}</td><td style="font-weight:400">${Jn[e].to}</td></tr>`).join("")}</table>`,Sn=(t)=>`<div class="box ok"><b>Check</b>${t}</div>`,Be=(t)=>`<div class="box no"><b>Careful</b>${t}</div>`,Me=(t)=>`<ol class="do">${t.map((e)=>`<li>${e}</li>`).join("")}</ol>`,li=(t)=>`<table><tr><th>Red tip, black tip</th><th>Must show</th></tr>${t.map(([e,n,i])=>`<tr><td>${e}</td><td class="${i||"y"}" style="white-space:nowrap">${n}</td></tr>`).join("")}</table>`,Rr=(t,e,n)=>`<figure><img src="../img/${t}.jpg" alt="" width="200" height="200"><figcaption><b>${e}</b>${n}</figcaption></figure>`,Eb="Turn the board over: text 5X7CM at the back, X at the USB end. The hole names here are the letters <b>on that side</b>.",on=["holder","fuse","bms","switch","buck","charge"],lm=$e(["mid"]),cm=[...lm,...$e(["hm","hp","fb"])],hm=[...cm,...$e(["ps","sb","pg"])],um=[...hm,...$e(["cb","cg"])],dm=[...um,...$e(["ip","im"])],ci=[...dm,...$e(["op","om"])],Ai={gold:[-115.4,gt+12,-46],spring:[-118,gt+14,-26],mid:[-190.4,gt+11,-26]},Hi=Object.fromEntries(Object.entries(Vs).map(([t,[,e,n]])=>[t,[26+e,gt+2,58+Math.sign(n)*4.06]])),as=(t,e)=>[Se(Os+t),13.4,Pe(e)],Cr=(t)=>Bn(t,-2.9),$p=[286,180,4,-68],Tl=[206,156,6,-112],cs=(t)=>{Dt.switch.children[0].children[2].rotation.z=t?0.16:-0.16},fm=[["5V","A4",-5,0],["BAT","P4",6,0],["GND","P2",6,0],["3V3","I10",7,0]].map(([t,e,n])=>{let i=Bn(e,-4);return[t,i[0]+n,i[1],i[2]]}),Il=[{h:"Your power parts",t:`<div class="pics">${Rr("bms","Protection board","HX-2S-JH20. P-, P+ on one end, B-, BM, B+ on the other")}${Rr("charge","Charging board","2S, 2A. BAT and GND at the end without USB")}${Rr("buck","5V module, back side","The names are only on the back")}${Rr("fuse","Fuse holder","one tab at the end, one on the side")}${Rr("switch","Switch","I is on, O is off")}${Rr("holder","Battery holder","spring is minus, gold contact is plus")}</div>`+Sn("These are your own photos, and all of them match the plan.")+Be("<b>You need 2 batteries of the same kind.</b> Your LetStore receipt shows only 1 EVE 18650 2500 mAh. Do not mix it with another brand, size or an old battery.")+Me(["Unscrew the fuse holder and check that a <b>5A</b> fuse is inside.","Keep the batteries out until step 13."]),on:[...Oe,...on],far:1,view:ss,lab:[...Sl,Fn("Switch",-46,56,12),Fn("5V module",26,72,0),Fn("Charging board",-76,-72,4)],play:{d:2.6,f:(t)=>on.forEach((e,n)=>si(Dt[e],(1-pe(t,n*0.3,n*0.3+0.8))*50))}},{h:"Add the middle wire to the holder",t:`<figure class="map"><svg viewBox="0 0 620 540" role="img" aria-label="Your battery holder from above with the battery directions, and its end from outside with the gold contact for the white wire"><rect width="620" height="540" fill="#1b1438"/><image href="../img/holder-map.jpg" width="270" height="520"/>${[[31,"+","-"],[144,"-","+"]].map(([t,e,n])=>`<rect x="${t}" y="84" width="92" height="336" rx="9" fill="#2f9e52" fill-opacity=".42" stroke="#7cf29a" stroke-width="3"/>${[[112,e],[392,n]].map(([i,s])=>`<circle cx="${t+46}" cy="${i}" r="22" fill="${s=="+"?"#d42b3a":"#15151a"}" stroke="#fff" stroke-width="2"/><text x="${t+46}" y="${i+11}" font-size="33">${s}</text>`).join("")}`).join("")}<g font-size="24"><rect x="290" y="14" width="320" height="44" fill="#ff5d73"/><text x="450" y="44" style="fill:#1a1230">red +, to the fuse</text><rect x="290" y="68" width="320" height="44" fill="#c9c5dd"/><text x="450" y="98" style="fill:#1a1230">black -, to B-</text><text x="450" y="196">The other end,</text><text x="450" y="226">from outside</text></g><image href="../img/holder-end.jpg" x="290" y="246" width="320" height="162"/><path d="M193 474H529V358" fill="none" stroke="#ffc857" stroke-width="4" stroke-dasharray="9 7"/><circle cx="193" cy="474" r="17" fill="none" stroke="#ffc857" stroke-width="5"/><circle cx="529" cy="325" r="33" fill="none" stroke="#ffc857" stroke-width="6"/><rect x="290" y="486" width="320" height="44" fill="#fff"/><text x="450" y="516" font-size="24" style="fill:#1a1230">solder white wire here</text></svg></figure>`+Me(["Batteries out. Look at the end <b>without</b> the red and black wires.","Outside there is only <b>one gold contact</b>, shaped like a flower. Inside, the thin spring wire joins it to the other slot.","Multimeter on <b>200 Ω</b>: one tip on this gold contact, the other on the spring at the same end. It must show <b>00.0 to 03.0</b>.","Put a little flux and solder on the gold contact. Then solder a thin wire to it, about 15 cm. White, or any rainbow color.","Touch it for only 2 seconds, then let it cool. The plastic melts and the contact can get loose.","Cover <b>both ends</b> of the holder with thick tape or hot glue."])+Sn("The gold contact still sits tight, and the white wire is not connected to the red or the black wire. The multimeter shows only a 1.")+Be("Do not solder on the spring. Solder does not stick well to it, and heat makes it soft.")+'<div class="box no"><b>The car base is metal</b>At the wire end, 2 gold contacts and 2 metal pins stick out. If they touch the base, the batteries can short circuit. That is why both ends need tape or glue.</div>',on:[...Oe,...on,...lm],far:1,view:ss,lab:Sl,...Ei(["mid"],{cap:[-140,12,10]})},{h:"Connect the holder to the protection board",t:Me(["Batteries still out.","Put a piece of heat shrink on each wire <b>before</b> you solder it to the fuse holder.","Black wire of the holder to <b>B-</b>.","Red wire of the holder to the end tab of the fuse holder. Then a red wire from the side tab to <b>B+</b>.","White wire from the single gold contact to <b>BM</b>.","Put the 5A fuse in its holder."])+On(["hm","hp","fb","mid"])+Be("B- and B+ must never be swapped. Pull the heat shrink over both fuse tabs."),on:[...Oe,...on,...cm],far:1,view:ss,lab:Sl,...Ei(["hm","hp","fb","mid"],{cap:[-130,14,56]})},{h:"Connect the switch and the board",t:Me(["Take the ESP32 and both drivers out of the solder board.","Red wire from <b>P+</b> to one switch tab. Red wire from the other tab to hole <b>J4</b>, the BAT row.","Black wire from <b>P-</b> to hole <b>G2</b>, the GND row.","These hole names are on the <b>top</b> side. Solder them underneath to the bare wire.","Heat shrink on both switch tabs."])+On(["ps","sb","pg"])+Be("Use the thick red and black wire here, not rainbow wire."),on:[...Oe,...on,...hm],far:1,view:ss,lab:[...Sl,Fn("Switch",-46,56,12)],...Ei(["ps","sb","pg"],{cap:[-110,14,66]})},{h:"Connect the charging board",t:Me(["Use the end <b>without</b> the USB port. It says BAT on one side and GND on the other.","Red wire from <b>BAT</b> to <b>P+</b>. It shares P+ with the switch wire.","Black wire from <b>GND</b>, beside BAT, to <b>P-</b>."])+On(["cb","cg"])+Sn("It charges both batteries through USB-C later. It can also wake up the protection board.")+Be("There is a second GND beside the USB port. Do not use that one, and leave VIN empty."),on:[...Oe,...on,...um],far:1,view:ss,lab:[Fn("Protection board",-76,-6,4),Fn("Charging board",-76,-72,4)],...Ei(["cb","cg"],{cap:[-110,14,30]})},{h:"Connect the input of the 5V module",t:Me(["Turn the 5V module over and read the names on its <b>back</b>. The arrow goes from IN to OUT. Write + and - on the front with a pen, because the sides change when you turn it.","Front side: the gray <b>4R7</b> block is near the OUT end. Each name has 2 holes, and you can use either one.","Red wire from hole <b>K4</b>, the BAT row, to <b>IN+</b>.","Black wire from hole <b>J2</b>, the GND row, to <b>IN-</b>."])+On(["ip","im"]),on:[...Oe,...on,...dm],far:1,view:ss,lab:[Fn("5V module",26,74,0)],...Ei(["ip","im"],{cap:[-60,14,70]})},{h:"Connect the output of the 5V module",t:Me(["Red wire from <b>OUT+</b> to hole <b>F4</b>, the 5V row.","Black wire from <b>OUT-</b> to hole <b>L2</b>, the GND row.","Batteries, ESP32 and drivers stay <b>out</b>. The next steps test everything."])+On(["op","om"])+Be("F4 is the 5V row and K4 is the BAT row. Look twice before you solder."),on:[...Oe,...on,...ci],far:1,view:ss,lab:[Fn("5V module",26,74,0)],...Ei(["op","om"],{cap:[-60,14,70]})},{h:"Measure 1: get the multimeter ready",t:'<figure class="map"><img src="../img/dmm.jpg" alt="The DT-830B multimeter with its red and black test wires" width="560" height="437" style="display:block;width:100%;height:auto"></figure>'+Me(["Black wire into <b>COM</b>, the bottom hole. Red wire into <b>VΩmA</b>, the middle hole.","Turn the dial to <b>200</b> in the green Ω part, straight down from OFF.","Touch the 2 metal tips together, then take them apart."])+li([["Tips together","00.0 to 02.0"],["Tips apart","1, alone on the left"]])+'<div class="box"><b>How to read it</b>A number with a dot, like 00.4, means <b>connected</b>. A single 1 on the left means <b>not connected</b>.</div>'+Be("Never use the 10A hole, and never measure batteries while the dial is on Ω.")+'<p style="margin-top:12px;color:var(--mut)">This is the DT-830B from your shopping list. It has no beep. If yours is a different one, tell me.</p>',on:["dmm"],far:1,view:[150,104,2,6],lab:[],...Fe([[[36,2,8],[38.6,2,8.6],"00.4",!0,[],"tips together","00.0 to 02.0"],[[20,2,8],[56,2,8.6],"1",!1,[],"tips apart","only a 1"]],{from:ru,spot:[-36,-9,0],scale:0.72,size:1.3,cap:[36,6,-36],good:[36,6,-25],rest:[[20,2,8],[56,2,8.6]]})},{h:"Measure 2: the battery wires",t:Me(["Batteries, ESP32 and drivers <b>out</b>. No USB cable. Fuse in.","Dial on <b>200 Ω</b>. Follow the picture, one test at a time.","Press the tip on shiny metal or solder, not on plastic."])+'<div class="box"><b>Your number will be different</b>The number on the 3D meter is only an example. Any number in the green <b>Good</b> range is fine. Touch the 2 tips together first and remember that number: your result should be less than 1 above it.</div>'+li([["Gold contact at the red wire end, B+","00.0 to 03.0"],["Spring at the same end, B-","00.0 to 03.0"],["Gold contact at the other end, BM","00.0 to 03.0"],["Charging board BAT, P+","00.0 to 03.0"],["Charging board GND, P-","00.0 to 03.0"]])+Be("Only a 1? That wire has no contact. In the first test, check the <b>fuse</b> first. Then heat the solder on both ends again.")+'<button class="fx" data-fix="batt">Test 1 shows only a 1: find the fault</button>',on:[...Oe,...on,...ci,"dmm"],far:1,view:Tl,lab:[],...Fe([[Ai.gold,oe("bms",Qt,"bp"),"00.6",!0,["w_hp","w_fb"],"holder + to B+, through the fuse"],[Ai.spring,oe("bms",Qt,"bm"),"00.4",!0,["w_hm"],"holder - to B-"],[Ai.mid,oe("bms",Qt,"mid"),"00.5",!0,["w_mid"],"middle wire to BM"],[oe("charge",Nr,"bat"),oe("bms",Qt,"pp"),"00.4",!0,["w_cb"],"charging board BAT to P+"],[oe("charge",Nr,"gnd"),oe("bms",Qt,"pm"),"00.4",!0,["w_cg"],"charging board GND to P-"]],{cap:[-112,24,-76]})},{h:"Measure 3: the switch and the 5V module",t:Me(["Same setting, <b>200 Ω</b>. Batteries still out.","Red tip on <b>P+</b>, black tip on <b>IN+</b>. Press the switch on, then off.","Then P- and IN-. The switch does not matter there."])+li([["P+, IN+, switch <b>on</b>","00.0 to 03.0"],["P+, IN+, switch <b>off</b>","1"],["P-, IN-","00.0 to 03.0"]])+Sn("This tests the switch, the BAT row, the GND row and 5 wires at once.")+Be("Always a 1? Check the 2 switch tabs, then J4 and K4. Never a 1? The 2 switch tabs touch each other.")+'<button class="fx" data-fix="plus">P+ to IN+ shows only a 1: find the fault</button><button class="fx" data-fix="minus">P- to IN- shows only a 1: find the fault</button>',on:[...Oe,...on,...ci,"dmm"],far:1,view:$p,lab:[],...Fe([[oe("bms",Qt,"pp"),Hi.ip,"00.6",!0,["w_ps","w_sb","w_ip"],"P+ to IN+, switch on"],[oe("bms",Qt,"pp"),Hi.ip,"1",!1,[],"P+ to IN+, switch off"],[oe("bms",Qt,"pm"),Hi.im,"00.4",!0,["w_pg","w_im"],"P- to IN-"]],{before:(t)=>cs(t<oi+ri+0.5)})},{h:"Measure 4: no short on the battery side",t:Me(["Same setting, <b>200 Ω</b>. Switch <b>off</b>, batteries out.","Now these places must <b>not</b> be connected.","The number may jump for 2 seconds. Wait until it stops."])+li([["B+, B-","1"],["BM, B-","1"],["B+, BM","1"],["P+, P-","1"]])+Sn("A number above 50 is also fine. The small chips can cause it.")+Be("A number near 0 is a <b>short circuit</b>. Do not put in the batteries. Look for solder or a loose wire between the 2 places, and send me a photo."),on:[...Oe,...on,...ci,"dmm"],far:1,view:Tl,lab:[],...Fe([[oe("bms",Qt,"bp"),oe("bms",Qt,"bm"),"1",!1,[],"B+ and B-"],[oe("bms",Qt,"mid"),oe("bms",Qt,"bm"),"1",!1,[],"BM and B-"],[oe("bms",Qt,"bp"),oe("bms",Qt,"mid"),"1",!1,[],"B+ and BM"],[oe("bms",Qt,"pp"),oe("bms",Qt,"pm"),"1",!1,[],"P+ and P-"]],{cap:[-112,24,-76]})},{h:"Measure 5: no short on the solder board",t:Me(["Same setting, <b>200 Ω</b>. Switch off. ESP32, drivers and batteries <b>out</b>.","Turn the solder board over, USB end to the left. Touch the <b>bare wire</b> of each row.","Red tip on the first name, black tip on the second."])+"<table><tr><th>Row underneath</th><th>Letters</th></tr><tr><td>5V, row 4</td><td>R to X</td></tr><tr><td>BAT, row 4</td><td>I to P</td></tr><tr><td>GND, row 2</td><td>I to X</td></tr><tr><td>3V3, row 10</td><td>P to W</td></tr></table>"+li([["BAT, GND","1"],["5V, GND","1"],["BAT, 5V","1"],["3V3, GND","1"],["BAT, 3V3","1"],["5V, 3V3","1"]])+Sn("A number above 50 is also fine. This also tests the 10 driver wires you already soldered in Part 3. They are not in this picture.")+Be("Near 0 is a short circuit. For <b>3V3 and GND</b>, look first at G8 and G9, then at A12 and A13. Do not put in the batteries."),on:[...Oe,"dmm"],flip:1,far:1,view:[158,92,2,-18],lab:fm,...Fe([["K4","K2","BAT and GND"],["D4","D2","5V and GND"],["J4","F4","BAT and 5V"],["E10","E2","3V3 and GND"],["L4","H10","BAT and 3V3"],["C4","C10","5V and 3V3"]].map(([t,e,n])=>[Cr(t),Cr(e),"1",!1,[],n]),{sg:-1,spot:[-72,22,-4],size:1,cap:[0,-4,-34],good:[0,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{h:"Measure 6: put in the batteries",t:Me(["Do this only when measure 1 to 5 are <b>all good</b>.","Turn the board back. ESP32 and drivers <b>out</b>, switch <b>off</b>. No metal or wire may lie under the board.","First turn the dial to <b>20</b> in the white <b>DCV</b> part.","The two batteries point <b>opposite ways</b>. The flat end goes to the spring. Nothing may get warm."])+li([["B+, B-","6.4 to 8.4"],["BM, B-","3.2 to 4.2, half of it"],["P+, P-","same as B+, B-"]])+'<div class="box"><b>B+ or BM is wrong?</b>Take both batteries out and do <b>not</b> plug in the charger. If BM shows about 0 or a small minus number, the battery between B- and BM is missing, empty or not touching. Measure each battery alone: 3.0 to 4.2 is good.</div><div class="box"><b>Only P+ and P- are low?</b>If B+ and BM are both good, the protection board is asleep. That is normal after the first connection. Plug a 5V charger into the USB-C port of the charging board for about 10 seconds, unplug it, then measure again.</div><button class="fx" data-fix="wake">Only P+ and P- are low: wake up the blue board</button><div class="box"><b>A minus sign?</b>The red and black tips are swapped. If they are not, a battery is the wrong way around: take both out.</div>'+Be("Hot, smell or smoke: take the batteries out at once. The 2 tips must never touch each other here.")+'<button class="fx" data-fix="cell">A number is wrong: check the batteries</button>',on:[...Oe,...on,...ci,"cells","dmm"],far:1,view:Tl,lab:[],...Fe([[oe("bms",Qt,"bp"),oe("bms",Qt,"bm"),"7.60",!0,[],"B+ and B-","6.4 to 8.4 V"],[oe("bms",Qt,"mid"),oe("bms",Qt,"bm"),"3.80",!0,[],"BM and B-","3.2 to 4.2 V"],[oe("bms",Qt,"pp"),oe("bms",Qt,"pm"),"7.60",!0,[],"P+ and P-","same as B+, B-"]],{from:ul,to:Un,lead:3.4,cap:[-112,24,-76],before:(t)=>Dt.cells.children[0].children.forEach((e,n)=>{let i=Math.floor(n/3);e.position.y=(n%3?20.6:11.4)+40*(1-pe(t,1.1+i*0.9,2+i*0.9))})})},{h:"Measure 7: switch on, check 5V",t:Me(["ESP32 and drivers still <b>out</b>. Dial on <b>20 DCV</b>.","Switch <b>on</b>.","Measure the input, then the output of the 5V module.","Switch off again."])+li([["IN+, IN-","6.4 to 8.4"],["OUT+, OUT-","4.8 to 5.2"]])+Be("If OUT shows more than 5.3, switch off and stop. It would break the ESP32. Tell me the number.")+'<div class="box"><b>IN is good but OUT shows 0?</b>IN and OUT may be swapped. Read the names on the back of the module again.</div>',on:[...Oe,...on,...ci,"cells","dmm"],far:1,view:$p,lab:[],...Fe([[Hi.ip,Hi.im,"7.60",!0,[],"IN+ and IN-","6.4 to 8.4 V"],[Hi.op,Hi.om,"5.02",!0,[],"OUT+ and OUT-","4.8 to 5.2 V"]],{to:Un,lead:2,before:(t)=>cs(t>0.9)})},{h:"Measure 8: start the ESP32",t:Me(["Switch <b>off</b>. Push in the ESP32, USB to the left. Leave the drivers out.","<b>No USB cable</b> in the ESP32.","Switch on. The small red light on the ESP32 turns on.","Touch the pins on top of the ESP32. Use the GND in the <b>other</b> row, so the tips stay far apart."])+li([["3V3, GND","3.2 to 3.4"],["VIN, GND","4.8 to 5.2"]])+Be("Never use the batteries and a USB cable in the ESP32 at the same time. Switch the car off first.")+Sn("Part 2 is done and measured. Switch off, and take the batteries out before you solder Part 3."),on:[...Oe,...on,...ci,"cells","esp","led","dmm"],far:1,view:[164,96,6,-20],lab:[],...Fe([[as(0,wi),as(1,zi),"3.30",!0,[],"3V3 and GND","3.2 to 3.4 V"],[as(0,zi),as(1,wi),"5.02",!0,[],"VIN and GND","4.8 to 5.2 V"]],{to:Un,lead:3.2,spot:[-74,-9,2],size:1,cap:[0,14,-40],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],before:(t)=>{si(Dt.esp,22*(1-pe(t,0.3,1.5))),Dt.led.visible=t>2,cs(t>1.8)}})}];Yt("plate",(t)=>{let e=new de;e.position.set(-26,18,-42),e.rotation.x=Lt,Mi(e,34,13,1195924,(n)=>{for(let[i,s]of[["P-",8],["P+",26]])n.fillStyle="#c9ced4",n.fillRect(s-3,1.4,6,4.4),ne(n,i,s,9.4,4,"#fff")},1.6),t.add(e)});var Hs=oe("bms",Qt,"pp"),Po=oe("bms",Qt,"pm"),mu=(t)=>[t[0]+1.6,t[1],t[2]+0.8],Jp=[[-58.1,gt+5.5,56],[-33.9,gt+5.5,56]],Kp={end:[-112,gt+7.4,28],side:[-102,gt+9.4,33.6]},jp=[-17,17.7,-38.7],Qp=[-35,17.7,-38.7],mn=(t,e,n,i=[])=>[t,e,"00.6",!0,i,n,"00.0 to 05.0"],Ab=[mn(Hs,mu(Hs),"both tips on P+"),mn(Hs,Jp[0],"P+ to the first switch tab",["w_ps"]),mn(Hs,Jp[1],"P+ to the second switch tab",["w_ps"]),mn(Hs,Hi.ip,"P+ to IN+",["w_ip"]),mn(Po,mu(Po),"both tips on P-"),mn(Po,Hi.im,"P- to IN-",["w_im"])],pm=[mn(Ai.gold,mu(Ai.gold),"both tips on the gold contact"),mn(Ai.gold,Kp.end,"gold contact to the end tab",["w_hp"]),mn(Ai.gold,Kp.side,"gold contact to the side tab",["w_hp"]),mn(Ai.gold,oe("bms",Qt,"bp"),"gold contact to B+",["w_fb"])],Rb=[mn(jp,Cr("J4"),"P+ to O4, under the board"),mn(jp,Cr("K4"),"P+ to N4, under the board"),mn(Qp,Cr("G2"),"P- to R2, under the board"),mn(Qp,Cr("J2"),"P- to O2, under the board")];pm.push(mn(Ai.spring,oe("bms",Qt,"bm"),"spring to B-",["w_hm"]),mn(Ai.mid,oe("bms",Qt,"mid"),"gold contact to BM",["w_mid"]));var Cb=Dt.cells.children[0].children.map((t)=>t.position.clone()),pu=[[70,-2.3,62],[70,-2.3,74]],Rl=(t)=>Dt.cells.children[0].children.forEach((e,n)=>{let i=Math.floor(n/3),s=t?t(i):0,r=Cb[n];e.position.set(r.x+pu[i][0]*s,r.y+pu[i][1]*s+Math.sin(s*Lt)*34,r.z+pu[i][2]*s)}),Io=[[-128,-4,62],[-128,-4,74]],hs=(t,e,n,i,s)=>[t,e,n,!0,[],i,s],Cl=(t)=>[...Io,"0.00",!0,[],t,"",1],Pb=[Cl("take both batteries out"),hs([-45.4,gt+10,16],[-112.8,gt+10,16],"3.80","battery 1 alone","3.0 to 4.2 V"),hs([-114.6,gt+10,48],[-47.2,gt+10,48],"3.80","battery 2 alone","3.0 to 4.2 V")],Ib=[Cl("put both batteries back, opposite ways"),hs(oe("bms",Qt,"mid"),oe("bms",Qt,"bm"),"3.80","BM and B-","3.0 to 4.2 V"),hs(oe("bms",Qt,"bp"),oe("bms",Qt,"mid"),"3.80","B+ and BM","3.0 to 4.2 V"),hs(oe("bms",Qt,"bp"),oe("bms",Qt,"bm"),"7.60","B+ and B-","6.4 to 8.4 V")];Yt("plug",(t)=>{let e=new de;e.position.set(-97,gt+3.2,-56),V(e,Ut(7,2.6,8.4,1),_e,-1.5,0,0),V(e,Ut(7,6,11,1.6),lt(15921902,0.5),-8,0,0),V(e,new Ln(new Dn([[-9,0,-4],[-9,1,-14],[-6,0,-30],[6,-1,-52]].map(Lr)),40,1.8,12),lt(15921902,0.5)),t.add(e)});Yt("chled",(t)=>V(t,Ut(2.4,1.2,1.6),lt(16724016,0.3,0,{emissive:16719904,emissiveIntensity:3}),-66,gt+2.4,-50));var Db=(t)=>{cs(!1);let e=oi+ri,n=pe(t,e+0.1,e+1.2)*(1-pe(t,e+ri+0.1,e+ri+1.2));Dt.plug.children[0].position.set(-97-10*(1-n),gt+3.2+34*(1-n),-56),Dt.plug.visible=n>0.01,Dt.chled.visible=n>0.97},Lb=[Cl("switch off, batteries in"),[...Io,"0.00",!0,["w_cb","w_cg"],"charger in, wait 10 seconds","",1],Cl("charger out again"),hs(Hs,Po,"7.60","P+ and P-","6.4 to 8.4 V"),hs(Hs,oe("bms",Qt,"bm"),"7.60","P+ and B-","6.4 to 8.4 V"),hs(oe("bms",Qt,"bp"),Po,"7.60","B+ and P-","6.4 to 8.4 V")];Il.push({hide:1,h:"",t:"",on:[...Oe,"bms","switch","buck",...$e(["ps","sb","pg","ip","im","op","om"]),"dmm"],far:1,view:[200,124,12,-50],lab:[],...Fe(Ab,{plain:1,spot:[-126,-9,14],cap:[-50,24,-44],before:()=>cs(!0)})},{hide:1,h:"",t:"",on:[...Oe,"plate","dmm"],flip:1,far:1,view:[160,104,7,-18],lab:fm.slice(1,3),...Fe(Rb,{plain:1,sg:-1,spot:[-72,22,-4],size:1,cap:[26,-4,-36],good:[26,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{hide:1,h:"",t:"",on:["holder","fuse","bms",...$e(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],...Fe(pm,{plain:1,cap:[-122,24,-76]})},{hide:1,h:"",t:"",on:["holder","cells","dmm"],far:1,view:[176,156,8,-112],lab:[],...Fe(Pb,{plain:1,to:Un,rest:Io,cap:[-90,24,-66],before:(t)=>Rl((e)=>pe(t,oi+0.2+e*0.9,oi+1.5+e*0.9))})},{hide:1,h:"",t:"",on:["holder","fuse","bms","cells",...$e(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],...Fe(Ib,{plain:1,to:Un,rest:Io,cap:[-122,24,-76],before:(t)=>Rl((e)=>1-pe(t,oi+0.2+e*0.9,oi+1.5+e*0.9))})},{hide:1,h:"",t:"",on:[...Oe,...on,...ci,"cells","plug","chled","dmm"],far:1,view:[206,166,-2,-112],lab:[],...Fe(Lb,{plain:1,to:Un,rest:Io,cap:[-112,24,-86],before:Db})});for(let t of Il.slice(0,-6)){let e=t.play.f;t.play.f=(n)=>{cs(!1),Rl(),e(n)}}var Ao=(t)=>Gi[t].map((e)=>e.id),rs=[Ao("drvPower"),Ao("drv3v3"),Ao("standby"),Ao("front"),Ao("rear")],Dr=(t)=>$e(rs.slice(0,t+1).flat()),Nb=[94,88,2],Ro=(t,e,n)=>({h:e,t:n,on:[...Oe,...Dr(t),"iron"],flip:1,view:Nb,lab:[],...Ei(rs[t],{row:0.4})}),Qw=rs.flat(),Ml=ls.flatMap((t,e)=>[`m${e}0`,`m${e}1`]),tm=[284,138,4],em=ls.map(([t,e,n])=>[t,e,24,n-14]),nm=(t)=>Bn(t,-2.9),Ub=[["J16","R13","00.4","pin 32 to AIN1"],["F6","R4","00.4","RX2 to AIN1"],["E6","R14","00.5","pin 4 to STBY"],["R13","R12","1","AIN1 and AIN2"],["X11","X12","1","VM and VCC"],["X2","X3","1","VM and VCC"]].map(([t,e,n,i])=>[nm(t),nm(e),n,n!="1",[],i]),an=[{h:"Battery power to the drivers",t:Me(["Batteries <b>out</b>. Take the ESP32 and drivers out too.",Eb,"Use the <b>thick</b> red and black wire. Solder each end onto the leg or the bare wire."])+On(rs[0])+Be("VM gets battery power. It sits right beside VCC, which gets only 3.3V. The solder must not touch both."),...{},...(({h:t,t:e,...n})=>n)(Ro(0,"",""))},Ro(1,"3.3V to the drivers",Me(["Same side. Use rainbow wires: cut off the plugs and take off 3 mm of plastic.","Any color is fine. Orange is only for the picture.","Two wires can share one leg."])+On(rs[1])+Sn("PWMA and PWMB stay on 3.3V all the time. The ESP32 controls the speed with the other pins.")),Ro(2,"The on signal",Me(["One wire goes from the ESP32 to driver 2, and one more from there to driver 1.","With this signal the motors stay off until the ESP32 is ready."])+On(rs[2])),Ro(3,"Signals for the front wheels",Me(["4 thin wires from the back row of the ESP32 to driver 1.","Do one wire, then check it on the picture, then do the next."])+On(rs[3])),Ro(4,"Signals for the rear wheels",Me(["4 thin wires from the front row of the ESP32 to driver 2."])+On(rs[4])+Be("RX2 is pin 16 and TX2 is pin 17. Do not use RX0 or TX0.")),{h:"Check all the wires",t:Me(["Nothing plugged in, batteries out. Multimeter on <b>200 Ω</b>.","Press the gold button. It shows <b>one place at a time</b>, and you tell it what your multimeter shows.","You can stop any time. Your ticks are saved."])+Be("Do not skip the second half. Battery power on a 3.3V pin breaks the ESP32 and the drivers."),on:[...Oe,...Dr(4),"dmm"],flip:1,far:1,view:[158,92,2,-18],lab:[],...Fe(Ub,{sg:-1,spot:[-72,22,-4],size:1,cap:[0,-4,-34],good:[0,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{h:"Prepare the 4 motors",t:'<figure class="map"><svg viewBox="0 0 704 784" role="img" aria-label="Your motor with the logo side up and the black end to you: tab 1 is left, tab 2 is right"><image href="../img/motor-tabs.jpg" width="704" height="784"/><g font-size="38"><circle cx="246" cy="620" r="50" fill="none" stroke="#ff5d73" stroke-width="8"/><circle cx="600" cy="560" r="50" fill="none" stroke="#fff" stroke-width="8"/><rect x="16" y="700" width="262" height="60" fill="#ff5d73"/><text x="147" y="743" style="fill:#1a1230">tab 1, red</text><rect x="410" y="700" width="280" height="60" fill="#fff"/><text x="550" y="743" style="fill:#1a1230">tab 2, black</text></g></svg></figure>'+Me(["Lay the motor with the <b>logo side up</b>. That is the side without screws. Turn the black end towards you.","Now you see 2 copper tabs, left and right of the clear strap. <b>Left is tab 1, right is tab 2.</b> Do it the same way on all 4 motors.","Lay one capacitor marked <b>104</b> on the clear strap. Put one leg in the hole of each tab.","Cut 4 red and 4 black wires, <b>20 cm</b> each, and take 3 mm of plastic off both ends. Use the thick wire (22AWG).","Red wire in tab 1, black wire in tab 2. Solder each tab for only <b>2 seconds</b>, because the strap melts.","Put a little hot glue on both tabs, so nothing pulls on them. They <b>break easily</b>."])+'<button class="fx" data-scene="cut">Show me: cut the wires, 20 cm</button><div class="box"><b>Why 20 cm?</b>In the car, the longest way from a motor to the board is about 10 cm. The rest lets you turn the board over to solder. For all 8 you need 80 cm of red and 80 cm of black. Not enough wire? 15 cm also works, but do not go shorter.</div>'+Sn("The 104 capacitor has no direction.")+Be("The legs must not touch the <b>silver metal</b>. Keep the wires and the glue away from the <b>small pin in the middle</b>, because it turns."),on:["mbig","mbcap","mbred","mbblk","mbdot","mbglue","iron2"],far:1,view:[104,80,2],lab:[],say:(t)=>{let[e,n]=Ur,i=[["Tab 1, left",e[0]-13,e[1],e[2]-1],["Tab 2, right",n[0]+13,n[1],n[2]-1]],s=t<1.4?"Logo side up, black end to you":t<3?"1. Capacitor 104 on the clear strap":t<4.6?"2. Red wire in tab 1":t<6.2?"3. Black wire in tab 2":t<9.6?"4. Solder both tabs, 2 seconds each":"5. Hot glue on both tabs";if(t<1.4)i.push(["This pin turns, keep it free",0,gt+4,22.5]);return[...i,[s,0,gt,32]]},play:{d:11.4,f:(t)=>{let e=(h,d,u=26)=>{Dt[h].visible=t>d,si(Dt[h],u*(1-pe(t,d,d+1.1)))};si(Dt.mbig,30*(1-pe(t,0,0.9))),e("mbcap",1.4);for(let[h,d,u]of[["mbred",3,-1],["mbblk",4.6,1]])Dt[h].visible=t>d,Dt[h].position.set(u*30*(1-pe(t,d,d+1.1)),12*(1-pe(t,d,d+1.1)),0);let n=t<7.8?0:1,i=6.2+n*1.6,s=t-i,r=24*(1-pe(s,0,0.4))+24*pe(s,1.25,1.6),o=Dt.iron2.children[0],[a,l,c]=Ur[n];Dt.iron2.visible=t>6.2&&t<9.4,o.position.set(a+(n?1:-1)*r*0.5,l+0.6+r,c),br(o,n?-0.8:0.8,-1,-0.25),Bs("mbdot").forEach((h,d)=>{h.visible=t>6.2+d*1.6+0.9}),Dt.mbglue.visible=t>9.6,Bs("mbglue").forEach((h,d)=>{let u=pe(t,9.6+d*0.7,10.4+d*0.7);h.visible=u>0.01,h.scale.set(0.85*u,0.55*u,0.8*u)})}}},{h:"Connect the motors",t:Me(["Red is tab 1 and black is tab 2, like in step 7. Solder the other ends on the underside, in column <b>A</b> there. The names in the table are underside letters.","Front is the end of the car with the white lights.","Hot glue the 8 wires to the edge of the board."])+On(Ml)+Sn("If a wheel turns the wrong way later, we change it in the software. You do not have to solder again."),on:[...Oe,...Dr(4),"motors","mcaps",...$e(Ml)],far:1,view:tm,lab:em,...Ei(Ml,{cap:[0,14,60]})},{h:"Plug in the drivers and switch on",t:Me(["Switch off. Push in the <b>ESP32</b> and <b>both drivers</b>. The gold part on each driver is closest to you, and PWMA is beside the ESP32.","Put the car on something, so the wheels hang free.","Batteries in, switch on. Hold a finger near the drivers for 10 seconds.","Measure on 20 V."])+li([["5V row, GND row","4.8 to 5.2"],["3V3 row, GND row","3.2 to 3.4"]])+Sn("The motors do <b>not</b> turn yet. That is right, because there is no software on the ESP32.")+Be("If a driver gets hot, switch off at once and check its direction."),on:[...Oe,...Dr(4),"motors","mcaps",...$e(Ml),"esp","drv","led"],far:1,view:tm,lab:em,play:{d:4.4,f:(t)=>{si(Dt.esp,22*(1-pe(t,0.3,1.4))),Bs("drv").forEach((e,n)=>{e.position.y=12.5+22*(1-pe(t,1.2+n*0.6,2.3+n*0.6))}),Dt.led.visible=t>3.5}}}],os=["wl","wl2","ws2","ws"],Pr=["rg2","rg","rs2","rs"],hi=[...Oe,...Dr(4)],wl=[170,124,22],Fb=[[Al("L3"),Al("F2"),"1.5 to 2.0V"]];Yt("cutrule",(t)=>{let e=V(t,new yn(212,20),lt(16777215,0.6,0,{map:nn(212,20,(n)=>{n.fillStyle="#ffc857",n.fillRect(0,0,212,20),n.fillStyle="#1a1230";for(let i=0;i<=200;i+=5)n.fillRect(6+i-0.2,0,0.4,i%10?3.4:6);for(let i=0;i<=20;i++)if(i%5==0||i%1==0)ne(n,String(i),6+i*10,i%5?10:11.4,i%5?4.4:7.4,"#1a1230")},8)}),0,gt+0.3,12);e.rotation.x=-Lt/2});var gu=(t)=>-4-t*7;Yt("cutw",(t)=>{for(let e=0;e<8;e++){let n=new de,i=lt(e%2?7632010:Pl.red,0.45),s=(r,o,a,l)=>{let c=V(n,Vt(r,o,14),a,l,0,0);return c.rotation.z=Lt/2,c};if(n.position.set(0,gt+1.2,gu(e)),s(0.95,194,i,0),s(0.55,200,yr,0),s(1,3,i,-98.5),s(1,3,i,98.5),!e)s(0.95,60,i,130);t.add(n)}});Yt("cutter",(t)=>{let e=new de;for(let n of[-1,1]){let i=new de;V(i,Ut(2,3,14,0.4),_e,0,0,5),V(i,Ut(4,5,34,1.6),lt(14688300,0.5),n*1.5,0,28),i.name="arm",e.add(i)}t.add(e)});var Ob=an.length;an.push({hide:1,h:"",t:"",on:["cutrule","cutw","cutter"],far:1,view:[244,110,0],lab:[["0",-100,gt,27],["20 cm",100,gt,27]],say:(t)=>[[t<1.6?"1. Lay the red wire along a ruler":t<3?"2. Cut it at 20 cm":t<4.8?"3. Take 3 mm of plastic off both ends":t<7.6?"4. Make 4 red and 4 black wires":"Done: 4 red and 4 black, 20 cm each",0,gt,40]],play:{d:8.4,f:(t)=>{let e=Bs("cutw"),n=e[0].children;e.forEach((r,o)=>{r.visible=!o||t>4.8+o*0.34,r.position.x=o?0:230*(1-pe(t,0,1.4)),r.position.z=gu(o)+(o?30*(1-pe(t,4.8+o*0.34,5.3+o*0.34)):0);for(let[a,l]of[[2,-1],[3,1]]){let c=o?1:pe(t,3.2,4.4);r.children[a].position.x=l*(98.5+c*14),r.children[a].visible=c<0.98}}),n[4].position.x=130+70*pe(t,2.6,3.4),n[4].visible=t<3.4;let i=Dt.cutter.children[0],s=1-pe(t,2,2.4)+pe(t,2.8,3.2);Dt.cutter.visible=t>1.5&&t<3.6,i.position.set(100,gt+3+26*(1-pe(t,1.5,2))+30*pe(t,3,3.6),gu(0)+1),i.children.forEach((r,o)=>{r.rotation.y=(o?1:-1)*(0.05+0.32*s)})}}});var An=[{h:"Resistors on the 4 lights",t:Me(["Each light has a <b>long leg</b> (plus) and a <b>short leg</b> (minus).","2 white lights: solder a <b>330 ohm</b> resistor to the <b>short</b> leg.","2 red lights: solder a <b>330 ohm</b> resistor to the <b>long</b> leg.","Put heat shrink over every leg."])+Sn("Measure one resistor on 2000 ohm. It shows about 330.")+Be("Never connect a light without its resistor."),on:[...hi,"white","redl","r330"],far:1,view:wl,lab:[["2 white, front",-50,6,74],["2 red, back",50,6,74]],play:{d:2.6,f:(t)=>{for(let e of["white","redl"])si(Dt[e],40*(1-pe(t,e=="white"?0:0.3,e=="white"?0.9:1.2)));Dt.r330.visible=t>1.2,si(Dt.r330,25*(1-pe(t,1.2,2.2)))}}},{h:"Connect the white lights",t:Me(["Batteries out. Hole names are on the <b>top</b> side.","Join the 2 long legs with a wire, then go to hole <b>B4</b>, the 5V row.","Join the free ends of the 2 resistors, then go to hole <b>I5</b>.","Underneath, make a small solder bridge from this hole to the ESP32 leg beside it: <b>P5 to P6</b> in underside letters."])+On(os)+Sn("White lights need 5V to shine well. Pin 18 switches them."),on:[...hi,"white","redl","r330","bridges",...$e(os)],far:1,view:wl,lab:[["2 white, front",-50,6,80]],...Ei(os,{cap:[0,14,46]})},{h:"Connect the red lights",t:Me(["Join the 2 short legs with a wire, then go to hole <b>K2</b>, the GND row.","Join the free ends of the 2 resistors, then go to hole <b>J5</b>.","Underneath, bridge <b>O5 to O6</b> in underside letters."])+On(Pr)+Be("I5 and J5 are next to each other. Their bridges must not touch."),on:[...hi,"white","redl","r330","bridges",...$e(os),...$e(Pr)],far:1,view:wl,lab:[["2 red, back",50,6,80]],...Ei(Pr,{cap:[0,14,46]})},{h:"Add the battery check",t:Me(["2 resistors stand on the board, on the <b>top</b> side.","<b>33k</b>: from L4, the BAT row, to <b>L3</b>.","<b>10k</b>: from the same hole <b>L3</b> to L2, the GND row.","Underneath, one thin wire from the resistors to pin 34: <b>M3 to M16</b> in underside letters."])+Sn("Measure them before you solder: 33k shows about 33, and 10k shows about 10, on 200k.")+Be("Do not swap them. The other way around, pin 34 gets more than 6V and breaks."),on:[...hi,"rsense","w_n1"],lab:[["33k",Se(12)-7,13,Pe(15)],["10k",Se(12)+7,13,Pe(17)]],play:{d:3.2,f:(t)=>{Dt.rsense.children.forEach((e,n)=>{e.position.y=26*(1-pe(t,0.2+n*0.9,1.4+n*0.9))}),Dt.w_n1.visible=t>2.4}}},{h:"Test the battery check",t:Me(["ESP32 and drivers <b>out</b>. Batteries in, switch on.","Red tip on L3, black tip on the GND row, on 20 V."])+li([["L3, GND row","1.5 to 2.0"]])+Be("If it shows more than 3, switch off. The 2 resistors are swapped. Do not plug in the ESP32."),on:[...hi,"rsense","w_n1","probes"],lab:[],...Tb(Fb,{cap:[0,24,Pe(4)]})},{h:"Test the 2 white lights",t:Me(["Switch off. ESP32 still out.","Push a short jumper wire between socket hole <b>I6</b> and socket hole <b>B6</b>, which is GND.","Switch on. Both <b>white</b> lights turn on. Switch off.","Take the jumper wire out. The red lights get their test later, with the software."])+Be("Never leave this jumper wire in when you plug in the ESP32."),on:[...hi,"white","redl","r330","bridges","glow",...$e(os),...$e(Pr)],far:1,view:wl,lab:[["I6 to B6",Se(5),14,Pe(13)]],play:{d:2.4,f:(t)=>{Dt.glow.children.forEach((e,n)=>{e.visible=n<2&&t>1.2})}}},{h:"First charge",t:Me(["Switch <b>off</b>. Batteries in.","Plug your 5V 2A charger into the USB-C port of the <b>charging board</b>, not the ESP32.","One light on the charging board shows that it charges. The other one shows that it is full.","Your board is the 2A version, so a full charge takes about 3 hours. The board and the charger get warm.","Stay in the room for the first charge, and touch the batteries every 10 minutes."])+li([["B+, B-, when full","8.3 to 8.4"],["BM, B-, when full","4.1 to 4.2"]])+Be("Warm is fine. If a battery gets <b>hot</b>, pull out the charger. Never charge on a bed or near paper.")+Sn("All the wiring is done. The next part is the software and your Xbox controller."),on:[...Oe,"holder","cells","fuse","bms","switch","buck","charge","usb",...ci],far:1,view:ss,lab:[Fn("Switch off",-46,56,14),Fn("Charging board",-76,-72,4)],play:{d:2.4,f:(t)=>{Dt.usb.position.set(-97.5-40*(1-pe(t,0.3,1.5)),gt+3.2,-56)}}}],Co="Batteries, ESP32 and drivers <b>out</b>. Dial on <b>200 Ω</b>.",Ir=(t,e)=>t.findIndex((n)=>n.h.startsWith(e)),Dl={2:[],3:[],4:[]},$n=(t,...e)=>[[t,"g","ok"],...e.map(([n,i,s])=>[n,"r","bad",i,s])],we=(t,e,n,i,s,r)=>({a:[t,e],b:[n,i],q:s,more:r}),im=(t,e)=>Mo(`${t} and ${e} are joined. Do <b>not</b> put in the batteries. Look for solder or a loose wire between them, and send me a photo.`),sm=["A minus number","First check the tips: red on the first name, black on the second. If they are right, a battery is the <b>wrong way around</b>. Take both batteries out now."];{let t=(i)=>Ir(Il,"Measure "+i),e=Dl[2],n=(i,s,r,o,a,l)=>e.push({k:i,n:s,g:r,step:t(o),s:t(o),set:a,items:l});n("tips","The multimeter itself",Er,1,"Dial on <b>200 Ω</b>.",[we("Tip","red","Tip","touching each other",ai("The multimeter is not on 200 Ω, a wire is in the wrong hole, or its battery is empty.")),we("Tip","red","Tip","apart",Mo("The 2 tips still touch each other. Take them apart."))]),n("holder","Battery and charging wires",Er,2,Co+" Fuse in.",[we("Gold","holder, red wire end","B+","blue board",ai("Check the <b>fuse</b> first: a 5A fuse is inside and the cap is screwed in fully.","batt")),we("Spring","holder, red wire end","B-","blue board",ai("Solder the <b>black</b> wire of the holder again on B-.")),we("Gold","holder, other end","BM","blue board",ai("Solder the <b>white</b> wire again on the gold contact and on BM.")),we("BAT","charging board","P+","blue board",ai("Solder the red wire again on BAT and on P+.")),we("GND","charging board","P-","blue board",ai("Solder the black wire again on GND and on P-."))]),n("switch","Switch and 5V module",Er,3,Co,[we("P+","blue board","IN+","5V module",ai("One of the wires, or the switch, has no contact.","plus"),"Switch <b>on</b>."),we("P+","blue board","IN+","5V module",Mo("Press the other side of the switch and test again. Still a number? Then the 2 switch tabs touch each other."),"Switch <b>off</b>."),we("P-","blue board","IN-","5V module",ai("One of the black wires has no contact.","minus"))]),n("sbat","Battery side",pl,4,Co+" Switch <b>off</b>. The number may jump first, so wait 2 seconds.",[["B+","B-"],["BM","B-"],["B+","BM"],["P+","P-"]].map(([i,s])=>we(i,"blue board",s,"blue board",im(i,s)))),n("sboard","Rows of the solder board",pl,5,Co+" Turn the board over, X at the USB end. Wait 2 seconds each time.",[["K4","BAT","K2","GND"],["D4","5V","D2","GND"],["J4","BAT","F4","5V"],["E10","3V3","E2","GND"],["L4","BAT","H10","3V3"],["C4","5V","C10","3V3"]].map(([i,s,r,o])=>we(Ge(i),s+" row",Ge(r),o+" row",im(`The ${s} row`,`the ${o} row`)))),n("vbat","Batteries",Gs,6,"Only when every no-touch check was good. ESP32 and drivers <b>out</b>, switch <b>off</b>. Dial on <b>20 DCV</b>, then put in the batteries. The 2 tips must never touch each other.",[we("B+","blue board","B-","blue board",$n("6.4 to 8.4",["Lower than 6.4, or 0","A battery is empty, or it does not touch its contacts. Do not plug in the charger.","cell"],sm)),we("BM","blue board","B-","blue board",$n("3.2 to 4.2",["Lower than 3.2, or 0","The battery between B- and BM is empty, or it does not touch its contacts. Do not plug in the charger.","cell"],sm)),we("P+","blue board","P-","blue board",$n("6.4 to 8.4",["Lower, like 2.5","If B+ and BM were good, the blue board is asleep. The charger wakes it up.","wake"]))]),n("v5","5V module",Gs,7,"ESP32 and drivers <b>out</b>. Dial on <b>20 DCV</b>. Switch <b>on</b>.",[we("IN+","5V module","IN-","5V module",$n("6.4 to 8.4",["0, or much lower","Press the other side of the switch and test again. Still 0? Then a wire between P+ and IN+ has no contact. Take the batteries out first.","plus"],["A minus number","First check the tips. If they are right, IN+ and IN- are swapped. Switch off and tell me."])),we("OUT+","5V module","OUT-","5V module",$n("4.8 to 5.2",["Above 5.2","Switch off now. Do <b>not</b> plug in the ESP32. Tell me the number."],["Lower than 4.8, or 0","Switch off. IN and OUT may be swapped: read the names on the back of the module again. If they are right, tell me the number."]))]),n("vesp","ESP32 with battery power",Gs,8,"Switch off, push in the ESP32, <b>no USB cable</b>, then switch <b>on</b>. Dial on <b>20 DCV</b>.",[we("3V3","ESP32, front row","GND","ESP32, back row",$n("3.2 to 3.4",["Something else","Switch off and take the ESP32 out. Tell me the number."])),we("VIN","ESP32, back row","GND","ESP32, front row",$n("4.8 to 5.2",["Something else","Switch off and take the ESP32 out. Measure OUT+ and OUT- of the 5V module again."]))])}{let t=Dl[3],e=[...Oe,...Dr(4)],n=Ir(an,"Check all"),i=Ir(an,"Connect the motors"),s=Ir(an,"Plug in");for(let r of Qh)t.push(To(r,n,an.length,3)),an.push(wo(r,e));Yt("mstub",(r)=>Gi.motors.forEach(([,o,,a])=>[o,a].forEach((l,c)=>{let[h,d,u]=Bn(l,-2.6);V(r,new Ln(new Dn([[h,d,u],[h+5,d-2.4,u],[h+12,d-1,u*1.12],[h+34,d+3,u*1.5]].map(Lr)),30,0.85,8),lt(Pl[c?"black":"red"],0.45)),V(r,new Mn(1.1,12,8),bn,h,d,u)}))),t.push({k:"mtab",n:"Each motor alone",g:ml,step:Ir(an,"Prepare"),s:an.length,set:"Motor on the table, not connected to the board. Dial on <b>200 Ω</b>. The white shaft must stand still.",items:["Motor 1","Motor 2","Motor 3","Motor 4"].map((r)=>we("Tab 1",r+", red","Tab 2",r+", black",[["A number, 01.0 to 40.0","g","ok"],["Only a 1","r","bad","Turn the white shaft a little and test again. Still a 1? Solder the tab again. If it stays 1, the motor is bad."],["Below 01.0, like the tips together","r","bad","The 2 tabs are joined. A leg of the capacitor touches the silver metal or the other leg, or solder runs between the tabs. This can break the driver."]]))}),an.push({hide:1,h:"",t:"",on:["mbig","mbcap","mbred","mbblk","mbdot","dmm"],far:1,view:[134,92,9,-30],lab:[],...Fe([1,2,3,4].map((r)=>[...Ur.map(([o,a,l])=>[o,a+1,l]),"05.2",!0,["mbred","mbblk"],`motor ${r}, tab 1 and tab 2`,"01.0 to 40.0"]),{plain:1,spot:[-72,-9,12],scale:0.54,size:0.9,cap:[2,-9,38],good:[2,-9,46],rest:[[-46,-4,20],[-46,-4,28]],before:()=>{for(let r of["mbig","mbcap","mbred","mbblk"])Dt[r].position.set(0,0,0);Bs("mbdot").forEach((r)=>{r.visible=!0})}})}),t.push({...To(ol,i,an.length,0,Co+" Turn the board over. The wheels must stand still."),items:ol.p.map(([r,o,a,l])=>we(Ge(r),o,Ge(a),l,[["A number, 01.0 to 40.0","g","ok"],["Only a 1","r","bad",`Turn this wheel a little and test again. Still a 1? A wire is loose at <b>${Ge(r)}</b>, at <b>${Ge(a)}</b>, or on the motor tabs. Solder it again.`],["Below 01.0, like the tips together","r","bad",`<b>${Ge(r)}</b> and <b>${Ge(a)}</b> touch each other, or the 2 motor tabs do. Look for solder or a loose strand. This can break the driver.`]]))}),an.push(wo(ol,[...e,"mstub"],{read:"05.2",good:"01.0 to 40.0"})),t.push(To(tu,i,an.length)),an.push(wo(tu,[...e,"mstub"])),t.push({k:"von",n:"Everything plugged in",g:Gs,step:s,s:an.length,set:"ESP32 and both drivers in, wheels in the air, <b>no USB cable</b>. Dial on <b>20 DCV</b>. Switch <b>on</b>.",items:[we("3V3","ESP32, front row","GND","ESP32, back row",$n("3.2 to 3.4",["Something else","Switch off at once. Take both drivers out and measure again. Tell me both numbers."])),we("VIN","ESP32, back row","GND","ESP32, front row",$n("4.8 to 5.2",["Something else","Switch off at once. Take both drivers out and measure again. Tell me both numbers."]))]}),an.push({hide:1,h:"",t:"",on:[...e,...on,...ci,"cells","esp","drv","led","dmm"],far:1,view:[164,96,6,-20],lab:[],...Fe([[as(0,wi),as(1,zi),"3.30",!0,[],"3V3 and GND","3.2 to 3.4 V"],[as(0,zi),as(1,wi),"5.02",!0,[],"VIN and GND","4.8 to 5.2 V"]],{to:Un,plain:1,spot:[-74,-9,2],size:1,cap:[0,14,-40],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],before:()=>{si(Dt.esp,0),Bs("drv").forEach((r)=>si(r,12.5)),Dt.led.visible=!0,cs(!0)}})})}{let t=Dl[4],e=(l)=>Ir(An,l),n=[222,140,14,-28],i={spot:[-108,-9,26],cap:[0,24,-46],good:[0,24,-36],plain:1};Yt("rlegs",(l)=>{for(let c of[...Xe.w.map((h)=>h+8),...Xe.r.map((h)=>h-8)])V(l,Vt(0.35,13),_e,c,gt+3,62).rotation.z=Lt/2}),Yt("rloose",(l)=>[[-20,om],[20,am]].forEach(([c,h])=>{El(l,c,gt+3,48,h).rotation.z=Lt/2,V(l,Vt(0.35,24),_e,c,gt+3,48).rotation.z=Lt/2}));let s=(l,c)=>[[l-c,gt+3.4,62],[l+c,gt+3.4,62]],r=(l,c)=>[[l,"g","ok"],["Only a 1","r","bad","The tips do not touch bare metal, or the dial is on the wrong number. Press harder and check the dial. Still a 1? Use a new resistor."],["Another number","r","bad",c]];t.push({k:"r330",n:"The 4 light resistors",g:ml,step:e("Resistors"),s:An.length,set:"Lights not connected yet. Dial on <b>2000</b> in the Ω part.",items:["White light 1","White light 2","Red light 1","Red light 2"].map((l)=>we("Leg 1",l+", resistor","Leg 2","same resistor",r("310 to 350","This is not a 330 ohm resistor. Do not use it. Take the right one and measure it first.")))}),An.push({hide:1,h:"",t:"",on:[...hi,"white","redl","r330","rlegs","dmm"],far:1,view:n,lab:[],...Fe([...Xe.w.map((l)=>l+8),...Xe.r.map((l)=>l-8)].map((l,c)=>[...s(l,5),"330",!0,[],["white light 1","white light 2","red light 1","red light 2"][c],"310 to 350"]),{...i,to:11})});let o=[...hi,"white","redl","r330","bridges"],a=(l,c,h,d,u)=>{t.push({k:l,n:c,g:Er,step:d,s:An.length,set:lu+" Board with the letters up.",items:h.map((m)=>{let[_,b]=[Jn[m].from,Jn[m].to].map((p)=>p.includes(", ")?[p.split(", ")[0],p.split(", ").slice(1).join(", ")]:[p,"solder board"]);return we(_[0],_[1],b[0],b[1],ai("This wire has no contact. Solder it again at both ends."))})}),An.push({hide:1,h:"",t:"",on:[...o,...u,"dmm"],far:1,view:n,lab:[],...Fe(h.map((m)=>[Jn[m].a,Jn[m].b,"00.4",!0,["w_"+m],`${Jn[m].from} to ${Jn[m].to}`]),i)})};a("white","White light wires",os,e("Connect the white"),$e(os)),a("red","Red light wires",Pr,e("Connect the red"),[...$e(os),...$e(Pr)]);for(let l of[Pp,Ip])t.push(To(l,e("Connect the red"),An.length)),An.push(wo(l,[...hi,"bridges"]));t.push({k:"rsense",n:"The 33k and the 10k",g:ml,step:e("Add the battery"),s:An.length,set:"Measure them <b>before</b> you solder them in. Dial on <b>200k</b> in the Ω part.",items:[we("Leg 1","33k resistor","Leg 2","same resistor",r("31 to 35","This is not the 33k. About 10 means that you hold the 10k. Do not mix them.")),we("Leg 1","10k resistor","Leg 2","same resistor",r("09 to 11","This is not the 10k. About 33 means that you hold the 33k. Do not mix them."))]}),An.push({hide:1,h:"",t:"",on:[...hi,"rloose","dmm"],far:1,view:n,lab:[["33k",-20,2,58],["10k",20,2,58]],...Fe([[-20,"33.0","33k resistor","31 to 35"],[20,"10.0","10k resistor","09 to 11"]].map(([l,c,h,d])=>[[l-9,gt+3.4,48],[l+9,gt+3.4,48],c,!0,[],h,d]),{...i,to:13})}),t.push({k:"v34",n:"Battery check, pin 34",g:Gs,step:e("Test the battery"),s:An.length,set:"ESP32 and drivers <b>out</b>. Batteries in, switch <b>on</b>. Dial on <b>20 DCV</b>.",items:[we("L3","the 2 resistors, top side","F2","GND row, top side",$n("1.45 to 2.0",["Above 2.0","Switch off. The 33k and the 10k may be swapped. Do <b>not</b> plug in the ESP32."],["Lower, or 0","Is the switch on? Then one leg of the 33k, at L4 or L3, has no contact. Switch off and solder it again."]))]}),An.push({hide:1,h:"",t:"",on:[...hi,"rsense","dmm"],far:1,view:[134,92,5,-20],lab:[],...Fe([[Al("L3"),Al("F2"),"1.77",!0,[],"L3 and the GND row","1.45 to 2.0 V"]],{plain:1,to:Un,spot:[-64,-9,6],scale:0.54,size:0.9,cap:[14,14,-40],good:[14,14,-32],rest:[[-40,-6,12],[-40,-6,20]],before:()=>Dt.rsense.children.forEach((l)=>si(l,0))})}),t.push({k:"full",n:"Fully charged batteries",g:Gs,step:e("First charge"),s:An.length,set:"Charger out, switch <b>off</b>. Dial on <b>20 DCV</b>.",items:[we("B+","blue board","B-","blue board",$n("8.2 to 8.4",["Lower than 8.2","Not full yet. Plug the charger in again, stay beside it, and measure in 30 minutes."],["Above 8.5","Take both batteries out and do not charge again. Tell me the number."])),we("BM","blue board","B-","blue board",$n("4.1 to 4.2",["Lower than 4.1","If B+ is full but BM is not, the 2 batteries are not equal. Tell me both numbers."],["Above 4.25","Take both batteries out and do not charge again. Tell me the number."]))]}),An.push({hide:1,h:"",t:"",on:[...Oe,...on,...ci,"cells","dmm"],far:1,view:Tl,lab:[],...Fe([[oe("bms",Qt,"bp"),oe("bms",Qt,"bm"),"8.35",!0,[],"B+ and B-","8.2 to 8.4 V"],[oe("bms",Qt,"mid"),oe("bms",Qt,"bm"),"4.17",!0,[],"BM and B-","4.1 to 4.2 V"]],{plain:1,to:Un,cap:[-112,24,-76],before:()=>{cs(!1),Rl()}})})}var _u=document.body.dataset.part,mm={2:Il,3:an,4:An}[_u];Dt.usb.scale.setScalar(0.95);var Bb=Jh({G:jh,P:Dt,loose:{},tags:[],STEPS:mm,area:210,matSize:[460,260],onPlay:(t,e)=>dispatchEvent(new CustomEvent("guide",{detail:[t,e]}))});window.B1=Object.assign(Dp(Bb),{X:mm.filter((t)=>!t.hide).map((t)=>[t.h,t.t]),fault:Op,LEAD:oi,DM:ri,SCENE:{cut:_u==3?Ob:0},CHECKS:Dl[_u]});})();
