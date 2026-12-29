(()=>{var _d="188",rs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},os={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xd=0,fc=1,bd=2;var co=1,_a=2,_r=3,xr=0,Tn=1,si=2,Ds=0,ho=1,pc=2,mc=3,gc=4,vd=5;var br=100,yd=101,Sd=102,Md=103,wd=104,Td=200,Ed=201,Ad=202,Rd=203,Cd=204,Pd=205,Id=206,Dd=207,Nd=208,Ld=209,Ud=210,Fd=211,Od=212,Bd=213,kd=214,zd=0,Gd=1,Vd=2,_c=3,Hd=4,Wd=5,Xd=6,qd=7,Yd=0,$d=1,Zd=2,Ii=0,xc=1,bc=2,vc=3,uo=4,yc=5,Sc=6,Mc=7;var Ns=301,as=302,fo=303,po=304,Jd=1000,xa=1001,Kd=1002,$n=1003,ba=1004;var wc=1005;var ri=1006,jd=1007;var vr=1008;var _i=1009,Qd=1010,tf=1011,mo=1012,Tc=1013,ls=1014,Di=1015,Ni=1016,Ec=1017,Ac=1018,Ls=1020,ef=35902,nf=35899,sf=1021,rf=1022,Ji=1023,Us=1026,Ki=1027,of=1028,Rc=1029,Fs=1030,Cc=1031;var Pc=1033,va=33776,ya=33777,Sa=33778,Ma=33779,Ic=35840,Dc=35841,Nc=35842,Lc=35843,Uc=36196,Fc=37492,Oc=37496,Bc=37488,kc=37489,wa=37490,zc=37491,Gc=37808,Vc=37809,Hc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,$c=37815,Zc=37816,Jc=37817,Kc=37818,jc=37819,Qc=37820,th=37821,eh=36492,nh=36494,ih=36495,sh=36283,rh=36284,Ta=36285,oh=36286;var ah=0,af=1,Os="",Ea="srgb",lh="srgb-linear",ch="linear",ke="srgb";var lf=512,cf=513,hf=514,hh=515,uf=516,df=517,uh=518,dh=519;var fh="300 es",ph=2000;function Cm(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var Pm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Pm.Float16Array=Float16Array;function Im(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function so(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function ff(){let t=so("canvas");return t.style.display="block",t}var Fu={},pr=null;function mh(...t){let e="THREE."+t.shift();if(pr)pr("log",e,...t);else console.log(e,...t)}function pf(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function te(...t){t=pf(t);let e="THREE."+t.shift();if(pr)pr("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Qt(...t){t=pf(t);let e="THREE."+t.shift();if(pr)pr("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function Ri(...t){let e=t.join(" ");if(e in Fu)return;Fu[e]=!0,te(...t)}function mf(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var gf={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Li{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ou=1234567,to=Math.PI/180,mr=180/Math.PI;function Bs(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[t&255]+Sn[t>>8&255]+Sn[t>>16&255]+Sn[t>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[n&63|128]+Sn[n>>8&255]+"-"+Sn[n>>16&255]+Sn[n>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function ce(t,e,n){return Math.max(e,Math.min(n,t))}function gh(t,e){return(t%e+e)%e}function Dm(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function Nm(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function eo(t,e,n){return(1-n)*t+n*e}function Lm(t,e,n,i){return eo(t,e,1-Math.exp(-n*i))}function Um(t,e=1){return e-Math.abs(gh(t,e*2)-e)}function Fm(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function Om(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function Bm(t,e){return t+Math.floor(Math.random()*(e-t+1))}function km(t,e){return t+Math.random()*(e-t)}function zm(t){return t*(0.5-Math.random())}function Gm(t){if(t!==void 0)Ou=t;let e=Ou+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vm(t){return t*to}function Hm(t){return t*mr}function Wm(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function Xm(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function go(t){return Math.pow(2,Math.floor(Math.log2(t)))}function qm(t,e,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),p=r((i-e)/2),_=o((i-e)/2);switch(s){case"XYX":t.set(a*u,l*h,l*d,a*c);break;case"YZY":t.set(l*d,a*u,l*h,a*c);break;case"ZXZ":t.set(l*h,l*d,a*u,a*c);break;case"XZX":t.set(a*u,l*_,l*p,a*c);break;case"YXY":t.set(l*p,a*u,l*_,a*c);break;case"ZYZ":t.set(l*_,l*p,a*u,a*c);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _h(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _f(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=_h(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function xf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=_h(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var xh={DEG2RAD:to,RAD2DEG:mr,generateUUID:Bs,clamp:ce,euclideanModulo:gh,mapLinear:Dm,inverseLerp:Nm,lerp:eo,damp:Lm,pingpong:Um,smoothstep:Fm,smootherstep:Om,randInt:Bm,randFloat:km,randFloatSpread:zm,seededRandom:Gm,degToRad:Vm,radToDeg:Hm,isPowerOfTwo:Wm,ceilPowerOfTwo:Xm,floorPowerOfTwo:go,setQuaternionFromProperEuler:qm,normalize:xf,denormalize:_f};class lt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Dn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],h=s[r+0],d=s[r+1],p=s[r+2],_=s[r+3];if(u!==_||a!==h||l!==d||c!==p){let b=a*h+l*d+c*p+u*_;if(b<0)h=-h,d=-d,p=-p,_=-_,b=-b;let m=1-o;if(b<0.9995){let g=Math.acos(b),w=Math.sin(g);m=Math.sin(m*g)/w,o=Math.sin(o*g)/w,a=a*m+h*o,l=l*m+d*o,c=c*m+p*o,u=u*m+_*o}else{a=a*m+h*o,l=l*m+d*o,c=c*m+p*o,u=u*m+_*o;let g=1/Math.sqrt(a*a+l*l+c*c+u*u);a*=g,l*=g,c*=g,u*=g}}t[e]=a,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],u=s[r],h=s[r+1],d=s[r+2],p=s[r+3];return t[e]=o*p+c*u+a*d-l*h,t[e+1]=a*p+c*h+l*u-o*d,t[e+2]=l*p+c*d+o*h-a*u,t[e+3]=c*p-o*u-a*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),u=o(s/2),h=a(n/2),d=a(i/2),p=a(s/2);switch(r){case"XYZ":this._x=h*c*u+l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u-h*d*p;break;case"YXZ":this._x=h*c*u+l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u+h*d*p;break;case"ZXY":this._x=h*c*u-l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u-h*d*p;break;case"ZYX":this._x=h*c*u-l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u+h*d*p;break;case"YZX":this._x=h*c*u+l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u-h*d*p;break;case"XZY":this._x=h*c*u-l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u+h*d*p;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10],h=n+o+u;if(h>0){let d=0.5/Math.sqrt(h+1);this._w=0.25/d,this._x=(c-a)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(c-a)/d,this._x=0.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-l)/d,this._x=(i+r)/d,this._y=0.25*d,this._z=(a+c)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(a+c)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:o,_y:a,_z:l,_w:c}=e;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,o=this.dot(t);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-e;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,e=Math.sin(e*l)/c,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=t,l=2*(r*i-o*n),c=2*(o*e-s*i),u=2*(s*n-r*e);return this.x=e+a*l+r*u-o*c,this.y=n+a*c+o*l-s*u,this.z=i+a*u+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:o,z:a}=e;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zl.copy(this).projectOnVector(t),this.sub(zl)}reflect(t){return this.sub(zl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var zl=new P,Bu=new Dn;class re{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l)}set(t,e,n,i,s,r,o,a,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],u=n[7],h=n[2],d=n[5],p=n[8],_=i[0],b=i[3],m=i[6],g=i[1],w=i[4],M=i[7],S=i[2],E=i[5],T=i[8];return s[0]=r*_+o*g+a*S,s[3]=r*b+o*w+a*E,s[6]=r*m+o*M+a*T,s[1]=l*_+c*g+u*S,s[4]=l*b+c*w+u*E,s[7]=l*m+c*M+u*T,s[2]=h*_+d*g+p*S,s[5]=h*b+d*w+p*E,s[8]=h*m+d*M+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],u=c*r-o*l,h=o*a-c*s,d=l*s-r*a,p=e*u+n*h+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(i*l-c*n)*_,t[2]=(o*n-i*r)*_,t[3]=h*_,t[4]=(c*e-i*a)*_,t[5]=(i*s-o*e)*_,t[6]=d*_,t[7]=(n*a-l*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+t,-i*l,i*a,-i*(-l*r+a*o)+o+e,0,0,1),this}scale(t,e){return Ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gl.makeScale(t,e)),this}rotate(t){return Ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gl.makeRotation(-t)),this}translate(t,e){return Ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gl.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Gl=new re,ku=new re().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),zu=new re().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Ym(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:ku,fromXYZ:zu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:ku,fromXYZ:zu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var be=Ym();function Zi(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function fr(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Qs;class bh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Qs===void 0)Qs=so("canvas");Qs.width=t.width,Qs.height=t.height;let i=Qs.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=Qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=so("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Zi(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Zi(e[n]/255)*255);else e[n]=Zi(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var $m=0;class _o{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(Vl(i[r].image));else s.push(Vl(i[r]))}else s=Vl(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function Vl(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return bh.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return te("Texture: Unable to serialize Texture."),{}}var Zm=0,Hl=new P;class xn extends Li{constructor(t=xn.DEFAULT_IMAGE,e=xn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=xn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Bs(),this.name="",this.source=new _o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hl).x}get height(){return this.source.getSize(Hl).y}get depth(){return this.source.getSize(Hl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=300;xn.DEFAULT_ANISOTROPY=1;class He{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,o=0.1,a=t.elements,l=a[0],c=a[4],u=a[8],h=a[1],d=a[5],p=a[9],_=a[2],b=a[6],m=a[10];if(Math.abs(c-h)<0.01&&Math.abs(u-_)<0.01&&Math.abs(p-b)<0.01){if(Math.abs(c+h)<0.1&&Math.abs(u+_)<0.1&&Math.abs(p+b)<0.1&&Math.abs(l+d+m-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,M=(d+1)/2,S=(m+1)/2,E=(c+h)/4,T=(u+_)/4,f=(p+b)/4;if(w>M&&w>S)if(w<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(w),i=E/n,s=T/n;else if(M>S)if(M<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(M),n=E/i,s=f/i;else if(S<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(S),n=T/s,i=f/s;return this.set(n,i,s,e),this}let g=Math.sqrt((b-p)*(b-p)+(u-_)*(u-_)+(h-c)*(h-c));if(Math.abs(g)<0.001)g=1;return this.x=(b-p)/g,this.y=(u-_)/g,this.z=(h-c)/g,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vh extends Li{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new xn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=t,a.height=e,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new _o(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oi extends vh{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class Aa extends xn{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yh extends xn{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ue{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,o,a,l,c,u,h,d,p,_,b){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l,c,u,h,d,p,_,b)}set(t,e,n,i,s,r,o,a,l,c,u,h,d,p,_,b){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=o,m[13]=a,m[2]=l,m[6]=c,m[10]=u,m[14]=h,m[3]=d,m[7]=p,m[11]=_,m[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ue().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/tr.setFromMatrixColumn(t,0).length(),s=1/tr.setFromMatrixColumn(t,1).length(),r=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let h=r*c,d=r*u,p=o*c,_=o*u;e[0]=a*c,e[4]=-a*u,e[8]=l,e[1]=d+p*l,e[5]=h-_*l,e[9]=-o*a,e[2]=_-h*l,e[6]=p+d*l,e[10]=r*a}else if(t.order==="YXZ"){let h=a*c,d=a*u,p=l*c,_=l*u;e[0]=h+_*o,e[4]=p*o-d,e[8]=r*l,e[1]=r*u,e[5]=r*c,e[9]=-o,e[2]=d*o-p,e[6]=_+h*o,e[10]=r*a}else if(t.order==="ZXY"){let h=a*c,d=a*u,p=l*c,_=l*u;e[0]=h-_*o,e[4]=-r*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=r*c,e[9]=_-h*o,e[2]=-r*l,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let h=r*c,d=r*u,p=o*c,_=o*u;e[0]=a*c,e[4]=p*l-d,e[8]=h*l+_,e[1]=a*u,e[5]=_*l+h,e[9]=d*l-p,e[2]=-l,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let h=r*a,d=r*l,p=o*a,_=o*l;e[0]=a*c,e[4]=_-h*u,e[8]=p*u+d,e[1]=u,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=d*u+p,e[10]=h-_*u}else if(t.order==="XZY"){let h=r*a,d=r*l,p=o*a,_=o*l;e[0]=a*c,e[4]=-u,e[8]=l*c,e[1]=h*u+_,e[5]=r*c,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*c,e[10]=_*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jm,t,Km)}lookAt(t,e,n){let i=this.elements;if(qn.subVectors(t,e),qn.lengthSq()===0)qn.z=1;if(qn.normalize(),es.crossVectors(n,qn),es.lengthSq()===0){if(Math.abs(n.z)===1)qn.x+=0.0001;else qn.z+=0.0001;qn.normalize(),es.crossVectors(n,qn)}return es.normalize(),Go.crossVectors(qn,es),i[0]=es.x,i[4]=Go.x,i[8]=qn.x,i[1]=es.y,i[5]=Go.y,i[9]=qn.y,i[2]=es.z,i[6]=Go.z,i[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],u=n[5],h=n[9],d=n[13],p=n[2],_=n[6],b=n[10],m=n[14],g=n[3],w=n[7],M=n[11],S=n[15],E=i[0],T=i[4],f=i[8],v=i[12],R=i[1],D=i[5],I=i[9],k=i[13],U=i[2],F=i[6],W=i[10],K=i[14],O=i[3],q=i[7],V=i[11],Z=i[15];return s[0]=r*E+o*R+a*U+l*O,s[4]=r*T+o*D+a*F+l*q,s[8]=r*f+o*I+a*W+l*V,s[12]=r*v+o*k+a*K+l*Z,s[1]=c*E+u*R+h*U+d*O,s[5]=c*T+u*D+h*F+d*q,s[9]=c*f+u*I+h*W+d*V,s[13]=c*v+u*k+h*K+d*Z,s[2]=p*E+_*R+b*U+m*O,s[6]=p*T+_*D+b*F+m*q,s[10]=p*f+_*I+b*W+m*V,s[14]=p*v+_*k+b*K+m*Z,s[3]=g*E+w*R+M*U+S*O,s[7]=g*T+w*D+M*F+S*q,s[11]=g*f+w*I+M*W+S*V,s[15]=g*v+w*k+M*K+S*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],l=t[13],c=t[2],u=t[6],h=t[10],d=t[14],p=t[3],_=t[7],b=t[11],m=t[15],g=a*d-l*h,w=o*d-l*u,M=o*h-a*u,S=r*d-l*c,E=r*h-a*c,T=r*u-o*c;return e*(_*g-b*w+m*M)-n*(p*g-b*S+m*E)+i*(p*w-_*S+m*T)-s*(p*M-_*E+b*T)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],a=t[2],l=t[6],c=t[10];return e*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],u=t[9],h=t[10],d=t[11],p=t[12],_=t[13],b=t[14],m=t[15],g=e*o-n*r,w=e*a-i*r,M=e*l-s*r,S=n*a-i*o,E=n*l-s*o,T=i*l-s*a,f=c*_-u*p,v=c*b-h*p,R=c*m-d*p,D=u*b-h*_,I=u*m-d*_,k=h*m-d*b,U=g*k-w*I+M*D+S*R-E*v+T*f;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/U;return t[0]=(o*k-a*I+l*D)*F,t[1]=(i*I-n*k-s*D)*F,t[2]=(_*T-b*E+m*S)*F,t[3]=(h*E-u*T-d*S)*F,t[4]=(a*R-r*k-l*v)*F,t[5]=(e*k-i*R+s*v)*F,t[6]=(b*M-p*T-m*w)*F,t[7]=(c*T-h*M+d*w)*F,t[8]=(r*I-o*R+l*f)*F,t[9]=(n*R-e*I-s*f)*F,t[10]=(p*E-_*M+m*g)*F,t[11]=(u*M-c*E-d*g)*F,t[12]=(o*v-r*D-a*f)*F,t[13]=(e*D-n*v+i*f)*F,t[14]=(_*w-p*S-b*g)*F,t[15]=(c*S-u*w+h*g)*F,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:o,z:a}=t,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=e,l=s+s,c=r+r,u=o+o,h=s*l,d=s*c,p=s*u,_=r*c,b=r*u,m=o*u,g=a*l,w=a*c,M=a*u,{x:S,y:E,z:T}=n;return i[0]=(1-(_+m))*S,i[1]=(d+M)*S,i[2]=(p-w)*S,i[3]=0,i[4]=(d-M)*E,i[5]=(1-(h+m))*E,i[6]=(b+g)*E,i[7]=0,i[8]=(p+w)*T,i[9]=(b-g)*T,i[10]=(1-(h+_))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=tr.set(i[0],i[1],i[2]).length(),o=tr.set(i[4],i[5],i[6]).length(),a=tr.set(i[8],i[9],i[10]).length();if(s<0)r=-r;fi.copy(this);let l=1/r,c=1/o,u=1/a;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=c,fi.elements[5]*=c,fi.elements[6]*=c,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,e.setFromRotationMatrix(fi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(e-t),u=2*s/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i),p,_;if(a)p=s/(r-s),_=r*s/(r-s);else if(o===2000)p=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===2001)p=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(e-t),u=2/(n-i),h=-(e+t)/(e-t),d=-(n+i)/(n-i),p,_;if(a)p=1/(r-s),_=r/(r-s);else if(o===2000)p=-2/(r-s),_=-(r+s)/(r-s);else if(o===2001)p=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var tr=new P,fi=new Ue,Jm=new P(0,0,0),Km=new P(1,1,1),es=new P,Go=new P,qn=new P,Gu=new Ue,Vu=new Dn;class Pi{constructor(t=0,e=0,n=0,i=Pi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],u=i[2],h=i[6],d=i[10];switch(e){case"XYZ":if(this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(h,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ce(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,d),this._z=Math.atan2(a,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ce(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(h,d),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ce(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(o,d);break;case"XZY":if(this._z=Math.asin(-ce(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(h,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return Gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pi.DEFAULT_ORDER="XYZ";class Ra{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var jm=0,Hu=new P,er=new Dn,Hi=new Ue,Vo=new P,Yr=new P,Qm=new P,tg=new Dn,Wu=new P(1,0,0),Xu=new P(0,1,0),qu=new P(0,0,1),Yu={type:"added"},eg={type:"removed"},nr={type:"childadded",child:null},Wl={type:"childremoved",child:null},Xl=!0,ql=!0;class In extends Li{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();let t=new P,e=new Pi,n=new Dn,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new re}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=Xl,this.matrixWorldAutoUpdate=ql,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(Wu,t)}rotateY(t){return this.rotateOnAxis(Xu,t)}rotateZ(t){return this.rotateOnAxis(qu,t)}translateOnAxis(t,e){return Hu.copy(t).applyQuaternion(this.quaternion),this.position.add(Hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wu,t)}translateY(t){return this.translateOnAxis(Xu,t)}translateZ(t){return this.translateOnAxis(qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Vo.copy(t);else Vo.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Hi.lookAt(Yr,Vo,this.up);else Hi.lookAt(Vo,Yr,this.up);if(this.quaternion.setFromRotationMatrix(Hi),i)Hi.extractRotation(i.matrixWorld),er.setFromRotationMatrix(Hi),this.quaternion.premultiply(er.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Qt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yu),nr.child=t,this.dispatchEvent(nr),nr.child=null;else Qt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(eg),Wl.child=t,this.dispatchEvent(Wl),Wl.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld);return t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yu),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,t,Qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,tg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(t);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let u=a[l];s(t.shapes,u)}else s(t.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),l=r(t.textures),c=r(t.images),u=r(t.shapes),h=r(t.skeletons),d=r(t.animations),p=r(t.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(h.length>0)n.skeletons=h;if(d.length>0)n.animations=d;if(p.length>0)n.nodes=p}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ql}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ql=t}}In.DEFAULT_UP=new P(0,1,0);class me extends In{constructor(){super();this.isGroup=!0,this.type="Group"}}var ng={type:"move"};class xo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let _ of t.hand.values()){let b=e.getJointPose(_,n),m=this._getHandJoint(l,_);if(b!==null)m.matrix.fromArray(b.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=b.radius;m.visible=b!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=0.02,p=0.005;if(l.inputState.pinching&&h>d+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&h<=d-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(a!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(o!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(ng)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},ws={h:0,s:0,l:0};function Yl(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class ue{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=be.workingColorSpace){if(t=gh(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Yl(r,s,t+0.3333333333333333),this.g=Yl(r,s,t),this.b=Yl(r,s,t-0.3333333333333333)}return be.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)te("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=bf[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else te("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return be.workingToColorSpace(Mn.copy(this),t),Math.round(ce(Mn.r*255,0,255))*65536+Math.round(ce(Mn.g*255,0,255))*256+Math.round(ce(Mn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(Mn.copy(this),e);let{r:n,g:i,b:s}=Mn,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let u=r-o;switch(l=c<=0.5?u/(r+o):u/(2-r-o),r){case n:a=(i-s)/u+(i<s?6:0);break;case i:a=(s-n)/u+2;break;case s:a=(n-i)/u+4;break}a/=6}return t.h=a,t.s=l,t.l=c,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t="srgb"){be.workingToColorSpace(Mn.copy(this),t);let{r:e,g:n,b:i}=Mn;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(pi),t.getHSL(ws),pi.s===0)pi.h=ws.h;if(ws.s===0)ws.h=pi.h;let n=eo(pi.h,ws.h,e),i=eo(pi.s,ws.s,e),s=eo(pi.l,ws.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Mn=new ue;ue.NAMES=bf;class yr extends In{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var mi=new P,Wi=new P,$l=new P,Xi=new P,ir=new P,sr=new P,$u=new P,Zl=new P,Jl=new P,Kl=new P,jl=new He,Ql=new He,tc=new He;class $i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),mi.subVectors(t,e),i.cross(mi);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){mi.subVectors(i,e),Wi.subVectors(n,e),$l.subVectors(t,e);let r=mi.dot(mi),o=mi.dot(Wi),a=mi.dot($l),l=Wi.dot(Wi),c=Wi.dot($l),u=r*l-o*o;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(l*a-o*c)*h,p=(r*c-o*a)*h;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Xi)===null)return!1;return Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,i,s,r,o,a){if(this.getBarycoord(t,e,n,i,Xi)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Xi.x),a.addScaledVector(r,Xi.y),a.addScaledVector(o,Xi.z),a}static getInterpolatedAttribute(t,e,n,i,s,r){return jl.setScalar(0),Ql.setScalar(0),tc.setScalar(0),jl.fromBufferAttribute(t,e),Ql.fromBufferAttribute(t,n),tc.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(jl,s.x),r.addScaledVector(Ql,s.y),r.addScaledVector(tc,s.z),r}static isFrontFacing(t,e,n,i){return mi.subVectors(n,e),Wi.subVectors(t,e),mi.cross(Wi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),mi.cross(Wi).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return $i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return $i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return $i.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return $i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return $i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;ir.subVectors(i,n),sr.subVectors(s,n),Zl.subVectors(t,n);let a=ir.dot(Zl),l=sr.dot(Zl);if(a<=0&&l<=0)return e.copy(n);Jl.subVectors(t,i);let c=ir.dot(Jl),u=sr.dot(Jl);if(c>=0&&u<=c)return e.copy(i);let h=a*u-c*l;if(h<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),e.copy(n).addScaledVector(ir,r);Kl.subVectors(t,s);let d=ir.dot(Kl),p=sr.dot(Kl);if(p>=0&&d<=p)return e.copy(s);let _=d*l-a*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(sr,o);let b=c*p-d*u;if(b<=0&&u-c>=0&&d-p>=0)return $u.subVectors(s,i),o=(u-c)/(u-c+(d-p)),e.copy(i).addScaledVector($u,o);let m=1/(b+_+h);return r=_*m,o=h*m,e.copy(n).addScaledVector(ir,r).addScaledVector(sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ji{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gi.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(t.isMesh===!0)t.getVertexPosition(r,gi);else gi.fromBufferAttribute(s,r);gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Ho.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Ho.copy(n.boundingBox)}Ho.applyMatrix4(t.matrixWorld),this.union(Ho)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter($r),Wo.subVectors(this.max,$r),rr.subVectors(t.a,$r),or.subVectors(t.b,$r),ar.subVectors(t.c,$r),!ec(ig,rr,or,ar,Wo))return!1;ns.subVectors(or,rr),is.subVectors(ar,or),Ts.subVectors(rr,ar);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Ts.z,Ts.y,ns.z,0,-ns.x,is.z,0,-is.x,Ts.z,0,-Ts.x,-ns.y,ns.x,0,-is.y,is.x,0,-Ts.y,Ts.x,0];if(!ec(e,rr,or,ar,Wo))return!1;return Xo.crossVectors(ns,is),e=[Xo.x,Xo.y,Xo.z],ec(e,rr,or,ar,Wo)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(gi).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var qi=[new P,new P,new P,new P,new P,new P,new P,new P],gi=new P,Ho=new ji,rr=new P,or=new P,ar=new P,ns=new P,is=new P,Ts=new P,$r=new P,Wo=new P,Xo=new P,Es=new P,ig=[1,0,0,0,1,0,0,0,1];function ec(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){Es.fromArray(t,r);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=e.dot(Es),c=n.dot(Es),u=i.dot(Es);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var on=new P,qo=new lt,sg=0;class Ci extends Li{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?_h(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_f(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xf(t,this.array)}}class Ca extends Ci{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Pa extends Ci{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Fe extends Ci{constructor(t,e,n){super(new Float32Array(t),e,n)}}var rg=new ji,Zr=new P,nc=new P;class ks{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else rg.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(Zr,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(nc)),this.expandByPoint(Zr.copy(t.center).sub(nc));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var og=0,ni=new Ue,ic=new In,lr=new P,Yn=new ji,Jr=new ji,Ei=new P,Yo=new P,$o=new P;class Nn extends Li{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Cm(t))?Pa:Ca)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new re().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,n){return ni.makeTranslation(t,e,n),this.applyMatrix4(ni),this}scale(t,e,n){return ni.makeScale(t,e,n),this.applyMatrix4(ni),this}lookAt(t){return ic.lookAt(t),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Fe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new ji;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Yn.setFromBufferAttribute(s),this.morphTargetsRelative)Yo.addVectors(this.boundingBox.min,Yn.min),$o.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Yo),this.boundingBox.expandByPoint($o);else this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new ks;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];if(Jr.setFromBufferAttribute(o),this.morphTargetsRelative)Yo.addVectors(Yn.min,Jr.min),$o.addVectors(Yn.max,Jr.max),Yn.expandByPoint(Yo),Yn.expandByPoint($o);else Yn.expandByPoint(Jr.min),Yn.expandByPoint(Jr.max)}Yn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Ei.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ei));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(Ei.fromBufferAttribute(o,l),a)lr.fromBufferAttribute(t,l),Ei.add(lr);i=Math.max(i,n.distanceToSquared(Ei))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Ci(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let v=0;v<n.count;v++)o[v]=new P,a[v]=new P;let c=new P,u=new P,h=new P,d=new lt,p=new lt,_=new lt,b=new P,m=new P;function g(v,R,D){l[v]=l[R]=l[D]=1,c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,D),d.fromBufferAttribute(s,v),p.fromBufferAttribute(s,R),_.fromBufferAttribute(s,D),u.sub(c),h.sub(c),p.sub(d),_.sub(d);let I=1/(p.x*_.y-_.x*p.y);if(!isFinite(I))return;b.copy(u).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(I),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(I),o[v].add(b),o[R].add(b),o[D].add(b),a[v].add(m),a[R].add(m),a[D].add(m)}let w=this.groups;if(w.length===0)w=[{start:0,count:t.count}];for(let v=0,R=w.length;v<R;++v){let D=w[v],{start:I,count:k}=D;for(let U=I,F=Math.min(t.count,I+k);U<F;U+=3)g(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new P,S=new P,E=new P,T=new P;function f(v){E.fromBufferAttribute(i,v),T.copy(E);let R=o[v];if(M.copy(R),M.sub(E.multiplyScalar(E.dot(R))).normalize(),M.lengthSq()===0){if(Math.abs(T.x)<0.9)M.set(1,0,0);else M.set(0,1,0);M.crossVectors(T,M).normalize()}S.crossVectors(T,R);let I=S.dot(a[v])<0?-1:1;r.setXYZW(v,M.x,M.y,M.z,I)}for(let v=0,R=n.count;v<R;++v)if(l[v])f(v);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ci(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new P,s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),_=t.getX(h+1),b=t.getX(h+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),o.fromBufferAttribute(n,p),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),o.add(c),a.add(c),l.add(c),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ei.fromBufferAttribute(t,e),Ei.normalize(),t.setXYZ(e,Ei.x,Ei.y,Ei.z)}toNonIndexed(){function t(o,a){let{array:l,itemSize:c,normalized:u}=o,h=new l.constructor(a.length*c),d=0,p=0;for(let _=0,b=a.length;_<b;_++){if(o.isInterleavedBufferAttribute)d=a[_]*o.data.stride+o.offset;else d=a[_]*c;for(let m=0;m<c;m++)h[p++]=l[d++]}return new Ci(h,c,u)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new Nn,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=t(a,n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,u=l.length;c<u;c++){let h=l[c],d=t(h,n);a.push(d)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)t[l]=a[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let a in n){let l=n[a];t.data.attributes[a]=l.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let u=0,h=l.length;u<h;u++){let d=l[u];c.push(d.toJSON(t.data))}if(c.length>0)i[a]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)t.data.boundingSphere=o.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],u=s[l];for(let h=0,d=u.length;h<d;h++)c.push(u[h].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=t.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var sc=new P,ag=new P,lg=new re;class ii{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=sc.subVectors(n,e).cross(ag.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(sc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lg.getNormalMatrix(t),i=this.coplanarPoint(sc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var cg=0;class cs extends Li{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new ue().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new ii().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new lt().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Yi=new P,rc=new P,Zo=new P,Jo=new P;class bo{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yi.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){rc.copy(t).add(e).multiplyScalar(0.5),Zo.copy(e).sub(t).normalize(),Jo.copy(this.origin).sub(rc);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(Zo),o=Jo.dot(this.direction),a=-Jo.dot(Zo),l=Jo.lengthSq(),c=Math.abs(1-r*r),u,h,d,p;if(c>0)if(u=r*a-o,h=r*o-a,p=s*c,u>=0)if(h>=-p)if(h<=p){let _=1/c;u*=_,h*=_,d=u*(u+r*h+2*o)+h*(r*u+h+2*a)+l}else h=s,u=Math.max(0,-(r*h+o)),d=-u*u+h*(h+2*a)+l;else h=-s,u=Math.max(0,-(r*h+o)),d=-u*u+h*(h+2*a)+l;else if(h<=-p)u=Math.max(0,-(-r*s+o)),h=u>0?-s:Math.min(Math.max(-s,-a),s),d=-u*u+h*(h+2*a)+l;else if(h<=p)u=0,h=Math.min(Math.max(-s,-a),s),d=h*(h+2*a)+l;else u=Math.max(0,-(r*s+o)),h=u>0?s:Math.min(Math.max(-s,-a),s),d=-u*u+h*(h+2*a)+l;else h=r>0?-s:s,u=Math.max(0,-(r*h+o)),d=-u*u+h*(h+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(rc).addScaledVector(Zo,h);return d}intersectSphere(t,e){if(t.radius<0)return null;Yi.subVectors(t.center,this.origin);let n=Yi.dot(this.direction),i=Yi.dot(Yi)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,e);return this.at(o,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;if(l>=0)n=(t.min.x-h.x)*l,i=(t.max.x-h.x)*l;else n=(t.max.x-h.x)*l,i=(t.min.x-h.x)*l;if(c>=0)s=(t.min.y-h.y)*c,r=(t.max.y-h.y)*c;else s=(t.max.y-h.y)*c,r=(t.min.y-h.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)o=(t.min.z-h.z)*u,a=(t.max.z-h.z)*u;else o=(t.max.z-h.z)*u,a=(t.min.z-h.z)*u;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,u=t.x-r.x,h=t.y-r.y,d=t.z-r.z,p=e.x-r.x,_=e.y-r.y,b=e.z-r.z,m=n.x-r.x,g=n.y-r.y,w=n.z-r.z,M=Math.abs(a),S=Math.abs(l),E=Math.abs(c),T,f,v,R,D,I,k,U,F,W,K,O;if(M>=S&&M>=E)if(v=a,I=u,F=p,O=m,a>=0)T=l,f=c,R=h,D=d,k=_,U=b,W=g,K=w;else T=c,f=l,R=d,D=h,k=b,U=_,W=w,K=g;else if(S>=E)if(v=l,I=h,F=_,O=g,l>=0)T=c,f=a,R=d,D=u,k=b,U=p,W=w,K=m;else T=a,f=c,R=u,D=d,k=p,U=b,W=m,K=w;else if(v=c,I=d,F=b,O=w,c>=0)T=a,f=l,R=u,D=h,k=p,U=_,W=m,K=g;else T=l,f=a,R=h,D=u,k=_,U=p,W=g,K=m;if(v===0)return null;let q=T/v,V=f/v,Z=1/v,Ct=R-q*I,xt=D-V*I,j=k-q*F,rt=U-V*F,It=W-q*O,ot=K-V*O,ft=It*rt-ot*j,ut=Ct*ot-xt*It,Kt=j*xt-rt*Ct;if(i){if(ft<0||ut<0||Kt<0)return null}else if((ft<0||ut<0||Kt<0)&&(ft>0||ut>0||Kt>0))return null;let zt=ft+ut+Kt;if(zt===0)return null;let Ft=Z*(ft*I+ut*F+Kt*O);if(zt>0?Ft<0:Ft>0)return null;return this.at(Ft/zt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vo extends cs{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Zu=new Ue,As=new bo,Ko=new ks,Ju=new P,jo=new P,Qo=new P,ta=new P,Ku=new P,ju=new P,Qu=new P,ea=new lt,na=new lt,ia=new lt,oc=new He,sa=new He,td=new P,ra=new P;class Qe extends In{constructor(t=new Nn,e=new vo){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){sa.setScalar(0);for(let l=0,c=r.length;l<c;l++){let u=a[l];if(u===0)continue;if(oc.fromBufferAttribute(r[l],e),o)sa.addScaledVector(oc,u);else sa.addScaledVector(oc.sub(n),u)}n.add(sa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ko.copy(n.boundingSphere),Ko.applyMatrix4(s),As.copy(t.ray).recast(t.near),Ko.containsPoint(As.origin)===!1){if(As.intersectSphere(Ko,Ju)===null)return;if(As.origin.distanceToSquared(Ju)>(t.far-t.near)**2)return}if(Zu.copy(s).invert(),As.copy(t.ray).applyMatrix4(Zu),n.boundingBox!==null){if(As.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,As)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,{groups:h,drawRange:d}=s;if(o!==null)if(Array.isArray(r))for(let p=0,_=h.length;p<_;p++){let b=h[p],m=r[b.materialIndex],g=Math.max(b.start,d.start),w=Math.min(o.count,Math.min(b.start+b.count,d.start+d.count));for(let M=g,S=w;M<S;M+=3){let E=o.getX(M),T=o.getX(M+1),f=o.getX(M+2);if(i=oa(this,m,t,n,l,c,u,E,T,f),i)i.faceIndex=Math.floor(M/3),i.face.materialIndex=b.materialIndex,e.push(i)}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let b=p,m=_;b<m;b+=3){let g=o.getX(b),w=o.getX(b+1),M=o.getX(b+2);if(i=oa(this,r,t,n,l,c,u,g,w,M),i)i.faceIndex=Math.floor(b/3),e.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let p=0,_=h.length;p<_;p++){let b=h[p],m=r[b.materialIndex],g=Math.max(b.start,d.start),w=Math.min(a.count,Math.min(b.start+b.count,d.start+d.count));for(let M=g,S=w;M<S;M+=3){let E=M,T=M+1,f=M+2;if(i=oa(this,m,t,n,l,c,u,E,T,f),i)i.faceIndex=Math.floor(M/3),i.face.materialIndex=b.materialIndex,e.push(i)}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let b=p,m=_;b<m;b+=3){let g=b,w=b+1,M=b+2;if(i=oa(this,r,t,n,l,c,u,g,w,M),i)i.faceIndex=Math.floor(b/3),e.push(i)}}}}function hg(t,e,n,i,s,r,o,a){let l;if(e.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,e.side===0,a);if(l===null)return null;ra.copy(a),ra.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(ra);if(c<n.near||c>n.far)return null;return{distance:c,point:ra.clone(),object:t}}function oa(t,e,n,i,s,r,o,a,l,c){t.getVertexAttribute("position",a,jo),t.getVertexAttribute("position",l,Qo),t.getVertexAttribute("position",c,ta);let u=hg(t,e,n,i,jo,Qo,ta,td);if(u){let h=new P;if($i.getBarycoord(td,jo,Qo,ta,h),s)t.getVertexAttribute("uv",a,ea),t.getVertexAttribute("uv",l,na),t.getVertexAttribute("uv",c,ia),u.uv=new lt().addScaledVector(ea,h.x).addScaledVector(na,h.y).addScaledVector(ia,h.z);if(r)t.getVertexAttribute("uv1",a,ea),t.getVertexAttribute("uv1",l,na),t.getVertexAttribute("uv1",c,ia),u.uv1=new lt().addScaledVector(ea,h.x).addScaledVector(na,h.y).addScaledVector(ia,h.z);if(o){if(t.getVertexAttribute("normal",a,Ku),t.getVertexAttribute("normal",l,ju),t.getVertexAttribute("normal",c,Qu),u.normal=new P().addScaledVector(Ku,h.x).addScaledVector(ju,h.y).addScaledVector(Qu,h.z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let d={a,b:l,c,normal:new P,materialIndex:0};$i.getNormal(jo,Qo,ta,d.normal),u.face=d,u.barycoord=h}return u}class Ia extends xn{constructor(t=null,e=1,n=1,i,s,r,o,a,l=1003,c=1003,u,h){super(null,r,o,a,l,c,i,s,u,h);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ma extends Ci{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var cr=new Ue,ed=new Ue,aa=[],nd=new ji,ug=new Ue,Kr=new Qe,jr=new ks;class Da extends Qe{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new ma(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ug)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new ji;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),nd.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(nd)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new ks;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),jr.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(jr.copy(this.boundingSphere),jr.applyMatrix4(n),t.ray.intersectsSphere(jr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,cr),ed.multiplyMatrices(n,cr),Kr.matrixWorld=ed,Kr.raycast(t,aa);for(let r=0,o=aa.length;r<o;r++){let a=aa[r];a.instanceId=s,a.object=this,e.push(a)}aa.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new ma(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Ia(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*t;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Rs=new ks,dg=new lt(0.5,0.5),la=new P;class Ps{constructor(t=new ii,e=new ii,n=new ii,i=new ii,s=new ii,r=new ii){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],p=s[8],_=s[9],b=s[10],m=s[11],g=s[12],w=s[13],M=s[14],S=s[15];if(i[0].setComponents(l-r,d-c,m-p,S-g).normalize(),i[1].setComponents(l+r,d+c,m+p,S+g).normalize(),i[2].setComponents(l+o,d+u,m+_,S+w).normalize(),i[3].setComponents(l-o,d-u,m-_,S-w).normalize(),n)i[4].setComponents(a,h,b,M).normalize(),i[5].setComponents(l-a,d-h,m-b,S-M).normalize();else if(i[4].setComponents(l-a,d-h,m-b,S-M).normalize(),e===2000)i[5].setComponents(l+a,d+h,m+b,S+M).normalize();else if(e===2001)i[5].setComponents(a,h,b,M).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){Rs.center.set(0,0,0);let e=dg.distanceTo(t.center);return Rs.radius=0.7071067811865476+e,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(la.x=i.normal.x>0?t.max.x:t.min.x,la.y=i.normal.y>0?t.max.y:t.min.y,la.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var id=new Ue;class Na{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(id.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Ps;n[i].setFromProjectionMatrix(id,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Ps;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new Na().copy(this)}}class La extends xn{constructor(t=[],e=301,n,i,s,r,o,a,l,c){super(t,e,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ua extends xn{constructor(t,e,n,i,s,r,o,a,l){super(t,e,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class hs extends xn{constructor(t,e,n=1014,i,s,r,o=1003,a=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _o(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Fa extends hs{constructor(t,e=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,o,a,l);this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Oa extends xn{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ai extends Nn{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],u=[],h=0,d=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(u,2));function p(_,b,m,g,w,M,S,E,T,f,v){let R=M/T,D=S/f,I=M/2,k=S/2,U=E/2,F=T+1,W=f+1,K=0,O=0,q=new P;for(let V=0;V<W;V++){let Z=V*D-k;for(let Ct=0;Ct<F;Ct++){let xt=Ct*R-I;q[_]=xt*g,q[b]=Z*w,q[m]=U,l.push(q.x,q.y,q.z),q[_]=0,q[b]=0,q[m]=E>0?1:-1,c.push(q.x,q.y,q.z),u.push(Ct/T),u.push(1-V/f),K+=1}}for(let V=0;V<f;V++)for(let Z=0;Z<T;Z++){let Ct=h+Z+F*V,xt=h+Z+F*(V+1),j=h+(Z+1)+F*(V+1),rt=h+(Z+1)+F*V;a.push(Ct,xt,rt),a.push(xt,j,rt),O+=6}o.addGroup(d,O,v),d+=O,h+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ba extends Nn{constructor(t=1,e=1,n=4,i=8,s=1){super();this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],o=[],a=[],l=[],c=e/2,u=Math.PI/2*t,h=e,d=2*u+h,p=n*2+s,_=i+1,b=new P,m=new P;for(let g=0;g<=p;g++){let w=0,M=0,S=0,E=0;if(g<=n){let v=g/n,R=v*Math.PI/2;M=-c-t*Math.cos(R),S=t*Math.sin(R),E=-t*Math.cos(R),w=v*u}else if(g<=n+s){let v=(g-n)/s;M=-c+v*e,S=t,E=0,w=u+v*h}else{let v=(g-n-s)/n,R=v*Math.PI/2;M=c+t*Math.sin(R),S=t*Math.cos(R),E=t*Math.sin(R),w=u+h+v*u}let T=Math.max(0,Math.min(1,w/d)),f=0;if(g===0)f=-0.5/i;else if(g===p)f=0.5/i;for(let v=0;v<=i;v++){let R=v/i,D=R*Math.PI*2,I=Math.sin(D),k=Math.cos(D);m.x=-S*k,m.y=M,m.z=S*I,o.push(m.x,m.y,m.z),b.set(-S*k,E,S*I),b.normalize(),a.push(b.x,b.y,b.z),l.push(R+f,T)}if(g>0){let v=(g-1)*_;for(let R=0;R<i;R++){let D=v+R,I=v+R+1,k=g*_+R,U=g*_+R+1;r.push(D,I,k),r.push(I,U,k)}}}this.setIndex(r),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(a,3)),this.setAttribute("uv",new Fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ba(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Sr extends Nn{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],h=[],d=[],p=0,_=[],b=n/2,m=0;if(g(),r===!1){if(t>0)w(!0);if(e>0)w(!1)}this.setIndex(c),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(d,2));function g(){let M=new P,S=new P,E=0,T=(e-t)/n;for(let f=0;f<=s;f++){let v=[],R=f/s,D=R*(e-t)+t;for(let I=0;I<=i;I++){let k=I/i,U=k*a+o,F=Math.sin(U),W=Math.cos(U);S.x=D*F,S.y=-R*n+b,S.z=D*W,u.push(S.x,S.y,S.z),M.set(F,T,W).normalize(),h.push(M.x,M.y,M.z),d.push(k,1-R),v.push(p++)}_.push(v)}for(let f=0;f<i;f++)for(let v=0;v<s;v++){let R=_[v][f],D=_[v+1][f],I=_[v+1][f+1],k=_[v][f+1];if(t>0||v!==0)c.push(R,D,k),E+=3;if(e>0||v!==s-1)c.push(D,I,k),E+=3}l.addGroup(m,E,0),m+=E}function w(M){let S=p,E=new lt,T=new P,f=0,v=M===!0?t:e,R=M===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,b*R,0),h.push(0,R,0),d.push(0.5,0.5),p++;let D=p;for(let I=0;I<=i;I++){let U=I/i*a+o,F=Math.cos(U),W=Math.sin(U);T.x=v*W,T.y=b*R,T.z=v*F,u.push(T.x,T.y,T.z),h.push(0,R,0),E.x=F*0.5+0.5,E.y=W*0.5*R+0.5,d.push(E.x,E.y),p++}for(let I=0;I<i;I++){let k=S+I,U=D+I;if(M===!0)c.push(U,U+1,k);else c.push(U+1,U,k);f+=3}l.addGroup(m,f,M===!0?1:2),m+=f}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class li{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],h=n[i+1]-c,d=(r-c)/h;return(i+d)/(s-1)}getTangent(t,e){let i=t-0.0001,s=t+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=e||(r.isVector2?new lt:new P);return a.copy(o).sub(r).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],s=[],r=[],o=new P,a=new Ue;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new P)}s[0]=new P,r[0]=new P;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),h=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(u<=l)l=u,n.set(0,1,0);if(h<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ce(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(o,p))}r[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(ce(s[0].dot(s[t]),-1,1));if(d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0)d=-d;for(let p=1;p<=t;p++)s[p].applyMatrix4(a.makeRotationAxis(i[p],d*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class yo extends li{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(t,e=new lt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=a-this.aX,d=l-this.aY;a=h*c-d*u+this.aX,l=h*u+d*c+this.aY}return n.set(a,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Sh extends yo{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Mh(){let t=0,e=0,n=0,i=0;function s(r,o,a,l){t=r,e=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,p*=u,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return t+e*r+n*o+i*a}}}var sd=new P,rd=new P,ac=new Mh,lc=new Mh,cc=new Mh;class Zn extends li{constructor(t=[],e=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else rd.subVectors(i[0],i[1]).add(i[0]),l=rd;let u=i[o%s],h=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else sd.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=sd;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?0.5:0.25,p=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(h),d),b=Math.pow(h.distanceToSquared(c),d);if(_<0.0001)_=1;if(p<0.0001)p=_;if(b<0.0001)b=_;ac.initNonuniformCatmullRom(l.x,u.x,h.x,c.x,p,_,b),lc.initNonuniformCatmullRom(l.y,u.y,h.y,c.y,p,_,b),cc.initNonuniformCatmullRom(l.z,u.z,h.z,c.z,p,_,b)}else if(this.curveType==="catmullrom")ac.initCatmullRom(l.x,u.x,h.x,c.x,this.tension),lc.initCatmullRom(l.y,u.y,h.y,c.y,this.tension),cc.initCatmullRom(l.z,u.z,h.z,c.z,this.tension);return n.set(ac.calc(a),lc.calc(a),cc.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function od(t,e,n,i,s){let r=(i-e)*0.5,o=(s-n)*0.5,a=t*t,l=t*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*t+n}function fg(t,e){let n=1-t;return n*n*e}function pg(t,e){return 2*(1-t)*t*e}function mg(t,e){return t*t*e}function no(t,e,n,i){return fg(t,e)+pg(t,n)+mg(t,i)}function gg(t,e){let n=1-t;return n*n*n*e}function _g(t,e){let n=1-t;return 3*n*n*t*e}function xg(t,e){return 3*(1-t)*t*t*e}function bg(t,e){return t*t*t*e}function io(t,e,n,i,s){return gg(t,e)+_g(t,n)+xg(t,i)+bg(t,s)}class ka extends li{constructor(t=new lt,e=new lt,n=new lt,i=new lt){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new lt){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(io(t,i.x,s.x,r.x,o.x),io(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wh extends li{constructor(t=new P,e=new P,n=new P,i=new P){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(io(t,i.x,s.x,r.x,o.x),io(t,i.y,s.y,r.y,o.y),io(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class za extends li{constructor(t=new lt,e=new lt){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Th extends li{constructor(t=new P,e=new P){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ga extends li{constructor(t=new lt,e=new lt,n=new lt){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(no(t,i.x,s.x,r.x),no(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Va extends li{constructor(t=new P,e=new P,n=new P){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(no(t,i.x,s.x,r.x),no(t,i.y,s.y,r.y),no(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ha extends li{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(od(o,a.x,l.x,c.x,u.x),od(o,a.y,l.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new lt().fromArray(i))}return this}}var ga=Object.freeze({__proto__:null,ArcCurve:Sh,CatmullRomCurve3:Zn,CubicBezierCurve:ka,CubicBezierCurve3:wh,EllipseCurve:yo,LineCurve:za,LineCurve3:Th,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:Va,SplineCurve:Ha});class Eh extends li{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ga[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,a=r.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];if(n&&n.equals(c))continue;e.push(c),n=c}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ga[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class ro extends Eh{constructor(t){super();if(this.type="Path",this.currentPoint=new lt,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new za(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Ga(this.currentPoint.clone(),new lt(t,e),new lt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let o=new ka(this.currentPoint.clone(),new lt(t,e),new lt(n,i),new lt(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ha(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+o,e+a,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,s,r,o,a),this}absellipse(t,e,n,i,s,r,o,a){let l=new yo(t,e,n,i,s,r,o,a);if(this.curves.length>0){let u=l.getPoint(0);if(!u.equals(this.currentPoint))this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class us extends ro{constructor(t){super(t);this.uuid=Bs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ro().fromJSON(i))}return this}}function vg(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=vf(t,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i)r=Tg(t,e,r,n);if(t.length>80*n){a=t[0],l=t[1];let u=a,h=l;for(let d=n;d<s;d+=n){let p=t[d],_=t[d+1];if(p<a)a=p;if(_<l)l=_;if(p>u)u=p;if(_>h)h=_}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return oo(r,o,n,a,l,c,0),o}function vf(t,e,n,i,s){let r;if(s===Fg(t,e,n,i)>0)for(let o=e;o<n;o+=i)r=ad(o/i|0,t[o],t[o+1],r);else for(let o=n-i;o>=e;o-=i)r=ad(o/i|0,t[o],t[o+1],r);if(r&&gr(r,r.next))lo(r),r=r.next;return r}function Is(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(gr(n,n.next)||Ye(n.prev,n,n.next)===0)){if(lo(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function oo(t,e,n,i,s,r,o){if(!t)return;if(!o&&r)Pg(t,i,s,r);let a=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(r?Sg(t,i,s,r):yg(t)){e.push(l.i,t.i,c.i),lo(t),t=c.next,a=c.next;continue}if(t=c,t===a){if(!o)oo(Is(t),e,n,i,s,r,1);else if(o===1)t=Mg(Is(t),e),oo(t,e,n,i,s,r,2);else if(o===2)wg(t,e,n,i,s,r);break}}}function yg(t){let e=t.prev,n=t,i=t.next;if(Ye(e,n,i)>=0)return!1;let s=e.x,r=n.x,o=i.x,a=e.y,l=n.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),_=i.next;while(_!==e){if(_.x>=u&&_.x<=d&&_.y>=h&&_.y<=p&&Qr(s,a,r,l,o,c,_.x,_.y)&&Ye(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Sg(t,e,n,i){let s=t.prev,r=t,o=t.next;if(Ye(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,p=Math.min(a,l,c),_=Math.min(u,h,d),b=Math.max(a,l,c),m=Math.max(u,h,d),g=uc(p,_,e,n,i),w=uc(b,m,e,n,i),{prevZ:M,nextZ:S}=t;while(M&&M.z>=g&&S&&S.z<=w){if(M.x>=p&&M.x<=b&&M.y>=_&&M.y<=m&&M!==s&&M!==o&&Qr(a,u,l,h,c,d,M.x,M.y)&&Ye(M.prev,M,M.next)>=0)return!1;if(M=M.prevZ,S.x>=p&&S.x<=b&&S.y>=_&&S.y<=m&&S!==s&&S!==o&&Qr(a,u,l,h,c,d,S.x,S.y)&&Ye(S.prev,S,S.next)>=0)return!1;S=S.nextZ}while(M&&M.z>=g){if(M.x>=p&&M.x<=b&&M.y>=_&&M.y<=m&&M!==s&&M!==o&&Qr(a,u,l,h,c,d,M.x,M.y)&&Ye(M.prev,M,M.next)>=0)return!1;M=M.prevZ}while(S&&S.z<=w){if(S.x>=p&&S.x<=b&&S.y>=_&&S.y<=m&&S!==s&&S!==o&&Qr(a,u,l,h,c,d,S.x,S.y)&&Ye(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Mg(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!gr(i,s)&&Sf(i,n,n.next,s)&&ao(i,s)&&ao(s,i))e.push(i.i,n.i,s.i),lo(n),lo(n.next),n=t=s;n=n.next}while(n!==t);return Is(n)}function wg(t,e,n,i,s,r){let o=t;do{let a=o.next.next;while(a!==o.prev){if(o.i!==a.i&&Ng(o,a)){let l=Mf(o,a);o=Is(o,o.next),l=Is(l,l.next),oo(o,e,n,i,s,r,0),oo(l,e,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==t)}function Tg(t,e,n,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:t.length,c=vf(t,a,l,i,!1);if(c===c.next)c.steiner=!0;s.push(Dg(c))}s.sort(Eg);for(let r=0;r<s.length;r++)n=Ag(s[r],n);return n}function Eg(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function Ag(t,e){let n=Rg(t,e);if(!n)return e;let i=Mf(n,t);return Is(i,i.next),Is(n,n.next)}function Rg(t,e){let n=e,{x:i,y:s}=t,r=-1/0,o;if(gr(t,n))return n;do{if(gr(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let h=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>r){if(r=h,o=n.x<n.next.x?n:n.next,h===i)return o}}n=n.next}while(n!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&yf(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let h=Math.abs(s-n.y)/(i-n.x);if(ao(n,t)&&(h<u||h===u&&(n.x>o.x||n.x===o.x&&Cg(o,n))))o=n,u=h}n=n.next}while(n!==a);return o}function Cg(t,e){return Ye(t.prev,t,e.prev)<0&&Ye(e.next,t,t.next)<0}function Pg(t,e,n,i){let s=t;do{if(s.z===0)s.z=uc(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,Ig(s)}function Ig(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let o=i,a=0;for(let c=0;c<n;c++)if(a++,o=o.nextZ,!o)break;let l=n;while(a>0||l>0&&o){if(a!==0&&(l===0||!o||i.z<=o.z))s=i,i=i.nextZ,a--;else s=o,o=o.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=o}r.nextZ=null,n*=2}while(e>1);return t}function uc(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Dg(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function yf(t,e,n,i,s,r,o,a){return(s-o)*(e-a)>=(t-o)*(r-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function Qr(t,e,n,i,s,r,o,a){return!(t===o&&e===a)&&yf(t,e,n,i,s,r,o,a)}function Ng(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Lg(t,e)&&(ao(t,e)&&ao(e,t)&&Ug(t,e)&&(Ye(t.prev,t,e.prev)||Ye(t,e.prev,e))||gr(t,e)&&Ye(t.prev,t,t.next)>0&&Ye(e.prev,e,e.next)>0)}function Ye(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function gr(t,e){return t.x===e.x&&t.y===e.y}function Sf(t,e,n,i){let s=ha(Ye(t,e,n)),r=ha(Ye(t,e,i)),o=ha(Ye(n,i,t)),a=ha(Ye(n,i,e));if(s!==r&&o!==a)return!0;if(s===0&&ca(t,n,e))return!0;if(r===0&&ca(t,i,e))return!0;if(o===0&&ca(n,t,i))return!0;if(a===0&&ca(n,e,i))return!0;return!1}function ca(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function ha(t){return t>0?1:t<0?-1:0}function Lg(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Sf(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function ao(t,e){return Ye(t.prev,t,t.next)<0?Ye(t,e,t.next)>=0&&Ye(t,t.prev,e)>=0:Ye(t,e,t.prev)<0||Ye(t,t.next,e)<0}function Ug(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function Mf(t,e){let n=dc(t.i,t.x,t.y),i=dc(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function ad(t,e,n,i){let s=dc(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function lo(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function dc(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fg(t,e,n,i){let s=0;for(let r=e,o=n-i;r<n;r+=i)s+=(t[o]-t[r])*(t[r+1]+t[o+1]),o=r;return s}class wf{static triangulate(t,e,n=2){return vg(t,e,n)}}class Cs{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return Cs.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];ld(t),cd(n,t);let r=t.length;e.forEach(ld);for(let a=0;a<e.length;a++)i.push(r),r+=e[a].length,cd(n,e[a]);let o=wf.triangulate(n,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}}function ld(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function cd(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Wa extends Nn{constructor(t=new us([new lt(0.5,0.5),new lt(-0.5,0.5),new lt(-0.5,-0.5),new lt(0.5,-0.5)]),e={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];r(l)}this.setAttribute("position",new Fe(i,3)),this.setAttribute("uv",new Fe(s,2)),this.computeVertexNormals();function r(o){let a=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:0.2,p=e.bevelSize!==void 0?e.bevelSize:d-0.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,b=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:Og,w,M=!1,S,E,T,f;if(m){w=m.getSpacedPoints(c),M=!0,h=!1;let tt=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(c,tt),E=new P,T=new P,f=new P}if(!h)b=0,d=0,p=0,_=0;let v=o.extractPoints(l),{shape:R,holes:D}=v;if(!Cs.isClockWise(R))R=R.reverse();for(let tt=0,st=D.length;tt<st;tt++){let ht=D[tt];if(Cs.isClockWise(ht))D[tt]=ht.reverse()}function k(tt){let wt=tt[0];for(let Mt=1;Mt<=tt.length;Mt++){let Gt=Mt%tt.length,Vt=tt[Gt],he=Vt.x-wt.x,fe=Vt.y-wt.y,Te=he*he+fe*fe,L=Math.max(Math.abs(Vt.x),Math.abs(Vt.y),Math.abs(wt.x),Math.abs(wt.y)),hn=0.000000000000000000010000000000000001*L*L;if(Te<=hn){tt.splice(Gt,1),Mt--;continue}wt=Vt}}k(R),D.forEach(k);let U=D.length,F=R;for(let tt=0;tt<U;tt++){let st=D[tt];R=R.concat(st)}function W(tt,st,ht){if(!st)Qt("ExtrudeGeometry: vec does not exist");return tt.clone().addScaledVector(st,ht)}let K=R.length;function O(tt,st,ht){let wt,Mt,Gt,Vt=tt.x-st.x,he=tt.y-st.y,fe=ht.x-tt.x,Te=ht.y-tt.y,L=Vt*Vt+he*he,hn=Vt*Te-he*fe;if(Math.abs(hn)>Number.EPSILON){let ae=Math.sqrt(L),nn=Math.sqrt(fe*fe+Te*Te),bt=st.x-he/ae,Ie=st.y+Vt/ae,jt=ht.x-Te/nn,ie=ht.y+fe/nn,un=((jt-bt)*Te-(ie-Ie)*fe)/(Vt*Te-he*fe);wt=bt+Vt*un-tt.x,Mt=Ie+he*un-tt.y;let A=wt*wt+Mt*Mt;if(A<=2)return new lt(wt,Mt);else Gt=Math.sqrt(A/2)}else{let ae=!1;if(Vt>Number.EPSILON){if(fe>Number.EPSILON)ae=!0}else if(Vt<-Number.EPSILON){if(fe<-Number.EPSILON)ae=!0}else if(Math.sign(he)===Math.sign(Te))ae=!0;if(ae)wt=-he,Mt=Vt,Gt=Math.sqrt(L);else wt=Vt,Mt=he,Gt=Math.sqrt(L/2)}return new lt(wt/Gt,Mt/Gt)}let q=[];for(let tt=0,st=F.length,ht=st-1,wt=tt+1;tt<st;tt++,ht++,wt++){if(ht===st)ht=0;if(wt===st)wt=0;q[tt]=O(F[tt],F[ht],F[wt])}let V=[],Z,Ct=q.concat();for(let tt=0,st=U;tt<st;tt++){let ht=D[tt];Z=[];for(let wt=0,Mt=ht.length,Gt=Mt-1,Vt=wt+1;wt<Mt;wt++,Gt++,Vt++){if(Gt===Mt)Gt=0;if(Vt===Mt)Vt=0;Z[wt]=O(ht[wt],ht[Gt],ht[Vt])}V.push(Z),Ct=Ct.concat(Z)}let xt;if(b===0)xt=Cs.triangulateShape(F,D);else{let tt=[],st=[];for(let ht=0;ht<b;ht++){let wt=ht/b,Mt=d*Math.cos(wt*Math.PI/2),Gt=p*Math.sin(wt*Math.PI/2)+_;for(let Vt=0,he=F.length;Vt<he;Vt++){let fe=W(F[Vt],q[Vt],Gt);if(ut(fe.x,fe.y,-Mt),wt===0)tt.push(fe)}for(let Vt=0,he=U;Vt<he;Vt++){let fe=D[Vt];Z=V[Vt];let Te=[];for(let L=0,hn=fe.length;L<hn;L++){let ae=W(fe[L],Z[L],Gt);if(ut(ae.x,ae.y,-Mt),wt===0)Te.push(ae)}if(wt===0)st.push(Te)}}xt=Cs.triangulateShape(tt,st)}let j=xt.length,rt=p+_;for(let tt=0;tt<K;tt++){let st=h?W(R[tt],Ct[tt],rt):R[tt];if(!M)ut(st.x,st.y,0);else T.copy(S.normals[0]).multiplyScalar(st.x),E.copy(S.binormals[0]).multiplyScalar(st.y),f.copy(w[0]).add(T).add(E),ut(f.x,f.y,f.z)}for(let tt=1;tt<=c;tt++)for(let st=0;st<K;st++){let ht=h?W(R[st],Ct[st],rt):R[st];if(!M)ut(ht.x,ht.y,u/c*tt);else T.copy(S.normals[tt]).multiplyScalar(ht.x),E.copy(S.binormals[tt]).multiplyScalar(ht.y),f.copy(w[tt]).add(T).add(E),ut(f.x,f.y,f.z)}for(let tt=b-1;tt>=0;tt--){let st=tt/b,ht=d*Math.cos(st*Math.PI/2),wt=p*Math.sin(st*Math.PI/2)+_;for(let Mt=0,Gt=F.length;Mt<Gt;Mt++){let Vt=W(F[Mt],q[Mt],wt);ut(Vt.x,Vt.y,u+ht)}for(let Mt=0,Gt=D.length;Mt<Gt;Mt++){let Vt=D[Mt];Z=V[Mt];for(let he=0,fe=Vt.length;he<fe;he++){let Te=W(Vt[he],Z[he],wt);if(!M)ut(Te.x,Te.y,u+ht);else ut(Te.x,Te.y+w[c-1].y,w[c-1].x+ht)}}}It(),ot();function It(){let tt=i.length/3;if(h){let st=0,ht=K*st;for(let wt=0;wt<j;wt++){let Mt=xt[wt];Kt(Mt[2]+ht,Mt[1]+ht,Mt[0]+ht)}st=c+b*2,ht=K*st;for(let wt=0;wt<j;wt++){let Mt=xt[wt];Kt(Mt[0]+ht,Mt[1]+ht,Mt[2]+ht)}}else{for(let st=0;st<j;st++){let ht=xt[st];Kt(ht[2],ht[1],ht[0])}for(let st=0;st<j;st++){let ht=xt[st];Kt(ht[0]+K*c,ht[1]+K*c,ht[2]+K*c)}}n.addGroup(tt,i.length/3-tt,0)}function ot(){let tt=i.length/3,st=0;ft(F,st),st+=F.length;for(let ht=0,wt=D.length;ht<wt;ht++){let Mt=D[ht];ft(Mt,st),st+=Mt.length}n.addGroup(tt,i.length/3-tt,1)}function ft(tt,st){let ht=tt.length;while(--ht>=0){let wt=ht,Mt=ht-1;if(Mt<0)Mt=tt.length-1;for(let Gt=0,Vt=c+b*2;Gt<Vt;Gt++){let he=K*Gt,fe=K*(Gt+1),Te=st+wt+he,L=st+Mt+he,hn=st+Mt+fe,ae=st+wt+fe;zt(Te,L,hn,ae)}}}function ut(tt,st,ht){a.push(tt),a.push(st),a.push(ht)}function Kt(tt,st,ht){Ft(tt),Ft(st),Ft(ht);let wt=i.length/3,Mt=g.generateTopUV(n,i,wt-3,wt-2,wt-1);Zt(Mt[0]),Zt(Mt[1]),Zt(Mt[2])}function zt(tt,st,ht,wt){Ft(tt),Ft(st),Ft(wt),Ft(st),Ft(ht),Ft(wt);let Mt=i.length/3,Gt=g.generateSideWallUV(n,i,Mt-6,Mt-3,Mt-2,Mt-1);Zt(Gt[0]),Zt(Gt[1]),Zt(Gt[3]),Zt(Gt[1]),Zt(Gt[2]),Zt(Gt[3])}function Ft(tt){i.push(a[tt*3+0]),i.push(a[tt*3+1]),i.push(a[tt*3+2])}function Zt(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Bg(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new ga[i.type]().fromJSON(i);return new Wa(n,t.options)}}var Og={generateTopUV:function(t,e,n,i,s){let r=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new lt(r,o),new lt(a,l),new lt(c,u)]},generateSideWallUV:function(t,e,n,i,s,r){let o=e[n*3],a=e[n*3+1],l=e[n*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],p=e[s*3+1],_=e[s*3+2],b=e[r*3],m=e[r*3+1],g=e[r*3+2];if(Math.abs(a-u)<Math.abs(o-c))return[new lt(o,1-l),new lt(c,1-h),new lt(d,1-_),new lt(b,1-g)];else return[new lt(a,1-l),new lt(u,1-h),new lt(p,1-_),new lt(m,1-g)]}};function Bg(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class Ln extends Nn{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,u=t/o,h=e/a,d=[],p=[],_=[],b=[];for(let m=0;m<c;m++){let g=m*h-r;for(let w=0;w<l;w++){let M=w*u-s;p.push(M,-g,0),_.push(0,0,1),b.push(w/o),b.push(1-m/a)}}for(let m=0;m<a;m++)for(let g=0;g<o;g++){let w=g+l*m,M=g+l*(m+1),S=g+1+l*(m+1),E=g+1+l*m;d.push(w,M,E),d.push(M,S,E)}this.setIndex(d),this.setAttribute("position",new Fe(p,3)),this.setAttribute("normal",new Fe(_,3)),this.setAttribute("uv",new Fe(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.width,t.height,t.widthSegments,t.heightSegments)}}class zn extends Nn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],u=new P,h=new P,d=[],p=[],_=[],b=[];for(let m=0;m<=n;m++){let g=[],w=m/n,M=r+w*o,S=t*Math.cos(M),E=Math.sqrt(t*t-S*S),T=0;if(m===0&&r===0)T=0.5/e;else if(m===n&&a===Math.PI)T=-0.5/e;for(let f=0;f<=e;f++){let v=f/e,R=i+v*s;u.x=-E*Math.cos(R),u.y=S,u.z=E*Math.sin(R),p.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),b.push(v+T,1-w),g.push(l++)}c.push(g)}for(let m=0;m<n;m++)for(let g=0;g<e;g++){let w=c[m][g+1],M=c[m][g],S=c[m+1][g],E=c[m+1][g+1];if(m!==0||r>0)d.push(w,M,E);if(m!==n-1||a<Math.PI)d.push(M,S,E)}this.setIndex(d),this.setAttribute("position",new Fe(p,3)),this.setAttribute("normal",new Fe(_,3)),this.setAttribute("uv",new Fe(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ds extends Nn{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],u=[],h=new P,d=new P,p=new P;for(let _=0;_<=n;_++){let b=r+_/n*o;for(let m=0;m<=i;m++){let g=m/i*s;d.x=(t+e*Math.cos(b))*Math.cos(g),d.y=(t+e*Math.cos(b))*Math.sin(g),d.z=e*Math.sin(b),l.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),u.push(m/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let b=1;b<=i;b++){let m=(i+1)*_+b-1,g=(i+1)*(_-1)+b-1,w=(i+1)*(_-1)+b,M=(i+1)*_+b;a.push(m,g,M),a.push(g,w,M)}this.setIndex(a),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ds(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Jn extends Nn{constructor(t=new Va(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new P,a=new P,l=new lt,c=new P,u=[],h=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(d,2));function _(){for(let w=0;w<e;w++)b(w);b(s===!1?e:0),g(),m()}function b(w){c=t.getPointAt(w/e,c);let M=r.normals[w],S=r.binormals[w];for(let E=0;E<=i;E++){let T=E/i*Math.PI*2,f=Math.sin(T),v=-Math.cos(T);a.x=v*M.x+f*S.x,a.y=v*M.y+f*S.y,a.z=v*M.z+f*S.z,a.normalize(),h.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,u.push(o.x,o.y,o.z)}}function m(){for(let w=1;w<=e;w++)for(let M=1;M<=i;M++){let S=(i+1)*(w-1)+(M-1),E=(i+1)*w+(M-1),T=(i+1)*w+M,f=(i+1)*(w-1)+M;p.push(S,E,f),p.push(E,T,f)}}function g(){for(let w=0;w<=e;w++)for(let M=0;M<=i;M++)l.x=w/e,l.y=M/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Jn(new ga[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function zs(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(hd(s))if(s.isRenderTargetTexture)te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(hd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function En(t){let e={};for(let n=0;n<t.length;n++){let i=zs(t[n]);for(let s in i)e[s]=i[s]}return e}function hd(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function kg(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Ah(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return be.workingColorSpace}var Tf={clone:zs,merge:En},zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qi extends cs{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=kg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(i.value);break;case"v2":this.uniforms[n].value=new lt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new He().fromArray(i.value);break;case"m3":this.uniforms[n].value=new re().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Rh extends Qi{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Gs extends cs{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mr extends cs{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ch extends cs{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ph extends cs{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function hr(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function ua(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Vs{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];if(t<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let o=n+r>>>1;if(t<e[o])r=o;else n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Ih extends Vs{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,o=2*e-n;break;case 2402:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,a=2*n-e;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),_=p*p,b=_*p,m=-h*b+2*h*_-h*p,g=(1+h)*b+(-1.5-2*h)*_+(-0.5+h)*p+1,w=(-1-d)*b+(1.5+d)*_+0.5*p,M=d*b-d*_;for(let S=0;S!==o;++S)s[S]=m*r[c+S]+g*r[l+S]+w*r[a+S]+M*r[u+S];return s}}class Dh extends Vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=(n-e)/(i-e),u=1-c;for(let h=0;h!==o;++h)s[h]=r[l+h]*u+r[a+h]*c;return s}}class Nh extends Vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Lh extends Vs{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(n-e)/(i-e),_=1-p;for(let b=0;b!==o;++b)s[b]=r[l+b]*_+r[a+b]*p;return s}let h=o*2,d=t-1;for(let p=0;p!==o;++p){let _=r[l+p],b=r[a+p],m=d*h+p*2,g=u[m],w=u[m+1],M=t*h+p*2,S=c[M],E=c[M+1],T=Hg(n,e,g,S,i);s[p]=Ef(T,_,w,E,b)}return s}}function Ef(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function Vg(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function Hg(t,e,n,i,s){let r=(t-e)/(s-e);for(let o=0;o<8;o++){let a=Ef(r,e,n,i,s)-t;if(Math.abs(a)<0.0000000001)break;let l=Vg(r,e,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class ci{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hr(e,this.TimeBufferType),this.values=hr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hr(t.times,Array),values:hr(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(ua(t.settings))n.settings={inTangents:hr(t.settings.inTangents,Array),outTangents:hr(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Lh(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(ua(this.settings))ud(this.settings.inTangents,t),ud(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(ua(this.settings))dd(this.settings.inTangents,t),dd(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Qt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Qt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){Qt("KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){Qt("KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0){if(Im(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(!i){let u=o*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[h+p]||_!==e[d+p]){a=!0;break}}}else a=!0;if(a){if(o!==r){t[r]=t[o];let u=o*n,h=r*n;for(let d=0;d!==n;++d)e[h+d]=e[u+d]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)e[a+l]=e[o+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,ua(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function ud(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function dd(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=2301;class Hs extends ci{constructor(t,e,n){super(t,e,n)}}Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=2300;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;class Uh extends ci{constructor(t,e,n,i){super(t,e,n,i)}}Uh.prototype.ValueTypeName="color";class Fh extends ci{constructor(t,e,n,i){super(t,e,n,i)}}Fh.prototype.ValueTypeName="number";class Oh extends Vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),l=t*o;for(let c=l+o;l!==c;l+=4)Dn.slerpFlat(s,0,r,l-o,r,l,a);return s}}class Xa extends ci{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Oh(this.times,this.values,this.getValueSize(),t)}}Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;class Ws extends ci{constructor(t,e,n){super(t,e,n)}}Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=2300;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;class Bh extends ci{constructor(t,e,n,i){super(t,e,n,i)}}Bh.prototype.ValueTypeName="vector";class kh{constructor(t,e,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],p=l[u+1];if(d.global)d.lastIndex=0;if(d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Af=new kh;class zh{constructor(t){if(this.manager=t!==void 0?t:Af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}zh.DEFAULT_MATERIAL_NAME="__DEFAULT";class qa extends In{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}var hc=new Ue,fd=new P,pd=new P;class Ya{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(fd),pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(hc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);e.multiply(hc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var da=new P,fa=new Dn,Ai=new P;class $a extends In{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(da,fa,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(da,fa,Ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(da,fa,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(da,fa,Ai.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var ss=new P,md=new lt,gd=new lt;class wn extends $a{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(to*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(to*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ss.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,md,gd),e.subVectors(gd,md)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(to*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,e-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=t*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Rf extends Ya{constructor(){super(new wn(90,1,0.5,500));this.isPointLightShadow=!0}}class Za extends qa{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Rf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Ja extends $a{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class Cf extends Ya{constructor(){super(new Ja(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Ka extends qa{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new Cf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var ur=-90,dr=1;class So extends In{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new wn(ur,dr,t,e);i.layers=this.layers,this.add(i);let s=new wn(ur,dr,t,e);s.layers=this.layers,this.add(s);let r=new wn(ur,dr,t,e);r.layers=this.layers,this.add(r);let o=new wn(ur,dr,t,e);o.layers=this.layers,this.add(o);let a=new wn(ur,dr,t,e);a.layers=this.layers,this.add(a);let l=new wn(ur,dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,a]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;if(t.isWebGLRenderer===!0)b=t.state.buffers.depth.getReversed();else b=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,3,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,4,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),b&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(u,h,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Gh extends wn{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var Vh="\\[\\]\\.:\\/",Wg=new RegExp("["+Vh+"]","g"),Hh="[^"+Vh+"]",Xg="[^"+Vh.replace("\\.","")+"]",qg=/((?:WC+[\/:])*)/.source.replace("WC",Hh),Yg=/(WCOD+)?/.source.replace("WCOD",Xg),$g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),Zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),Jg=new RegExp("^"+qg+Yg+$g+Zg+"$"),Kg=["material","materials","bones","map"],pa=["__proto__","constructor","prototype"];class Pf{constructor(t,e,n){let i=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class De{constructor(t,e,n){this.path=e,this.parsedPath=n||De.parseTrackName(e),this.node=De.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new De(t,e,n);else return new De.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(t){let e=Jg.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Kg.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=De.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(pa.includes(n)||pa.includes(e.objectIndex)||pa.includes(i)||pa.includes(s)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}De.Composite=Pf;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yy=new Float32Array(1);class Mo{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ce(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){if(this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(t,n),this.phi=Math.acos(ce(e/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class If{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}class ja extends Li{constructor(t,e=null){super();this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(this.domElement!==null)this.disconnect();this.domElement=t}disconnect(){}dispose(){}update(){}}function Wh(t,e,n,i){let s=jg(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function jg(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)te("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Qf(){let t=null,e=!1,n=null,i=null;function s(r,o){i=t.requestAnimationFrame(s),n(r,o)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Qg(t){let e=new WeakMap;function n(l,c){let{array:u,usage:h}=l,d=u.byteLength,p=t.createBuffer();t.bindBuffer(c,p),t.bufferData(c,u,h),l.onUploadCallback();let _;if(u instanceof Float32Array)_=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=t.HALF_FLOAT;else if(u instanceof Uint16Array)_=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=t.SHORT;else if(u instanceof Uint32Array)_=t.UNSIGNED_INT;else if(u instanceof Int32Array)_=t.INT;else if(u instanceof Int8Array)_=t.BYTE;else if(u instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let{array:h,updateRanges:d}=c;if(t.bindBuffer(u,l),d.length===0)t.bufferSubData(u,0,h);else{d.sort(s);let p=0;for(let _=1;_<d.length;_++){let b=d[p],m=d[_];if(m.start<=b.start+b.count+1)b.count=Math.max(b.count,m.start+m.count-b.start);else++p,d[p]=m}d.length=p+1;for(let _=0,b=d.length;_<b;_++){let m=d[_];t.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let h=e.get(l);if(!h||h.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e0=`#ifdef USE_ALPHAHASH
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
#endif`,n0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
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
#endif`,a0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l0=`#ifdef USE_BATCHING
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
#endif`,c0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f0=`#ifdef USE_IRIDESCENCE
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
#endif`,p0=`#ifdef USE_BUMPMAP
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,M0=`#define PI 3.141592653589793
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
} // validated`,w0=`vec3 transformedNormal = objectNormal;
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
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C0="gl_FragColor = linearToOutputTexel( gl_FragColor );",P0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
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
}`,G0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,X0=`#ifdef USE_ANISOTROPY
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
#endif`,q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J0=`PhysicalMaterial material;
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
#endif`,K0=`uniform sampler2D dfgLUT;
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
}`,j0=`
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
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
#endif`,t_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c_=`#if defined( USE_POINTS_UV )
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
#endif`,h_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f_=`#if defined( USE_MORPHCOLORS )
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
#endif`,p_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`#ifdef USE_MORPHTARGETS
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
#endif`,g_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S_=`#ifdef USE_NORMALMAP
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
#endif`,M_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B_=`float getShadowMask() {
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
}`,k_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z_=`#ifdef USE_SKINNING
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
#endif`,G_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V_=`#ifdef USE_SKINNING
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
#endif`,H_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#ifdef USE_TRANSMISSION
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tx=`uniform sampler2D t2D;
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform float backgroundBlurriness;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`#include <common>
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
}`,ox=`#if DEPTH_PACKING == 3200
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
}`,ax=`#define DISTANCE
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
}`,lx=`#define DISTANCE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define LAMBERT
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
}`,_x=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,bx=`#define NORMAL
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
}`,vx=`#define NORMAL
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
}`,yx=`#define PHONG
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
}`,Sx=`#define PHONG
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
}`,Mx=`#define STANDARD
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
}`,wx=`#define STANDARD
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
}`,Tx=`#define TOON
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
}`,Ex=`#define TOON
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
}`,Ax=`uniform float size;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Px=`uniform vec3 color;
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
}`,Ix=`uniform float rotation;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:t0,alphahash_pars_fragment:e0,alphamap_fragment:n0,alphamap_pars_fragment:i0,alphatest_fragment:s0,alphatest_pars_fragment:r0,aomap_fragment:o0,aomap_pars_fragment:a0,batching_pars_vertex:l0,batching_vertex:c0,begin_vertex:h0,beginnormal_vertex:u0,bsdfs:d0,iridescence_fragment:f0,bumpmap_pars_fragment:p0,clipping_planes_fragment:m0,clipping_planes_pars_fragment:g0,clipping_planes_pars_vertex:_0,clipping_planes_vertex:x0,color_fragment:b0,color_pars_fragment:v0,color_pars_vertex:y0,color_vertex:S0,common:M0,defaultnormal_vertex:w0,displacementmap_pars_vertex:T0,displacementmap_vertex:E0,emissivemap_fragment:A0,emissivemap_pars_fragment:R0,colorspace_fragment:C0,colorspace_pars_fragment:P0,envmap_fragment:I0,envmap_common_pars_fragment:D0,envmap_pars_fragment:N0,envmap_pars_vertex:L0,envmap_physical_pars_fragment:X0,envmap_vertex:U0,fog_vertex:F0,fog_pars_vertex:O0,fog_fragment:B0,fog_pars_fragment:k0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:G0,lights_lambert_fragment:V0,lights_lambert_pars_fragment:H0,lights_pars_begin:W0,lights_toon_fragment:q0,lights_toon_pars_fragment:Y0,lights_phong_fragment:$0,lights_phong_pars_fragment:Z0,lights_physical_fragment:J0,lights_physical_pars_fragment:K0,lights_fragment_begin:j0,lights_fragment_maps:Q0,lights_fragment_end:t_,lightprobes_pars_fragment:e_,logdepthbuf_fragment:n_,logdepthbuf_pars_fragment:i_,logdepthbuf_pars_vertex:s_,logdepthbuf_vertex:r_,map_fragment:o_,map_pars_fragment:a_,map_particle_fragment:l_,map_particle_pars_fragment:c_,metalnessmap_fragment:h_,metalnessmap_pars_fragment:u_,morphinstance_vertex:d_,morphcolor_vertex:f_,morphnormal_vertex:p_,morphtarget_pars_vertex:m_,morphtarget_vertex:g_,normal_fragment_begin:__,normal_fragment_maps:x_,normal_pars_fragment:b_,normal_pars_vertex:v_,normal_vertex:y_,normalmap_pars_fragment:S_,clearcoat_normal_fragment_begin:M_,clearcoat_normal_fragment_maps:w_,clearcoat_pars_fragment:T_,iridescence_pars_fragment:E_,opaque_fragment:A_,packing:R_,premultiplied_alpha_fragment:C_,project_vertex:P_,dithering_fragment:I_,dithering_pars_fragment:D_,roughnessmap_fragment:N_,roughnessmap_pars_fragment:L_,shadowmap_pars_fragment:U_,shadowmap_pars_vertex:F_,shadowmap_vertex:O_,shadowmask_pars_fragment:B_,skinbase_vertex:k_,skinning_pars_vertex:z_,skinning_vertex:G_,skinnormal_vertex:V_,specularmap_fragment:H_,specularmap_pars_fragment:W_,tonemapping_fragment:X_,tonemapping_pars_fragment:q_,transmission_fragment:Y_,transmission_pars_fragment:$_,uv_pars_fragment:Z_,uv_pars_vertex:J_,uv_vertex:K_,worldpos_vertex:j_,background_vert:Q_,background_frag:tx,backgroundCube_vert:ex,backgroundCube_frag:nx,cube_vert:ix,cube_frag:sx,depth_vert:rx,depth_frag:ox,distance_vert:ax,distance_frag:lx,equirect_vert:cx,equirect_frag:hx,linedashed_vert:ux,linedashed_frag:dx,meshbasic_vert:fx,meshbasic_frag:px,meshlambert_vert:mx,meshlambert_frag:gx,meshmatcap_vert:_x,meshmatcap_frag:xx,meshnormal_vert:bx,meshnormal_frag:vx,meshphong_vert:yx,meshphong_frag:Sx,meshphysical_vert:Mx,meshphysical_frag:wx,meshtoon_vert:Tx,meshtoon_frag:Ex,points_vert:Ax,points_frag:Rx,shadow_vert:Cx,shadow_frag:Px,sprite_vert:Ix,sprite_frag:Dx};class nl extends oi{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new La(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ai(5,5,5),s=new Qi({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Ds});s.uniforms.tEquirect.value=e;let r=new Qe(i,s),o=e.minFilter;if(e.minFilter===vr)e.minFilter=ri;return new So(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class $h{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new So(1,10,null),this._boxMesh=new Qe(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===Ns||t.mapping===as){if(this._cubemapMaterial===null)this._cubemapMaterial=Nf(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Df(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Nf(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Df(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function el(t,e,n){return new nl(t,{minFilter:vr,generateMipmaps:e,type:Ni,colorSpace:lh,depthBuffer:n})}function Tr(t,e,n){return new Qi({name:t,uniforms:e,vertexShader:de.cube_vert,fragmentShader:n,side:Tn,blending:Ds,depthTest:!1,depthWrite:!1})}function Df(t){return Tr(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nf(t){return Tr(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Nx=256,Lf=256,Lx=512;class tp{constructor(t){this._cubeMapGenerator=new $h(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(go(6/s),16),Nx),o=Math.min(2*r,Lf),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=el(r,!1,!1),n.texture.minFilter=ri;let u=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=Ux();let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-0.5/(c*c),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ns||t.mapping===as?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(go(i),Lf),Lx);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=el(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Ux(){return Tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new lt(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Fi={basic:{uniforms:En([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:En([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:En([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:En([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:En([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new ue(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:En([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:En([At.points,At.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:En([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:En([At.common,At.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:En([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:En([At.sprite,At.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:En([At.common,At.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:En([At.lights,At.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Fi.physical={uniforms:En([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Qa={r:0,b:0,g:0},Fx=new Ue,ep=new re;ep.set(-1,0,0,0,1,0,0,0,1);function Ox(t,e,n,i,s,r){let o=new ue(0),a=s===!0?0:1,l,c,u=null,h=0,d=null,p=new WeakMap,_=null;function b(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let f=T.mapping;if((f===Ns||f===as||f===fo||f===po)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1)T=m(E);else T=e.get(T)}return T}function m(E){let T=E.background,f=p.get(E);if(f===void 0)f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(E,f);let v=E.backgroundBlurriness;if(f.texture!==T||f.version!==T.pmremVersion||f.blurriness!==v){let R=T.image;if(!(R&&(T.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(_===null)_=new tp(t);if(f.renderTarget=_.fromTexture(T,v,f.renderTarget),f.texture!==T){if(f.texture!==null)f.texture.removeEventListener("dispose",f.onTextureDispose);T.addEventListener("dispose",f.onTextureDispose),f.texture=T}f.version=T.pmremVersion,f.blurriness=v}return f.renderTarget.texture}function g(E){let T=!1,f=b(E);if(f===null)M(o,a);else if(f&&f.isColor)M(f,1),T=!0;let v=t.xr.getEnvironmentBlendMode();if(v==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(v==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||T)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function w(E,T){let f=b(T);if(f&&f.isCubeTexture){if(c===void 0)c=new Qe(new ai(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:zs(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(T.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(ep);if(c.material.toneMapped=be.getTransfer(f.colorSpace)!==ke,u!==f||h!==f.version||d!==t.toneMapping)c.material.needsUpdate=!0,u=f,h=f.version,d=t.toneMapping;c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)}else if(f&&f.isTexture){if(l===void 0)l=new Qe(new Ln(2,2),new Qi({name:"BackgroundMaterial",uniforms:zs(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:xr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=be.getTransfer(f.colorSpace)!==ke,f.matrixAutoUpdate===!0)f.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(f.matrix),u!==f||h!==f.version||d!==t.toneMapping)l.material.needsUpdate=!0,u=f,h=f.version,d=t.toneMapping;l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)}}function M(E,T){E.getRGB(Qa,Ah(t)),n.buffers.color.setClear(Qa.r,Qa.g,Qa.b,T,r)}function S(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(p=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return o},setClearColor:function(E,T=1){o.set(E),a=T,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,M(o,a)},render:g,addToRenderList:w,dispose:S}}function Bx(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(I,k,U,F,W){let K=!1,O=h(I,F,U,k);if(r!==O)r=O,c(r.object);if(K=p(I,F,U,W),K)_(I,F,U,W);if(W!==null)e.update(W,t.ELEMENT_ARRAY_BUFFER);if(K||o){if(o=!1,S(I,k,U,F),W!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer)}}function l(){return t.createVertexArray()}function c(I){return t.bindVertexArray(I)}function u(I){return t.deleteVertexArray(I)}function h(I,k,U,F){let W=F.wireframe===!0,K=i[k.id];if(K===void 0)K={},i[k.id]=K;let O=I.isInstancedMesh===!0?I.id:0,q=K[O];if(q===void 0)q={},K[O]=q;let V=q[U.id];if(V===void 0)V={},q[U.id]=V;let Z=V[W];if(Z===void 0)Z=d(l()),V[W]=Z;return Z}function d(I){let k=[],U=[],F=[];for(let W=0;W<n;W++)k[W]=0,U[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:F,object:I,attributes:{},index:null}}function p(I,k,U,F){let W=r.attributes,K=k.attributes,O=0,q=U.getAttributes();for(let V in q)if(q[V].location>=0){let Ct=W[V],xt=K[V];if(xt===void 0){if(V==="instanceMatrix"&&I.instanceMatrix)xt=I.instanceMatrix;if(V==="instanceColor"&&I.instanceColor)xt=I.instanceColor}if(Ct===void 0)return!0;if(Ct.attribute!==xt)return!0;if(xt&&Ct.data!==xt.data)return!0;O++}if(r.attributesNum!==O)return!0;if(r.index!==F)return!0;return!1}function _(I,k,U,F){let W={},K=k.attributes,O=0,q=U.getAttributes();for(let V in q)if(q[V].location>=0){let Ct=K[V];if(Ct===void 0){if(V==="instanceMatrix"&&I.instanceMatrix)Ct=I.instanceMatrix;if(V==="instanceColor"&&I.instanceColor)Ct=I.instanceColor}let xt={};if(xt.attribute=Ct,Ct&&Ct.data)xt.data=Ct.data;W[V]=xt,O++}r.attributes=W,r.attributesNum=O,r.index=F}function b(){let I=r.newAttributes;for(let k=0,U=I.length;k<U;k++)I[k]=0}function m(I){g(I,0)}function g(I,k){let U=r.newAttributes,F=r.enabledAttributes,W=r.attributeDivisors;if(U[I]=1,F[I]===0)t.enableVertexAttribArray(I),F[I]=1;if(W[I]!==k)t.vertexAttribDivisor(I,k),W[I]=k}function w(){let I=r.newAttributes,k=r.enabledAttributes;for(let U=0,F=k.length;U<F;U++)if(k[U]!==I[U])t.disableVertexAttribArray(U),k[U]=0}function M(I,k,U,F,W,K,O){if(O===!0)t.vertexAttribIPointer(I,k,U,W,K);else t.vertexAttribPointer(I,k,U,F,W,K)}function S(I,k,U,F){b();let W=F.attributes,K=U.getAttributes(),O=k.defaultAttributeValues;for(let q in K){let V=K[q];if(V.location>=0){let Z=W[q];if(Z===void 0){if(q==="instanceMatrix"&&I.instanceMatrix)Z=I.instanceMatrix;if(q==="instanceColor"&&I.instanceColor)Z=I.instanceColor}if(Z!==void 0){let Ct=Z.normalized,xt=Z.itemSize,j=e.get(Z);if(j===void 0)continue;let{buffer:rt,type:It,bytesPerElement:ot}=j,ft=It===t.INT||It===t.UNSIGNED_INT||Z.gpuType===Tc;if(Z.isInterleavedBufferAttribute){let ut=Z.data,Kt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,zt=Z.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Ft=0;Ft<V.locationSize;Ft++)g(V.location+Ft,ut.meshPerAttribute);if(I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=ut.meshPerAttribute*ut.count}else for(let Ft=0;Ft<V.locationSize;Ft++)m(V.location+Ft);t.bindBuffer(t.ARRAY_BUFFER,rt);for(let Ft=0;Ft<V.locationSize;Ft++)M(V.location+Ft,xt/V.locationSize,It,Ct,Kt*ot,(zt+xt/V.locationSize*Ft)*ot,ft)}else{if(Z.isInstancedBufferAttribute){for(let ut=0;ut<V.locationSize;ut++)g(V.location+ut,Z.meshPerAttribute);if(I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=Z.meshPerAttribute*Z.count}else for(let ut=0;ut<V.locationSize;ut++)m(V.location+ut);t.bindBuffer(t.ARRAY_BUFFER,rt);for(let ut=0;ut<V.locationSize;ut++)M(V.location+ut,xt/V.locationSize,It,Ct,xt*ot,xt/V.locationSize*ut*ot,ft)}}else if(O!==void 0){let Ct=O[q];if(Ct!==void 0)switch(Ct.length){case 2:t.vertexAttrib2fv(V.location,Ct);break;case 3:t.vertexAttrib3fv(V.location,Ct);break;case 4:t.vertexAttrib4fv(V.location,Ct);break;default:t.vertexAttrib1fv(V.location,Ct)}}}}w()}function E(){R();for(let I in i){let k=i[I];for(let U in k){let F=k[U];for(let W in F){let K=F[W];for(let O in K)u(K[O].object),delete K[O];delete F[W]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;let k=i[I.id];for(let U in k){let F=k[U];for(let W in F){let K=F[W];for(let O in K)u(K[O].object),delete K[O];delete F[W]}}delete i[I.id]}function f(I){for(let k in i){let U=i[k];for(let F in U){let W=U[F];if(W[I.id]===void 0)continue;let K=W[I.id];for(let O in K)u(K[O].object),delete K[O];delete W[I.id]}}}function v(I){for(let k in i){let U=i[k],F=I.isInstancedMesh===!0?I.id:0,W=U[F];if(W===void 0)continue;for(let K in W){let O=W[K];for(let q in O)u(O[q].object),delete O[q];delete W[K]}if(delete U[F],Object.keys(U).length===0)delete i[k]}}function R(){if(D(),o=!0,r===s)return;r=s,c(r.object)}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:D,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:f,initAttributes:b,enableAttribute:m,disableUnusedAttributes:w}}function kx(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,u){if(u===0)return;t.drawArraysInstanced(i,l,c,u),n.update(c,i,u)}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function zx(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){if(f!==Ji&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(f){let v=f===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(f!==_i&&f!==Di&&!v&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(f){if(f==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";f="mediump"}if(f==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);if(u!==c)te("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&h===!1;if(n.reversedDepthBuffer===!0&&h===!1)te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&h===!0)te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),g=t.getParameter(t.MAX_VERTEX_ATTRIBS),w=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),T=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:S,maxSamples:E,samples:T}}function Gx(t){let e=this,n=null,i=0,s=!1,r=!1,o=new ii,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){n=u(h,d,0)},this.setState=function(h,d,p){let{clippingPlanes:_,clipIntersection:b,clipShadows:m}=h,g=t.get(h);if(!s||_===null||_.length===0||r&&!m)if(r)u(null);else c();else{let w=r?0:i,M=w*4,S=g.clippingState||null;l.value=S,S=u(_,d,M,p);for(let E=0;E!==M;++E)S[E]=n[E];g.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=w}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function u(h,d,p,_){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=l.value,_!==!0||m===null){let g=p+b*4,w=d.matrixWorldInverse;if(a.getNormalMatrix(w),m===null||m.length<g)m=new Float32Array(g);for(let M=0,S=p;M!==b;++M,S+=4)o.copy(h[M]).applyMatrix4(w,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Uf=256,Vx=3,Hx=20,np=256,ip=16,Wx=3,Xx=new P,qx=new ue;class wr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $h(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:o=Xx}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:h,autoClearDepth:d,autoClearStencil:p}=a,_=t.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null)t.background=a.getClearColor(qx);let b=new So(n,i,c);if(b.position.copy(o),b.update(a,t),a.autoClear=u,a.autoClearColor=h,a.autoClearDepth=d,a.autoClearStencil=p,t.background=_,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uf,go(t))}_fromTexture(t,e){if(t.mapping===Ns||t.mapping===as)this._setSize(t.image.length===0?Uf:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=el(t,!1,!1),n=Math.log2(t)-Vx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=el(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=Yx(),this._integrationMaterial=$x();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/ip);for(let r=0;r<=n;r++){let o=wr.lodToRoughness(r,n);if(r>n-Wx)s.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let a=o>0?Math.log2(e)+0.5*Math.log2(6/(np*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=Zx();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function Yx(){return Tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${np}u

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
	`)}function $x(){return Tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ip}},`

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
	`)}function Zx(){return Tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hx}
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
	`)}function Jx(t){let e=new WeakMap,n=new WeakMap,i=null;function s(d,p=!1){if(d===null||d===void 0)return null;if(p)return o(d);return r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===fo||p===po)if(e.has(d)){let _=e.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let b=new nl(_.height);return b.fromEquirectangularTexture(t,d),e.set(d,b),d.addEventListener("dispose",c),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,_=p===fo||p===po,b=p===Ns||p===as;if(_||b){let m=n.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g){if(i===null)i=new wr(t);return m=_?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture}else if(m!==void 0)return m.texture;else{let w=d.image;if(_&&w&&w.height>0||b&&w&&l(w)){if(i===null)i=new wr(t);return m=_?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",u),m.texture}else return null}}}return d}function a(d,p){if(p===fo)d.mapping=Ns;else if(p===po)d.mapping=as;return d}function l(d){let p=0,_=6;for(let b=0;b<_;b++)if(d[b]!==void 0)p++;return p===_}function c(d){let p=d.target;p.removeEventListener("dispose",c);let _=e.get(p);if(_!==void 0)e.delete(p),_.dispose()}function u(d){let p=d.target;p.removeEventListener("dispose",u);let _=n.get(p);if(_!==void 0)n.delete(p),_.dispose()}function h(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:h}}function Kx(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Ri("WebGLRenderer: "+i+" extension not supported.");return s}}}function jx(t,e,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((_)=>delete s[_]);function a(_){l(_.target)}function l(_){if(_.index!==null)e.remove(_.index);for(let m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let b=r.get(_);if(b)e.remove(b),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,b){if(s[b.id]!==void 0)return b;return b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),n.memory.geometries++,b}function u(_){let b=_.attributes;for(let m in b)e.update(b[m],t.ARRAY_BUFFER)}function h(_){let b=_.index,m=_.attributes.position,g=0;if(m===void 0)return;let w=b!==null?b.count:m.count-1,S=new(m.count>=65535?Pa:Ca)(Math.ceil(w/3)*6,1),E=S.array;if(b!==null){let f=b.array;g=b.version;for(let v=0,R=0;v<w;v+=3){let D=f[v+0],I=f[v+1],k=f[v+2];E[R++]=D,E[R++]=I,E[R++]=I,E[R++]=k,E[R++]=k,E[R++]=D}}else{g=m.version;for(let f=0,v=0;f<w;f+=3){let R=f+0,D=f+1,I=f+2;E[v++]=R,E[v++]=D,E[v++]=D,E[v++]=I,E[v++]=I,E[v++]=R}}S.version=g;let T=r.get(_);if(T)e.remove(T);r.set(_,S)}function d(_){let b=r.get(_);if(b){let m=_.index;if(m!==null){if(b.version<m.version)h(_)}}else h(_);return r.get(_)}function p(){for(let _ in s){let b=s[_].deref();if(b!==void 0)l(b)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function Qx(t,e,n){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){t.drawElements(i,d,r,h*o),n.update(d,i,1)}function c(h,d,p){if(p===0)return;t.drawElementsInstanced(i,d,r,h*o,p),n.update(d,i,p)}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let b=0;for(let m=0;m<p;m++)b+=d[m];n.update(b,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function tb(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function eb(t,e,n){let i=new WeakMap,s=new He;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let R=function(){f.dispose(),i.delete(a),a.removeEventListener("dispose",R)};if(d!==void 0)d.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;if(p===!0)M=1;if(_===!0)M=2;if(b===!0)M=3;let S=a.attributes.position.count*M,E=1;if(S>e.maxTextureSize)E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize;let T=new Float32Array(S*E*4*h),f=new Aa(T,S,E,h);f.type=Di,f.needsUpdate=!0;let v=M*4;for(let D=0;D<h;D++){let I=m[D],k=g[D],U=w[D],F=S*E*4*D;for(let W=0;W<I.count;W++){let K=W*v;if(p===!0)s.fromBufferAttribute(I,W),T[F+K+0]=s.x,T[F+K+1]=s.y,T[F+K+2]=s.z,T[F+K+3]=0;if(_===!0)s.fromBufferAttribute(k,W),T[F+K+4]=s.x,T[F+K+5]=s.y,T[F+K+6]=s.z,T[F+K+7]=0;if(b===!0)s.fromBufferAttribute(U,W),T[F+K+8]=s.x,T[F+K+9]=s.y,T[F+K+10]=s.z,T[F+K+11]=U.itemSize===4?s.w:1}}d={count:h,texture:f,size:new lt(S,E)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function nb(t,e,n,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u)e.update(d),r.set(d,u);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==u){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,u)}}if(c.isSkinnedMesh){let p=c.skeleton;if(r.get(p)!==u)p.update(),r.set(p,u)}return d}function a(){r=new WeakMap}function l(c){let u=c.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:o,dispose:a}}var ib={[xc]:"LINEAR_TONE_MAPPING",[bc]:"REINHARD_TONE_MAPPING",[vc]:"CINEON_TONE_MAPPING",[uo]:"ACES_FILMIC_TONE_MAPPING",[Sc]:"AGX_TONE_MAPPING",[Mc]:"NEUTRAL_TONE_MAPPING",[yc]:"CUSTOM_TONE_MAPPING"};function sb(t,e,n,i,s,r){let o=new oi(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Nn;u.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let h=new Rh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Qe(u,h),p=new Ja(-1,1,1,-1,0,1),_=null,b=null,m=!1,g,w=null,M=[],S=!1,E=performance.now();this.setSize=function(T,f){if(o.setSize(T,f),a!==null)a.setSize(T,f);if(l!==null)l.setSize(T,f);for(let v=0;v<M.length;v++){let R=M[v];if(R.setSize)R.setSize(T,f)}},this.setEffects=function(T){M=T,S=M.length>0&&M[0].isRenderPass===!0;let{width:f,height:v}=o;if(M.length>0&&a===null)a=new oi(f,v,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),l=new oi(f,v,{type:Ni,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&M.some((D)=>D.needsDepthTexture===!0);if(R!==(o.depthTexture!==null)){if(R===!0&&c===null){if(c=new hs(f,v),r===!0)c.format=Ki,c.type=Ls}o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R}for(let D=0;D<M.length;D++){let I=M[D];if(I.setSize)I.setSize(f,v);if(R&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(T,f){if(m)return!1;if(T.toneMapping===Ii&&M.length===0)return!1;if(w=f,f!==null){let{width:v,height:R}=f;if(o.width!==v||o.height!==R)this.setSize(v,R)}if(S===!1)T.setRenderTarget(o);return g=T.toneMapping,T.toneMapping=Ii,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=g,m=!0;let f=performance.now(),v=(f-E)/1000;E=f;let R=o,D=a;for(let I=0;I<M.length;I++){let k=M[I];if(k.enabled===!1)continue;if(k.render(T,D,R,v),k.needsSwap!==!1)R=D,D=D===a?l:a}if(_!==T.outputColorSpace||b!==T.toneMapping){if(_=T.outputColorSpace,b=T.toneMapping,h.defines={},be.getTransfer(_)===ke)h.defines.SRGB_TRANSFER="";let I=ib[b];if(I)h.defines[I]="";h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,T.setRenderTarget(w),T.render(d,p),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();u.dispose(),h.dispose()}}var sp=new xn,rp=new hs(1,1),op=new Fa(1),ap=new Aa,lp=new yh,cp=new La,Ff=[],Of=[],Bf=new Float32Array(16),kf=new Float32Array(9),zf=new Float32Array(4);function Er(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Ff[s];if(r===void 0)r=new Float32Array(s),Ff[s]=r;if(e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function fn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function pn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function il(t,e){let n=Of[e];if(n===void 0)n=new Int32Array(e),Of[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function rb(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function ob(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(fn(n,e))return;t.uniform2fv(this.addr,e),pn(n,e)}}function ab(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(fn(n,e))return;t.uniform3fv(this.addr,e),pn(n,e)}}function lb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(fn(n,e))return;t.uniform4fv(this.addr,e),pn(n,e)}}function cb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(fn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),pn(n,e)}else{if(fn(n,i))return;zf.set(i),t.uniformMatrix2fv(this.addr,!1,zf),pn(n,i)}}function hb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(fn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),pn(n,e)}else{if(fn(n,i))return;kf.set(i),t.uniformMatrix3fv(this.addr,!1,kf),pn(n,i)}}function ub(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(fn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),pn(n,e)}else{if(fn(n,i))return;Bf.set(i),t.uniformMatrix4fv(this.addr,!1,Bf),pn(n,i)}}function db(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function fb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(fn(n,e))return;t.uniform2iv(this.addr,e),pn(n,e)}}function pb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(fn(n,e))return;t.uniform3iv(this.addr,e),pn(n,e)}}function mb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(fn(n,e))return;t.uniform4iv(this.addr,e),pn(n,e)}}function gb(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function _b(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(fn(n,e))return;t.uniform2uiv(this.addr,e),pn(n,e)}}function xb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(fn(n,e))return;t.uniform3uiv(this.addr,e),pn(n,e)}}function bb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(fn(n,e))return;t.uniform4uiv(this.addr,e),pn(n,e)}}function sl(t){if(t.version===0)t.compareFunction=dh,t.needsUpdate=!0;return t}function vb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=sl(rp);else r=sp;n.setTexture2D(e||r,s)}function yb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||lp,s)}function Sb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=sl(op);else r=cp;n.setTextureCube(e||r,s)}function Mb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||ap,s)}function wb(t){switch(t){case 5126:return rb;case 35664:return ob;case 35665:return ab;case 35666:return lb;case 35674:return cb;case 35675:return hb;case 35676:return ub;case 5124:case 35670:return db;case 35667:case 35671:return fb;case 35668:case 35672:return pb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return _b;case 36295:return xb;case 36296:return bb;case 35678:case 36198:case 36298:case 36306:case 35682:return vb;case 35679:case 36299:case 36307:return yb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return Mb}}function Tb(t,e){t.uniform1fv(this.addr,e)}function Eb(t,e){let n=Er(e,this.size,2);t.uniform2fv(this.addr,n)}function Ab(t,e){let n=Er(e,this.size,3);t.uniform3fv(this.addr,n)}function Rb(t,e){let n=Er(e,this.size,4);t.uniform4fv(this.addr,n)}function Cb(t,e){let n=Er(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Pb(t,e){let n=Er(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Ib(t,e){let n=Er(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Db(t,e){t.uniform1iv(this.addr,e)}function Nb(t,e){t.uniform2iv(this.addr,e)}function Lb(t,e){t.uniform3iv(this.addr,e)}function Ub(t,e){t.uniform4iv(this.addr,e)}function Fb(t,e){t.uniform1uiv(this.addr,e)}function Ob(t,e){t.uniform2uiv(this.addr,e)}function Bb(t,e){t.uniform3uiv(this.addr,e)}function kb(t,e){t.uniform4uiv(this.addr,e)}function zb(t,e,n){let i=this.cache,s=e.length,r=il(n,s);if(!fn(i,r))t.uniform1iv(this.addr,r),pn(i,r);let o;if(this.type===t.SAMPLER_2D_SHADOW)o=sl(rp);else o=sp;for(let a=0;a!==s;++a)n.setTexture2D(e[a]||o,r[a])}function Gb(t,e,n){let i=this.cache,s=e.length,r=il(n,s);if(!fn(i,r))t.uniform1iv(this.addr,r),pn(i,r);for(let o=0;o!==s;++o)n.setTexture3D(e[o]||lp,r[o])}function Vb(t,e,n){let i=this.cache,s=e.length,r=il(n,s);if(!fn(i,r))t.uniform1iv(this.addr,r),pn(i,r);let o;if(this.type===t.SAMPLER_CUBE_SHADOW)o=sl(op);else o=cp;for(let a=0;a!==s;++a)n.setTextureCube(e[a]||o,r[a])}function Hb(t,e,n){let i=this.cache,s=e.length,r=il(n,s);if(!fn(i,r))t.uniform1iv(this.addr,r),pn(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||ap,r[o])}function Wb(t){switch(t){case 5126:return Tb;case 35664:return Eb;case 35665:return Ab;case 35666:return Rb;case 35674:return Cb;case 35675:return Pb;case 35676:return Ib;case 5124:case 35670:return Db;case 35667:case 35671:return Nb;case 35668:case 35672:return Lb;case 35669:case 35673:return Ub;case 5125:return Fb;case 36294:return Ob;case 36295:return Bb;case 36296:return kb;case 35678:case 36198:case 36298:case 36306:case 35682:return zb;case 35679:case 36299:case 36307:return Gb;case 35680:case 36300:case 36308:case 36293:return Vb;case 36289:case 36303:case 36311:case 36292:return Hb}}class hp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wb(e.type)}}class up{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wb(e.type)}}class dp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(t,e[o.id],n)}}}var Xh=/(\w+)(\])?(\[|\.)?/g;function Gf(t,e){t.seq.push(e),t.map[e.id]=e}function Xb(t,e,n){let i=t.name,s=i.length;Xh.lastIndex=0;while(!0){let r=Xh.exec(i),o=Xh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){Gf(n,c===void 0?new hp(a,t,e):new up(a,t,e));break}else{let h=n.map[a];if(h===void 0)h=new dp(a),Gf(n,h);n=h}}}class Eo{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=t.getActiveUniform(e,r),a=t.getUniformLocation(e,o.name);Xb(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let o=e[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function Vf(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var qb=37297,Yb=0;function $b(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Hf=new re;function Zb(t){be._getMatrix(Hf,be.workingColorSpace,t);let e=`mat3( ${Hf.elements.map((n)=>n.toFixed(4))} )`;switch(be.getTransfer(t)){case ch:return[e,"LinearTransferOETF"];case ke:return[e,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Wf(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+$b(t.getShaderSource(e),a)}else return r}function Jb(t,e){let n=Zb(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kb={[xc]:"Linear",[bc]:"Reinhard",[vc]:"Cineon",[uo]:"ACESFilmic",[Sc]:"AgX",[Mc]:"Neutral",[yc]:"Custom"};function jb(t,e){let n=Kb[e];if(n===void 0)return te("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var tl=new P;function Qb(){be.getLuminanceCoefficients(tl);let t=tl.x.toFixed(4),e=tl.y.toFixed(4),n=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function tv(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function ev(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function nv(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;if(r.type===t.FLOAT_MAT2)a=2;if(r.type===t.FLOAT_MAT3)a=3;if(r.type===t.FLOAT_MAT4)a=4;n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function To(t){return t!==""}function Xf(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qf(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(t){return t.replace(iv,sv)}function sv(t,e){let n=de[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yh(n)}var rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(t){return t.replace(rv,ov)}function ov(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $f(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var av={[co]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function lv(t){return av[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cv={[as]:"ENVMAP_MODE_REFRACTION"};function hv(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return cv[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uv={[Yd]:"ENVMAP_BLENDING_MULTIPLY",[$d]:"ENVMAP_BLENDING_MIX",[Zd]:"ENVMAP_BLENDING_ADD"};function dv(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return uv[t.combine]||"ENVMAP_BLENDING_NONE"}function fv(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=lv(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=hv(n),h=dv(n),d=tv(n),p=ev(r),_=s.createProgram(),b,m,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(To).join(`
`),b.length>0)b+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(To).join(`
`),m.length>0)m+=`
`}else b=[$f(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),m=[$f(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ii?"#define TONE_MAPPING":"",n.toneMapping!==Ii?de.tonemapping_pars_fragment:"",n.toneMapping!==Ii?jb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Jb("linearToOutputTexel",n.outputColorSpace),Qb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(To).join(`
`);if(o=Yh(o),o=Xf(o,n),o=qf(o,n),a=Yh(a),a=Xf(a,n),a=qf(a,n),o=Yf(o),a=Yf(a),n.isRawShaderMaterial!==!0)g=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",n.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let w=g+b+o,M=g+m+a,S=Vf(s,s.VERTEX_SHADER,w),E=Vf(s,s.FRAGMENT_SHADER,M);if(s.attachShader(_,S),s.attachShader(_,E),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function T(D){if(t.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(E)||"",F=I.trim(),W=k.trim(),K=U.trim(),O=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,_,S,E);else{let V=Wf(s,S,"vertex"),Z=Wf(s,E,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+V+`
`+Z)}else if(F!=="")te("WebGLProgram: Program Info Log:",F);else if(W===""||K==="")q=!1;if(q)D.diagnostics={runnable:O,programLog:F,vertexShader:{log:W,prefix:b},fragmentShader:{log:K,prefix:m}}}s.deleteShader(S),s.deleteShader(E),f=new Eo(s,_),v=nv(s,_)}let f;this.getUniforms=function(){if(f===void 0)T(this);return f};let v;this.getAttributes=function(){if(v===void 0)T(this);return v};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(_,qb);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Yb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=E,this}var pv=0;class fp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new pp(t),e.set(t,n);return n}}class pp{constructor(t){this.id=pv++,this.code=t,this.usedTimes=0}}function mv(t){return t===Fs||t===wa||t===Ta}function gv(t,e,n,i,s,r){let o=new Ra,a=new fp,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){if(l.add(f),f===0)return"uv";return`uv${f}`}function _(f,v,R,D,I,k){let U=D.fog,F=I.geometry,W=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?D.environment:null,K=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,O=e.get(f.envMap||W,K),q=d[f.type],V=i.precision;if(f.precision!==null){if(V=i.getMaxPrecision(f.precision),V!==f.precision)te("WebGLProgram.getParameters:",f.precision,"not supported, using",V,"instead.")}let Z=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ct=Z!==void 0?Z.length:0,xt=0;if(F.morphAttributes.position!==void 0)xt=1;if(F.morphAttributes.normal!==void 0)xt=2;if(F.morphAttributes.color!==void 0)xt=3;let j,rt,It,ot;if(q){let Et=Fi[q];j=Et.vertexShader,rt=Et.fragmentShader}else{j=f.vertexShader,rt=f.fragmentShader;let Et=a.getVertexShaderStage(f),pe=a.getFragmentShaderStage(f);a.update(f,Et,pe),It=Et.id,ot=pe.id}let ft=t.getRenderTarget(),ut=t.state.buffers.depth.getReversed(),Kt=I.isInstancedMesh===!0,zt=I.isBatchedMesh===!0,Ft=!!f.map,Zt=!!f.matcap,tt=!!O,st=tt&&O.isPMREMTexture===!0,ht=!!f.aoMap,wt=!!f.lightMap,Mt=!!f.bumpMap&&f.wireframe===!1,Gt=!!f.normalMap,Vt=!!f.displacementMap,he=!!f.emissiveMap,fe=!!f.metalnessMap,Te=!!f.roughnessMap,L=f.anisotropy>0,hn=f.clearcoat>0,ae=f.diffuseRoughness>0,nn=f.dispersion>0,bt=f.retroreflectivity>0,Ie=f.iridescence>0,jt=f.sheen>0,ie=f.transmission>0,un=L&&!!f.anisotropyMap,A=hn&&!!f.clearcoatMap,x=hn&&!!f.clearcoatNormalMap,B=hn&&!!f.clearcoatRoughnessMap,it=ae&&!!f.diffuseRoughnessMap,et=Ie&&!!f.iridescenceMap,mt=Ie&&!!f.iridescenceThicknessMap,vt=jt&&!!f.sheenColorMap,Y=jt&&!!f.sheenRoughnessMap,Q=!!f.specularMap,_t=!!f.specularColorMap,Yt=!!f.specularIntensityMap,C=ie&&!!f.transmissionMap,J=ie&&!!f.thicknessMap,nt=!!f.gradientMap,pt=!!f.alphaMap,Tt=f.alphaTest>0,Rt=!!f.alphaHash,Dt=!!f.extensions,gt=Ii;if(f.toneMapped){if(ft===null||ft.isXRRenderTarget===!0)gt=t.toneMapping}let le=st?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ht={shaderID:q,shaderType:f.type,shaderName:f.name,vertexShader:j,fragmentShader:rt,defines:f.defines,customVertexShaderID:It,customFragmentShaderID:ot,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:V,batching:zt,batchingColor:zt&&I._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&I.instanceColor!==null,instancingMorph:Kt&&I.morphTexture!==null,outputColorSpace:ft===null?t.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ft,matcap:Zt,envMap:tt,envMapMode:tt&&O.mapping,envMapPMREM:st,envMapMaxLod:st?le.length-1:null,envMapSize:st?le[0].width:null,aoMap:ht,lightMap:wt,bumpMap:Mt,normalMap:Gt,displacementMap:Vt,emissiveMap:he,normalMapObjectSpace:Gt&&f.normalMapType===af,normalMapTangentSpace:Gt&&f.normalMapType===ah,packedNormalMap:Gt&&f.normalMapType===ah&&mv(f.normalMap.format),metalnessMap:fe,roughnessMap:Te,anisotropy:L,anisotropyMap:un,clearcoat:hn,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:B,diffuseRoughness:ae,diffuseRoughnessMap:it,dispersion:nn,retroreflection:bt,iridescence:Ie,iridescenceMap:et,iridescenceThicknessMap:mt,sheen:jt,sheenColorMap:vt,sheenRoughnessMap:Y,specularMap:Q,specularColorMap:_t,specularIntensityMap:Yt,transmission:ie,transmissionMap:C,thicknessMap:J,gradientMap:nt,opaque:f.transparent===!1&&f.blending===ho&&f.alphaToCoverage===!1,alphaMap:pt,alphaTest:Tt,alphaHash:Rt,combine:f.combine,mapUv:Ft&&p(f.map.channel),aoMapUv:ht&&p(f.aoMap.channel),lightMapUv:wt&&p(f.lightMap.channel),bumpMapUv:Mt&&p(f.bumpMap.channel),normalMapUv:Gt&&p(f.normalMap.channel),displacementMapUv:Vt&&p(f.displacementMap.channel),emissiveMapUv:he&&p(f.emissiveMap.channel),metalnessMapUv:fe&&p(f.metalnessMap.channel),roughnessMapUv:Te&&p(f.roughnessMap.channel),anisotropyMapUv:un&&p(f.anisotropyMap.channel),clearcoatMapUv:A&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(f.sheenRoughnessMap.channel),specularMapUv:Q&&p(f.specularMap.channel),specularColorMapUv:_t&&p(f.specularColorMap.channel),specularIntensityMapUv:Yt&&p(f.specularIntensityMap.channel),transmissionMapUv:C&&p(f.transmissionMap.channel),thicknessMapUv:J&&p(f.thicknessMap.channel),alphaMapUv:pt&&p(f.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Gt||L),vertexNormals:!!F.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Ft||pt),fog:!!U,useFog:f.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||F.attributes.normal===void 0&&Gt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ut,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:xt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter((Et)=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:gt,decodeVideoTexture:Ft&&f.map.isVideoTexture===!0&&be.getTransfer(f.map.colorSpace)===ke,decodeVideoTextureEmissive:he&&f.emissiveMap.isVideoTexture===!0&&be.getTransfer(f.emissiveMap.colorSpace)===ke,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===si,flipSided:f.side===Tn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Dt&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&f.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function b(f){let v=[];if(f.shaderID)v.push(f.shaderID);else v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID);if(f.defines!==void 0)for(let R in f.defines)v.push(R),v.push(f.defines[R]);if(f.isRawShaderMaterial===!1)m(v,f),g(v,f);return v.push(f.customProgramCacheKey),v.join()}function m(f,v){f.push(v.precision),f.push(v.outputColorSpace),f.push(v.envMapMode),f.push(v.envMapPMREM),f.push(v.envMapMaxLod),f.push(v.envMapSize),f.push(v.mapUv),f.push(v.alphaMapUv),f.push(v.lightMapUv),f.push(v.aoMapUv),f.push(v.bumpMapUv),f.push(v.normalMapUv),f.push(v.displacementMapUv),f.push(v.emissiveMapUv),f.push(v.metalnessMapUv),f.push(v.roughnessMapUv),f.push(v.anisotropyMapUv),f.push(v.clearcoatMapUv),f.push(v.clearcoatNormalMapUv),f.push(v.clearcoatRoughnessMapUv),f.push(v.diffuseRoughnessMapUv),f.push(v.iridescenceMapUv),f.push(v.iridescenceThicknessMapUv),f.push(v.sheenColorMapUv),f.push(v.sheenRoughnessMapUv),f.push(v.specularMapUv),f.push(v.specularColorMapUv),f.push(v.specularIntensityMapUv),f.push(v.transmissionMapUv),f.push(v.thicknessMapUv),f.push(v.combine),f.push(v.fogExp2),f.push(v.sizeAttenuation),f.push(v.morphTargetsCount),f.push(v.numSunLights),f.push(v.numDirLights),f.push(v.numPointLights),f.push(v.numSpotLights),f.push(v.numSpotLightMaps),f.push(v.numHemiLights),f.push(v.numRectAreaLights),f.push(v.numSunLightShadows),f.push(v.numDirLightShadows),f.push(v.numPointLightShadows),f.push(v.numSpotLightShadows),f.push(v.numSpotLightShadowsWithMaps),f.push(v.numLightProbeGrids),f.push(v.shadowMapType),f.push(v.toneMapping),f.push(v.numClippingPlanes),f.push(v.numClipIntersection),f.push(v.depthPacking)}function g(f,v){if(o.disableAll(),v.instancing)o.enable(0);if(v.instancingColor)o.enable(1);if(v.instancingMorph)o.enable(2);if(v.matcap)o.enable(3);if(v.envMap)o.enable(4);if(v.normalMapObjectSpace)o.enable(5);if(v.normalMapTangentSpace)o.enable(6);if(v.clearcoat)o.enable(7);if(v.iridescence)o.enable(8);if(v.alphaTest)o.enable(9);if(v.vertexColors)o.enable(10);if(v.vertexAlphas)o.enable(11);if(v.vertexUv1s)o.enable(12);if(v.vertexUv2s)o.enable(13);if(v.vertexUv3s)o.enable(14);if(v.vertexTangents)o.enable(15);if(v.anisotropy)o.enable(16);if(v.alphaHash)o.enable(17);if(v.batching)o.enable(18);if(v.dispersion)o.enable(19);if(v.retroreflection)o.enable(24);if(v.diffuseRoughness)o.enable(25);if(v.batchingColor)o.enable(20);if(v.gradientMap)o.enable(21);if(v.packedNormalMap)o.enable(22);if(v.vertexNormals)o.enable(23);if(f.push(o.mask),o.disableAll(),v.fog)o.enable(0);if(v.useFog)o.enable(1);if(v.flatShading)o.enable(2);if(v.logarithmicDepthBuffer)o.enable(3);if(v.reversedDepthBuffer)o.enable(4);if(v.skinning)o.enable(5);if(v.morphTargets)o.enable(6);if(v.morphNormals)o.enable(7);if(v.morphColors)o.enable(8);if(v.premultipliedAlpha)o.enable(9);if(v.shadowMapEnabled)o.enable(10);if(v.doubleSided)o.enable(11);if(v.flipSided)o.enable(12);if(v.useDepthPacking)o.enable(13);if(v.dithering)o.enable(14);if(v.transmission)o.enable(15);if(v.sheen)o.enable(16);if(v.opaque)o.enable(17);if(v.pointsUvs)o.enable(18);if(v.decodeVideoTexture)o.enable(19);if(v.decodeVideoTextureEmissive)o.enable(20);if(v.alphaToCoverage)o.enable(21);if(v.numLightProbeGrids>0)o.enable(22);if(v.hasPositionAttribute)o.enable(23);f.push(o.mask)}function w(f){let v=d[f.type],R;if(v){let D=Fi[v];R=Tf.clone(D.uniforms)}else R=f.uniforms;return R}function M(f,v){let R=u.get(v);if(R!==void 0)++R.usedTimes;else R=new fv(t,v,f,s),c.push(R),u.set(v,R);return R}function S(f){if(--f.usedTimes===0){let v=c.indexOf(f);c[v]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function E(f){a.remove(f)}function T(){a.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:w,acquireProgram:M,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:T}}function _v(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);if(a===void 0)a={},t.set(o,a);return a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function xv(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function Zf(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function Jf(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(d){let p=0;if(d.isInstancedMesh)p+=2;if(d.isSkinnedMesh)p+=1;return p}function a(d,p,_,b,m,g){let w=t[e];if(w===void 0)w={id:d.id,object:d,geometry:p,material:_,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:g},t[e]=w;else w.id=d.id,w.object=d,w.geometry=p,w.material=_,w.materialVariant=o(d),w.groupOrder=b,w.renderOrder=d.renderOrder,w.z=m,w.group=g;return e++,w}function l(d,p,_,b,m,g,w){if(w.reversedDepth===!0)m=-m;let M=a(d,p,_,b,m,g);if(_.transmission>0)i.push(M);else if(_.transparent===!0)s.push(M);else n.push(M)}function c(d,p,_,b,m,g){let w=a(d,p,_,b,m,g);if(_.transmission>0)i.unshift(w);else if(_.transparent===!0)s.unshift(w);else n.unshift(w)}function u(d,p){if(n.length>1)n.sort(d||xv);if(i.length>1)i.sort(p||Zf);if(s.length>1)s.sort(p||Zf)}function h(){for(let d=e,p=t.length;d<p;d++){let _=t[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function bv(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;if(r===void 0)o=new Jf,t.set(i,[o]);else if(s>=r.length)o=new Jf,r.push(o);else o=r[s];return o}function n(){t=new WeakMap}return{get:e,dispose:n}}function vv(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new P,color:new ue};break;case"SpotLight":n={position:new P,direction:new P,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new ue,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":n={color:new ue,position:new P,halfWidth:new P,halfHeight:new P};break}return t[e.id]=n,n}}}function yv(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var Sv=0;function Mv(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function wv(t){let e=new vv,n=yv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Ue,o=new Ue;function a(c){let u=0,h=0,d=0,p=0,_=0,b=0,m=0,g=0,w=0,M=0,S=0,E=0,T=0,f=0,v=0,R=0;c.sort(Mv);for(let I=0,k=c.length;I<k;I++){let U=c[I],{color:F,intensity:W,distance:K}=U,O=null;if(U.shadow&&U.shadow.map)if(U.shadow.map.texture.format===Fs)O=U.shadow.map.texture;else O=U.shadow.map.depthTexture||U.shadow.map.texture;if(U.isAmbientLight)u+=F.r*W,h+=F.g*W,d+=F.b*W;else if(U.isSunLight){let q=e.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let V=U.shadow,Z=n.get(U);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[_]=Z,i.sunShadowMap[_]=O;let Ct=V.getViewportCount();for(let xt=0;xt<Ct;xt++)i.sunShadowMatrix[b+xt]=V.getMatrix(xt),i.sunShadowCascade[b+xt]=V._cascadeData[xt];b+=Ct,_++}i.sun[p]=q,p++}else if(U.isDirectionalLight){let q=e.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let V=U.shadow,Z=n.get(U);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.directionalShadow[m]=Z,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=U.shadow.matrix,E++}i.directional[m]=q,m++}else if(U.isSpotLight){let q=e.get(U);q.position.setFromMatrixPosition(U.matrixWorld),q.color.copy(F).multiplyScalar(W),q.distance=K,q.coneCos=Math.cos(U.angle),q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),q.decay=U.decay,i.spot[w]=q;let V=U.shadow;if(U.map){if(i.spotLightMap[v]=U.map,v++,V.updateMatrices(U),U.castShadow)R++}if(i.spotLightMatrix[w]=V.matrix,U.castShadow){let Z=n.get(U);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.spotShadow[w]=Z,i.spotShadowMap[w]=O,f++}w++}else if(U.isRectAreaLight){let q=e.get(U);q.color.copy(F).multiplyScalar(W),q.halfWidth.set(U.width*0.5,0,0),q.halfHeight.set(0,U.height*0.5,0),i.rectArea[M]=q,M++}else if(U.isPointLight){let q=e.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),q.distance=U.distance,q.decay=U.decay,U.castShadow){let V=U.shadow,Z=n.get(U);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=U.shadow.matrix,T++}i.point[g]=q,g++}else if(U.isHemisphereLight){let q=e.get(U);q.skyColor.copy(U.color).multiplyScalar(W),q.groundColor.copy(U.groundColor).multiplyScalar(W),i.hemi[S]=q,S++}}if(M>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2;else i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let D=i.hash;if(D.sunLength!==p||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==w||D.rectAreaLength!==M||D.hemiLength!==S||D.numSunShadows!==_||D.numDirectionalShadows!==E||D.numPointShadows!==T||D.numSpotShadows!==f||D.numSpotMaps!==v)i.sun.length=p,i.directional.length=m,i.spot.length=w,i.rectArea.length=M,i.point.length=g,i.hemi.length=S,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+v-R,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=R,D.sunLength=p,D.directionalLength=m,D.pointLength=g,D.spotLength=w,D.rectAreaLength=M,D.hemiLength=S,D.numSunShadows=_,D.numDirectionalShadows=E,D.numPointShadows=T,D.numSpotShadows=f,D.numSpotMaps=v,i.version=Sv++}function l(c,u){let h=0,d=0,p=0,_=0,b=0,m=0,g=u.matrixWorldInverse;for(let w=0,M=c.length;w<M;w++){let S=c[w];if(S.isSunLight){let E=i.sun[h];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),h++}else if(S.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(S.isSpotLight){let E=i.spot[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),_++}else if(S.isRectAreaLight){let E=i.rectArea[b];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(S.width*0.5,0,0),E.halfHeight.set(0,S.height*0.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),b++}else if(S.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Kf(t){let e=new wv(t),n=[],i=[],s=[];function r(h){u.camera=h,n.length=0,i.length=0,s.length=0}function o(h){if(h.isLightProbeGrid)s.push(h);else n.push(h)}function a(h){i.push(h)}function l(){e.setup(n),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(n,h)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Tv(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;if(o===void 0)a=new Kf(t),e.set(s,[a]);else if(r>=o.length)a=new Kf(t),o.push(a);else a=o[r];return a}function i(){e=new WeakMap}return{get:n,dispose:i}}var Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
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
}`,Rv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Cv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],jf=new Ue,wo=new P,qh=new P;function Pv(t,e,n){let i=new Ps,s=new lt,r=new lt,o=new He,a=new Ch,l=new Ph,c={},u=n.maxTextureSize,h={[xr]:Tn,[Tn]:xr,[si]:si},d=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Ev,fragmentShader:Av}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let _=new Nn;_.setAttribute("position",new Ci(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let b=new Qe(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=co;let g=this.type;this.render=function(T,f,v){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(T.length===0)return;if(this.type===_a)te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=co;let R=t.getRenderTarget(),D=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),k=t.state;if(k.setBlending(Ds),k.buffers.depth.getReversed()===!0)k.buffers.color.setClear(0,0,0,0);else k.buffers.color.setClear(1,1,1,1);k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=g!==this.type;if(U)f.traverse(function(F){if(F.material)if(Array.isArray(F.material))F.material.forEach((W)=>W.needsUpdate=!0);else F.material.needsUpdate=!0});for(let F=0,W=T.length;F<W;F++){let K=T[F],O=K.shadow;if(O===void 0){te("WebGLShadowMap:",K,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let q=O.getFrameExtents();if(s.multiply(q),r.copy(O.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/q.x),s.x=r.x*q.x,O.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/q.y),s.y=r.y*q.y,O.mapSize.y=r.y}let V=t.state.buffers.depth.getReversed();if(O.camera._reversedDepth=V,O.map===null||U===!0){if(O.map!==null){if(O.map.depthTexture!==null)O.map.depthTexture.dispose(),O.map.depthTexture=null;O.map.dispose()}if(this.type===_r){if(K.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new oi(s.x,s.y,{format:Fs,type:Ni,minFilter:ri,magFilter:ri,generateMipmaps:!1}),O.map.texture.name=K.name+".shadowMap",O.map.depthTexture=new hs(s.x,s.y,Di),O.map.depthTexture.name=K.name+".shadowMapDepth",O.map.depthTexture.format=Us,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=$n,O.map.depthTexture.magFilter=$n}else{if(K.isPointLight)O.map=new nl(s.x),O.map.depthTexture=new Fa(s.x,ls);else O.map=new oi(s.x,s.y),O.map.depthTexture=new hs(s.x,s.y,ls);if(O.map.depthTexture.name=K.name+".shadowMap",O.map.depthTexture.format=Us,this.type===co)O.map.depthTexture.compareFunction=V?uh:hh,O.map.depthTexture.minFilter=ri,O.map.depthTexture.magFilter=ri;else O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=$n,O.map.depthTexture.magFilter=$n}O.camera.updateProjectionMatrix()}if(O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y))O.map.setSize(s.x,s.y);let Z=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();if(K.isPointLight!==!0)O.updateMatrices(K,v);let Ct=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:v.layers;for(let xt=0;xt<Z;xt++){let j=O.getCamera(xt);if(K.isPointLight){let{camera:rt,matrix:It}=O,ot=K.distance||rt.far;if(ot!==rt.far)rt.far=ot,rt.updateProjectionMatrix();wo.setFromMatrixPosition(K.matrixWorld),rt.position.copy(wo),qh.copy(rt.position),qh.add(Rv[xt]),rt.up.copy(Cv[xt]),rt.lookAt(qh),rt.updateMatrixWorld(),It.makeTranslation(-wo.x,-wo.y,-wo.z),jf.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),O._frustum.setFromProjectionMatrix(jf,rt.coordinateSystem,rt.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)t.setRenderTarget(O.map,xt),t.clear();else{if(xt===0)t.setRenderTarget(O.map),t.clear();let rt=O.getViewport(xt);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),k.viewport(o)}i=O.getFrustum(xt),S(f,v,j,K,Ct,this.type)}if(O.isPointLightShadow!==!0&&this.type===_r)w(O,v);O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,t.setRenderTarget(R,D,I)};function w(T,f){let v=e.update(b);if(d.defines.VSM_SAMPLES!==T.blurSamples)d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new oi(s.x,s.y,{format:Fs,type:Ni});else if(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)T.mapPass.setSize(T.map.width,T.map.height);d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(f,null,v,d,b,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(f,null,v,p,b,null)}function M(T,f,v,R){let D=null,I=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)D=I;else if(D=v.isPointLight===!0?l:a,t.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let k=D.uuid,U=f.uuid,F=c[k];if(F===void 0)F={},c[k]=F;let W=F[U];if(W===void 0)W=D.clone(),F[U]=W,f.addEventListener("dispose",E);D=W}if(D.visible=f.visible,D.wireframe=f.wireframe,R===_r)D.side=f.shadowSide!==null?f.shadowSide:f.side;else D.side=f.shadowSide!==null?f.shadowSide:h[f.side];if(D.alphaMap=f.alphaMap,D.alphaTest=f.alphaToCoverage===!0?0.5:f.alphaTest,D.map=f.map,D.clipShadows=f.clipShadows,D.clippingPlanes=f.clippingPlanes,D.clipIntersection=f.clipIntersection,D.displacementMap=f.displacementMap,D.displacementScale=f.displacementScale,D.displacementBias=f.displacementBias,D.wireframeLinewidth=f.wireframeLinewidth,D.linewidth=f.linewidth,v.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let k=t.properties.get(D);k.light=v}return D}function S(T,f,v,R,D,I){if(T.visible===!1)return;if(T.layers.test(D)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&I===_r)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);let F=e.update(T),W=T.material;if(Array.isArray(W)){let K=F.groups;for(let O=0,q=K.length;O<q;O++){let V=K[O],Z=W[V.materialIndex];if(Z&&Z.visible){let Ct=M(T,Z,R,I);T.onBeforeShadow(t,T,f,v,F,Ct,V),t.renderBufferDirect(v,null,F,Ct,T,V),T.onAfterShadow(t,T,f,v,F,Ct,V)}}}else if(W.visible){let K=M(T,W,R,I);T.onBeforeShadow(t,T,f,v,F,K,null),t.renderBufferDirect(v,null,F,K,T,null),T.onAfterShadow(t,T,f,v,F,K,null)}}}let U=T.children;for(let F=0,W=U.length;F<W;F++)S(U[F],f,v,R,D,I)}function E(T){T.target.removeEventListener("dispose",E);for(let v in c){let R=c[v],D=T.target.uuid;if(D in R)R[D].dispose(),delete R[D]}}}function Iv(t,e){function n(){let C=!1,J=new He,nt=null,pt=new He(0,0,0,0);return{setMask:function(Tt){if(nt!==Tt&&!C)t.colorMask(Tt,Tt,Tt,Tt),nt=Tt},setLocked:function(Tt){C=Tt},setClear:function(Tt,Rt,Dt,gt,le){if(le===!0)Tt*=gt,Rt*=gt,Dt*=gt;if(J.set(Tt,Rt,Dt,gt),pt.equals(J)===!1)t.clearColor(Tt,Rt,Dt,gt),pt.copy(J)},reset:function(){C=!1,nt=null,pt.set(-1,0,0,0)}}}function i(){let C=!1,J=!1,nt=null,pt=null,Tt=null;return{setReversed:function(Rt){if(J!==Rt){let Dt=e.get("EXT_clip_control");if(Rt)Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT);else Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);J=Rt;let gt=Tt;Tt=null,this.setClear(gt)}},getReversed:function(){return J},setTest:function(Rt){if(Rt)ut(t.DEPTH_TEST);else Kt(t.DEPTH_TEST)},setMask:function(Rt){if(nt!==Rt&&!C)t.depthMask(Rt),nt=Rt},setFunc:function(Rt){if(J)Rt=gf[Rt];if(pt!==Rt){switch(Rt){case zd:t.depthFunc(t.NEVER);break;case Gd:t.depthFunc(t.ALWAYS);break;case Vd:t.depthFunc(t.LESS);break;case _c:t.depthFunc(t.LEQUAL);break;case Hd:t.depthFunc(t.EQUAL);break;case Wd:t.depthFunc(t.GEQUAL);break;case Xd:t.depthFunc(t.GREATER);break;case qd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}pt=Rt}},setLocked:function(Rt){C=Rt},setClear:function(Rt){if(Tt!==Rt){if(Tt=Rt,J)Rt=1-Rt;t.clearDepth(Rt)}},reset:function(){C=!1,nt=null,pt=null,Tt=null,J=!1}}}function s(){let C=!1,J=null,nt=null,pt=null,Tt=null,Rt=null,Dt=null,gt=null,le=null;return{setTest:function(Ht){if(!C)if(Ht)ut(t.STENCIL_TEST);else Kt(t.STENCIL_TEST)},setMask:function(Ht){if(J!==Ht&&!C)t.stencilMask(Ht),J=Ht},setFunc:function(Ht,Et,pe){if(nt!==Ht||pt!==Et||Tt!==pe)t.stencilFunc(Ht,Et,pe),nt=Ht,pt=Et,Tt=pe},setOp:function(Ht,Et,pe){if(Rt!==Ht||Dt!==Et||gt!==pe)t.stencilOp(Ht,Et,pe),Rt=Ht,Dt=Et,gt=pe},setLocked:function(Ht){C=Ht},setClear:function(Ht){if(le!==Ht)t.clearStencil(Ht),le=Ht},reset:function(){C=!1,J=null,nt=null,pt=null,Tt=null,Rt=null,Dt=null,gt=null,le=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,u={},h={},d={},p=new WeakMap,_=[],b=null,m=!1,g=null,w=null,M=null,S=null,E=null,T=null,f=null,v=new ue(0,0,0),R=0,D=!1,I=null,k=null,U=null,F=null,W=null,K=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,V=t.getParameter(t.VERSION);if(V.indexOf("WebGL")!==-1)q=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=q>=1;else if(V.indexOf("OpenGL ES")!==-1)q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=q>=2;let Z=null,Ct={},xt=t.getParameter(t.SCISSOR_BOX),j=t.getParameter(t.VIEWPORT),rt=new He().fromArray(xt),It=new He().fromArray(j);function ot(C,J,nt,pt){let Tt=new Uint8Array(4),Rt=t.createTexture();t.bindTexture(C,Rt),t.texParameteri(C,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(C,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Dt=0;Dt<nt;Dt++)if(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)t.texImage3D(J,0,t.RGBA,1,1,pt,0,t.RGBA,t.UNSIGNED_BYTE,Tt);else t.texImage2D(J+Dt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Tt);return Rt}let ft={};ft[t.TEXTURE_2D]=ot(t.TEXTURE_2D,t.TEXTURE_2D,1),ft[t.TEXTURE_CUBE_MAP]=ot(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[t.TEXTURE_2D_ARRAY]=ot(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ft[t.TEXTURE_3D]=ot(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(t.DEPTH_TEST),o.setFunc(_c),Gt(!1),Vt(fc),ut(t.CULL_FACE),wt(Ds);function ut(C){if(u[C]!==!0)t.enable(C),u[C]=!0}function Kt(C){if(u[C]!==!1)t.disable(C),u[C]=!1}function zt(C,J){if(C===t.FRAMEBUFFER){if(d[t.DRAW_FRAMEBUFFER]===J&&d[t.READ_FRAMEBUFFER]===J)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,J),d[t.DRAW_FRAMEBUFFER]=J,d[t.READ_FRAMEBUFFER]=J,!0}if(d[C]===J)return!1;return t.bindFramebuffer(C,J),d[C]=J,!0}function Ft(C){if(C===t.FRAMEBUFFER)C=t.DRAW_FRAMEBUFFER;return d[C]||null}function Zt(C,J){let nt=_,pt=!1;if(C){if(nt=p.get(J),nt===void 0)nt=[],p.set(J,nt);let Tt=C.textures;if(nt.length!==Tt.length||nt[0]!==t.COLOR_ATTACHMENT0){for(let Rt=0,Dt=Tt.length;Rt<Dt;Rt++)nt[Rt]=t.COLOR_ATTACHMENT0+Rt;nt.length=Tt.length,pt=!0}}else if(nt[0]!==t.BACK)nt[0]=t.BACK,pt=!0;if(pt)t.drawBuffers(nt)}function tt(C){if(b!==C)return t.useProgram(C),b=C,!0;return!1}let st={[br]:t.FUNC_ADD,[yd]:t.FUNC_SUBTRACT,[Sd]:t.FUNC_REVERSE_SUBTRACT};st[Md]=t.MIN,st[wd]=t.MAX;let ht={[Td]:t.ZERO,[Ed]:t.ONE,[Ad]:t.SRC_COLOR,[Cd]:t.SRC_ALPHA,[Ud]:t.SRC_ALPHA_SATURATE,[Nd]:t.DST_COLOR,[Id]:t.DST_ALPHA,[Rd]:t.ONE_MINUS_SRC_COLOR,[Pd]:t.ONE_MINUS_SRC_ALPHA,[Ld]:t.ONE_MINUS_DST_COLOR,[Dd]:t.ONE_MINUS_DST_ALPHA,[Fd]:t.CONSTANT_COLOR,[Od]:t.ONE_MINUS_CONSTANT_COLOR,[Bd]:t.CONSTANT_ALPHA,[kd]:t.ONE_MINUS_CONSTANT_ALPHA};function wt(C,J,nt,pt,Tt,Rt,Dt,gt,le,Ht){if(C===Ds){if(m===!0)Kt(t.BLEND),m=!1;return}if(m===!1)ut(t.BLEND),m=!0;if(C!==vd){if(C!==g||Ht!==D){if(w!==br||E!==br)t.blendEquation(t.FUNC_ADD),w=br,E=br;if(Ht)switch(C){case ho:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case pc:t.blendFunc(t.ONE,t.ONE);break;case mc:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case gc:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Qt("WebGLState: Invalid blending: ",C);break}else switch(C){case ho:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case pc:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case mc:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",C);break}M=null,S=null,T=null,f=null,v.set(0,0,0),R=0,g=C,D=Ht}return}if(Tt=Tt||J,Rt=Rt||nt,Dt=Dt||pt,J!==w||Tt!==E)t.blendEquationSeparate(st[J],st[Tt]),w=J,E=Tt;if(nt!==M||pt!==S||Rt!==T||Dt!==f)t.blendFuncSeparate(ht[nt],ht[pt],ht[Rt],ht[Dt]),M=nt,S=pt,T=Rt,f=Dt;if(gt.equals(v)===!1||le!==R)t.blendColor(gt.r,gt.g,gt.b,le),v.copy(gt),R=le;g=C,D=!1}function Mt(C,J){C.side===si?Kt(t.CULL_FACE):ut(t.CULL_FACE);let nt=C.side===Tn;if(J)nt=!nt;Gt(nt),C.blending===ho&&C.transparent===!1?wt(Ds):wt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let pt=C.stencilWrite;if(a.setTest(pt),pt)a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass);fe(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ut(t.SAMPLE_ALPHA_TO_COVERAGE):Kt(t.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(C){if(I!==C){if(C)t.frontFace(t.CW);else t.frontFace(t.CCW);I=C}}function Vt(C){if(C!==xd){if(ut(t.CULL_FACE),C!==k)if(C===fc)t.cullFace(t.BACK);else if(C===bd)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Kt(t.CULL_FACE);k=C}function he(C){if(C!==U){if(O)t.lineWidth(C);U=C}}function fe(C,J,nt){if(C){if(ut(t.POLYGON_OFFSET_FILL),F!==J||W!==nt){if(F=J,W=nt,o.getReversed())J=-J,nt=-nt;t.polygonOffset(J,nt)}}else Kt(t.POLYGON_OFFSET_FILL)}function Te(C){if(C)ut(t.SCISSOR_TEST);else Kt(t.SCISSOR_TEST)}function L(C){if(C===void 0)C=t.TEXTURE0+K-1;if(Z!==C)t.activeTexture(C),Z=C}function hn(C,J,nt){if(nt===void 0)if(Z===null)nt=t.TEXTURE0+K-1;else nt=Z;let pt=Ct[nt];if(pt===void 0)pt={type:void 0,texture:void 0},Ct[nt]=pt;if(pt.type!==C||pt.texture!==J){if(Z!==nt)t.activeTexture(nt),Z=nt;t.bindTexture(C,J||ft[C]),pt.type=C,pt.texture=J}}function ae(){let C=Ct[Z];if(C!==void 0&&C.type!==void 0)t.bindTexture(C.type,null),C.type=void 0,C.texture=void 0}function nn(){try{t.compressedTexImage2D(...arguments)}catch(C){Qt("WebGLState:",C)}}function bt(){try{t.compressedTexImage3D(...arguments)}catch(C){Qt("WebGLState:",C)}}function Ie(){try{t.texSubImage2D(...arguments)}catch(C){Qt("WebGLState:",C)}}function jt(){try{t.texSubImage3D(...arguments)}catch(C){Qt("WebGLState:",C)}}function ie(){try{t.compressedTexSubImage2D(...arguments)}catch(C){Qt("WebGLState:",C)}}function un(){try{t.compressedTexSubImage3D(...arguments)}catch(C){Qt("WebGLState:",C)}}function A(){try{t.texStorage2D(...arguments)}catch(C){Qt("WebGLState:",C)}}function x(){try{t.texStorage3D(...arguments)}catch(C){Qt("WebGLState:",C)}}function B(){try{t.texImage2D(...arguments)}catch(C){Qt("WebGLState:",C)}}function it(){try{t.texImage3D(...arguments)}catch(C){Qt("WebGLState:",C)}}function et(C){if(h[C]!==void 0)return h[C];else return t.getParameter(C)}function mt(C,J){if(h[C]!==J)t.pixelStorei(C,J),h[C]=J}function vt(C){if(rt.equals(C)===!1)t.scissor(C.x,C.y,C.z,C.w),rt.copy(C)}function Y(C){if(It.equals(C)===!1)t.viewport(C.x,C.y,C.z,C.w),It.copy(C)}function Q(C,J){let nt=c.get(J);if(nt===void 0)nt=new WeakMap,c.set(J,nt);let pt=nt.get(C);if(pt===void 0)pt=t.getUniformBlockIndex(J,C.name),t.uniformBlockBinding(J,pt,pt),nt.set(C,pt)}function _t(C,J,nt){let Tt=c.get(J).get(C);if(l[Tt]!==nt)t.bindBufferBase(t.UNIFORM_BUFFER,Tt,nt),l[Tt]=nt}function Yt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,Ct={},d={},l={},p=new WeakMap,_=[],b=null,m=!1,g=null,w=null,M=null,S=null,E=null,T=null,f=null,v=new ue(0,0,0),R=0,D=!1,I=null,k=null,U=null,F=null,W=null,rt.set(0,0,t.canvas.width,t.canvas.height),It.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Kt,bindFramebuffer:zt,getBoundFramebuffer:Ft,drawBuffers:Zt,useProgram:tt,setBlending:wt,setMaterial:Mt,setFlipSided:Gt,setCullFace:Vt,setLineWidth:he,setPolygonOffset:fe,setScissorTest:Te,activeTexture:L,bindTexture:hn,unbindTexture:ae,compressedTexImage2D:nn,compressedTexImage3D:bt,texImage2D:B,texImage3D:it,pixelStorei:mt,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:_t,texStorage2D:A,texStorage3D:x,texSubImage2D:Ie,texSubImage3D:jt,compressedTexSubImage2D:ie,compressedTexSubImage3D:un,scissor:vt,viewport:Y,reset:Yt}}function Dv(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,u=new WeakMap,h=new Set,d,p=new WeakMap,_=new Set,b=new FinalizationRegistry((A)=>_.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function g(A,x){return m?new OffscreenCanvas(A,x):so("canvas")}function w(A,x,B){let it=1,et=un(A);if(et.width>B||et.height>B)it=B/Math.max(et.width,et.height);if(it<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let mt=Math.floor(it*et.width),vt=Math.floor(it*et.height);if(d===void 0)d=g(mt,vt);let Y=x?g(mt,vt):d;return Y.width=mt,Y.height=vt,Y.getContext("2d").drawImage(A,0,0,mt,vt),te("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+mt+"x"+vt+")."),Y}else{if("data"in A)te("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+").");return A}return A}function M(A){if(A.type===Di&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function S(A){t.generateMipmap(A)}function E(A){if(A.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function T(A,x,B,it,et,mt=!1){if(A!==null){if(t[A]!==void 0)return t[A];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let vt;if(it){if(vt=e.get("EXT_texture_norm16"),!vt)te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Y=x;if(x===t.RED){if(B===t.FLOAT)Y=t.R32F;if(B===t.HALF_FLOAT)Y=t.R16F;if(B===t.UNSIGNED_BYTE)Y=t.R8;if(B===t.UNSIGNED_SHORT&&vt)Y=vt.R16_EXT;if(B===t.SHORT&&vt)Y=vt.R16_SNORM_EXT}if(x===t.RED_INTEGER){if(B===t.UNSIGNED_BYTE)Y=t.R8UI;if(B===t.UNSIGNED_SHORT)Y=t.R16UI;if(B===t.UNSIGNED_INT)Y=t.R32UI;if(B===t.BYTE)Y=t.R8I;if(B===t.SHORT)Y=t.R16I;if(B===t.INT)Y=t.R32I}if(x===t.RG){if(B===t.FLOAT)Y=t.RG32F;if(B===t.HALF_FLOAT)Y=t.RG16F;if(B===t.UNSIGNED_BYTE)Y=t.RG8;if(B===t.UNSIGNED_SHORT&&vt)Y=vt.RG16_EXT;if(B===t.SHORT&&vt)Y=vt.RG16_SNORM_EXT}if(x===t.RG_INTEGER){if(B===t.UNSIGNED_BYTE)Y=t.RG8UI;if(B===t.UNSIGNED_SHORT)Y=t.RG16UI;if(B===t.UNSIGNED_INT)Y=t.RG32UI;if(B===t.BYTE)Y=t.RG8I;if(B===t.SHORT)Y=t.RG16I;if(B===t.INT)Y=t.RG32I}if(x===t.RGB_INTEGER){if(B===t.UNSIGNED_BYTE)Y=t.RGB8UI;if(B===t.UNSIGNED_SHORT)Y=t.RGB16UI;if(B===t.UNSIGNED_INT)Y=t.RGB32UI;if(B===t.BYTE)Y=t.RGB8I;if(B===t.SHORT)Y=t.RGB16I;if(B===t.INT)Y=t.RGB32I}if(x===t.RGBA_INTEGER){if(B===t.UNSIGNED_BYTE)Y=t.RGBA8UI;if(B===t.UNSIGNED_SHORT)Y=t.RGBA16UI;if(B===t.UNSIGNED_INT)Y=t.RGBA32UI;if(B===t.BYTE)Y=t.RGBA8I;if(B===t.SHORT)Y=t.RGBA16I;if(B===t.INT)Y=t.RGBA32I}if(x===t.RGB){if(B===t.UNSIGNED_SHORT&&vt)Y=vt.RGB16_EXT;if(B===t.SHORT&&vt)Y=vt.RGB16_SNORM_EXT;if(B===t.UNSIGNED_INT_5_9_9_9_REV)Y=t.RGB9_E5;if(B===t.UNSIGNED_INT_10F_11F_11F_REV)Y=t.R11F_G11F_B10F}if(x===t.RGBA){let Q=mt?ch:be.getTransfer(et);if(B===t.FLOAT)Y=t.RGBA32F;if(B===t.HALF_FLOAT)Y=t.RGBA16F;if(B===t.UNSIGNED_BYTE)Y=Q===ke?t.SRGB8_ALPHA8:t.RGBA8;if(B===t.UNSIGNED_SHORT&&vt)Y=vt.RGBA16_EXT;if(B===t.SHORT&&vt)Y=vt.RGBA16_SNORM_EXT;if(B===t.UNSIGNED_SHORT_4_4_4_4)Y=t.RGBA4;if(B===t.UNSIGNED_SHORT_5_5_5_1)Y=t.RGB5_A1}if(Y===t.R16F||Y===t.R32F||Y===t.RG16F||Y===t.RG32F||Y===t.RGBA16F||Y===t.RGBA32F)e.get("EXT_color_buffer_float");return Y}function f(A,x){let B;if(A){if(x===null||x===ls||x===Ls)B=t.DEPTH24_STENCIL8;else if(x===Di)B=t.DEPTH32F_STENCIL8;else if(x===mo)B=t.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(x===null||x===ls||x===Ls)B=t.DEPTH_COMPONENT24;else if(x===Di)B=t.DEPTH_COMPONENT32F;else if(x===mo)B=t.DEPTH_COMPONENT16;return B}function v(A,x){if(M(A)===!0||A.isFramebufferTexture&&A.minFilter!==$n&&A.minFilter!==ri)return Math.log2(Math.max(x.width,x.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return x.mipmaps.length;else return 1}function R(A){let x=new WeakRef(A);i.get(A).__ref=x,_.add(x),b.register(A,x,x)}function D(A){let x=i.get(A).__ref;if(x===void 0)return;_.delete(x),b.unregister(x)}function I(A){U(A.target)}function k(A){F(A.target)}function U(A){if(A.removeEventListener("dispose",I),D(A),K(A),A.isVideoTexture)u.delete(A);if(A.isHTMLTexture)h.delete(A)}function F(A){A.removeEventListener("dispose",k),D(A),q(A)}function W(){for(let A of _){let x=A.deref();if(x===void 0)continue;if(x.isRenderTarget===!0)F(x);else U(x)}_.clear(),h.clear()}function K(A){let x=i.get(A);if(x.__webglInit===void 0)return;let B=A.source,it=p.get(B);if(it){let et=it[x.__cacheKey];if(et.usedTimes--,et.usedTimes===0)O(A);if(Object.keys(it).length===0)p.delete(B)}i.remove(A)}function O(A){let x=i.get(A);t.deleteTexture(x.__webglTexture);let B=A.source,it=p.get(B);delete it[x.__cacheKey],o.memory.textures--}function q(A){let x=i.get(A);if(x.__depthDisposeCallback)x.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A)U(B);if(A.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(x.__webglFramebuffer[et]))for(let mt=0;mt<x.__webglFramebuffer[et].length;mt++)t.deleteFramebuffer(x.__webglFramebuffer[et][mt]);else t.deleteFramebuffer(x.__webglFramebuffer[et]);if(x.__webglDepthbuffer)t.deleteRenderbuffer(x.__webglDepthbuffer[et])}else{if(Array.isArray(x.__webglFramebuffer))for(let et=0;et<x.__webglFramebuffer.length;et++)t.deleteFramebuffer(x.__webglFramebuffer[et]);else t.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer)t.deleteRenderbuffer(x.__webglDepthbuffer);if(x.__webglMultisampledFramebuffer)t.deleteFramebuffer(x.__webglMultisampledFramebuffer);if(x.__webglColorRenderbuffer){for(let et=0;et<x.__webglColorRenderbuffer.length;et++)if(x.__webglColorRenderbuffer[et])t.deleteRenderbuffer(x.__webglColorRenderbuffer[et])}if(x.__webglDepthRenderbuffer)t.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let it=A.textures;for(let et=0,mt=it.length;et<mt;et++){let vt=i.get(it[et]);if(vt.__webglTexture)t.deleteTexture(vt.__webglTexture),o.memory.textures--;i.remove(it[et])}i.remove(A)}let V=0;function Z(){V=0}function Ct(){return V}function xt(A){V=A}function j(){let A=V;if(A>=s.maxTextures)te("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures);return V+=1,A}function rt(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function It(A,x){let B=i.get(A);if(A.isVideoTexture)jt(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let it=A.image;if(it===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(B,A,x);return}}else if(A.isExternalTexture)B.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,B.__webglTexture,t.TEXTURE0+x)}function ot(A,x){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){wt(B,A,x);return}else if(A.isExternalTexture)B.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,B.__webglTexture,t.TEXTURE0+x)}function ft(A,x){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){wt(B,A,x);return}n.bindTexture(t.TEXTURE_3D,B.__webglTexture,t.TEXTURE0+x)}function ut(A,x){let B=i.get(A);if(A.version>0&&B.__version!==A.version){Mt(B,A,x);return}n.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture,t.TEXTURE0+x)}let Kt={[Jd]:t.REPEAT,[xa]:t.CLAMP_TO_EDGE,[Kd]:t.MIRRORED_REPEAT},zt={[$n]:t.NEAREST,[ba]:t.NEAREST_MIPMAP_NEAREST,[wc]:t.NEAREST_MIPMAP_LINEAR,[ri]:t.LINEAR,[jd]:t.LINEAR_MIPMAP_NEAREST,[vr]:t.LINEAR_MIPMAP_LINEAR},Ft={[lf]:t.NEVER,[dh]:t.ALWAYS,[cf]:t.LESS,[hh]:t.LEQUAL,[hf]:t.EQUAL,[uh]:t.GEQUAL,[uf]:t.GREATER,[df]:t.NOTEQUAL};function Zt(A,x){let{magFilter:B,minFilter:it}=x;if(x.type===Di&&x.format!==Us&&x.format!==Ki&&e.has("OES_texture_float_linear")===!1){if(B!==$n||it!==$n&&it!==ba)Ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");B=$n,it=it!==$n&&it!==ri&&x.mipmaps.length>0?ba:$n}if(t.texParameteri(A,t.TEXTURE_WRAP_S,Kt[x.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,Kt[x.wrapT]),A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)t.texParameteri(A,t.TEXTURE_WRAP_R,Kt[x.wrapR]);if(t.texParameteri(A,t.TEXTURE_MAG_FILTER,zt[B]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,zt[it]),x.compareFunction)t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,Ft[x.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===$n)return;if(x.minFilter!==wc&&x.minFilter!==vr)return;if(x.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let et=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function tt(A,x){let B=!1;if(A.__webglInit===void 0)A.__webglInit=!0,x.addEventListener("dispose",I),R(x);let it=x.source,et=p.get(it);if(et===void 0)et={},p.set(it,et);let mt=rt(x);if(mt!==A.__cacheKey){if(et[mt]===void 0)et[mt]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,B=!0;et[mt].usedTimes++;let vt=et[A.__cacheKey];if(vt!==void 0){if(et[A.__cacheKey].usedTimes--,vt.usedTimes===0)O(x)}A.__cacheKey=mt,A.__webglTexture=et[mt].texture}return B}function st(A,x,B){return Math.floor(Math.floor(A/B)/x)}function ht(A,x,B,it){let mt=A.updateRanges;if(mt.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,x.width,x.height,B,it,x.data);else{mt.sort((Yt,C)=>Yt.start-C.start);let vt=0;for(let Yt=1;Yt<mt.length;Yt++){let C=mt[vt],J=mt[Yt],nt=C.start+C.count,pt=st(J.start,x.width,4),Tt=st(C.start,x.width,4);if(J.start<=nt+1&&pt===Tt&&st(J.start+J.count-1,x.width,4)===pt)C.count=Math.max(C.count,J.start+J.count-C.start);else++vt,mt[vt]=J}mt.length=vt+1;let Y=n.getParameter(t.UNPACK_ROW_LENGTH),Q=n.getParameter(t.UNPACK_SKIP_PIXELS),_t=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,x.width);for(let Yt=0,C=mt.length;Yt<C;Yt++){let J=mt[Yt],nt=Math.floor(J.start/4),pt=Math.ceil(J.count/4),Tt=nt%x.width,Rt=Math.floor(nt/x.width),Dt=pt,gt=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Tt),n.pixelStorei(t.UNPACK_SKIP_ROWS,Rt),n.texSubImage2D(t.TEXTURE_2D,0,Tt,Rt,Dt,1,B,it,x.data)}A.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Y),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(t.UNPACK_SKIP_ROWS,_t)}}function wt(A,x,B){let it=t.TEXTURE_2D;if(x.isDataArrayTexture||x.isCompressedArrayTexture)it=t.TEXTURE_2D_ARRAY;if(x.isData3DTexture)it=t.TEXTURE_3D;let et=tt(A,x),mt=x.source;n.bindTexture(it,A.__webglTexture,t.TEXTURE0+B);let vt=i.get(mt);if(mt.version!==vt.__version||et===!0){if(n.activeTexture(t.TEXTURE0+B),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let gt=be.getPrimaries(be.workingColorSpace),le=x.colorSpace===Os?null:be.getPrimaries(x.colorSpace),Ht=x.colorSpace===Os||gt===le?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}n.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment);let Q=w(x.image,!1,s.maxTextureSize);Q=ie(x,Q);let _t=r.convert(x.format,x.colorSpace),Yt=r.convert(x.type),C=T(x.internalFormat,_t,Yt,x.normalized,x.colorSpace,x.isVideoTexture);Zt(it,x);let J,nt=x.mipmaps,pt=x.isVideoTexture!==!0,Tt=vt.__version===void 0||et===!0,Rt=mt.dataReady,Dt=v(x,Q);if(x.isDepthTexture){if(C=f(x.format===Ki,x.type),Tt)if(pt)n.texStorage2D(t.TEXTURE_2D,1,C,Q.width,Q.height);else n.texImage2D(t.TEXTURE_2D,0,C,Q.width,Q.height,0,_t,Yt,null)}else if(x.isDataTexture)if(nt.length>0){if(pt&&Tt)n.texStorage2D(t.TEXTURE_2D,Dt,C,nt[0].width,nt[0].height);for(let gt=0,le=nt.length;gt<le;gt++)if(J=nt[gt],pt){if(Rt)n.texSubImage2D(t.TEXTURE_2D,gt,0,0,J.width,J.height,_t,Yt,J.data)}else n.texImage2D(t.TEXTURE_2D,gt,C,J.width,J.height,0,_t,Yt,J.data);x.generateMipmaps=!1}else if(pt){if(Tt)n.texStorage2D(t.TEXTURE_2D,Dt,C,Q.width,Q.height);if(Rt)ht(x,Q,_t,Yt)}else n.texImage2D(t.TEXTURE_2D,0,C,Q.width,Q.height,0,_t,Yt,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){if(pt&&Tt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Dt,C,nt[0].width,nt[0].height,Q.depth);for(let gt=0,le=nt.length;gt<le;gt++)if(J=nt[gt],x.format!==Ji)if(_t!==null)if(pt){if(Rt)if(x.layerUpdates.size>0){let Ht=Wh(J.width,J.height,x.format,x.type);for(let Et of x.layerUpdates){let pe=J.data.subarray(Et*Ht/J.data.BYTES_PER_ELEMENT,(Et+1)*Ht/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,gt,0,0,Et,J.width,J.height,1,_t,pe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,gt,0,0,0,J.width,J.height,Q.depth,_t,J.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,gt,C,J.width,J.height,Q.depth,0,J.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pt){if(Rt)n.texSubImage3D(t.TEXTURE_2D_ARRAY,gt,0,0,0,J.width,J.height,Q.depth,_t,Yt,J.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,gt,C,J.width,J.height,Q.depth,0,_t,Yt,J.data);if(x.layerUpdates.size>0)x.clearLayerUpdates()}else{if(pt&&Tt)n.texStorage2D(t.TEXTURE_2D,Dt,C,nt[0].width,nt[0].height);for(let gt=0,le=nt.length;gt<le;gt++)if(J=nt[gt],x.format!==Ji)if(_t!==null)if(pt){if(Rt)n.compressedTexSubImage2D(t.TEXTURE_2D,gt,0,0,J.width,J.height,_t,J.data)}else n.compressedTexImage2D(t.TEXTURE_2D,gt,C,J.width,J.height,0,J.data);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pt){if(Rt)n.texSubImage2D(t.TEXTURE_2D,gt,0,0,J.width,J.height,_t,Yt,J.data)}else n.texImage2D(t.TEXTURE_2D,gt,C,J.width,J.height,0,_t,Yt,J.data)}else if(x.isDataArrayTexture)if(pt){if(Tt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Dt,C,Q.width,Q.height,Q.depth);if(Rt)if(x.layerUpdates.size>0){let gt=Wh(Q.width,Q.height,x.format,x.type);for(let le of x.layerUpdates){let Ht=Q.data.subarray(le*gt/Q.data.BYTES_PER_ELEMENT,(le+1)*gt/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,le,Q.width,Q.height,1,_t,Yt,Ht)}x.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,_t,Yt,Q.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,C,Q.width,Q.height,Q.depth,0,_t,Yt,Q.data);else if(x.isData3DTexture)if(pt){if(Tt)n.texStorage3D(t.TEXTURE_3D,Dt,C,Q.width,Q.height,Q.depth);if(Rt)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,_t,Yt,Q.data)}else n.texImage3D(t.TEXTURE_3D,0,C,Q.width,Q.height,Q.depth,0,_t,Yt,Q.data);else if(x.isFramebufferTexture){if(Tt)if(pt)n.texStorage2D(t.TEXTURE_2D,Dt,C,Q.width,Q.height);else{let gt=Q.width,le=Q.height;for(let Ht=0;Ht<Dt;Ht++)n.texImage2D(t.TEXTURE_2D,Ht,C,gt,le,0,_t,Yt,null),gt>>=1,le>>=1}}else if(x.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let gt=t.canvas;if(gt.getAttribute("content")!=="drawable")gt.setAttribute("content","drawable");if(!Q.hasAttribute("drawable"))Q.setAttribute("drawable","");if(Q.parentNode!==gt){gt.appendChild(Q),h.add(x),gt.onpaint=(pe)=>{let rn=pe.changedElements;for(let ei of h)if(rn.includes(ei.image))ei.needsUpdate=!0},gt.requestPaint();return}let le;try{le=gt.getElementImageDefaultSize(Q)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;gt.requestPaint();return}let Ht=Math.ceil(le.width),Et=Math.ceil(le.height);if(Ht===0||Et===0)return;if(Tt||A.__width!==Ht||A.__height!==Et)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Ht,Et,0,t.RGBA,t.UNSIGNED_BYTE,null),A.__width=Ht,A.__height=Et;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,Q,{width:Ht,height:Et}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(nt.length>0){if(pt&&Tt){let gt=un(nt[0]);n.texStorage2D(t.TEXTURE_2D,Dt,C,gt.width,gt.height)}for(let gt=0,le=nt.length;gt<le;gt++)if(J=nt[gt],pt){if(Rt)n.texSubImage2D(t.TEXTURE_2D,gt,0,0,_t,Yt,J)}else n.texImage2D(t.TEXTURE_2D,gt,C,_t,Yt,J);x.generateMipmaps=!1}else if(pt){if(Tt){let gt=un(Q);n.texStorage2D(t.TEXTURE_2D,Dt,C,gt.width,gt.height)}if(Rt)n.texSubImage2D(t.TEXTURE_2D,0,0,0,_t,Yt,Q)}else n.texImage2D(t.TEXTURE_2D,0,C,_t,Yt,Q);if(M(x)&&x.mipmapsAutoUpdate===!0)S(it);if(vt.__version=mt.version,x.onUpdate)x.onUpdate(x)}A.__version=x.version}function Mt(A,x,B){if(x.image.length!==6)return;let it=tt(A,x),et=x.source;n.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+B);let mt=i.get(et);if(et.version!==mt.__version||it===!0){n.activeTexture(t.TEXTURE0+B);let vt=be.getPrimaries(be.workingColorSpace),Y=x.colorSpace===Os?null:be.getPrimaries(x.colorSpace),Q=x.colorSpace===Os||vt===Y?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let _t=x.isCompressedTexture||x.image[0].isCompressedTexture,Yt=x.image[0]&&x.image[0].isDataTexture,C=[];for(let Et=0;Et<6;Et++){if(!_t&&!Yt)C[Et]=w(x.image[Et],!0,s.maxCubemapSize);else C[Et]=Yt?x.image[Et].image:x.image[Et];C[Et]=ie(x,C[Et])}let J=C[0],nt=r.convert(x.format,x.colorSpace),pt=r.convert(x.type),Tt=T(x.internalFormat,nt,pt,x.normalized,x.colorSpace),Rt=x.isVideoTexture!==!0,Dt=mt.__version===void 0||it===!0,gt=et.dataReady,le=v(x,J);Zt(t.TEXTURE_CUBE_MAP,x);let Ht;if(x.isDepthTexture){if(Tt=f(x.format===Ki,x.type),Dt)if(Rt)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Tt,J.width,J.height);else for(let Et=0;Et<6;Et++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,J.width,J.height,0,nt,pt,null)}else if(_t){if(Rt&&Dt)n.texStorage2D(t.TEXTURE_CUBE_MAP,le,Tt,J.width,J.height);for(let Et=0;Et<6;Et++){Ht=C[Et].mipmaps;for(let pe=0;pe<Ht.length;pe++){let rn=Ht[pe];if(x.format!==Ji)if(nt!==null)if(Rt){if(gt)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe,0,0,rn.width,rn.height,nt,rn.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe,Tt,rn.width,rn.height,0,rn.data);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Rt){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe,0,0,rn.width,rn.height,nt,pt,rn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe,Tt,rn.width,rn.height,0,nt,pt,rn.data)}}}else{if(Ht=x.mipmaps,Rt&&Dt){if(Ht.length>0)le++;let Et=un(C[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,le,Tt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Yt){if(Rt){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,C[Et].width,C[Et].height,nt,pt,C[Et].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,C[Et].width,C[Et].height,0,nt,pt,C[Et].data);for(let pe=0;pe<Ht.length;pe++){let ei=Ht[pe].image[Et].image;if(Rt){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe+1,0,0,ei.width,ei.height,nt,pt,ei.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe+1,Tt,ei.width,ei.height,0,nt,pt,ei.data)}}else{if(Rt){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,nt,pt,C[Et])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,nt,pt,C[Et]);for(let pe=0;pe<Ht.length;pe++){let rn=Ht[pe];if(Rt){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe+1,0,0,nt,pt,rn.image[Et])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe+1,Tt,nt,pt,rn.image[Et])}}}if(M(x)&&x.mipmapsAutoUpdate===!0)S(t.TEXTURE_CUBE_MAP);if(mt.__version=et.version,x.onUpdate)x.onUpdate(x)}A.__version=x.version}function Gt(A,x,B,it,et,mt){let vt=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),Q=T(B.internalFormat,vt,Y,B.normalized,B.colorSpace),_t=i.get(x),Yt=i.get(B);if(Yt.__renderTarget=x,!_t.__hasExternalTextures){let C=Math.max(1,x.width>>mt),J=Math.max(1,x.height>>mt);if(et===t.TEXTURE_3D||et===t.TEXTURE_2D_ARRAY)n.texImage3D(et,mt,Q,C,J,x.depth,0,vt,Y,null);else n.texImage2D(et,mt,Q,C,J,0,vt,Y,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,A),Ie(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,it,et,Yt.__webglTexture,0,bt(x));else if(et===t.TEXTURE_2D||et>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,it,et,Yt.__webglTexture,mt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Vt(A,x,B){if(t.bindRenderbuffer(t.RENDERBUFFER,A),x.depthBuffer){let it=x.depthTexture,et=it&&it.isDepthTexture?it.type:null,mt=f(x.stencilBuffer,et),vt=x.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(Ie(x))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,bt(x),mt,x.width,x.height);else if(B)t.renderbufferStorageMultisample(t.RENDERBUFFER,bt(x),mt,x.width,x.height);else t.renderbufferStorage(t.RENDERBUFFER,mt,x.width,x.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,vt,t.RENDERBUFFER,A)}else{let it=x.textures;for(let et=0;et<it.length;et++){let mt=it[et],vt=r.convert(mt.format,mt.colorSpace),Y=r.convert(mt.type),Q=T(mt.internalFormat,vt,Y,mt.normalized,mt.colorSpace);if(Ie(x))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,bt(x),Q,x.width,x.height);else if(B)t.renderbufferStorageMultisample(t.RENDERBUFFER,bt(x),Q,x.width,x.height);else t.renderbufferStorage(t.RENDERBUFFER,Q,x.width,x.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function he(A,x,B){let it=x.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(x.depthTexture);et.__renderTarget=x;let mt=it?x.depthTexture.image[0]:x.depthTexture.image;if(!et.__webglTexture||mt.width!==x.width||mt.height!==x.height)mt.width=x.width,mt.height=x.height,x.depthTexture.needsUpdate=!0;if(it)ut(x.depthTexture,0);else It(x.depthTexture,0);let vt=et.__webglTexture,Y=bt(x),Q=it?t.TEXTURE_CUBE_MAP_POSITIVE_X+B:t.TEXTURE_2D,_t=x.depthTexture.format===Ki?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(x.depthTexture.format===Us)if(Ie(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_t,Q,vt,0,Y);else t.framebufferTexture2D(t.FRAMEBUFFER,_t,Q,vt,0);else if(x.depthTexture.format===Ki)if(Ie(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_t,Q,vt,0,Y);else t.framebufferTexture2D(t.FRAMEBUFFER,_t,Q,vt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(A){let x=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let it=A.depthTexture;if(x.__depthDisposeCallback)x.__depthDisposeCallback();if(it){let et=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,it.removeEventListener("dispose",et)};it.addEventListener("dispose",et),x.__depthDisposeCallback=et}x.__boundDepthTexture=it}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let it=0;it<6;it++)he(x.__webglFramebuffer[it],A,it);else if(A.texture.mipmaps.length>0)he(x.__webglFramebuffer[0],A,0);else he(x.__webglFramebuffer,A,0);else if(B){x.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[it]),x.__webglDepthbuffer[it]===void 0)x.__webglDepthbuffer[it]=t.createRenderbuffer(),Vt(x.__webglDepthbuffer[it],A,!1);else{let et=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,mt=x.__webglDepthbuffer[it];t.bindRenderbuffer(t.RENDERBUFFER,mt),t.framebufferRenderbuffer(t.FRAMEBUFFER,et,t.RENDERBUFFER,mt)}}else{if(A.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer);if(x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=t.createRenderbuffer(),Vt(x.__webglDepthbuffer,A,!1);else{let et=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,mt=x.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,mt),t.framebufferRenderbuffer(t.FRAMEBUFFER,et,t.RENDERBUFFER,mt)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Te(A,x,B){let it=i.get(A);if(x!==void 0)Gt(it.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(B!==void 0)fe(A)}function L(A){let x=A.texture,B=i.get(A),it=i.get(x);A.addEventListener("dispose",k),R(A);let et=A.textures,mt=A.isWebGLCubeRenderTarget===!0,vt=et.length>1;if(!vt){if(it.__webglTexture===void 0)it.__webglTexture=t.createTexture();it.__version=x.version,o.memory.textures++}if(mt){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let Q=0;Q<x.mipmaps.length;Q++)B.__webglFramebuffer[Y][Q]=t.createFramebuffer()}else B.__webglFramebuffer[Y]=t.createFramebuffer()}else{if(x.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)B.__webglFramebuffer[Y]=t.createFramebuffer()}else B.__webglFramebuffer=t.createFramebuffer();if(vt)for(let Y=0,Q=et.length;Y<Q;Y++){let _t=i.get(et[Y]);if(_t.__webglTexture===void 0)_t.__webglTexture=t.createTexture(),o.memory.textures++}if(A.samples>0&&Ie(A)===!1){B.__webglMultisampledFramebuffer=t.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<et.length;Y++){let Q=et[Y];B.__webglColorRenderbuffer[Y]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let _t=r.convert(Q.format,Q.colorSpace),Yt=r.convert(Q.type),C=T(Q.internalFormat,_t,Yt,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),J=bt(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,J,C,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Y,t.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer)B.__webglDepthRenderbuffer=t.createRenderbuffer(),Vt(B.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(mt){n.bindTexture(t.TEXTURE_CUBE_MAP,it.__webglTexture),Zt(t.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)Gt(B.__webglFramebuffer[Y][Q],A,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Q);else Gt(B.__webglFramebuffer[Y],A,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);if(M(x))S(t.TEXTURE_CUBE_MAP);else if(x.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}else if(vt){for(let Y=0,Q=et.length;Y<Q;Y++){let _t=et[Y],Yt=i.get(_t),C=t.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)C=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(C,Yt.__webglTexture),Zt(C,_t),Gt(B.__webglFramebuffer,A,_t,t.COLOR_ATTACHMENT0+Y,C,0),M(_t))S(C)}n.unbindTexture()}else{let Y=t.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)Y=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(Y,it.__webglTexture),Zt(Y,x),x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)Gt(B.__webglFramebuffer[Q],A,x,t.COLOR_ATTACHMENT0,Y,Q);else Gt(B.__webglFramebuffer,A,x,t.COLOR_ATTACHMENT0,Y,0);if(M(x))S(Y);else if(x.mipmaps.length>0)t.texParameteri(Y,t.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}if(A.depthBuffer)fe(A)}function hn(A){let x=A.textures;for(let B=0,it=x.length;B<it;B++){let et=x[B];if(M(et)&&et.mipmapsAutoUpdate===!0){let mt=E(A),vt=i.get(et).__webglTexture;n.bindTexture(mt,vt),S(mt),n.unbindTexture()}}}let ae=[];function nn(A){if(A.samples>0){if(Ie(A)===!1){let{textures:x,width:B,height:it}=A,et=t.COLOR_BUFFER_BIT,mt=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,vt=i.get(A),Y=x.length>1;if(Y)for(let _t=0;_t<x.length;_t++)n.bindFramebuffer(t.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_t,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,vt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_t,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let _t=0;_t<x.length;_t++){if(A.resolveDepthBuffer){if(A.depthBuffer)et|=t.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)et|=t.STENCIL_BUFFER_BIT}if(Y){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let Yt=i.get(x[_t]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Yt,0)}if(t.blitFramebuffer(0,0,B,it,0,0,B,it,et,t.NEAREST),l===!0){if(ae.length=0,ae.push(t.COLOR_ATTACHMENT0+_t),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)ae.push(mt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ae)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Y)for(let _t=0;_t<x.length;_t++){n.bindFramebuffer(t.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_t,t.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let Yt=i.get(x[_t]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,vt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_t,t.TEXTURE_2D,Yt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let x=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[x])}}}function bt(A){return Math.min(s.maxSamples,A.samples)}function Ie(A){let x=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function jt(A){let x=o.render.frame;if(u.get(A)!==x)u.set(A,x),A.update()}function ie(A,x){let{colorSpace:B,format:it,type:et}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return x;if(B!==lh&&B!==Os)if(be.getTransfer(B)===ke){if(it!==Ji||et!==_i)te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Qt("WebGLTextures: Unsupported texture color space:",B);return x}function un(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)c.width=A.displayWidth,c.height=A.displayHeight;else c.width=A.width,c.height=A.height;return c}this.allocateTextureUnit=j,this.resetTextureUnits=Z,this.getTextureUnits=Ct,this.setTextureUnits=xt,this.setTexture2D=It,this.setTexture2DArray=ot,this.setTexture3D=ft,this.setTextureCube=ut,this.rebindTextures=Te,this.setupRenderTarget=L,this.updateRenderTargetMipmap=hn,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=Ie,this.dispose=W}function Nv(t,e){function n(i,s=Os){let r,o=be.getTransfer(s);if(i===_i)return t.UNSIGNED_BYTE;if(i===Ec)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Ac)return t.UNSIGNED_SHORT_5_5_5_1;if(i===ef)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===nf)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qd)return t.BYTE;if(i===tf)return t.SHORT;if(i===mo)return t.UNSIGNED_SHORT;if(i===Tc)return t.INT;if(i===ls)return t.UNSIGNED_INT;if(i===Di)return t.FLOAT;if(i===Ni)return t.HALF_FLOAT;if(i===sf)return t.ALPHA;if(i===rf)return t.RGB;if(i===Ji)return t.RGBA;if(i===Us)return t.DEPTH_COMPONENT;if(i===Ki)return t.DEPTH_STENCIL;if(i===of)return t.RED;if(i===Rc)return t.RED_INTEGER;if(i===Fs)return t.RG;if(i===Cc)return t.RG_INTEGER;if(i===Pc)return t.RGBA_INTEGER;if(i===va||i===ya||i===Sa||i===Ma)if(o===ke)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ic||i===Dc||i===Nc||i===Lc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uc||i===Fc||i===Oc||i===Bc||i===kc||i===wa||i===zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Uc||i===Fc)return o===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Oc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bc)return r.COMPRESSED_R11_EAC;if(i===kc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===wa)return r.COMPRESSED_RG11_EAC;if(i===zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gc||i===Vc||i===Hc||i===Wc||i===Xc||i===qc||i===Yc||i===$c||i===Zc||i===Jc||i===Kc||i===jc||i===Qc||i===th)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$c)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===th)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eh||i===nh||i===ih)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===eh)return o===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sh||i===rh||i===Ta||i===oh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===sh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Ls)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var Lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`;class mp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Oa(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new Qi({vertexShader:Lv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qe(new Ln(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gp extends Li{constructor(t,e){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,u=null,h=null,d=null,p=null,_=typeof XRWebGLBinding<"u",b=new mp,m={},g=e.getContextAttributes(),w=null,M=null,S=[],E=[],T=new lt,f=null,v=null,R=new wn;R.viewport=new He;let D=new wn;D.viewport=new He;let I=[R,D],k=new Gh,U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let rt=S[j];if(rt===void 0)rt=new xo,S[j]=rt;return rt.getTargetRaySpace()},this.getControllerGrip=function(j){let rt=S[j];if(rt===void 0)rt=new xo,S[j]=rt;return rt.getGripSpace()},this.getHand=function(j){let rt=S[j];if(rt===void 0)rt=new xo,S[j]=rt;return rt.getHandSpace()};function W(j){let rt=E.indexOf(j.inputSource);if(rt===-1)return;let It=S[rt];if(It!==void 0)It.update(j.inputSource,j.frame,l||r),It.dispatchEvent({type:j.type,data:j.inputSource})}function K(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",O);for(let j=0;j<S.length;j++){let rt=E[j];if(rt===null)continue;E[j]=null,S[j].disconnect(rt)}U=null,F=null,b.reset();for(let j in m)delete m[j];if(t.setRenderTarget(w),d=null,h=null,u=null,i=null,M=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(f),t.setSize(T.width,T.height,!1),v!==null){let j=v.camera;j.fov=v.fov,j.zoom=v.zoom,j.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){if(s=j,n.isPresenting===!0)te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){if(o=j,n.isPresenting===!0)te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){if(u===null&&_)u=new XRWebGLBinding(i,e);return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",K),i.addEventListener("inputsourceschange",O),g.xrCompatible!==!0)await e.makeXRCompatible();if(f=t.getPixelRatio(),t.getSize(T),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let It={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,It),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new oi(d.framebufferWidth,d.framebufferHeight,{format:Ji,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let It=null,ot=null,ft=null;if(g.depth)ft=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=g.stencil?Ki:Us,ot=g.stencil?Ls:ls;let ut={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(ut),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new oi(h.textureWidth,h.textureHeight,{format:Ji,type:_i,depthTexture:new hs(h.textureWidth,h.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),xt.setContext(i),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function O(j){for(let rt=0;rt<j.removed.length;rt++){let It=j.removed[rt],ot=E.indexOf(It);if(ot>=0)E[ot]=null,S[ot].disconnect(It)}for(let rt=0;rt<j.added.length;rt++){let It=j.added[rt],ot=E.indexOf(It);if(ot===-1){for(let ut=0;ut<S.length;ut++)if(ut>=E.length){E.push(It),ot=ut;break}else if(E[ut]===null){E[ut]=It,ot=ut;break}if(ot===-1)break}let ft=S[ot];if(ft)ft.connect(It)}}function q(j,rt){if(rt===null)j.matrixWorld.copy(j.matrix);else j.matrixWorld.multiplyMatrices(rt.matrixWorld,j.matrix);j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let{near:rt,far:It}=j;if(b.texture!==null){if(b.depthNear>0)rt=b.depthNear;if(b.depthFar>0)It=b.depthFar}if(k.near=D.near=R.near=rt,k.far=D.far=R.far=It,U!==k.near||F!==k.far)i.updateRenderState({depthNear:k.near,depthFar:k.far}),U=k.near,F=k.far;k.layers.mask=j.layers.mask|6,R.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let ot=j.parent,ft=k.cameras;q(k,ot);for(let ut=0;ut<ft.length;ut++)q(ft[ut],ot);if(k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),v===null&&j.isPerspectiveCamera)v={camera:j,fov:j.fov,zoom:j.zoom};V(j,k,ot)};function V(j,rt,It){if(It===null)j.matrix.copy(rt.matrixWorld);else j.matrix.copy(It.matrixWorld),j.matrix.invert(),j.matrix.multiply(rt.matrixWorld);if(j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse),j.isPerspectiveCamera)j.fov=mr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1}this.getCamera=function(){return k},this.getFoveation=function(){if(h===null&&d===null)return;return a},this.setFoveation=function(j){if(a=j,h!==null)h.fixedFoveation=j;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=j},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(k)},this.getCameraTexture=function(j){return m[j]};let Z=null;function Ct(j,rt){if(c=rt.getViewerPose(l||r),p=rt,c!==null){let It=c.views;if(d!==null)t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M);let ot=!1;if(It.length!==k.cameras.length)k.cameras.length=0,ot=!0;for(let zt=0;zt<It.length;zt++){let Ft=It[zt],Zt=null;if(d!==null)Zt=d.getViewport(Ft);else{let st=u.getViewSubImage(h,Ft);if(Zt=st.viewport,zt===0)t.setRenderTargetTextures(M,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(M)}let tt=I[zt];if(tt===void 0)tt=new wn,tt.layers.enable(zt),tt.viewport=new He,I[zt]=tt;if(tt.matrix.fromArray(Ft.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ft.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),zt===0)k.matrix.copy(tt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale);if(ot===!0)k.cameras.push(tt)}let ft=i.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let zt=u.getDepthInformation(It[0]);if(zt&&zt.isValid&&zt.texture)b.init(zt,i.renderState)}if(ft&&ft.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let zt=0;zt<It.length;zt++){let Ft=It[zt].camera;if(Ft){let Zt=m[Ft];if(!Zt)Zt=new Oa,m[Ft]=Zt;let tt=u.getCameraImage(Ft);Zt.sourceTexture=tt}}}}for(let It=0;It<S.length;It++){let ot=E[It],ft=S[It];if(ot!==null&&ft!==void 0)ft.update(ot,rt,l||r)}if(Z)Z(j,rt);if(rt.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:rt});p=null}let xt=new Qf;xt.setAnimationLoop(Ct),this.setAnimationLoop=function(j){Z=j},this.dispose=function(){}}}var Fv=new Ue,_p=new re;_p.set(-1,0,0,0,1,0,0,0,1);function Ov(t,e){function n(m,g){if(m.matrixAutoUpdate===!0)m.updateMatrix();g.value.copy(m.matrix)}function i(m,g){if(g.color.getRGB(m.fogColor.value,Ah(t)),g.isFog)m.fogNear.value=g.near,m.fogFar.value=g.far;else if(g.isFogExp2)m.fogDensity.value=g.density}function s(m,g,w,M,S){if(g.isNodeMaterial)g.uniformsNeedUpdate=!1;else if(g.isMeshBasicMaterial)r(m,g);else if(g.isMeshLambertMaterial){if(r(m,g),g.envMap)m.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshToonMaterial)r(m,g),h(m,g);else if(g.isMeshPhongMaterial){if(r(m,g),u(m,g),g.envMap)m.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshStandardMaterial){if(r(m,g),d(m,g),g.isMeshPhysicalMaterial)p(m,g,S)}else if(g.isMeshMatcapMaterial)r(m,g),_(m,g);else if(g.isMeshDepthMaterial)r(m,g);else if(g.isMeshDistanceMaterial)r(m,g),b(m,g);else if(g.isMeshNormalMaterial)r(m,g);else if(g.isLineBasicMaterial){if(o(m,g),g.isLineDashedMaterial)a(m,g)}else if(g.isPointsMaterial)l(m,g,w,M);else if(g.isSpriteMaterial)c(m,g);else if(g.isShadowMaterial)m.color.value.copy(g.color),m.opacity.value=g.opacity;else if(g.isShaderMaterial)g.uniformsNeedUpdate=!1}function r(m,g){if(m.opacity.value=g.opacity,g.color)m.diffuse.value.copy(g.color);if(g.emissive)m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity);if(g.map)m.map.value=g.map,n(g.map,m.mapTransform);if(g.alphaMap)m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform);if(g.bumpMap){if(m.bumpMap.value=g.bumpMap,n(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Tn)m.bumpScale.value*=-1}if(g.normalMap){if(m.normalMap.value=g.normalMap,n(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Tn)m.normalScale.value.negate()}if(g.displacementMap)m.displacementMap.value=g.displacementMap,n(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias;if(g.emissiveMap)m.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,m.emissiveMapTransform);if(g.specularMap)m.specularMap.value=g.specularMap,n(g.specularMap,m.specularMapTransform);if(g.alphaTest>0)m.alphaTest.value=g.alphaTest;let w=e.get(g),{envMap:M,envMapRotation:S}=w;if(M){if(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(_p);m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio}if(g.lightMap)m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,m.lightMapTransform);if(g.aoMap)m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,m.aoMapTransform)}function o(m,g){if(m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map)m.map.value=g.map,n(g.map,m.mapTransform)}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,w,M){if(m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=M*0.5,g.map)m.map.value=g.map,n(g.map,m.uvTransform);if(g.alphaMap)m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform);if(g.alphaTest>0)m.alphaTest.value=g.alphaTest}function c(m,g){if(m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map)m.map.value=g.map,n(g.map,m.mapTransform);if(g.alphaMap)m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform);if(g.alphaTest>0)m.alphaTest.value=g.alphaTest}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,0.0001)}function h(m,g){if(g.gradientMap)m.gradientMap.value=g.gradientMap}function d(m,g){if(m.metalness.value=g.metalness,g.metalnessMap)m.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=g.roughness,g.roughnessMap)m.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,m.roughnessMapTransform);if(g.envMap)m.envMapIntensity.value=g.envMapIntensity}function p(m,g,w){if(m.ior.value=g.ior,g.diffuseRoughness>0){if(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap)m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(g.sheen>0){if(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap)m.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,m.sheenColorMapTransform);if(g.sheenRoughnessMap)m.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(g.clearcoat>0){if(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap)m.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,m.clearcoatMapTransform);if(g.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(g.clearcoatNormalMap){if(m.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn)m.clearcoatNormalScale.value.negate()}}if(g.dispersion>0)m.dispersion.value=g.dispersion;if(g.retroreflectivity>0)m.retroreflectivity.value=g.retroreflectivity;if(g.iridescence>0){if(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap)m.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,m.iridescenceMapTransform);if(g.iridescenceThicknessMap)m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(g.transmission>0){if(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap)m.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=g.thickness,g.thicknessMap)m.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)}if(g.anisotropy>0){if(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap)m.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap)m.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,m.specularColorMapTransform);if(g.specularIntensityMap)m.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,m.specularIntensityMapTransform)}function _(m,g){if(g.matcap)m.matcap.value=g.matcap}function b(m,g){let w=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Bv(t,e,n,i){let s={},r={};function o(w,M){let S=M.program;i.uniformBlockBinding(w,S,s[w.id])}function a(w,M){let S=s[w.id];if(S===void 0)_(w),S=l(w),s[w.id]=S,w.addEventListener("dispose",m);let E=M.program;i.updateUBOMapping(w,E);let T=e.render.frame;if(r[w.id]!==T)c(w),r[w.id]=T}function l(w){let M=t.createBuffer(),{__size:S,usage:E}=w;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,S,E),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function c(w){let M=s[w.id],{uniforms:S,__cache:E}=w;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let T=0,f=S.length;T<f;T++){let v=S[T];if(Array.isArray(v))for(let R=0,D=v.length;R<D;R++)u(v[R],T,R,E);else u(v,T,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(w,M,S,E){if(d(w,M,S,E)===!0){let{__offset:T,value:f}=w;if(Array.isArray(f)){let v=0;for(let R=0;R<f.length;R++){let D=f[R],I=b(D,!0);h(D,w.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,w.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,T,w.__data)}}function h(w,M,S){if(typeof w==="number"||typeof w==="boolean")M[S]=w;else if(w.isMatrix3)M[S]=w.elements[0],M[S+1]=w.elements[1],M[S+2]=w.elements[2],M[S+3]=0,M[S+4]=w.elements[3],M[S+5]=w.elements[4],M[S+6]=w.elements[5],M[S+7]=0,M[S+8]=w.elements[6],M[S+9]=w.elements[7],M[S+10]=w.elements[8],M[S+11]=0;else if(ArrayBuffer.isView(w))M.set(w.subarray(0,M.length-S),S);else w.toArray(M,S)}function d(w,M,S,E){let T=w.value,f=M+"_"+S;if(Array.isArray(T)){if(E[f]===void 0)E[f]=[];let v=E[f],R=!1;for(let D=0;D<T.length;D++)if(p(T[D],v,D)===!0)R=!0;return R}return p(T,E,f)}function p(w,M,S){if(M[S]===void 0){if(typeof w==="number"||typeof w==="boolean")M[S]=w;else if(ArrayBuffer.isView(w))M[S]=w.slice();else M[S]=w.clone();return!0}else{let E=M[S];if(typeof w==="number"||typeof w==="boolean"){if(E!==w)return M[S]=w,!0}else if(ArrayBuffer.isView(w))return!0;else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function _(w){let M=w.uniforms,S=0,E=16;for(let f=0,v=M.length;f<v;f++){let R=Array.isArray(M[f])?M[f]:[M[f]];for(let D=0,I=R.length;D<I;D++){let k=R[D],U=Array.isArray(k.value)?k.value:[k.value],F=Array.isArray(M[f])||Array.isArray(k.value),W=S;for(let O=0,q=U.length;O<q;O++){let V=U[O],Z=b(V,F),Ct=S%E,xt=Ct%Z.boundary,j=Ct+xt;if(S+=xt,j!==0&&E-j<Z.storage)S+=E-j;if(O===0)W=S;S+=Z.storage}let K=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new K((S-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let T=S%E;if(T>0)S+=E-T;return w.__size=S,w.__cache={},this}function b(w,M){let S={boundary:0,storage:0};if(typeof w==="number"||typeof w==="boolean")S.boundary=4,S.storage=4;else if(w.isVector2)S.boundary=8,S.storage=8;else if(w.isVector3||w.isColor)S.boundary=16,S.storage=12;else if(w.isVector4)S.boundary=16,S.storage=16;else if(w.isMatrix3)S.boundary=16,S.storage=48;else if(w.isMatrix4)S.boundary=16,S.storage=64;else if(w.isTexture)te("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(w))S.boundary=16,S.storage=w.byteLength;else te("WebGLRenderer: Unsupported uniform value type.",w);if(M===!0)S.boundary=16,S.storage=Math.ceil(S.storage/16)*16;return S}function m(w){let M=w.target;M.removeEventListener("dispose",m),t.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let w in s)t.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:g}}var kv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function zv(){if(Ui===null)Ui=new Ia(kv,16,16,Fs,Ni),Ui.name="DFG_LUT",Ui.minFilter=ri,Ui.magFilter=ri,Ui.wrapS=xa,Ui.wrapT=xa,Ui.generateMipmaps=!1,Ui.needsUpdate=!0;return Ui}class Zh{constructor(t={}){let{canvas:e=ff(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=_i}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let _=d,b=new Set([Pc,Cc,Rc]),m=new Set([_i,ls,mo,Ls,Ec,Ac]),g=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,E=null,T=[],f=[],v=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,I=null,k=null,U=null,F=null;this._outputColorSpace=Ea;let W=0,K=0,O=null,q=-1,V=null,Z=new He,Ct=new He,xt=null,j=new ue(0),rt=0,{width:It,height:ot}=e,ft=1,ut=null,Kt=null,zt=new He(0,0,It,ot),Ft=new He(0,0,It,ot),Zt=!1,tt=new Ps,st=new Na,ht=!1,wt=!1,Mt=new Ue,Gt=new P,Vt=new He,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function Te(){return O===null?ft:1}let L=n;function hn(y,N){return e.getContext(y,N)}let ae,nn,bt,Ie,jt,ie,un,A,x,B,it,et,mt,vt,Y,Q,_t,Yt,C,J,nt,pt,Tt;try{let y={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${_d}`);if(e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),L===null){if(L=hn("webgl2",y),L===null)if(hn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(y){throw e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),Qt("WebGLRenderer: "+y.message),y}function Rt(){if(ae=new Kx(L),ae.init(),nt=new Nv(L,ae),nn=new zx(L,ae,t,nt),bt=new Iv(L,ae),nn.reversedDepthBuffer&&h)bt.buffers.depth.setReversed(!0);k=L.createFramebuffer(),U=L.createFramebuffer(),F=L.createFramebuffer(),Ie=new tb(L),jt=new _v,ie=new Dv(L,ae,bt,jt,nn,nt,Ie),un=new Jx(R),A=new Qg(L),pt=new Bx(L,A),x=new jx(L,A,Ie,pt),B=new nb(L,x,A,pt,Ie),Yt=new eb(L,nn,ie),Y=new Gx(jt),it=new gv(R,un,ae,nn,pt,Y),et=new Ov(R,jt),mt=new bv,vt=new Tv(ae),_t=new Ox(R,un,bt,B,p,a),Q=new Pv(R,B,nn),Tt=new Bv(L,Ie,nn,bt),C=new kx(L,ae,Ie),J=new Qx(L,ae,Ie),Ie.programs=it.programs,R.capabilities=nn,R.extensions=ae,R.properties=jt,R.renderLists=mt,R.shadowMap=Q,R.state=bt,R.info=Ie}if(_!==_i)v=new sb(_,e.width,e.height,o,i,s);let Dt=new gp(R,L);this.xr=Dt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let y=ae.get("WEBGL_lose_context");if(y)y.loseContext()},this.forceContextRestore=function(){let y=ae.get("WEBGL_lose_context");if(y)y.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(y){if(y===void 0||y===ft)return;ft=y,this.setSize(It,ot,!1)},this.getSize=function(y){return y.set(It,ot)},this.setSize=function(y,N,X=!0){if(Dt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}if(It=y,ot=N,e.width=Math.floor(y*ft),e.height=Math.floor(N*ft),X===!0)e.style.width=y+"px",e.style.height=N+"px";if(v!==null)v.setSize(e.width,e.height);this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(It*ft,ot*ft).floor()},this.setDrawingBufferSize=function(y,N,X){if(It=y,ot=N,ft=X,e.width=Math.floor(y*X),e.height=Math.floor(N*X),v!==null)v.setSize(e.width,e.height);this.setViewport(0,0,y,N)},this.setEffects=function(y){if(_===_i){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(Z)},this.getViewport=function(y){return y.copy(zt)},this.setViewport=function(y,N,X,z){if(y.isVector4)zt.set(y.x,y.y,y.z,y.w);else zt.set(y,N,X,z);bt.viewport(Z.copy(zt).multiplyScalar(Te()).round())},this.getScissor=function(y){return y.copy(Ft)},this.setScissor=function(y,N,X,z){if(y.isVector4)Ft.set(y.x,y.y,y.z,y.w);else Ft.set(y,N,X,z);bt.scissor(Ct.copy(Ft).multiplyScalar(Te()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(y){bt.setScissorTest(Zt=y)},this.setOpaqueSort=function(y){ut=y},this.setTransparentSort=function(y){Kt=y},this.getClearColor=function(y){return y.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,X=!0){let z=0;if(y){let G=!1;if(O!==null){let yt=O.texture.format;G=b.has(yt)}if(G){let yt=O.texture.type,Ot=m.has(yt),St=_t.getClearColor(),Pt=_t.getClearAlpha(),{r:$t,g:ne,b:xe}=St;if(Ot)g[0]=$t,g[1]=ne,g[2]=xe,g[3]=Pt,L.clearBufferuiv(L.COLOR,0,g);else w[0]=$t,w[1]=ne,w[2]=xe,w[3]=Pt,L.clearBufferiv(L.COLOR,0,w)}else z|=L.COLOR_BUFFER_BIT}if(N)z|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(X)z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(z!==0)L.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),I=y},this.dispose=function(){if(e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),v!==null)v.dispose();_t.dispose(),mt.dispose(),vt.dispose(),ie.dispose(),jt.dispose(),un.dispose(),B.dispose(),x.dispose(),pt.dispose(),Tt.dispose(),it.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",Eu),Dt.removeEventListener("sessionend",Au),ys.stop()};function gt(y){y.preventDefault(),mh("WebGLRenderer: Context Lost."),D=!0}function le(){mh("WebGLRenderer: Context Restored."),D=!1;let y=Ie.autoReset,N=Q.enabled,X=Q.autoUpdate,z=Q.needsUpdate,G=Q.type;Rt(),Ie.autoReset=y,Q.enabled=N,Q.autoUpdate=X,Q.needsUpdate=z,Q.type=G}function Ht(y){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Et(y){let N=y.target;N.removeEventListener("dispose",Et),pe(N)}function pe(y){rn(y),jt.remove(y)}function rn(y){let N=jt.get(y).programs;if(N!==void 0){if(N.forEach(function(X){it.releaseProgram(X)}),y.isShaderMaterial||y.isNodeMaterial)it.releaseShaderCache(y)}}this.renderBufferDirect=function(y,N,X,z,G,yt){if(N===null)N=he;let Ot=G.isMesh&&G.matrixWorld.determinantAffine()<0,St=Em(y,N,X,z,G);bt.setMaterial(z,Ot);let Pt=X.index,$t=1;if(z.wireframe===!0){if(Pt=x.getWireframeAttribute(X),Pt===void 0)return;$t=2}let ne=X.drawRange,xe=X.attributes.position,kt=ne.start*$t,ge=(ne.start+ne.count)*$t;if(yt!==null)kt=Math.max(kt,yt.start*$t),ge=Math.min(ge,(yt.start+yt.count)*$t);if(Pt!==null)kt=Math.max(kt,0),ge=Math.min(ge,Pt.count);else if(xe!==void 0&&xe!==null)kt=Math.max(kt,0),ge=Math.min(ge,xe.count);let je=ge-kt;if(je<0||je===1/0)return;pt.setup(G,z,St,X,Pt);let ze,Be=C;if(Pt!==null)ze=A.get(Pt),Be=J,Be.setIndex(ze);if(G.isMesh)if(z.wireframe===!0)bt.setLineWidth(z.wireframeLinewidth*Te()),Be.setMode(L.LINES);else Be.setMode(L.TRIANGLES);else if(G.isLine){let vn=z.linewidth;if(vn===void 0)vn=1;if(bt.setLineWidth(vn*Te()),G.isLineSegments)Be.setMode(L.LINES);else if(G.isLineLoop)Be.setMode(L.LINE_LOOP);else Be.setMode(L.LINE_STRIP)}else if(G.isPoints)Be.setMode(L.POINTS);else if(G.isSprite)Be.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(!ae.get("WEBGL_multi_draw")){let{_multiDrawStarts:vn,_multiDrawCounts:Bt,_multiDrawCount:Pn}=G,Ee=Pt?A.get(Pt).bytesPerElement:1,Ss=jt.get(z).currentProgram.getUniforms();for(let yn=0;yn<Pn;yn++)Ss.setValue(L,"_gl_DrawID",yn),Be.render(vn[yn]/Ee,Bt[yn])}else Be.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)Be.renderInstances(kt,je,G.count);else if(X.isInstancedBufferGeometry){let vn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Bt=Math.min(X.instanceCount,vn);Be.renderInstances(kt,je,Bt)}else Be.render(kt,je)};function ei(y,N,X,z){if(I!==null&&y.isNodeMaterial)I.setObject(z,y);if(ht===!0)Y.setState(y,X,!1);if(y.transparent===!0&&y.side===si&&y.forceSinglePass===!1)y.side=Tn,y.needsUpdate=!0,qr(y,N,z),y.side=xr,y.needsUpdate=!0,qr(y,N,z),y.side=si;else qr(y,N,z)}this.compile=function(y,N,X=null){if(X===null)X=y;if(I!==null)I.renderStart(y,N,X);if(E=vt.get(X),E.init(N),f.push(E),X.traverseVisible(function(G){if(G.isLight&&G.layers.test(N.layers)){if(E.pushLight(G),G.castShadow)E.pushShadow(G)}}),y!==X)y.traverseVisible(function(G){if(G.isLight&&G.layers.test(N.layers)){if(E.pushLight(G),G.castShadow)E.pushShadow(G)}});if(E.setupLights(),I!==null)I.updateLights(E.state.lightsArray);if(wt=this.localClippingEnabled,ht=Y.init(this.clippingPlanes,wt),ht===!0)Y.setGlobalState(this.clippingPlanes,N);if(I!==null)Q.render(E.state.shadowsArray,X,N);let z=new Set;if(y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let yt=G.material;if(yt)if(Array.isArray(yt))for(let Ot=0;Ot<yt.length;Ot++){let St=yt[Ot];ei(St,X,N,G),z.add(St)}else ei(yt,X,N,G),z.add(yt)}),E=f.pop(),I!==null)I.renderEnd();return z},this.compileAsync=function(y,N,X=null){let z=this.compile(y,N,X);return new Promise((G)=>{function yt(){if(z.forEach(function(Ot){let Pt=jt.get(Ot).currentProgram;if(Pt===void 0||Pt.isReady())z.delete(Ot)}),z.size===0){G(y);return}setTimeout(yt,10)}if(ae.get("KHR_parallel_shader_compile")!==null)yt();else setTimeout(yt,10)})};let Bl=null;function wm(y){if(Bl)Bl(y)}function Eu(){ys.stop()}function Au(){ys.start()}let ys=new Qf;if(ys.setAnimationLoop(wm),typeof self<"u")ys.setContext(self);this.setAnimationLoop=function(y){Bl=y,Dt.setAnimationLoop(y),y===null?ys.stop():ys.start()},Dt.addEventListener("sessionstart",Eu),Dt.addEventListener("sessionend",Au),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(I!==null)I.renderStart(y,N);let X=Dt.enabled===!0&&Dt.isPresenting===!0,z=v!==null&&(O===null||X)&&v.begin(R,O);if(y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(N.parent===null&&N.matrixWorldAutoUpdate===!0)N.updateMatrixWorld();if(Dt.enabled===!0&&Dt.isPresenting===!0&&(v===null||v.isCompositing()===!1)){if(Dt.cameraAutoUpdate===!0)Dt.updateCamera(N);N=Dt.getCamera()}if(y.isScene===!0)y.onBeforeRender(R,y,N,O);if(E=vt.get(y,f.length),E.init(N),E.state.textureUnits=ie.getTextureUnits(),f.push(E),Mt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera)st.setFromArrayCamera(N);else tt.setFromProjectionMatrix(Mt,ph,N.reversedDepth);if(wt=this.localClippingEnabled,ht=Y.init(this.clippingPlanes,wt),S=mt.get(y,T.length),S.init(),T.push(S),this.info.render.frame++,Dt.enabled===!0&&Dt.isPresenting===!0){let Ot=R.xr.getDepthSensingMesh();if(Ot!==null)kl(Ot,N,-1/0,R.sortObjects)}if(kl(y,N,0,R.sortObjects),S.finish(),I!==null)I.updateLights(E.state.lightsArray);if(R.sortObjects===!0)S.sort(ut,Kt);if(fe=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,fe)_t.addToRenderList(S,y);if(this.info.autoReset===!0)this.info.reset();if(ht===!0)Y.beginShadows();let G=E.state.shadowsArray;if(Q.render(G,y,N),ht===!0)Y.endShadows();if((z&&v.hasRenderPass())===!1){let Ot=S.opaque,St=S.transmissive;if(E.setupLights(),N.isArrayCamera){let Pt=N.cameras;if(St.length>0)for(let $t=0,ne=Pt.length;$t<ne;$t++){let xe=Pt[$t];Cu(Ot,St,y,xe)}if(fe)_t.render(y);for(let $t=0,ne=Pt.length;$t<ne;$t++){let xe=Pt[$t];Ru(S,y,xe,xe.viewport)}}else{if(St.length>0)Cu(Ot,St,y,N);if(fe)_t.render(y);Ru(S,y,N)}}if(O!==null&&K===0)ie.updateMultisampleRenderTarget(O),ie.updateRenderTargetMipmap(O);if(z)v.end(R);if(y.isScene===!0)y.onAfterRender(R,y,N);if(pt.resetDefaultState(),q=-1,V=null,f.pop(),f.length>0){if(E=f[f.length-1],ie.setTextureUnits(E.state.textureUnits),ht===!0)Y.setGlobalState(R.clippingPlanes,E.state.camera)}else E=null;if(T.pop(),T.length>0)S=T[T.length-1];else S=null;if(I!==null)I.renderEnd()};function kl(y,N,X,z){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD){if(y.autoUpdate===!0)y.update(N)}else if(y.isLight){if(E.pushLight(y),y.castShadow)E.pushShadow(y)}else if(y.isSprite){let Ot=N.isArrayCamera?st:tt;if(!y.frustumCulled||y.intersectsFrustum(Ot)){if(z)Vt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Mt);let St=B.update(y),Pt=y.material;if(Pt.visible)S.push(y,St,Pt,X,Vt.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){let Ot=N.isArrayCamera?st:tt;if(!y.frustumCulled||y.intersectsFrustum(Ot)){let St=B.update(y),Pt=y.material;if(z){if(y.boundingSphere!==void 0){if(y.boundingSphere===null)y.computeBoundingSphere();Vt.copy(y.boundingSphere.center)}else{if(St.boundingSphere===null)St.computeBoundingSphere();Vt.copy(St.boundingSphere.center)}Vt.applyMatrix4(y.matrixWorld).applyMatrix4(Mt)}if(Array.isArray(Pt)){let $t=St.groups;for(let ne=0,xe=$t.length;ne<xe;ne++){let kt=$t[ne],ge=Pt[kt.materialIndex];if(ge&&ge.visible)S.push(y,St,ge,X,Vt.z,kt,N)}}else if(Pt.visible)S.push(y,St,Pt,X,Vt.z,null,N)}}}let yt=y.children;for(let Ot=0,St=yt.length;Ot<St;Ot++)kl(yt[Ot],N,X,z)}function Ru(y,N,X,z){let{opaque:G,transmissive:yt,transparent:Ot}=y;if(E.setupLightsView(X),ht===!0)Y.setGlobalState(R.clippingPlanes,X);if(z)bt.viewport(Z.copy(z));if(G.length>0)ko(G,N,X);if(yt.length>0)ko(yt,N,X);if(Ot.length>0)ko(Ot,N,X);bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Cu(y,N,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let kt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new oi(1,1,{generateMipmaps:!0,type:kt?Ni:_i,minFilter:vr,samples:Math.max(4,nn.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let yt=E.state.transmissionRenderTarget[z.id],Ot=z.viewport||Z;yt.setSize(Ot.z*R.transmissionResolutionScale,Ot.w*R.transmissionResolutionScale);let St=R.getRenderTarget(),Pt=R.getActiveCubeFace(),$t=R.getActiveMipmapLevel();if(R.setRenderTarget(yt),R.getClearColor(j),rt=R.getClearAlpha(),rt<1)R.setClearColor(16777215,0.5);if(R.clear(),fe)_t.render(X);let ne=R.toneMapping;R.toneMapping=Ii;let xe=z.viewport;if(z.viewport!==void 0)z.viewport=void 0;if(E.setupLightsView(z),ht===!0)Y.setGlobalState(R.clippingPlanes,z);if(ko(y,X,z),ie.updateMultisampleRenderTarget(yt),ie.updateRenderTargetMipmap(yt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ge=0,je=N.length;ge<je;ge++){let ze=N[ge],{object:Be,geometry:vn,material:Bt,group:Pn}=ze;if(Bt.side===si&&Be.layers.test(z.layers)){let Ee=Bt.side;Bt.side=Tn,Bt.needsUpdate=!0,Pu(Be,X,z,vn,Bt,Pn),Bt.side=Ee,Bt.needsUpdate=!0,kt=!0}}if(kt===!0)ie.updateMultisampleRenderTarget(yt),ie.updateRenderTargetMipmap(yt)}if(R.setRenderTarget(St,Pt,$t),R.setClearColor(j,rt),xe!==void 0)z.viewport=xe;R.toneMapping=ne}function ko(y,N,X){let z=N.isScene===!0?N.overrideMaterial:null;for(let G=0,yt=y.length;G<yt;G++){let Ot=y[G],{object:St,geometry:Pt,group:$t}=Ot,ne=Ot.material;if(ne.allowOverride===!0&&z!==null)ne=z;if(St.layers.test(X.layers))Pu(St,N,X,Pt,ne,$t)}}function Pu(y,N,X,z,G,yt){if(I!==null&&G.isNodeMaterial)I.setObject(y,G);if(y.onBeforeRender(R,N,X,z,G,yt),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(R,N,X,z,y,yt),G.transparent===!0&&G.side===si&&G.forceSinglePass===!1)G.side=Tn,G.needsUpdate=!0,R.renderBufferDirect(X,N,z,G,y,yt),G.side=xr,G.needsUpdate=!0,R.renderBufferDirect(X,N,z,G,y,yt),G.side=si;else R.renderBufferDirect(X,N,z,G,y,yt);y.onAfterRender(R,N,X,z,G,yt)}function Iu(y){let N=0;for(let X of y)if(X.texture!==null)N++;return N}function qr(y,N,X){if(N.isScene!==!0)N=he;let z=jt.get(y),G=E.state.lights,yt=E.state.shadowsArray,Ot=G.state.version,St=it.getParameters(y,G.state,yt,N,X,E.state.lightProbeGridArray),Pt=it.getProgramCacheKey(St),$t=z.programs;z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let ne=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;if(z.envMap=un.get(y.envMap||z.environment,ne),z.envMapRotation=z.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,$t===void 0)y.addEventListener("dispose",Et),$t=new Map,z.programs=$t,z.programVariants=new Map;let xe=$t.get(Pt);if(xe!==void 0){if(z.currentProgram===xe&&z.lightsStateVersion===Ot)return Nu(y,St),xe}else{if(St.uniforms=it.getUniforms(y),I!==null&&y.isNodeMaterial)I.build(y,X,St);y.onBeforeCompile(St,R),xe=it.acquireProgram(St,Pt),$t.set(Pt,xe),z.uniforms=St.uniforms}let kt=z.uniforms;if(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)kt.clippingPlanes=Y.uniform;if(Nu(y,St),z.needsLights=Rm(y),z.lightsStateVersion=Ot,z.needsLights)kt.ambientLightColor.value=G.state.ambient,kt.sunLights.value=G.state.sun,kt.sunLightShadows.value=G.state.sunShadow,kt.directionalLights.value=G.state.directional,kt.directionalLightShadows.value=G.state.directionalShadow,kt.spotLights.value=G.state.spot,kt.spotLightShadows.value=G.state.spotShadow,kt.rectAreaLights.value=G.state.rectArea,kt.ltc_1.value=G.state.rectAreaLTC1,kt.ltc_2.value=G.state.rectAreaLTC2,kt.pointLights.value=G.state.point,kt.pointLightShadows.value=G.state.pointShadow,kt.hemisphereLights.value=G.state.hemi,kt.sunShadowMatrix.value=G.state.sunShadowMatrix,kt.sunShadowCascade.value=G.state.sunShadowCascade,kt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,kt.spotLightMatrix.value=G.state.spotLightMatrix,kt.spotLightMap.value=G.state.spotLightMap,kt.pointShadowMatrix.value=G.state.pointShadowMatrix;return z.numLightProbeGrids=Iu(E.state.lightProbeGridArray),z.currentProgram=xe,z.uniformsList=null,xe}function Tm(y,N,X,z,G){let yt=jt.get(y),Ot=yt.currentProgram.id+","+z+","+G,St=yt.programVariants.get(Ot);if(St===void 0)St=qr(y,N,X),yt.programVariants.set(Ot,St);else yt.currentProgram=St,yt.uniformsList=null,yt.outputColorSpace=z,yt.toneMapping=G;return St}function Du(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=Eo.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function Nu(y,N){let X=jt.get(y);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Em(y,N,X,z,G){if(N.isScene!==!0)N=he;ie.resetTextureUnits();let yt=N.fog,Ot=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,St=O===null?R.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:be.workingColorSpace,Pt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,$t=un.get(z.envMap||Ot,Pt),ne=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,xe=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),kt=!!X.morphAttributes.position,ge=!!X.morphAttributes.normal,je=!!X.morphAttributes.color,ze=Ii;if(z.toneMapped){if(O===null||O.isXRRenderTarget===!0)ze=R.toneMapping}let Be=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,vn=Be!==void 0?Be.length:0,Bt=jt.get(z),Pn=E.state.lights;if(ht===!0){if(wt===!0||y!==V){let Ve=y===V&&z.id===q;Y.setState(z,y,Ve)}}let Ee=!1,Ss=!1;if(z.version===Bt.__version){if(Bt.needsLights&&Bt.lightsStateVersion!==Pn.state.version)Ee=!0;else if(G.isBatchedMesh&&Bt.batching===!1)Ee=!0;else if(!G.isBatchedMesh&&Bt.batching===!0)Ee=!0;else if(G.isBatchedMesh&&Bt.batchingColor===!0&&G._colorsTexture===null)Ee=!0;else if(G.isBatchedMesh&&Bt.batchingColor===!1&&G._colorsTexture!==null)Ee=!0;else if(G.isInstancedMesh&&Bt.instancing===!1)Ee=!0;else if(!G.isInstancedMesh&&Bt.instancing===!0)Ee=!0;else if(G.isSkinnedMesh&&Bt.skinning===!1)Ee=!0;else if(!G.isSkinnedMesh&&Bt.skinning===!0)Ee=!0;else if(G.isInstancedMesh&&Bt.instancingColor===!0&&G.instanceColor===null)Ee=!0;else if(G.isInstancedMesh&&Bt.instancingColor===!1&&G.instanceColor!==null)Ee=!0;else if(G.isInstancedMesh&&Bt.instancingMorph===!0&&G.morphTexture===null)Ee=!0;else if(G.isInstancedMesh&&Bt.instancingMorph===!1&&G.morphTexture!==null)Ee=!0;else if(Bt.envMap!==$t)Ee=!0;else if(z.fog===!0&&Bt.fog!==yt)Ee=!0;else if(Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==Y.numPlanes||Bt.numIntersection!==Y.numIntersection))Ee=!0;else if(Bt.vertexAlphas!==ne)Ee=!0;else if(Bt.vertexTangents!==xe)Ee=!0;else if(Bt.morphTargets!==kt)Ee=!0;else if(Bt.morphNormals!==ge)Ee=!0;else if(Bt.morphColors!==je)Ee=!0;else if(Bt.morphTargetsCount!==vn)Ee=!0;else if(Bt.numLightProbeGrids!==Iu(E.state.lightProbeGridArray))Ee=!0;else if(Bt.outputColorSpace!==St||Bt.toneMapping!==ze)Ss=!0}else Ee=!0,Bt.__version=z.version;let yn=Bt.currentProgram;if(Ee===!0||Ss===!0){if(yn=Ss===!0?Tm(z,N,G,St,ze):qr(z,N,G),I&&z.isNodeMaterial)I.onUpdateProgram(z,yn,Bt)}let zo=!1,ts=!1,Ms=!1,Se=yn.getUniforms(),_n=Bt.uniforms;if(bt.useProgram(yn.program))zo=!0,ts=!0,Ms=!0;if(z.id!==q)q=z.id,ts=!0;if(zo||V!==y){if(bt.buffers.depth.getReversed()&&y.reversedDepth!==!0)y._reversedDepth=!0,y.updateProjectionMatrix();Se.setValue(L,"projectionMatrix",y.projectionMatrix),Se.setValue(L,"viewMatrix",y.matrixWorldInverse);let dn=Se.map.cameraPosition;if(dn!==void 0)dn.setValue(L,Gt.setFromMatrixPosition(y.matrixWorld));if(nn.logarithmicDepthBuffer)Se.setValue(L,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2));if(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)Se.setValue(L,"isOrthographic",y.isOrthographicCamera===!0);if(V!==y)V=y,ts=!0,Ms=!0}if(Bt.needsLights){if(Pn.state.sunShadowMap.length>0)Se.setValue(L,"sunShadowMap",Pn.state.sunShadowMap,ie);if(Pn.state.directionalShadowMap.length>0)Se.setValue(L,"directionalShadowMap",Pn.state.directionalShadowMap,ie);if(Pn.state.spotShadowMap.length>0)Se.setValue(L,"spotShadowMap",Pn.state.spotShadowMap,ie);if(Pn.state.pointShadowMap.length>0)Se.setValue(L,"pointShadowMap",Pn.state.pointShadowMap,ie)}if(G.isSkinnedMesh){Se.setOptional(L,G,"bindMatrix"),Se.setOptional(L,G,"bindMatrixInverse");let Ve=G.skeleton;if(Ve){if(Ve.boneTexture===null)Ve.computeBoneTexture();Se.setValue(L,"boneTexture",Ve.boneTexture,ie)}}if(G.isBatchedMesh){if(Se.setOptional(L,G,"batchingTexture"),Se.setValue(L,"batchingTexture",G._matricesTexture,ie),Se.setOptional(L,G,"batchingIdTexture"),Se.setValue(L,"batchingIdTexture",G._indirectTexture,ie),Se.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null)Se.setValue(L,"batchingColorTexture",G._colorsTexture,ie)}let di=X.morphAttributes;if(di.position!==void 0||di.normal!==void 0||di.color!==void 0)Yt.update(G,X,yn);if(ts||Bt.receiveShadow!==G.receiveShadow)Bt.receiveShadow=G.receiveShadow,Se.setValue(L,"receiveShadow",G.receiveShadow);if((z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null)_n.envMapIntensity.value=N.environmentIntensity;if(_n.dfgLUT!==void 0)_n.dfgLUT.value=zv();if(ts){if(Se.setValue(L,"toneMappingExposure",R.toneMappingExposure),Bt.needsLights)Am(_n,Ms);if(yt&&z.fog===!0)et.refreshFogUniforms(_n,yt);if(et.refreshMaterialUniforms(_n,z,ft,ot,E.state.transmissionRenderTarget[y.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Ve=M,dn=0;for(let Ti of E.state.lightProbeGridArray){if(Ti.texture===null)continue;Ve.textures[dn]=Ti.texture,Ve.min[dn]=Ti.boundingBox.min,Ve.max[dn]=Ti.boundingBox.max,Ve.resolution[dn]=Ti.resolution,Ve.intensity[dn]=Ti.intensity,dn++}for(let Ti in Ve)Ve[Ti].length=dn;_n.probesSH.value=Ve.textures,_n.probesMin.value=Ve.min,_n.probesMax.value=Ve.max,_n.probesResolution.value=Ve.resolution,_n.probesIntensity.value=Ve.intensity}Eo.upload(L,Du(Bt),_n,ie)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0)Eo.upload(L,Du(Bt),_n,ie),z.uniformsNeedUpdate=!1;if(z.isSpriteMaterial)Se.setValue(L,"center",G.center);if(Se.setValue(L,"modelViewMatrix",G.modelViewMatrix),Se.setValue(L,"normalMatrix",G.normalMatrix),Se.setValue(L,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Ve=z.uniformsGroups;for(let dn=0,Ti=Ve.length;dn<Ti;dn++){let Uu=Ve[dn];Tt.update(Uu,yn),Tt.bind(Uu,yn)}}return yn}function Am(y,N){y.ambientLightColor.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function Rm(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(y,N,X){let z=jt.get(y);if(z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1)z.__useRenderToTexture=!1;jt.get(y.texture).__webglTexture=N,jt.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let X=jt.get(y);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,X=0){O=y,W=N,K=X;let z=null,G=!1,yt=!1;if(y){let St=jt.get(y);if(St.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(L.FRAMEBUFFER,St.__webglFramebuffer),Z.copy(y.viewport),Ct.copy(y.scissor),xt=y.scissorTest,bt.viewport(Z),bt.scissor(Ct),bt.setScissorTest(xt),q=-1;return}else if(St.__webglFramebuffer===void 0)ie.setupRenderTarget(y);else if(St.__hasExternalTextures)ie.rebindTextures(y,jt.get(y.texture).__webglTexture,jt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let ne=y.depthTexture;if(St.__boundDepthTexture!==ne){if(ne!==null&&jt.has(ne)&&(y.width!==ne.image.width||y.height!==ne.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(y)}}let Pt=y.texture;if(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)yt=!0;let $t=jt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget){if(Array.isArray($t[N]))z=$t[N][X];else z=$t[N];G=!0}else if(y.samples>0&&ie.useMultisampledRTT(y)===!1)z=jt.get(y).__webglMultisampledFramebuffer;else if(Array.isArray($t))z=$t[X];else z=$t;Z.copy(y.viewport),Ct.copy(y.scissor),xt=y.scissorTest}else Z.copy(zt).multiplyScalar(ft).round(),Ct.copy(Ft).multiplyScalar(ft).round(),xt=Zt;if(X!==0)z=k;if(bt.bindFramebuffer(L.FRAMEBUFFER,z))bt.drawBuffers(y,z);if(bt.viewport(Z),bt.scissor(Ct),bt.setScissorTest(xt),G){let St=jt.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,St.__webglTexture,X)}else if(yt){let St=N;for(let Pt=0;Pt<y.textures.length;Pt++){let $t=jt.get(y.textures[Pt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Pt,$t.__webglTexture,X,St)}}else if(y!==null&&X!==0){let St=jt.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,St.__webglTexture,X)}q=-1};function Lu(y){let N=jt.get(y);if(N.__readFormat!==y.format||N.__readType!==y.type)N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=nn.textureFormatReadable(y.format),N.__typeReadable=nn.textureTypeReadable(y.type);return N}if(this.readRenderTargetPixels=function(y,N,X,z,G,yt,Ot,St=0){if(!(y&&y.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=jt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ot!==void 0)Pt=Pt[Ot];if(Array.isArray(Pt))Pt=Pt[0];if(Pt){let $t=bt.getBoundFramebuffer(L.READ_FRAMEBUFFER);bt.bindFramebuffer(L.READ_FRAMEBUFFER,Pt);try{let ne=y.textures[St],{format:xe,type:kt}=ne;if(y.textures.length>1)L.readBuffer(L.COLOR_ATTACHMENT0+St);let ge=Lu(ne);if(ge.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(N>=0&&N<=y.width-z&&(X>=0&&X<=y.height-G))L.readPixels(N,X,z,G,nt.convert(xe),nt.convert(kt),yt)}finally{bt.bindFramebuffer(L.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(y,N,X,z,G,yt,Ot,St=0){if(!(y&&y.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=jt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ot!==void 0)Pt=Pt[Ot];if(Array.isArray(Pt))Pt=Pt[0];if(Pt)if(N>=0&&N<=y.width-z&&(X>=0&&X<=y.height-G)){let $t=bt.getBoundFramebuffer(L.READ_FRAMEBUFFER);bt.bindFramebuffer(L.READ_FRAMEBUFFER,Pt);let ne=y.textures[St],{format:xe,type:kt}=ne;if(y.textures.length>1)L.readBuffer(L.COLOR_ATTACHMENT0+St);let ge=Lu(ne);if(ge.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,je),L.bufferData(L.PIXEL_PACK_BUFFER,yt.byteLength,L.STREAM_READ),L.readPixels(N,X,z,G,nt.convert(xe),nt.convert(kt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(L.READ_FRAMEBUFFER,$t);let ze=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await mf(L,ze,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,je),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,yt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(je),L.deleteSync(ze),yt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,X=0){let z=Math.pow(2,-X),G=Math.floor(y.image.width*z),yt=Math.floor(y.image.height*z),Ot=N!==null?N.x:0,St=N!==null?N.y:0;ie.setTexture2D(y,0),bt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Ot,St,G,yt),bt.unbindTexture()},this.copyTextureToTexture=function(y,N,X=null,z=null,G=0,yt=0){let Ot,St,Pt,$t,ne,xe,kt,ge,je,ze=y.isCompressedTexture?y.mipmaps[yt]:y.image;if(X!==null)Ot=X.max.x-X.min.x,St=X.max.y-X.min.y,Pt=X.isBox3?X.max.z-X.min.z:1,$t=X.min.x,ne=X.min.y,xe=X.isBox3?X.min.z:0;else{let Se=Math.pow(2,-G);if(Ot=Math.floor(y.width*Se),St=Math.floor(y.height*Se),y.isDataArrayTexture)Pt=ze.depth;else if(y.isData3DTexture)Pt=Math.floor(ze.depth*Se);else Pt=1;$t=0,ne=0,xe=0}if(z!==null)kt=z.x,ge=z.y,je=z.z;else kt=0,ge=0,je=0;let Be=nt.convert(N.format),vn=nt.convert(N.type),Bt;if(N.isData3DTexture)ie.setTexture3D(N,0),Bt=L.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)ie.setTexture2DArray(N,0),Bt=L.TEXTURE_2D_ARRAY;else ie.setTexture2D(N,0),Bt=L.TEXTURE_2D;bt.activeTexture(L.TEXTURE0),bt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),bt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),bt.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let Pn=bt.getParameter(L.UNPACK_ROW_LENGTH),Ee=bt.getParameter(L.UNPACK_IMAGE_HEIGHT),Ss=bt.getParameter(L.UNPACK_SKIP_PIXELS),yn=bt.getParameter(L.UNPACK_SKIP_ROWS),zo=bt.getParameter(L.UNPACK_SKIP_IMAGES);bt.pixelStorei(L.UNPACK_ROW_LENGTH,ze.width),bt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ze.height),bt.pixelStorei(L.UNPACK_SKIP_PIXELS,$t),bt.pixelStorei(L.UNPACK_SKIP_ROWS,ne),bt.pixelStorei(L.UNPACK_SKIP_IMAGES,xe);let ts=y.isDataArrayTexture||y.isData3DTexture,Ms=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let Se=jt.get(y),_n=jt.get(N),di=jt.get(Se.__renderTarget),Ve=jt.get(_n.__renderTarget);bt.bindFramebuffer(L.READ_FRAMEBUFFER,di.__webglFramebuffer),bt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let dn=0;dn<Pt;dn++){if(ts)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,jt.get(y).__webglTexture,G,xe+dn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,jt.get(N).__webglTexture,yt,je+dn);L.blitFramebuffer($t,ne,$t+Ot,ne+St,kt,ge,kt+Ot,ge+St,L.DEPTH_BUFFER_BIT,L.NEAREST)}bt.bindFramebuffer(L.READ_FRAMEBUFFER,null),bt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||jt.has(y)){let Se=jt.get(y),_n=jt.get(N);bt.bindFramebuffer(L.READ_FRAMEBUFFER,U),bt.bindFramebuffer(L.DRAW_FRAMEBUFFER,F);for(let di=0;di<Pt;di++){if(ts)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.__webglTexture,G,xe+di);else L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Se.__webglTexture,G);if(Ms)L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_n.__webglTexture,yt,je+di);else L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_n.__webglTexture,yt);if(G!==0)L.blitFramebuffer($t,ne,$t+Ot,ne+St,kt,ge,kt+Ot,ge+St,L.COLOR_BUFFER_BIT,L.NEAREST);else if(Ms)L.copyTexSubImage3D(Bt,yt,kt,ge,je+di,$t,ne,Ot,St);else L.copyTexSubImage2D(Bt,yt,kt,ge,$t,ne,Ot,St)}bt.bindFramebuffer(L.READ_FRAMEBUFFER,null),bt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Ms)if(y.isDataTexture||y.isData3DTexture)L.texSubImage3D(Bt,yt,kt,ge,je,Ot,St,Pt,Be,vn,ze.data);else if(N.isCompressedArrayTexture)L.compressedTexSubImage3D(Bt,yt,kt,ge,je,ze.width,ze.height,Pt,Be,ze.data);else L.texSubImage3D(Bt,yt,kt,ge,je,Ot,St,Pt,Be,vn,ze);else if(y.isDataTexture)L.texSubImage2D(L.TEXTURE_2D,yt,kt,ge,Ot,St,Be,vn,ze.data);else if(y.isCompressedTexture)L.compressedTexSubImage2D(L.TEXTURE_2D,yt,kt,ge,ze.width,ze.height,Be,ze.data);else L.texSubImage2D(L.TEXTURE_2D,yt,kt,ge,Ot,St,Be,vn,ze);if(bt.pixelStorei(L.UNPACK_ROW_LENGTH,Pn),bt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ee),bt.pixelStorei(L.UNPACK_SKIP_PIXELS,Ss),bt.pixelStorei(L.UNPACK_SKIP_ROWS,yn),bt.pixelStorei(L.UNPACK_SKIP_IMAGES,zo),yt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0)L.generateMipmap(Bt);bt.unbindTexture()},this.initRenderTarget=function(y){if(jt.get(y).__webglFramebuffer===void 0)ie.setupRenderTarget(y)},this.initTexture=function(y){if(y.isCubeTexture)ie.setTextureCube(y,0);else if(y.isData3DTexture)ie.setTexture3D(y,0);else if(y.isDataArrayTexture||y.isCompressedArrayTexture)ie.setTexture2DArray(y,0);else ie.setTexture2D(y,0);bt.unbindTexture()},this.resetState=function(){W=0,K=0,O=null,bt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ph}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}}var xp={type:"change"},Kh={type:"start"},vp={type:"end"},rl=new bo,bp=new ii,Gv=Math.cos(70*xh.DEG2RAD),mn=new P,Gn=2*Math.PI,Ae={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jh=0.000001;class jh extends ja{constructor(t,e=null){super(t,e);if(this.state=Ae.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rs.ROTATE,MIDDLE:rs.DOLLY,RIGHT:rs.PAN},this.touches={ONE:os.ROTATE,TWO:os.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Dn,this._lastTargetPosition=new P,this._quat=new Dn().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mo,this._sphericalDelta=new Mo,this._scale=1,this._panOffset=new P,this._rotateStart=new lt,this._rotateEnd=new lt,this._rotateDelta=new lt,this._panStart=new lt,this._panEnd=new lt,this._panDelta=new lt,this._dollyStart=new lt,this._dollyEnd=new lt,this._dollyDelta=new lt,this._dollyDirection=new P,this._mouse=new lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Hv.bind(this),this._onPointerDown=Vv.bind(this),this._onPointerUp=Wv.bind(this),this._onContextMenu=Kv.bind(this),this._onMouseWheel=Yv.bind(this),this._onKeyDown=$v.bind(this),this._onTouchStart=Zv.bind(this),this._onTouchMove=Jv.bind(this),this._onMouseDown=Xv.bind(this),this._onMouseMove=qv.bind(this),this._interceptControlDown=jv.bind(this),this._interceptControlUp=Qv.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(t){if(this._cursorStyle=t,t==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=Ae.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(xp),this.update(),this.state=Ae.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;if(mn.copy(e).sub(this.target),mn.applyQuaternion(this._quat),this._spherical.setFromVector3(mn),this.autoRotate&&this.state===Ae.NONE)this._rotateLeft(this._getAutoRotationAngle(t));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=Gn;else if(n>Math.PI)n-=Gn;if(i<-Math.PI)i+=Gn;else if(i>Math.PI)i-=Gn;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(mn.setFromSpherical(this._spherical),mn.applyQuaternion(this._quatInverse),e.copy(this.target).add(mn),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=mn.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(rl.origin.copy(this.object.position),rl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(rl.direction))<Gv)this.object.lookAt(this.target);else bp.setFromNormalAndCoplanarPoint(this.object.up,this.target),rl.intersectPlane(bp,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Jh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jh||this._lastTargetPosition.distanceToSquared(this.target)>Jh)return this.dispatchEvent(xp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(t){if(t!==null)return Gn/60*this.autoRotateSpeed*t;else return Gn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*0.01);return Math.pow(0.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){mn.setFromMatrixColumn(e,0),mn.multiplyScalar(-t),this._panOffset.add(mn)}_panUp(t,e){if(this.screenSpacePanning===!0)mn.setFromMatrixColumn(e,1);else mn.setFromMatrixColumn(e,0),mn.crossVectors(this.object.up,mn);mn.multiplyScalar(t),this._panOffset.add(mn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;mn.copy(i).sub(this.target);let s=mn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){if(this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){if(this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0)this._dollyIn(this._getZoomScale(t.deltaY));else if(t.deltaY>0)this._dollyOut(this._getZoomScale(t.deltaY));this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(Gn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);e=!0;break;case this.keys.BOTTOM:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(-Gn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);e=!0;break;case this.keys.LEFT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(Gn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);e=!0;break;case this.keys.RIGHT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(-Gn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);e=!0;break}if(e)t.preventDefault(),this.update()}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enablePan)this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enableRotate)this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=0.5*(t.pageX+n.x),s=0.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(t.pageX+e.x)*0.5,o=(t.pageY+e.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enablePan)this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enableRotate)this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];if(e===void 0)e=new lt,this._pointerPositions[t.pointerId]=e;e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(t.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function Vv(t){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(t))return;if(this._addPointer(t),t.pointerType==="touch")this._onTouchStart(t);else this._onMouseDown(t);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function Hv(t){if(this.enabled===!1)return;if(t.pointerType==="touch")this._onTouchMove(t);else this._onMouseMove(t)}function Wv(t){switch(this._removePointer(t),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vp),this.state=Ae.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function Xv(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case rs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=Ae.DOLLY;break;case rs.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=Ae.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=Ae.ROTATE}break;case rs.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=Ae.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=Ae.PAN}break;default:this.state=Ae.NONE}if(this.state!==Ae.NONE)this.dispatchEvent(Kh)}function qv(t){switch(this.state){case Ae.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case Ae.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case Ae.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function Yv(t){if(this.enabled===!1||this.enableZoom===!1||this.state!==Ae.NONE)return;t.preventDefault(),this.dispatchEvent(Kh),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(vp)}function $v(t){if(this.enabled===!1)return;this._handleKeyDown(t)}function Zv(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case os.ROTATE:if(this.enableRotate===!1){this.state=Ae.NONE;break}this._handleTouchStartRotate(t),this.state=Ae.TOUCH_ROTATE;break;case os.PAN:if(this.enablePan===!1){this.state=Ae.NONE;break}this._handleTouchStartPan(t),this.state=Ae.TOUCH_PAN;break;default:this.state=Ae.NONE}break;case 2:switch(this.touches.TWO){case os.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=Ae.TOUCH_DOLLY_PAN;break;case os.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=Ae.TOUCH_DOLLY_ROTATE;break;default:this.state=Ae.NONE}break;default:this.state=Ae.NONE}if(this.state!==Ae.NONE)this.dispatchEvent(Kh)}function Jv(t){switch(this._trackPointer(t),this.state){case Ae.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case Ae.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case Ae.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case Ae.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=Ae.NONE}}function Kv(t){if(this.enabled===!1)return;t.preventDefault()}function jv(t){if(t.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Qv(t){if(t.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class Qh extends yr{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let t=new ai;t.deleteAttribute("uv");let e=new Gs({side:Tn}),n=new Gs,i=new Za(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new Qe(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new Da(t,n,6),o=new In;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new Qe(t,Ar(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new Qe(t,Ar(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new Qe(t,Ar(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let u=new Qe(t,Ar(43));u.position.set(-0.462,8.89,14.52),u.scale.set(4.38,5.441,0.088),this.add(u);let h=new Qe(t,Ar(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,0.1),this.add(h);let d=new Qe(t,Ar(100));d.position.set(0,20,0),d.scale.set(1,0.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function Ar(t){return new Mr({color:0,emissive:16777215,emissiveIntensity:t})}var Ao=new P;function hi(t,e,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ao.copy(e),Ao[i]=0,Ao.normalize();let c=0.5*o/(o+a),u=1-Ao.angleTo(t)/l;if(Math.sign(Ao[n])===1)return u*c;else return a/(o+a)+c+c*(1-u)}class ol extends ai{constructor(t=1,e=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(t/2,e/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new P,l=new P,c=new P(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,_=new P,b=0.5/r;for(let m=0,g=0;m<u.length;m+=3,g+=2)switch(a.fromArray(u,m),l.copy(a),l.x-=Math.sign(l.x)*b,l.y-=Math.sign(l.y)*b,l.z-=Math.sign(l.z)*b,l.normalize(),u[m+0]=c.x*Math.sign(a.x)+l.x*s,u[m+1]=c.y*Math.sign(a.y)+l.y*s,u[m+2]=c.z*Math.sign(a.z)+l.z*s,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/p)){case 0:_.set(1,0,0),d[g+0]=hi(_,l,"z","y",s,n),d[g+1]=1-hi(_,l,"y","z",s,e);break;case 1:_.set(-1,0,0),d[g+0]=1-hi(_,l,"z","y",s,n),d[g+1]=1-hi(_,l,"y","z",s,e);break;case 2:_.set(0,1,0),d[g+0]=1-hi(_,l,"x","z",s,t),d[g+1]=hi(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),d[g+0]=1-hi(_,l,"x","z",s,t),d[g+1]=1-hi(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),d[g+0]=1-hi(_,l,"x","y",s,t),d[g+1]=1-hi(_,l,"y","x",s,e);break;case 5:_.set(0,0,-1),d[g+0]=hi(_,l,"x","y",s,t),d[g+1]=1-hi(_,l,"y","x",s,e);break}}static fromJSON(t){return new ol(t.width,t.height,t.depth,t.segments,t.radius)}}var Nt=Math.PI,at=(t,e=0.6,n=0,i={})=>new Gs({color:t,roughness:e,metalness:n,...i}),Vn=at(1513243,0.55),ww=at(2368554,0.7),ve=at(11843775,0.3,0.95),xi=at(14725194,0.3,0.95),Kn=at(1118484,0.4),Un=at(11580603,0.35,0.9),Ro=at(15921902,0.5),Ut=(t,e,n,i=0)=>i?new ol(t,e,n,3,i):new ai(t,e,n),Wt=(t,e,n=32,i=t)=>new Sr(t,i,e,n),H=(t,e,n,i=0,s=0,r=0)=>{let o=new Qe(e,n);return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,t.add(o),o},ty=24,gn=(t,e,n,i=ty)=>{let s=document.createElement("canvas");s.width=t*i,s.height=e*i;let r=s.getContext("2d"),o=new Ua(s);return o.userData.go=()=>{r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,t,e),r.textBaseline="middle",n(r,t,e),o.needsUpdate=!0},o.userData.go(),o.colorSpace=Ea,o.anisotropy=8,o},oe=(t,e,n,i,s=1.5,r="#f4f4f4",o="center",a=0)=>{t.save(),t.translate(n,i),t.rotate(a),t.fillStyle=r,t.font=`700 ${s}px Cove,Menlo,monospace`,t.textAlign=o,t.fillText(e,0,0),t.restore()},Oi=(t,e,n,i,s,r=1.6,o)=>{let a=at(i,0.5),l=(c)=>at(16777215,0.45,0.05,{map:gn(e,n,(u)=>{u.fillStyle="#"+new ue(i).getHexString(),u.fillRect(0,0,e,n),c(u,e,n)})});return H(t,Ut(e,r,n),[a,a,s?l(s):a,o?l(o):a,a,a],0,-r/2,0)},al=(t,e,n,i=0.85,s="#d8b25a")=>{t.fillStyle=s,t.beginPath(),t.arc(e,n,i,0,7),t.fill(),t.fillStyle="#1a1a1a",t.beginPath(),t.arc(e,n,i*0.5,0,7),t.fill()},Xs=(t,e,n,i=1.6,s=0.8,r=Kn)=>{H(t,Ut(i,0.6,s),r,e,0.3,n),H(t,Ut(i*0.22,0.64,s),Un,e-i*0.4,0.32,n),H(t,Ut(i*0.22,0.64,s),Un,e+i*0.4,0.32,n)},yp=(t)=>t.traverse((e)=>{for(let n of[].concat(e.material||[]))n.map?.userData.go?.()});function Sp(t=470,e=330){return H(new me,Ut(t,3,e,1.4),[0,0,1,0,0,0].map((n)=>n?at(16777215,0.85,0,{map:gn(t/10,e/10,(i,s,r)=>{i.fillStyle="#1d1838",i.fillRect(0,0,s,r);for(let[o,a,l]of[[1,0.035,"#2a2350"],[5,0.08,"#40357a"]]){i.lineWidth=a,i.strokeStyle=l;for(let c=0;c<=s;c+=o)i.beginPath(),i.moveTo(c,0),i.lineTo(c,r),i.stroke();for(let c=0;c<=r;c+=o)i.beginPath(),i.moveTo(0,c),i.lineTo(s,c),i.stroke()}})}):at(1906744,0.9)),0,-1.5,8)}function Mp(t,e){let n=new Zh({antialias:!0,powerPreference:"low-power"});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=_a,n.toneMapping=uo,n.toneMappingExposure=0.82,t.prepend(n.domElement);let i=new yr;i.background=new ue(1380395),i.environment=new wr(n).fromScene(new Qh,0.04).texture,i.environmentIntensity=0.55;let s=new wn(30,1,5,4000),r=new jh(s,n.domElement);r.minDistance=45,r.maxDistance=900,r.maxPolarAngle=1.45,r.zoomToCursor=!0;let o=new Ka(16774114,2.7);return o.position.set(-150,330,140),o.castShadow=!0,o.shadow.mapSize.set(4096,4096),Object.assign(o.shadow.camera,{left:-e,right:e,top:e*0.8,bottom:-e*0.8,near:50,far:800}),o.shadow.bias=-0.0004,o.shadow.normalBias=0.12,o.shadow.radius=4,i.add(o),{ren:n,sc:i,cam:s,ctl:r}}var ey="3V3 3V3 RST 4 5 6 7 15 16 17 18 8 3 46 9 10 11 12 13 14 5V GND".split(" "),ny="GND TX RX 1 2 42 41 40 39 38 37 36 35 0 45 48 47 21 20 19 GND GND".split(" "),Me=(t)=>(t-12.5)*2.54,Ce=(t)=>(t-9.5)*2.54,wp=(t)=>23-t,iy=["4","5","6","7","15","16","18","8","9","12","13","14","1","2","42","41","40","0","45","47","21"],qs={pinBack:2,sockBack:3,sockFront:13,pinFront:14,extra:15,power:17};var sy=(t)=>{let e=ey.indexOf(t);return e>=0?{c:wp(e),r:qs.pinBack,s:qs.sockBack}:{c:wp(ny.indexOf(t)),r:qs.pinFront,s:qs.sockFront}},Aw=iy.map((t)=>({v:t,...sy(t)})).sort((t,e)=>t.r-e.r||t.c-e.c),Rw=[["5V",3,qs.sockBack,3,14826318],["3V3",23,qs.sockBack,10,15763770],["GND",23,qs.sockFront,23,2894390]];var tu=(t,e,n)=>H(t,Wt(0.35,1.5,14,0.95),Un,Me(e),-2.3,Ce(n)).rotation.x=Nt,ll=(t,e,n,i,s)=>{for(let r=0;r<n;r++){let o=Me(e+r),a=Ce(i);if(s)H(t,Ut(2.44,8.5,2.5),Vn,o,4.25,a),H(t,Ut(1.1,0.2,1.1),at(328966,0.9),o,8.5,a),H(t,Ut(0.6,3.4,0.3),xi,o,-1.5,a);else H(t,Ut(2.44,2.5,2.5),Vn,o,1.25,a),H(t,Ut(0.64,8.5,0.64),xi,o,4.25,a),H(t,Ut(0.64,3.2,0.64),xi,o,-1.5,a)}};var qt=(t,e,n)=>{let i=Math.max(0,Math.min(1,(t-e)/(n-e)));return i<0.5?4*i**3:1-(2-2*i)**3/2};function eu({G:t,P:e,loose:n,tags:i,STEPS:s,onPlay:r=()=>{},area:o=130,matSize:a=[300,220]}){let l=document.getElementById("stage"),c=document.getElementById("lay"),{ren:u,sc:h,cam:d,ctl:p}=Mp(l,o),_=Sp(...a);_.position.z=6,h.add(_,t);for(let ot in n)h.add(n[ot]);let b=at(16762967,0.35,0.3,{emissive:16753183,emissiveIntensity:0.35}),m=new Map,g=new P;t.traverse((ot)=>ot.isMesh&&m.set(ot,ot.material));let w=0,M=0,S=0,E=0,T=!1,f=0,v=!1,R=0,D=()=>s[w],I=()=>D().play?.d||0,k=()=>{let ot=D();for(let ft in e)e[ft].visible=ot.on.includes(ft);for(let ft in n)n[ft].visible=ot.loose==ft;t.traverse((ft)=>{if(ft.isMesh)ft.material=m.get(ft)});for(let ft of ot.hot||[])e[ft].traverse((ut)=>{if(ut.isMesh)ut.material=b})},U=()=>{t.rotation.x=M*Nt,t.position.set(0,9+M*13+Math.sin(M*Nt)*22,D().z||0),t.updateMatrixWorld(!0)},F=()=>{let{clientWidth:ot,clientHeight:ft}=l,ut=[...D().lab||[],...D().say?.(f)||[]].map(([Kt,zt,Ft,Zt,tt])=>[Kt,t.localToWorld(new P(zt,Ft,Zt)),tt]);for(let[Kt,zt,Ft,Zt]of i)if(n[Zt].visible)zt.updateWorldMatrix(!0,!1),ut.push([Kt,zt.localToWorld(Ft.clone())]);c.innerHTML=ut.map(([Kt,zt,Ft])=>{g.copy(zt).project(d);let Zt=Kt.length*4.4+12;return`<span class="${Ft||""}" style="left:${Math.max(Zt,Math.min(ot-Zt,(g.x+1)/2*ot)).toFixed(1)}px;top:${((1-g.y)/2*ft).toFixed(1)}px">${Kt}</span>`}).join("")},W=new wn(24,1,5,500),K=()=>{let ot=D().zoom?.(f);if(!ot?.length)return;let{clientWidth:ft,clientHeight:ut}=l,Kt=Math.round(Math.min(190,ft*0.27,ut*0.34)),zt=Math.round(Kt*0.86),Ft="";u.setScissorTest(!0),ot.forEach((Zt,tt)=>{let st=ot.length>1?Kt:Kt*2+10,ht=10+tt*(st+10),Mt=t.localToWorld(new P(...Zt.p));W.aspect=st/zt,W.position.copy(Mt).add(new P(0,0.95,0.3).normalize().multiplyScalar(Zt.w/W.aspect/2/Math.tan(W.fov*Nt/360))),W.lookAt(Mt),W.updateProjectionMatrix(),W.updateMatrixWorld(),u.setViewport(ht,ut-10-zt,st,zt),u.setScissor(ht,ut-10-zt,st,zt),u.render(h,W),Ft+=`<div class="cu ${Zt.c||""}" style="left:${ht}px;top:10px;width:${st}px;height:${zt}px"><b>${Zt.q}</b></div>`+(Zt.marks||[]).map(([Gt,Vt,...he])=>(g.copy(t.localToWorld(new P(...he))).project(W),`<span class="mk" style="left:${(ht+(g.x+1)/2*st+Vt*st*0.2).toFixed(1)}px;top:${(10+(1-g.y)/2*zt).toFixed(1)}px">${Gt}</span>`)).join("")}),u.setScissorTest(!1),u.setViewport(0,0,ft,ut),c.insertAdjacentHTML("beforeend",Ft)},O=()=>{E||=requestAnimationFrame(()=>{E=0,u.render(h,d),F(),K()})};p.addEventListener("change",O),p.addEventListener("start",()=>T=!0);let q=()=>{},V=()=>{},Z=(ot)=>{q(D().on),f=Math.max(0,Math.min(I(),ot)),D().play?.f(f),V(),t.updateMatrixWorld(!0),r(I()?f/I():1,v),O()},Ct=(ot)=>{if(!v)return;let ft=Math.min(0.25,(ot-R)/1000);if(R=ot,f+ft>=I())v=!1;if(Z(f+ft),v)requestAnimationFrame(Ct)},xt=()=>{if(!I())return;if(f>=I())Z(0);v=!0,R=performance.now(),r(f/I(),v),requestAnimationFrame(Ct)},j=()=>{v=!1,r(I()?f/I():1,v)},rt=()=>{let ot=D(),ft=l.clientWidth/l.clientHeight,[ut,Kt,zt,Ft=0]=ot.view||[94,84,2],Zt=new P(Ft,6,zt),tt=Math.max(Kt,ut/ft)/2/Math.tan(d.fov*Nt/360)*1.06;return[Zt.clone().addScaledVector(new P(0,1,M>0.5?0.34:0.8).normalize(),tt),Zt]};function It(ot=850,ft){cancelAnimationFrame(S);let ut=M,Kt=D().flip?1:0;M=Kt,U();let[zt,Ft]=rt(),Zt=d.position.clone(),tt=p.target.clone(),st=(Mt)=>{M=ut+(Kt-ut)*Mt,U(),d.position.lerpVectors(Zt,zt,Mt),p.target.lerpVectors(tt,Ft,Mt),p.update(),O()};if(!ot)return st(1),ft?.();st(0);let ht=performance.now(),wt=(Mt)=>{let Gt=Math.max(0,Math.min(1,(Mt-ht)/ot));if(st(qt(Gt,0,1)),Gt<1)S=requestAnimationFrame(wt);else ft?.()};S=requestAnimationFrame(wt)}return new ResizeObserver(()=>{let{clientWidth:ot,clientHeight:ft}=l;if(!ot||!ft)return;if(u.setSize(ot,ft,!1),d.aspect=ot/ft,d.updateProjectionMatrix(),!T)It(0);O()}).observe(l),document.fonts.load("700 20px Cove").then(()=>{yp(h),O()}),k(),U(),{STEPS:s,onPose(ot,ft){q=ot,V=ft},repose(){Z(f)},info:()=>{let ot=performance.now();return u.render(h,d),u.getContext().finish(),[+(performance.now()-ot).toFixed(1),u.info.render.calls]},at:Z,play:xt,pause:j,get f(){return M},get t(){return f},get d(){return I()},get on(){return v},toggle(){v?j():xt()},home(){T=!1,It(600)},step(ot,ft=!0){let ut=!!D().loose!=!!s[ot].loose||!!D().far!=!!s[ot].far;j(),D().play?.f(I()),w=ot,T=!1,f=0,k(),Z(ft?0:I()),It(ut?0:850,()=>{if(ft&&w==ot)xt()})}}}var ry="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),oy="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),Ys=1,sn=3,Oe=13,Bi={"5V":[1,7,15],BAT:[9,16,15],GND:[1,16,17],"3V3":[2,9,9]},ul=[1,10],nu=[18,24],Ep=[[4,"5V"],[14,"BAT"]],ay="GND PWMB BIN2 BIN1 STBY AIN1 AIN2 PWMA".split(" "),ly="GND BO1 BO2 AO2 AO1 GND VCC VM".split(" "),cy={"5V":"#ff9f5a",BAT:"#ff5d73",GND:"#9a8fd0","3V3":"#ffe08a"},hy=()=>{let t=new me,s=(a)=>(a-7)*2.54,r=new me;r.position.x=-2.080000000000002,t.add(r),Oi(r,50.4,28,1381658,(a)=>{[[ry,1.3,1],[oy,26.7,-1]].forEach(([l,c,u])=>l.forEach((h,d)=>{let p=s(d)- -27.28;al(a,p,c),oe(a,h,p,c+u*2.8,h.length>2?1.1:1.4,"#fff","center",-Nt/2)}))},1.4),H(t,Ut(18,3,16,0.4),ve,10.4,1.5,0);let o=H(t,new Ln(15,14),at(16777215,0.4,0.5,{map:gn(15,14,(a)=>{a.fillStyle="#c3bcb6",a.fillRect(0,0,15,14),oe(a,"ESP-32",7.5,4,2.2,"#444"),oe(a,"WiFi  FCC  CE",7.5,8,1.2,"#555"),oe(a,"ROHS",7.5,11,1.6,"#555")})}),10.4,3.03,0);o.rotation.x=-Nt/2,H(t,Ut(7.6,3.2,9,1.3),ve,-24.68,1.7,0),H(t,Ut(0.3,1.7,6.6,0.1),Kn,-28.53,1.7,0);for(let a of[-9.5,9.5])H(t,Ut(3,1.6,4,0.3),ve,-22.78,0.8,a),H(t,Wt(0.8,0.6),Vn,-22.78,1.8,a);H(t,Ut(5,1,5),Kn,-14,0.5,4),H(t,Ut(6,1.6,3.6),Kn,-13.5,0.8,-5);for(let[a,l]of[[-8,-7],[-8,7],[-5,-4],[-5,0],[-5,4]])Xs(t,a,l);for(let a of[-12.7,12.7])for(let l=0;l<15;l++)H(t,Wt(0.75,0.9,10),Un,s(l),0.4,a),H(t,Ut(0.6,8,0.6),xi,s(l),-5,a),H(t,Ut(2.44,2.5,2.5),Vn,s(l),-2.65,a);return t},uy=()=>{let t=new me;Oi(t,18.4,21,11735580,(n)=>{[[ay,1.58,1],[ly,16.82,-1]].forEach(([i,s,r])=>i.forEach((o,a)=>{let l=10.5+(a-3.5)*2.54;al(n,s,l,0.95),oe(n,o,s+r*1.35,l,1.05,"#fff",r>0?"left":"right")}))},1.4),H(t,Ut(4.6,1.1,6.6),Kn,0,0.6,-1.5),H(t,Ut(3,1.8,2),at(13208124,0.5),0,0.9,7.4),Xs(t,1.6,4.6),Xs(t,-1.6,4.6);for(let n of[-7.62,7.62])for(let i=0;i<8;i++){let s=(i-3.5)*2.54;H(t,Wt(0.7,0.9,10),Un,n,0.4,s),H(t,Ut(0.6,8,0.6),xi,n,-5,s),H(t,Ut(2.5,2.5,2.44),Vn,n,-2.65,s)}return t},dy=()=>{let t=new me;H(t,Wt(4,11.5),at(16777215,0.45,0,{map:gn(25,11.5,(n)=>{n.fillStyle="#10131f",n.fillRect(0,0,25,11.5);for(let i of[3.2,15.8])oe(n,"330µF",i+3,4.4,2.1),oe(n,"25V",i+3,7.4,2.1)})}),0,7,0),H(t,Wt(3.7,0.3),ve,0,12.8,0);let e=H(t,new Sr(4.04,4.04,11.3,16,1,!0,-0.4,0.8),at(15132910,0.5,0,{side:si}),0,7,0);e.castShadow=!1;for(let[n,i]of[[-1.8,3.4],[1.8,2.6]])H(t,Wt(0.35,i),ve,0,1.3-i/2+0.6,n);return t},iu=new me,ct={},Ap=(t)=>String.fromCharCode(64+t),Jt=(t,e)=>{let n=new me;e(n),iu.add(n),ct[t]=n},Tp=(t,e)=>{let n=(s)=>25+(e?-s:s),i=(s,r,o,a,l,c)=>{t.fillStyle=l,t.beginPath(),t.arc(s,r,o,0,7),t.fill(),t.fillStyle=c,t.beginPath(),t.arc(s,r,a,0,7),t.fill()};for(let s=1;s<=24;s++){for(let r=1;r<=18;r++)i(35+Me(s),n(Ce(r)),0.92,0.5,"#e9ecea","#0b2018");for(let r of[1.4,48.6])if(!(e&&r<9&&s>10&&s<15))oe(t,Ap(e?25-s:s),35+Me(s),r,1.25,"#bfe6d2")}if(e)oe(t,"5X7CM",35,1.4,1.5,"#bfe6d2");t.fillStyle="#e8d9a0";for(let s of[2.7,67.3])for(let r=2;r<=17;r++)t.beginPath(),t.roundRect(s-1.5,n(Ce(r))-0.85,3,1.7,0.85),t.fill();for(let s of[2.7,67.3])for(let r of[2.7,47.3])i(s,r,1.45,1.1,"#cfe3d8","#0b2018")};Jt("board",(t)=>Oi(t,70,50,748359,(e)=>Tp(e),1.6,(e)=>Tp(e,!0)));Jt("ruler",(t)=>{for(let e of[1,-1]){let n=H(t,new Ln(84,62),at(16777215,0.6,0,{transparent:!0,map:gn(84,62,(i)=>{for(let s=1;s<=24;s++)for(let r of[2.6,59.4])oe(i,Ap(e>0?s:25-s),42+Me(s),r,2.1,"#ffc857");for(let s=1;s<=18;s++)for(let r of[3.4,80.6])oe(i,String(19-s),r,31+e*Ce(s),1.8,"#7cf29a")})}),0,e>0?-0.2:-1.4,0);n.rotation.x=-e*Nt/2,n.castShadow=!1}});Jt("marks",(t)=>{let e=H(t,new Ln(70,50),at(16777215,0.5,0,{transparent:!0,map:gn(70,50,(n)=>{for(let i in Bi){let[s,r,o]=Bi[i],a=35+Me(s)-1.2,l=Me(r)-Me(s)+2.4;n.strokeStyle=cy[i],n.lineWidth=0.5,n.strokeRect(a,25+Ce(o)-1.2,l,2.4)}})}),0,0.06,0);e.rotation.x=-Nt/2,e.castShadow=!1});Jt("sockEsp",(t)=>{ll(t,Ys,16,sn,1),ll(t,Ys,16,Oe,1)});Jt("sockDrv",(t)=>{for(let e of ul){let n=new me;for(let i of nu)for(let s=0;s<8;s++)ll(n,i,1,e+s,1);t.add(n)}});Jt("joints",(t)=>{for(let e of[sn,Oe])for(let n=0;n<16;n++)tu(t,Ys+n,e);for(let e of ul)for(let n of nu)for(let i=0;i<8;i++)tu(t,n,e+i)});var Rr=at(13666894,0.35,0.85);Jt("rails",(t)=>{for(let e in Bi){let[n,i,s]=Bi[e],r=new me,o=Me(i)-Me(n);r.position.set((Me(n)+Me(i))/2,-2.3,Ce(s)),H(r,Wt(0.55,o),Rr).rotation.z=Nt/2;for(let a of[-1,1])H(r,new zn(0.55,12,8),Rr,a*o/2,0,0),H(r,Wt(0.5,3.4),Rr,a*o/2,1.7,0);t.add(r)}});Jt("railDots",(t)=>{for(let e in Bi){let[n,i,s]=Bi[e];for(let r of[n,Math.round((n+i)/2),i]){let o=H(t,new zn(1.15,16,12),Un,Me(r),-2.2,Ce(s));o.scale.y=0.8}}});Jt("sleeves",(t)=>{for(let e in Bi){let[n,i]=Bi[e];H(t,Wt(1.05,Me(i)-Me(n)+1.4),at(14688300,0.45)).rotation.z=Nt/2}});Jt("tRail",(t)=>{for(let e in Bi){let[n,i,s]=Bi[e],r=new me;for(let o of[n,i])H(r,new ds(1.25,0.3,8,24),at(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8}),Me(o),-1.9,Ce(s)).rotation.x=Nt/2;t.add(r)}});Jt("caps",(t)=>{for(let[e]of Ep){let n=dy();n.position.set(Me(e),0,Ce(16)),t.add(n)}});Jt("links",(t)=>{let e=(n,i,s,r,o,a=0.6)=>{let l=new me,c=new P(Me(n),-2.4,Ce(i)),u=new P(Me(s),-2.4,Ce(r)),h=new Zn([c,new P(c.x+a,-4.4,c.z+Math.sign(u.z-c.z)*2.2),new P(u.x+a,-4.4,u.z-Math.sign(u.z-c.z)*2.2),u],!1,"centripetal");H(l,new Jn(h,50,0.85,12),o);for(let d of[c,u])H(l,new zn(1.1,14,10),Un,d.x,d.y,d.z);t.add(l)};e(1,sn,1,15,at(14826318,0.45),-1.6),e(2,Oe,2,17,at(2894390,0.45)),e(1,Oe,2,9,at(15911244,0.45),0.3)});var fy=at(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8}),cl=(t,e,n)=>{H(t,new ds(1.15,0.28,8,24),fy,Me(e),0.3,Ce(n)).rotation.x=Nt/2};Jt("tEsp",(t)=>{for(let e of[sn,Oe])for(let n=0;n<15;n++)cl(t,Ys+n,e)});Jt("tDrv",(t)=>{for(let e of ul){let n=new me;for(let i of nu)for(let s=0;s<8;s++)cl(n,i,e+s);t.add(n)}});Jt("tCap",(t)=>{for(let[e]of Ep){let n=new me;cl(n,e,15),cl(n,e,17),t.add(n)}});var ps=new P(0,-1,0),$s=(t,e,n,i)=>t.quaternion.setFromUnitVectors(ps,new P(e,n,i).normalize());Jt("iron",(t)=>{let e=new me;H(e,Wt(1.3,7,20,0.25),at(13209434,0.35,0.8),0,3.5,0),H(e,Wt(2,16),ve,0,15,0),H(e,Wt(3.4,3),at(2763312,0.6),0,24,0),H(e,Wt(3,34),at(4156415,0.5),0,42,0),$s(e,0.55,1,0.5),t.add(e);let n=new me;H(n,Wt(0.4,40,10),at(14672874,0.3,0.9),0,20,0),$s(n,-0.9,1,0.35),t.add(n)});var hl=(t,e)=>{let n=new me;return H(n,Wt(0.7,9,14,0.12),ve,0,4.5,0),H(n,Wt(2.1,26,20,1.6),at(e,0.5),0,22,0),H(n,Wt(2.8,1.6),at(e,0.5),0,10,0),n.scale.setScalar(0.75),t.add(n),n};Jt("probes",(t)=>{$s(hl(t,14826318),0.45,-1,-0.25),$s(hl(t,2434348),-0.45,-1,-0.25)});Jt("usb",(t)=>{H(t,Ut(8,2.4,8.4,1),ve,-4,0,0),H(t,Ut(17,6,11,1.6),at(3355451,0.6),-15.5,0,0);let e=new Zn([new P(-23,0,0),new P(-34,-2,0),new P(-50,-10,8),new P(-75,-14.5,26)]);H(t,new Jn(e,40,1.7,12),at(3355451,0.6))});Jt("led",(t)=>{H(t,Ut(1.4,0.8,0.9),at(16722474,0.3,0,{emissive:16720418,emissiveIntensity:3}),-14.6,13,Ce(8)+9.2)});Jt("esp",(t)=>{let e=hy();e.position.set(Me(Ys+7),12.5,Ce(8)),t.add(e)});Jt("drv",(t)=>{for(let e of ul){let n=uy();n.position.set(Me(21),12.5,Ce(e+3.5)),t.add(n)}});var an=(t,e)=>t.position.y=e,bi=(t)=>ct[t].children,Co=ct.iron.children,Rp=(t,e,n,i=-1.9)=>{Co[0].position.set(t,i-n,e),Co[1].position.set(t-0.3,i-0.2-n*1.6,e)};for(let t of Co)t.scale.setScalar(0.6);Co[0].quaternion.setFromUnitVectors(ps,new P(-0.5,1,0.45).normalize());Co[1].quaternion.setFromUnitVectors(ps,new P(0.8,1,0.3).normalize());var py=[[0.45,-1,-0.25],[-0.45,-1,-0.25]].map((t)=>new Dn().setFromUnitVectors(ps,new P(...t).normalize())),my=[[0.45,1,0.3],[-0.45,1,0.3]].map((t)=>new Dn().setFromUnitVectors(ps,new P(...t).normalize())),Cp=(t,e,n,i=1)=>{ct.probes.children.forEach((u,h)=>u.quaternion.copy((i>0?py:my)[h]));let s=Math.max(0,Math.min(t.length-1,Math.floor((e-n)/1.8))),r=e-n-s*1.8,o=t[Math.max(0,s-1)],a=t[s],l=qt(r,0,0.7),c=(s||e>n?Math.sin(l*Nt)*9:0)+(1-qt(e,n-0.6,n+0.3))*30;ct.probes.children.forEach((u,h)=>u.position.set(o[h][0]+(a[h][0]-o[h][0])*l,o[h][1]+(a[h][1]-o[h][1])*l+c*i,o[h][2]+(a[h][2]-o[h][2])*l))},Pp=(t,e,n)=>{let i=Math.min(t.length-1,Math.floor((e-n)/1.8)),s=e-n-i*1.8;return i<0||s<0.7?[]:[["Meter: "+t[i][2],0,26,Ce(5)]]};var Ge=(t)=>String.fromCharCode(153-t.charCodeAt(0))+t.slice(1),$e=(t,e,n,i,s,r,o)=>({id:t,side:"under",a:e,an:n,b:i,bn:s,col:r,thick:o}),ki={drvPower:[$e("v1","K4","BAT row","X11","Driver 1, VM","red",1),$e("g1","P2","GND row","X13","Driver 1, GND","black",1),$e("v2","L4","BAT row","X2","Driver 2, VM","red",1),$e("g2","O2","GND row","X4","Driver 2, GND","black",1)],drv3v3:[$e("a1","I10","3V3 row","R11","Driver 1, PWMA","orange"),$e("a2","R11","Driver 1, PWMA","R17","Driver 1, PWMB","orange"),$e("a3","R11","Driver 1, PWMA","X12","Driver 1, VCC","orange"),$e("a4","H10","3V3 row","R8","Driver 2, PWMB","orange"),$e("a5","R8","Driver 2, PWMB","R2","Driver 2, PWMA","orange"),$e("a6","R2","Driver 2, PWMA","X3","Driver 2, VCC","orange")],standby:[$e("s1","E6","ESP32 pin 4","R5","Driver 2, STBY","white"),$e("s2","R5","Driver 2, STBY","R14","Driver 1, STBY","white")],front:[$e("f1","J16","ESP32 pin 32","R13","Driver 1, AIN1","yellow"),$e("f2","I16","ESP32 pin 33","R12","Driver 1, AIN2","green"),$e("f3","H16","ESP32 pin 25","R15","Driver 1, BIN1","blue"),$e("f4","G16","ESP32 pin 26","R16","Driver 1, BIN2","purple")],rear:[$e("r1","F6","ESP32 pin 16 (RX2)","R4","Driver 2, AIN1","yellow"),$e("r2","G6","ESP32 pin 17 (TX2)","R3","Driver 2, AIN2","green"),$e("r3","K6","ESP32 pin 21","R6","Driver 2, BIN1","blue"),$e("r4","N6","ESP32 pin 22","R7","Driver 2, BIN2","purple")],motors:[["Front left","X14","AO1","X15","AO2"],["Front right","X17","BO1","X16","BO2"],["Rear left","X5","AO1","X6","AO2"],["Rear right","X8","BO1","X7","BO2"]],sense:[$e("n1","L3","the 2 resistors","L16","ESP32 pin 34","green")],lights:[$e("l1","I6","ESP32 pin 18","I5","white lights","white"),$e("l2","J6","ESP32 pin 19","J5","red lights","yellow")]},Po=(t)=>ki[t].map((e)=>[e.a,e.an,e.b,e.bn,["w_"+e.id]]),Ip=["GND","PWMB","BIN2","BIN1","STBY","AIN1","AIN2","PWMA"],Dp=["GND","BO1","BO2","AO2","AO1","GND","VCC","VM"],dl=(t,e,n,i)=>i.slice(1).map((s,r)=>[n+(e-r),`Driver ${t}, ${i[r]}`,n+(e-r-1),`Driver ${t}, ${s}`,[]]),Cr={BAT:["M4","BAT row, row 4"],"5V":["C4","5V row, row 4"],GND:["H2","GND row, row 2"],"3V3":["E10","3V3 row, row 10"]},su=[{k:"rows",n:"ESP32 to the power rows",ok:1,p:[["A16","ESP32 pin VIN","C4","5V row, row 4",["links:0"]],["B6","ESP32 pin GND","H2","GND row, row 2",["links:1"]],["A6","ESP32 pin 3V3","E10","3V3 row, row 10",["links:2"]]]},{k:"power",n:"Battery power to the drivers",ok:1,p:Po("drvPower")},{k:"v33",n:"3.3V to the drivers",ok:1,p:Po("drv3v3")},{k:"stby",n:"The on signal",ok:1,p:Po("standby")},{k:"front",n:"Signals for the front wheels",ok:1,p:Po("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,p:Po("rear")},{k:"apart",n:"Power rows",p:[["BAT","3V3"],["BAT","5V"],["BAT","GND"],["5V","GND"],["3V3","GND"],["5V","3V3"]].map(([t,e])=>Cr[t][0]<Cr[e][0]?[...Cr[t],...Cr[e],[]]:[...Cr[e],...Cr[t],[]])},{k:"d1l",n:"Driver 1, ESP32 side",p:dl(1,18,"R",Ip)},{k:"d1r",n:"Driver 1, motor side",p:dl(1,18,"X",Dp)},{k:"d2l",n:"Driver 2, ESP32 side",p:dl(2,9,"R",Ip)},{k:"d2r",n:"Driver 2, motor side",p:dl(2,9,"X",Dp)},{k:"esp",n:"ESP32 legs",p:[["A16","VIN","B16","GND"],["F16","27","G16","26"],["H16","25","I16","33"],["J16","32","K16","35"],["A6","3V3","B6","GND"],["D6","2","E6","4"],["G6","TX2","H6","5"],["J6","19","K6","21"],["K6","21","L6","RX0"],["M6","TX0","N6","22"],["N6","22","O6","23"]].map(([t,e,n,i])=>[t,"ESP32 pin "+e,n,"ESP32 pin "+i,[]])}],gy="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),_y="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),Np=(t)=>String.fromCharCode(65+t),Lp=(t,e)=>t.map((n,i)=>[Np(i)+e,"ESP32 pin "+n,Np(i+1)+e,i<14?"ESP32 pin "+t[i+1]:"empty leg",[]]),Pr=(t)=>su.find((e)=>e.k==t),Fw=[{k:"rails",n:"The 4 bare wires, end to end",ok:1,wire:0,p:[["A4","5V row, first end","G4","5V row, other end",[]],["I4","BAT row, first end","P4","BAT row, other end",[]],["A2","GND row, first end","P2","GND row, other end",[]],["B10","3V3 row, first end","I10","3V3 row, other end",[]]]},Pr("rows"),Pr("apart"),{k:"e16",n:"ESP32 legs, row 16",p:Lp(gy,16)},{k:"e6",n:"ESP32 legs, row 6",p:Lp(_y,6)},Pr("d1l"),Pr("d1r"),Pr("d2l"),Pr("d2r")],fl={k:"motor",n:"The 4 motors",ok:1,p:ki.motors.map(([t,e,n,i,s],r)=>[e,`${t}, ${n}`,i,`${t}, ${s}`,[]])},ru={k:"mgap",n:"Between the motor wires",p:[["X18","Driver 1, GND","X17","Front right, BO1"],["X16","Front right, BO2","X15","Front left, AO2"],["X14","Front left, AO1","X13","Driver 1, GND"],["X9","Driver 2, GND","X8","Rear right, BO1"],["X7","Rear right, BO2","X6","Rear left, AO2"],["X5","Rear left, AO1","X4","Driver 2, GND"]].map((t)=>[...t,[]])},Up={k:"bridge",n:"The 2 small bridges",ok:1,p:[["I5","white lights","I6","ESP32 pin 18",[]],["J5","red lights","J6","ESP32 pin 19",[]]]},Fp={k:"lgap",n:"Light wires",p:[["I5","white lights","J5","red lights",[]],["C4","5V row, row 4","I5","white lights",[]],["H2","GND row, row 2","J5","red lights",[]]]};function Op(t){let e=[];for(let a in ct)if(a.startsWith("w_")){let[,l,c]=ct[a].children;e.push({id:a,o:[ct[a]],e:[l.position,c.position]})}for(let a of["mbred","mbblk"])if(ct[a])e.push({id:a,o:[ct[a]],e:[]});if(ct.links?.children.forEach((a,l)=>e.push({id:"links:"+l,o:[a],e:[a.children[1].position,a.children[2].position]})),ct.mstub)for(let a=0;a<ct.mstub.children.length;a+=2){let[l,c]=ct.mstub.children.slice(a,a+2);e.push({id:"mstub",o:[l,c],e:[c.position]})}let n=["dmm","probes"].flatMap((a)=>ct[a]?a=="dmm"?ct[a].children.filter((l)=>l.name=="tip"||l.name=="lead"):ct[a].children:[]),i={mode:"all",tips:!0,pts:[],glow:[]},s=new Set,r=new Map(Object.entries(ct).map(([a,l])=>[l,a])),o=(a,l)=>Math.hypot(a.x-l[0],a.z-l[2])<1.3&&Math.abs(a.y-l[1])<5;return t.onPose((a)=>{for(let l of s){let c=r.get(l);l.visible=!c||a.includes(c)}s.clear()},()=>{let a=(l)=>{if(l.visible)l.visible=!1,s.add(l)};if(!i.tips)n.forEach(a);if(i.mode=="all")return;for(let l of e)if(i.mode=="none"||!(i.glow.includes(l.id)||l.e.some((c)=>i.pts.some((u)=>o(c,u)))))l.o.forEach(a)}),t.show=(a)=>{Object.assign(i,a),t.repose()},t.shown=()=>e.filter((a)=>a.o[0].visible&&(!a.id.startsWith("links")||ct.links.visible)&&(a.id!="mstub"||ct.mstub.visible)).map((a)=>a.id),t}var xy=["OFF","750","200","200u","2000u","20m","200m","10A","hFE","","200","2000","20k","200k","2000k","200m","2000m","20","200","1000"],by=[[1,2,"#e9e9ee"],[3,6,"#4fc06a"],[7,8,"#ff6b6b"],[10,14,"#4fc06a"],[15,19,"#e9e9ee"]],ln=10,Ne=17,hu=0,lu=2,Io=(t)=>t*Nt/10,pl=(t,e)=>[Math.sin(Io(t))*e,lu-Math.cos(Io(t))*e],Ir=(t)=>new P(...t),cu={red:[23,38],black:[23,52]},Dr="",Hn,Zs,zp,ml;Jt("dmm",(t)=>{Hn=new me,t.add(Hn),H(Hn,Ut(70,24,126,5),at(1710623,0.6),0,12,0);let e=H(Hn,new Ln(66,122),at(16777215,0.6,0,{map:gn(66,122,(i)=>{i.fillStyle="#16161a",i.fillRect(0,0,66,122),i.translate(33,61);for(let[s,r,o]of by)i.strokeStyle=o,i.lineWidth=0.6,i.beginPath(),i.arc(0,lu,30,Io(s)-Nt/2-0.11,Io(r)-Nt/2+0.11),i.stroke();xy.forEach((s,r)=>{let[o,a]=pl(r,24.6);oe(i,s,o,a,r==ln||r==Ne?4.2:s.length>3?2.3:2.9,r?"#fff":"#ff6b6b"),i.fillStyle="#fff";let[l,c]=pl(r,20);i.beginPath(),i.arc(l,c,0.5,0,7),i.fill()});{let[s,r]=pl(9,24.6);i.fillStyle="#ff6b6b",i.beginPath(),i.moveTo(s-1.6,r-1.6),i.lineTo(s+1.2,r),i.lineTo(s-1.6,r+1.6),i.fill(),i.fillRect(s+1.2,r-1.6,0.5,3.2)}oe(i,"DCV",-27,-25,3.4,"#fff"),oe(i,"ACV",27,-25,3.4,"#fff"),oe(i,"Ω",-14,32,4.4,"#4fc06a"),oe(i,"DT-830B",-18,42,4,"#fff"),oe(i,"DIGITAL",-18,47,2.6,"#cfcfd6"),oe(i,"MULTIMETER",-18,50.4,2.6,"#cfcfd6"),oe(i,"VΩmA",12.5,38,3.4,"#ff8b8b"),oe(i,"COM",12.5,52,3.4,"#fff"),oe(i,"10A",26,27.5,2.6,"#ff6b6b")},14)}),0,24.06,0);e.rotation.x=-Nt/2,e.castShadow=!1;for(let[i,s]of[[29,32],...Object.values(cu)])H(Hn,Wt(3.4,0.8),Vn,i==29?29:i,24.3,s);let n=H(Hn,new Ln(50,21),at(16777215,0.35,0,{map:gn(50,21,(i)=>{if(i.fillStyle="#a9bb9f",i.fillRect(0,0,50,21),!Dr)return;i.fillStyle="#141a14",i.font="700 17px Cove,Menlo,monospace",i.textBaseline="middle",i.textAlign=Dr=="1"?"left":"right",i.fillText(Dr,Dr=="1"?5:47,11.6)},10)}),0,24.2,-46);n.rotation.x=-Nt/2,n.castShadow=!1,zp=n.material.map,Zs=new me,Zs.position.set(0,24,lu),Hn.add(Zs),H(Zs,Wt(17,4,48),at(986899,0.5),0,2,0),H(Zs,Ut(8,5,32,1.5),at(2105382,0.5),0,5.5,0),H(Zs,Ut(1.6,0.5,9),at(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.7}),0,8.1,-10.5),ml=H(Hn,new ds(4.3,0.55,10,32),at(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.9}),0,24.6,0),ml.rotation.x=Nt/2;for(let[i,s]of[["red",14164783],["black",2434348]]){let[r,o]=cu[i];H(Hn,Wt(3,9),at(s,0.5),r,28,o)}for(let i of[14826318,2434348]){let s=hl(t,i);s.name="tip"}for(let i of[14164783,2434348])H(t,new Nn,at(i,0.5)).name="lead";for(let i of[0,1]){let s=H(t,new ds(2.6,0.45,8,32),new vo({color:16762967,depthTest:!1}));s.name="halo",s.renderOrder=9,s.castShadow=!1,s.rotation.x=Nt/2}});var uu=(t)=>ct.dmm.children.filter((e)=>e.name==t),ou=uu("tip"),vy=uu("lead"),yy=uu("halo"),Sy=(t)=>{if(t!=Dr)Dr=t,zp.userData.go()},My=(t)=>{let e=Math.floor(t);return Io(e)+(t-e)*Nt/10},wy=(t)=>{Zs.rotation.y=-My(t);let[e,n]=pl(Math.round(t),24.6);ml.position.set(e,24.6,n),ml.visible=Math.round(t)!=0},zi=(t,e,n)=>new Dn().setFromUnitVectors(ps,Ir([t,e,n]).normalize()),Ty={1:[zi(0.4,-1,-0.75),zi(-0.4,-1,-0.75)],"-1":[zi(0.4,1,0.75),zi(-0.4,1,0.75)]},Pe=2.8,An=1.5;function _e(t,{to:e=ln,from:n=e,spot:i=[-166,-9,50],scale:s=0.62,size:r=1.5,sg:o=1,cap:a=[-60,24,-76],rest:l,before:c,plain:u,lean:h,halo:d=1,lead:p=An,good:_=[i[0],i[1]+o*16,i[2]-o*(63*s+7)]}={}){let b=p+t.length*Pe+0.2,m=e==Ne?"0.00":"1",g=l||[[i[0]+34,i[1]+o*3,i[2]+o*6],[i[0]+40,i[1]+o*3,i[2]+o*16]],w=(E)=>{let T=Math.floor((E-p)/Pe);return E<p?[-1,0]:[Math.min(T,t.length-1),E-p-Math.min(T,t.length-1)*Pe]};return{play:{d:b,f:(E)=>{c?.(E),Hn.position.set(...i),Hn.scale.setScalar(s),Hn.rotation.x=o>0?0:Nt;let T=qt(E,0.2,1.1),[f,v]=w(E),R=(q)=>t[q]?.[8]??e,D=R(Math.max(f,0)),I=D==Ne+1?"00.0":D==ln?"1":"0.00";wy(f<1?n+(D-n)*T:R(f-1)+(D-R(f-1))*qt(v,0.1,0.75));let k=f<1?g:t[f-1],U=f<0?g:t[f],F=qt(v,0,0.85),W=f>=0&&v>0.85&&!t[f][7],K=f<0?"":t[f][2];Sy(_l&&W?K=="1"?"00.3":I:n==hu&&E<0.5?"":!W?I:v<1.05&&K!="1"&&D==Ne?(+K*0.93).toFixed(2):K),ou.forEach((q,V)=>{if(q.scale.setScalar(r*0.75),q.quaternion.copy((h||Ty[o])[V]),q.position.set(...[0,1,2].map((Z)=>k[V][Z]+(U[V][Z]-k[V][Z])*F)),k[V].some((Z,Ct)=>Math.abs(Z-U[V][Ct])>0.1))q.position.y+=o*Math.sin(F*Nt)*14;if(W&&!V&&t[f][9])q.position.x+=t[f][9]*qt(v,1.1,2.6);q.updateMatrix()}),yy.forEach((q,V)=>{if(q.visible=W,W){if(q.position.set(...U[V]),q.position.y+=o*0.3,!V&&t[f][9])q.position.x+=t[f][9]*qt(v,1.1,2.6);q.scale.setScalar(d*r*(0.75+0.3*Math.abs(Math.sin((v-0.85)*4)))),q.material.color.set(_l?16727536:U[3]===!1?16762967:8188570)}}),Hn.updateMatrix(),vy.forEach((q,V)=>{let[Z,Ct]=cu[V?"black":"red"],xt=Ir([Z,32,Ct]).applyMatrix4(Hn.matrix),j=Ir([0,36,0]).applyMatrix4(ou[V].matrix),rt=Ir([0,1,0]).applyQuaternion(ou[V].quaternion),It=i[1]+o*3,ot=new Zn([xt,xt.clone().add(Ir([5,o*5,0])),Ir([xt.x+(j.x-xt.x)*0.5,It+o*(10+V*3),Math[o>0?"max":"min"](xt.z,j.z)+o*(4+V*5)]),j.clone().addScaledVector(rt,11),j],!1,"centripetal");q.geometry.dispose(),q.geometry=new Jn(ot,48,0.95*r/1.5,8)});let O=new Set(f>=0&&(W||t[f][7]&&v>1.3)?t[f][4]||[]:[]);for(let q of au)if(!O.has(q))Bp(q).material=kp[q],au.delete(q);for(let q of O){let V=Bp(q);if(V.material!=gl)kp[q]=V.material,V.material=gl,au.add(q)}},lead:p,list:t},say:(E)=>{let[T,f]=w(E);if(T<0)return[];if(t[T][7])return[[t[T][5],...a]];if(t[T][6]==="")return[[t[T][5],...a]];let v=t[T][6]||(t[T][2]=="1"?"only a 1, or above 50":"00.0 to 03.0");return[[(u?"":`${T+1} of ${t.length}: `)+t[T][5],...a],[`Good: ${v}`,..._,"good"]]}}}var Bp=(t)=>{let[e,n]=t.split(":"),i=ct[e];return n?i.children[n].children[0]:i.children[0]},gl=at(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),au=new Set,kp={};var _l=!1,Gp=()=>_l,Vp=(t)=>{_l=!!t,gl.color.set(t?16727536:8188570),gl.emissive.set(t?14684368:4186218)};var bl=(t)=>[Me(t.charCodeAt(0)-64),-2.9,Ce(19-+t.slice(1))],vi=(t,e,n)=>[["A number, 00.0 to 03.0","g","ok"],["Only a 1","r","bad",t,e],["It jumps, or it is above 03.0","","bad",n||"The contact is weak. Press harder on bare metal and test again. The same? Heat both ends of this wire again, until the solder flows onto both parts.",e]],Do=(t)=>[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",t]],vl="Batteries, ESP32 and drivers <b>out</b>, no USB cable. Dial on <b>200 Ω</b>.",Nr="Must be connected",yl="Must not touch",yi="Measure volts",Sl="Measure parts";Jt("blob",(t)=>{H(t,new zn(1,18,12),at(16727536,0.35,0.2,{emissive:14684368,emissiveIntensity:0.7})).scale.set(0.9,0.7,1.7)});var du=(t)=>/ row/.test(t),Ey=[zi(0.95,1,0.12),zi(-0.95,1,0.12)],xl=([t,e])=>Math.hypot(t[0]-e[0],t[2]-e[2])<4;function Lr(t,e,n={}){let i=t.p.map(([o,,a])=>[bl(o),bl(a)]),s=(o)=>Math.max(0,Math.min(t.p.length-1,Math.floor((o-An)/Pe))),r=t.p.map(([o,,a,,l],c)=>[...i[c],n.read||(t.ok?"00.4":"1"),!!t.ok,l,t.ok?`${Ge(o)} to ${Ge(a)}`:`${Ge(o)} and ${Ge(a)}, not connected`,n.good]);return{hide:1,h:"",t:"",on:[...e,"dmm","blob"],flip:1,far:1,view:n.view||[134,92,5,-20],lab:[],zoom:(o)=>{let a=s(o),[l,c]=i[a],u=Ge(t.p[a][0]),h=Ge(t.p[a][2]);return xl(i[a])?[{p:l.map((d,p)=>(d+c[p])/2),w:24,q:`Red ${u}, black ${h}`,marks:[[u,-1,...l],[h,1,...c]]}]:[{p:l,w:15,q:`Red tip: ${u}`,c:"rd"},{p:c,w:15,q:`Black tip: ${h}`}]},..._e(r,{plain:1,sg:-1,spot:[-64,22,-12],scale:0.54,size:0.9,halo:xl(i[0])?0.5:0.75,lean:Ey,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-42,19,-10],[-42,19,-18]],before:(o)=>{let[a,l]=i[s(o)],c=ct.blob.children[0];ct.blob.visible=Gp()&&!t.ok&&xl([a,l]),c.position.set((a[0]+l[0])/2,-2.9,(a[2]+l[2])/2),c.rotation.y=Math.abs(a[0]-l[0])>1?Nt/2:0}})}}var Hp=(t)=>t.split(",")[0],Xp=[["A16","A4"],["B6","B2"],["A6","B10"]],qp=[...Xp,...["drvPower","drv3v3","standby","front","rear"].flatMap((t)=>ki[t].map((e)=>[e.a,e.b]))],Wp=(t,e,n)=>{if(du(e))return"";let i=n.flatMap(([s,r])=>s==t?[Ge(r)]:r==t?[Ge(s)]:[]);return i.length?`${i.length} wire${i.length>1?"s":""} here: to ${i.join(" and ")}`:n==qp?"No wire here":""},Ay=(t,e)=>t.p.map(([n,i,s,r],o)=>{let a=Ge(n),l=Ge(s);return{a:[a,i,e&&Wp(n,i,e)],b:[l,r,e&&Wp(s,r,e)],q:t.ok?vi(t.wire===0?`The bare wire is not joined at <b>${a}</b> or <b>${l}</b>. Heat both places again and add solder.`:`First press the tips harder on bare solder. Still a 1? One end must be at <b>${a}</b>, the other at <b>${l}</b>. Count the holes again.${du(i)||du(r)?" On the row side, any hole of that row is fine.":""} Then solder the loose end again.`):Do(xl([bl(n),bl(s)])?`<b>${a}</b> and <b>${l}</b> are joined, but they must be apart. Look for solder or a thin loose strand between them. Clean the iron, then pull its tip through the gap. Do not put in the batteries, the ESP32 or the drivers before this is fixed.`:`The ${Hp(i)} and the ${Hp(r)} are joined. Do <b>not</b> put in the batteries. Wait 5 seconds and read again, because the number can jump first. Still below 50? Send me a photo of this side of the board.`)}}),Ur=(t,e,n,i,s=vl+" Turn the board over, X at the USB end.")=>({k:t.k,n:t.n,g:t.ok?Nr:yl,step:e,s:n,set:t.k=="apart"?s+" Wait until the number stops.":s,items:Ay(t,i==1?Xp:i==3?qp:0)});var Fr=new Mr({color:16101376}),Ry=new Mr({color:13209344}),Ml=at(3812352,0.9),fu=at(1315863,0.38),Cy=at(12172482,0.38,0.75),Yp=at(14262362,0.3,0.85),$p=at(15331826,0.3,0,{transparent:!0,opacity:0.62,side:si}),Jp=(t,e,n)=>new Qe(new Wa(t,{depth:e,bevelEnabled:!1,curveSegments:20}),n),wl=(t,e,n,i,s)=>{let r=Jp(e,n,s);return r.rotation.x=Nt/2,r.position.y=i+n,r.castShadow=r.receiveShadow=!0,t.add(r),r},Tl=(t,e,n,i,s)=>{let r=Jp(e,i,s);return r.rotation.y=Nt/2,r.position.set(n,9.4,0),r.castShadow=r.receiveShadow=!0,t.add(r),r},Zp=(t,e,n,i,s)=>{let r=new us;return r.moveTo(t+i,-n),r.lineTo(e-s,-n),r.quadraticCurveTo(e,-n,e,-n+s),r.lineTo(e,n-s),r.quadraticCurveTo(e,n,e-s,n),r.lineTo(t+i,n),r.quadraticCurveTo(t,n,t,n-i),r.lineTo(t,-n+i),r.quadraticCurveTo(t,-n,t+i,-n),r},El=(t,e)=>{let n=new ro;return e(n),t.holes.push(n),t},pu=(t,e)=>{let n=new us,i=Math.asin(e/t);return n.absarc(0,0,t,-i,i,!1),n.absarc(0,0,t,Nt-i,Nt+i,!1),n},Al=[[-21.2,18.1,-8.9],[-21.2,18.1,8.9]];function mu(){let t=new me;wl(t,Zp(0,37.4,11.25,0.6,4),18.8,0,Fr),Tl(t,pu(11.4,9.2),-10.5,10.6,Fr),H(t,Ut(10,15,19.6,0.8),Fr,-5.2,9.4,0);{let e=Zp(37,42.2,2.8,0.2,1.2);El(e,(n)=>n.absarc(39.8,0,1.5,0,Nt*2,!0)),wl(t,e,2.2,8.3,Fr)}H(t,Ut(37.2,0.12,22.7),Ry,18.7,9.4,0);for(let e of[18.85,-0.05])for(let n of[-8.8,8.8])H(t,Wt(1.6,0.1,20),Ml,5.4,e,n).castShadow=!1;for(let e of[-9.2,9.2])H(t,Wt(0.9,0.1,16),Ml,1.6,18.85,e).castShadow=!1,H(t,Wt(0.7,0.1,16),Ml,34.6,18.85,e).castShadow=!1,H(t,Wt(1.7,0.5,16),ve,2.6,-0.2,e*0.66);H(t,Wt(1.9,1.6,20),Fr,14.4,-0.7,0);{let e=H(t,new Ln(6,12),at(16777215,0.6,0,{transparent:!0,map:gn(6,12,(n)=>{n.strokeStyle="#d99f00",n.lineWidth=0.5,n.beginPath(),n.roundRect(0.6,0.6,4.8,10.8,1.6),n.stroke(),n.beginPath();for(let[i,s,r,o]of[[1.7,3,4.3,3],[1.7,5,4.3,5],[3,3,3,5],[1.7,7,4.3,7],[1.7,9,4.3,9],[3,7,3,9]])n.moveTo(i,s),n.lineTo(r,o);n.stroke()})}),4.4,18.87,0);e.rotation.x=-Nt/2,e.castShadow=!1}H(t,Wt(2.7,37,24),Ro,25.3,9.4,0),H(t,Wt(1,0.1,16),Ml,25.3,27.95,0),Tl(t,pu(10,7.7),-18.6,8.4,Cy),Tl(t,pu(10.05,7.75),-23.6,5.2,fu);{let e=H(t,Wt(6,1.6,32),fu,-24.2,9.4,0);e.rotation.z=Nt/2;let n=H(t,Wt(1,1.6,16),ve,-25.6,9.4,0);n.rotation.z=Nt/2}for(let e of[-9.9,9.9])H(t,Ut(3,3.6,0.5),fu,-19.4,9.4,e);for(let e of[18.5,-0.5]){let n=new us;for(let[i,[s,r]]of[[-25.4,-4.4],[-13.4,-4.4],[-12.2,-6],[-3.4,-6],[-3.4,6],[-12.2,6],[-13.4,4.4],[-25.4,4.4]].entries())n[i?"lineTo":"moveTo"](s,r);El(n,(i)=>{i.moveTo(-10.8,-3.2),i.lineTo(-10.8,3.2),i.lineTo(-5.2,3.2),i.lineTo(-5.2,-3.2)}),wl(t,n,0.8,e,$p).castShadow=!1,H(t,Ut(2.6,1.8,4.6,0.3),Fr,-7,e>0?19.2:-0.4,0)}{let e=new us;e.absellipse(0,0,8,9.9,0,Nt*2,!1),El(e,(n)=>n.absellipse(0,0,4.9,6.3,0,Nt*2,!0)),Tl(t,e,-26,0.8,$p).castShadow=!1}for(let e of[-1,1]){let n=new us;n.moveTo(-22.5,e*4.2),n.lineTo(-19.9,e*4.2),n.lineTo(-19.9,e*10.2),n.lineTo(-20.6,e*10.9),n.lineTo(-21.8,e*10.9),n.lineTo(-22.5,e*10.2),El(n,(s)=>s.absellipse(-21.2,e*8.9,0.75,1.1,0,Nt*2,!0));let i=wl(t,n,0.4,17.5,Yp);i.material=Yp}return t}function gu(){let t=new me,e=H(t,new zn(3.4,28,18),at(13202474,0.5),-21.2,21,0);e.scale.y=0.42;let n=H(t,new Ln(5,2.6),at(16777215,0.6,0,{transparent:!0,map:gn(5,2.6,(i)=>oe(i,"104",2.5,1.3,2,"#2a1408"),24)}),-21.2,22.5,0);n.rotation.set(-Nt/2,0,-Nt/2),n.castShadow=!1;for(let[i,s,r]of Al)H(t,new Jn(new Zn([[i,20.6,Math.sign(r)*2.6],[i,20.7,Math.sign(r)*5.4],[i,19.6,r*0.92],[i,s-0.8,r]].map((o)=>new P(...o)),!1,"centripetal"),24,0.3,8),ve);return t}var Kp=0.213,jp=3.5,No=(t,e,n,i,s)=>{let r=new me;return r.position.set(e,n,i),r.rotation.y=s,t.position.y=jp,t.rotation.z=Kp,r.add(t),r},_u=(t,e,n,i,s)=>{let r=new P(...t).applyAxisAngle(new P(0,0,1),Kp);return r.y+=jp,r.applyAxisAngle(new P(0,1,0),s),[r.x+e,r.y+n,r.z+i]};var dt=-9,Ol={red:14688300,black:2434348,white:15790314,orange:15764012,yellow:15910962,green:3650394,blue:3836896,purple:10117848},kn=(t,e)=>[Me(t.charCodeAt(0)-64),e,Ce(19-+t.slice(1))],kr=(t)=>new P(...t),js=(t,e,n,i)=>Jt(t,(s)=>{let r=new me;r.position.set(e,dt,n),i(r),s.add(r)}),Su=(t,e,n,i,s,r)=>{let o=H(t,new Ln(e,n),at(16777215,0.6,0,{transparent:!0,map:gn(e,n,s,r)}),0,i,0);return o.rotation.x=-Nt/2,o.castShadow=!1,o};js("holder",-150,-36,(t)=>{H(t,Ut(77,2,41,0.6),Vn,0,1,0);for(let e of[-20,0,20])H(t,Ut(77,14,1.6,0.4),Vn,0,8,e);for(let e of[-37.8,37.8])H(t,Ut(1.6,14,41,0.4),Vn,e,8,0);for(let[e,n]of[[-36,-10],[36,10]])for(let i=0;i<4;i++){let s=H(t,new ds(5.4-i*0.9,0.5,8,24),ve,e-Math.sign(e)*i*1.3,10,n);s.rotation.y=Nt/2}for(let[e,n]of[[36,-10],[-36,10]])H(t,Wt(3.6,1.6),xi,e,10,n).rotation.z=Nt/2;for(let[e,n]of[[39,-10],[39,10],[-39,10]])H(t,Wt(2.6,0.9,6),xi,e,10,n).rotation.z=Nt/2;H(t,Wt(0.45,20),ve,-36,7.5,0).rotation.x=Nt/2,Su(t,70,38,2.1,(e)=>{e.save(),oe(e,"-",14,9,7,"#c9c5dd"),oe(e,"+",58,9,7,"#c9c5dd"),oe(e,"+",12,29,7,"#c9c5dd"),oe(e,"-",56,29,7,"#c9c5dd"),e.restore()})});js("cells",-150,-36,(t)=>{for(let[e,n]of[[-10,1],[10,-1]]){let i=new me,s=H(i,Wt(9.1,65,40),at(16777215,0.45,0,{map:gn(57,65,(r)=>{r.fillStyle="#2f9e52",r.fillRect(0,0,57,65);for(let o of[14,42])oe(r,"18650",o,26,5,"#fff"),oe(r,"3.7V",o,34,5,"#fff")},10)}));H(i,Wt(9.12,0.8,40),at(15263976,0.5),0,32.6,0),H(i,Wt(3,1.6),ve,0,33.6,0),i.rotation.z=-n*Nt/2,i.position.set(0,11.4,e),t.add(i);for(let[r,o]of[["+",n*25],["-",-n*25]]){let a=Su(t,12,12,20.6,(l)=>{l.fillStyle=r=="+"?"#d42b3a":"#15151a",l.beginPath(),l.arc(6,6,5.4,0,7),l.fill(),oe(l,r,6,6.3,9,"#fff")});a.position.x=o,a.position.z=e}}});js("fuse",-92,28,(t)=>{let e=(n,i,s,r)=>{H(t,Wt(n,i,32),s,r,7,0).rotation.z=Nt/2};e(6.4,13,at(1776416,0.5),11),e(7.6,3,at(2763312,0.5),3.5),e(7,1.6,at(10134445,0.5),1),e(5.4,9,at(1776416,0.5),-4),e(4.6,9,at(2105382,0.5),-12),H(t,Ut(6,0.6,3.6),ve,-20,7,0),H(t,Ut(4,0.6,6),ve,-10,9,5.4)});var Xt={bm:["B-",-18.5,-7.4],mid:["BM",-18.5,0],bp:["B+",-18.5,7.4],pm:["P-",18.5,-4.4],pp:["P+",18.5,4.4]};js("bms",-76,-6,(t)=>{t.position.y=dt+1.6,Oi(t,44,22,1195924,(e)=>{for(let n in Xt){let[i,s,r]=Xt[n];e.fillStyle="#c9ced4",e.fillRect(22+s-2.6,11+r-1.9,5.2,3.8),oe(e,i,22+s+(s<0?5.6:-5.6),11+r,3,"#fff")}oe(e,"HX-2S-JH20",22,19.4,2.6,"#cfe0ff")},1.6);for(let e of[-3,6])for(let n of[-6.4,1])H(t,Ut(6,2.2,6,0.3),Kn,e,1.1,n),H(t,Ut(1.4,0.8,5),ve,e+3.6,0.5,n)});js("switch",-46,56,(t)=>{H(t,Ut(21,2,15,0.6),at(1776416,0.5),0,13,0),H(t,Ut(19,12,12.6,0.6),at(2105382,0.6),0,6.5,0);let e=H(t,Ut(16,4,10,1),at(2894899,0.4),0,14.4,0);e.rotation.z=0.16,Su(e,14,8,2.05,(n)=>{oe(n,"I",3.4,4,5,"#fff"),oe(n,"O",10.6,4,5,"#fff")});for(let n of[-10.5,10.5])H(t,Ut(5,0.7,4),ve,n+Math.sign(n)*1.6,5,0);H(t,Ut(24,1.6,18,0.6),at(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),0,11.6,0).name="lit"});Jt("press",(t)=>{let e=at(16762967,0.35,0,{emissive:16753183,emissiveIntensity:0.5}),n=H(t,Wt(3.4,8,24,0.1),e,0,4,0);H(t,Wt(1.5,12),e,0,13,0)});var Ks={ip:["IN+",-9.3,6.6],im:["IN-",-9.3,-6.6],op:["OUT+",9.3,6.6],om:["OUT-",9.3,-6.6]};js("buck",26,58,(t)=>{t.position.y=dt+1.6,Oi(t,22.1,16.8,1018445,(n)=>{for(let i in Ks){let[s,r,o]=Ks[i],a=11.05+r,l=Math.sign(o);n.strokeStyle="#f2f5f2",n.lineWidth=0.22,n.strokeRect(a-1.25,8.4+(l>0?2.8:-7.85),2.5,5.05);for(let c of[4.06,6.6]){let u=8.4+l*c;if(n.fillStyle="#d6dade",l>0)n.fillRect(a-0.85,u-0.85,1.7,1.7);else n.beginPath(),n.arc(a,u,0.9,0,7),n.fill();n.fillStyle="#10141a",n.beginPath(),n.arc(a,u,0.5,0,7),n.fill()}oe(n,s,a-Math.sign(r)*3.2,8.4+l*7.3,1.35,"#fff")}},1.4),H(t,Ut(7.4,3.8,7.4,0.7),at(9276038,0.5,0.3),3.6,1.9,-1.2);let e=H(t,new Ln(6,4),at(16777215,0.6,0,{transparent:!0,map:gn(6,4,(n)=>oe(n,"4R7",3,2.1,2.8,"#26262a"),40)}),3.6,3.83,-1.2);e.rotation.x=-Nt/2,e.castShadow=!1,H(t,Ut(4.9,1.5,3.9,0.2),Kn,-3.4,0.75,0.4);for(let n of[-1.8,2.6])for(let i=0;i<4;i++)H(t,Ut(0.45,0.3,1),ve,-5.3+i*1.27,0.2,n);H(t,Ut(4.4,1.6,2.3,0.2),Kn,-3.8,0.8,-3.5);for(let n of[-9.3,9.3]){H(t,Ut(1.6,1.2,2),at(12159578,0.5),n,0.6,0);for(let i of[-1.3,1.3])H(t,Ut(1.6,1.25,0.6),Un,n,0.6,i)}for(let n of[-5.6,-3,-0.4])Xs(t,n,5.2)});var zr={gnd:["GND",17.4,-6.6],bat:["BAT",17.4,6.6]};js("charge",-76,-56,(t)=>{t.position.y=dt+1.6,Oi(t,39,18,1220698,(e)=>{for(let n in zr){let[i,s,r]=zr[n];e.fillStyle="#d6dade",e.beginPath(),e.arc(19.5+s,9+r,1.5,0,7),e.fill(),oe(e,i,19.5+s-4.2,9+r,2.3,"#fff")}},1.6),H(t,Ut(8,3.2,9,1.2),ve,-17.4,1.6,0),H(t,Ut(7,4,7,0.5),at(10396070,0.5),-5,2,4.4),H(t,Ut(5,1.5,4),Kn,-2,0.7,-4),H(t,Ut(5,1.5,4),Kn,5,0.7,-4)});var xs=[["Front left",-92,-44],["Front right",92,-44],["Rear left",-92,44],["Rear right",92,44]],Mu=(t)=>t<0?Nt:0,Py=(t,e)=>_u(Al[e],xs[t][1],dt,xs[t][2],Mu(xs[t][1]));Jt("motors",(t)=>xs.forEach(([,e,n])=>t.add(No(mu(),e,dt,n,Mu(e)))));Jt("mcaps",(t)=>xs.forEach(([,e,n])=>t.add(No(gu(),e,dt,n,Mu(e)))));var wu=[0,dt,-6,Nt/2],Gr=Al.map((t)=>_u(t,...wu));Jt("mbig",(t)=>t.add(No(mu(),...wu)));Jt("mbcap",(t)=>t.add(No(gu(),...wu)));[["mbred","red",0],["mbblk","black",1]].forEach(([t,e,n])=>Jt(t,(i)=>{let[s,r,o]=Gr[n],a=n?1:-1;H(i,new Jn(new Zn([[s,r+0.3,o],[s+a*4,r+1.6,o+1.5],[s+a*11,r-4,o+6],[s+a*16,dt+2,o+16],[s+a*15,dt+1.4,o+44]].map(kr),!1,"centripetal"),70,0.95,12),at(Ol[e],0.45));let l=new Zn([[s-a*1,r-0.4,o],[s,r+0.3,o],[s+a*1.4,r+1.1,o+0.5]].map(kr));H(i,new Jn(l,12,0.5,8),Rr)}));Jt("mbdot",(t)=>Gr.forEach(([e,n,i])=>{let s=H(t,new zn(1.5,18,12),Un,e,n+0.3,i);s.scale.y=0.6}));Jt("mbglue",(t)=>Gr.forEach(([e,n,i],s)=>{H(t,new zn(4.2,24,16),at(16774876,0.25,0,{transparent:!0,opacity:0.5}),e+(s?0.8:-0.8),n+0.6,i+0.4).scale.set(0.85,0.55,0.8)}));Jt("iron2",(t)=>{let e=new me;H(e,Wt(1.3,7,20,0.25),at(13209434,0.35,0.8),0,3.5,0),H(e,Wt(2,16),ve,0,15,0),H(e,Wt(3.4,3),at(2763312,0.6),0,24,0),H(e,Wt(3,34),at(4156415,0.5),0,42,0),e.scale.setScalar(0.7),t.add(e)});var lm=(t,e,n)=>{let i=new me;i.position.set(t,dt+5,e);let s=at(n,0.25,0,{transparent:!0,opacity:0.85,emissive:n,emissiveIntensity:0.25});return H(i,Wt(2.5,6),s,0,3,0),H(i,new zn(2.5,20,12),s,0,6,0),H(i,Wt(2.9,1),s,0,0.2,0),H(i,Wt(0.3,6),ve,-1.3,-2.6,0),H(i,Wt(0.3,5),ve,1.3,-2.1,0),i},Ll=(t,e,n,i,s)=>{let r=new me;return r.position.set(e,n,i),H(r,Wt(1.25,6.4,20),at(9226208,0.5)),s.forEach((o,a)=>H(r,Wt(1.32,0.7,20),at(o,0.5),0,2.3-a*1.15,0)),t.add(r),r},Qp=[15764012,15764012,1118481,1118481,8014368],cm=[15764012,15764012,1118481,13639712,8014368],hm=[8014368,1118481,1118481,13639712,8014368],en={w:[-62,-38],r:[38,62]};Jt("white",(t)=>en.w.forEach((e)=>t.add(lm(e,62,16053503))));Jt("redl",(t)=>en.r.forEach((e)=>t.add(lm(e,62,16724016))));Jt("r330",(t)=>{for(let e of en.w)Ll(t,e+8,dt+3,62,Qp).rotation.z=Nt/2;for(let e of en.r)Ll(t,e-8,dt+3,62,Qp).rotation.z=Nt/2});Jt("glow",(t)=>[...en.w,...en.r].forEach((e,n)=>H(t,new zn(4.6,20,14),new vo({color:n<2?16777215:16728128,transparent:!0,opacity:0.55}),e,dt+11,62)));Jt("rsense",(t)=>{for(let[e,n,i]of[["L4","L3",cm],["L3","L2",hm]]){let s=kn(e,0),r=kn(n,0),o=new me,a=e=="L4"?0:1;Ll(o,0,6,a?0:0,i),o.position.set(s[0]+(a?0:0),0,a?r[2]:s[2]),H(o,Wt(0.3,3),ve,0,1.4,0);let l=a?-2.54:2.54,c=new Zn([[0,9,0],[0,11,l*0.5],[0,9,l],[0,0,l]].map(kr));H(o,new Jn(c,24,0.3,8),ve),t.add(o)}});var ui={},Xn=(t,e,n)=>{let i=ct[t].children[0].position,[,s,r]=e[n];return[i.x+s,dt+2,i.z+r]},Ke=(t,e,n,i,s,r,o,a)=>{ui[t]={id:t,col:n,from:s,to:r,under:o,note:a,a:e[0],b:e[e.length-1]},Jt("w_"+t,(l)=>{let c=new Zn(e.map(kr),!1,"centripetal");H(l,new Jn(c,90,i?0.95:0.62,10),at(Ol[n],0.45));for(let u of[e[0],e[e.length-1]])H(l,new zn(i?1.15:0.95,14,10),Un,...u)})},Iy=0,Dy=(t)=>{let e=kn(t.a,-2.5),n=kn(t.b,-2.5),i=Iy++,s=-4.2-i%4*0.55,r=n[0]-e[0],o=n[2]-e[2],a=Math.abs(r)<2?-3.4-i%3:0;Ke(t.id,[e,[e[0]+r*0.12+a*0.7,s,e[2]+o*0.2],[e[0]+r*0.5+a,s-0.4,e[2]+o*0.55],[n[0]-r*0.12+a*0.7,s,n[2]-o*0.15],n],t.col,t.thick,t.an+" "+Ge(t.a),t.bn+" "+Ge(t.b),!0)};for(let t of["drvPower","drv3v3","standby","front","rear","sense"])ki[t].forEach(Dy);var Le=dt+2,Vi=(t,e=9)=>{let n=kn(t,0);return[[n[0],e,n[2]+2],[n[0],0.4,n[2]]]};Ke("mid",[[-189.8,dt+10,-26],[-196,dt+6,-16],[-172,Le,4],[-120,Le,4],[-104,dt+4,-4],Xn("bms",Xt,"mid")],"white",0,"Holder, gold contact outside, at the end without wires","Protection board BM");Ke("hm",[[-111,dt+8,-38],[-104,dt+7,-38],[-100,Le+2,-24],Xn("bms",Xt,"bm")],"black",1,"Holder, black wire","Protection board B-");Ke("hp",[[-111,dt+8,-34],[-106,dt+6,-26],[-112,Le,-8],[-122,Le,12],[-122,dt+6,26],[-113,dt+7,28]],"red",1,"Holder, red wire","Fuse holder, end tab");Ke("fb",[[-102,dt+9.4,34],[-102,dt+9,42],[-74,Le+1,42],[-70,Le+1,18],[-86,dt+6,10],Xn("bms",Xt,"bp")],"red",1,"Fuse holder, side tab","Protection board B+");Ke("ps",[Xn("bms",Xt,"pp"),[-50,dt+6,2],[-48,Le,22],[-66,Le,40],[-68,dt+5,54],[-59,dt+5,56]],"red",1,"Protection board P+","Switch, one tab");Ke("sb",[[-33,dt+5,56],[-24,dt+5,56],[-14,Le,48],[-6,6,30],...Vi("J4")],"red",1,"Switch, other tab","BAT row, J4");Ke("pg",[Xn("bms",Xt,"pm"),[-48,dt+7,-8],[-43,Le+1,12],[-40,2,34],[-20,7,32],...Vi("G2")],"black",1,"Protection board P-","GND row, G2");Ke("ip",[Xn("buck",Ks,"ip"),[8,dt+6,66],[0,dt+9,52],[-1,7,34],...Vi("K4",11)],"red",1,"BAT row, K4","5V module IN+");Ke("im",[Xn("buck",Ks,"im"),[9,dt+7,47],[0,4,34],...Vi("J2",6)],"black",1,"GND row, J2","5V module IN-");Ke("op",[Xn("buck",Ks,"op"),[44,dt+7,68],[48,dt+9,44],[28,10,36],[-6,12,30],...Vi("F4",12)],"red",1,"5V module OUT+","5V row, F4");Ke("om",[Xn("buck",Ks,"om"),[41,dt+6,46],[28,4,35],[6,5,32],...Vi("L2",5)],"black",1,"5V module OUT-","GND row, L2");Ke("cb",[Xn("charge",zr,"bat"),[-50,dt+6,-46],[-46,Le+2,-14],[-50,dt+6,0],Xn("bms",Xt,"pp")],"red",1,"Charging board BAT","Protection board P+");Ke("cg",[Xn("charge",zr,"gnd"),[-46,dt+6,-60],[-42,Le+2,-34],[-48,dt+6,-12],Xn("bms",Xt,"pm")],"black",1,"Charging board GND","Protection board P-");ki.motors.forEach(([t,e,n,i,s],r)=>{let[,o,a]=xs[r],l=o<0?1:-1;[[e,n,"red"],[i,s,"black"]].forEach(([c,u,h],d)=>{let p=kn(c,-2.6),_=Py(r,d),b=(_[2]-a)*0.55,m=l<0?[[40,-6,p[2]],[48,Le+1,(p[2]+a)/2+b]]:[[41,-6,p[2]],[44,Le,Math.sign(a)*34+b*0.5],[0,Le,Math.sign(a)*38+b*0.5],[-40,Le+1,a+b]];Ke("m"+r+d,[_,[_[0]+l*7,_[1]+0.6,_[2]],...m.reverse(),p],h,1,t+" motor, "+(d?"tab 2":"tab 1"),`Driver ${r<2?1:2}, ${u} ${Ge(c)}`)})});var Vr=(t,e)=>[t+e,dt+1,62];Ke("wl",[Vr(en.w[0],-1.3),[-66,Le,48],[-44,2,34],...Vi("B4")],"red",0,"White light 1, long leg","5V row, B4");Ke("wl2",[Vr(en.w[1],-1.3),[-46,Le,54],[-64,Le,58],Vr(en.w[0],-1.3)],"red",0,"White light 2, long leg","White light 1, long leg");Ke("ws",[[en.w[1]+12,dt+3,62],[-14,Le,50],[-8,8,32],...Vi("I5")],"white",0,"White lights, end of both 330 ohm resistors","I5");Ke("ws2",[[en.w[0]+12,dt+3,62],[-46,Le,72],[-30,Le,72],[en.w[1]+12,dt+3,62]],"white",0,"White light 1, end of its resistor","White light 2, end of its resistor");Ke("rs",[[en.r[0]-12,dt+3,62],[18,Le,50],[0,8,32],...Vi("J5")],"yellow",0,"Red lights, end of both 330 ohm resistors","J5");Ke("rs2",[[en.r[1]-12,dt+3,62],[44,Le,72],[30,Le,72],[en.r[0]-12,dt+3,62]],"yellow",0,"Red light 2, end of its resistor","Red light 1, end of its resistor");Ke("rg",[Vr(en.r[1],1.3),[66,Le,46],[44,2,33],[16,6,32],...Vi("K2")],"black",0,"Red light 2, short leg","GND row, K2");Ke("rg2",[Vr(en.r[0],1.3),[46,Le,54],[60,Le,54],Vr(en.r[1],1.3)],"black",0,"Red light 1, short leg","Red light 2, short leg");Jt("bridges",(t)=>{for(let e of["I","J"]){let n=kn(e+6,-2.3),i=kn(e+5,-2.3),s=H(t,new Ba(0.75,Math.abs(n[2]-i[2]),6,12),Un,n[0],-2.3,(n[2]+i[2])/2);s.rotation.x=Nt/2}});var we=["board","ruler","sockEsp","sockDrv","joints","marks","rails","railDots","caps","links"],tn=(t)=>t.map((e)=>"w_"+e),Rl=1.9,Gi=(t,e={})=>({play:{d:t.length*Rl+0.6,f:(n)=>{let i=null;if(t.forEach((s,r)=>{let o=r*Rl,a=ct["w_"+s],[l,c,u]=a.children,h=l.geometry.index.count,d=ui[s];if(a.visible=n>o,l.geometry.setDrawRange(0,Math.floor(h*qt(n,o+0.35,o+1.2)/60)*60),c.visible=n>o+0.2,u.visible=n>o+1.25,d.under){for(let[p,_]of[[c,o+0.02],[u,o+1.2]])if(n>_&&n<_+0.42)i=p.position}}),ct.iron.visible=!!i)Rp(i.x,i.z,0,-3);e.also?.(n)}},say:(n)=>{let i=Math.min(t.length-1,Math.floor(n/Rl)),s=ui[t[i]];return n>=t.length*Rl+0.5?[]:[[`${i+1} of ${t.length}: ${s.from} to ${s.to}`,...e.cap||[0,-4,Ce(e.row||10)]]]}}),jn=(t,e,n,i=16)=>[t,e,i,n],Cl=[jn("Battery holder",-150,-66),jn("Fuse",-92,28,8),jn("Protection board",-76,-6,4)],ms=[262,158,4,-74],Ny=(t,e={})=>({play:{d:0.7+t.length*1.8+0.2,f:(n)=>Cp(t,n,0.7,e.sg||1)},say:(n)=>Pp(t,n,0.7).map(([i])=>[i,...e.cap||[-60,24,-70]])}),ee=(t,e,n)=>{let i=Xn(t,e,n);return[i[0],i[1]+0.4,i[2]]},Hr=(t)=>kn(t,0.5),Qn=(t)=>`<table><tr><th>Wire</th><th>From</th><th>To</th></tr>${t.map((e)=>`<tr><td>${ui[e].col}</td><td>${ui[e].from}</td><td style="font-weight:400">${ui[e].to}</td></tr>`).join("")}</table>`,On=(t)=>`<div class="box ok"><b>Check</b>${t}</div>`,We=(t)=>`<div class="box no"><b>Careful</b>${t}</div>`,Re=(t)=>`<ol class="do">${t.map((e)=>`<li>${e}</li>`).join("")}</ol>`,Si=(t)=>`<table><tr><th>Red tip, black tip</th><th>Must show</th></tr>${t.map(([e,n,i])=>`<tr><td>${e}</td><td class="${i||"y"}" style="white-space:nowrap">${n}</td></tr>`).join("")}</table>`,Or=(t,e,n)=>`<figure><img src="../img/${t}.jpg" alt="" width="200" height="200"><figcaption><b>${e}</b>${n}</figcaption></figure>`,Ly="Turn the board over: text 5X7CM at the back, X at the USB end. The hole names here are the letters <b>on that side</b>.",Ze=["holder","fuse","bms","switch","buck","charge"],um=tn(["mid"]),dm=[...um,...tn(["hm","hp","fb"])],fm=[...dm,...tn(["ps","sb","pg"])],pm=[...fm,...tn(["cb","cg"])],mm=[...pm,...tn(["ip","im"])],bn=[...mm,...tn(["op","om"])],wi={gold:[-115.4,dt+12,-46],spring:[-118,dt+14,-26],mid:[-190.4,dt+11,-26]},ye=Object.fromEntries(Object.entries(Ks).map(([t,[,e,n]])=>[t,[26+e,dt+2,58+Math.sign(n)*4.06]])),Xe=(t,e)=>[Me(Ys+t),13.4,Ce(e)],cn=(t)=>kn(t,-2.9),Bo=[286,180,4,-68],Dl=[206,156,6,-112],bu=null,Wn=(t)=>{let e=ct.switch.children[0];bu=!!t,e.children[2].rotation.z=t?0.27:-0.27,e.children.find((n)=>n.name=="lit").visible=t},Wr=(t,e,n)=>{ct.press.visible=t>e&&t<n+0.7,ct.press.position.set(-51.5,dt+16+22*(1-qt(t,e,n))+22*qt(t,n+0.2,n+0.7),56)},gm=[["5V","A4",-5,0],["BAT","P4",6,0],["GND","P2",6,0],["3V3","I10",7,0]].map(([t,e,n])=>{let i=kn(e,-4);return[t,i[0]+n,i[1],i[2]]}),Bn=[{h:"Your power parts",t:`<div class="pics">${Or("bms","Protection board","HX-2S-JH20. P-, P+ on one end, B-, BM, B+ on the other")}${Or("charge","Charging board","2S, 2A. BAT and GND at the end without USB")}${Or("buck","5V module, back side","The names are only on the back")}${Or("fuse","Fuse holder","one tab at the end, one on the side")}${Or("switch","Switch","I is on, O is off")}${Or("holder","Battery holder","spring is minus, gold contact is plus")}</div>`+On("These are your own photos, and all of them match the plan.")+We("<b>You need 2 batteries of the same kind.</b> Your LetStore receipt shows only 1 EVE 18650 2500 mAh. Do not mix it with another brand, size or an old battery.")+Re(["Unscrew the fuse holder and check that a <b>5A</b> fuse is inside.","Keep the batteries out until step 13."]),on:[...we,...Ze],far:1,view:ms,lab:[...Cl,jn("Switch",-46,56,12),jn("5V module",26,72,0),jn("Charging board",-76,-72,4)],play:{d:2.6,f:(t)=>Ze.forEach((e,n)=>an(ct[e],(1-qt(t,n*0.3,n*0.3+0.8))*50))}},{h:"Add the middle wire to the holder",t:`<figure class="map"><svg viewBox="0 0 620 540" role="img" aria-label="Your battery holder from above with the battery directions, and its end from outside with the gold contact for the white wire"><rect width="620" height="540" fill="#1b1438"/><image href="../img/holder-map.jpg" width="270" height="520"/>${[[31,"+","-"],[144,"-","+"]].map(([t,e,n])=>`<rect x="${t}" y="84" width="92" height="336" rx="9" fill="#2f9e52" fill-opacity=".42" stroke="#7cf29a" stroke-width="3"/>${[[112,e],[392,n]].map(([i,s])=>`<circle cx="${t+46}" cy="${i}" r="22" fill="${s=="+"?"#d42b3a":"#15151a"}" stroke="#fff" stroke-width="2"/><text x="${t+46}" y="${i+11}" font-size="33">${s}</text>`).join("")}`).join("")}<g font-size="24"><rect x="290" y="14" width="320" height="44" fill="#ff5d73"/><text x="450" y="44" style="fill:#1a1230">red +, to the fuse</text><rect x="290" y="68" width="320" height="44" fill="#c9c5dd"/><text x="450" y="98" style="fill:#1a1230">black -, to B-</text><text x="450" y="196">The other end,</text><text x="450" y="226">from outside</text></g><image href="../img/holder-end.jpg" x="290" y="246" width="320" height="162"/><path d="M193 474H529V358" fill="none" stroke="#ffc857" stroke-width="4" stroke-dasharray="9 7"/><circle cx="193" cy="474" r="17" fill="none" stroke="#ffc857" stroke-width="5"/><circle cx="529" cy="325" r="33" fill="none" stroke="#ffc857" stroke-width="6"/><rect x="290" y="486" width="320" height="44" fill="#fff"/><text x="450" y="516" font-size="24" style="fill:#1a1230">solder white wire here</text></svg></figure>`+Re(["Batteries out. Look at the end <b>without</b> the red and black wires.","Outside there is only <b>one gold contact</b>, shaped like a flower. Inside, the thin spring wire joins it to the other slot.","Multimeter on <b>200 Ω</b>: one tip on this gold contact, the other on the spring at the same end. It must show <b>00.0 to 03.0</b>.","Put a little flux and solder on the gold contact. Then solder a thin wire to it, about 15 cm. White, or any rainbow color.","Touch it for only 2 seconds, then let it cool. The plastic melts and the contact can get loose.","Cover <b>both ends</b> of the holder with thick tape or hot glue."])+On("The gold contact still sits tight, and the white wire is not connected to the red or the black wire. The multimeter shows only a 1.")+We("Do not solder on the spring. Solder does not stick well to it, and heat makes it soft.")+'<div class="box no"><b>The car base is metal</b>At the wire end, 2 gold contacts and 2 metal pins stick out. If they touch the base, the batteries can short circuit. That is why both ends need tape or glue.</div>',on:[...we,...Ze,...um],far:1,view:ms,lab:Cl,...Gi(["mid"],{cap:[-140,12,10]})},{h:"Connect the holder to the protection board",t:Re(["Batteries still out.","Put a piece of heat shrink on each wire <b>before</b> you solder it to the fuse holder.","Black wire of the holder to <b>B-</b>.","Red wire of the holder to the end tab of the fuse holder. Then a red wire from the side tab to <b>B+</b>.","White wire from the single gold contact to <b>BM</b>.","Put the 5A fuse in its holder."])+Qn(["hm","hp","fb","mid"])+We("B- and B+ must never be swapped. Pull the heat shrink over both fuse tabs."),on:[...we,...Ze,...dm],far:1,view:ms,lab:Cl,...Gi(["hm","hp","fb","mid"],{cap:[-130,14,56]})},{h:"Connect the switch and the board",t:Re(["Take the ESP32 and both drivers out of the solder board.","Red wire from <b>P+</b> to one switch tab. Red wire from the other tab to hole <b>J4</b>, the BAT row.","Black wire from <b>P-</b> to hole <b>G2</b>, the GND row.","These hole names are on the <b>top</b> side. Solder them underneath to the bare wire.","Heat shrink on both switch tabs."])+Qn(["ps","sb","pg"])+We("Use the thick red and black wire here, not rainbow wire."),on:[...we,...Ze,...fm],far:1,view:ms,lab:[...Cl,jn("Switch",-46,56,12)],...Gi(["ps","sb","pg"],{cap:[-110,14,66]})},{h:"Connect the charging board",t:Re(["Use the end <b>without</b> the USB port. It says BAT on one side and GND on the other.","Red wire from <b>BAT</b> to <b>P+</b>. It shares P+ with the switch wire.","Black wire from <b>GND</b>, beside BAT, to <b>P-</b>."])+Qn(["cb","cg"])+On("It charges both batteries through USB-C later. It can also wake up the protection board.")+We("There is a second GND beside the USB port. Do not use that one, and leave VIN empty."),on:[...we,...Ze,...pm],far:1,view:ms,lab:[jn("Protection board",-76,-6,4),jn("Charging board",-76,-72,4)],...Gi(["cb","cg"],{cap:[-110,14,30]})},{h:"Connect the input of the 5V module",t:Re(["Turn the 5V module over and read the names on its <b>back</b>. The arrow goes from IN to OUT. Write + and - on the front with a pen, because the sides change when you turn it.","Front side: the gray <b>4R7</b> block is near the OUT end. Each name has 2 holes, and you can use either one.","Red wire from hole <b>K4</b>, the BAT row, to <b>IN+</b>.","Black wire from hole <b>J2</b>, the GND row, to <b>IN-</b>."])+Qn(["ip","im"]),on:[...we,...Ze,...mm],far:1,view:ms,lab:[jn("5V module",26,74,0)],...Gi(["ip","im"],{cap:[-60,14,70]})},{h:"Connect the output of the 5V module",t:Re(["Red wire from <b>OUT+</b> to hole <b>F4</b>, the 5V row.","Black wire from <b>OUT-</b> to hole <b>L2</b>, the GND row.","Batteries, ESP32 and drivers stay <b>out</b>. The next steps test everything."])+Qn(["op","om"])+We("F4 is the 5V row and K4 is the BAT row. Look twice before you solder."),on:[...we,...Ze,...bn],far:1,view:ms,lab:[jn("5V module",26,74,0)],...Gi(["op","om"],{cap:[-60,14,70]})},{h:"Measure 1: get the multimeter ready",t:'<figure class="map"><img src="../img/dmm.jpg" alt="The DT-830B multimeter with its red and black test wires" width="560" height="437" style="display:block;width:100%;height:auto"></figure>'+Re(["Black wire into <b>COM</b>, the bottom hole. Red wire into <b>VΩmA</b>, the middle hole.","Turn the dial to <b>200</b> in the green Ω part, straight down from OFF.","Touch the 2 metal tips together, then take them apart."])+Si([["Tips together","00.0 to 02.0"],["Tips apart","1, alone on the left"]])+'<div class="box"><b>How to read it</b>A number with a dot, like 00.4, means <b>connected</b>. A single 1 on the left means <b>not connected</b>.</div>'+We("Never use the 10A hole, and never measure batteries while the dial is on Ω.")+'<p style="margin-top:12px;color:var(--mut)">This is the DT-830B from your shopping list. It has no beep. If yours is a different one, tell me.</p>',on:["dmm"],far:1,view:[150,104,2,6],lab:[],..._e([[[36,2,8],[38.6,2,8.6],"00.4",!0,[],"tips together","00.0 to 02.0"],[[20,2,8],[56,2,8.6],"1",!1,[],"tips apart","only a 1"]],{from:hu,spot:[-36,-9,0],scale:0.72,size:1.3,cap:[36,6,-36],good:[36,6,-25],rest:[[20,2,8],[56,2,8.6]]})},{h:"Measure 2: the battery wires",t:Re(["Batteries, ESP32 and drivers <b>out</b>. No USB cable. Fuse in.","Dial on <b>200 Ω</b>. Follow the picture, one test at a time.","Press the tip on shiny metal or solder, not on plastic."])+'<div class="box"><b>Your number will be different</b>The number on the 3D meter is only an example. Any number in the green <b>Good</b> range is fine. Touch the 2 tips together first and remember that number: your result should be less than 1 above it.</div>'+Si([["Gold contact at the red wire end, B+","00.0 to 03.0"],["Spring at the same end, B-","00.0 to 03.0"],["Gold contact at the other end, BM","00.0 to 03.0"],["Charging board BAT, P+","00.0 to 03.0"],["Charging board GND, P-","00.0 to 03.0"]])+We("Only a 1? That wire has no contact. In the first test, check the <b>fuse</b> first. Then heat the solder on both ends again.")+'<button class="fx" data-fix="batt">Test 1 shows only a 1: find the fault</button>',on:[...we,...Ze,...bn,"dmm"],far:1,view:Dl,lab:[],..._e([[wi.gold,ee("bms",Xt,"bp"),"00.6",!0,["w_hp","w_fb"],"holder + to B+, through the fuse"],[wi.spring,ee("bms",Xt,"bm"),"00.4",!0,["w_hm"],"holder - to B-"],[wi.mid,ee("bms",Xt,"mid"),"00.5",!0,["w_mid"],"middle wire to BM"],[ee("charge",zr,"bat"),ee("bms",Xt,"pp"),"00.4",!0,["w_cb"],"charging board BAT to P+"],[ee("charge",zr,"gnd"),ee("bms",Xt,"pm"),"00.4",!0,["w_cg"],"charging board GND to P-"]],{cap:[-112,24,-76]})},{h:"Measure 3: the switch and the 5V module",t:Re(["Same setting, <b>200 Ω</b>. Batteries still out.","Red tip on <b>P+</b>, black tip on <b>IN+</b>. Press the switch on, then off.","Then P- and IN-. The switch does not matter there."])+Si([["P+, IN+, switch <b>on</b>","00.0 to 03.0"],["P+, IN+, switch <b>off</b>","1"],["P-, IN-","00.0 to 03.0"]])+On("This tests the switch, the BAT row, the GND row and 5 wires at once.")+We("Always a 1? Check the 2 switch tabs, then J4 and K4. Never a 1? The 2 switch tabs touch each other.")+'<button class="fx" data-fix="plus">P+ to IN+ shows only a 1: find the fault</button><button class="fx" data-fix="minus">P- to IN- shows only a 1: find the fault</button>',on:[...we,...Ze,...bn,"dmm"],far:1,view:Bo,lab:[],..._e([[ee("bms",Xt,"pp"),ye.ip,"00.6",!0,["w_ps","w_sb","w_ip"],"P+ to IN+, switch on"],[ee("bms",Xt,"pp"),ye.ip,"1",!1,[],"P+ to IN+, switch off"],[ee("bms",Xt,"pm"),ye.im,"00.4",!0,["w_pg","w_im"],"P- to IN-"]],{before:(t)=>Wn(t<An+Pe+0.5)})},{h:"Measure 4: no short on the battery side",t:Re(["Same setting, <b>200 Ω</b>. Switch <b>off</b>, batteries out.","Now these places must <b>not</b> be connected.","The number may jump for 2 seconds. Wait until it stops."])+Si([["B+, B-","1"],["BM, B-","1"],["B+, BM","1"],["P+, P-","1"]])+On("A number above 50 is also fine. The small chips can cause it.")+We("A number near 0 is a <b>short circuit</b>. Do not put in the batteries. Look for solder or a loose wire between the 2 places, and send me a photo."),on:[...we,...Ze,...bn,"dmm"],far:1,view:Dl,lab:[],..._e([[ee("bms",Xt,"bp"),ee("bms",Xt,"bm"),"1",!1,[],"B+ and B-"],[ee("bms",Xt,"mid"),ee("bms",Xt,"bm"),"1",!1,[],"BM and B-"],[ee("bms",Xt,"bp"),ee("bms",Xt,"mid"),"1",!1,[],"B+ and BM"],[ee("bms",Xt,"pp"),ee("bms",Xt,"pm"),"1",!1,[],"P+ and P-"]],{cap:[-112,24,-76]})},{h:"Measure 5: no short on the solder board",t:Re(["Same setting, <b>200 Ω</b>. Switch off. ESP32, drivers and batteries <b>out</b>.","Turn the solder board over, USB end to the left. Touch the <b>bare wire</b> of each row.","Red tip on the first name, black tip on the second."])+"<table><tr><th>Row underneath</th><th>Letters</th></tr><tr><td>5V, row 4</td><td>R to X</td></tr><tr><td>BAT, row 4</td><td>I to P</td></tr><tr><td>GND, row 2</td><td>I to X</td></tr><tr><td>3V3, row 10</td><td>P to W</td></tr></table>"+Si([["BAT, GND","1"],["5V, GND","1"],["BAT, 5V","1"],["3V3, GND","1"],["BAT, 3V3","1"],["5V, 3V3","1"]])+On("A number above 50 is also fine. This also tests the 10 driver wires you already soldered in Part 3. They are not in this picture.")+We("Near 0 is a short circuit. For <b>3V3 and GND</b>, look first at G8 and G9, then at A12 and A13. Do not put in the batteries."),on:[...we,"dmm"],flip:1,far:1,view:[158,92,2,-18],lab:gm,..._e([["K4","K2","BAT and GND"],["D4","D2","5V and GND"],["J4","F4","BAT and 5V"],["E10","E2","3V3 and GND"],["L4","H10","BAT and 3V3"],["C4","C10","5V and 3V3"]].map(([t,e,n])=>[cn(t),cn(e),"1",!1,[],n]),{sg:-1,spot:[-72,22,-4],size:1,cap:[0,-4,-34],good:[0,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{h:"Measure 6: put in the batteries",t:Re(["Do this only when measure 1 to 5 are <b>all good</b>.","Turn the board back. ESP32 and drivers <b>out</b>, switch <b>off</b>. No metal or wire may lie under the board.","First turn the dial to <b>20</b> in the white <b>DCV</b> part.","The two batteries point <b>opposite ways</b>. The flat end goes to the spring. Nothing may get warm."])+Si([["B+, B-","6.4 to 8.4"],["BM, B-","3.2 to 4.2, half of it"],["P+, P-","same as B+, B-"]])+'<div class="box"><b>B+ or BM is wrong?</b>Take both batteries out and do <b>not</b> plug in the charger. If BM shows about 0 or a small minus number, the battery between B- and BM is missing, empty or not touching. Measure each battery alone: 3.0 to 4.2 is good.</div><div class="box"><b>Only P+ and P- are low?</b>If B+ and BM are both good, the protection board is asleep. That is normal after the first connection. Plug a 5V charger into the USB-C port of the charging board for about 10 seconds, unplug it, then measure again.</div><button class="fx" data-fix="wake">Only P+ and P- are low: wake up the blue board</button><div class="box"><b>A minus sign?</b>The red and black tips are swapped. If they are not, a battery is the wrong way around: take both out.</div>'+We("Hot, smell or smoke: take the batteries out at once. The 2 tips must never touch each other here.")+'<button class="fx" data-fix="cell">A number is wrong: check the batteries</button>',on:[...we,...Ze,...bn,"cells","dmm"],far:1,view:Dl,lab:[],..._e([[ee("bms",Xt,"bp"),ee("bms",Xt,"bm"),"7.60",!0,[],"B+ and B-","6.4 to 8.4 V"],[ee("bms",Xt,"mid"),ee("bms",Xt,"bm"),"3.80",!0,[],"BM and B-","3.2 to 4.2 V"],[ee("bms",Xt,"pp"),ee("bms",Xt,"pm"),"7.60",!0,[],"P+ and P-","same as B+, B-"]],{from:ln,to:Ne,lead:3.4,cap:[-112,24,-76],before:(t)=>ct.cells.children[0].children.forEach((e,n)=>{let i=Math.floor(n/3);e.position.y=(n%3?20.6:11.4)+40*(1-qt(t,1.1+i*0.9,2+i*0.9))})})},{h:"Measure 7: switch on, check 5V",t:Re(["ESP32 and drivers still <b>out</b>. Dial on <b>20 DCV</b>.","Switch <b>on</b>.","Measure the input, then the output of the 5V module.","Switch off again."])+Si([["IN+, IN-","6.4 to 8.4"],["OUT+, OUT-","4.8 to 5.2"]])+We("If OUT shows more than 5.3, switch off and stop. It would break the ESP32. Tell me the number.")+'<div class="box"><b>IN is good but OUT shows 0?</b>IN and OUT may be swapped. Read the names on the back of the module again.</div>',on:[...we,...Ze,...bn,"cells","dmm"],far:1,view:Bo,lab:[],..._e([[ye.ip,ye.im,"7.60",!0,[],"IN+ and IN-","6.4 to 8.4 V"],[ye.op,ye.om,"5.02",!0,[],"OUT+ and OUT-","4.8 to 5.2 V"]],{to:Ne,lead:2,before:(t)=>Wn(t>0.9)})},{h:"Measure 8: start the ESP32",t:Re(["Switch <b>off</b>. Push in the ESP32, USB to the left. Leave the drivers out.","<b>No USB cable</b> in the ESP32.","Switch on. The small red light on the ESP32 turns on.","Touch the pins on top of the ESP32. Use the GND in the <b>other</b> row, so the tips stay far apart."])+Si([["3V3, GND","3.2 to 3.4"],["VIN, GND","4.8 to 5.2"]])+We("Never use the batteries and a USB cable in the ESP32 at the same time. Switch the car off first.")+On("Part 2 is done and measured. Switch off, and take the batteries out before you solder Part 3."),on:[...we,...Ze,...bn,"cells","esp","led","dmm"],far:1,view:[164,96,6,-20],lab:[],..._e([[Xe(0,Oe),Xe(1,sn),"3.30",!0,[],"3V3 and GND","3.2 to 3.4 V"],[Xe(0,sn),Xe(1,Oe),"5.02",!0,[],"VIN and GND","4.8 to 5.2 V"]],{to:Ne,lead:3.2,spot:[-74,-9,2],size:1,cap:[0,14,-45],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],before:(t)=>{an(ct.esp,22*(1-qt(t,0.3,1.5))),ct.led.visible=t>2,Wn(t>1.8)}})}];Jt("plate",(t)=>{let e=new me;e.position.set(-26,18,-42),e.rotation.x=Nt,Oi(e,34,13,1195924,(n)=>{for(let[i,s]of[["P-",8],["P+",26]])n.fillStyle="#c9ced4",n.fillRect(s-3,1.4,6,4.4),oe(n,i,s,9.4,4,"#fff")},1.6),t.add(e)});var Js=ee("bms",Xt,"pp"),Oo=ee("bms",Xt,"pm"),vu=(t)=>[t[0]+1.6,t[1],t[2]+0.8],tm=[[-58.1,dt+5.5,56],[-33.9,dt+5.5,56]],Ul={end:[-112,dt+7.4,28],side:[-102,dt+9.4,33.6]},em=[-17,17.7,-38.7],nm=[-35,17.7,-38.7],Rn=(t,e,n,i=[])=>[t,e,"00.6",!0,i,n,"00.0 to 05.0"],Uy=[Rn(Js,vu(Js),"both tips on P+"),Rn(Js,tm[0],"P+ to the first switch tab",["w_ps"]),Rn(Js,tm[1],"P+ to the second switch tab",["w_ps"]),Rn(Js,ye.ip,"P+ to IN+",["w_ip"]),Rn(Oo,vu(Oo),"both tips on P-"),Rn(Oo,ye.im,"P- to IN-",["w_im"])],_m=[Rn(wi.gold,vu(wi.gold),"both tips on the gold contact"),Rn(wi.gold,Ul.end,"gold contact to the end tab",["w_hp"]),Rn(wi.gold,Ul.side,"gold contact to the side tab",["w_hp"]),Rn(wi.gold,ee("bms",Xt,"bp"),"gold contact to B+",["w_fb"])],Fy=[Rn(em,cn("J4"),"P+ to O4, under the board"),Rn(em,cn("K4"),"P+ to N4, under the board"),Rn(nm,cn("G2"),"P- to R2, under the board"),Rn(nm,cn("J2"),"P- to O2, under the board")];_m.push(Rn(wi.spring,ee("bms",Xt,"bm"),"spring to B-",["w_hm"]),Rn(wi.mid,ee("bms",Xt,"mid"),"gold contact to BM",["w_mid"]));var Oy=ct.cells.children[0].children.map((t)=>t.position.clone()),xu=[[70,-2.3,62],[70,-2.3,74]],Xr=(t)=>ct.cells.children[0].children.forEach((e,n)=>{let i=Math.floor(n/3),s=t?t(i):0,r=Oy[n];e.position.set(r.x+xu[i][0]*s,r.y+xu[i][1]*s+Math.sin(s*Nt)*34,r.z+xu[i][2]*s)}),bs=[[-128,-4,62],[-128,-4,74]],vs=(t,e,n,i,s)=>[t,e,n,!0,[],i,s],Fl=(t)=>[...bs,"0.00",!0,[],t,"",1],By=[Fl("take both batteries out"),vs([-45.4,dt+10,16],[-112.8,dt+10,16],"3.80","battery 1 alone","3.0 to 4.2 V"),vs([-114.6,dt+10,48],[-47.2,dt+10,48],"3.80","battery 2 alone","3.0 to 4.2 V")],ky=[Fl("put both batteries back, opposite ways"),vs(ee("bms",Xt,"mid"),ee("bms",Xt,"bm"),"3.80","BM and B-","3.0 to 4.2 V"),vs(ee("bms",Xt,"bp"),ee("bms",Xt,"mid"),"3.80","B+ and BM","3.0 to 4.2 V"),vs(ee("bms",Xt,"bp"),ee("bms",Xt,"bm"),"7.60","B+ and B-","6.4 to 8.4 V")];Jt("plug",(t)=>{let e=new me;e.position.set(-97,dt+3.2,-56),H(e,Ut(7,2.6,8.4,1),ve,-1.5,0,0),H(e,Ut(7,6,11,1.6),at(15921902,0.5),-8,0,0),H(e,new Jn(new Zn([[-9,0,-4],[-9,1,-14],[-6,0,-30],[6,-1,-52]].map(kr)),40,1.8,12),at(15921902,0.5)),t.add(e)});Jt("chled",(t)=>H(t,Ut(2.4,1.2,1.6),at(16724016,0.3,0,{emissive:16719904,emissiveIntensity:3}),-66,dt+2.4,-50));var zy=(t)=>{Wn(!1);let e=An+Pe,n=qt(t,e+0.1,e+1.2)*(1-qt(t,e+Pe+0.1,e+Pe+1.2));ct.plug.children[0].position.set(-97-10*(1-n),dt+3.2+34*(1-n),-56),ct.plug.visible=n>0.01,ct.chled.visible=n>0.97},Gy=[Fl("switch off, batteries in"),[...bs,"0.00",!0,["w_cb","w_cg"],"charger in, wait 10 seconds","",1],Fl("charger out again"),vs(Js,Oo,"7.60","P+ and P-","6.4 to 8.4 V"),vs(Js,ee("bms",Xt,"bm"),"7.60","P+ and B-","6.4 to 8.4 V"),vs(ee("bms",Xt,"bp"),Oo,"7.60","B+ and P-","6.4 to 8.4 V")];Bn.push({hide:1,h:"",t:"",on:[...we,"bms","switch","buck",...tn(["ps","sb","pg","ip","im","op","om"]),"dmm"],far:1,view:[200,124,12,-50],lab:[],..._e(Uy,{plain:1,spot:[-126,-9,14],cap:[-50,24,-44],before:()=>Wn(!0)})},{hide:1,h:"",t:"",on:[...we,"plate","dmm"],flip:1,far:1,view:[160,104,7,-18],lab:gm.slice(1,3),..._e(Fy,{plain:1,sg:-1,spot:[-72,22,-4],size:1,cap:[26,-4,-36],good:[26,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{hide:1,h:"",t:"",on:["holder","fuse","bms",...tn(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],..._e(_m,{plain:1,cap:[-122,24,-76]})},{hide:1,h:"",t:"",on:["holder","cells","dmm"],far:1,view:[176,156,8,-112],lab:[],..._e(By,{plain:1,to:Ne,rest:bs,cap:[-90,24,-66],before:(t)=>Xr((e)=>qt(t,An+0.2+e*0.9,An+1.5+e*0.9))})},{hide:1,h:"",t:"",on:["holder","fuse","bms","cells",...tn(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],..._e(ky,{plain:1,to:Ne,rest:bs,cap:[-122,24,-76],before:(t)=>Xr((e)=>1-qt(t,An+0.2+e*0.9,An+1.5+e*0.9))})},{hide:1,h:"",t:"",on:[...we,...Ze,...bn,"cells","plug","chled","dmm"],far:1,view:[206,166,-2,-112],lab:[],..._e(Gy,{plain:1,to:Ne,rest:bs,cap:[-112,24,-86],before:zy})});for(let t of Bn.slice(0,-6)){let e=t.play.f;t.play.f=(n)=>{Wn(!1),Xr(),e(n)}}var Lo=(t)=>ki[t].map((e)=>e.id),gs=[Lo("drvPower"),Lo("drv3v3"),Lo("standby"),Lo("front"),Lo("rear")],ti=(t)=>tn(gs.slice(0,t+1).flat()),Vy=[94,88,2],Uo=(t,e,n)=>({h:e,t:n,on:[...we,...ti(t),"iron"],flip:1,view:Vy,lab:[],...Gi(gs[t],{row:0.4})}),aT=gs.flat(),Pl=xs.flatMap((t,e)=>[`m${e}0`,`m${e}1`]),im=[284,138,4],sm=xs.map(([t,e,n])=>[t,e,24,n-14]),rm=(t)=>kn(t,-2.9),Hy=[["J16","R13","00.4","pin 32 to AIN1"],["F6","R4","00.4","RX2 to AIN1"],["E6","R14","00.5","pin 4 to STBY"],["R13","R12","1","AIN1 and AIN2"],["X11","X12","1","VM and VCC"],["X2","X3","1","VM and VCC"]].map(([t,e,n,i])=>[rm(t),rm(e),n,n!="1",[],i]),se=[{h:"Battery power to the drivers",t:Re(["Batteries <b>out</b>. Take the ESP32 and drivers out too.",Ly,"Use the <b>thick</b> red and black wire. Solder each end onto the leg or the bare wire."])+Qn(gs[0])+We("VM gets battery power. It sits right beside VCC, which gets only 3.3V. The solder must not touch both."),...{},...(({h:t,t:e,...n})=>n)(Uo(0,"",""))},Uo(1,"3.3V to the drivers",Re(["Same side. Use rainbow wires: cut off the plugs and take off 3 mm of plastic.","Any color is fine. Orange is only for the picture.","Two wires can share one leg."])+Qn(gs[1])+On("PWMA and PWMB stay on 3.3V all the time. The ESP32 controls the speed with the other pins.")),Uo(2,"The on signal",Re(["One wire goes from the ESP32 to driver 2, and one more from there to driver 1.","With this signal the motors stay off until the ESP32 is ready."])+Qn(gs[2])),Uo(3,"Signals for the front wheels",Re(["4 thin wires from the back row of the ESP32 to driver 1.","Do one wire, then check it on the picture, then do the next."])+Qn(gs[3])),Uo(4,"Signals for the rear wheels",Re(["4 thin wires from the front row of the ESP32 to driver 2."])+Qn(gs[4])+We("RX2 is pin 16 and TX2 is pin 17. Do not use RX0 or TX0.")),{h:"Check all the wires",t:Re(["Nothing plugged in, batteries out. Multimeter on <b>200 Ω</b>.","Press the gold button. It shows <b>one place at a time</b>, and you tell it what your multimeter shows.","You can stop any time. Your ticks are saved."])+We("Do not skip the second half. Battery power on a 3.3V pin breaks the ESP32 and the drivers."),on:[...we,...ti(4),"dmm"],flip:1,far:1,view:[158,92,2,-18],lab:[],..._e(Hy,{sg:-1,spot:[-72,22,-4],size:1,cap:[0,-4,-34],good:[0,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{h:"Prepare the 4 motors",t:'<figure class="map"><svg viewBox="0 0 704 784" role="img" aria-label="Your motor with the logo side up and the black end to you: tab 1 is left, tab 2 is right"><image href="../img/motor-tabs.jpg" width="704" height="784"/><g font-size="38"><circle cx="246" cy="620" r="50" fill="none" stroke="#ff5d73" stroke-width="8"/><circle cx="600" cy="560" r="50" fill="none" stroke="#fff" stroke-width="8"/><rect x="16" y="700" width="262" height="60" fill="#ff5d73"/><text x="147" y="743" style="fill:#1a1230">tab 1, red</text><rect x="410" y="700" width="280" height="60" fill="#fff"/><text x="550" y="743" style="fill:#1a1230">tab 2, black</text></g></svg></figure>'+Re(["Lay the motor with the <b>logo side up</b>. That is the side without screws. Turn the black end towards you.","Now you see 2 copper tabs, left and right of the clear strap. <b>Left is tab 1, right is tab 2.</b> Do it the same way on all 4 motors.","Lay one capacitor marked <b>104</b> on the clear strap. Put one leg in the hole of each tab.","Cut 4 red and 4 black wires, <b>20 cm</b> each, and take 3 mm of plastic off both ends. Use the thick wire (22AWG).","Red wire in tab 1, black wire in tab 2. Solder each tab for only <b>2 seconds</b>, because the strap melts.","Put a little hot glue on both tabs, so nothing pulls on them. They <b>break easily</b>."])+'<button class="fx" data-scene="cut">Show me: cut the wires, 20 cm</button><div class="box"><b>Why 20 cm?</b>In the car, the longest way from a motor to the board is about 10 cm. The rest lets you turn the board over to solder. For all 8 you need 80 cm of red and 80 cm of black. Not enough wire? 15 cm also works, but do not go shorter.</div>'+On("The 104 capacitor has no direction.")+We("The legs must not touch the <b>silver metal</b>. Keep the wires and the glue away from the <b>small pin in the middle</b>, because it turns."),on:["mbig","mbcap","mbred","mbblk","mbdot","mbglue","iron2"],far:1,view:[104,80,2],lab:[],say:(t)=>{let[e,n]=Gr,i=[["Tab 1, left",e[0]-13,e[1],e[2]-1],["Tab 2, right",n[0]+13,n[1],n[2]-1]],s=t<1.4?"Logo side up, black end to you":t<3?"1. Capacitor 104 on the clear strap":t<4.6?"2. Red wire in tab 1":t<6.2?"3. Black wire in tab 2":t<9.6?"4. Solder both tabs, 2 seconds each":"5. Hot glue on both tabs";if(t<1.4)i.push(["This pin turns, keep it free",0,dt+4,22.5]);return[...i,[s,0,dt,32]]},play:{d:11.4,f:(t)=>{let e=(u,h,d=26)=>{ct[u].visible=t>h,an(ct[u],d*(1-qt(t,h,h+1.1)))};an(ct.mbig,30*(1-qt(t,0,0.9))),e("mbcap",1.4);for(let[u,h,d]of[["mbred",3,-1],["mbblk",4.6,1]])ct[u].visible=t>h,ct[u].position.set(d*30*(1-qt(t,h,h+1.1)),12*(1-qt(t,h,h+1.1)),0);let n=t<7.8?0:1,i=6.2+n*1.6,s=t-i,r=24*(1-qt(s,0,0.4))+24*qt(s,1.25,1.6),o=ct.iron2.children[0],[a,l,c]=Gr[n];ct.iron2.visible=t>6.2&&t<9.4,o.position.set(a+(n?1:-1)*r*0.5,l+0.6+r,c),$s(o,n?-0.8:0.8,-1,-0.25),bi("mbdot").forEach((u,h)=>{u.visible=t>6.2+h*1.6+0.9}),ct.mbglue.visible=t>9.6,bi("mbglue").forEach((u,h)=>{let d=qt(t,9.6+h*0.7,10.4+h*0.7);u.visible=d>0.01,u.scale.set(0.85*d,0.55*d,0.8*d)})}}},{h:"Connect the motors",t:Re(["Red is tab 1 and black is tab 2, like in step 7. Solder the other ends on the underside, in column <b>A</b> there. The names in the table are underside letters.","Front is the end of the car with the white lights.","Hot glue the 8 wires to the edge of the board."])+Qn(Pl)+On("If a wheel turns the wrong way later, we change it in the software. You do not have to solder again."),on:[...we,...ti(4),"motors","mcaps",...tn(Pl)],far:1,view:im,lab:sm,...Gi(Pl,{cap:[0,14,60]})},{h:"Plug in the drivers and switch on",t:Re(["Switch off. Push in the <b>ESP32</b> and <b>both drivers</b>. The gold part on each driver is closest to you, and PWMA is beside the ESP32.","Put the car on something, so the wheels hang free.","Batteries in, switch on. Hold a finger near the drivers for 10 seconds.","Measure on 20 V."])+Si([["5V row, GND row","4.8 to 5.2"],["3V3 row, GND row","3.2 to 3.4"]])+On("The motors do <b>not</b> turn yet. That is right, because there is no software on the ESP32.")+We("If a driver gets hot, switch off at once and check its direction."),on:[...we,...ti(4),"motors","mcaps",...tn(Pl),"esp","drv","led"],far:1,view:im,lab:sm,play:{d:4.4,f:(t)=>{an(ct.esp,22*(1-qt(t,0.3,1.4))),bi("drv").forEach((e,n)=>{e.position.y=12.5+22*(1-qt(t,1.2+n*0.6,2.3+n*0.6))}),ct.led.visible=t>3.5}}}],_s=["wl","wl2","ws2","ws"],Br=["rg2","rg","rs2","rs"],Mi=[...we,...ti(4)],Il=[170,124,22],Wy=[[Hr("L3"),Hr("F2"),"1.5 to 2.0V"]];Jt("cutrule",(t)=>{let e=H(t,new Ln(212,20),at(16777215,0.6,0,{map:gn(212,20,(n)=>{n.fillStyle="#ffc857",n.fillRect(0,0,212,20),n.fillStyle="#1a1230";for(let i=0;i<=200;i+=5)n.fillRect(6+i-0.2,0,0.4,i%10?3.4:6);for(let i=0;i<=20;i++)if(i%5==0||i%1==0)oe(n,String(i),6+i*10,i%5?10:11.4,i%5?4.4:7.4,"#1a1230")},8)}),0,dt+0.3,12);e.rotation.x=-Nt/2});var yu=(t)=>-4-t*7;Jt("cutw",(t)=>{for(let e=0;e<8;e++){let n=new me,i=at(e%2?7632010:Ol.red,0.45),s=(r,o,a,l)=>{let c=H(n,Wt(r,o,14),a,l,0,0);return c.rotation.z=Nt/2,c};if(n.position.set(0,dt+1.2,yu(e)),s(0.95,194,i,0),s(0.55,200,Rr,0),s(1,3,i,-98.5),s(1,3,i,98.5),!e)s(0.95,60,i,130);t.add(n)}});Jt("cutter",(t)=>{let e=new me;for(let n of[-1,1]){let i=new me;H(i,Ut(2,3,14,0.4),ve,0,0,5),H(i,Ut(4,5,34,1.6),at(14688300,0.5),n*1.5,0,28),i.name="arm",e.add(i)}t.add(e)});var Xy=se.length;se.push({hide:1,h:"",t:"",on:["cutrule","cutw","cutter"],far:1,view:[244,110,0],lab:[["0",-100,dt,27],["20 cm",100,dt,27]],say:(t)=>[[t<1.6?"1. Lay the red wire along a ruler":t<3?"2. Cut it at 20 cm":t<4.8?"3. Take 3 mm of plastic off both ends":t<7.6?"4. Make 4 red and 4 black wires":"Done: 4 red and 4 black, 20 cm each",0,dt,40]],play:{d:8.4,f:(t)=>{let e=bi("cutw"),n=e[0].children;e.forEach((r,o)=>{r.visible=!o||t>4.8+o*0.34,r.position.x=o?0:230*(1-qt(t,0,1.4)),r.position.z=yu(o)+(o?30*(1-qt(t,4.8+o*0.34,5.3+o*0.34)):0);for(let[a,l]of[[2,-1],[3,1]]){let c=o?1:qt(t,3.2,4.4);r.children[a].position.x=l*(98.5+c*14),r.children[a].visible=c<0.98}}),n[4].position.x=130+70*qt(t,2.6,3.4),n[4].visible=t<3.4;let i=ct.cutter.children[0],s=1-qt(t,2,2.4)+qt(t,2.8,3.2);ct.cutter.visible=t>1.5&&t<3.6,i.position.set(100,dt+3+26*(1-qt(t,1.5,2))+30*qt(t,3,3.6),yu(0)+1),i.children.forEach((r,o)=>{r.rotation.y=(o?1:-1)*(0.05+0.32*s)})}}});var Fn=[{h:"Resistors on the 4 lights",t:Re(["Each light has a <b>long leg</b> (plus) and a <b>short leg</b> (minus).","2 white lights: solder a <b>330 ohm</b> resistor to the <b>short</b> leg.","2 red lights: solder a <b>330 ohm</b> resistor to the <b>long</b> leg.","Put heat shrink over every leg."])+On("Measure one resistor on 2000 ohm. It shows about 330.")+We("Never connect a light without its resistor."),on:[...Mi,"white","redl","r330"],far:1,view:Il,lab:[["2 white, front",-50,6,74],["2 red, back",50,6,74]],play:{d:2.6,f:(t)=>{for(let e of["white","redl"])an(ct[e],40*(1-qt(t,e=="white"?0:0.3,e=="white"?0.9:1.2)));ct.r330.visible=t>1.2,an(ct.r330,25*(1-qt(t,1.2,2.2)))}}},{h:"Connect the white lights",t:Re(["Batteries out. Hole names are on the <b>top</b> side.","Join the 2 long legs with a wire, then go to hole <b>B4</b>, the 5V row.","Join the free ends of the 2 resistors, then go to hole <b>I5</b>.","Underneath, make a small solder bridge from this hole to the ESP32 leg beside it: <b>P5 to P6</b> in underside letters."])+Qn(_s)+On("White lights need 5V to shine well. Pin 18 switches them."),on:[...Mi,"white","redl","r330","bridges",...tn(_s)],far:1,view:Il,lab:[["2 white, front",-50,6,80]],...Gi(_s,{cap:[0,14,46]})},{h:"Connect the red lights",t:Re(["Join the 2 short legs with a wire, then go to hole <b>K2</b>, the GND row.","Join the free ends of the 2 resistors, then go to hole <b>J5</b>.","Underneath, bridge <b>O5 to O6</b> in underside letters."])+Qn(Br)+We("I5 and J5 are next to each other. Their bridges must not touch."),on:[...Mi,"white","redl","r330","bridges",...tn(_s),...tn(Br)],far:1,view:Il,lab:[["2 red, back",50,6,80]],...Gi(Br,{cap:[0,14,46]})},{h:"Add the battery check",t:Re(["2 resistors stand on the board, on the <b>top</b> side.","<b>33k</b>: from L4, the BAT row, to <b>L3</b>.","<b>10k</b>: from the same hole <b>L3</b> to L2, the GND row.","Underneath, one thin wire from the resistors to pin 34: <b>M3 to M16</b> in underside letters."])+On("Measure them before you solder: 33k shows about 33, and 10k shows about 10, on 200k.")+We("Do not swap them. The other way around, pin 34 gets more than 6V and breaks."),on:[...Mi,"rsense","w_n1"],lab:[["33k",Me(12)-7,13,Ce(15)],["10k",Me(12)+7,13,Ce(17)]],play:{d:3.2,f:(t)=>{ct.rsense.children.forEach((e,n)=>{e.position.y=26*(1-qt(t,0.2+n*0.9,1.4+n*0.9))}),ct.w_n1.visible=t>2.4}}},{h:"Test the battery check",t:Re(["ESP32 and drivers <b>out</b>. Batteries in, switch on.","Red tip on L3, black tip on the GND row, on 20 V."])+Si([["L3, GND row","1.5 to 2.0"]])+We("If it shows more than 3, switch off. The 2 resistors are swapped. Do not plug in the ESP32."),on:[...Mi,"rsense","w_n1","probes"],lab:[],...Ny(Wy,{cap:[0,24,Ce(4)]})},{h:"Test the 2 white lights",t:Re(["Switch off. ESP32 still out.","Push a short jumper wire between socket hole <b>I6</b> and socket hole <b>B6</b>, which is GND.","Switch on. Both <b>white</b> lights turn on. Switch off.","Take the jumper wire out. The red lights get their test later, with the software."])+We("Never leave this jumper wire in when you plug in the ESP32."),on:[...Mi,"white","redl","r330","bridges","glow",...tn(_s),...tn(Br)],far:1,view:Il,lab:[["I6 to B6",Me(5),14,Ce(13)]],play:{d:2.4,f:(t)=>{ct.glow.children.forEach((e,n)=>{e.visible=n<2&&t>1.2})}}},{h:"First charge",t:Re(["Switch <b>off</b>. Batteries in.","Plug your 5V 2A charger into the USB-C port of the <b>charging board</b>, not the ESP32.","One light on the charging board shows that it charges. The other one shows that it is full.","Your board is the 2A version, so a full charge takes about 3 hours. The board and the charger get warm.","Stay in the room for the first charge, and touch the batteries every 10 minutes."])+Si([["B+, B-, when full","8.3 to 8.4"],["BM, B-, when full","4.1 to 4.2"]])+We("Warm is fine. If a battery gets <b>hot</b>, pull out the charger. Never charge on a bed or near paper.")+On("All the wiring is done. The next part is the software and your Xbox controller."),on:[...we,"holder","cells","fuse","bms","switch","buck","charge","usb",...bn],far:1,view:ms,lab:[jn("Switch off",-46,56,14),jn("Charging board",-76,-72,4)],play:{d:2.4,f:(t)=>{ct.usb.position.set(-97.5-40*(1-qt(t,0.3,1.5)),dt+3.2,-56)}}}],Fo="Batteries, ESP32 and drivers <b>out</b>. Dial on <b>200 Ω</b>.",Cn=(t,e)=>t.findIndex((n)=>n.h.startsWith(e)),Je={2:[],3:[],4:[]},qe=(t,...e)=>[[t,"g","ok"],...e.map(([n,i,s])=>[n,"r","bad",i,s])],Lt=(t,e,n,i,s,r)=>({a:[t,e],b:[n,i],q:s,more:r}),om=(t,e)=>Do(`${t} and ${e} are joined. Do <b>not</b> put in the batteries. Look for solder or a loose wire between them, and send me a photo.`),am=["A minus number","First check the tips: red on the first name, black on the second. If they are right, a battery is the <b>wrong way around</b>. Take both batteries out now."],xm='<button class="fx" data-scene="dial">Show me: turn the dial to 20</button>',bm="The screen must show <b>2 digits after the dot</b>, like 3.30."+xm,vm='Switch off <b>now</b> and take both batteries out. Let everything cool, then take the ESP32 and both drivers out.<button class="fx" data-ck="list" data-v="hot">Find out where the high voltage comes from</button>',Tu=(t)=>[["3.20 to 3.40","g","ok"],["03.0 or 03.3, only 1 digit after the dot","r","bad","The dial is on <b>200</b>. That is not exact enough. Take the tips away, turn the dial to <b>20 DCV</b> and test again."+xm],["2.50 to 3.19","r","bad","A little low. Test <b>VIN</b> and <b>GND</b> now. It must show 4.8 to 5.2. Then switch off"+(t?", take both drivers out and test 3V3 again":"")+". Tell me the numbers."],...t?[["Above 3.40, or something gets hot","r","bad",vm]]:[],[t?"Below 2.50, like 0.50":"Below 2.50, like 0.50, or above 3.40","r","bad",`Is the switch on <b>I</b>? With the switch off, a small number like 0.5 is normal. If it was on: switch off at once. Take the ESP32${t?" and both drivers":""} out. Then find where the power stops.<button class="fx" data-ck="list" data-v="${t?"pstop":"vbat"}">Find where the power stops</button>`]];{let t=(i)=>Cn(Bn,"Measure "+i),e=Je[2],n=(i,s,r,o,a,l)=>e.push({k:i,n:s,g:r,step:t(o),s:t(o),set:a,items:l});n("tips","The multimeter itself",Nr,1,"Dial on <b>200 Ω</b>.",[Lt("Tip","red","Tip","touching each other",vi("The multimeter is not on 200 Ω, a wire is in the wrong hole, or its battery is empty.")),Lt("Tip","red","Tip","apart",Do("The 2 tips still touch each other. Take them apart."))]),n("holder","Battery and charging wires",Nr,2,Fo+" Fuse in.",[Lt("Gold","holder, red wire end","B+","blue board",vi("Check the <b>fuse</b> first: a 5A fuse is inside and the cap is screwed in fully.","batt")),Lt("Spring","holder, red wire end","B-","blue board",vi("Solder the <b>black</b> wire of the holder again on B-.")),Lt("Gold","holder, other end","BM","blue board",vi("Solder the <b>white</b> wire again on the gold contact and on BM.")),Lt("BAT","charging board","P+","blue board",vi("Solder the red wire again on BAT and on P+.")),Lt("GND","charging board","P-","blue board",vi("Solder the black wire again on GND and on P-."))]),n("switch","Switch and 5V module",Nr,3,Fo,[Lt("P+","blue board","IN+","5V module",vi("One of the wires, or the switch, has no contact.","plus"),"Switch <b>on</b>."),Lt("P+","blue board","IN+","5V module",Do("Press the other side of the switch and test again. Still a number? Then the 2 switch tabs touch each other."),"Switch <b>off</b>."),Lt("P-","blue board","IN-","5V module",vi("One of the black wires has no contact.","minus"))]),n("sbat","Battery side",yl,4,Fo+" Switch <b>off</b>. The number may jump first, so wait 2 seconds.",[["B+","B-"],["BM","B-"],["B+","BM"],["P+","P-"]].map(([i,s])=>Lt(i,"blue board",s,"blue board",om(i,s)))),n("sboard","Rows of the solder board",yl,5,Fo+" Turn the board over, X at the USB end. Wait 2 seconds each time.",[["K4","BAT","K2","GND"],["D4","5V","D2","GND"],["J4","BAT","F4","5V"],["E10","3V3","E2","GND"],["L4","BAT","H10","3V3"],["C4","5V","C10","3V3"]].map(([i,s,r,o])=>Lt(Ge(i),s+" row",Ge(r),o+" row",om(`The ${s} row`,`the ${o} row`)))),n("vbat","Batteries",yi,6,"Only when every no-touch check was good. ESP32 and drivers <b>out</b>, switch <b>off</b>. Dial on <b>20 DCV</b>, then put in the batteries. The 2 tips must never touch each other.",[Lt("B+","blue board","B-","blue board",qe("6.4 to 8.4",["Lower than 6.4, or 0","A battery is empty, or it does not touch its contacts. Do not plug in the charger.","cell"],am)),Lt("BM","blue board","B-","blue board",qe("3.2 to 4.2",["Lower than 3.2, or 0","The battery between B- and BM is empty, or it does not touch its contacts. Do not plug in the charger.","cell"],am)),Lt("P+","blue board","P-","blue board",qe("6.4 to 8.4",["Lower, like 2.5","If B+ and BM were good, the blue board is asleep. The charger wakes it up.","wake"]))]),n("v5","5V module",yi,7,"ESP32 and drivers <b>out</b>. Dial on <b>20 DCV</b>. Switch <b>on</b>.",[Lt("IN+","5V module","IN-","5V module",qe("6.4 to 8.4",["0, or much lower","Press the other side of the switch and test again. Still 0? Then a wire between P+ and IN+ has no contact. Take the batteries out first.","plus"],["A minus number","First check the tips. If they are right, IN+ and IN- are swapped. Switch off and tell me."])),Lt("OUT+","5V module","OUT-","5V module",qe("4.8 to 5.2",["Above 5.2","Switch off now. Do <b>not</b> plug in the ESP32. Tell me the number."],["Lower than 4.8, or 0","Switch off. IN and OUT may be swapped: read the names on the back of the module again. If they are right, tell me the number."]))]),n("vesp","ESP32 with battery power",yi,8,"Switch off, push in the ESP32, <b>no USB cable</b>, then switch <b>on</b>. Dial on <b>20 DCV</b>.",[Lt("3V3","ESP32, front row","GND","ESP32, back row",Tu(0),bm),Lt("VIN","ESP32, back row","GND","ESP32, front row",qe("4.8 to 5.2",["Something else","Switch off and take the ESP32 out. Measure OUT+ and OUT- of the 5V module again."]))])}{let t=Je[3],e=[...we,...ti(4)],n=Cn(se,"Check all"),i=Cn(se,"Connect the motors"),s=Cn(se,"Plug in");for(let r of su)t.push(Ur(r,n,se.length,3)),se.push(Lr(r,e));Jt("mstub",(r)=>ki.motors.forEach(([,o,,a])=>[o,a].forEach((l,c)=>{let[u,h,d]=kn(l,-2.6);H(r,new Jn(new Zn([[u,h,d],[u+5,h-2.4,d],[u+12,h-1,d*1.12],[u+34,h+3,d*1.5]].map(kr)),30,0.85,8),at(Ol[c?"black":"red"],0.45)),H(r,new zn(1.1,12,8),Un,u,h,d)}))),t.push({k:"mtab",n:"Each motor alone",g:Sl,step:Cn(se,"Prepare"),s:se.length,set:"Motor on the table, not connected to the board. Dial on <b>200 Ω</b>. The white shaft must stand still.",items:["Motor 1","Motor 2","Motor 3","Motor 4"].map((r)=>Lt("Tab 1",r+", red","Tab 2",r+", black",[["A number, 01.0 to 40.0","g","ok"],["Only a 1","r","bad","Turn the white shaft a little and test again. Still a 1? Solder the tab again. If it stays 1, the motor is bad."],["Below 01.0, like the tips together","r","bad","The 2 tabs are joined. A leg of the capacitor touches the silver metal or the other leg, or solder runs between the tabs. This can break the driver."]]))}),se.push({hide:1,h:"",t:"",on:["mbig","mbcap","mbred","mbblk","mbdot","dmm"],far:1,view:[134,92,9,-30],lab:[],..._e([1,2,3,4].map((r)=>[...Gr.map(([o,a,l])=>[o,a+1,l]),"05.2",!0,["mbred","mbblk"],`motor ${r}, tab 1 and tab 2`,"01.0 to 40.0"]),{plain:1,spot:[-72,-9,12],scale:0.54,size:0.9,cap:[2,-9,38],good:[2,-9,46],rest:[[-46,-4,20],[-46,-4,28]],before:()=>{for(let r of["mbig","mbcap","mbred","mbblk"])ct[r].position.set(0,0,0);bi("mbdot").forEach((r)=>{r.visible=!0})}})}),t.push({...Ur(fl,i,se.length,0,Fo+" Turn the board over. The wheels must stand still."),items:fl.p.map(([r,o,a,l])=>Lt(Ge(r),o,Ge(a),l,[["A number, 01.0 to 40.0","g","ok"],["Only a 1","r","bad",`Turn this wheel a little and test again. Still a 1? A wire is loose at <b>${Ge(r)}</b>, at <b>${Ge(a)}</b>, or on the motor tabs. Solder it again.`],["Below 01.0, like the tips together","r","bad",`<b>${Ge(r)}</b> and <b>${Ge(a)}</b> touch each other, or the 2 motor tabs do. Look for solder or a loose strand. This can break the driver.`]]))}),se.push(Lr(fl,[...e,"mstub"],{read:"05.2",good:"01.0 to 40.0"})),t.push(Ur(ru,i,se.length)),se.push(Lr(ru,[...e,"mstub"])),t.push({k:"von",n:"Everything plugged in",g:yi,step:s,s:se.length,set:"ESP32 and both drivers in, wheels in the air, <b>no USB cable</b>. Dial on <b>20 DCV</b>. Press <b>I</b> on the switch: I is on, O is off.",items:[Lt("3V3","ESP32, front row","GND","ESP32, back row",Tu(1),bm),Lt("VIN","ESP32, back row","GND","ESP32, front row",qe("4.8 to 5.2",["Something else","Switch off at once. Take both drivers out and measure again. Tell me both numbers."]))]}),se.push({hide:1,h:"",t:"",on:[...e,...Ze,...bn,"cells","esp","drv","led","press","dmm"],far:1,view:[164,96,6,-20],lab:[],..._e([[Xe(0,Oe),Xe(1,sn),"3.30",!0,[],"3V3 and GND","3.2 to 3.4 V"],[Xe(0,sn),Xe(1,Oe),"5.02",!0,[],"VIN and GND","4.8 to 5.2 V"]],{to:Ne,plain:1,spot:[-74,-9,2],size:1,cap:[0,14,-45],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],lead:3,before:(r)=>{an(ct.esp,0),bi("drv").forEach((o)=>an(o,12.5)),ct.led.visible=r>1.6,Wn(r>1.4),Wr(r,0.4,1.3)}})})}var ym={};for(let[t,e,n]of[[2,Bn,0],[3,se,1]]){ym[t]=e.length;let i=Xe(0,Oe),s=Xe(1,sn);e.push({hide:1,h:"",t:"",on:[...we,...n?ti(4):[],...Ze,...bn,"cells","esp",...n?["drv"]:[],"led","dmm"],far:1,view:[164,96,6,-20],lab:[],..._e([[i,s,"03.0",!1,[],"1. Dial on 200: 1 digit after the dot, not exact","",!1,Ne+1],[i,s,"3.30",!0,[],"2. Dial on 20: 2 digits after the dot","3.20 to 3.40 V"],[Xe(0,sn),Xe(1,Oe),"5.02",!0,[],"3. Then VIN and GND","4.80 to 5.20 V"]],{from:Ne+1,to:Ne,plain:1,spot:[-74,-9,2],size:1,cap:[0,14,-45],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],before:()=>{if(an(ct.esp,0),n)bi("drv").forEach((r)=>an(r,12.5));ct.led.visible=!0,Wn(!0)}})})}{let t=[[-45.4,dt+10,16],[-112.8,dt+10,16]],e=[[-114.6,dt+10,48],[-47.2,dt+10,48]],n=[["3.0 to 4.2","g","ok"],["2.5 to 3.0","r","bad","Nearly empty. Do not use the charger yet. Tell me the number."],["Below 2.5, or about 0","r","bad","First press both tips harder on clean metal and test again. The same? This battery is finished. Do <b>not</b> charge it and do not use it again. Buy 2 new ones of the same kind."],["A minus number","r","bad","Your 2 tips are swapped. Red goes on the small bump, black on the flat end. Swap them and test again."]],i=Cn(Bn,"Measure 6");Je[2].push({k:"alone",all:1,n:"One battery alone",g:yi,step:i,s:Bn.length,set:"Switch <b>off</b>, charger out. Take <b>both</b> batteries out and lay them on the table, away from metal. Dial on <b>20 DCV</b>.",end:'<div class="box ok"><b>Both batteries are good</b>Then the break is in the holder, the fuse or a wire. Put both batteries back, opposite ways, flat end on the spring.</div><button class="big" data-ck="list" data-v="walk">Find the bad contact</button>',items:[{...Lt("+ end","the small bump","- end","the flat side",n,"Take the battery with its + end <b>beside the red wire</b>. Hold it at the plastic. Never let one tip touch both ends."),nm:"Battery beside the red wire"},{...Lt("+ end","the small bump","- end","the flat side",n,"Now the other battery. Its + end was beside the white wire."),nm:"The other battery"}]}),Bn.push({hide:1,h:"",t:"",on:["holder","cells","dmm"],far:1,view:[172,156,6,-112],lab:[["Red wire side",-92,4,-52],["White wire side",-186,4,-4]],zoom:(s)=>{if(s<3.2)return[];let[r,o]=s<3.2+Pe?t:e;return[{p:r,w:30,q:"Red: the bump",c:"rd"},{p:o,w:30,q:"Black: flat end"}]},..._e([[...t,"3.80",!0,[],"Battery beside the red wire","3.0 to 4.2 V"],[...e,"3.80",!0,[],"The other battery","3.0 to 4.2 V"]],{plain:1,from:ln,to:Ne,lead:3.2,rest:bs,cap:[-80,10,64],good:[-80,10,74],before:(s)=>Xr((r)=>qt(s,0.5+r*0.9,1.8+r*0.9))})})}{let t=ee("bms",Xt,"bm"),n=(r,o)=>qe("6.4 to 8.4",["About 3.5, or much lower",r,o],["A minus number","Check your tips: black on B-, red on this place. The same? A battery is the <b>wrong way around</b>. Take both out now."]);Je[2].push({k:"walk",all:1,n:"Batteries good, B+ too low",g:yi,step:Cn(Bn,"Measure 6"),s:Bn.length,set:"Switch <b>off</b>, charger out. Both batteries <b>in</b>, opposite ways, flat end on the spring. Dial on <b>20 DCV</b>. The black tip stays on <b>B-</b> all the time.",end:'<div class="box ok"><b>The path from the batteries to the blue board is good</b>Now measure P+ and P-. If they are low, wake up the blue board.</div><button class="big" data-ck="list" data-v="vbat">Measure the blue board</button>',items:[{...Lt("BM","blue board, white wire","B-","blue board, black wire",qe("3.2 to 4.2",["Lower, or 0","Take the batteries out before you repair. The battery beside the white wire has no contact. Clean its gold contact and its spring, pull the spring out a little, and push the battery in fully. Then check the white wire and the black wire."])),nm:"1. BM"},{...Lt("Gold","holder, contact with the red wire","B-","blue board",n("Take the batteries out before you repair. The battery beside the red wire has no contact. Clean its gold contact and the <b>spring at its other end</b>, pull the spring out a little, and push the battery in fully. If that does not help, the thin wire that joins the 2 slots inside the holder is broken."),"The red tip touches only this gold contact, not the black wire beside it."),nm:"2. Gold contact, red wire"},{...Lt("End tab","fuse holder, wire from the batteries","B-","blue board",n("Take the batteries out before you repair. The red wire from the holder to the fuse has no contact. Solder both ends again."),"Slide the heat shrink back a little, so the tip reaches the metal."),nm:"3. Fuse holder, end tab"},{...Lt("Side tab","fuse holder, wire to B+","B-","blue board",n("Take the batteries out before you repair. "+"The <b>fuse</b> is blown, missing, or its cap is loose. Unscrew the cap, take the fuse out and measure it alone on <b>200 Ω</b>: 00.0 to 03.0 is good, only a 1 means blown. Use only a new <b>5A</b> fuse. Never put a wire in its place.")),nm:"4. Fuse holder, side tab"},{...Lt("B+","blue board","B-","blue board",n("Take the batteries out before you repair. The red wire from the fuse to B+ has no contact. Solder both ends again.")),nm:"5. B+"}]});let i=[ee("bms",Xt,"mid"),wi.gold,Ul.end,Ul.side,ee("bms",Xt,"bp")],s=["BM","Gold contact, red wire","Fuse, end tab","Fuse, side tab","B+"];Bn.push({hide:1,h:"",t:"",on:["holder","cells","fuse","bms",...tn(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],zoom:(r)=>{let o=Math.max(0,Math.min(4,Math.floor((r-2.6)/Pe)));return r<2.6?[]:[{p:i[o],w:34,q:`Red tip: ${s[o]}`,c:"rd"}]},..._e(i.map((r,o)=>[r,t,o?"7.10":"3.55",!0,[[],["w_mid"],["w_hp"],[],["w_fb"]][o],`${o+1} of 5: ${s[o]}`,o?"6.4 to 8.4 V":"3.2 to 4.2 V"]),{plain:1,from:ln,to:Ne,lead:2.6,rest:bs,cap:[-70,10,58],good:[-70,10,68],before:(r)=>{ct.cells.position.y=40*(1-qt(r,0.3,1.5))}})})}{let t=ee("bms",Xt,"bm"),e=ee("bms",Xt,"mid"),n=[-184.2,dt+14.4,-26],i=[-117.4,dt+18,-26];Je[2].push({k:"ends",all:1,n:"Which battery end does not touch",g:yi,step:Cn(Bn,"Measure 6"),s:Bn.length,set:"Switch <b>off</b>, charger out, both batteries <b>in</b>. Dial on <b>20 DCV</b>. This is about the battery with its <b>+ end at the white wire</b>.",end:'<div class="box ok"><b>Both ends work when you press them</b>Then the contacts are too loose. Pull the spring out a little, clean both contacts, and measure BM and B- again.</div><button class="big" data-ck="list" data-v="walk">Measure BM and B- again</button>',items:[{...Lt("+ end","the middle of this battery, not its rim","B-","blue board",qe("3.0 to 4.2",["About 0","The <b>flat end</b> does not touch its spring. Take both batteries out first. Pull the spring out a little, wipe it and the flat end clean, and push the battery in fully."]),"Touch only the <b>middle</b> of the + end. The rim around it is minus, so touching both makes a short circuit."),nm:"Is the flat end on the spring?"},{...Lt("BM","blue board, white wire","- end","the flat side of this battery",qe("3.0 to 4.2",["About 0","The <b>+ end</b> does not touch its gold contact. Take both batteries out first. Look at the + end. If it is flat, without a bump, it may not reach the gold contact. Bend the gold contact out a little and clean it. Do not put loose metal in between."])),nm:"Is the + end on the gold contact?"}]}),Bn.push({hide:1,h:"",t:"",on:["holder","cells","fuse","bms",...tn(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],zoom:(r)=>r<1.5?[]:r<1.5+Pe?[{p:n,w:30,q:"Red: + middle",c:"rd"},{p:t,w:26,q:"Black: B-"}]:[{p:e,w:26,q:"Red: BM",c:"rd"},{p:i,w:30,q:"Black: flat end"}],..._e([[n,t,"3.55",!0,[],"1 of 2: + end and B-","3.0 to 4.2 V"],[e,i,"3.55",!0,[],"2 of 2: BM and flat end","3.0 to 4.2 V"]],{plain:1,to:Ne,size:1,halo:0.8,rest:bs,cap:[-70,10,58],good:[-70,10,68]})})}{let t=Cn(se,"Plug in"),e=ee("bms",Xt,"pp"),n=ee("bms",Xt,"pm");Je[3].push({k:"pstop",all:1,n:"Find where the power stops",g:yi,step:t,s:se.length,end:'<div class="box ok"><b>The 5V module gives 5 volts</b>Now test the empty VIN hole again. Still about 0? Then the wire from the 5V row to the VIN hole, or your test wire in the hole, has no contact.</div><button class="big" data-ck="list" data-v="empty">Test the empty holes again</button>',set:"Switch <b>off</b> first. ESP32 and both drivers <b>out</b>. Batteries in. Dial on <b>20 DCV</b>, and the screen shows 2 digits after the dot.",items:[Lt("P+","blue board","P-","blue board",qe("6.4 to 8.4",["Lower, like 2.5 or 0.5",'The blue board is asleep, so no power comes out. Wake it up with the charger, then test this place again.<a class="fx" href="../power/#fix-wake">Show me: wake up the blue board</a>']),"Switch stays <b>off</b>. After a short circuit the blue board often switches itself off, and then this number is low."),Lt("IN+","5V module","IN-","5V module",qe("6.4 to 8.4",["Lower, or 0",'Press the other side of the switch and test again. Still low? Switch off and take the batteries out. A wire between P+ and IN+, or between P- and IN-, has no contact.<a class="fx" href="../power/#fix-plus">Show me: test this wire</a>'],["A minus number","Switch off and take the batteries out. IN+ and IN- are swapped. Tell me."]),"Now press <b>I</b> on the switch. I is on, O is off."),Lt("OUT+","5V module","OUT-","5V module",qe("4.8 to 5.2",["Above 5.2",vm],["Lower than 4.8, or 0","Switch off and take the batteries out. IN and OUT may be swapped, or the 5V row touches the GND row. Send me a photo of the back of the module."]),"Switch stays <b>on</b>.")]}),se.push({hide:1,h:"",t:"",on:[...we,...ti(4),...Ze,...bn,"cells","press","dmm"],far:1,view:Bo,lab:[],..._e([[e,n,"7.60",!0,[],"P+ and P-, switch off","6.4 to 8.4 V"],[ye.ip,ye.im,"7.60",!0,[],"IN+ and IN-, switch on","6.4 to 8.4 V"],[ye.op,ye.om,"5.02",!0,[],"OUT+ and OUT-","4.8 to 5.2 V"]],{from:ln,to:Ne,before:(s)=>{let r=s-An;Wn(r>Pe+0.6),Wr(r,Pe+0.02,Pe+0.55)}})})}{let t=Cn(se,"Plug in"),e=ee("bms",Xt,"pp"),n=[14,-13,-66],i=(h)=>h.map((d,p)=>d+n[p]),s=(h,d)=>{let[p,,_]=Xe(h,d);return[p,9,_]},l=(h)=>[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad",h]],c={k:"hot",all:1,n:"Too hot, or too many volts",g:"After a hot ESP32",step:t,s:se.length,set:"Batteries, ESP32 and both drivers <b>out</b>. No USB cable. Dial on <b>200 Ω</b>.",end:'<div class="box ok"><b>The power side is good</b>Do not plug the ESP32 in yet. Tell me, and send me a photo of how it sat on the board.</div>',items:[Lt("P+","blue board","IN+","5V module, name on its back",[["00.0 to 03.0","g","ok"],["Only a 1","r","bad","Press the other side of the switch and test again. Still a 1? Then the module may be <b>backwards</b>: battery power goes into OUT. Do <b>not</b> put in the batteries. Send me a photo of both sides of the 5V module and of the underside of the board."]],"Press <b>I</b> on the switch, and leave it on for the next tests. Read the names on the <b>back</b> of the 5V module."),Lt("P+","blue board","OUT+","5V module, name on its back",l("Battery power goes straight to the 5V side. The module is backwards, or the BAT row touches the 5V row. Do <b>not</b> put in the batteries. Send me a photo of both sides of the 5V module and of the underside of the board."),"Wait 5 seconds, until the number stops."),Lt("P+","blue board","3V3 hole","front socket, USB end",l('Battery power touches the 3V3 row. This breaks an ESP32. Do <b>not</b> put in the batteries. There are only a few places where these two are close together.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>'),"Push a short wire into the first socket hole of the front row, at the USB end. Touch that wire."),Lt("OUT+","5V module","3V3 hole","front socket, USB end",l("The 5V row touches the 3V3 row. This breaks an ESP32. Do <b>not</b> put in the batteries. Send me a photo of both sides of the 5V module and of the underside of the board."),"The same wire in the same hole."),Lt("3V3","ESP32, lying on the table","GND","ESP32, other row",l("This ESP32 has a short circuit inside. Do not use it again, also not with USB. You need a new one."),"The ESP32 is cold and lies alone on the table."),Lt("OUT+","5V module","OUT-","5V module",qe("4.8 to 5.2",["Above 5.2","Switch off and take the batteries out. The 5V module is broken or not a 5V one. Do not use it. You need a new one."],["Lower than 4.8, or 0","Switch off and take the batteries out. Tell me the number."]),"Only when all 5 tests before were good. ESP32 and drivers stay <b>out</b>. Dial on <b>20 DCV</b>, batteries in, switch on.")]};Je[3].splice(Je[3].findIndex((h)=>h.k=="von"),0,c);let u=Je[3].splice(Je[3].findIndex((h)=>h.k=="pstop"),1)[0];Je[3].splice(Je[3].findIndex((h)=>h.k=="von"),0,u),se.push({hide:1,h:"",t:"",on:[...we,...ti(4),...Ze,...bn,"cells","esp","led","press","dmm"],far:1,view:Bo,lab:[],..._e([[e,ye.ip,"00.6",!0,[],"P+ and IN+, switch on","00.0 to 03.0",!1,ln],[e,ye.op,"1",!0,[],"P+ and OUT+ must not touch","",!1,ln],[e,s(0,Oe),"1",!0,[],"P+ and 3V3 must not touch","",!1,ln],[ye.op,s(0,Oe),"1",!0,[],"OUT+ and 3V3 must not touch","",!1,ln],[i(Xe(0,Oe)),i(Xe(1,sn)),"1",!0,[],"ESP32 alone: 3V3 and GND must not touch","",!1,ln],[ye.op,ye.om,"5.02",!0,[],"Batteries in: OUT+ and OUT-","4.8 to 5.2 V"]].map((h)=>{if(h[6]==="")h[6]="only a 1, or above 50";return h}),{from:ln,to:Ne,lead:3,before:(h)=>{let d=h-3,p=d>Pe*5-0.05,_=qt(h,0.2,1.2);Wn(h>2.4),Wr(h,1.3,2.3),ct.cells.visible=p,an(ct.cells,p?40*(1-qt(d,Pe*5,Pe*5+0.8)):0),ct.led.visible=!1,ct.esp.position.set(n[0]*_,n[1]*_+26*Math.sin(_*Nt),n[2]*_)}})})}var Sm=0;{let t=Cn(se,"Plug in"),e=[...we,...ti(4)],s=["Place 1","Place 2"],r=cn("X12"),o=cn("X11"),a=cn("X3"),l=cn("X2"),c=(b,m)=>b.map((g,w)=>(g+m[w])/2),u=(b,m)=>[[`A clean gap, thick red wire on ${m}`,"g","ok"],["Solder or a thin strand joins them","r","bad",'This is the short circuit. Heat the solder and pull the clean tip out through the gap.<button class="fx" data-scene="fix33">Show me: take the solder away</button>'],[`The thick red wire is on ${b}`,"r","bad",`Wrong place: ${b} is the 3.3V pin. Take the thick red wire off ${b} and solder it on <b>${m}</b>.`]],h={k:"b33",all:1,n:"P+ touches 3V3",g:"After a hot ESP32",step:t,s:se.length,set:"Batteries, ESP32 and both drivers <b>out</b>. Turn the board over, letter X at the USB end. Use a bright light and your phone camera to zoom in.",end:'<div class="box ok"><b>The short circuit is gone</b>Now do the tests for a hot ESP32 again, from the first one.</div><button class="big" data-ck="list" data-v="hot">Continue the hot ESP32 tests</button><button class="fx" data-ck="list" data-v="rboard">Or check everything for a new ESP32</button>',items:[{...Lt("A12","Driver 1, VCC, thin orange wire","A11","Driver 1, VM, thick red wire",u("A12","A11")),ask:"What do you see on your board?",lab:s},{...Lt("A3","Driver 2, VCC, thin orange wire","A2","Driver 2, VM, thick red wire",u("A3","A2")),ask:"What do you see on your board?",lab:s},{...Lt("Red","the 2 thick wires to A11 and A2","Orange","the thin wires on G8, G2 and A3",[["The plastic is whole everywhere","g","ok"],["Plastic is melted, or bare metal touches","r","bad","Move the wires apart. Put heat shrink or tape on the bare part, or change that wire."]]),ask:"What do you see on your board?",lab:["Wire 1","Wire 2"]},Lt("L4","BAT row","T10","3V3 row",[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad","Still joined. Do <b>not</b> put in the batteries. Send me a close photo of this side of the board, near A2 to A12 and G2 to G17."]],"Dial on <b>200 Ω</b>. Wait 5 seconds. Before the repair it was about 2.3.")]};h.items[3].a[1]+=", the bare wire",h.items[3].b[1]+=", the bare wire";let d=(b,m)=>{let g=ct.blob.children[0],w=c(b,m);g.position.set(w[0],-2.9,w[2]),g.rotation.y=0};Je[3].splice(Je[3].findIndex((b)=>b.k=="pstop"),0,h);let p=(b)=>Math.max(0,Math.min(3,Math.floor((b-An)/Pe)));se.push({hide:1,h:"",t:"",on:[...e,"dmm","blob"],flip:1,far:1,view:[134,92,5,-20],lab:[],zoom:(b)=>[[{p:c(r,o),w:24,q:"Driver 1: like this?",marks:[["A12",-1,...r],["A11",1,...o]]}],[{p:c(a,l),w:24,q:"Driver 2: like this?",marks:[["A3",-1,...a],["A2",1,...l]]}],[{p:cn("R8"),w:26,q:"Crossing at G8"},{p:cn("R3"),w:26,q:"Crossing at G3"}],[]][p(b)],..._e([[r,o,"",!0,[],"Look between A12 and A11","",!0],[a,l,"",!0,[],"Look between A3 and A2","",!0],[cn("R8"),cn("R3"),"",!0,[],"Look where red crosses orange","",!0],[cn("M4"),cn("E10"),"1",!1,[],"L4 and T10, not connected","only a 1, or above 50"]],{plain:1,sg:-1,spot:[-64,22,-12],scale:0.54,size:0.9,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-42,19,-10],[-42,19,-18]],before:(b)=>{let m=p(b);if(ct.dmm.visible=m==3,ct.blob.visible=m<2&&Math.sin(b*5)>-0.5,m<2)m?d(a,l):d(r,o)}})}),Sm=se.length;let _=c(r,o);se.push({hide:1,h:"",t:"",on:[...e,"blob","iron2"],flip:1,far:1,view:[134,92,5,-10],lab:[],zoom:()=>[{p:_,w:26,q:"A12 and A11, seen close",marks:[["A12",-1,...r],["A11",1,...o]]}],say:(b)=>[[b<1.6?"1. Batteries out. Wipe the hot tip clean":b<3.6?"2. Touch the extra solder for 2 seconds":b<5.4?"3. Pull the tip out through the gap":b<6.6?"4. Some solder left? Wipe the tip, do it again":"Done: a clean gap between A12 and A11",14,-4,-37]],play:{d:7.4,f:(b)=>{let m=ct.iron2.children[0],g=ct.blob.children[0],w=qt(b,3.6,5.2),M=26*(1-qt(b,0.8,1.8));d(r,o),ct.iron2.visible=b<6.2,m.position.set(_[0]+w*16,-3.2-M-w*5-20*qt(b,5.2,6.2),_[2]),$s(m,-0.6,1,0);let S=1-qt(b,3.7,4.7);if(ct.blob.visible=S>0.03,g.scale.set(0.9*S,0.7*S,1.7*S),b<0.01||b>=7.39)g.scale.set(0.9,0.7,1.7)}}})}{let t=Cn(se,"Plug in"),e=(r,o=0.9)=>{let[a,,l]=kn(r,0);return[a,o,l]},n=[["Driver 1","X11","X12","X13"],["Driver 2","X2","X3","X4"]],i=(r,o,a)=>[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad",`<b>${r} has a short circuit inside</b>, between ${o} and ${a}. Do not use it again. You need a new one.`]],s=[["VM","VCC",1,2],["VCC","GND",2,3],["VM","GND",1,3]];Je[3].splice(Je[3].findIndex((r)=>r.k=="pstop"),0,{k:"drv1",n:"2. Each red driver alone",g:"Ready for the new ESP32",step:t,s:se.length,set:"Take both drivers <b>out</b> of the board and lay them on the table. Use the end pins: VM, VCC and GND are side by side. Dial on <b>200 Ω</b>.",end:'<div class="box ok"><b>No short circuit in the drivers</b>If your board still has a short, it is on the solder side.</div><button class="big" data-ck="list" data-v="empty">Next: 3. What the new ESP32 will get</button><button class="fx" data-ck="list" data-v="b33">The board still has a short: find it</button>',items:n.flatMap((r)=>s.map(([o,a])=>({...Lt(o,r[0],a,r[0],i(r[0],o,a)),nm:`${r[0]}: ${o} and ${a}`})))}),se.push({hide:1,h:"",t:"",on:["drv","dmm"],far:1,view:[140,100,-4,4],zoom:(r)=>{let o=Math.max(0,Math.min(5,Math.floor((r-An)/Pe))),a=n[Math.floor(o/3)],[l,c,u,h]=s[o%3],d=e(a[u]),p=e(a[h]);return[{p:d.map((_,b)=>(_+p[b])/2-(b?0:3)),w:19,q:`${a[0]}: ${l} and ${c}`}]},lab:[["Driver 1",Me(20.5),-4,Ce(0)-3],["Driver 2",Me(20.5),-4,Ce(18)+3]],..._e(n.flatMap((r)=>s.map(([o,a,l,c])=>[e(r[l]),e(r[c]),"1",!0,[],`${r[0]}: ${o} and ${a}`,"only a 1, or above 50"])),{spot:[-34,-9,2],scale:0.62,size:0.8,halo:0.5,plain:1,lean:[zi(-0.95,-1,-0.2),zi(-0.95,-1,0.5)],cap:[26,-6,40],good:[20,-6,49],rest:[[4,-6,14],[4,-6,22]],before:()=>bi("drv").forEach((r)=>an(r,0))})})}{let e=Cn(se,"Plug in"),n=[...we,...ti(4)],i=(M,S)=>{let[E,,T]=Xe(M,S);return[E,9,T]},s=[14,-13,-66],r=(M)=>M.map((S,E)=>S+s[E]),l=(M,S,E)=>`<div class="box ok"><b>${M}</b></div><button class="big" data-ck="list" data-v="${S}">Next: ${E}</button>`,c={k:"rboard",n:"1. No short on the board",p:[["M4","BAT row, row 4","E10","3V3 row, row 10",[]],["M4","BAT row, row 4","C4","5V row, row 4",[]],["M4","BAT row, row 4","H2","GND row, row 2",[]],["C4","5V row, row 4","H2","GND row, row 2",[]],["E10","3V3 row, row 10","H2","GND row, row 2",[]],["C4","5V row, row 4","E10","3V3 row, row 10",[]],["X12","Driver 1, VCC","X11","Driver 1, VM",[]],["X13","Driver 1, GND","X12","Driver 1, VCC",[]],["X3","Driver 2, VCC","X2","Driver 2, VM",[]],["X4","Driver 2, GND","X3","Driver 2, VCC",[]]]},u={...Ur(c,e,se.length,3,vl+" Turn the board over, X at the USB end. Do the solder repair first. Wait 5 seconds at each place, until the number stops."),g:"Ready for the new ESP32",end:l("The solder board has no short","drv1","2. Each red driver alone")};u.items[0].q[1][3]='Battery power still touches 3V3. Do <b>not</b> put in the batteries.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>',se.push(Lr(c,n));let h=(M,S)=>[[`0.00 to ${M}`,"g","ok"],[`Above ${M}`,"r","bad","Switch off and take the batteries out <b>now</b>. "+S]],d="Red: push one short wire into the hole and touch it. Black: the same with a second wire in a GND hole. The 2 wires must never touch each other.",p={k:"empty",all:1,n:"3. What the new ESP32 will get",g:"Ready for the new ESP32",step:e,s:se.length,set:"Only when lists 1 and 2 are all good. ESP32 and drivers <b>out</b>. Dial on <b>20 DCV</b>, batteries in, press <b>I</b>.",end:l("The sockets are safe for a new ESP32","newesp","4. Put in the new ESP32"),items:[{...Lt("VIN hole","back socket, 1st hole at the USB end","GND hole","front socket, 2nd hole",qe("4.80 to 5.20",["Above 5.20","Switch off and take the batteries out <b>now</b>. The 5V module gives too much. It would break the new ESP32 too. Tell me the number."],["Lower, or 0",'Is the switch on <b>I</b>? If yes, find where the power stops.<button class="fx" data-ck="list" data-v="pstop">Find where the power stops</button>']),d),nm:"VIN hole: 5 volts"},{...Lt("3V3 hole","front socket, 1st hole at the USB end","OUT-","5V module",h("0.20",'Power still reaches the 3V3 line. This is what broke the old ESP32.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>'),"Black tip on <b>OUT-</b> of the 5V module, and it stays there for all the next tests. This hole must be <b>empty</b> of power. The new ESP32 makes the 3.3 V itself."),nm:"3V3 hole: no power"},{...Lt("Front row","every other hole, one after the other","OUT-","5V module",h("0.20","Power reaches a signal pin. Tell me which hole, counted from the USB end."),"Move only the red wire, from hole 3 to hole 15."),nm:"Front row: no power"},{...Lt("Back row","every other hole, one after the other","OUT-","5V module",h("0.20","Power reaches a signal pin. Tell me which hole, counted from the USB end."),"Move only the red wire, from hole 3 to hole 15."),nm:"Back row: no power"},{...Lt("3V3 hole","front socket, 1st hole at the USB end","OUT-","5V module",h("0.50","A driver lets battery power through to 3V3. Take both drivers out, then test with one driver at a time. Tell me which one is bad."),"Switch <b>off</b>. Push in both red drivers, the ESP32 stays <b>out</b>. Wheels in the air. Switch <b>on</b>. A driver gets hot? Switch off."),nm:"Drivers in, 3V3 hole: no power"},{...Lt("Both rows","every other hole, not VIN","OUT-","5V module",h("0.50","A driver lets power through to a signal pin. Tell me which hole, counted from the USB end."),"Drivers still in. Test each hole of the front row, then of the back row, but not VIN. Then switch off."),nm:"Drivers in, all holes: no power"}]};se.push({hide:1,h:"",t:"",on:[...n,...Ze,...bn,"cells","drv","press","dmm"],far:1,view:[164,96,6,-20],lab:[],zoom:(M)=>{let S=Math.max(0,Math.min(5,Math.floor((M-3)/Pe))),E=S==0||S==3?sn:Oe;return[{p:i(S==2||S==3||S==5?7:1,E),w:S==2||S==3||S==5?46:20,q:["Back: VIN hole","Front: 3V3 hole","Front: holes 3 to 15","Back: holes 3 to 15","Front: 3V3 hole","Front, then back"][S]}]},..._e([[i(0,sn),i(1,Oe),"5.02",!0,[],"VIN hole and GND","4.80 to 5.20 V"],[i(0,Oe),ye.om,"0.00",!0,[],"3V3 hole must have no power","0.00 to 0.20 V"],[i(2,Oe),ye.om,"0.00",!0,[],"Front row, hole by hole","0.00 to 0.20 V",!1,Ne,30.48],[i(2,sn),ye.om,"0.00",!0,[],"Back row, hole by hole","0.00 to 0.20 V",!1,Ne,30.48],[i(0,Oe),ye.om,"0.00",!0,[],"Drivers in: 3V3 hole, no power","0.00 to 0.50 V"],[i(2,Oe),ye.om,"0.00",!0,[],"Drivers in: every hole except VIN","0.00 to 0.50 V",!1,Ne,30.48]],{from:ln,to:Ne,lead:3,plain:1,spot:[-74,-9,2],size:0.8,halo:0.6,cap:[0,14,-45],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],before:(M)=>{let S=M-3,E=S>Pe*4-0.05;an(ct.cells,40*(1-qt(M,0.3,1.2))),Wr(M,1.3,2.3),Wn(M>2.4&&!(E&&S<Pe*4+0.8)),ct.drv.visible=E,bi("drv").forEach((T)=>an(T,12.5+22*(1-qt(S,Pe*4,Pe*4+0.7))))}})});let _=(M)=>[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad",M]],b="This new ESP32 is bad. Do not plug it in. Take it back to the shop unused and ask for another one.",m={k:"newesp",all:1,n:"4. Put in the new ESP32",g:"Ready for the new ESP32",step:e,s:se.length,set:"Batteries out. The new ESP32 lies <b>alone</b> on the table. Dial on <b>200 Ω</b>.",end:l("The new ESP32 works on battery power","von","Everything plugged in"),items:[{...Lt("3V3","new ESP32, front row","GND","new ESP32, back row",_(b),"You can do this test in the shop, before you pay."),nm:"New ESP32 alone: 3V3 and GND"},{...Lt("VIN","new ESP32, back row","GND","new ESP32, front row",_(b)),nm:"New ESP32 alone: VIN and GND"},{...Lt("VIN","ESP32, back row","GND","ESP32, front row",qe("4.8 to 5.2",["Something else, or it gets hot","Switch off and take the batteries out <b>now</b>. Take the ESP32 out. Tell me the number."]),"Only when list 3 is all good. Drivers out, switch off. Push in the ESP32 with the <b>USB port at the edge of the board</b>, and no empty socket hole at the USB end. No USB cable. Dial on <b>20 DCV</b>, batteries in, switch on. Hold a finger near the ESP32 for 10 seconds."),nm:"ESP32 in: VIN and GND"},{...Lt("3V3","ESP32, front row","GND","ESP32, back row",Tu(0),"The red light on the ESP32 is on, and it stays cool."),nm:"ESP32 in: 3V3 and GND"}]};se.push({hide:1,h:"",t:"",on:[...n,...Ze,...bn,"cells","esp","led","press","dmm"],far:1,view:Bo,lab:[],..._e([[r(Xe(0,Oe)),r(Xe(1,sn)),"1",!0,[],"New ESP32 alone: 3V3 and GND","only a 1, or above 50",!1,ln],[r(Xe(0,sn)),r(Xe(1,Oe)),"1",!0,[],"New ESP32 alone: VIN and GND","only a 1, or above 50",!1,ln],[Xe(0,sn),Xe(1,Oe),"5.02",!0,[],"ESP32 in: VIN and GND","4.8 to 5.2 V"],[Xe(0,Oe),Xe(1,sn),"3.30",!0,[],"ESP32 in: 3V3 and GND","3.20 to 3.40 V"]],{from:ln,to:Ne,plain:1,before:(M)=>{let S=M-An-Pe*2,E=1-qt(S,0,0.45),T=S>-0.05;ct.esp.position.set(s[0]*E,s[1]*E+24*Math.sin(E*Nt),s[2]*E),ct.cells.visible=T,an(ct.cells,T?30*(1-qt(S,0.1,0.5)):0),Wr(S,0.35,0.7),Wn(S>0.7),ct.led.visible=S>0.8}})});let g=Je[3],w=g.splice(g.findIndex((M)=>M.k=="drv1"),1)[0];g.splice(g.findIndex((M)=>M.k=="hot"),0,u,w,p,m)}{let t=(h,d)=>{let[p,,_]=Xe(h,d);return[p,9,_]},e=(h)=>{let[d,,p]=kn(h,0);return[d,9,p]},n=t(1,Oe),r=qe("4.80 to 5.20",["Lower, or 0",'Is the switch on <b>I</b>, and is B+ and B- 6.4 to 8.4? Then find the bad contact.<button class="fx" data-ck="list" data-v="pstop">Find where the power stops</button>'],["Above 5.20","Switch off and take the batteries out <b>now</b>. Do not put the ESP32 in. Tell me the number and the place."]),o=qe("6.4 to 8.4",["Lower, or 0",'The battery power does not get here.<button class="fx" data-ck="list" data-v="pstop">Find where the power stops</button>'],["A minus number","Your 2 tips are swapped."]),a=qe("0.00 to 0.50",["Above 0.50",'Switch off and take the batteries out <b>now</b>. Battery power or 5 volts reaches the 3V3 line. Do not put the ESP32 in.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>']),l=[[ye.op,ye.om,"5.02","OUT+","5V module","OUT-","5V module",r,"5 V: OUT+ of the 5V module"],[Hr("G4"),ye.om,"5.02","G4","5V row, any hole from A4 to G4","OUT-","5V module",r,"5 V: the 5V row"],[t(0,sn),n,"5.02","VIN hole","back socket, 1st hole at the USB end","GND hole","<b>front</b> socket, 2nd hole",r,"5 V: VIN hole of the ESP32"],[ye.ip,ye.im,"7.60","IN+","5V module","IN-","5V module",o,"Battery: IN+ of the 5V module"],[e("X11"),ye.om,"7.60","VM hole","driver 1 socket, last hole on the outer side","OUT-","5V module",o,"Battery: VM hole of driver 1"],[e("X2"),ye.om,"7.60","VM hole","driver 2 socket, last hole on the outer side","OUT-","5V module",o,"Battery: VM hole of driver 2"],[t(0,Oe),ye.om,"0.00","3V3 hole","front socket, 1st hole at the USB end","OUT-","5V module",a,"0 V: 3V3 hole of the ESP32"],[e("X12"),ye.om,"0.00","VCC hole","driver 1 socket, beside VM","OUT-","5V module",a,"0 V: VCC hole of driver 1"]];Je[3].splice(Je[3].findIndex((h)=>h.k=="newesp"),0,{k:"volts5",all:1,n:"Voltage map: where is 5 volts",g:"Ready for the new ESP32",step:Cn(se,"Plug in"),s:se.length,set:"ESP32 and both drivers <b>out</b>. Batteries in, press <b>I</b>. Dial on <b>20 DCV</b>. The black tip stays on <b>OUT-</b>. For a hole, push one short wire in and touch it with the red tip. <b>Green</b> is 5 volts, <b>pink</b> is battery power, <b>gold</b> is 0 until the ESP32 is in.",end:'<div class="box ok"><b>Every voltage is right</b>Switch off. Now test every pin of the ESP32 sockets from the back, with the drivers in.</div><button class="big" data-ck="list" data-v="holes">Next: every ESP32 pin, from the back</button>',items:l.map((h)=>({...Lt(h[3],h[4],h[5],h[6],h[7]),nm:h[8]}))});let c=(h,d,p)=>[h[0]+d,h[1]+3,h[2]+p],u=[["5 V",...c(ye.op,9,0),"swn"],["5 V",...c(Hr("G4"),0,7),"swn"],["5 V",...c(t(0,sn),-9,0),"swn"],["Battery",...c(ye.ip,-12,3),"swf"],["Battery",...c(e("X11"),12,6),"swf"],["Battery",...c(e("X2"),11,0),"swf"],["0 V",...c(t(0,Oe),-9,0)],["0 V",...c(e("X12"),9,-5)]];se.push({hide:1,h:"",t:"",on:[...we,...ti(4),...Ze,...bn,"cells","press","dmm"],far:1,view:[164,100,8,-16],lab:u,zoom:(h)=>{let d=Math.max(0,Math.min(7,Math.floor((h-3)/Pe))),p=l[d];return[{p:p[0],w:26,q:`Red tip: ${p[3]}`,c:"rd"},{p:p[1],w:26,q:`Black: ${p[5]}`}]},..._e(l.map((h,d)=>[h[0],h[1],h[2],!0,[],`${d+1} of 8: ${h[3]}`,d<3?"4.80 to 5.20 V":d<6?"6.4 to 8.4 V":"0.00 to 0.50 V"]),{from:ln,to:Ne,lead:3,plain:1,spot:[-74,-9,2],size:0.8,halo:0.6,cap:[14,14,-46],good:[14,14,-34],rest:[[-44,-6,14],[-44,-6,24]],before:(h)=>{an(ct.cells,40*(1-qt(h,0.3,1.2))),Wr(h,1.3,2.3),Wn(h>2.4)}})})}{let t="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),e="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),i=cn("H2"),s=cn("B6"),r=(h,d)=>String.fromCharCode(65+h)+d,o=ki,a=(h)=>{let d=["standby","front","rear"].flatMap((p)=>o[p]).find((p)=>p.a==h);return d?", goes to "+d.bn.replace(", "," "):""},l=(h)=>/^\d+$/.test(h)?"Pin "+h:h,c=(h)=>[["0.00 to 0.50","g","ok"],["Above 0.50","r","bad","Switch off and take the batteries out <b>now</b>. Do not put the ESP32 in. "+h]],u=[["VIN","A16"],["3V3","A6"],...e.map((h,d)=>[h,r(d,6)]).slice(2),...t.map((h,d)=>[h,r(d,16)]).slice(2)];Je[3].splice(Je[3].findIndex((h)=>h.k=="newesp"),0,{k:"holes",n:"Every ESP32 pin, from the back",g:"Ready for the new ESP32",step:Cn(se,"Plug in"),s:se.length,set:"Switch off. Push in <b>both drivers</b>, the ESP32 stays <b>out</b>. Turn the board over, <b>letter X at the USB end</b>, and lay it on something that is not metal. Wheels in the air. Batteries in, press <b>I</b>, dial on <b>20 DCV</b>. Each tip touches <b>only one</b> solder point.",end:'<div class="box ok"><b>The sockets are safe for the new ESP32</b>Switch off and take the batteries out. Now test the new ESP32 alone.</div><button class="big" data-ck="list" data-v="newesp">Next: 4. Put in the new ESP32</button>',items:u.map(([h,d],p)=>{let _=Ge(d),b=l(h);return p?{...Lt(_,`${b}, row ${d.slice(1)}${a(d)}`,"Q2","GND row, the bare wire, any place from I2 to X2",c(h=="3V3"?'Power reaches the 3V3 line. This breaks an ESP32.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>':`Power reaches ${b}. Take both drivers out and test <b>${_}</b> again. Tell me both numbers.`),p==1?"Now the black tip stays on the <b>GND row</b>. Move only the red tip.":""),nm:`${_}: ${b}, 0 V`}:{...Lt(_,"VIN, row 16","W6","GND leg of the ESP32, row 6",qe("4.80 to 5.20",["Lower, or it jumps",'Is the switch on <b>I</b>? Then find the bad contact.<button class="fx" data-ck="list" data-v="pstop">Find where the power stops</button>'],["Above 5.20","Switch off and take the batteries out <b>now</b>. Do not put the ESP32 in. Tell me the number."],["A minus number","Your 2 tips are swapped. If they are not, stop: 5V and GND are swapped. Tell me."]),"Hold it for <b>1 minute</b>: the number must stay the same. Then switch off and on 3 times: it must come back to 5 each time."),nm:`${_}: VIN, 5 V`}})}),se.push({hide:1,h:"",t:"",on:[...we,...ti(4),"drv","dmm"],flip:1,far:1,view:[134,92,5,-20],lab:[["Power ON",30,-4,37,"swn"]],zoom:(h)=>{let d=Math.max(0,Math.min(u.length-1,Math.floor((h-An)/Pe))),[p,_]=u[d];return[{p:cn(_),w:17,q:`Red ${Ge(_)}: ${l(p)}`,c:"rd"},{p:d?i:s,w:17,q:d?"Black: GND row":"Black W6: GND"}]},..._e(u.map(([h,d],p)=>[cn(d),p?i:s,p?"0.00":"5.02",!0,[],p?`${Ge(d)}: ${l(h)}, no power`:"X16 and W6: 5 volts",p?"0.00 to 0.50 V":"4.80 to 5.20 V"]),{from:ln,to:Ne,plain:1,sg:-1,spot:[-64,22,-12],scale:0.54,size:0.9,halo:0.6,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-42,19,-10],[-42,19,-18]],before:()=>bi("drv").forEach((h)=>an(h,12.5))})})}{let t=Je[4],e=(l)=>Cn(Fn,l),n=[222,140,14,-28],i={spot:[-108,-9,26],cap:[0,24,-46],good:[0,24,-36],plain:1};Jt("rlegs",(l)=>{for(let c of[...en.w.map((u)=>u+8),...en.r.map((u)=>u-8)])H(l,Wt(0.35,13),ve,c,dt+3,62).rotation.z=Nt/2}),Jt("rloose",(l)=>[[-20,cm],[20,hm]].forEach(([c,u])=>{Ll(l,c,dt+3,48,u).rotation.z=Nt/2,H(l,Wt(0.35,24),ve,c,dt+3,48).rotation.z=Nt/2}));let s=(l,c)=>[[l-c,dt+3.4,62],[l+c,dt+3.4,62]],r=(l,c)=>[[l,"g","ok"],["Only a 1","r","bad","The tips do not touch bare metal, or the dial is on the wrong number. Press harder and check the dial. Still a 1? Use a new resistor."],["Another number","r","bad",c]];t.push({k:"r330",n:"The 4 light resistors",g:Sl,step:e("Resistors"),s:Fn.length,set:"Lights not connected yet. Dial on <b>2000</b> in the Ω part.",items:["White light 1","White light 2","Red light 1","Red light 2"].map((l)=>Lt("Leg 1",l+", resistor","Leg 2","same resistor",r("310 to 350","This is not a 330 ohm resistor. Do not use it. Take the right one and measure it first.")))}),Fn.push({hide:1,h:"",t:"",on:[...Mi,"white","redl","r330","rlegs","dmm"],far:1,view:n,lab:[],..._e([...en.w.map((l)=>l+8),...en.r.map((l)=>l-8)].map((l,c)=>[...s(l,5),"330",!0,[],["white light 1","white light 2","red light 1","red light 2"][c],"310 to 350"]),{...i,to:11})});let o=[...Mi,"white","redl","r330","bridges"],a=(l,c,u,h,d)=>{t.push({k:l,n:c,g:Nr,step:h,s:Fn.length,set:vl+" Board with the letters up.",items:u.map((p)=>{let[_,b]=[ui[p].from,ui[p].to].map((m)=>m.includes(", ")?[m.split(", ")[0],m.split(", ").slice(1).join(", ")]:[m,"solder board"]);return Lt(_[0],_[1],b[0],b[1],vi("This wire has no contact. Solder it again at both ends."))})}),Fn.push({hide:1,h:"",t:"",on:[...o,...d,"dmm"],far:1,view:n,lab:[],..._e(u.map((p)=>[ui[p].a,ui[p].b,"00.4",!0,["w_"+p],`${ui[p].from} to ${ui[p].to}`]),i)})};a("white","White light wires",_s,e("Connect the white"),tn(_s)),a("red","Red light wires",Br,e("Connect the red"),[...tn(_s),...tn(Br)]);for(let l of[Up,Fp])t.push(Ur(l,e("Connect the red"),Fn.length)),Fn.push(Lr(l,[...Mi,"bridges"]));t.push({k:"rsense",n:"The 33k and the 10k",g:Sl,step:e("Add the battery"),s:Fn.length,set:"Measure them <b>before</b> you solder them in. Dial on <b>200k</b> in the Ω part.",items:[Lt("Leg 1","33k resistor","Leg 2","same resistor",r("31 to 35","This is not the 33k. About 10 means that you hold the 10k. Do not mix them.")),Lt("Leg 1","10k resistor","Leg 2","same resistor",r("09 to 11","This is not the 10k. About 33 means that you hold the 33k. Do not mix them."))]}),Fn.push({hide:1,h:"",t:"",on:[...Mi,"rloose","dmm"],far:1,view:n,lab:[["33k",-20,2,58],["10k",20,2,58]],..._e([[-20,"33.0","33k resistor","31 to 35"],[20,"10.0","10k resistor","09 to 11"]].map(([l,c,u,h])=>[[l-9,dt+3.4,48],[l+9,dt+3.4,48],c,!0,[],u,h]),{...i,to:13})}),t.push({k:"v34",n:"Battery check, pin 34",g:yi,step:e("Test the battery"),s:Fn.length,set:"ESP32 and drivers <b>out</b>. Batteries in, switch <b>on</b>. Dial on <b>20 DCV</b>.",items:[Lt("L3","the 2 resistors, top side","F2","GND row, top side",qe("1.45 to 2.0",["Above 2.0","Switch off. The 33k and the 10k may be swapped. Do <b>not</b> plug in the ESP32."],["Lower, or 0","Is the switch on? Then one leg of the 33k, at L4 or L3, has no contact. Switch off and solder it again."]))]}),Fn.push({hide:1,h:"",t:"",on:[...Mi,"rsense","dmm"],far:1,view:[134,92,5,-20],lab:[],..._e([[Hr("L3"),Hr("F2"),"1.77",!0,[],"L3 and the GND row","1.45 to 2.0 V"]],{plain:1,to:Ne,spot:[-64,-9,6],scale:0.54,size:0.9,cap:[14,14,-40],good:[14,14,-32],rest:[[-40,-6,12],[-40,-6,20]],before:()=>ct.rsense.children.forEach((l)=>an(l,0))})}),t.push({k:"full",n:"Fully charged batteries",g:yi,step:e("First charge"),s:Fn.length,set:"Charger out, switch <b>off</b>. Dial on <b>20 DCV</b>.",items:[Lt("B+","blue board","B-","blue board",qe("8.2 to 8.4",["Lower than 8.2","Not full yet. Plug the charger in again, stay beside it, and measure in 30 minutes."],["Above 8.5","Take both batteries out and do not charge again. Tell me the number."])),Lt("BM","blue board","B-","blue board",qe("4.1 to 4.2",["Lower than 4.1","If B+ is full but BM is not, the 2 batteries are not equal. Tell me both numbers."],["Above 4.25","Take both batteries out and do not charge again. Tell me the number."]))]}),Fn.push({hide:1,h:"",t:"",on:[...we,...Ze,...bn,"cells","dmm"],far:1,view:Dl,lab:[],..._e([[ee("bms",Xt,"bp"),ee("bms",Xt,"bm"),"8.35",!0,[],"B+ and B-","8.2 to 8.4 V"],[ee("bms",Xt,"mid"),ee("bms",Xt,"bm"),"4.17",!0,[],"BM and B-","4.1 to 4.2 V"]],{plain:1,to:Ne,cap:[-112,24,-76],before:()=>{Wn(!1),Xr()}})})}var Nl=document.body.dataset.part,Mm={2:Bn,3:se,4:Fn}[Nl];ct.usb.scale.setScalar(0.95);var qy=eu({G:iu,P:ct,loose:{},tags:[],STEPS:Mm,area:210,matSize:[460,260],onPlay:(t,e)=>dispatchEvent(new CustomEvent("guide",{detail:[t,e]}))});for(let t of[...Bn,...se,...Fn])if(t.play&&t.on.includes("switch")){let e=t.play.f,n=t.say,i=null;t.play.f=(s)=>{if(bu=null,ct.esp.position.set(0,0,0),ct.cells.position.y=0,t.on.includes("cells"))Xr();if(e(s),i=bu,i==null)ct.switch.children[0].children.find((r)=>r.name=="lit").visible=!1},t.say=(s)=>[...n?.(s)||[],...i==null?[]:[[i?"Switch ON":"Switch OFF",-46,dt+2,78,i?"swn":"swf"]]]}window.B1=Object.assign(Op(qy),{X:Mm.filter((t)=>!t.hide).map((t)=>[t.h,t.t]),fault:Vp,LEAD:An,DM:Pe,SCENE:{cut:Nl==3?Xy:0,dial:ym[Nl],fix33:Sm},CHECKS:Je[Nl]});})();
