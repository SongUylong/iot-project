(()=>{var up="188",as={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ls={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dp=0,Sh=1,fp=2;var Io=1,pl=2,Nr=3,Ur=0,mn=1,Wn=2,Gs=0,Do=1,Mh=2,wh=3,Th=4,pp=5;var Or=100,mp=101,gp=102,_p=103,xp=104,vp=200,yp=201,bp=202,Sp=203,Mp=204,wp=205,Tp=206,Ep=207,Ap=208,Rp=209,Cp=210,Pp=211,Ip=212,Dp=213,Lp=214,Np=0,Up=1,Op=2,Eh=3,Fp=4,Bp=5,kp=6,zp=7,Gp=0,Hp=1,Vp=2,xi=0,Ah=1,Rh=2,Ch=3,Lo=4,Ph=5,Ih=6,Dh=7;var Hs=301,cs=302,No=303,Uo=304,Wp=1000,ml=1001,Xp=1002,On=1003,gl=1004;var Lh=1005;var Xn=1006,qp=1007;var Fr=1008;var oi=1009,Yp=1010,Zp=1011,Oo=1012,Nh=1013,hs=1014,vi=1015,yi=1016,Uh=1017,Oh=1018,Vs=1020,$p=35902,Jp=35899,Kp=1021,jp=1022,Gi=1023,Ws=1026,Hi=1027,Qp=1028,Fh=1029,Xs=1030,Bh=1031;var kh=1033,_l=33776,xl=33777,vl=33778,yl=33779,zh=35840,Gh=35841,Hh=35842,Vh=35843,Wh=36196,Xh=37492,qh=37496,Yh=37488,Zh=37489,bl=37490,$h=37491,Jh=37808,Kh=37809,jh=37810,Qh=37811,tu=37812,eu=37813,nu=37814,iu=37815,su=37816,ru=37817,ou=37818,au=37819,lu=37820,cu=37821,hu=36492,uu=36494,du=36495,fu=36283,pu=36284,Sl=36285,mu=36286;var gu=0,tm=1,qs="",Ml="srgb",_u="srgb-linear",xu="linear",Pe="srgb";var em=512,nm=513,im=514,vu=515,sm=516,rm=517,yu=518,bu=519;var Su="300 es",Mu=2000;function t_(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var e_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")e_.Float16Array=Float16Array;function n_(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Eo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function om(){let t=Eo("canvas");return t.style.display="block",t}var Pf={},Ir=null;function wu(...t){let e="THREE."+t.shift();if(Ir)Ir("log",e,...t);else console.log(e,...t)}function am(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function te(...t){t=am(t);let e="THREE."+t.shift();if(Ir)Ir("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Qt(...t){t=am(t);let e="THREE."+t.shift();if(Ir)Ir("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function mi(...t){let e=t.join(" ");if(e in Pf)return;Pf[e]=!0,te(...t)}function lm(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var cm={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class bi{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],If=1234567,So=Math.PI/180,Dr=180/Math.PI;function Ys(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[t&255]+dn[t>>8&255]+dn[t>>16&255]+dn[t>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[n&63|128]+dn[n>>8&255]+"-"+dn[n>>16&255]+dn[n>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function le(t,e,n){return Math.max(e,Math.min(n,t))}function Tu(t,e){return(t%e+e)%e}function i_(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function s_(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function Mo(t,e,n){return(1-n)*t+n*e}function r_(t,e,n,i){return Mo(t,e,1-Math.exp(-n*i))}function o_(t,e=1){return e-Math.abs(Tu(t,e*2)-e)}function a_(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function l_(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function c_(t,e){return t+Math.floor(Math.random()*(e-t+1))}function h_(t,e){return t+Math.random()*(e-t)}function u_(t){return t*(0.5-Math.random())}function d_(t){if(t!==void 0)If=t;let e=If+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function f_(t){return t*So}function p_(t){return t*Dr}function m_(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function g_(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function Fo(t){return Math.pow(2,Math.floor(Math.log2(t)))}function __(t,e,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),m=r((i-e)/2),_=o((i-e)/2);switch(s){case"XYX":t.set(a*h,l*d,l*u,a*c);break;case"YZY":t.set(l*u,a*h,l*d,a*c);break;case"ZXZ":t.set(l*d,l*u,a*h,a*c);break;case"XZX":t.set(a*h,l*_,l*m,a*c);break;case"YXY":t.set(l*m,a*h,l*_,a*c);break;case"ZYZ":t.set(l*_,l*m,a*h,a*c);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Eu(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hm(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Eu(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function um(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Eu(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var Au={DEG2RAD:So,RAD2DEG:Dr,generateUUID:Ys,clamp:le,euclideanModulo:Tu,mapLinear:i_,inverseLerp:s_,lerp:Mo,damp:r_,pingpong:o_,smoothstep:a_,smootherstep:l_,randInt:c_,randFloat:h_,randFloatSpread:u_,seededRandom:d_,degToRad:f_,radToDeg:p_,isPowerOfTwo:m_,ceilPowerOfTwo:g_,floorPowerOfTwo:Fo,setQuaternionFromProperEuler:__,normalize:um,denormalize:hm};class _t{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Sn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],m=s[r+2],_=s[r+3];if(h!==_||a!==d||l!==u||c!==m){let b=a*d+l*u+c*m+h*_;if(b<0)d=-d,u=-u,m=-m,_=-_,b=-b;let p=1-o;if(b<0.9995){let g=Math.acos(b),w=Math.sin(g);p=Math.sin(p*g)/w,o=Math.sin(o*g)/w,a=a*p+d*o,l=l*p+u*o,c=c*p+m*o,h=h*p+_*o}else{a=a*p+d*o,l=l*p+u*o,c=c*p+m*o,h=h*p+_*o;let g=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=g,l*=g,c*=g,h*=g}}t[e]=a,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],m=s[r+3];return t[e]=o*m+c*h+a*u-l*d,t[e+1]=a*m+c*d+l*h-o*u,t[e+2]=l*m+c*u+o*d-a*h,t[e+3]=c*m-o*h-a*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),d=a(n/2),u=a(i/2),m=a(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*m,this._y=l*u*h-d*c*m,this._z=l*c*m+d*u*h,this._w=l*c*h-d*u*m;break;case"YXZ":this._x=d*c*h+l*u*m,this._y=l*u*h-d*c*m,this._z=l*c*m-d*u*h,this._w=l*c*h+d*u*m;break;case"ZXY":this._x=d*c*h-l*u*m,this._y=l*u*h+d*c*m,this._z=l*c*m+d*u*h,this._w=l*c*h-d*u*m;break;case"ZYX":this._x=d*c*h-l*u*m,this._y=l*u*h+d*c*m,this._z=l*c*m-d*u*h,this._w=l*c*h+d*u*m;break;case"YZX":this._x=d*c*h+l*u*m,this._y=l*u*h+d*c*m,this._z=l*c*m-d*u*h,this._w=l*c*h-d*u*m;break;case"XZY":this._x=d*c*h-l*u*m,this._y=l*u*h-d*c*m,this._z=l*c*m+d*u*h,this._w=l*c*h+d*u*m;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10],d=n+o+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-a)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>o&&n>h){let u=2*Math.sqrt(1+n-o-h);this._w=(c-a)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(a+c)/u}else{let u=2*Math.sqrt(1+h-n-o);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(a+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:o,_y:a,_z:l,_w:c}=e;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,o=this.dot(t);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-e;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,e=Math.sin(e*l)/c,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Df.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Df.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=t,l=2*(r*i-o*n),c=2*(o*e-s*i),h=2*(s*n-r*e);return this.x=e+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:o,z:a}=e;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $c.copy(this).projectOnVector(t),this.sub($c)}reflect(t){return this.sub($c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var $c=new I,Df=new Sn;class ie{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l)}set(t,e,n,i,s,r,o,a,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],m=n[8],_=i[0],b=i[3],p=i[6],g=i[1],w=i[4],T=i[7],M=i[2],R=i[5],A=i[8];return s[0]=r*_+o*g+a*M,s[3]=r*b+o*w+a*R,s[6]=r*p+o*T+a*A,s[1]=l*_+c*g+h*M,s[4]=l*b+c*w+h*R,s[7]=l*p+c*T+h*A,s[2]=d*_+u*g+m*M,s[5]=d*b+u*w+m*R,s[8]=d*p+u*T+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=c*r-o*l,d=o*a-c*s,u=l*s-r*a,m=e*h+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=h*_,t[1]=(i*l-c*n)*_,t[2]=(o*n-i*r)*_,t[3]=d*_,t[4]=(c*e-i*a)*_,t[5]=(i*s-o*e)*_,t[6]=u*_,t[7]=(n*a-l*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+t,-i*l,i*a,-i*(-l*r+a*o)+o+e,0,0,1),this}scale(t,e){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jc.makeScale(t,e)),this}rotate(t){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jc.makeRotation(-t)),this}translate(t,e){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jc.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Jc=new ie,Lf=new ie().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Nf=new ie().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function x_(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:Lf,fromXYZ:Nf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:Lf,fromXYZ:Nf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var xe=x_();function zi(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function Pr(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var gr;class Ru{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(gr===void 0)gr=Eo("canvas");gr.width=t.width,gr.height=t.height;let i=gr.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=gr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Eo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=zi(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(zi(e[n]/255)*255);else e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var v_=0;class Bo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=Ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(Kc(i[r].image));else s.push(Kc(i[r]))}else s=Kc(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function Kc(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Ru.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return te("Texture: Unable to serialize Texture."),{}}var y_=0,jc=new I;class rn extends bi{constructor(t=rn.DEFAULT_IMAGE,e=rn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=rn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=Ys(),this.name="",this.source=new Bo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=300;rn.DEFAULT_ANISOTROPY=1;class Ne{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,o=0.1,a=t.elements,l=a[0],c=a[4],h=a[8],d=a[1],u=a[5],m=a[9],_=a[2],b=a[6],p=a[10];if(Math.abs(c-d)<0.01&&Math.abs(h-_)<0.01&&Math.abs(m-b)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+_)<0.1&&Math.abs(m+b)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,T=(u+1)/2,M=(p+1)/2,R=(c+d)/4,A=(h+_)/4,f=(m+b)/4;if(w>T&&w>M)if(w<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(w),i=R/n,s=A/n;else if(T>M)if(T<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(T),n=R/i,s=f/i;else if(M<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(M),n=A/s,i=f/s;return this.set(n,i,s,e),this}let g=Math.sqrt((b-m)*(b-m)+(h-_)*(h-_)+(d-c)*(d-c));if(Math.abs(g)<0.001)g=1;return this.x=(b-m)/g,this.y=(h-_)/g,this.z=(d-c)/g,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cu extends bi{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new rn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=t,a.height=e,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Bo(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qn extends Cu{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class wl extends rn{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pu extends rn{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ae{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,o,a,l,c,h,d,u,m,_,b){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l,c,h,d,u,m,_,b)}set(t,e,n,i,s,r,o,a,l,c,h,d,u,m,_,b){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=a,p[2]=l,p[6]=c,p[10]=h,p[14]=d,p[3]=u,p[7]=m,p[11]=_,p[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ae().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/_r.setFromMatrixColumn(t,0).length(),s=1/_r.setFromMatrixColumn(t,1).length(),r=1/_r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=r*c,u=r*h,m=o*c,_=o*h;e[0]=a*c,e[4]=-a*h,e[8]=l,e[1]=u+m*l,e[5]=d-_*l,e[9]=-o*a,e[2]=_-d*l,e[6]=m+u*l,e[10]=r*a}else if(t.order==="YXZ"){let d=a*c,u=a*h,m=l*c,_=l*h;e[0]=d+_*o,e[4]=m*o-u,e[8]=r*l,e[1]=r*h,e[5]=r*c,e[9]=-o,e[2]=u*o-m,e[6]=_+d*o,e[10]=r*a}else if(t.order==="ZXY"){let d=a*c,u=a*h,m=l*c,_=l*h;e[0]=d-_*o,e[4]=-r*h,e[8]=m+u*o,e[1]=u+m*o,e[5]=r*c,e[9]=_-d*o,e[2]=-r*l,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let d=r*c,u=r*h,m=o*c,_=o*h;e[0]=a*c,e[4]=m*l-u,e[8]=d*l+_,e[1]=a*h,e[5]=_*l+d,e[9]=u*l-m,e[2]=-l,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let d=r*a,u=r*l,m=o*a,_=o*l;e[0]=a*c,e[4]=_-d*h,e[8]=m*h+u,e[1]=h,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=u*h+m,e[10]=d-_*h}else if(t.order==="XZY"){let d=r*a,u=r*l,m=o*a,_=o*l;e[0]=a*c,e[4]=-h,e[8]=l*c,e[1]=d*h+_,e[5]=r*c,e[9]=u*h-m,e[2]=m*h-u,e[6]=o*c,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(b_,t,S_)}lookAt(t,e,n){let i=this.elements;if(Nn.subVectors(t,e),Nn.lengthSq()===0)Nn.z=1;if(Nn.normalize(),is.crossVectors(n,Nn),is.lengthSq()===0){if(Math.abs(n.z)===1)Nn.x+=0.0001;else Nn.z+=0.0001;Nn.normalize(),is.crossVectors(n,Nn)}return is.normalize(),Ba.crossVectors(Nn,is),i[0]=is.x,i[4]=Ba.x,i[8]=Nn.x,i[1]=is.y,i[5]=Ba.y,i[9]=Nn.y,i[2]=is.z,i[6]=Ba.z,i[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],m=n[2],_=n[6],b=n[10],p=n[14],g=n[3],w=n[7],T=n[11],M=n[15],R=i[0],A=i[4],f=i[8],y=i[12],P=i[1],U=i[5],L=i[9],X=i[13],F=i[2],B=i[6],Y=i[10],st=i[14],G=i[3],ot=i[7],H=i[11],Z=i[15];return s[0]=r*R+o*P+a*F+l*G,s[4]=r*A+o*U+a*B+l*ot,s[8]=r*f+o*L+a*Y+l*H,s[12]=r*y+o*X+a*st+l*Z,s[1]=c*R+h*P+d*F+u*G,s[5]=c*A+h*U+d*B+u*ot,s[9]=c*f+h*L+d*Y+u*H,s[13]=c*y+h*X+d*st+u*Z,s[2]=m*R+_*P+b*F+p*G,s[6]=m*A+_*U+b*B+p*ot,s[10]=m*f+_*L+b*Y+p*H,s[14]=m*y+_*X+b*st+p*Z,s[3]=g*R+w*P+T*F+M*G,s[7]=g*A+w*U+T*B+M*ot,s[11]=g*f+w*L+T*Y+M*H,s[15]=g*y+w*X+T*st+M*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],l=t[13],c=t[2],h=t[6],d=t[10],u=t[14],m=t[3],_=t[7],b=t[11],p=t[15],g=a*u-l*d,w=o*u-l*h,T=o*d-a*h,M=r*u-l*c,R=r*d-a*c,A=r*h-o*c;return e*(_*g-b*w+p*T)-n*(m*g-b*M+p*R)+i*(m*w-_*M+p*A)-s*(m*T-_*R+b*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],a=t[2],l=t[6],c=t[10];return e*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=t[9],d=t[10],u=t[11],m=t[12],_=t[13],b=t[14],p=t[15],g=e*o-n*r,w=e*a-i*r,T=e*l-s*r,M=n*a-i*o,R=n*l-s*o,A=i*l-s*a,f=c*_-h*m,y=c*b-d*m,P=c*p-u*m,U=h*b-d*_,L=h*p-u*_,X=d*p-u*b,F=g*X-w*L+T*U+M*P-R*y+A*f;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return t[0]=(o*X-a*L+l*U)*B,t[1]=(i*L-n*X-s*U)*B,t[2]=(_*A-b*R+p*M)*B,t[3]=(d*R-h*A-u*M)*B,t[4]=(a*P-r*X-l*y)*B,t[5]=(e*X-i*P+s*y)*B,t[6]=(b*T-m*A-p*w)*B,t[7]=(c*A-d*T+u*w)*B,t[8]=(r*L-o*P+l*f)*B,t[9]=(n*P-e*L-s*f)*B,t[10]=(m*R-_*T+p*g)*B,t[11]=(h*T-c*R-u*g)*B,t[12]=(o*y-r*U-a*f)*B,t[13]=(e*U-n*y+i*f)*B,t[14]=(_*w-m*M-b*g)*B,t[15]=(c*M-h*w+d*g)*B,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:o,z:a}=t,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=e,l=s+s,c=r+r,h=o+o,d=s*l,u=s*c,m=s*h,_=r*c,b=r*h,p=o*h,g=a*l,w=a*c,T=a*h,{x:M,y:R,z:A}=n;return i[0]=(1-(_+p))*M,i[1]=(u+T)*M,i[2]=(m-w)*M,i[3]=0,i[4]=(u-T)*R,i[5]=(1-(d+p))*R,i[6]=(b+g)*R,i[7]=0,i[8]=(m+w)*A,i[9]=(b-g)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=_r.set(i[0],i[1],i[2]).length(),o=_r.set(i[4],i[5],i[6]).length(),a=_r.set(i[8],i[9],i[10]).length();if(s<0)r=-r;ni.copy(this);let l=1/r,c=1/o,h=1/a;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=c,ni.elements[5]*=c,ni.elements[6]*=c,ni.elements[8]*=h,ni.elements[9]*=h,ni.elements[10]*=h,e.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),m,_;if(a)m=s/(r-s),_=r*s/(r-s);else if(o===2000)m=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===2001)m=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),m,_;if(a)m=1/(r-s),_=r/(r-s);else if(o===2000)m=-2/(r-s),_=-(r+s)/(r-s);else if(o===2001)m=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var _r=new I,ni=new Ae,b_=new I(0,0,0),S_=new I(1,1,1),is=new I,Ba=new I,Nn=new I,Uf=new Ae,Of=new Sn;class _i{constructor(t=0,e=0,n=0,i=_i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(e){case"XYZ":if(this._y=Math.asin(le(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-le(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,u),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(le(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-le(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(le(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,u);break;case"XZY":if(this._z=Math.asin(-le(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return Uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Of.setFromEuler(this),this.setFromQuaternion(Of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_i.DEFAULT_ORDER="XYZ";class Tl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var M_=0,Ff=new I,xr=new Sn,Ni=new Ae,ka=new I,mo=new I,w_=new I,T_=new Sn,Bf=new I(1,0,0),kf=new I(0,1,0),zf=new I(0,0,1),Gf={type:"added"},E_={type:"removed"},vr={type:"childadded",child:null},Qc={type:"childremoved",child:null},th=!0,eh=!0;class bn extends bi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();let t=new I,e=new _i,n=new Sn,i=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ae},normalMatrix:{value:new ie}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=th,this.matrixWorldAutoUpdate=eh,this.matrixWorldNeedsUpdate=!1,this.layers=new Tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(Bf,t)}rotateY(t){return this.rotateOnAxis(kf,t)}rotateZ(t){return this.rotateOnAxis(zf,t)}translateOnAxis(t,e){return Ff.copy(t).applyQuaternion(this.quaternion),this.position.add(Ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bf,t)}translateY(t){return this.translateOnAxis(kf,t)}translateZ(t){return this.translateOnAxis(zf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)ka.copy(t);else ka.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ni.lookAt(mo,ka,this.up);else Ni.lookAt(ka,mo,this.up);if(this.quaternion.setFromRotationMatrix(Ni),i)Ni.extractRotation(i.matrixWorld),xr.setFromRotationMatrix(Ni),this.quaternion.premultiply(xr.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Qt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gf),vr.child=t,this.dispatchEvent(vr),vr.child=null;else Qt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(E_),Qc.child=t,this.dispatchEvent(Qc),Qc.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld);return t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gf),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,t,w_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,T_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(t);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(t.shapes,h)}else s(t.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),l=r(t.textures),c=r(t.images),h=r(t.shapes),d=r(t.skeletons),u=r(t.animations),m=r(t.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(m.length>0)n.nodes=m}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),th}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),th=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh=t}}bn.DEFAULT_UP=new I(0,1,0);class ge extends bn{constructor(){super();this.isGroup=!0,this.type="Group"}}var A_={type:"move"};class ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let _ of t.hand.values()){let b=e.getJointPose(_,n),p=this._getHandJoint(l,_);if(b!==null)p.matrix.fromArray(b.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=b.radius;p.visible=b!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,m=0.005;if(l.inputState.pinching&&d>u+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&d<=u-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(a!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(o!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(A_)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function nh(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class ue{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=xe.workingColorSpace){if(t=Tu(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=nh(r,s,t+0.3333333333333333),this.g=nh(r,s,t),this.b=nh(r,s,t-0.3333333333333333)}return xe.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)te("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=dm[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else te("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return xe.workingToColorSpace(fn.copy(this),t),Math.round(le(fn.r*255,0,255))*65536+Math.round(le(fn.g*255,0,255))*256+Math.round(le(fn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(fn.copy(this),e);let{r:n,g:i,b:s}=fn,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=0.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return t.h=a,t.s=l,t.l=c,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t="srgb"){xe.workingToColorSpace(fn.copy(this),t);let{r:e,g:n,b:i}=fn;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(ii),t.getHSL(Ls),ii.s===0)ii.h=Ls.h;if(Ls.s===0)Ls.h=ii.h;let n=Mo(ii.h,Ls.h,e),i=Mo(ii.s,Ls.s,e),s=Mo(ii.l,Ls.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var fn=new ue;ue.NAMES=dm;class Br extends bn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var si=new I,Ui=new I,ih=new I,Oi=new I,yr=new I,br=new I,Hf=new I,sh=new I,rh=new I,oh=new I,ah=new Ne,lh=new Ne,ch=new Ne;class ki{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),si.subVectors(t,e),i.cross(si);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){si.subVectors(i,e),Ui.subVectors(n,e),ih.subVectors(t,e);let r=si.dot(si),o=si.dot(Ui),a=si.dot(ih),l=Ui.dot(Ui),c=Ui.dot(ih),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*a-o*c)*d,m=(r*c-o*a)*d;return s.set(1-u-m,m,u)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Oi)===null)return!1;return Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,n,i,s,r,o,a){if(this.getBarycoord(t,e,n,i,Oi)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Oi.x),a.addScaledVector(r,Oi.y),a.addScaledVector(o,Oi.z),a}static getInterpolatedAttribute(t,e,n,i,s,r){return ah.setScalar(0),lh.setScalar(0),ch.setScalar(0),ah.fromBufferAttribute(t,e),lh.fromBufferAttribute(t,n),ch.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(ah,s.x),r.addScaledVector(lh,s.y),r.addScaledVector(ch,s.z),r}static isFrontFacing(t,e,n,i){return si.subVectors(n,e),Ui.subVectors(t,e),si.cross(Ui).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),si.cross(Ui).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return ki.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ki.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return ki.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return ki.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ki.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;yr.subVectors(i,n),br.subVectors(s,n),sh.subVectors(t,n);let a=yr.dot(sh),l=br.dot(sh);if(a<=0&&l<=0)return e.copy(n);rh.subVectors(t,i);let c=yr.dot(rh),h=br.dot(rh);if(c>=0&&h<=c)return e.copy(i);let d=a*h-c*l;if(d<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),e.copy(n).addScaledVector(yr,r);oh.subVectors(t,s);let u=yr.dot(oh),m=br.dot(oh);if(m>=0&&u<=m)return e.copy(s);let _=u*l-a*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(br,o);let b=c*m-u*h;if(b<=0&&h-c>=0&&u-m>=0)return Hf.subVectors(s,i),o=(h-c)/(h-c+(u-m)),e.copy(i).addScaledVector(Hf,o);let p=1/(b+_+d);return r=_*p,o=d*p,e.copy(n).addScaledVector(yr,r).addScaledVector(br,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Vi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(t.isMesh===!0)t.getVertexPosition(r,ri);else ri.fromBufferAttribute(s,r);ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();za.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();za.copy(n.boundingBox)}za.applyMatrix4(t.matrixWorld),this.union(za)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(go),Ga.subVectors(this.max,go),Sr.subVectors(t.a,go),Mr.subVectors(t.b,go),wr.subVectors(t.c,go),!hh(R_,Sr,Mr,wr,Ga))return!1;ss.subVectors(Mr,Sr),rs.subVectors(wr,Mr),Ns.subVectors(Sr,wr);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ns.z,Ns.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ns.z,0,-Ns.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ns.y,Ns.x,0];if(!hh(e,Sr,Mr,wr,Ga))return!1;return Ha.crossVectors(ss,rs),e=[Ha.x,Ha.y,Ha.z],hh(e,Sr,Mr,wr,Ga)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(ri).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Fi=[new I,new I,new I,new I,new I,new I,new I,new I],ri=new I,za=new Vi,Sr=new I,Mr=new I,wr=new I,ss=new I,rs=new I,Ns=new I,go=new I,Ga=new I,Ha=new I,Us=new I,R_=[1,0,0,0,1,0,0,0,1];function hh(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){Us.fromArray(t,r);let a=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=e.dot(Us),c=n.dot(Us),h=i.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Xe=new I,Va=new _t,C_=0;class gi extends bi{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:C_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?Eu(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):um(t,this.array)}}class El extends gi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Al extends gi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Le extends gi{constructor(t,e,n){super(new Float32Array(t),e,n)}}var P_=new Vi,_o=new I,uh=new I;class Zs{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else P_.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_o.subVectors(t,this.center);let e=_o.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(_o,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_o.copy(t.center).add(uh)),this.expandByPoint(_o.copy(t.center).sub(uh));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var I_=0,Hn=new Ae,dh=new bn,Tr=new I,Un=new Vi,xo=new Vi,fi=new I,Wa=new I,Xa=new I;class En extends bi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I_++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((t_(t))?Al:El)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ie().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return dh.lookAt(t),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Vi;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Un.setFromBufferAttribute(s),this.morphTargetsRelative)Wa.addVectors(this.boundingBox.min,Un.min),Xa.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Wa),this.boundingBox.expandByPoint(Xa);else this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Zs;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];if(xo.setFromBufferAttribute(o),this.morphTargetsRelative)Wa.addVectors(Un.min,xo.min),Xa.addVectors(Un.max,xo.max),Un.expandByPoint(Wa),Un.expandByPoint(Xa);else Un.expandByPoint(xo.min),Un.expandByPoint(xo.max)}Un.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)fi.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(fi));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(fi.fromBufferAttribute(o,l),a)Tr.fromBufferAttribute(t,l),fi.add(Tr);i=Math.max(i,n.distanceToSquared(fi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new gi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let y=0;y<n.count;y++)o[y]=new I,a[y]=new I;let c=new I,h=new I,d=new I,u=new _t,m=new _t,_=new _t,b=new I,p=new I;function g(y,P,U){l[y]=l[P]=l[U]=1,c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,U),u.fromBufferAttribute(s,y),m.fromBufferAttribute(s,P),_.fromBufferAttribute(s,U),h.sub(c),d.sub(c),m.sub(u),_.sub(u);let L=1/(m.x*_.y-_.x*m.y);if(!isFinite(L))return;b.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(L),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(L),o[y].add(b),o[P].add(b),o[U].add(b),a[y].add(p),a[P].add(p),a[U].add(p)}let w=this.groups;if(w.length===0)w=[{start:0,count:t.count}];for(let y=0,P=w.length;y<P;++y){let U=w[y],{start:L,count:X}=U;for(let F=L,B=Math.min(t.count,L+X);F<B;F+=3)g(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let T=new I,M=new I,R=new I,A=new I;function f(y){R.fromBufferAttribute(i,y),A.copy(R);let P=o[y];if(T.copy(P),T.sub(R.multiplyScalar(R.dot(P))).normalize(),T.lengthSq()===0){if(Math.abs(A.x)<0.9)T.set(1,0,0);else T.set(0,1,0);T.crossVectors(A,T).normalize()}M.crossVectors(A,P);let L=M.dot(a[y])<0?-1:1;r.setXYZW(y,T.x,T.y,T.z,L)}for(let y=0,P=n.count;y<P;++y)if(l[y])f(y);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new gi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new I,s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),_=t.getX(d+1),b=t.getX(d+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,m),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),o.add(c),a.add(c),l.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fi.fromBufferAttribute(t,e),fi.normalize(),t.setXYZ(e,fi.x,fi.y,fi.z)}toNonIndexed(){function t(o,a){let{array:l,itemSize:c,normalized:h}=o,d=new l.constructor(a.length*c),u=0,m=0;for(let _=0,b=a.length;_<b;_++){if(o.isInterleavedBufferAttribute)u=a[_]*o.data.stride+o.offset;else u=a[_]*c;for(let p=0;p<c;p++)d[m++]=l[u++]}return new gi(d,c,h)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new En,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=t(a,n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=t(d,n);a.push(u)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)t[l]=a[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let a in n){let l=n[a];t.data.attributes[a]=l.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(t.data))}if(c.length>0)i[a]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)t.data.boundingSphere=o.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=t.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var fh=new I,D_=new I,L_=new ie;class Vn{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=fh.subVectors(n,e).cross(D_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(fh),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||L_.getNormalMatrix(t),i=this.coplanarPoint(fh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var N_=0;class us extends bi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:N_++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new ue().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new Vn().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new _t().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Bi=new I,ph=new I,qa=new I,Ya=new I;class zo{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){ph.copy(t).add(e).multiplyScalar(0.5),qa.copy(e).sub(t).normalize(),Ya.copy(this.origin).sub(ph);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(qa),o=Ya.dot(this.direction),a=-Ya.dot(qa),l=Ya.lengthSq(),c=Math.abs(1-r*r),h,d,u,m;if(c>0)if(h=r*a-o,d=r*o-a,m=s*c,h>=0)if(d>=-m)if(d<=m){let _=1/c;h*=_,d*=_,u=h*(h+r*d+2*o)+d*(r*h+d+2*a)+l}else d=s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;else d=-s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;else if(d<=-m)h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-a),s),u=-h*h+d*(d+2*a)+l;else if(d<=m)h=0,d=Math.min(Math.max(-s,-a),s),u=d*(d+2*a)+l;else h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-a),s),u=-h*h+d*(d+2*a)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(ph).addScaledVector(qa,d);return u}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),i=Bi.dot(Bi)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,e);return this.at(o,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l;else n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l;if(c>=0)s=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c;else s=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(t.min.z-d.z)*h,a=(t.max.z-d.z)*h;else o=(t.max.z-d.z)*h,a=(t.min.z-d.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,h=t.x-r.x,d=t.y-r.y,u=t.z-r.z,m=e.x-r.x,_=e.y-r.y,b=e.z-r.z,p=n.x-r.x,g=n.y-r.y,w=n.z-r.z,T=Math.abs(a),M=Math.abs(l),R=Math.abs(c),A,f,y,P,U,L,X,F,B,Y,st,G;if(T>=M&&T>=R)if(y=a,L=h,B=m,G=p,a>=0)A=l,f=c,P=d,U=u,X=_,F=b,Y=g,st=w;else A=c,f=l,P=u,U=d,X=b,F=_,Y=w,st=g;else if(M>=R)if(y=l,L=d,B=_,G=g,l>=0)A=c,f=a,P=u,U=h,X=b,F=m,Y=w,st=p;else A=a,f=c,P=h,U=u,X=m,F=b,Y=p,st=w;else if(y=c,L=u,B=b,G=w,c>=0)A=a,f=l,P=h,U=d,X=m,F=_,Y=p,st=g;else A=l,f=a,P=d,U=h,X=_,F=m,Y=g,st=p;if(y===0)return null;let ot=A/y,H=f/y,Z=1/y,Pt=P-ot*L,Mt=U-H*L,nt=X-ot*B,pt=F-H*B,S=Y-ot*G,k=st-H*G,j=S*pt-k*nt,K=Pt*k-Mt*S,at=nt*Mt-pt*Pt;if(i){if(j<0||K<0||at<0)return null}else if((j<0||K<0||at<0)&&(j>0||K>0||at>0))return null;let ft=j+K+at;if(ft===0)return null;let mt=Z*(j*L+K*B+at*G);if(ft>0?mt<0:mt>0)return null;return this.at(mt/ft,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ds extends us{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Vf=new Ae,Os=new zo,Za=new Zs,Wf=new I,$a=new I,Ja=new I,Ka=new I,Xf=new I,qf=new I,Yf=new I,ja=new _t,Qa=new _t,tl=new _t,mh=new Ne,el=new Ne,Zf=new I,nl=new I;class ke extends bn{constructor(t=new En,e=new ds){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){el.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=a[l];if(h===0)continue;if(mh.fromBufferAttribute(r[l],e),o)el.addScaledVector(mh,h);else el.addScaledVector(mh.sub(n),h)}n.add(el)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Za.copy(n.boundingSphere),Za.applyMatrix4(s),Os.copy(t.ray).recast(t.near),Za.containsPoint(Os.origin)===!1){if(Os.intersectSphere(Za,Wf)===null)return;if(Os.origin.distanceToSquared(Wf)>(t.far-t.near)**2)return}if(Vf.copy(s).invert(),Os.copy(t.ray).applyMatrix4(Vf),n.boundingBox!==null){if(Os.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Os)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(o!==null)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){let b=d[m],p=r[b.materialIndex],g=Math.max(b.start,u.start),w=Math.min(o.count,Math.min(b.start+b.count,u.start+u.count));for(let T=g,M=w;T<M;T+=3){let R=o.getX(T),A=o.getX(T+1),f=o.getX(T+2);if(i=il(this,p,t,n,l,c,h,R,A,f),i)i.faceIndex=Math.floor(T/3),i.face.materialIndex=b.materialIndex,e.push(i)}}else{let m=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let b=m,p=_;b<p;b+=3){let g=o.getX(b),w=o.getX(b+1),T=o.getX(b+2);if(i=il(this,r,t,n,l,c,h,g,w,T),i)i.faceIndex=Math.floor(b/3),e.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){let b=d[m],p=r[b.materialIndex],g=Math.max(b.start,u.start),w=Math.min(a.count,Math.min(b.start+b.count,u.start+u.count));for(let T=g,M=w;T<M;T+=3){let R=T,A=T+1,f=T+2;if(i=il(this,p,t,n,l,c,h,R,A,f),i)i.faceIndex=Math.floor(T/3),i.face.materialIndex=b.materialIndex,e.push(i)}}else{let m=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let b=m,p=_;b<p;b+=3){let g=b,w=b+1,T=b+2;if(i=il(this,r,t,n,l,c,h,g,w,T),i)i.faceIndex=Math.floor(b/3),e.push(i)}}}}function U_(t,e,n,i,s,r,o,a){let l;if(e.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,e.side===0,a);if(l===null)return null;nl.copy(a),nl.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(nl);if(c<n.near||c>n.far)return null;return{distance:c,point:nl.clone(),object:t}}function il(t,e,n,i,s,r,o,a,l,c){t.getVertexAttribute("position",a,$a),t.getVertexAttribute("position",l,Ja),t.getVertexAttribute("position",c,Ka);let h=U_(t,e,n,i,$a,Ja,Ka,Zf);if(h){let d=new I;if(ki.getBarycoord(Zf,$a,Ja,Ka,d),s)t.getVertexAttribute("uv",a,ja),t.getVertexAttribute("uv",l,Qa),t.getVertexAttribute("uv",c,tl),h.uv=new _t().addScaledVector(ja,d.x).addScaledVector(Qa,d.y).addScaledVector(tl,d.z);if(r)t.getVertexAttribute("uv1",a,ja),t.getVertexAttribute("uv1",l,Qa),t.getVertexAttribute("uv1",c,tl),h.uv1=new _t().addScaledVector(ja,d.x).addScaledVector(Qa,d.y).addScaledVector(tl,d.z);if(o){if(t.getVertexAttribute("normal",a,Xf),t.getVertexAttribute("normal",l,qf),t.getVertexAttribute("normal",c,Yf),h.normal=new I().addScaledVector(Xf,d.x).addScaledVector(qf,d.y).addScaledVector(Yf,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a,b:l,c,normal:new I,materialIndex:0};ki.getNormal($a,Ja,Ka,u.normal),h.face=u,h.barycoord=d}return h}class Rl extends rn{constructor(t=null,e=1,n=1,i,s,r,o,a,l=1003,c=1003,h,d){super(null,r,o,a,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dl extends gi{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var Er=new Ae,$f=new Ae,sl=[],Jf=new Vi,O_=new Ae,vo=new ke,yo=new Zs;class Cl extends ke{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new dl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,O_)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new Vi;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),Jf.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(Jf)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Zs;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),yo.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(yo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(yo.copy(this.boundingSphere),yo.applyMatrix4(n),t.ray.intersectsSphere(yo)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Er),$f.multiplyMatrices(n,Er),vo.matrixWorld=$f,vo.raycast(t,sl);for(let r=0,o=sl.length;r<o;r++){let a=sl[r];a.instanceId=s,a.object=this,e.push(a)}sl.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new dl(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Rl(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*t;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Fs=new Zs,F_=new _t(0.5,0.5),rl=new I;class ks{constructor(t=new Vn,e=new Vn,n=new Vn,i=new Vn,s=new Vn,r=new Vn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],m=s[8],_=s[9],b=s[10],p=s[11],g=s[12],w=s[13],T=s[14],M=s[15];if(i[0].setComponents(l-r,u-c,p-m,M-g).normalize(),i[1].setComponents(l+r,u+c,p+m,M+g).normalize(),i[2].setComponents(l+o,u+h,p+_,M+w).normalize(),i[3].setComponents(l-o,u-h,p-_,M-w).normalize(),n)i[4].setComponents(a,d,b,T).normalize(),i[5].setComponents(l-a,u-d,p-b,M-T).normalize();else if(i[4].setComponents(l-a,u-d,p-b,M-T).normalize(),e===2000)i[5].setComponents(l+a,u+d,p+b,M+T).normalize();else if(e===2001)i[5].setComponents(a,d,b,T).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);let e=F_.distanceTo(t.center);return Fs.radius=0.7071067811865476+e,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(rl.x=i.normal.x>0?t.max.x:t.min.x,rl.y=i.normal.y>0?t.max.y:t.min.y,rl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(rl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Kf=new Ae;class Pl{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(Kf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new ks;n[i].setFromProjectionMatrix(Kf,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new ks;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new Pl().copy(this)}}class Il extends rn{constructor(t=[],e=301,n,i,s,r,o,a,l,c){super(t,e,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Dl extends rn{constructor(t,e,n,i,s,r,o,a,l){super(t,e,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class fs extends rn{constructor(t,e,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Ll extends fs{constructor(t,e=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,o,a,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Nl extends rn{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Yn extends En{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,r,s,0),m("z","y","x",1,-1,n,e,-t,r,s,1),m("x","z","y",1,1,t,n,e,i,r,2),m("x","z","y",1,-1,t,n,-e,i,r,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2));function m(_,b,p,g,w,T,M,R,A,f,y){let P=T/A,U=M/f,L=T/2,X=M/2,F=R/2,B=A+1,Y=f+1,st=0,G=0,ot=new I;for(let H=0;H<Y;H++){let Z=H*U-X;for(let Pt=0;Pt<B;Pt++){let Mt=Pt*P-L;ot[_]=Mt*g,ot[b]=Z*w,ot[p]=F,l.push(ot.x,ot.y,ot.z),ot[_]=0,ot[b]=0,ot[p]=R>0?1:-1,c.push(ot.x,ot.y,ot.z),h.push(Pt/A),h.push(1-H/f),st+=1}}for(let H=0;H<f;H++)for(let Z=0;Z<A;Z++){let Pt=d+Z+B*H,Mt=d+Z+B*(H+1),nt=d+(Z+1)+B*(H+1),pt=d+(Z+1)+B*H;a.push(Pt,Mt,pt),a.push(Mt,nt,pt),G+=6}o.addGroup(u,G,y),u+=G,d+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class kr extends En{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],m=0,_=[],b=n/2,p=0;if(g(),r===!1){if(t>0)w(!0);if(e>0)w(!1)}this.setIndex(c),this.setAttribute("position",new Le(h,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(u,2));function g(){let T=new I,M=new I,R=0,A=(e-t)/n;for(let f=0;f<=s;f++){let y=[],P=f/s,U=P*(e-t)+t;for(let L=0;L<=i;L++){let X=L/i,F=X*a+o,B=Math.sin(F),Y=Math.cos(F);M.x=U*B,M.y=-P*n+b,M.z=U*Y,h.push(M.x,M.y,M.z),T.set(B,A,Y).normalize(),d.push(T.x,T.y,T.z),u.push(X,1-P),y.push(m++)}_.push(y)}for(let f=0;f<i;f++)for(let y=0;y<s;y++){let P=_[y][f],U=_[y+1][f],L=_[y+1][f+1],X=_[y][f+1];if(t>0||y!==0)c.push(P,U,X),R+=3;if(e>0||y!==s-1)c.push(U,L,X),R+=3}l.addGroup(p,R,0),p+=R}function w(T){let M=m,R=new _t,A=new I,f=0,y=T===!0?t:e,P=T===!0?1:-1;for(let L=1;L<=i;L++)h.push(0,b*P,0),d.push(0,P,0),u.push(0.5,0.5),m++;let U=m;for(let L=0;L<=i;L++){let F=L/i*a+o,B=Math.cos(F),Y=Math.sin(F);A.x=y*Y,A.y=b*P,A.z=y*B,h.push(A.x,A.y,A.z),d.push(0,P,0),R.x=B*0.5+0.5,R.y=Y*0.5*P+0.5,u.push(R.x,R.y),m++}for(let L=0;L<i;L++){let X=M+L,F=U+L;if(T===!0)c.push(F,F+1,X);else c.push(F+1,F,X);f+=3}l.addGroup(p,f,T===!0?1:2),p+=f}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,u=(r-c)/d;return(i+u)/(s-1)}getTangent(t,e){let i=t-0.0001,s=t+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=e||(r.isVector2?new _t:new I);return a.copy(o).sub(r).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,i=[],s=[],r=[],o=new I,a=new Ae;for(let u=0;u<=t;u++){let m=u/t;i[u]=this.getTangentAt(m,new I)}s[0]=new I,r[0]=new I;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(d<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(le(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(a.makeRotationAxis(o,m))}r[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(le(s[0].dot(s[t]),-1,1));if(u/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0)u=-u;for(let m=1;m<=t;m++)s[m].applyMatrix4(a.makeRotationAxis(i[m],u*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Go extends Zn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(t,e=new _t){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=a-this.aX,u=l-this.aY;a=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(a,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Iu extends Go{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Du(){let t=0,e=0,n=0,i=0;function s(r,o,a,l){t=r,e=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,m*=h,s(o,a,u,m)},calc:function(r){let o=r*r,a=o*r;return t+e*r+n*o+i*a}}}var jf=new I,Qf=new I,gh=new Du,_h=new Du,xh=new Du;class An extends Zn{constructor(t=[],e=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else Qf.subVectors(i[0],i[1]).add(i[0]),l=Qf;let h=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else jf.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=jf;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,m=Math.pow(l.distanceToSquared(h),u),_=Math.pow(h.distanceToSquared(d),u),b=Math.pow(d.distanceToSquared(c),u);if(_<0.0001)_=1;if(m<0.0001)m=_;if(b<0.0001)b=_;gh.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,m,_,b),_h.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,m,_,b),xh.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,m,_,b)}else if(this.curveType==="catmullrom")gh.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),_h.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),xh.initCatmullRom(l.z,h.z,d.z,c.z,this.tension);return n.set(gh.calc(a),_h.calc(a),xh.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function tp(t,e,n,i,s){let r=(i-e)*0.5,o=(s-n)*0.5,a=t*t,l=t*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*t+n}function B_(t,e){let n=1-t;return n*n*e}function k_(t,e){return 2*(1-t)*t*e}function z_(t,e){return t*t*e}function wo(t,e,n,i){return B_(t,e)+k_(t,n)+z_(t,i)}function G_(t,e){let n=1-t;return n*n*n*e}function H_(t,e){let n=1-t;return 3*n*n*t*e}function V_(t,e){return 3*(1-t)*t*t*e}function W_(t,e){return t*t*t*e}function To(t,e,n,i,s){return G_(t,e)+H_(t,n)+V_(t,i)+W_(t,s)}class Ul extends Zn{constructor(t=new _t,e=new _t,n=new _t,i=new _t){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new _t){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(To(t,i.x,s.x,r.x,o.x),To(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Lu extends Zn{constructor(t=new I,e=new I,n=new I,i=new I){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(To(t,i.x,s.x,r.x,o.x),To(t,i.y,s.y,r.y,o.y),To(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ol extends Zn{constructor(t=new _t,e=new _t){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ho extends Zn{constructor(t=new I,e=new I){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fl extends Zn{constructor(t=new _t,e=new _t,n=new _t){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(wo(t,i.x,s.x,r.x),wo(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bl extends Zn{constructor(t=new I,e=new I,n=new I){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(wo(t,i.x,s.x,r.x),wo(t,i.y,s.y,r.y),wo(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kl extends Zn{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(tp(o,a.x,l.x,c.x,h.x),tp(o,a.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new _t().fromArray(i))}return this}}var fl=Object.freeze({__proto__:null,ArcCurve:Iu,CatmullRomCurve3:An,CubicBezierCurve:Ul,CubicBezierCurve3:Lu,EllipseCurve:Go,LineCurve:Ol,LineCurve3:Ho,QuadraticBezierCurve:Fl,QuadraticBezierCurve3:Bl,SplineCurve:kl});class Vo extends Zn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,a=r.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];if(n&&n.equals(c))continue;e.push(c),n=c}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new fl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Ao extends Vo{constructor(t){super();if(this.type="Path",this.currentPoint=new _t,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ol(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Fl(this.currentPoint.clone(),new _t(t,e),new _t(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let o=new Ul(this.currentPoint.clone(),new _t(t,e),new _t(n,i),new _t(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new kl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+o,e+a,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,s,r,o,a),this}absellipse(t,e,n,i,s,r,o,a){let l=new Go(t,e,n,i,s,r,o,a);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ps extends Ao{constructor(t){super(t);this.uuid=Ys(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ao().fromJSON(i))}return this}}function X_(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=fm(t,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i)r=J_(t,e,r,n);if(t.length>80*n){a=t[0],l=t[1];let h=a,d=l;for(let u=n;u<s;u+=n){let m=t[u],_=t[u+1];if(m<a)a=m;if(_<l)l=_;if(m>h)h=m;if(_>d)d=_}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Ro(r,o,n,a,l,c,0),o}function fm(t,e,n,i,s){let r;if(s===ax(t,e,n,i)>0)for(let o=e;o<n;o+=i)r=ep(o/i|0,t[o],t[o+1],r);else for(let o=n-i;o>=e;o-=i)r=ep(o/i|0,t[o],t[o+1],r);if(r&&Lr(r,r.next))Po(r),r=r.next;return r}function zs(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(Lr(n,n.next)||Oe(n.prev,n,n.next)===0)){if(Po(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Ro(t,e,n,i,s,r,o){if(!t)return;if(!o&&r)ex(t,i,s,r);let a=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(r?Y_(t,i,s,r):q_(t)){e.push(l.i,t.i,c.i),Po(t),t=c.next,a=c.next;continue}if(t=c,t===a){if(!o)Ro(zs(t),e,n,i,s,r,1);else if(o===1)t=Z_(zs(t),e),Ro(t,e,n,i,s,r,2);else if(o===2)$_(t,e,n,i,s,r);break}}}function q_(t){let e=t.prev,n=t,i=t.next;if(Oe(e,n,i)>=0)return!1;let s=e.x,r=n.x,o=i.x,a=e.y,l=n.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),m=Math.max(a,l,c),_=i.next;while(_!==e){if(_.x>=h&&_.x<=u&&_.y>=d&&_.y<=m&&bo(s,a,r,l,o,c,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Y_(t,e,n,i){let s=t.prev,r=t,o=t.next;if(Oe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,m=Math.min(a,l,c),_=Math.min(h,d,u),b=Math.max(a,l,c),p=Math.max(h,d,u),g=yh(m,_,e,n,i),w=yh(b,p,e,n,i),{prevZ:T,nextZ:M}=t;while(T&&T.z>=g&&M&&M.z<=w){if(T.x>=m&&T.x<=b&&T.y>=_&&T.y<=p&&T!==s&&T!==o&&bo(a,h,l,d,c,u,T.x,T.y)&&Oe(T.prev,T,T.next)>=0)return!1;if(T=T.prevZ,M.x>=m&&M.x<=b&&M.y>=_&&M.y<=p&&M!==s&&M!==o&&bo(a,h,l,d,c,u,M.x,M.y)&&Oe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}while(T&&T.z>=g){if(T.x>=m&&T.x<=b&&T.y>=_&&T.y<=p&&T!==s&&T!==o&&bo(a,h,l,d,c,u,T.x,T.y)&&Oe(T.prev,T,T.next)>=0)return!1;T=T.prevZ}while(M&&M.z<=w){if(M.x>=m&&M.x<=b&&M.y>=_&&M.y<=p&&M!==s&&M!==o&&bo(a,h,l,d,c,u,M.x,M.y)&&Oe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Z_(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!Lr(i,s)&&mm(i,n,n.next,s)&&Co(i,s)&&Co(s,i))e.push(i.i,n.i,s.i),Po(n),Po(n.next),n=t=s;n=n.next}while(n!==t);return zs(n)}function $_(t,e,n,i,s,r){let o=t;do{let a=o.next.next;while(a!==o.prev){if(o.i!==a.i&&sx(o,a)){let l=gm(o,a);o=zs(o,o.next),l=zs(l,l.next),Ro(o,e,n,i,s,r,0),Ro(l,e,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==t)}function J_(t,e,n,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:t.length,c=fm(t,a,l,i,!1);if(c===c.next)c.steiner=!0;s.push(ix(c))}s.sort(K_);for(let r=0;r<s.length;r++)n=j_(s[r],n);return n}function K_(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function j_(t,e){let n=Q_(t,e);if(!n)return e;let i=gm(n,t);return zs(i,i.next),zs(n,n.next)}function Q_(t,e){let n=e,{x:i,y:s}=t,r=-1/0,o;if(Lr(t,n))return n;do{if(Lr(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,o=n.x<n.next.x?n:n.next,d===i)return o}}n=n.next}while(n!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&pm(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(Co(n,t)&&(d<h||d===h&&(n.x>o.x||n.x===o.x&&tx(o,n))))o=n,h=d}n=n.next}while(n!==a);return o}function tx(t,e){return Oe(t.prev,t,e.prev)<0&&Oe(e.next,t,t.next)<0}function ex(t,e,n,i){let s=t;do{if(s.z===0)s.z=yh(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,nx(s)}function nx(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let o=i,a=0;for(let c=0;c<n;c++)if(a++,o=o.nextZ,!o)break;let l=n;while(a>0||l>0&&o){if(a!==0&&(l===0||!o||i.z<=o.z))s=i,i=i.nextZ,a--;else s=o,o=o.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=o}r.nextZ=null,n*=2}while(e>1);return t}function yh(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function ix(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function pm(t,e,n,i,s,r,o,a){return(s-o)*(e-a)>=(t-o)*(r-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function bo(t,e,n,i,s,r,o,a){return!(t===o&&e===a)&&pm(t,e,n,i,s,r,o,a)}function sx(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!rx(t,e)&&(Co(t,e)&&Co(e,t)&&ox(t,e)&&(Oe(t.prev,t,e.prev)||Oe(t,e.prev,e))||Lr(t,e)&&Oe(t.prev,t,t.next)>0&&Oe(e.prev,e,e.next)>0)}function Oe(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Lr(t,e){return t.x===e.x&&t.y===e.y}function mm(t,e,n,i){let s=al(Oe(t,e,n)),r=al(Oe(t,e,i)),o=al(Oe(n,i,t)),a=al(Oe(n,i,e));if(s!==r&&o!==a)return!0;if(s===0&&ol(t,n,e))return!0;if(r===0&&ol(t,i,e))return!0;if(o===0&&ol(n,t,i))return!0;if(a===0&&ol(n,e,i))return!0;return!1}function ol(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function al(t){return t>0?1:t<0?-1:0}function rx(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&mm(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Co(t,e){return Oe(t.prev,t,t.next)<0?Oe(t,e,t.next)>=0&&Oe(t,t.prev,e)>=0:Oe(t,e,t.prev)<0||Oe(t,t.next,e)<0}function ox(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function gm(t,e){let n=bh(t.i,t.x,t.y),i=bh(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function ep(t,e,n,i){let s=bh(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Po(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function bh(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ax(t,e,n,i){let s=0;for(let r=e,o=n-i;r<n;r+=i)s+=(t[o]-t[r])*(t[r+1]+t[o+1]),o=r;return s}class _m{static triangulate(t,e,n=2){return X_(t,e,n)}}class Bs{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return Bs.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];np(t),ip(n,t);let r=t.length;e.forEach(np);for(let a=0;a<e.length;a++)i.push(r),r+=e[a].length,ip(n,e[a]);let o=_m.triangulate(n,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}}function np(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function ip(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class zl extends En{constructor(t=new ps([new _t(0.5,0.5),new _t(-0.5,0.5),new _t(-0.5,-0.5),new _t(0.5,-0.5)]),e={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];r(l)}this.setAttribute("position",new Le(i,3)),this.setAttribute("uv",new Le(s,2)),this.computeVertexNormals();function r(o){let a=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:0.2,m=e.bevelSize!==void 0?e.bevelSize:u-0.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,b=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:lx,w,T=!1,M,R,A,f;if(p){w=p.getSpacedPoints(c),T=!0,d=!1;let it=p.isCatmullRomCurve3?p.closed:!1;M=p.computeFrenetFrames(c,it),R=new I,A=new I,f=new I}if(!d)b=0,u=0,m=0,_=0;let y=o.extractPoints(l),{shape:P,holes:U}=y;if(!Bs.isClockWise(P))P=P.reverse();for(let it=0,ht=U.length;it<ht;it++){let gt=U[it];if(Bs.isClockWise(gt))U[it]=gt.reverse()}function X(it){let bt=it[0];for(let Ct=1;Ct<=it.length;Ct++){let zt=Ct%it.length,Yt=it[zt],he=Yt.x-bt.x,fe=Yt.y-bt.y,ye=he*he+fe*fe,O=Math.max(Math.abs(Yt.x),Math.abs(Yt.y),Math.abs(bt.x),Math.abs(bt.y)),qe=0.000000000000000000010000000000000001*O*O;if(ye<=qe){it.splice(zt,1),Ct--;continue}bt=Yt}}X(P),U.forEach(X);let F=U.length,B=P;for(let it=0;it<F;it++){let ht=U[it];P=P.concat(ht)}function Y(it,ht,gt){if(!ht)Qt("ExtrudeGeometry: vec does not exist");return it.clone().addScaledVector(ht,gt)}let st=P.length;function G(it,ht,gt){let bt,Ct,zt,Yt=it.x-ht.x,he=it.y-ht.y,fe=gt.x-it.x,ye=gt.y-it.y,O=Yt*Yt+he*he,qe=Yt*ye-he*fe;if(Math.abs(qe)>Number.EPSILON){let oe=Math.sqrt(O),He=Math.sqrt(fe*fe+ye*ye),Tt=ht.x-he/oe,Te=ht.y+Yt/oe,jt=gt.x-ye/He,ne=gt.y+fe/He,Ye=((jt-Tt)*ye-(ne-Te)*fe)/(Yt*ye-he*fe);bt=Tt+Yt*Ye-it.x,Ct=Te+he*Ye-it.y;let E=bt*bt+Ct*Ct;if(E<=2)return new _t(bt,Ct);else zt=Math.sqrt(E/2)}else{let oe=!1;if(Yt>Number.EPSILON){if(fe>Number.EPSILON)oe=!0}else if(Yt<-Number.EPSILON){if(fe<-Number.EPSILON)oe=!0}else if(Math.sign(he)===Math.sign(ye))oe=!0;if(oe)bt=-he,Ct=Yt,zt=Math.sqrt(O);else bt=Yt,Ct=he,zt=Math.sqrt(O/2)}return new _t(bt/zt,Ct/zt)}let ot=[];for(let it=0,ht=B.length,gt=ht-1,bt=it+1;it<ht;it++,gt++,bt++){if(gt===ht)gt=0;if(bt===ht)bt=0;ot[it]=G(B[it],B[gt],B[bt])}let H=[],Z,Pt=ot.concat();for(let it=0,ht=F;it<ht;it++){let gt=U[it];Z=[];for(let bt=0,Ct=gt.length,zt=Ct-1,Yt=bt+1;bt<Ct;bt++,zt++,Yt++){if(zt===Ct)zt=0;if(Yt===Ct)Yt=0;Z[bt]=G(gt[bt],gt[zt],gt[Yt])}H.push(Z),Pt=Pt.concat(Z)}let Mt;if(b===0)Mt=Bs.triangulateShape(B,U);else{let it=[],ht=[];for(let gt=0;gt<b;gt++){let bt=gt/b,Ct=u*Math.cos(bt*Math.PI/2),zt=m*Math.sin(bt*Math.PI/2)+_;for(let Yt=0,he=B.length;Yt<he;Yt++){let fe=Y(B[Yt],ot[Yt],zt);if(K(fe.x,fe.y,-Ct),bt===0)it.push(fe)}for(let Yt=0,he=F;Yt<he;Yt++){let fe=U[Yt];Z=H[Yt];let ye=[];for(let O=0,qe=fe.length;O<qe;O++){let oe=Y(fe[O],Z[O],zt);if(K(oe.x,oe.y,-Ct),bt===0)ye.push(oe)}if(bt===0)ht.push(ye)}}Mt=Bs.triangulateShape(it,ht)}let nt=Mt.length,pt=m+_;for(let it=0;it<st;it++){let ht=d?Y(P[it],Pt[it],pt):P[it];if(!T)K(ht.x,ht.y,0);else A.copy(M.normals[0]).multiplyScalar(ht.x),R.copy(M.binormals[0]).multiplyScalar(ht.y),f.copy(w[0]).add(A).add(R),K(f.x,f.y,f.z)}for(let it=1;it<=c;it++)for(let ht=0;ht<st;ht++){let gt=d?Y(P[ht],Pt[ht],pt):P[ht];if(!T)K(gt.x,gt.y,h/c*it);else A.copy(M.normals[it]).multiplyScalar(gt.x),R.copy(M.binormals[it]).multiplyScalar(gt.y),f.copy(w[it]).add(A).add(R),K(f.x,f.y,f.z)}for(let it=b-1;it>=0;it--){let ht=it/b,gt=u*Math.cos(ht*Math.PI/2),bt=m*Math.sin(ht*Math.PI/2)+_;for(let Ct=0,zt=B.length;Ct<zt;Ct++){let Yt=Y(B[Ct],ot[Ct],bt);K(Yt.x,Yt.y,h+gt)}for(let Ct=0,zt=U.length;Ct<zt;Ct++){let Yt=U[Ct];Z=H[Ct];for(let he=0,fe=Yt.length;he<fe;he++){let ye=Y(Yt[he],Z[he],bt);if(!T)K(ye.x,ye.y,h+gt);else K(ye.x,ye.y+w[c-1].y,w[c-1].x+gt)}}}S(),k();function S(){let it=i.length/3;if(d){let ht=0,gt=st*ht;for(let bt=0;bt<nt;bt++){let Ct=Mt[bt];at(Ct[2]+gt,Ct[1]+gt,Ct[0]+gt)}ht=c+b*2,gt=st*ht;for(let bt=0;bt<nt;bt++){let Ct=Mt[bt];at(Ct[0]+gt,Ct[1]+gt,Ct[2]+gt)}}else{for(let ht=0;ht<nt;ht++){let gt=Mt[ht];at(gt[2],gt[1],gt[0])}for(let ht=0;ht<nt;ht++){let gt=Mt[ht];at(gt[0]+st*c,gt[1]+st*c,gt[2]+st*c)}}n.addGroup(it,i.length/3-it,0)}function k(){let it=i.length/3,ht=0;j(B,ht),ht+=B.length;for(let gt=0,bt=U.length;gt<bt;gt++){let Ct=U[gt];j(Ct,ht),ht+=Ct.length}n.addGroup(it,i.length/3-it,1)}function j(it,ht){let gt=it.length;while(--gt>=0){let bt=gt,Ct=gt-1;if(Ct<0)Ct=it.length-1;for(let zt=0,Yt=c+b*2;zt<Yt;zt++){let he=st*zt,fe=st*(zt+1),ye=ht+bt+he,O=ht+Ct+he,qe=ht+Ct+fe,oe=ht+bt+fe;ft(ye,O,qe,oe)}}}function K(it,ht,gt){a.push(it),a.push(ht),a.push(gt)}function at(it,ht,gt){mt(it),mt(ht),mt(gt);let bt=i.length/3,Ct=g.generateTopUV(n,i,bt-3,bt-2,bt-1);Ot(Ct[0]),Ot(Ct[1]),Ot(Ct[2])}function ft(it,ht,gt,bt){mt(it),mt(ht),mt(bt),mt(ht),mt(gt),mt(bt);let Ct=i.length/3,zt=g.generateSideWallUV(n,i,Ct-6,Ct-3,Ct-2,Ct-1);Ot(zt[0]),Ot(zt[1]),Ot(zt[3]),Ot(zt[1]),Ot(zt[2]),Ot(zt[3])}function mt(it){i.push(a[it*3+0]),i.push(a[it*3+1]),i.push(a[it*3+2])}function Ot(it){s.push(it.x),s.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cx(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new fl[i.type]().fromJSON(i);return new zl(n,t.options)}}var lx={generateTopUV:function(t,e,n,i,s){let r=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new _t(r,o),new _t(a,l),new _t(c,h)]},generateSideWallUV:function(t,e,n,i,s,r){let o=e[n*3],a=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],m=e[s*3+1],_=e[s*3+2],b=e[r*3],p=e[r*3+1],g=e[r*3+2];if(Math.abs(a-h)<Math.abs(o-c))return[new _t(o,1-l),new _t(c,1-d),new _t(u,1-_),new _t(b,1-g)];else return[new _t(a,1-l),new _t(h,1-d),new _t(m,1-_),new _t(p,1-g)]}};function cx(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class Fn extends En{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=t/o,d=e/a,u=[],m=[],_=[],b=[];for(let p=0;p<c;p++){let g=p*d-r;for(let w=0;w<l;w++){let T=w*h-s;m.push(T,-g,0),_.push(0,0,1),b.push(w/o),b.push(1-p/a)}}for(let p=0;p<a;p++)for(let g=0;g<o;g++){let w=g+l*p,T=g+l*(p+1),M=g+1+l*(p+1),R=g+1+l*p;u.push(w,T,R),u.push(T,M,R)}this.setIndex(u),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(_,3)),this.setAttribute("uv",new Le(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.width,t.height,t.widthSegments,t.heightSegments)}}class on extends En{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],h=new I,d=new I,u=[],m=[],_=[],b=[];for(let p=0;p<=n;p++){let g=[],w=p/n,T=r+w*o,M=t*Math.cos(T),R=Math.sqrt(t*t-M*M),A=0;if(p===0&&r===0)A=0.5/e;else if(p===n&&a===Math.PI)A=-0.5/e;for(let f=0;f<=e;f++){let y=f/e,P=i+y*s;h.x=-R*Math.cos(P),h.y=M,h.z=R*Math.sin(P),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),b.push(y+A,1-w),g.push(l++)}c.push(g)}for(let p=0;p<n;p++)for(let g=0;g<e;g++){let w=c[p][g+1],T=c[p][g],M=c[p+1][g],R=c[p+1][g+1];if(p!==0||r>0)u.push(w,T,R);if(p!==n-1||a<Math.PI)u.push(T,M,R)}this.setIndex(u),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(_,3)),this.setAttribute("uv",new Le(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ms extends En{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],d=new I,u=new I,m=new I;for(let _=0;_<=n;_++){let b=r+_/n*o;for(let p=0;p<=i;p++){let g=p/i*s;u.x=(t+e*Math.cos(b))*Math.cos(g),u.y=(t+e*Math.cos(b))*Math.sin(g),u.z=e*Math.sin(b),l.push(u.x,u.y,u.z),d.x=t*Math.cos(g),d.y=t*Math.sin(g),m.subVectors(u,d).normalize(),c.push(m.x,m.y,m.z),h.push(p/i),h.push(_/n)}}for(let _=1;_<=n;_++)for(let b=1;b<=i;b++){let p=(i+1)*_+b-1,g=(i+1)*(_-1)+b-1,w=(i+1)*(_-1)+b,T=(i+1)*_+b;a.push(p,g,T),a.push(g,w,T)}this.setIndex(a),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Rn extends En{constructor(t=new Bl(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new I,a=new I,l=new _t,c=new I,h=[],d=[],u=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Le(h,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(u,2));function _(){for(let w=0;w<e;w++)b(w);b(s===!1?e:0),g(),p()}function b(w){c=t.getPointAt(w/e,c);let T=r.normals[w],M=r.binormals[w];for(let R=0;R<=i;R++){let A=R/i*Math.PI*2,f=Math.sin(A),y=-Math.cos(A);a.x=y*T.x+f*M.x,a.y=y*T.y+f*M.y,a.z=y*T.z+f*M.z,a.normalize(),d.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,h.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=e;w++)for(let T=1;T<=i;T++){let M=(i+1)*(w-1)+(T-1),R=(i+1)*w+(T-1),A=(i+1)*w+T,f=(i+1)*(w-1)+T;m.push(M,R,f),m.push(R,A,f)}}function g(){for(let w=0;w<=e;w++)for(let T=0;T<=i;T++)l.x=w/e,l.y=T/i,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Rn(new fl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function $s(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(sp(s))if(s.isRenderTargetTexture)te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(sp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function gn(t){let e={};for(let n=0;n<t.length;n++){let i=$s(t[n]);for(let s in i)e[s]=i[s]}return e}function sp(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function hx(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Nu(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return xe.workingColorSpace}var xm={clone:$s,merge:gn},ux=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wi extends us{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ux,this.fragmentShader=dx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=hx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(i.value);break;case"v2":this.uniforms[n].value=new _t().fromArray(i.value);break;case"v3":this.uniforms[n].value=new I().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ae().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Uu extends Wi{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Js extends us{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zr extends us{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ou extends us{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Fu extends us{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Ar(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function ll(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Ks{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];if(t<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let o=n+r>>>1;if(t<e[o])r=o;else n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Bu extends Ks{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,o=2*e-n;break;case 2402:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,a=2*n-e;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(i-e),_=m*m,b=_*m,p=-d*b+2*d*_-d*m,g=(1+d)*b+(-1.5-2*d)*_+(-0.5+d)*m+1,w=(-1-u)*b+(1.5+u)*_+0.5*m,T=u*b-u*_;for(let M=0;M!==o;++M)s[M]=p*r[c+M]+g*r[l+M]+w*r[a+M]+T*r[h+M];return s}}class ku extends Ks{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=(n-e)/(i-e),h=1-c;for(let d=0;d!==o;++d)s[d]=r[l+d]*h+r[a+d]*c;return s}}class zu extends Ks{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Gu extends Ks{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let m=(n-e)/(i-e),_=1-m;for(let b=0;b!==o;++b)s[b]=r[l+b]*_+r[a+b]*m;return s}let d=o*2,u=t-1;for(let m=0;m!==o;++m){let _=r[l+m],b=r[a+m],p=u*d+m*2,g=h[p],w=h[p+1],T=t*d+m*2,M=c[T],R=c[T+1],A=px(n,e,g,M,i);s[m]=vm(A,_,w,R,b)}return s}}function vm(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function fx(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function px(t,e,n,i,s){let r=(t-e)/(s-e);for(let o=0;o<8;o++){let a=vm(r,e,n,i,s)-t;if(Math.abs(a)<0.0000000001)break;let l=fx(r,e,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class $n{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(ll(t.settings))n.settings={inTangents:Ar(t.settings.inTangents,Array),outTangents:Ar(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ku(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Gu(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(ll(this.settings))rp(this.settings.inTangents,t),rp(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(ll(this.settings))op(this.settings.inTangents,t),op(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Qt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Qt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){Qt("KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){Qt("KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0){if(n_(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(!i){let h=o*n,d=h-n,u=h+n;for(let m=0;m!==n;++m){let _=e[h+m];if(_!==e[d+m]||_!==e[u+m]){a=!0;break}}}else a=!0;if(a){if(o!==r){t[r]=t[o];let h=o*n,d=r*n;for(let u=0;u!==n;++u)e[d+u]=e[h+u]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)e[a+l]=e[o+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,ll(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function rp(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function op(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=2301;class js extends $n{constructor(t,e,n){super(t,e,n)}}js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=2300;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;class Hu extends $n{constructor(t,e,n,i){super(t,e,n,i)}}Hu.prototype.ValueTypeName="color";class Vu extends $n{constructor(t,e,n,i){super(t,e,n,i)}}Vu.prototype.ValueTypeName="number";class Wu extends Ks{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),l=t*o;for(let c=l+o;l!==c;l+=4)Sn.slerpFlat(s,0,r,l-o,r,l,a);return s}}class Gl extends $n{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Wu(this.times,this.values,this.getValueSize(),t)}}Gl.prototype.ValueTypeName="quaternion";Gl.prototype.InterpolantFactoryMethodSmooth=void 0;class Qs extends $n{constructor(t,e,n){super(t,e,n)}}Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=2300;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;class Xu extends $n{constructor(t,e,n,i){super(t,e,n,i)}}Xu.prototype.ValueTypeName="vector";class qu{constructor(t,e,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],m=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var ym=new qu;class Yu{constructor(t){if(this.manager=t!==void 0?t:ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Yu.DEFAULT_MATERIAL_NAME="__DEFAULT";class Hl extends bn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}var vh=new Ae,ap=new I,lp=new I;class Vl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ap.setFromMatrixPosition(t.matrixWorld),e.position.copy(ap),lp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(vh,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);e.multiply(vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var cl=new I,hl=new Sn,pi=new I;class Wl extends bn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(cl,hl,pi),pi.x===1&&pi.y===1&&pi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(cl,hl,pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(cl,hl,pi),pi.x===1&&pi.y===1&&pi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(cl,hl,pi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var os=new I,cp=new _t,hp=new _t;class pn extends Wl{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=Dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(So*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(So*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){os.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,cp,hp),e.subVectors(hp,cp)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(So*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,e-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=t*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class bm extends Vl{constructor(){super(new pn(90,1,0.5,500));this.isPointLightShadow=!0}}class Xl extends Hl{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class ql extends Wl{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class Sm extends Vl{constructor(){super(new ql(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Yl extends Hl{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new Sm}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var Rr=-90,Cr=1;class Wo extends bn{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new pn(Rr,Cr,t,e);i.layers=this.layers,this.add(i);let s=new pn(Rr,Cr,t,e);s.layers=this.layers,this.add(s);let r=new pn(Rr,Cr,t,e);r.layers=this.layers,this.add(r);let o=new pn(Rr,Cr,t,e);o.layers=this.layers,this.add(o);let a=new pn(Rr,Cr,t,e);a.layers=this.layers,this.add(a);let l=new pn(Rr,Cr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,a]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;if(t.isWebGLRenderer===!0)b=t.state.buffers.depth.getReversed();else b=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,3,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,4,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),b&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(h,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Zu extends pn{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var $u="\\[\\]\\.:\\/",mx=new RegExp("["+$u+"]","g"),Ju="[^"+$u+"]",gx="[^"+$u.replace("\\.","")+"]",_x=/((?:WC+[\/:])*)/.source.replace("WC",Ju),xx=/(WCOD+)?/.source.replace("WCOD",gx),vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ju),yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ju),bx=new RegExp("^"+_x+xx+vx+yx+"$"),Sx=["material","materials","bones","map"],ul=["__proto__","constructor","prototype"];class Mm{constructor(t,e,n){let i=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ee{constructor(t,e,n){this.path=e,this.parsedPath=n||Ee.parseTrackName(e),this.node=Ee.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Ee(t,e,n);else return new Ee.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mx,"")}static parseTrackName(t){let e=bx.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Sx.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Ee.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(ul.includes(n)||ul.includes(e.objectIndex)||ul.includes(i)||ul.includes(s)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ee.Composite=Mm;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DM=new Float32Array(1);class Xo{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){if(this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(t,n),this.phi=Math.acos(le(e/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class wm{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}class Zl extends bi{constructor(t,e=null){super();this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(this.domElement!==null)this.disconnect();this.domElement=t}disconnect(){}dispose(){}update(){}}function Ku(t,e,n,i){let s=Mx(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Mx(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)te("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function qm(){let t=null,e=!1,n=null,i=null;function s(r,o){i=t.requestAnimationFrame(s),n(r,o)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function wx(t){let e=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,m=t.createBuffer();t.bindBuffer(c,m),t.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=t.HALF_FLOAT;else if(h instanceof Uint16Array)_=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=t.SHORT;else if(h instanceof Uint32Array)_=t.UNSIGNED_INT;else if(h instanceof Int32Array)_=t.INT;else if(h instanceof Int8Array)_=t.BYTE;else if(h instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(t.bindBuffer(h,l),u.length===0)t.bufferSubData(h,0,d);else{u.sort(s);let m=0;for(let _=1;_<u.length;_++){let b=u[m],p=u[_];if(p.start<=b.start+b.count+1)b.count=Math.max(b.count,p.start+p.count-b.start);else++m,u[m]=p}u.length=m+1;for(let _=0,b=u.length;_<b;_++){let p=u[_];t.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=e.get(l);if(!d||d.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ex=`#ifdef USE_ALPHAHASH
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
#endif`,Ax=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Px=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ix=`#ifdef USE_AOMAP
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
#endif`,Dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lx=`#ifdef USE_BATCHING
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
#endif`,Nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bx=`#ifdef USE_IRIDESCENCE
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
#endif`,kx=`#ifdef USE_BUMPMAP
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
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zx=`#define PI 3.141592653589793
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
} // validated`,$x=`vec3 transformedNormal = objectNormal;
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
#endif`,Jx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t1="gl_FragColor = linearToOutputTexel( gl_FragColor );",e1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u1=`#ifdef USE_GRADIENTMAP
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
}`,d1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,g1=`#ifdef USE_ANISOTROPY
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
#endif`,_1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b1=`PhysicalMaterial material;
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
#endif`,S1=`uniform sampler2D dfgLUT;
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
}`,M1=`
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
#endif`,w1=`#if defined( RE_IndirectDiffuse )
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
#endif`,T1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,A1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N1=`#if defined( USE_POINTS_UV )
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
#endif`,U1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B1=`#if defined( USE_MORPHCOLORS )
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
#endif`,k1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z1=`#ifdef USE_MORPHTARGETS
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
#endif`,G1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Y1=`#ifdef USE_NORMALMAP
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
#endif`,Z1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ev=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cv=`float getShadowMask() {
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
}`,hv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uv=`#ifdef USE_SKINNING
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
#endif`,dv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fv=`#ifdef USE_SKINNING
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
#endif`,pv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_v=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xv=`#ifdef USE_TRANSMISSION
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
#endif`,vv=`#ifdef USE_TRANSMISSION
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tv=`uniform sampler2D t2D;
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`uniform float backgroundBlurriness;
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`#include <common>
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
}`,Iv=`#if DEPTH_PACKING == 3200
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
}`,Dv=`#define DISTANCE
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
}`,Lv=`#define DISTANCE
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`uniform float scale;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Bv=`#include <common>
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
}`,kv=`uniform vec3 diffuse;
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
}`,zv=`#define LAMBERT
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
}`,Gv=`#define LAMBERT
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
}`,Hv=`#define MATCAP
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
}`,Vv=`#define MATCAP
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
}`,Wv=`#define NORMAL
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
}`,Xv=`#define NORMAL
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
}`,qv=`#define PHONG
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
}`,Yv=`#define PHONG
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
}`,Zv=`#define STANDARD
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
}`,$v=`#define STANDARD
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
}`,Jv=`#define TOON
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
}`,Kv=`#define TOON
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
}`,jv=`uniform float size;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,ty=`#include <common>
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
}`,ey=`uniform vec3 color;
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
}`,ny=`uniform float rotation;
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
}`,iy=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Tx,alphahash_pars_fragment:Ex,alphamap_fragment:Ax,alphamap_pars_fragment:Rx,alphatest_fragment:Cx,alphatest_pars_fragment:Px,aomap_fragment:Ix,aomap_pars_fragment:Dx,batching_pars_vertex:Lx,batching_vertex:Nx,begin_vertex:Ux,beginnormal_vertex:Ox,bsdfs:Fx,iridescence_fragment:Bx,bumpmap_pars_fragment:kx,clipping_planes_fragment:zx,clipping_planes_pars_fragment:Gx,clipping_planes_pars_vertex:Hx,clipping_planes_vertex:Vx,color_fragment:Wx,color_pars_fragment:Xx,color_pars_vertex:qx,color_vertex:Yx,common:Zx,defaultnormal_vertex:$x,displacementmap_pars_vertex:Jx,displacementmap_vertex:Kx,emissivemap_fragment:jx,emissivemap_pars_fragment:Qx,colorspace_fragment:t1,colorspace_pars_fragment:e1,envmap_fragment:n1,envmap_common_pars_fragment:i1,envmap_pars_fragment:s1,envmap_pars_vertex:r1,envmap_physical_pars_fragment:g1,envmap_vertex:o1,fog_vertex:a1,fog_pars_vertex:l1,fog_fragment:c1,fog_pars_fragment:h1,gradientmap_pars_fragment:u1,lightmap_pars_fragment:d1,lights_lambert_fragment:f1,lights_lambert_pars_fragment:p1,lights_pars_begin:m1,lights_toon_fragment:_1,lights_toon_pars_fragment:x1,lights_phong_fragment:v1,lights_phong_pars_fragment:y1,lights_physical_fragment:b1,lights_physical_pars_fragment:S1,lights_fragment_begin:M1,lights_fragment_maps:w1,lights_fragment_end:T1,lightprobes_pars_fragment:E1,logdepthbuf_fragment:A1,logdepthbuf_pars_fragment:R1,logdepthbuf_pars_vertex:C1,logdepthbuf_vertex:P1,map_fragment:I1,map_pars_fragment:D1,map_particle_fragment:L1,map_particle_pars_fragment:N1,metalnessmap_fragment:U1,metalnessmap_pars_fragment:O1,morphinstance_vertex:F1,morphcolor_vertex:B1,morphnormal_vertex:k1,morphtarget_pars_vertex:z1,morphtarget_vertex:G1,normal_fragment_begin:H1,normal_fragment_maps:V1,normal_pars_fragment:W1,normal_pars_vertex:X1,normal_vertex:q1,normalmap_pars_fragment:Y1,clearcoat_normal_fragment_begin:Z1,clearcoat_normal_fragment_maps:$1,clearcoat_pars_fragment:J1,iridescence_pars_fragment:K1,opaque_fragment:j1,packing:Q1,premultiplied_alpha_fragment:tv,project_vertex:ev,dithering_fragment:nv,dithering_pars_fragment:iv,roughnessmap_fragment:sv,roughnessmap_pars_fragment:rv,shadowmap_pars_fragment:ov,shadowmap_pars_vertex:av,shadowmap_vertex:lv,shadowmask_pars_fragment:cv,skinbase_vertex:hv,skinning_pars_vertex:uv,skinning_vertex:dv,skinnormal_vertex:fv,specularmap_fragment:pv,specularmap_pars_fragment:mv,tonemapping_fragment:gv,tonemapping_pars_fragment:_v,transmission_fragment:xv,transmission_pars_fragment:vv,uv_pars_fragment:yv,uv_pars_vertex:bv,uv_vertex:Sv,worldpos_vertex:Mv,background_vert:wv,background_frag:Tv,backgroundCube_vert:Ev,backgroundCube_frag:Av,cube_vert:Rv,cube_frag:Cv,depth_vert:Pv,depth_frag:Iv,distance_vert:Dv,distance_frag:Lv,equirect_vert:Nv,equirect_frag:Uv,linedashed_vert:Ov,linedashed_frag:Fv,meshbasic_vert:Bv,meshbasic_frag:kv,meshlambert_vert:zv,meshlambert_frag:Gv,meshmatcap_vert:Hv,meshmatcap_frag:Vv,meshnormal_vert:Wv,meshnormal_frag:Xv,meshphong_vert:qv,meshphong_frag:Yv,meshphysical_vert:Zv,meshphysical_frag:$v,meshtoon_vert:Jv,meshtoon_frag:Kv,points_vert:jv,points_frag:Qv,shadow_vert:ty,shadow_frag:ey,sprite_vert:ny,sprite_frag:iy};class jl extends qn{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Il(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Yn(5,5,5),s=new Wi({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Gs});s.uniforms.tEquirect.value=e;let r=new ke(i,s),o=e.minFilter;if(e.minFilter===Fr)e.minFilter=Xn;return new Wo(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class ed{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Wo(1,10,null),this._boxMesh=new ke(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===Hs||t.mapping===cs){if(this._cubemapMaterial===null)this._cubemapMaterial=Em(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Tm(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Em(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Tm(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Kl(t,e,n){return new jl(t,{minFilter:Fr,generateMipmaps:e,type:yi,colorSpace:_u,depthBuffer:n})}function Hr(t,e,n){return new Wi({name:t,uniforms:e,vertexShader:de.cube_vert,fragmentShader:n,side:mn,blending:Gs,depthTest:!1,depthWrite:!1})}function Tm(t){return Hr(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Em(t){return Hr(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sy=256,Am=256,ry=512;class Ym{constructor(t){this._cubeMapGenerator=new ed(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Fo(6/s),16),sy),o=Math.min(2*r,Am),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Kl(r,!1,!1),n.texture.minFilter=Xn;let h=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=oy();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Hs||t.mapping===cs?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Fo(i),Am),ry);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Kl(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function oy(){return Hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Lt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new _t(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Mi={basic:{uniforms:gn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:gn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:gn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:gn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:gn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ue(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:gn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:gn([Lt.points,Lt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:gn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:gn([Lt.common,Lt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:gn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:gn([Lt.sprite,Lt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:gn([Lt.common,Lt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:gn([Lt.lights,Lt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Mi.physical={uniforms:gn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var $l={r:0,b:0,g:0},ay=new Ae,Zm=new ie;Zm.set(-1,0,0,0,1,0,0,0,1);function ly(t,e,n,i,s,r){let o=new ue(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,m=new WeakMap,_=null;function b(R){let A=R.isScene===!0?R.background:null;if(A&&A.isTexture){let f=A.mapping;if((f===Hs||f===cs||f===No||f===Uo)&&R.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=p(R);else A=e.get(A)}return A}function p(R){let A=R.background,f=m.get(R);if(f===void 0)f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(R,f);let y=R.backgroundBlurriness;if(f.texture!==A||f.version!==A.pmremVersion||f.blurriness!==y){let P=A.image;if(!(P&&(A.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;if(_===null)_=new Ym(t);if(f.renderTarget=_.fromTexture(A,y,f.renderTarget),f.texture!==A){if(f.texture!==null)f.texture.removeEventListener("dispose",f.onTextureDispose);A.addEventListener("dispose",f.onTextureDispose),f.texture=A}f.version=A.pmremVersion,f.blurriness=y}return f.renderTarget.texture}function g(R){let A=!1,f=b(R);if(f===null)T(o,a);else if(f&&f.isColor)T(f,1),A=!0;let y=t.xr.getEnvironmentBlendMode();if(y==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(y==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||A)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function w(R,A){let f=b(A);if(f&&f.isCubeTexture){if(c===void 0)c=new ke(new Yn(1,1,1),new Wi({name:"BackgroundCubeMaterial",uniforms:$s(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,P,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ay.makeRotationFromEuler(A.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Zm);if(c.material.toneMapped=xe.getTransfer(f.colorSpace)!==Pe,h!==f||d!==f.version||u!==t.toneMapping)c.material.needsUpdate=!0,h=f,d=f.version,u=t.toneMapping;c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)}else if(f&&f.isTexture){if(l===void 0)l=new ke(new Fn(2,2),new Wi({name:"BackgroundMaterial",uniforms:$s(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=xe.getTransfer(f.colorSpace)!==Pe,f.matrixAutoUpdate===!0)f.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(f.matrix),h!==f||d!==f.version||u!==t.toneMapping)l.material.needsUpdate=!0,h=f,d=f.version,u=t.toneMapping;l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)}}function T(R,A){R.getRGB($l,Nu(t)),n.buffers.color.setClear($l.r,$l.g,$l.b,A,r)}function M(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(m=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return o},setClearColor:function(R,A=1){o.set(R),a=A,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,T(o,a)},render:g,addToRenderList:w,dispose:M}}function cy(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(L,X,F,B,Y){let st=!1,G=d(L,B,F,X);if(r!==G)r=G,c(r.object);if(st=m(L,B,F,Y),st)_(L,B,F,Y);if(Y!==null)e.update(Y,t.ELEMENT_ARRAY_BUFFER);if(st||o){if(o=!1,M(L,X,F,B),Y!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer)}}function l(){return t.createVertexArray()}function c(L){return t.bindVertexArray(L)}function h(L){return t.deleteVertexArray(L)}function d(L,X,F,B){let Y=B.wireframe===!0,st=i[X.id];if(st===void 0)st={},i[X.id]=st;let G=L.isInstancedMesh===!0?L.id:0,ot=st[G];if(ot===void 0)ot={},st[G]=ot;let H=ot[F.id];if(H===void 0)H={},ot[F.id]=H;let Z=H[Y];if(Z===void 0)Z=u(l()),H[Y]=Z;return Z}function u(L){let X=[],F=[],B=[];for(let Y=0;Y<n;Y++)X[Y]=0,F[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:F,attributeDivisors:B,object:L,attributes:{},index:null}}function m(L,X,F,B){let Y=r.attributes,st=X.attributes,G=0,ot=F.getAttributes();for(let H in ot)if(ot[H].location>=0){let Pt=Y[H],Mt=st[H];if(Mt===void 0){if(H==="instanceMatrix"&&L.instanceMatrix)Mt=L.instanceMatrix;if(H==="instanceColor"&&L.instanceColor)Mt=L.instanceColor}if(Pt===void 0)return!0;if(Pt.attribute!==Mt)return!0;if(Mt&&Pt.data!==Mt.data)return!0;G++}if(r.attributesNum!==G)return!0;if(r.index!==B)return!0;return!1}function _(L,X,F,B){let Y={},st=X.attributes,G=0,ot=F.getAttributes();for(let H in ot)if(ot[H].location>=0){let Pt=st[H];if(Pt===void 0){if(H==="instanceMatrix"&&L.instanceMatrix)Pt=L.instanceMatrix;if(H==="instanceColor"&&L.instanceColor)Pt=L.instanceColor}let Mt={};if(Mt.attribute=Pt,Pt&&Pt.data)Mt.data=Pt.data;Y[H]=Mt,G++}r.attributes=Y,r.attributesNum=G,r.index=B}function b(){let L=r.newAttributes;for(let X=0,F=L.length;X<F;X++)L[X]=0}function p(L){g(L,0)}function g(L,X){let F=r.newAttributes,B=r.enabledAttributes,Y=r.attributeDivisors;if(F[L]=1,B[L]===0)t.enableVertexAttribArray(L),B[L]=1;if(Y[L]!==X)t.vertexAttribDivisor(L,X),Y[L]=X}function w(){let L=r.newAttributes,X=r.enabledAttributes;for(let F=0,B=X.length;F<B;F++)if(X[F]!==L[F])t.disableVertexAttribArray(F),X[F]=0}function T(L,X,F,B,Y,st,G){if(G===!0)t.vertexAttribIPointer(L,X,F,Y,st);else t.vertexAttribPointer(L,X,F,B,Y,st)}function M(L,X,F,B){b();let Y=B.attributes,st=F.getAttributes(),G=X.defaultAttributeValues;for(let ot in st){let H=st[ot];if(H.location>=0){let Z=Y[ot];if(Z===void 0){if(ot==="instanceMatrix"&&L.instanceMatrix)Z=L.instanceMatrix;if(ot==="instanceColor"&&L.instanceColor)Z=L.instanceColor}if(Z!==void 0){let Pt=Z.normalized,Mt=Z.itemSize,nt=e.get(Z);if(nt===void 0)continue;let{buffer:pt,type:S,bytesPerElement:k}=nt,j=S===t.INT||S===t.UNSIGNED_INT||Z.gpuType===Nh;if(Z.isInterleavedBufferAttribute){let K=Z.data,at=K.isInterleavedBuffer===!0?K.stride:K.itemSize,ft=Z.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let mt=0;mt<H.locationSize;mt++)g(H.location+mt,K.meshPerAttribute);if(L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0)B._maxInstanceCount=K.meshPerAttribute*K.count}else for(let mt=0;mt<H.locationSize;mt++)p(H.location+mt);t.bindBuffer(t.ARRAY_BUFFER,pt);for(let mt=0;mt<H.locationSize;mt++)T(H.location+mt,Mt/H.locationSize,S,Pt,at*k,(ft+Mt/H.locationSize*mt)*k,j)}else{if(Z.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)g(H.location+K,Z.meshPerAttribute);if(L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0)B._maxInstanceCount=Z.meshPerAttribute*Z.count}else for(let K=0;K<H.locationSize;K++)p(H.location+K);t.bindBuffer(t.ARRAY_BUFFER,pt);for(let K=0;K<H.locationSize;K++)T(H.location+K,Mt/H.locationSize,S,Pt,Mt*k,Mt/H.locationSize*K*k,j)}}else if(G!==void 0){let Pt=G[ot];if(Pt!==void 0)switch(Pt.length){case 2:t.vertexAttrib2fv(H.location,Pt);break;case 3:t.vertexAttrib3fv(H.location,Pt);break;case 4:t.vertexAttrib4fv(H.location,Pt);break;default:t.vertexAttrib1fv(H.location,Pt)}}}}w()}function R(){P();for(let L in i){let X=i[L];for(let F in X){let B=X[F];for(let Y in B){let st=B[Y];for(let G in st)h(st[G].object),delete st[G];delete B[Y]}}delete i[L]}}function A(L){if(i[L.id]===void 0)return;let X=i[L.id];for(let F in X){let B=X[F];for(let Y in B){let st=B[Y];for(let G in st)h(st[G].object),delete st[G];delete B[Y]}}delete i[L.id]}function f(L){for(let X in i){let F=i[X];for(let B in F){let Y=F[B];if(Y[L.id]===void 0)continue;let st=Y[L.id];for(let G in st)h(st[G].object),delete st[G];delete Y[L.id]}}}function y(L){for(let X in i){let F=i[X],B=L.isInstancedMesh===!0?L.id:0,Y=F[B];if(Y===void 0)continue;for(let st in Y){let G=Y[st];for(let ot in G)h(G[ot].object),delete G[ot];delete Y[st]}if(delete F[B],Object.keys(F).length===0)delete i[X]}}function P(){if(U(),o=!0,r===s)return;r=s,c(r.object)}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:U,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:f,initAttributes:b,enableAttribute:p,disableUnusedAttributes:w}}function hy(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;t.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function uy(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){if(f!==Gi&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(f){let y=f===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(f!==oi&&f!==vi&&!y&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(f){if(f==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";f="mediump"}if(f==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),g=t.getParameter(t.MAX_VERTEX_ATTRIBS),w=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),T=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),R=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:M,maxSamples:R,samples:A}}function dy(t){let e=this,n=null,i=0,s=!1,r=!1,o=new Vn,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,m){let{clippingPlanes:_,clipIntersection:b,clipShadows:p}=d,g=t.get(d);if(!s||_===null||_.length===0||r&&!p)if(r)h(null);else c();else{let w=r?0:i,T=w*4,M=g.clippingState||null;l.value=M,M=h(_,u,T,m);for(let R=0;R!==T;++R)M[R]=n[R];g.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=w}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(d,u,m,_){let b=d!==null?d.length:0,p=null;if(b!==0){if(p=l.value,_!==!0||p===null){let g=m+b*4,w=u.matrixWorldInverse;if(a.getNormalMatrix(w),p===null||p.length<g)p=new Float32Array(g);for(let T=0,M=m;T!==b;++T,M+=4)o.copy(d[T]).applyMatrix4(w,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var Rm=256,fy=3,py=20,$m=256,Jm=16,my=3,gy=new I,_y=new ue;class Gr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ed(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:o=gy}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:m}=a,_=t.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null)t.background=a.getClearColor(_y);let b=new Wo(n,i,c);if(b.position.copy(o),b.update(a,t),a.autoClear=h,a.autoClearColor=d,a.autoClearDepth=u,a.autoClearStencil=m,t.background=_,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rm,Fo(t))}_fromTexture(t,e){if(t.mapping===Hs||t.mapping===cs)this._setSize(t.image.length===0?Rm:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Kl(t,!1,!1),n=Math.log2(t)-fy;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Kl(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=xy(),this._integrationMaterial=vy();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Jm);for(let r=0;r<=n;r++){let o=Gr.lodToRoughness(r,n);if(r>n-my)s.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let a=o>0?Math.log2(e)+0.5*Math.log2(6/($m*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=yy();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function xy(){return Hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$m}u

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
	`)}function vy(){return Hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jm}},`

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
	`)}function yy(){return Hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${py}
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
	`)}function by(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,m=!1){if(u===null||u===void 0)return null;if(m)return o(u);return r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===No||m===Uo)if(e.has(u)){let _=e.get(u).texture;return a(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let b=new jl(_.height);return b.fromEquirectangularTexture(t,u),e.set(u,b),u.addEventListener("dispose",c),a(b.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,_=m===No||m===Uo,b=m===Hs||m===cs;if(_||b){let p=n.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g){if(i===null)i=new Gr(t);return p=_?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),p.texture}else if(p!==void 0)return p.texture;else{let w=u.image;if(_&&w&&w.height>0||b&&w&&l(w)){if(i===null)i=new Gr(t);return p=_?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),u.addEventListener("dispose",h),p.texture}else return null}}}return u}function a(u,m){if(m===No)u.mapping=Hs;else if(m===Uo)u.mapping=cs;return u}function l(u){let m=0,_=6;for(let b=0;b<_;b++)if(u[b]!==void 0)m++;return m===_}function c(u){let m=u.target;m.removeEventListener("dispose",c);let _=e.get(m);if(_!==void 0)e.delete(m),_.dispose()}function h(u){let m=u.target;m.removeEventListener("dispose",h);let _=n.get(m);if(_!==void 0)n.delete(m),_.dispose()}function d(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function Sy(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)mi("WebGLRenderer: "+i+" extension not supported.");return s}}}function My(t,e,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((_)=>delete s[_]);function a(_){l(_.target)}function l(_){if(_.index!==null)e.remove(_.index);for(let p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let b=r.get(_);if(b)e.remove(b),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,b){if(s[b.id]!==void 0)return b;return b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),n.memory.geometries++,b}function h(_){let b=_.attributes;for(let p in b)e.update(b[p],t.ARRAY_BUFFER)}function d(_){let b=_.index,p=_.attributes.position,g=0;if(p===void 0)return;let w=b!==null?b.count:p.count-1,M=new(p.count>=65535?Al:El)(Math.ceil(w/3)*6,1),R=M.array;if(b!==null){let f=b.array;g=b.version;for(let y=0,P=0;y<w;y+=3){let U=f[y+0],L=f[y+1],X=f[y+2];R[P++]=U,R[P++]=L,R[P++]=L,R[P++]=X,R[P++]=X,R[P++]=U}}else{g=p.version;for(let f=0,y=0;f<w;f+=3){let P=f+0,U=f+1,L=f+2;R[y++]=P,R[y++]=U,R[y++]=U,R[y++]=L,R[y++]=L,R[y++]=P}}M.version=g;let A=r.get(_);if(A)e.remove(A);r.set(_,M)}function u(_){let b=r.get(_);if(b){let p=_.index;if(p!==null){if(b.version<p.version)d(_)}}else d(_);return r.get(_)}function m(){for(let _ in s){let b=s[_].deref();if(b!==void 0)l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function wy(t,e,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){t.drawElements(i,u,r,d*o),n.update(u,i,1)}function c(d,u,m){if(m===0)return;t.drawElementsInstanced(i,u,r,d*o,m),n.update(u,i,m)}function h(d,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,m);let b=0;for(let p=0;p<m;p++)b+=u[p];n.update(b,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ty(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Ey(t,e,n){let i=new WeakMap,s=new Ne;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let P=function(){f.dispose(),i.delete(a),a.removeEventListener("dispose",P)};if(u!==void 0)u.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],T=0;if(m===!0)T=1;if(_===!0)T=2;if(b===!0)T=3;let M=a.attributes.position.count*T,R=1;if(M>e.maxTextureSize)R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize;let A=new Float32Array(M*R*4*d),f=new wl(A,M,R,d);f.type=vi,f.needsUpdate=!0;let y=T*4;for(let U=0;U<d;U++){let L=p[U],X=g[U],F=w[U],B=M*R*4*U;for(let Y=0;Y<L.count;Y++){let st=Y*y;if(m===!0)s.fromBufferAttribute(L,Y),A[B+st+0]=s.x,A[B+st+1]=s.y,A[B+st+2]=s.z,A[B+st+3]=0;if(_===!0)s.fromBufferAttribute(X,Y),A[B+st+4]=s.x,A[B+st+5]=s.y,A[B+st+6]=s.z,A[B+st+7]=0;if(b===!0)s.fromBufferAttribute(F,Y),A[B+st+8]=s.x,A[B+st+9]=s.y,A[B+st+10]=s.z,A[B+st+11]=F.itemSize===4?s.w:1}}u={count:d,texture:f,size:new _t(M,R)},i.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let m=0;for(let b=0;b<c.length;b++)m+=c[b];let _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function Ay(t,e,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h)e.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let m=c.skeleton;if(r.get(m)!==h)m.update(),r.set(m,h)}return u}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var Ry={[Ah]:"LINEAR_TONE_MAPPING",[Rh]:"REINHARD_TONE_MAPPING",[Ch]:"CINEON_TONE_MAPPING",[Lo]:"ACES_FILMIC_TONE_MAPPING",[Ih]:"AGX_TONE_MAPPING",[Dh]:"NEUTRAL_TONE_MAPPING",[Ph]:"CUSTOM_TONE_MAPPING"};function Cy(t,e,n,i,s,r){let o=new qn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new En;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let d=new Uu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ke(h,d),m=new ql(-1,1,1,-1,0,1),_=null,b=null,p=!1,g,w=null,T=[],M=!1,R=performance.now();this.setSize=function(A,f){if(o.setSize(A,f),a!==null)a.setSize(A,f);if(l!==null)l.setSize(A,f);for(let y=0;y<T.length;y++){let P=T[y];if(P.setSize)P.setSize(A,f)}},this.setEffects=function(A){T=A,M=T.length>0&&T[0].isRenderPass===!0;let{width:f,height:y}=o;if(T.length>0&&a===null)a=new qn(f,y,{type:yi,depthBuffer:!1,stencilBuffer:!1}),l=new qn(f,y,{type:yi,depthBuffer:!1,stencilBuffer:!1});let P=s===!0&&T.some((U)=>U.needsDepthTexture===!0);if(P!==(o.depthTexture!==null)){if(P===!0&&c===null){if(c=new fs(f,y),r===!0)c.format=Hi,c.type=Vs}o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P}for(let U=0;U<T.length;U++){let L=T[U];if(L.setSize)L.setSize(f,y);if(P&&L.needsDepthTexture===!0&&L.setDepthTexture)L.setDepthTexture(c)}},this.begin=function(A,f){if(p)return!1;if(A.toneMapping===xi&&T.length===0)return!1;if(w=f,f!==null){let{width:y,height:P}=f;if(o.width!==y||o.height!==P)this.setSize(y,P)}if(M===!1)A.setRenderTarget(o);return g=A.toneMapping,A.toneMapping=xi,!0},this.hasRenderPass=function(){return M},this.end=function(A){A.toneMapping=g,p=!0;let f=performance.now(),y=(f-R)/1000;R=f;let P=o,U=a;for(let L=0;L<T.length;L++){let X=T[L];if(X.enabled===!1)continue;if(X.render(A,U,P,y),X.needsSwap!==!1)P=U,U=U===a?l:a}if(_!==A.outputColorSpace||b!==A.toneMapping){if(_=A.outputColorSpace,b=A.toneMapping,d.defines={},xe.getTransfer(_)===Pe)d.defines.SRGB_TRANSFER="";let L=Ry[b];if(L)d.defines[L]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,A.setRenderTarget(w),A.render(u,m),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var Km=new rn,jm=new fs(1,1),Qm=new Ll(1),tg=new wl,eg=new Pu,ng=new Il,Cm=[],Pm=[],Im=new Float32Array(16),Dm=new Float32Array(9),Lm=new Float32Array(4);function Vr(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Cm[s];if(r===void 0)r=new Float32Array(s),Cm[s]=r;if(e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function $e(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Je(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Ql(t,e){let n=Pm[e];if(n===void 0)n=new Int32Array(e),Pm[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Py(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function Iy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if($e(n,e))return;t.uniform2fv(this.addr,e),Je(n,e)}}function Dy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if($e(n,e))return;t.uniform3fv(this.addr,e),Je(n,e)}}function Ly(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if($e(n,e))return;t.uniform4fv(this.addr,e),Je(n,e)}}function Ny(t,e){let n=this.cache,i=e.elements;if(i===void 0){if($e(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Je(n,e)}else{if($e(n,i))return;Lm.set(i),t.uniformMatrix2fv(this.addr,!1,Lm),Je(n,i)}}function Uy(t,e){let n=this.cache,i=e.elements;if(i===void 0){if($e(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Je(n,e)}else{if($e(n,i))return;Dm.set(i),t.uniformMatrix3fv(this.addr,!1,Dm),Je(n,i)}}function Oy(t,e){let n=this.cache,i=e.elements;if(i===void 0){if($e(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Je(n,e)}else{if($e(n,i))return;Im.set(i),t.uniformMatrix4fv(this.addr,!1,Im),Je(n,i)}}function Fy(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function By(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if($e(n,e))return;t.uniform2iv(this.addr,e),Je(n,e)}}function ky(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if($e(n,e))return;t.uniform3iv(this.addr,e),Je(n,e)}}function zy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if($e(n,e))return;t.uniform4iv(this.addr,e),Je(n,e)}}function Gy(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function Hy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if($e(n,e))return;t.uniform2uiv(this.addr,e),Je(n,e)}}function Vy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if($e(n,e))return;t.uniform3uiv(this.addr,e),Je(n,e)}}function Wy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if($e(n,e))return;t.uniform4uiv(this.addr,e),Je(n,e)}}function tc(t){if(t.version===0)t.compareFunction=bu,t.needsUpdate=!0;return t}function Xy(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=tc(jm);else r=Km;n.setTexture2D(e||r,s)}function qy(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||eg,s)}function Yy(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=tc(Qm);else r=ng;n.setTextureCube(e||r,s)}function Zy(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||tg,s)}function $y(t){switch(t){case 5126:return Py;case 35664:return Iy;case 35665:return Dy;case 35666:return Ly;case 35674:return Ny;case 35675:return Uy;case 35676:return Oy;case 5124:case 35670:return Fy;case 35667:case 35671:return By;case 35668:case 35672:return ky;case 35669:case 35673:return zy;case 5125:return Gy;case 36294:return Hy;case 36295:return Vy;case 36296:return Wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Xy;case 35679:case 36299:case 36307:return qy;case 35680:case 36300:case 36308:case 36293:return Yy;case 36289:case 36303:case 36311:case 36292:return Zy}}function Jy(t,e){t.uniform1fv(this.addr,e)}function Ky(t,e){let n=Vr(e,this.size,2);t.uniform2fv(this.addr,n)}function jy(t,e){let n=Vr(e,this.size,3);t.uniform3fv(this.addr,n)}function Qy(t,e){let n=Vr(e,this.size,4);t.uniform4fv(this.addr,n)}function tb(t,e){let n=Vr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function eb(t,e){let n=Vr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function nb(t,e){let n=Vr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function ib(t,e){t.uniform1iv(this.addr,e)}function sb(t,e){t.uniform2iv(this.addr,e)}function rb(t,e){t.uniform3iv(this.addr,e)}function ob(t,e){t.uniform4iv(this.addr,e)}function ab(t,e){t.uniform1uiv(this.addr,e)}function lb(t,e){t.uniform2uiv(this.addr,e)}function cb(t,e){t.uniform3uiv(this.addr,e)}function hb(t,e){t.uniform4uiv(this.addr,e)}function ub(t,e,n){let i=this.cache,s=e.length,r=Ql(n,s);if(!$e(i,r))t.uniform1iv(this.addr,r),Je(i,r);let o;if(this.type===t.SAMPLER_2D_SHADOW)o=tc(jm);else o=Km;for(let a=0;a!==s;++a)n.setTexture2D(e[a]||o,r[a])}function db(t,e,n){let i=this.cache,s=e.length,r=Ql(n,s);if(!$e(i,r))t.uniform1iv(this.addr,r),Je(i,r);for(let o=0;o!==s;++o)n.setTexture3D(e[o]||eg,r[o])}function fb(t,e,n){let i=this.cache,s=e.length,r=Ql(n,s);if(!$e(i,r))t.uniform1iv(this.addr,r),Je(i,r);let o;if(this.type===t.SAMPLER_CUBE_SHADOW)o=tc(Qm);else o=ng;for(let a=0;a!==s;++a)n.setTextureCube(e[a]||o,r[a])}function pb(t,e,n){let i=this.cache,s=e.length,r=Ql(n,s);if(!$e(i,r))t.uniform1iv(this.addr,r),Je(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||tg,r[o])}function mb(t){switch(t){case 5126:return Jy;case 35664:return Ky;case 35665:return jy;case 35666:return Qy;case 35674:return tb;case 35675:return eb;case 35676:return nb;case 5124:case 35670:return ib;case 35667:case 35671:return sb;case 35668:case 35672:return rb;case 35669:case 35673:return ob;case 5125:return ab;case 36294:return lb;case 36295:return cb;case 36296:return hb;case 35678:case 36198:case 36298:case 36306:case 35682:return ub;case 35679:case 36299:case 36307:return db;case 35680:case 36300:case 36308:case 36293:return fb;case 36289:case 36303:case 36311:case 36292:return pb}}class ig{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$y(e.type)}}class sg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mb(e.type)}}class rg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(t,e[o.id],n)}}}var ju=/(\w+)(\])?(\[|\.)?/g;function Nm(t,e){t.seq.push(e),t.map[e.id]=e}function gb(t,e,n){let i=t.name,s=i.length;ju.lastIndex=0;while(!0){let r=ju.exec(i),o=ju.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){Nm(n,c===void 0?new ig(a,t,e):new sg(a,t,e));break}else{let d=n.map[a];if(d===void 0)d=new rg(a),Nm(n,d);n=d}}}class Zo{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=t.getActiveUniform(e,r),a=t.getUniformLocation(e,o.name);gb(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let o=e[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function Um(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var _b=37297,xb=0;function vb(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Om=new ie;function yb(t){xe._getMatrix(Om,xe.workingColorSpace,t);let e=`mat3( ${Om.elements.map((n)=>n.toFixed(4))} )`;switch(xe.getTransfer(t)){case xu:return[e,"LinearTransferOETF"];case Pe:return[e,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Fm(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+vb(t.getShaderSource(e),a)}else return r}function bb(t,e){let n=yb(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sb={[Ah]:"Linear",[Rh]:"Reinhard",[Ch]:"Cineon",[Lo]:"ACESFilmic",[Ih]:"AgX",[Dh]:"Neutral",[Ph]:"Custom"};function Mb(t,e){let n=Sb[e];if(n===void 0)return te("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Jl=new I;function wb(){xe.getLuminanceCoefficients(Jl);let t=Jl.x.toFixed(4),e=Jl.y.toFixed(4),n=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Tb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function Eb(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function Ab(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;if(r.type===t.FLOAT_MAT2)a=2;if(r.type===t.FLOAT_MAT3)a=3;if(r.type===t.FLOAT_MAT4)a=4;n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Yo(t){return t!==""}function Bm(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function km(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rb=/^[ \t]*#include +<([\w\d./]+)>/gm;function td(t){return t.replace(Rb,Cb)}function Cb(t,e){let n=de[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return td(n)}var Pb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zm(t){return t.replace(Pb,Ib)}function Ib(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gm(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var Db={[Io]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function Lb(t){return Db[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Nb={[cs]:"ENVMAP_MODE_REFRACTION"};function Ub(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Nb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ob={[Gp]:"ENVMAP_BLENDING_MULTIPLY",[Hp]:"ENVMAP_BLENDING_MIX",[Vp]:"ENVMAP_BLENDING_ADD"};function Fb(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return Ob[t.combine]||"ENVMAP_BLENDING_NONE"}function Bb(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=Lb(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ub(n),d=Fb(n),u=Tb(n),m=Eb(r),_=s.createProgram(),b,p,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Yo).join(`
`),b.length>0)b+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Yo).join(`
`),p.length>0)p+=`
`}else b=[Gm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),p=[Gm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==xi?"#define TONE_MAPPING":"",n.toneMapping!==xi?de.tonemapping_pars_fragment:"",n.toneMapping!==xi?Mb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,bb("linearToOutputTexel",n.outputColorSpace),wb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Yo).join(`
`);if(o=td(o),o=Bm(o,n),o=km(o,n),a=td(a),a=Bm(a,n),a=km(a,n),o=zm(o),a=zm(a),n.isRawShaderMaterial!==!0)g=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",n.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let w=g+b+o,T=g+p+a,M=Um(s,s.VERTEX_SHADER,w),R=Um(s,s.FRAGMENT_SHADER,T);if(s.attachShader(_,M),s.attachShader(_,R),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function A(U){if(t.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",X=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(R)||"",B=L.trim(),Y=X.trim(),st=F.trim(),G=!0,ot=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,_,M,R);else{let H=Fm(s,M,"vertex"),Z=Fm(s,R,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+B+`
`+H+`
`+Z)}else if(B!=="")te("WebGLProgram: Program Info Log:",B);else if(Y===""||st==="")ot=!1;if(ot)U.diagnostics={runnable:G,programLog:B,vertexShader:{log:Y,prefix:b},fragmentShader:{log:st,prefix:p}}}s.deleteShader(M),s.deleteShader(R),f=new Zo(s,_),y=Ab(s,_)}let f;this.getUniforms=function(){if(f===void 0)A(this);return f};let y;this.getAttributes=function(){if(y===void 0)A(this);return y};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(P===!1)P=s.getProgramParameter(_,_b);return P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=R,this}var kb=0;class og{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new ag(t),e.set(t,n);return n}}class ag{constructor(t){this.id=kb++,this.code=t,this.usedTimes=0}}function zb(t){return t===Xs||t===bl||t===Sl}function Gb(t,e,n,i,s,r){let o=new Tl,a=new og,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){if(l.add(f),f===0)return"uv";return`uv${f}`}function _(f,y,P,U,L,X){let F=U.fog,B=L.geometry,Y=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?U.environment:null,st=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,G=e.get(f.envMap||Y,st),ot=u[f.type],H=i.precision;if(f.precision!==null){if(H=i.getMaxPrecision(f.precision),H!==f.precision)te("WebGLProgram.getParameters:",f.precision,"not supported, using",H,"instead.")}let Z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Pt=Z!==void 0?Z.length:0,Mt=0;if(B.morphAttributes.position!==void 0)Mt=1;if(B.morphAttributes.normal!==void 0)Mt=2;if(B.morphAttributes.color!==void 0)Mt=3;let nt,pt,S,k;if(ot){let Dt=Mi[ot];nt=Dt.vertexShader,pt=Dt.fragmentShader}else{nt=f.vertexShader,pt=f.fragmentShader;let Dt=a.getVertexShaderStage(f),pe=a.getFragmentShaderStage(f);a.update(f,Dt,pe),S=Dt.id,k=pe.id}let j=t.getRenderTarget(),K=t.state.buffers.depth.getReversed(),at=L.isInstancedMesh===!0,ft=L.isBatchedMesh===!0,mt=!!f.map,Ot=!!f.matcap,it=!!G,ht=it&&G.isPMREMTexture===!0,gt=!!f.aoMap,bt=!!f.lightMap,Ct=!!f.bumpMap&&f.wireframe===!1,zt=!!f.normalMap,Yt=!!f.displacementMap,he=!!f.emissiveMap,fe=!!f.metalnessMap,ye=!!f.roughnessMap,O=f.anisotropy>0,qe=f.clearcoat>0,oe=f.diffuseRoughness>0,He=f.dispersion>0,Tt=f.retroreflectivity>0,Te=f.iridescence>0,jt=f.sheen>0,ne=f.transmission>0,Ye=O&&!!f.anisotropyMap,E=qe&&!!f.clearcoatMap,x=qe&&!!f.clearcoatNormalMap,V=qe&&!!f.clearcoatRoughnessMap,dt=oe&&!!f.diffuseRoughnessMap,ct=Te&&!!f.iridescenceMap,yt=Te&&!!f.iridescenceThicknessMap,Et=jt&&!!f.sheenColorMap,Q=jt&&!!f.sheenRoughnessMap,rt=!!f.specularMap,wt=!!f.specularColorMap,Jt=!!f.specularIntensityMap,C=ne&&!!f.transmissionMap,tt=ne&&!!f.thicknessMap,ut=!!f.gradientMap,xt=!!f.alphaMap,It=f.alphaTest>0,Nt=!!f.alphaHash,kt=!!f.extensions,St=xi;if(f.toneMapped){if(j===null||j.isXRRenderTarget===!0)St=t.toneMapping}let ae=ht?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Zt={shaderID:ot,shaderType:f.type,shaderName:f.name,vertexShader:nt,fragmentShader:pt,defines:f.defines,customVertexShaderID:S,customFragmentShaderID:k,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:H,batching:ft,batchingColor:ft&&L._colorsTexture!==null,instancing:at,instancingColor:at&&L.instanceColor!==null,instancingMorph:at&&L.morphTexture!==null,outputColorSpace:j===null?t.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:mt,matcap:Ot,envMap:it,envMapMode:it&&G.mapping,envMapPMREM:ht,envMapMaxLod:ht?ae.length-1:null,envMapSize:ht?ae[0].width:null,aoMap:gt,lightMap:bt,bumpMap:Ct,normalMap:zt,displacementMap:Yt,emissiveMap:he,normalMapObjectSpace:zt&&f.normalMapType===tm,normalMapTangentSpace:zt&&f.normalMapType===gu,packedNormalMap:zt&&f.normalMapType===gu&&zb(f.normalMap.format),metalnessMap:fe,roughnessMap:ye,anisotropy:O,anisotropyMap:Ye,clearcoat:qe,clearcoatMap:E,clearcoatNormalMap:x,clearcoatRoughnessMap:V,diffuseRoughness:oe,diffuseRoughnessMap:dt,dispersion:He,retroreflection:Tt,iridescence:Te,iridescenceMap:ct,iridescenceThicknessMap:yt,sheen:jt,sheenColorMap:Et,sheenRoughnessMap:Q,specularMap:rt,specularColorMap:wt,specularIntensityMap:Jt,transmission:ne,transmissionMap:C,thicknessMap:tt,gradientMap:ut,opaque:f.transparent===!1&&f.blending===Do&&f.alphaToCoverage===!1,alphaMap:xt,alphaTest:It,alphaHash:Nt,combine:f.combine,mapUv:mt&&m(f.map.channel),aoMapUv:gt&&m(f.aoMap.channel),lightMapUv:bt&&m(f.lightMap.channel),bumpMapUv:Ct&&m(f.bumpMap.channel),normalMapUv:zt&&m(f.normalMap.channel),displacementMapUv:Yt&&m(f.displacementMap.channel),emissiveMapUv:he&&m(f.emissiveMap.channel),metalnessMapUv:fe&&m(f.metalnessMap.channel),roughnessMapUv:ye&&m(f.roughnessMap.channel),anisotropyMapUv:Ye&&m(f.anisotropyMap.channel),clearcoatMapUv:E&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:Q&&m(f.sheenRoughnessMap.channel),specularMapUv:rt&&m(f.specularMap.channel),specularColorMapUv:wt&&m(f.specularColorMap.channel),specularIntensityMapUv:Jt&&m(f.specularIntensityMap.channel),transmissionMapUv:C&&m(f.transmissionMap.channel),thicknessMapUv:tt&&m(f.thicknessMap.channel),alphaMapUv:xt&&m(f.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(zt||O),vertexNormals:!!B.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(mt||xt),fog:!!F,useFog:f.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||B.attributes.normal===void 0&&zt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:K,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:Mt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter((Dt)=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:St,decodeVideoTexture:mt&&f.map.isVideoTexture===!0&&xe.getTransfer(f.map.colorSpace)===Pe,decodeVideoTextureEmissive:he&&f.emissiveMap.isVideoTexture===!0&&xe.getTransfer(f.emissiveMap.colorSpace)===Pe,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Wn,flipSided:f.side===mn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:kt&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&f.extensions.multiDraw===!0||ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function b(f){let y=[];if(f.shaderID)y.push(f.shaderID);else y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID);if(f.defines!==void 0)for(let P in f.defines)y.push(P),y.push(f.defines[P]);if(f.isRawShaderMaterial===!1)p(y,f),g(y,f);return y.push(f.customProgramCacheKey),y.join()}function p(f,y){f.push(y.precision),f.push(y.outputColorSpace),f.push(y.envMapMode),f.push(y.envMapPMREM),f.push(y.envMapMaxLod),f.push(y.envMapSize),f.push(y.mapUv),f.push(y.alphaMapUv),f.push(y.lightMapUv),f.push(y.aoMapUv),f.push(y.bumpMapUv),f.push(y.normalMapUv),f.push(y.displacementMapUv),f.push(y.emissiveMapUv),f.push(y.metalnessMapUv),f.push(y.roughnessMapUv),f.push(y.anisotropyMapUv),f.push(y.clearcoatMapUv),f.push(y.clearcoatNormalMapUv),f.push(y.clearcoatRoughnessMapUv),f.push(y.diffuseRoughnessMapUv),f.push(y.iridescenceMapUv),f.push(y.iridescenceThicknessMapUv),f.push(y.sheenColorMapUv),f.push(y.sheenRoughnessMapUv),f.push(y.specularMapUv),f.push(y.specularColorMapUv),f.push(y.specularIntensityMapUv),f.push(y.transmissionMapUv),f.push(y.thicknessMapUv),f.push(y.combine),f.push(y.fogExp2),f.push(y.sizeAttenuation),f.push(y.morphTargetsCount),f.push(y.numSunLights),f.push(y.numDirLights),f.push(y.numPointLights),f.push(y.numSpotLights),f.push(y.numSpotLightMaps),f.push(y.numHemiLights),f.push(y.numRectAreaLights),f.push(y.numSunLightShadows),f.push(y.numDirLightShadows),f.push(y.numPointLightShadows),f.push(y.numSpotLightShadows),f.push(y.numSpotLightShadowsWithMaps),f.push(y.numLightProbeGrids),f.push(y.shadowMapType),f.push(y.toneMapping),f.push(y.numClippingPlanes),f.push(y.numClipIntersection),f.push(y.depthPacking)}function g(f,y){if(o.disableAll(),y.instancing)o.enable(0);if(y.instancingColor)o.enable(1);if(y.instancingMorph)o.enable(2);if(y.matcap)o.enable(3);if(y.envMap)o.enable(4);if(y.normalMapObjectSpace)o.enable(5);if(y.normalMapTangentSpace)o.enable(6);if(y.clearcoat)o.enable(7);if(y.iridescence)o.enable(8);if(y.alphaTest)o.enable(9);if(y.vertexColors)o.enable(10);if(y.vertexAlphas)o.enable(11);if(y.vertexUv1s)o.enable(12);if(y.vertexUv2s)o.enable(13);if(y.vertexUv3s)o.enable(14);if(y.vertexTangents)o.enable(15);if(y.anisotropy)o.enable(16);if(y.alphaHash)o.enable(17);if(y.batching)o.enable(18);if(y.dispersion)o.enable(19);if(y.retroreflection)o.enable(24);if(y.diffuseRoughness)o.enable(25);if(y.batchingColor)o.enable(20);if(y.gradientMap)o.enable(21);if(y.packedNormalMap)o.enable(22);if(y.vertexNormals)o.enable(23);if(f.push(o.mask),o.disableAll(),y.fog)o.enable(0);if(y.useFog)o.enable(1);if(y.flatShading)o.enable(2);if(y.logarithmicDepthBuffer)o.enable(3);if(y.reversedDepthBuffer)o.enable(4);if(y.skinning)o.enable(5);if(y.morphTargets)o.enable(6);if(y.morphNormals)o.enable(7);if(y.morphColors)o.enable(8);if(y.premultipliedAlpha)o.enable(9);if(y.shadowMapEnabled)o.enable(10);if(y.doubleSided)o.enable(11);if(y.flipSided)o.enable(12);if(y.useDepthPacking)o.enable(13);if(y.dithering)o.enable(14);if(y.transmission)o.enable(15);if(y.sheen)o.enable(16);if(y.opaque)o.enable(17);if(y.pointsUvs)o.enable(18);if(y.decodeVideoTexture)o.enable(19);if(y.decodeVideoTextureEmissive)o.enable(20);if(y.alphaToCoverage)o.enable(21);if(y.numLightProbeGrids>0)o.enable(22);if(y.hasPositionAttribute)o.enable(23);f.push(o.mask)}function w(f){let y=u[f.type],P;if(y){let U=Mi[y];P=xm.clone(U.uniforms)}else P=f.uniforms;return P}function T(f,y){let P=h.get(y);if(P!==void 0)++P.usedTimes;else P=new Bb(t,y,f,s),c.push(P),h.set(y,P);return P}function M(f){if(--f.usedTimes===0){let y=c.indexOf(f);c[y]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function R(f){a.remove(f)}function A(){a.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:w,acquireProgram:T,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:A}}function Hb(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);if(a===void 0)a={},t.set(o,a);return a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Vb(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function Hm(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function Vm(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(u){let m=0;if(u.isInstancedMesh)m+=2;if(u.isSkinnedMesh)m+=1;return m}function a(u,m,_,b,p,g){let w=t[e];if(w===void 0)w={id:u.id,object:u,geometry:m,material:_,materialVariant:o(u),groupOrder:b,renderOrder:u.renderOrder,z:p,group:g},t[e]=w;else w.id=u.id,w.object=u,w.geometry=m,w.material=_,w.materialVariant=o(u),w.groupOrder=b,w.renderOrder=u.renderOrder,w.z=p,w.group=g;return e++,w}function l(u,m,_,b,p,g,w){if(w.reversedDepth===!0)p=-p;let T=a(u,m,_,b,p,g);if(_.transmission>0)i.push(T);else if(_.transparent===!0)s.push(T);else n.push(T)}function c(u,m,_,b,p,g){let w=a(u,m,_,b,p,g);if(_.transmission>0)i.unshift(w);else if(_.transparent===!0)s.unshift(w);else n.unshift(w)}function h(u,m){if(n.length>1)n.sort(u||Vb);if(i.length>1)i.sort(m||Hm);if(s.length>1)s.sort(m||Hm)}function d(){for(let u=e,m=t.length;u<m;u++){let _=t[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Wb(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;if(r===void 0)o=new Vm,t.set(i,[o]);else if(s>=r.length)o=new Vm,r.push(o);else o=r[s];return o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Xb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new I,color:new ue};break;case"SpotLight":n={position:new I,direction:new I,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new I,color:new ue,distance:0,decay:0};break;case"HemisphereLight":n={direction:new I,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":n={color:new ue,position:new I,halfWidth:new I,halfHeight:new I};break}return t[e.id]=n,n}}}function qb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var Yb=0;function Zb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function $b(t){let e=new Xb,n=qb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Ae,o=new Ae;function a(c){let h=0,d=0,u=0,m=0,_=0,b=0,p=0,g=0,w=0,T=0,M=0,R=0,A=0,f=0,y=0,P=0;c.sort(Zb);for(let L=0,X=c.length;L<X;L++){let F=c[L],{color:B,intensity:Y,distance:st}=F,G=null;if(F.shadow&&F.shadow.map)if(F.shadow.map.texture.format===Xs)G=F.shadow.map.texture;else G=F.shadow.map.depthTexture||F.shadow.map.texture;if(F.isAmbientLight)h+=B.r*Y,d+=B.g*Y,u+=B.b*Y;else if(F.isSunLight){let ot=e.get(F);if(ot.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let H=F.shadow,Z=n.get(F);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[_]=Z,i.sunShadowMap[_]=G;let Pt=H.getViewportCount();for(let Mt=0;Mt<Pt;Mt++)i.sunShadowMatrix[b+Mt]=H.getMatrix(Mt),i.sunShadowCascade[b+Mt]=H._cascadeData[Mt];b+=Pt,_++}i.sun[m]=ot,m++}else if(F.isDirectionalLight){let ot=e.get(F);if(ot.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let H=F.shadow,Z=n.get(F);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=F.shadow.matrix,R++}i.directional[p]=ot,p++}else if(F.isSpotLight){let ot=e.get(F);ot.position.setFromMatrixPosition(F.matrixWorld),ot.color.copy(B).multiplyScalar(Y),ot.distance=st,ot.coneCos=Math.cos(F.angle),ot.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ot.decay=F.decay,i.spot[w]=ot;let H=F.shadow;if(F.map){if(i.spotLightMap[y]=F.map,y++,H.updateMatrices(F),F.castShadow)P++}if(i.spotLightMatrix[w]=H.matrix,F.castShadow){let Z=n.get(F);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,i.spotShadow[w]=Z,i.spotShadowMap[w]=G,f++}w++}else if(F.isRectAreaLight){let ot=e.get(F);ot.color.copy(B).multiplyScalar(Y),ot.halfWidth.set(F.width*0.5,0,0),ot.halfHeight.set(0,F.height*0.5,0),i.rectArea[T]=ot,T++}else if(F.isPointLight){let ot=e.get(F);if(ot.color.copy(F.color).multiplyScalar(F.intensity),ot.distance=F.distance,ot.decay=F.decay,F.castShadow){let H=F.shadow,Z=n.get(F);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,Z.shadowCameraNear=H.camera.near,Z.shadowCameraFar=H.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=F.shadow.matrix,A++}i.point[g]=ot,g++}else if(F.isHemisphereLight){let ot=e.get(F);ot.skyColor.copy(F.color).multiplyScalar(Y),ot.groundColor.copy(F.groundColor).multiplyScalar(Y),i.hemi[M]=ot,M++}}if(T>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2;else i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let U=i.hash;if(U.sunLength!==m||U.directionalLength!==p||U.pointLength!==g||U.spotLength!==w||U.rectAreaLength!==T||U.hemiLength!==M||U.numSunShadows!==_||U.numDirectionalShadows!==R||U.numPointShadows!==A||U.numSpotShadows!==f||U.numSpotMaps!==y)i.sun.length=m,i.directional.length=p,i.spot.length=w,i.rectArea.length=T,i.point.length=g,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+y-P,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=P,U.sunLength=m,U.directionalLength=p,U.pointLength=g,U.spotLength=w,U.rectAreaLength=T,U.hemiLength=M,U.numSunShadows=_,U.numDirectionalShadows=R,U.numPointShadows=A,U.numSpotShadows=f,U.numSpotMaps=y,i.version=Yb++}function l(c,h){let d=0,u=0,m=0,_=0,b=0,p=0,g=h.matrixWorldInverse;for(let w=0,T=c.length;w<T;w++){let M=c[w];if(M.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),u++}else if(M.isSpotLight){let R=i.spot[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),_++}else if(M.isRectAreaLight){let R=i.rectArea[b];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),R.halfWidth.set(M.width*0.5,0,0),R.halfHeight.set(0,M.height*0.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),b++}else if(M.isPointLight){let R=i.point[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),m++}else if(M.isHemisphereLight){let R=i.hemi[p];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function Wm(t){let e=new $b(t),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function o(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function a(d){i.push(d)}function l(){e.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Jb(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;if(o===void 0)a=new Wm(t),e.set(s,[a]);else if(r>=o.length)a=new Wm(t),o.push(a);else a=o[r];return a}function i(){e=new WeakMap}return{get:n,dispose:i}}var Kb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jb=`uniform sampler2D shadow_pass;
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
}`,Qb=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],tS=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Xm=new Ae,qo=new I,Qu=new I;function eS(t,e,n){let i=new ks,s=new _t,r=new _t,o=new Ne,a=new Ou,l=new Fu,c={},h=n.maxTextureSize,d={[Ur]:mn,[mn]:Ur,[Wn]:Wn},u=new Wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Kb,fragmentShader:jb}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let _=new En;_.setAttribute("position",new gi(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let b=new ke(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Io;let g=this.type;this.render=function(A,f,y){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(A.length===0)return;if(this.type===pl)te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Io;let P=t.getRenderTarget(),U=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),X=t.state;if(X.setBlending(Gs),X.buffers.depth.getReversed()===!0)X.buffers.color.setClear(0,0,0,0);else X.buffers.color.setClear(1,1,1,1);X.buffers.depth.setTest(!0),X.setScissorTest(!1);let F=g!==this.type;if(F)f.traverse(function(B){if(B.material)if(Array.isArray(B.material))B.material.forEach((Y)=>Y.needsUpdate=!0);else B.material.needsUpdate=!0});for(let B=0,Y=A.length;B<Y;B++){let st=A[B],G=st.shadow;if(G===void 0){te("WebGLShadowMap:",st,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ot=G.getFrameExtents();if(s.multiply(ot),r.copy(G.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,G.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,G.mapSize.y=r.y}let H=t.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||F===!0){if(G.map!==null){if(G.map.depthTexture!==null)G.map.depthTexture.dispose(),G.map.depthTexture=null;G.map.dispose()}if(this.type===Nr){if(st.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new qn(s.x,s.y,{format:Xs,type:yi,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),G.map.texture.name=st.name+".shadowMap",G.map.depthTexture=new fs(s.x,s.y,vi),G.map.depthTexture.name=st.name+".shadowMapDepth",G.map.depthTexture.format=Ws,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=On,G.map.depthTexture.magFilter=On}else{if(st.isPointLight)G.map=new jl(s.x),G.map.depthTexture=new Ll(s.x,hs);else G.map=new qn(s.x,s.y),G.map.depthTexture=new fs(s.x,s.y,hs);if(G.map.depthTexture.name=st.name+".shadowMap",G.map.depthTexture.format=Ws,this.type===Io)G.map.depthTexture.compareFunction=H?yu:vu,G.map.depthTexture.minFilter=Xn,G.map.depthTexture.magFilter=Xn;else G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=On,G.map.depthTexture.magFilter=On}G.camera.updateProjectionMatrix()}if(G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y))G.map.setSize(s.x,s.y);let Z=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();if(st.isPointLight!==!0)G.updateMatrices(st,y);let Pt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:y.layers;for(let Mt=0;Mt<Z;Mt++){let nt=G.getCamera(Mt);if(st.isPointLight){let{camera:pt,matrix:S}=G,k=st.distance||pt.far;if(k!==pt.far)pt.far=k,pt.updateProjectionMatrix();qo.setFromMatrixPosition(st.matrixWorld),pt.position.copy(qo),Qu.copy(pt.position),Qu.add(Qb[Mt]),pt.up.copy(tS[Mt]),pt.lookAt(Qu),pt.updateMatrixWorld(),S.makeTranslation(-qo.x,-qo.y,-qo.z),Xm.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Xm,pt.coordinateSystem,pt.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)t.setRenderTarget(G.map,Mt),t.clear();else{if(Mt===0)t.setRenderTarget(G.map),t.clear();let pt=G.getViewport(Mt);o.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),X.viewport(o)}i=G.getFrustum(Mt),M(f,y,nt,st,Pt,this.type)}if(G.isPointLightShadow!==!0&&this.type===Nr)w(G,y);G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,t.setRenderTarget(P,U,L)};function w(A,f){let y=e.update(b);if(u.defines.VSM_SAMPLES!==A.blurSamples)u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new qn(s.x,s.y,{format:Xs,type:yi});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(f,null,y,u,b,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(f,null,y,m,b,null)}function T(A,f,y,P){let U=null,L=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)U=L;else if(U=y.isPointLight===!0?l:a,t.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let X=U.uuid,F=f.uuid,B=c[X];if(B===void 0)B={},c[X]=B;let Y=B[F];if(Y===void 0)Y=U.clone(),B[F]=Y,f.addEventListener("dispose",R);U=Y}if(U.visible=f.visible,U.wireframe=f.wireframe,P===Nr)U.side=f.shadowSide!==null?f.shadowSide:f.side;else U.side=f.shadowSide!==null?f.shadowSide:d[f.side];if(U.alphaMap=f.alphaMap,U.alphaTest=f.alphaToCoverage===!0?0.5:f.alphaTest,U.map=f.map,U.clipShadows=f.clipShadows,U.clippingPlanes=f.clippingPlanes,U.clipIntersection=f.clipIntersection,U.displacementMap=f.displacementMap,U.displacementScale=f.displacementScale,U.displacementBias=f.displacementBias,U.wireframeLinewidth=f.wireframeLinewidth,U.linewidth=f.linewidth,y.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let X=t.properties.get(U);X.light=y}return U}function M(A,f,y,P,U,L){if(A.visible===!1)return;if(A.layers.test(U)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&L===Nr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);let B=e.update(A),Y=A.material;if(Array.isArray(Y)){let st=B.groups;for(let G=0,ot=st.length;G<ot;G++){let H=st[G],Z=Y[H.materialIndex];if(Z&&Z.visible){let Pt=T(A,Z,P,L);A.onBeforeShadow(t,A,f,y,B,Pt,H),t.renderBufferDirect(y,null,B,Pt,A,H),A.onAfterShadow(t,A,f,y,B,Pt,H)}}}else if(Y.visible){let st=T(A,Y,P,L);A.onBeforeShadow(t,A,f,y,B,st,null),t.renderBufferDirect(y,null,B,st,A,null),A.onAfterShadow(t,A,f,y,B,st,null)}}}let F=A.children;for(let B=0,Y=F.length;B<Y;B++)M(F[B],f,y,P,U,L)}function R(A){A.target.removeEventListener("dispose",R);for(let y in c){let P=c[y],U=A.target.uuid;if(U in P)P[U].dispose(),delete P[U]}}}function nS(t,e){function n(){let C=!1,tt=new Ne,ut=null,xt=new Ne(0,0,0,0);return{setMask:function(It){if(ut!==It&&!C)t.colorMask(It,It,It,It),ut=It},setLocked:function(It){C=It},setClear:function(It,Nt,kt,St,ae){if(ae===!0)It*=St,Nt*=St,kt*=St;if(tt.set(It,Nt,kt,St),xt.equals(tt)===!1)t.clearColor(It,Nt,kt,St),xt.copy(tt)},reset:function(){C=!1,ut=null,xt.set(-1,0,0,0)}}}function i(){let C=!1,tt=!1,ut=null,xt=null,It=null;return{setReversed:function(Nt){if(tt!==Nt){let kt=e.get("EXT_clip_control");if(Nt)kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT);else kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);tt=Nt;let St=It;It=null,this.setClear(St)}},getReversed:function(){return tt},setTest:function(Nt){if(Nt)K(t.DEPTH_TEST);else at(t.DEPTH_TEST)},setMask:function(Nt){if(ut!==Nt&&!C)t.depthMask(Nt),ut=Nt},setFunc:function(Nt){if(tt)Nt=cm[Nt];if(xt!==Nt){switch(Nt){case Np:t.depthFunc(t.NEVER);break;case Up:t.depthFunc(t.ALWAYS);break;case Op:t.depthFunc(t.LESS);break;case Eh:t.depthFunc(t.LEQUAL);break;case Fp:t.depthFunc(t.EQUAL);break;case Bp:t.depthFunc(t.GEQUAL);break;case kp:t.depthFunc(t.GREATER);break;case zp:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}xt=Nt}},setLocked:function(Nt){C=Nt},setClear:function(Nt){if(It!==Nt){if(It=Nt,tt)Nt=1-Nt;t.clearDepth(Nt)}},reset:function(){C=!1,ut=null,xt=null,It=null,tt=!1}}}function s(){let C=!1,tt=null,ut=null,xt=null,It=null,Nt=null,kt=null,St=null,ae=null;return{setTest:function(Zt){if(!C)if(Zt)K(t.STENCIL_TEST);else at(t.STENCIL_TEST)},setMask:function(Zt){if(tt!==Zt&&!C)t.stencilMask(Zt),tt=Zt},setFunc:function(Zt,Dt,pe){if(ut!==Zt||xt!==Dt||It!==pe)t.stencilFunc(Zt,Dt,pe),ut=Zt,xt=Dt,It=pe},setOp:function(Zt,Dt,pe){if(Nt!==Zt||kt!==Dt||St!==pe)t.stencilOp(Zt,Dt,pe),Nt=Zt,kt=Dt,St=pe},setLocked:function(Zt){C=Zt},setClear:function(Zt){if(ae!==Zt)t.clearStencil(Zt),ae=Zt},reset:function(){C=!1,tt=null,ut=null,xt=null,It=null,Nt=null,kt=null,St=null,ae=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},d={},u={},m=new WeakMap,_=[],b=null,p=!1,g=null,w=null,T=null,M=null,R=null,A=null,f=null,y=new ue(0,0,0),P=0,U=!1,L=null,X=null,F=null,B=null,Y=null,st=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ot=0,H=t.getParameter(t.VERSION);if(H.indexOf("WebGL")!==-1)ot=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=ot>=1;else if(H.indexOf("OpenGL ES")!==-1)ot=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=ot>=2;let Z=null,Pt={},Mt=t.getParameter(t.SCISSOR_BOX),nt=t.getParameter(t.VIEWPORT),pt=new Ne().fromArray(Mt),S=new Ne().fromArray(nt);function k(C,tt,ut,xt){let It=new Uint8Array(4),Nt=t.createTexture();t.bindTexture(C,Nt),t.texParameteri(C,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(C,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let kt=0;kt<ut;kt++)if(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)t.texImage3D(tt,0,t.RGBA,1,1,xt,0,t.RGBA,t.UNSIGNED_BYTE,It);else t.texImage2D(tt+kt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,It);return Nt}let j={};j[t.TEXTURE_2D]=k(t.TEXTURE_2D,t.TEXTURE_2D,1),j[t.TEXTURE_CUBE_MAP]=k(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[t.TEXTURE_2D_ARRAY]=k(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),j[t.TEXTURE_3D]=k(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(t.DEPTH_TEST),o.setFunc(Eh),zt(!1),Yt(Sh),K(t.CULL_FACE),bt(Gs);function K(C){if(h[C]!==!0)t.enable(C),h[C]=!0}function at(C){if(h[C]!==!1)t.disable(C),h[C]=!1}function ft(C,tt){if(C===t.FRAMEBUFFER){if(u[t.DRAW_FRAMEBUFFER]===tt&&u[t.READ_FRAMEBUFFER]===tt)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,tt),u[t.DRAW_FRAMEBUFFER]=tt,u[t.READ_FRAMEBUFFER]=tt,!0}if(u[C]===tt)return!1;return t.bindFramebuffer(C,tt),u[C]=tt,!0}function mt(C){if(C===t.FRAMEBUFFER)C=t.DRAW_FRAMEBUFFER;return u[C]||null}function Ot(C,tt){let ut=_,xt=!1;if(C){if(ut=m.get(tt),ut===void 0)ut=[],m.set(tt,ut);let It=C.textures;if(ut.length!==It.length||ut[0]!==t.COLOR_ATTACHMENT0){for(let Nt=0,kt=It.length;Nt<kt;Nt++)ut[Nt]=t.COLOR_ATTACHMENT0+Nt;ut.length=It.length,xt=!0}}else if(ut[0]!==t.BACK)ut[0]=t.BACK,xt=!0;if(xt)t.drawBuffers(ut)}function it(C){if(b!==C)return t.useProgram(C),b=C,!0;return!1}let ht={[Or]:t.FUNC_ADD,[mp]:t.FUNC_SUBTRACT,[gp]:t.FUNC_REVERSE_SUBTRACT};ht[_p]=t.MIN,ht[xp]=t.MAX;let gt={[vp]:t.ZERO,[yp]:t.ONE,[bp]:t.SRC_COLOR,[Mp]:t.SRC_ALPHA,[Cp]:t.SRC_ALPHA_SATURATE,[Ap]:t.DST_COLOR,[Tp]:t.DST_ALPHA,[Sp]:t.ONE_MINUS_SRC_COLOR,[wp]:t.ONE_MINUS_SRC_ALPHA,[Rp]:t.ONE_MINUS_DST_COLOR,[Ep]:t.ONE_MINUS_DST_ALPHA,[Pp]:t.CONSTANT_COLOR,[Ip]:t.ONE_MINUS_CONSTANT_COLOR,[Dp]:t.CONSTANT_ALPHA,[Lp]:t.ONE_MINUS_CONSTANT_ALPHA};function bt(C,tt,ut,xt,It,Nt,kt,St,ae,Zt){if(C===Gs){if(p===!0)at(t.BLEND),p=!1;return}if(p===!1)K(t.BLEND),p=!0;if(C!==pp){if(C!==g||Zt!==U){if(w!==Or||R!==Or)t.blendEquation(t.FUNC_ADD),w=Or,R=Or;if(Zt)switch(C){case Do:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Mh:t.blendFunc(t.ONE,t.ONE);break;case wh:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Th:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Qt("WebGLState: Invalid blending: ",C);break}else switch(C){case Do:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Mh:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case wh:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",C);break}T=null,M=null,A=null,f=null,y.set(0,0,0),P=0,g=C,U=Zt}return}if(It=It||tt,Nt=Nt||ut,kt=kt||xt,tt!==w||It!==R)t.blendEquationSeparate(ht[tt],ht[It]),w=tt,R=It;if(ut!==T||xt!==M||Nt!==A||kt!==f)t.blendFuncSeparate(gt[ut],gt[xt],gt[Nt],gt[kt]),T=ut,M=xt,A=Nt,f=kt;if(St.equals(y)===!1||ae!==P)t.blendColor(St.r,St.g,St.b,ae),y.copy(St),P=ae;g=C,U=!1}function Ct(C,tt){C.side===Wn?at(t.CULL_FACE):K(t.CULL_FACE);let ut=C.side===mn;if(tt)ut=!ut;zt(ut),C.blending===Do&&C.transparent===!1?bt(Gs):bt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let xt=C.stencilWrite;if(a.setTest(xt),xt)a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass);fe(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?K(t.SAMPLE_ALPHA_TO_COVERAGE):at(t.SAMPLE_ALPHA_TO_COVERAGE)}function zt(C){if(L!==C){if(C)t.frontFace(t.CW);else t.frontFace(t.CCW);L=C}}function Yt(C){if(C!==dp){if(K(t.CULL_FACE),C!==X)if(C===Sh)t.cullFace(t.BACK);else if(C===fp)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else at(t.CULL_FACE);X=C}function he(C){if(C!==F){if(G)t.lineWidth(C);F=C}}function fe(C,tt,ut){if(C){if(K(t.POLYGON_OFFSET_FILL),B!==tt||Y!==ut){if(B=tt,Y=ut,o.getReversed())tt=-tt,ut=-ut;t.polygonOffset(tt,ut)}}else at(t.POLYGON_OFFSET_FILL)}function ye(C){if(C)K(t.SCISSOR_TEST);else at(t.SCISSOR_TEST)}function O(C){if(C===void 0)C=t.TEXTURE0+st-1;if(Z!==C)t.activeTexture(C),Z=C}function qe(C,tt,ut){if(ut===void 0)if(Z===null)ut=t.TEXTURE0+st-1;else ut=Z;let xt=Pt[ut];if(xt===void 0)xt={type:void 0,texture:void 0},Pt[ut]=xt;if(xt.type!==C||xt.texture!==tt){if(Z!==ut)t.activeTexture(ut),Z=ut;t.bindTexture(C,tt||j[C]),xt.type=C,xt.texture=tt}}function oe(){let C=Pt[Z];if(C!==void 0&&C.type!==void 0)t.bindTexture(C.type,null),C.type=void 0,C.texture=void 0}function He(){try{t.compressedTexImage2D(...arguments)}catch(C){Qt("WebGLState:",C)}}function Tt(){try{t.compressedTexImage3D(...arguments)}catch(C){Qt("WebGLState:",C)}}function Te(){try{t.texSubImage2D(...arguments)}catch(C){Qt("WebGLState:",C)}}function jt(){try{t.texSubImage3D(...arguments)}catch(C){Qt("WebGLState:",C)}}function ne(){try{t.compressedTexSubImage2D(...arguments)}catch(C){Qt("WebGLState:",C)}}function Ye(){try{t.compressedTexSubImage3D(...arguments)}catch(C){Qt("WebGLState:",C)}}function E(){try{t.texStorage2D(...arguments)}catch(C){Qt("WebGLState:",C)}}function x(){try{t.texStorage3D(...arguments)}catch(C){Qt("WebGLState:",C)}}function V(){try{t.texImage2D(...arguments)}catch(C){Qt("WebGLState:",C)}}function dt(){try{t.texImage3D(...arguments)}catch(C){Qt("WebGLState:",C)}}function ct(C){if(d[C]!==void 0)return d[C];else return t.getParameter(C)}function yt(C,tt){if(d[C]!==tt)t.pixelStorei(C,tt),d[C]=tt}function Et(C){if(pt.equals(C)===!1)t.scissor(C.x,C.y,C.z,C.w),pt.copy(C)}function Q(C){if(S.equals(C)===!1)t.viewport(C.x,C.y,C.z,C.w),S.copy(C)}function rt(C,tt){let ut=c.get(tt);if(ut===void 0)ut=new WeakMap,c.set(tt,ut);let xt=ut.get(C);if(xt===void 0)xt=t.getUniformBlockIndex(tt,C.name),t.uniformBlockBinding(tt,xt,xt),ut.set(C,xt)}function wt(C,tt,ut){let It=c.get(tt).get(C);if(l[It]!==ut)t.bindBufferBase(t.UNIFORM_BUFFER,It,ut),l[It]=ut}function Jt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,Pt={},u={},l={},m=new WeakMap,_=[],b=null,p=!1,g=null,w=null,T=null,M=null,R=null,A=null,f=null,y=new ue(0,0,0),P=0,U=!1,L=null,X=null,F=null,B=null,Y=null,pt.set(0,0,t.canvas.width,t.canvas.height),S.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:at,bindFramebuffer:ft,getBoundFramebuffer:mt,drawBuffers:Ot,useProgram:it,setBlending:bt,setMaterial:Ct,setFlipSided:zt,setCullFace:Yt,setLineWidth:he,setPolygonOffset:fe,setScissorTest:ye,activeTexture:O,bindTexture:qe,unbindTexture:oe,compressedTexImage2D:He,compressedTexImage3D:Tt,texImage2D:V,texImage3D:dt,pixelStorei:yt,getParameter:ct,updateUBOMapping:rt,uniformBlockBinding:wt,texStorage2D:E,texStorage3D:x,texSubImage2D:Te,texSubImage3D:jt,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ye,scissor:Et,viewport:Q,reset:Jt}}function iS(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,d=new Set,u,m=new WeakMap,_=new Set,b=new FinalizationRegistry((E)=>_.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(E){}function g(E,x){return p?new OffscreenCanvas(E,x):Eo("canvas")}function w(E,x,V){let dt=1,ct=Ye(E);if(ct.width>V||ct.height>V)dt=V/Math.max(ct.width,ct.height);if(dt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let yt=Math.floor(dt*ct.width),Et=Math.floor(dt*ct.height);if(u===void 0)u=g(yt,Et);let Q=x?g(yt,Et):u;return Q.width=yt,Q.height=Et,Q.getContext("2d").drawImage(E,0,0,yt,Et),te("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+yt+"x"+Et+")."),Q}else{if("data"in E)te("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+").");return E}return E}function T(E){if(E.type===vi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return E.generateMipmaps}function M(E){t.generateMipmap(E)}function R(E){if(E.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(E.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function A(E,x,V,dt,ct,yt=!1){if(E!==null){if(t[E]!==void 0)return t[E];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Et;if(dt){if(Et=e.get("EXT_texture_norm16"),!Et)te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Q=x;if(x===t.RED){if(V===t.FLOAT)Q=t.R32F;if(V===t.HALF_FLOAT)Q=t.R16F;if(V===t.UNSIGNED_BYTE)Q=t.R8;if(V===t.UNSIGNED_SHORT&&Et)Q=Et.R16_EXT;if(V===t.SHORT&&Et)Q=Et.R16_SNORM_EXT}if(x===t.RED_INTEGER){if(V===t.UNSIGNED_BYTE)Q=t.R8UI;if(V===t.UNSIGNED_SHORT)Q=t.R16UI;if(V===t.UNSIGNED_INT)Q=t.R32UI;if(V===t.BYTE)Q=t.R8I;if(V===t.SHORT)Q=t.R16I;if(V===t.INT)Q=t.R32I}if(x===t.RG){if(V===t.FLOAT)Q=t.RG32F;if(V===t.HALF_FLOAT)Q=t.RG16F;if(V===t.UNSIGNED_BYTE)Q=t.RG8;if(V===t.UNSIGNED_SHORT&&Et)Q=Et.RG16_EXT;if(V===t.SHORT&&Et)Q=Et.RG16_SNORM_EXT}if(x===t.RG_INTEGER){if(V===t.UNSIGNED_BYTE)Q=t.RG8UI;if(V===t.UNSIGNED_SHORT)Q=t.RG16UI;if(V===t.UNSIGNED_INT)Q=t.RG32UI;if(V===t.BYTE)Q=t.RG8I;if(V===t.SHORT)Q=t.RG16I;if(V===t.INT)Q=t.RG32I}if(x===t.RGB_INTEGER){if(V===t.UNSIGNED_BYTE)Q=t.RGB8UI;if(V===t.UNSIGNED_SHORT)Q=t.RGB16UI;if(V===t.UNSIGNED_INT)Q=t.RGB32UI;if(V===t.BYTE)Q=t.RGB8I;if(V===t.SHORT)Q=t.RGB16I;if(V===t.INT)Q=t.RGB32I}if(x===t.RGBA_INTEGER){if(V===t.UNSIGNED_BYTE)Q=t.RGBA8UI;if(V===t.UNSIGNED_SHORT)Q=t.RGBA16UI;if(V===t.UNSIGNED_INT)Q=t.RGBA32UI;if(V===t.BYTE)Q=t.RGBA8I;if(V===t.SHORT)Q=t.RGBA16I;if(V===t.INT)Q=t.RGBA32I}if(x===t.RGB){if(V===t.UNSIGNED_SHORT&&Et)Q=Et.RGB16_EXT;if(V===t.SHORT&&Et)Q=Et.RGB16_SNORM_EXT;if(V===t.UNSIGNED_INT_5_9_9_9_REV)Q=t.RGB9_E5;if(V===t.UNSIGNED_INT_10F_11F_11F_REV)Q=t.R11F_G11F_B10F}if(x===t.RGBA){let rt=yt?xu:xe.getTransfer(ct);if(V===t.FLOAT)Q=t.RGBA32F;if(V===t.HALF_FLOAT)Q=t.RGBA16F;if(V===t.UNSIGNED_BYTE)Q=rt===Pe?t.SRGB8_ALPHA8:t.RGBA8;if(V===t.UNSIGNED_SHORT&&Et)Q=Et.RGBA16_EXT;if(V===t.SHORT&&Et)Q=Et.RGBA16_SNORM_EXT;if(V===t.UNSIGNED_SHORT_4_4_4_4)Q=t.RGBA4;if(V===t.UNSIGNED_SHORT_5_5_5_1)Q=t.RGB5_A1}if(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)e.get("EXT_color_buffer_float");return Q}function f(E,x){let V;if(E){if(x===null||x===hs||x===Vs)V=t.DEPTH24_STENCIL8;else if(x===vi)V=t.DEPTH32F_STENCIL8;else if(x===Oo)V=t.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(x===null||x===hs||x===Vs)V=t.DEPTH_COMPONENT24;else if(x===vi)V=t.DEPTH_COMPONENT32F;else if(x===Oo)V=t.DEPTH_COMPONENT16;return V}function y(E,x){if(T(E)===!0||E.isFramebufferTexture&&E.minFilter!==On&&E.minFilter!==Xn)return Math.log2(Math.max(x.width,x.height))+1;else if(E.mipmaps.length>0)return E.mipmaps.length;else if(E.isCompressedTexture&&Array.isArray(E.image))return x.mipmaps.length;else return 1}function P(E){let x=new WeakRef(E);i.get(E).__ref=x,_.add(x),b.register(E,x,x)}function U(E){let x=i.get(E).__ref;if(x===void 0)return;_.delete(x),b.unregister(x)}function L(E){F(E.target)}function X(E){B(E.target)}function F(E){if(E.removeEventListener("dispose",L),U(E),st(E),E.isVideoTexture)h.delete(E);if(E.isHTMLTexture)d.delete(E)}function B(E){E.removeEventListener("dispose",X),U(E),ot(E)}function Y(){for(let E of _){let x=E.deref();if(x===void 0)continue;if(x.isRenderTarget===!0)B(x);else F(x)}_.clear(),d.clear()}function st(E){let x=i.get(E);if(x.__webglInit===void 0)return;let V=E.source,dt=m.get(V);if(dt){let ct=dt[x.__cacheKey];if(ct.usedTimes--,ct.usedTimes===0)G(E);if(Object.keys(dt).length===0)m.delete(V)}i.remove(E)}function G(E){let x=i.get(E);t.deleteTexture(x.__webglTexture);let V=E.source,dt=m.get(V);delete dt[x.__cacheKey],o.memory.textures--}function ot(E){let x=i.get(E);if(x.__depthDisposeCallback)x.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E)F(V);if(E.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(x.__webglFramebuffer[ct]))for(let yt=0;yt<x.__webglFramebuffer[ct].length;yt++)t.deleteFramebuffer(x.__webglFramebuffer[ct][yt]);else t.deleteFramebuffer(x.__webglFramebuffer[ct]);if(x.__webglDepthbuffer)t.deleteRenderbuffer(x.__webglDepthbuffer[ct])}else{if(Array.isArray(x.__webglFramebuffer))for(let ct=0;ct<x.__webglFramebuffer.length;ct++)t.deleteFramebuffer(x.__webglFramebuffer[ct]);else t.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer)t.deleteRenderbuffer(x.__webglDepthbuffer);if(x.__webglMultisampledFramebuffer)t.deleteFramebuffer(x.__webglMultisampledFramebuffer);if(x.__webglColorRenderbuffer){for(let ct=0;ct<x.__webglColorRenderbuffer.length;ct++)if(x.__webglColorRenderbuffer[ct])t.deleteRenderbuffer(x.__webglColorRenderbuffer[ct])}if(x.__webglDepthRenderbuffer)t.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let dt=E.textures;for(let ct=0,yt=dt.length;ct<yt;ct++){let Et=i.get(dt[ct]);if(Et.__webglTexture)t.deleteTexture(Et.__webglTexture),o.memory.textures--;i.remove(dt[ct])}i.remove(E)}let H=0;function Z(){H=0}function Pt(){return H}function Mt(E){H=E}function nt(){let E=H;if(E>=s.maxTextures)te("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures);return H+=1,E}function pt(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.mipmapsAutoUpdate),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function S(E,x){let V=i.get(E);if(E.isVideoTexture)jt(E);if(E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let dt=E.image;if(dt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(V,E,x);return}}else if(E.isExternalTexture)V.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,V.__webglTexture,t.TEXTURE0+x)}function k(E,x){let V=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){bt(V,E,x);return}else if(E.isExternalTexture)V.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,V.__webglTexture,t.TEXTURE0+x)}function j(E,x){let V=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){bt(V,E,x);return}n.bindTexture(t.TEXTURE_3D,V.__webglTexture,t.TEXTURE0+x)}function K(E,x){let V=i.get(E);if(E.version>0&&V.__version!==E.version){Ct(V,E,x);return}n.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture,t.TEXTURE0+x)}let at={[Wp]:t.REPEAT,[ml]:t.CLAMP_TO_EDGE,[Xp]:t.MIRRORED_REPEAT},ft={[On]:t.NEAREST,[gl]:t.NEAREST_MIPMAP_NEAREST,[Lh]:t.NEAREST_MIPMAP_LINEAR,[Xn]:t.LINEAR,[qp]:t.LINEAR_MIPMAP_NEAREST,[Fr]:t.LINEAR_MIPMAP_LINEAR},mt={[em]:t.NEVER,[bu]:t.ALWAYS,[nm]:t.LESS,[vu]:t.LEQUAL,[im]:t.EQUAL,[yu]:t.GEQUAL,[sm]:t.GREATER,[rm]:t.NOTEQUAL};function Ot(E,x){let{magFilter:V,minFilter:dt}=x;if(x.type===vi&&x.format!==Ws&&x.format!==Hi&&e.has("OES_texture_float_linear")===!1){if(V!==On||dt!==On&&dt!==gl)mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");V=On,dt=dt!==On&&dt!==Xn&&x.mipmaps.length>0?gl:On}if(t.texParameteri(E,t.TEXTURE_WRAP_S,at[x.wrapS]),t.texParameteri(E,t.TEXTURE_WRAP_T,at[x.wrapT]),E===t.TEXTURE_3D||E===t.TEXTURE_2D_ARRAY)t.texParameteri(E,t.TEXTURE_WRAP_R,at[x.wrapR]);if(t.texParameteri(E,t.TEXTURE_MAG_FILTER,ft[V]),t.texParameteri(E,t.TEXTURE_MIN_FILTER,ft[dt]),x.compareFunction)t.texParameteri(E,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(E,t.TEXTURE_COMPARE_FUNC,mt[x.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===On)return;if(x.minFilter!==Lh&&x.minFilter!==Fr)return;if(x.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let ct=e.get("EXT_texture_filter_anisotropic");t.texParameterf(E,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function it(E,x){let V=!1;if(E.__webglInit===void 0)E.__webglInit=!0,x.addEventListener("dispose",L),P(x);let dt=x.source,ct=m.get(dt);if(ct===void 0)ct={},m.set(dt,ct);let yt=pt(x);if(yt!==E.__cacheKey){if(ct[yt]===void 0)ct[yt]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,V=!0;ct[yt].usedTimes++;let Et=ct[E.__cacheKey];if(Et!==void 0){if(ct[E.__cacheKey].usedTimes--,Et.usedTimes===0)G(x)}E.__cacheKey=yt,E.__webglTexture=ct[yt].texture}return V}function ht(E,x,V){return Math.floor(Math.floor(E/V)/x)}function gt(E,x,V,dt){let yt=E.updateRanges;if(yt.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,x.width,x.height,V,dt,x.data);else{yt.sort((Jt,C)=>Jt.start-C.start);let Et=0;for(let Jt=1;Jt<yt.length;Jt++){let C=yt[Et],tt=yt[Jt],ut=C.start+C.count,xt=ht(tt.start,x.width,4),It=ht(C.start,x.width,4);if(tt.start<=ut+1&&xt===It&&ht(tt.start+tt.count-1,x.width,4)===xt)C.count=Math.max(C.count,tt.start+tt.count-C.start);else++Et,yt[Et]=tt}yt.length=Et+1;let Q=n.getParameter(t.UNPACK_ROW_LENGTH),rt=n.getParameter(t.UNPACK_SKIP_PIXELS),wt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,x.width);for(let Jt=0,C=yt.length;Jt<C;Jt++){let tt=yt[Jt],ut=Math.floor(tt.start/4),xt=Math.ceil(tt.count/4),It=ut%x.width,Nt=Math.floor(ut/x.width),kt=xt,St=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,It),n.pixelStorei(t.UNPACK_SKIP_ROWS,Nt),n.texSubImage2D(t.TEXTURE_2D,0,It,Nt,kt,1,V,dt,x.data)}E.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Q),n.pixelStorei(t.UNPACK_SKIP_PIXELS,rt),n.pixelStorei(t.UNPACK_SKIP_ROWS,wt)}}function bt(E,x,V){let dt=t.TEXTURE_2D;if(x.isDataArrayTexture||x.isCompressedArrayTexture)dt=t.TEXTURE_2D_ARRAY;if(x.isData3DTexture)dt=t.TEXTURE_3D;let ct=it(E,x),yt=x.source;n.bindTexture(dt,E.__webglTexture,t.TEXTURE0+V);let Et=i.get(yt);if(yt.version!==Et.__version||ct===!0){if(n.activeTexture(t.TEXTURE0+V),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let St=xe.getPrimaries(xe.workingColorSpace),ae=x.colorSpace===qs?null:xe.getPrimaries(x.colorSpace),Zt=x.colorSpace===qs||St===ae?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}n.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment);let rt=w(x.image,!1,s.maxTextureSize);rt=ne(x,rt);let wt=r.convert(x.format,x.colorSpace),Jt=r.convert(x.type),C=A(x.internalFormat,wt,Jt,x.normalized,x.colorSpace,x.isVideoTexture);Ot(dt,x);let tt,ut=x.mipmaps,xt=x.isVideoTexture!==!0,It=Et.__version===void 0||ct===!0,Nt=yt.dataReady,kt=y(x,rt);if(x.isDepthTexture){if(C=f(x.format===Hi,x.type),It)if(xt)n.texStorage2D(t.TEXTURE_2D,1,C,rt.width,rt.height);else n.texImage2D(t.TEXTURE_2D,0,C,rt.width,rt.height,0,wt,Jt,null)}else if(x.isDataTexture)if(ut.length>0){if(xt&&It)n.texStorage2D(t.TEXTURE_2D,kt,C,ut[0].width,ut[0].height);for(let St=0,ae=ut.length;St<ae;St++)if(tt=ut[St],xt){if(Nt)n.texSubImage2D(t.TEXTURE_2D,St,0,0,tt.width,tt.height,wt,Jt,tt.data)}else n.texImage2D(t.TEXTURE_2D,St,C,tt.width,tt.height,0,wt,Jt,tt.data);x.generateMipmaps=!1}else if(xt){if(It)n.texStorage2D(t.TEXTURE_2D,kt,C,rt.width,rt.height);if(Nt)gt(x,rt,wt,Jt)}else n.texImage2D(t.TEXTURE_2D,0,C,rt.width,rt.height,0,wt,Jt,rt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){if(xt&&It)n.texStorage3D(t.TEXTURE_2D_ARRAY,kt,C,ut[0].width,ut[0].height,rt.depth);for(let St=0,ae=ut.length;St<ae;St++)if(tt=ut[St],x.format!==Gi)if(wt!==null)if(xt){if(Nt)if(x.layerUpdates.size>0){let Zt=Ku(tt.width,tt.height,x.format,x.type);for(let Dt of x.layerUpdates){let pe=tt.data.subarray(Dt*Zt/tt.data.BYTES_PER_ELEMENT,(Dt+1)*Zt/tt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,St,0,0,Dt,tt.width,tt.height,1,wt,pe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,St,0,0,0,tt.width,tt.height,rt.depth,wt,tt.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,St,C,tt.width,tt.height,rt.depth,0,tt.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(xt){if(Nt)n.texSubImage3D(t.TEXTURE_2D_ARRAY,St,0,0,0,tt.width,tt.height,rt.depth,wt,Jt,tt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,St,C,tt.width,tt.height,rt.depth,0,wt,Jt,tt.data);if(x.layerUpdates.size>0)x.clearLayerUpdates()}else{if(xt&&It)n.texStorage2D(t.TEXTURE_2D,kt,C,ut[0].width,ut[0].height);for(let St=0,ae=ut.length;St<ae;St++)if(tt=ut[St],x.format!==Gi)if(wt!==null)if(xt){if(Nt)n.compressedTexSubImage2D(t.TEXTURE_2D,St,0,0,tt.width,tt.height,wt,tt.data)}else n.compressedTexImage2D(t.TEXTURE_2D,St,C,tt.width,tt.height,0,tt.data);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(xt){if(Nt)n.texSubImage2D(t.TEXTURE_2D,St,0,0,tt.width,tt.height,wt,Jt,tt.data)}else n.texImage2D(t.TEXTURE_2D,St,C,tt.width,tt.height,0,wt,Jt,tt.data)}else if(x.isDataArrayTexture)if(xt){if(It)n.texStorage3D(t.TEXTURE_2D_ARRAY,kt,C,rt.width,rt.height,rt.depth);if(Nt)if(x.layerUpdates.size>0){let St=Ku(rt.width,rt.height,x.format,x.type);for(let ae of x.layerUpdates){let Zt=rt.data.subarray(ae*St/rt.data.BYTES_PER_ELEMENT,(ae+1)*St/rt.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ae,rt.width,rt.height,1,wt,Jt,Zt)}x.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,wt,Jt,rt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,C,rt.width,rt.height,rt.depth,0,wt,Jt,rt.data);else if(x.isData3DTexture)if(xt){if(It)n.texStorage3D(t.TEXTURE_3D,kt,C,rt.width,rt.height,rt.depth);if(Nt)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,wt,Jt,rt.data)}else n.texImage3D(t.TEXTURE_3D,0,C,rt.width,rt.height,rt.depth,0,wt,Jt,rt.data);else if(x.isFramebufferTexture){if(It)if(xt)n.texStorage2D(t.TEXTURE_2D,kt,C,rt.width,rt.height);else{let St=rt.width,ae=rt.height;for(let Zt=0;Zt<kt;Zt++)n.texImage2D(t.TEXTURE_2D,Zt,C,St,ae,0,wt,Jt,null),St>>=1,ae>>=1}}else if(x.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let St=t.canvas;if(St.getAttribute("content")!=="drawable")St.setAttribute("content","drawable");if(!rt.hasAttribute("drawable"))rt.setAttribute("drawable","");if(rt.parentNode!==St){St.appendChild(rt),d.add(x),St.onpaint=(pe)=>{let We=pe.changedElements;for(let Gn of d)if(We.includes(Gn.image))Gn.needsUpdate=!0},St.requestPaint();return}let ae;try{ae=St.getElementImageDefaultSize(rt)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;St.requestPaint();return}let Zt=Math.ceil(ae.width),Dt=Math.ceil(ae.height);if(Zt===0||Dt===0)return;if(It||E.__width!==Zt||E.__height!==Dt)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Zt,Dt,0,t.RGBA,t.UNSIGNED_BYTE,null),E.__width=Zt,E.__height=Dt;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,rt,{width:Zt,height:Dt}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ut.length>0){if(xt&&It){let St=Ye(ut[0]);n.texStorage2D(t.TEXTURE_2D,kt,C,St.width,St.height)}for(let St=0,ae=ut.length;St<ae;St++)if(tt=ut[St],xt){if(Nt)n.texSubImage2D(t.TEXTURE_2D,St,0,0,wt,Jt,tt)}else n.texImage2D(t.TEXTURE_2D,St,C,wt,Jt,tt);x.generateMipmaps=!1}else if(xt){if(It){let St=Ye(rt);n.texStorage2D(t.TEXTURE_2D,kt,C,St.width,St.height)}if(Nt)n.texSubImage2D(t.TEXTURE_2D,0,0,0,wt,Jt,rt)}else n.texImage2D(t.TEXTURE_2D,0,C,wt,Jt,rt);if(T(x)&&x.mipmapsAutoUpdate===!0)M(dt);if(Et.__version=yt.version,x.onUpdate)x.onUpdate(x)}E.__version=x.version}function Ct(E,x,V){if(x.image.length!==6)return;let dt=it(E,x),ct=x.source;n.bindTexture(t.TEXTURE_CUBE_MAP,E.__webglTexture,t.TEXTURE0+V);let yt=i.get(ct);if(ct.version!==yt.__version||dt===!0){n.activeTexture(t.TEXTURE0+V);let Et=xe.getPrimaries(xe.workingColorSpace),Q=x.colorSpace===qs?null:xe.getPrimaries(x.colorSpace),rt=x.colorSpace===qs||Et===Q?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let wt=x.isCompressedTexture||x.image[0].isCompressedTexture,Jt=x.image[0]&&x.image[0].isDataTexture,C=[];for(let Dt=0;Dt<6;Dt++){if(!wt&&!Jt)C[Dt]=w(x.image[Dt],!0,s.maxCubemapSize);else C[Dt]=Jt?x.image[Dt].image:x.image[Dt];C[Dt]=ne(x,C[Dt])}let tt=C[0],ut=r.convert(x.format,x.colorSpace),xt=r.convert(x.type),It=A(x.internalFormat,ut,xt,x.normalized,x.colorSpace),Nt=x.isVideoTexture!==!0,kt=yt.__version===void 0||dt===!0,St=ct.dataReady,ae=y(x,tt);Ot(t.TEXTURE_CUBE_MAP,x);let Zt;if(x.isDepthTexture){if(It=f(x.format===Hi,x.type),kt)if(Nt)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,It,tt.width,tt.height);else for(let Dt=0;Dt<6;Dt++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,It,tt.width,tt.height,0,ut,xt,null)}else if(wt){if(Nt&&kt)n.texStorage2D(t.TEXTURE_CUBE_MAP,ae,It,tt.width,tt.height);for(let Dt=0;Dt<6;Dt++){Zt=C[Dt].mipmaps;for(let pe=0;pe<Zt.length;pe++){let We=Zt[pe];if(x.format!==Gi)if(ut!==null)if(Nt){if(St)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe,0,0,We.width,We.height,ut,We.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe,It,We.width,We.height,0,We.data);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Nt){if(St)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe,0,0,We.width,We.height,ut,xt,We.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe,It,We.width,We.height,0,ut,xt,We.data)}}}else{if(Zt=x.mipmaps,Nt&&kt){if(Zt.length>0)ae++;let Dt=Ye(C[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ae,It,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Jt){if(Nt){if(St)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,C[Dt].width,C[Dt].height,ut,xt,C[Dt].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,It,C[Dt].width,C[Dt].height,0,ut,xt,C[Dt].data);for(let pe=0;pe<Zt.length;pe++){let Gn=Zt[pe].image[Dt].image;if(Nt){if(St)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe+1,0,0,Gn.width,Gn.height,ut,xt,Gn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe+1,It,Gn.width,Gn.height,0,ut,xt,Gn.data)}}else{if(Nt){if(St)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,ut,xt,C[Dt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,It,ut,xt,C[Dt]);for(let pe=0;pe<Zt.length;pe++){let We=Zt[pe];if(Nt){if(St)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe+1,0,0,ut,xt,We.image[Dt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,pe+1,It,ut,xt,We.image[Dt])}}}if(T(x)&&x.mipmapsAutoUpdate===!0)M(t.TEXTURE_CUBE_MAP);if(yt.__version=ct.version,x.onUpdate)x.onUpdate(x)}E.__version=x.version}function zt(E,x,V,dt,ct,yt){let Et=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),rt=A(V.internalFormat,Et,Q,V.normalized,V.colorSpace),wt=i.get(x),Jt=i.get(V);if(Jt.__renderTarget=x,!wt.__hasExternalTextures){let C=Math.max(1,x.width>>yt),tt=Math.max(1,x.height>>yt);if(ct===t.TEXTURE_3D||ct===t.TEXTURE_2D_ARRAY)n.texImage3D(ct,yt,rt,C,tt,x.depth,0,Et,Q,null);else n.texImage2D(ct,yt,rt,C,tt,0,Et,Q,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,E),Te(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,dt,ct,Jt.__webglTexture,0,Tt(x));else if(ct===t.TEXTURE_2D||ct>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,dt,ct,Jt.__webglTexture,yt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Yt(E,x,V){if(t.bindRenderbuffer(t.RENDERBUFFER,E),x.depthBuffer){let dt=x.depthTexture,ct=dt&&dt.isDepthTexture?dt.type:null,yt=f(x.stencilBuffer,ct),Et=x.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(Te(x))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Tt(x),yt,x.width,x.height);else if(V)t.renderbufferStorageMultisample(t.RENDERBUFFER,Tt(x),yt,x.width,x.height);else t.renderbufferStorage(t.RENDERBUFFER,yt,x.width,x.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,Et,t.RENDERBUFFER,E)}else{let dt=x.textures;for(let ct=0;ct<dt.length;ct++){let yt=dt[ct],Et=r.convert(yt.format,yt.colorSpace),Q=r.convert(yt.type),rt=A(yt.internalFormat,Et,Q,yt.normalized,yt.colorSpace);if(Te(x))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Tt(x),rt,x.width,x.height);else if(V)t.renderbufferStorageMultisample(t.RENDERBUFFER,Tt(x),rt,x.width,x.height);else t.renderbufferStorage(t.RENDERBUFFER,rt,x.width,x.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function he(E,x,V){let dt=x.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=i.get(x.depthTexture);ct.__renderTarget=x;let yt=dt?x.depthTexture.image[0]:x.depthTexture.image;if(!ct.__webglTexture||yt.width!==x.width||yt.height!==x.height)yt.width=x.width,yt.height=x.height,x.depthTexture.needsUpdate=!0;if(dt)K(x.depthTexture,0);else S(x.depthTexture,0);let Et=ct.__webglTexture,Q=Tt(x),rt=dt?t.TEXTURE_CUBE_MAP_POSITIVE_X+V:t.TEXTURE_2D,wt=x.depthTexture.format===Hi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ws)if(Te(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,wt,rt,Et,0,Q);else t.framebufferTexture2D(t.FRAMEBUFFER,wt,rt,Et,0);else if(x.depthTexture.format===Hi)if(Te(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,wt,rt,Et,0,Q);else t.framebufferTexture2D(t.FRAMEBUFFER,wt,rt,Et,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(E){let x=i.get(E),V=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let dt=E.depthTexture;if(x.__depthDisposeCallback)x.__depthDisposeCallback();if(dt){let ct=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,dt.removeEventListener("dispose",ct)};dt.addEventListener("dispose",ct),x.__depthDisposeCallback=ct}x.__boundDepthTexture=dt}if(E.depthTexture&&!x.__autoAllocateDepthBuffer)if(V)for(let dt=0;dt<6;dt++)he(x.__webglFramebuffer[dt],E,dt);else if(E.texture.mipmaps.length>0)he(x.__webglFramebuffer[0],E,0);else he(x.__webglFramebuffer,E,0);else if(V){x.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[dt]),x.__webglDepthbuffer[dt]===void 0)x.__webglDepthbuffer[dt]=t.createRenderbuffer(),Yt(x.__webglDepthbuffer[dt],E,!1);else{let ct=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,yt=x.__webglDepthbuffer[dt];t.bindRenderbuffer(t.RENDERBUFFER,yt),t.framebufferRenderbuffer(t.FRAMEBUFFER,ct,t.RENDERBUFFER,yt)}}else{if(E.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer);if(x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=t.createRenderbuffer(),Yt(x.__webglDepthbuffer,E,!1);else{let ct=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,yt=x.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,yt),t.framebufferRenderbuffer(t.FRAMEBUFFER,ct,t.RENDERBUFFER,yt)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ye(E,x,V){let dt=i.get(E);if(x!==void 0)zt(dt.__webglFramebuffer,E,E.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(V!==void 0)fe(E)}function O(E){let x=E.texture,V=i.get(E),dt=i.get(x);E.addEventListener("dispose",X),P(E);let ct=E.textures,yt=E.isWebGLCubeRenderTarget===!0,Et=ct.length>1;if(!Et){if(dt.__webglTexture===void 0)dt.__webglTexture=t.createTexture();dt.__version=x.version,o.memory.textures++}if(yt){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let rt=0;rt<x.mipmaps.length;rt++)V.__webglFramebuffer[Q][rt]=t.createFramebuffer()}else V.__webglFramebuffer[Q]=t.createFramebuffer()}else{if(x.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<x.mipmaps.length;Q++)V.__webglFramebuffer[Q]=t.createFramebuffer()}else V.__webglFramebuffer=t.createFramebuffer();if(Et)for(let Q=0,rt=ct.length;Q<rt;Q++){let wt=i.get(ct[Q]);if(wt.__webglTexture===void 0)wt.__webglTexture=t.createTexture(),o.memory.textures++}if(E.samples>0&&Te(E)===!1){V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<ct.length;Q++){let rt=ct[Q];V.__webglColorRenderbuffer[Q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let wt=r.convert(rt.format,rt.colorSpace),Jt=r.convert(rt.type),C=A(rt.internalFormat,wt,Jt,rt.normalized,rt.colorSpace,E.isXRRenderTarget===!0),tt=Tt(E);t.renderbufferStorageMultisample(t.RENDERBUFFER,tt,C,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Q,t.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),E.depthBuffer)V.__webglDepthRenderbuffer=t.createRenderbuffer(),Yt(V.__webglDepthRenderbuffer,E,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(yt){n.bindTexture(t.TEXTURE_CUBE_MAP,dt.__webglTexture),Ot(t.TEXTURE_CUBE_MAP,x);for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0)for(let rt=0;rt<x.mipmaps.length;rt++)zt(V.__webglFramebuffer[Q][rt],E,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,rt);else zt(V.__webglFramebuffer[Q],E,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);if(T(x))M(t.TEXTURE_CUBE_MAP);else if(x.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}else if(Et){for(let Q=0,rt=ct.length;Q<rt;Q++){let wt=ct[Q],Jt=i.get(wt),C=t.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)C=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(C,Jt.__webglTexture),Ot(C,wt),zt(V.__webglFramebuffer,E,wt,t.COLOR_ATTACHMENT0+Q,C,0),T(wt))M(C)}n.unbindTexture()}else{let Q=t.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)Q=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(Q,dt.__webglTexture),Ot(Q,x),x.mipmaps.length>0)for(let rt=0;rt<x.mipmaps.length;rt++)zt(V.__webglFramebuffer[rt],E,x,t.COLOR_ATTACHMENT0,Q,rt);else zt(V.__webglFramebuffer,E,x,t.COLOR_ATTACHMENT0,Q,0);if(T(x))M(Q);else if(x.mipmaps.length>0)t.texParameteri(Q,t.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}if(E.depthBuffer)fe(E)}function qe(E){let x=E.textures;for(let V=0,dt=x.length;V<dt;V++){let ct=x[V];if(T(ct)&&ct.mipmapsAutoUpdate===!0){let yt=R(E),Et=i.get(ct).__webglTexture;n.bindTexture(yt,Et),M(yt),n.unbindTexture()}}}let oe=[];function He(E){if(E.samples>0){if(Te(E)===!1){let{textures:x,width:V,height:dt}=E,ct=t.COLOR_BUFFER_BIT,yt=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Et=i.get(E),Q=x.length>1;if(Q)for(let wt=0;wt<x.length;wt++)n.bindFramebuffer(t.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+wt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Et.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+wt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let wt=0;wt<x.length;wt++){if(E.resolveDepthBuffer){if(E.depthBuffer)ct|=t.DEPTH_BUFFER_BIT;if(E.stencilBuffer&&E.resolveStencilBuffer)ct|=t.STENCIL_BUFFER_BIT}if(Q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Et.__webglColorRenderbuffer[wt]);let Jt=i.get(x[wt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Jt,0)}if(t.blitFramebuffer(0,0,V,dt,0,0,V,dt,ct,t.NEAREST),l===!0){if(oe.length=0,oe.push(t.COLOR_ATTACHMENT0+wt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1)oe.push(yt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,oe)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Q)for(let wt=0;wt<x.length;wt++){n.bindFramebuffer(t.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+wt,t.RENDERBUFFER,Et.__webglColorRenderbuffer[wt]);let Jt=i.get(x[wt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Et.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+wt,t.TEXTURE_2D,Jt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let x=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[x])}}}function Tt(E){return Math.min(s.maxSamples,E.samples)}function Te(E){let x=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function jt(E){let x=o.render.frame;if(h.get(E)!==x)h.set(E,x),E.update()}function ne(E,x){let{colorSpace:V,format:dt,type:ct}=E;if(E.isCompressedTexture===!0||E.isVideoTexture===!0)return x;if(V!==_u&&V!==qs)if(xe.getTransfer(V)===Pe){if(dt!==Gi||ct!==oi)te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Qt("WebGLTextures: Unsupported texture color space:",V);return x}function Ye(E){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement)c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height;else if(typeof VideoFrame<"u"&&E instanceof VideoFrame)c.width=E.displayWidth,c.height=E.displayHeight;else c.width=E.width,c.height=E.height;return c}this.allocateTextureUnit=nt,this.resetTextureUnits=Z,this.getTextureUnits=Pt,this.setTextureUnits=Mt,this.setTexture2D=S,this.setTexture2DArray=k,this.setTexture3D=j,this.setTextureCube=K,this.rebindTextures=ye,this.setupRenderTarget=O,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=Te,this.dispose=Y}function sS(t,e){function n(i,s=qs){let r,o=xe.getTransfer(s);if(i===oi)return t.UNSIGNED_BYTE;if(i===Uh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Oh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===$p)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Jp)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yp)return t.BYTE;if(i===Zp)return t.SHORT;if(i===Oo)return t.UNSIGNED_SHORT;if(i===Nh)return t.INT;if(i===hs)return t.UNSIGNED_INT;if(i===vi)return t.FLOAT;if(i===yi)return t.HALF_FLOAT;if(i===Kp)return t.ALPHA;if(i===jp)return t.RGB;if(i===Gi)return t.RGBA;if(i===Ws)return t.DEPTH_COMPONENT;if(i===Hi)return t.DEPTH_STENCIL;if(i===Qp)return t.RED;if(i===Fh)return t.RED_INTEGER;if(i===Xs)return t.RG;if(i===Bh)return t.RG_INTEGER;if(i===kh)return t.RGBA_INTEGER;if(i===_l||i===xl||i===vl||i===yl)if(o===Pe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_l)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_l)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zh||i===Gh||i===Hh||i===Vh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wh||i===Xh||i===qh||i===Yh||i===Zh||i===bl||i===$h)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wh||i===Xh)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yh)return r.COMPRESSED_R11_EAC;if(i===Zh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===bl)return r.COMPRESSED_RG11_EAC;if(i===$h)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jh||i===Kh||i===jh||i===Qh||i===tu||i===eu||i===nu||i===iu||i===su||i===ru||i===ou||i===au||i===lu||i===cu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===eu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===iu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===su)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ru)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ou)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===au)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hu||i===uu||i===du)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===hu)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===du)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fu||i===pu||i===Sl||i===mu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===fu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Vs)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var rS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oS=`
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

}`;class lg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Nl(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new Wi({vertexShader:rS,fragmentShader:oS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Fn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cg extends bi{constructor(t,e){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,d=null,u=null,m=null,_=typeof XRWebGLBinding<"u",b=new lg,p={},g=e.getContextAttributes(),w=null,T=null,M=[],R=[],A=new _t,f=null,y=null,P=new pn;P.viewport=new Ne;let U=new pn;U.viewport=new Ne;let L=[P,U],X=new Zu,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let pt=M[nt];if(pt===void 0)pt=new ko,M[nt]=pt;return pt.getTargetRaySpace()},this.getControllerGrip=function(nt){let pt=M[nt];if(pt===void 0)pt=new ko,M[nt]=pt;return pt.getGripSpace()},this.getHand=function(nt){let pt=M[nt];if(pt===void 0)pt=new ko,M[nt]=pt;return pt.getHandSpace()};function Y(nt){let pt=R.indexOf(nt.inputSource);if(pt===-1)return;let S=M[pt];if(S!==void 0)S.update(nt.inputSource,nt.frame,l||r),S.dispatchEvent({type:nt.type,data:nt.inputSource})}function st(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",st),i.removeEventListener("inputsourceschange",G);for(let nt=0;nt<M.length;nt++){let pt=R[nt];if(pt===null)continue;R[nt]=null,M[nt].disconnect(pt)}F=null,B=null,b.reset();for(let nt in p)delete p[nt];if(t.setRenderTarget(w),u=null,d=null,h=null,i=null,T=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(f),t.setSize(A.width,A.height,!1),y!==null){let nt=y.camera;nt.fov=y.fov,nt.zoom=y.zoom,nt.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){if(s=nt,n.isPresenting===!0)te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){if(o=nt,n.isPresenting===!0)te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&_)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(nt){if(i=nt,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",st),i.addEventListener("inputsourceschange",G),g.xrCompatible!==!0)await e.makeXRCompatible();if(f=t.getPixelRatio(),t.getSize(A),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let S={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,S),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new qn(u.framebufferWidth,u.framebufferHeight,{format:Gi,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let S=null,k=null,j=null;if(g.depth)j=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,S=g.stencil?Hi:Ws,k=g.stencil?Vs:hs;let K={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(K),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new qn(d.textureWidth,d.textureHeight,{format:Gi,type:oi,depthTexture:new fs(d.textureWidth,d.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,S),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),Mt.setContext(i),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function G(nt){for(let pt=0;pt<nt.removed.length;pt++){let S=nt.removed[pt],k=R.indexOf(S);if(k>=0)R[k]=null,M[k].disconnect(S)}for(let pt=0;pt<nt.added.length;pt++){let S=nt.added[pt],k=R.indexOf(S);if(k===-1){for(let K=0;K<M.length;K++)if(K>=R.length){R.push(S),k=K;break}else if(R[K]===null){R[K]=S,k=K;break}if(k===-1)break}let j=M[k];if(j)j.connect(S)}}function ot(nt,pt){if(pt===null)nt.matrixWorld.copy(nt.matrix);else nt.matrixWorld.multiplyMatrices(pt.matrixWorld,nt.matrix);nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(i===null)return;let{near:pt,far:S}=nt;if(b.texture!==null){if(b.depthNear>0)pt=b.depthNear;if(b.depthFar>0)S=b.depthFar}if(X.near=U.near=P.near=pt,X.far=U.far=P.far=S,F!==X.near||B!==X.far)i.updateRenderState({depthNear:X.near,depthFar:X.far}),F=X.near,B=X.far;X.layers.mask=nt.layers.mask|6,P.layers.mask=X.layers.mask&-5,U.layers.mask=X.layers.mask&-3;let k=nt.parent,j=X.cameras;ot(X,k);for(let K=0;K<j.length;K++)ot(j[K],k);if(X.projectionMatrix.copy(P.projectionMatrix),X.projectionMatrixInverse.copy(P.projectionMatrixInverse),y===null&&nt.isPerspectiveCamera)y={camera:nt,fov:nt.fov,zoom:nt.zoom};H(nt,X,k)};function H(nt,pt,S){if(S===null)nt.matrix.copy(pt.matrixWorld);else nt.matrix.copy(S.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(pt.matrixWorld);if(nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(pt.projectionMatrix),nt.projectionMatrixInverse.copy(pt.projectionMatrixInverse),nt.isPerspectiveCamera)nt.fov=Dr*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1}this.getCamera=function(){return X},this.getFoveation=function(){if(d===null&&u===null)return;return a},this.setFoveation=function(nt){if(a=nt,d!==null)d.fixedFoveation=nt;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=nt},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(X)},this.getCameraTexture=function(nt){return p[nt]};let Z=null;function Pt(nt,pt){if(c=pt.getViewerPose(l||r),m=pt,c!==null){let S=c.views;if(u!==null)t.setRenderTargetFramebuffer(T,u.framebuffer),t.setRenderTarget(T);let k=!1;if(S.length!==X.cameras.length)X.cameras.length=0,k=!0;for(let ft=0;ft<S.length;ft++){let mt=S[ft],Ot=null;if(u!==null)Ot=u.getViewport(mt);else{let ht=h.getViewSubImage(d,mt);if(Ot=ht.viewport,ft===0)t.setRenderTargetTextures(T,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(T)}let it=L[ft];if(it===void 0)it=new pn,it.layers.enable(ft),it.viewport=new Ne,L[ft]=it;if(it.matrix.fromArray(mt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(mt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),ft===0)X.matrix.copy(it.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale);if(k===!0)X.cameras.push(it)}let j=i.enabledFeatures;if(j&&j.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let ft=h.getDepthInformation(S[0]);if(ft&&ft.isValid&&ft.texture)b.init(ft,i.renderState)}if(j&&j.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let ft=0;ft<S.length;ft++){let mt=S[ft].camera;if(mt){let Ot=p[mt];if(!Ot)Ot=new Nl,p[mt]=Ot;let it=h.getCameraImage(mt);Ot.sourceTexture=it}}}}for(let S=0;S<M.length;S++){let k=R[S],j=M[S];if(k!==null&&j!==void 0)j.update(k,pt,l||r)}if(Z)Z(nt,pt);if(pt.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:pt});m=null}let Mt=new qm;Mt.setAnimationLoop(Pt),this.setAnimationLoop=function(nt){Z=nt},this.dispose=function(){}}}var aS=new Ae,hg=new ie;hg.set(-1,0,0,0,1,0,0,0,1);function lS(t,e){function n(p,g){if(p.matrixAutoUpdate===!0)p.updateMatrix();g.value.copy(p.matrix)}function i(p,g){if(g.color.getRGB(p.fogColor.value,Nu(t)),g.isFog)p.fogNear.value=g.near,p.fogFar.value=g.far;else if(g.isFogExp2)p.fogDensity.value=g.density}function s(p,g,w,T,M){if(g.isNodeMaterial)g.uniformsNeedUpdate=!1;else if(g.isMeshBasicMaterial)r(p,g);else if(g.isMeshLambertMaterial){if(r(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshToonMaterial)r(p,g),d(p,g);else if(g.isMeshPhongMaterial){if(r(p,g),h(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshStandardMaterial){if(r(p,g),u(p,g),g.isMeshPhysicalMaterial)m(p,g,M)}else if(g.isMeshMatcapMaterial)r(p,g),_(p,g);else if(g.isMeshDepthMaterial)r(p,g);else if(g.isMeshDistanceMaterial)r(p,g),b(p,g);else if(g.isMeshNormalMaterial)r(p,g);else if(g.isLineBasicMaterial){if(o(p,g),g.isLineDashedMaterial)a(p,g)}else if(g.isPointsMaterial)l(p,g,w,T);else if(g.isSpriteMaterial)c(p,g);else if(g.isShadowMaterial)p.color.value.copy(g.color),p.opacity.value=g.opacity;else if(g.isShaderMaterial)g.uniformsNeedUpdate=!1}function r(p,g){if(p.opacity.value=g.opacity,g.color)p.diffuse.value.copy(g.color);if(g.emissive)p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity);if(g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.bumpMap){if(p.bumpMap.value=g.bumpMap,n(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===mn)p.bumpScale.value*=-1}if(g.normalMap){if(p.normalMap.value=g.normalMap,n(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===mn)p.normalScale.value.negate()}if(g.displacementMap)p.displacementMap.value=g.displacementMap,n(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias;if(g.emissiveMap)p.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,p.emissiveMapTransform);if(g.specularMap)p.specularMap.value=g.specularMap,n(g.specularMap,p.specularMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest;let w=e.get(g),{envMap:T,envMapRotation:M}=w;if(T){if(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(aS.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(hg);p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio}if(g.lightMap)p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,p.lightMapTransform);if(g.aoMap)p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,p.aoMapTransform)}function o(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map)p.map.value=g.map,n(g.map,p.mapTransform)}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,w,T){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*w,p.scale.value=T*0.5,g.map)p.map.value=g.map,n(g.map,p.uvTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function c(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,0.0001)}function d(p,g){if(g.gradientMap)p.gradientMap.value=g.gradientMap}function u(p,g){if(p.metalness.value=g.metalness,g.metalnessMap)p.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=g.roughness,g.roughnessMap)p.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,p.roughnessMapTransform);if(g.envMap)p.envMapIntensity.value=g.envMapIntensity}function m(p,g,w){if(p.ior.value=g.ior,g.diffuseRoughness>0){if(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap)p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(g.sheen>0){if(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap)p.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,p.sheenColorMapTransform);if(g.sheenRoughnessMap)p.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(g.clearcoat>0){if(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap)p.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,p.clearcoatMapTransform);if(g.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(g.clearcoatNormalMap){if(p.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn)p.clearcoatNormalScale.value.negate()}}if(g.dispersion>0)p.dispersion.value=g.dispersion;if(g.retroreflectivity>0)p.retroreflectivity.value=g.retroreflectivity;if(g.iridescence>0){if(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap)p.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,p.iridescenceMapTransform);if(g.iridescenceThicknessMap)p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(g.transmission>0){if(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap)p.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=g.thickness,g.thicknessMap)p.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)}if(g.anisotropy>0){if(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap)p.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap)p.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,p.specularColorMapTransform);if(g.specularIntensityMap)p.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,p.specularIntensityMapTransform)}function _(p,g){if(g.matcap)p.matcap.value=g.matcap}function b(p,g){let w=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function cS(t,e,n,i){let s={},r={};function o(w,T){let M=T.program;i.uniformBlockBinding(w,M,s[w.id])}function a(w,T){let M=s[w.id];if(M===void 0)_(w),M=l(w),s[w.id]=M,w.addEventListener("dispose",p);let R=T.program;i.updateUBOMapping(w,R);let A=e.render.frame;if(r[w.id]!==A)c(w),r[w.id]=A}function l(w){let T=t.createBuffer(),{__size:M,usage:R}=w;return t.bindBuffer(t.UNIFORM_BUFFER,T),t.bufferData(t.UNIFORM_BUFFER,M,R),t.bindBuffer(t.UNIFORM_BUFFER,null),T}function c(w){let T=s[w.id],{uniforms:M,__cache:R}=w;t.bindBuffer(t.UNIFORM_BUFFER,T);for(let A=0,f=M.length;A<f;A++){let y=M[A];if(Array.isArray(y))for(let P=0,U=y.length;P<U;P++)h(y[P],A,P,R);else h(y,A,0,R)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(w,T,M,R){if(u(w,T,M,R)===!0){let{__offset:A,value:f}=w;if(Array.isArray(f)){let y=0;for(let P=0;P<f.length;P++){let U=f[P],L=b(U,!0);d(U,w.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,w.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,w.__data)}}function d(w,T,M){if(typeof w==="number"||typeof w==="boolean")T[M]=w;else if(w.isMatrix3)T[M]=w.elements[0],T[M+1]=w.elements[1],T[M+2]=w.elements[2],T[M+3]=0,T[M+4]=w.elements[3],T[M+5]=w.elements[4],T[M+6]=w.elements[5],T[M+7]=0,T[M+8]=w.elements[6],T[M+9]=w.elements[7],T[M+10]=w.elements[8],T[M+11]=0;else if(ArrayBuffer.isView(w))T.set(w.subarray(0,T.length-M),M);else w.toArray(T,M)}function u(w,T,M,R){let A=w.value,f=T+"_"+M;if(Array.isArray(A)){if(R[f]===void 0)R[f]=[];let y=R[f],P=!1;for(let U=0;U<A.length;U++)if(m(A[U],y,U)===!0)P=!0;return P}return m(A,R,f)}function m(w,T,M){if(T[M]===void 0){if(typeof w==="number"||typeof w==="boolean")T[M]=w;else if(ArrayBuffer.isView(w))T[M]=w.slice();else T[M]=w.clone();return!0}else{let R=T[M];if(typeof w==="number"||typeof w==="boolean"){if(R!==w)return T[M]=w,!0}else if(ArrayBuffer.isView(w))return!0;else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function _(w){let T=w.uniforms,M=0,R=16;for(let f=0,y=T.length;f<y;f++){let P=Array.isArray(T[f])?T[f]:[T[f]];for(let U=0,L=P.length;U<L;U++){let X=P[U],F=Array.isArray(X.value)?X.value:[X.value],B=Array.isArray(T[f])||Array.isArray(X.value),Y=M;for(let G=0,ot=F.length;G<ot;G++){let H=F[G],Z=b(H,B),Pt=M%R,Mt=Pt%Z.boundary,nt=Pt+Mt;if(M+=Mt,nt!==0&&R-nt<Z.storage)M+=R-nt;if(G===0)Y=M;M+=Z.storage}let st=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new st((M-Y)/Float32Array.BYTES_PER_ELEMENT),X.__offset=Y}}let A=M%R;if(A>0)M+=R-A;return w.__size=M,w.__cache={},this}function b(w,T){let M={boundary:0,storage:0};if(typeof w==="number"||typeof w==="boolean")M.boundary=4,M.storage=4;else if(w.isVector2)M.boundary=8,M.storage=8;else if(w.isVector3||w.isColor)M.boundary=16,M.storage=12;else if(w.isVector4)M.boundary=16,M.storage=16;else if(w.isMatrix3)M.boundary=16,M.storage=48;else if(w.isMatrix4)M.boundary=16,M.storage=64;else if(w.isTexture)te("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(w))M.boundary=16,M.storage=w.byteLength;else te("WebGLRenderer: Unsupported uniform value type.",w);if(T===!0)M.boundary=16,M.storage=Math.ceil(M.storage/16)*16;return M}function p(w){let T=w.target;T.removeEventListener("dispose",p),t.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let w in s)t.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:g}}var hS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function uS(){if(Si===null)Si=new Rl(hS,16,16,Xs,yi),Si.name="DFG_LUT",Si.minFilter=Xn,Si.magFilter=Xn,Si.wrapS=ml,Si.wrapT=ml,Si.generateMipmaps=!1,Si.needsUpdate=!0;return Si}class nd{constructor(t={}){let{canvas:e=om(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=oi}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let _=u,b=new Set([kh,Bh,Fh]),p=new Set([oi,hs,Oo,Vs,Uh,Oh]),g=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,R=null,A=[],f=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,L=null,X=null,F=null,B=null;this._outputColorSpace=Ml;let Y=0,st=0,G=null,ot=-1,H=null,Z=new Ne,Pt=new Ne,Mt=null,nt=new ue(0),pt=0,{width:S,height:k}=e,j=1,K=null,at=null,ft=new Ne(0,0,S,k),mt=new Ne(0,0,S,k),Ot=!1,it=new ks,ht=new Pl,gt=!1,bt=!1,Ct=new Ae,zt=new I,Yt=new Ne,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function ye(){return G===null?j:1}let O=n;function qe(v,N){return e.getContext(v,N)}let oe,He,Tt,Te,jt,ne,Ye,E,x,V,dt,ct,yt,Et,Q,rt,wt,Jt,C,tt,ut,xt,It;try{let v={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${up}`);if(e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Zt,!1),O===null){if(O=qe("webgl2",v),O===null)if(qe("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(v){throw e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),Qt("WebGLRenderer: "+v.message),v}function Nt(){if(oe=new Sy(O),oe.init(),ut=new sS(O,oe),He=new uy(O,oe,t,ut),Tt=new nS(O,oe),He.reversedDepthBuffer&&d)Tt.buffers.depth.setReversed(!0);X=O.createFramebuffer(),F=O.createFramebuffer(),B=O.createFramebuffer(),Te=new Ty(O),jt=new Hb,ne=new iS(O,oe,Tt,jt,He,ut,Te),Ye=new by(P),E=new wx(O),xt=new cy(O,E),x=new My(O,E,Te,xt),V=new Ay(O,x,E,xt,Te),Jt=new Ey(O,He,ne),Q=new dy(jt),dt=new Gb(P,Ye,oe,He,xt,Q),ct=new lS(P,jt),yt=new Wb,Et=new Jb(oe),wt=new ly(P,Ye,Tt,V,m,a),rt=new eS(P,V,He),It=new cS(O,Te,He,Tt),C=new hy(O,oe,Te),tt=new wy(O,oe,Te),Te.programs=dt.programs,P.capabilities=He,P.extensions=oe,P.properties=jt,P.renderLists=yt,P.shadowMap=rt,P.state=Tt,P.info=Te}if(_!==oi)y=new Cy(_,e.width,e.height,o,i,s);let kt=new cg(P,O);this.xr=kt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let v=oe.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=oe.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(v){if(v===void 0||v===j)return;j=v,this.setSize(S,k,!1)},this.getSize=function(v){return v.set(S,k)},this.setSize=function(v,N,J=!0){if(kt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}if(S=v,k=N,e.width=Math.floor(v*j),e.height=Math.floor(N*j),J===!0)e.style.width=v+"px",e.style.height=N+"px";if(y!==null)y.setSize(e.width,e.height);this.setViewport(0,0,v,N)},this.getDrawingBufferSize=function(v){return v.set(S*j,k*j).floor()},this.setDrawingBufferSize=function(v,N,J){if(S=v,k=N,j=J,e.width=Math.floor(v*J),e.height=Math.floor(N*J),y!==null)y.setSize(e.width,e.height);this.setViewport(0,0,v,N)},this.setEffects=function(v){if(_===oi){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let N=0;N<v.length;N++)if(v[N].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Z)},this.getViewport=function(v){return v.copy(ft)},this.setViewport=function(v,N,J,W){if(v.isVector4)ft.set(v.x,v.y,v.z,v.w);else ft.set(v,N,J,W);Tt.viewport(Z.copy(ft).multiplyScalar(ye()).round())},this.getScissor=function(v){return v.copy(mt)},this.setScissor=function(v,N,J,W){if(v.isVector4)mt.set(v.x,v.y,v.z,v.w);else mt.set(v,N,J,W);Tt.scissor(Pt.copy(mt).multiplyScalar(ye()).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(v){Tt.setScissorTest(Ot=v)},this.setOpaqueSort=function(v){K=v},this.setTransparentSort=function(v){at=v},this.getClearColor=function(v){return v.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(v=!0,N=!0,J=!0){let W=0;if(v){let q=!1;if(G!==null){let At=G.texture.format;q=b.has(At)}if(q){let At=G.texture.type,Gt=p.has(At),Rt=wt.getClearColor(),Ut=wt.getClearAlpha(),{r:Kt,g:ee,b:_e}=Rt;if(Gt)g[0]=Kt,g[1]=ee,g[2]=_e,g[3]=Ut,O.clearBufferuiv(O.COLOR,0,g);else w[0]=Kt,w[1]=ee,w[2]=_e,w[3]=Ut,O.clearBufferiv(O.COLOR,0,w)}else W|=O.COLOR_BUFFER_BIT}if(N)W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(J)W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(W!==0)O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),L=v},this.dispose=function(){if(e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),y!==null)y.dispose();wt.dispose(),yt.dispose(),Et.dispose(),ne.dispose(),jt.dispose(),Ye.dispose(),V.dispose(),x.dispose(),xt.dispose(),It.dispose(),dt.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",yf),kt.removeEventListener("sessionend",bf),Ps.stop()};function St(v){v.preventDefault(),wu("WebGLRenderer: Context Lost."),U=!0}function ae(){wu("WebGLRenderer: Context Restored."),U=!1;let v=Te.autoReset,N=rt.enabled,J=rt.autoUpdate,W=rt.needsUpdate,q=rt.type;Nt(),Te.autoReset=v,rt.enabled=N,rt.autoUpdate=J,rt.needsUpdate=W,rt.type=q}function Zt(v){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Dt(v){let N=v.target;N.removeEventListener("dispose",Dt),pe(N)}function pe(v){We(v),jt.remove(v)}function We(v){let N=jt.get(v).programs;if(N!==void 0){if(N.forEach(function(J){dt.releaseProgram(J)}),v.isShaderMaterial||v.isNodeMaterial)dt.releaseShaderCache(v)}}this.renderBufferDirect=function(v,N,J,W,q,At){if(N===null)N=he;let Gt=q.isMesh&&q.matrixWorld.determinantAffine()<0,Rt=K0(v,N,J,W,q);Tt.setMaterial(W,Gt);let Ut=J.index,Kt=1;if(W.wireframe===!0){if(Ut=x.getWireframeAttribute(J),Ut===void 0)return;Kt=2}let ee=J.drawRange,_e=J.attributes.position,qt=ee.start*Kt,me=(ee.start+ee.count)*Kt;if(At!==null)qt=Math.max(qt,At.start*Kt),me=Math.min(me,(At.start+At.count)*Kt);if(Ut!==null)qt=Math.max(qt,0),me=Math.min(me,Ut.count);else if(_e!==void 0&&_e!==null)qt=Math.max(qt,0),me=Math.min(me,_e.count);let Be=me-qt;if(Be<0||Be===1/0)return;xt.setup(q,W,Rt,J,Ut);let Ie,Ce=C;if(Ut!==null)Ie=E.get(Ut),Ce=tt,Ce.setIndex(Ie);if(q.isMesh)if(W.wireframe===!0)Tt.setLineWidth(W.wireframeLinewidth*ye()),Ce.setMode(O.LINES);else Ce.setMode(O.TRIANGLES);else if(q.isLine){let hn=W.linewidth;if(hn===void 0)hn=1;if(Tt.setLineWidth(hn*ye()),q.isLineSegments)Ce.setMode(O.LINES);else if(q.isLineLoop)Ce.setMode(O.LINE_LOOP);else Ce.setMode(O.LINE_STRIP)}else if(q.isPoints)Ce.setMode(O.POINTS);else if(q.isSprite)Ce.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(!oe.get("WEBGL_multi_draw")){let{_multiDrawStarts:hn,_multiDrawCounts:Ht,_multiDrawCount:yn}=q,be=Ut?E.get(Ut).bytesPerElement:1,Is=jt.get(W).currentProgram.getUniforms();for(let un=0;un<yn;un++)Is.setValue(O,"_gl_DrawID",un),Ce.render(hn[un]/be,Ht[un])}else Ce.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Ce.renderInstances(qt,Be,q.count);else if(J.isInstancedBufferGeometry){let hn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ht=Math.min(J.instanceCount,hn);Ce.renderInstances(qt,Be,Ht)}else Ce.render(qt,Be)};function Gn(v,N,J,W){if(L!==null&&v.isNodeMaterial)L.setObject(W,v);if(gt===!0)Q.setState(v,J,!1);if(v.transparent===!0&&v.side===Wn&&v.forceSinglePass===!1)v.side=mn,v.needsUpdate=!0,po(v,N,W),v.side=Ur,v.needsUpdate=!0,po(v,N,W),v.side=Wn;else po(v,N,W)}this.compile=function(v,N,J=null){if(J===null)J=v;if(L!==null)L.renderStart(v,N,J);if(R=Et.get(J),R.init(N),f.push(R),J.traverseVisible(function(q){if(q.isLight&&q.layers.test(N.layers)){if(R.pushLight(q),q.castShadow)R.pushShadow(q)}}),v!==J)v.traverseVisible(function(q){if(q.isLight&&q.layers.test(N.layers)){if(R.pushLight(q),q.castShadow)R.pushShadow(q)}});if(R.setupLights(),L!==null)L.updateLights(R.state.lightsArray);if(bt=this.localClippingEnabled,gt=Q.init(this.clippingPlanes,bt),gt===!0)Q.setGlobalState(this.clippingPlanes,N);if(L!==null)rt.render(R.state.shadowsArray,J,N);let W=new Set;if(v.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let At=q.material;if(At)if(Array.isArray(At))for(let Gt=0;Gt<At.length;Gt++){let Rt=At[Gt];Gn(Rt,J,N,q),W.add(Rt)}else Gn(At,J,N,q),W.add(At)}),R=f.pop(),L!==null)L.renderEnd();return W},this.compileAsync=function(v,N,J=null){let W=this.compile(v,N,J);return new Promise((q)=>{function At(){if(W.forEach(function(Gt){let Ut=jt.get(Gt).currentProgram;if(Ut===void 0||Ut.isReady())W.delete(Gt)}),W.size===0){q(v);return}setTimeout(At,10)}if(oe.get("KHR_parallel_shader_compile")!==null)At();else setTimeout(At,10)})};let Yc=null;function $0(v){if(Yc)Yc(v)}function yf(){Ps.stop()}function bf(){Ps.start()}let Ps=new qm;if(Ps.setAnimationLoop($0),typeof self<"u")Ps.setContext(self);this.setAnimationLoop=function(v){Yc=v,kt.setAnimationLoop(v),v===null?Ps.stop():Ps.start()},kt.addEventListener("sessionstart",yf),kt.addEventListener("sessionend",bf),this.render=function(v,N){if(N!==void 0&&N.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(L!==null)L.renderStart(v,N);let J=kt.enabled===!0&&kt.isPresenting===!0,W=y!==null&&(G===null||J)&&y.begin(P,G);if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(N.parent===null&&N.matrixWorldAutoUpdate===!0)N.updateMatrixWorld();if(kt.enabled===!0&&kt.isPresenting===!0&&(y===null||y.isCompositing()===!1)){if(kt.cameraAutoUpdate===!0)kt.updateCamera(N);N=kt.getCamera()}if(v.isScene===!0)v.onBeforeRender(P,v,N,G);if(R=Et.get(v,f.length),R.init(N),R.state.textureUnits=ne.getTextureUnits(),f.push(R),Ct.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera)ht.setFromArrayCamera(N);else it.setFromProjectionMatrix(Ct,Mu,N.reversedDepth);if(bt=this.localClippingEnabled,gt=Q.init(this.clippingPlanes,bt),M=yt.get(v,A.length),M.init(),A.push(M),this.info.render.frame++,kt.enabled===!0&&kt.isPresenting===!0){let Gt=P.xr.getDepthSensingMesh();if(Gt!==null)Zc(Gt,N,-1/0,P.sortObjects)}if(Zc(v,N,0,P.sortObjects),M.finish(),L!==null)L.updateLights(R.state.lightsArray);if(P.sortObjects===!0)M.sort(K,at);if(fe=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,fe)wt.addToRenderList(M,v);if(this.info.autoReset===!0)this.info.reset();if(gt===!0)Q.beginShadows();let q=R.state.shadowsArray;if(rt.render(q,v,N),gt===!0)Q.endShadows();if((W&&y.hasRenderPass())===!1){let Gt=M.opaque,Rt=M.transmissive;if(R.setupLights(),N.isArrayCamera){let Ut=N.cameras;if(Rt.length>0)for(let Kt=0,ee=Ut.length;Kt<ee;Kt++){let _e=Ut[Kt];Mf(Gt,Rt,v,_e)}if(fe)wt.render(v);for(let Kt=0,ee=Ut.length;Kt<ee;Kt++){let _e=Ut[Kt];Sf(M,v,_e,_e.viewport)}}else{if(Rt.length>0)Mf(Gt,Rt,v,N);if(fe)wt.render(v);Sf(M,v,N)}}if(G!==null&&st===0)ne.updateMultisampleRenderTarget(G),ne.updateRenderTargetMipmap(G);if(W)y.end(P);if(v.isScene===!0)v.onAfterRender(P,v,N);if(xt.resetDefaultState(),ot=-1,H=null,f.pop(),f.length>0){if(R=f[f.length-1],ne.setTextureUnits(R.state.textureUnits),gt===!0)Q.setGlobalState(P.clippingPlanes,R.state.camera)}else R=null;if(A.pop(),A.length>0)M=A[A.length-1];else M=null;if(L!==null)L.renderEnd()};function Zc(v,N,J,W){if(v.visible===!1)return;if(v.layers.test(N.layers)){if(v.isGroup)J=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(N)}else if(v.isLight){if(R.pushLight(v),v.castShadow)R.pushShadow(v)}else if(v.isSprite){let Gt=N.isArrayCamera?ht:it;if(!v.frustumCulled||v.intersectsFrustum(Gt)){if(W)Yt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Ct);let Rt=V.update(v),Ut=v.material;if(Ut.visible)M.push(v,Rt,Ut,J,Yt.z,null,N)}}else if(v.isMesh||v.isLine||v.isPoints){let Gt=N.isArrayCamera?ht:it;if(!v.frustumCulled||v.intersectsFrustum(Gt)){let Rt=V.update(v),Ut=v.material;if(W){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();Yt.copy(v.boundingSphere.center)}else{if(Rt.boundingSphere===null)Rt.computeBoundingSphere();Yt.copy(Rt.boundingSphere.center)}Yt.applyMatrix4(v.matrixWorld).applyMatrix4(Ct)}if(Array.isArray(Ut)){let Kt=Rt.groups;for(let ee=0,_e=Kt.length;ee<_e;ee++){let qt=Kt[ee],me=Ut[qt.materialIndex];if(me&&me.visible)M.push(v,Rt,me,J,Yt.z,qt,N)}}else if(Ut.visible)M.push(v,Rt,Ut,J,Yt.z,null,N)}}}let At=v.children;for(let Gt=0,Rt=At.length;Gt<Rt;Gt++)Zc(At[Gt],N,J,W)}function Sf(v,N,J,W){let{opaque:q,transmissive:At,transparent:Gt}=v;if(R.setupLightsView(J),gt===!0)Q.setGlobalState(P.clippingPlanes,J);if(W)Tt.viewport(Z.copy(W));if(q.length>0)Oa(q,N,J);if(At.length>0)Oa(At,N,J);if(Gt.length>0)Oa(Gt,N,J);Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Mf(v,N,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[W.id]===void 0){let qt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[W.id]=new qn(1,1,{generateMipmaps:!0,type:qt?yi:oi,minFilter:Fr,samples:Math.max(4,He.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let At=R.state.transmissionRenderTarget[W.id],Gt=W.viewport||Z;At.setSize(Gt.z*P.transmissionResolutionScale,Gt.w*P.transmissionResolutionScale);let Rt=P.getRenderTarget(),Ut=P.getActiveCubeFace(),Kt=P.getActiveMipmapLevel();if(P.setRenderTarget(At),P.getClearColor(nt),pt=P.getClearAlpha(),pt<1)P.setClearColor(16777215,0.5);if(P.clear(),fe)wt.render(J);let ee=P.toneMapping;P.toneMapping=xi;let _e=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(R.setupLightsView(W),gt===!0)Q.setGlobalState(P.clippingPlanes,W);if(Oa(v,J,W),ne.updateMultisampleRenderTarget(At),ne.updateRenderTargetMipmap(At),oe.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let me=0,Be=N.length;me<Be;me++){let Ie=N[me],{object:Ce,geometry:hn,material:Ht,group:yn}=Ie;if(Ht.side===Wn&&Ce.layers.test(W.layers)){let be=Ht.side;Ht.side=mn,Ht.needsUpdate=!0,wf(Ce,J,W,hn,Ht,yn),Ht.side=be,Ht.needsUpdate=!0,qt=!0}}if(qt===!0)ne.updateMultisampleRenderTarget(At),ne.updateRenderTargetMipmap(At)}if(P.setRenderTarget(Rt,Ut,Kt),P.setClearColor(nt,pt),_e!==void 0)W.viewport=_e;P.toneMapping=ee}function Oa(v,N,J){let W=N.isScene===!0?N.overrideMaterial:null;for(let q=0,At=v.length;q<At;q++){let Gt=v[q],{object:Rt,geometry:Ut,group:Kt}=Gt,ee=Gt.material;if(ee.allowOverride===!0&&W!==null)ee=W;if(Rt.layers.test(J.layers))wf(Rt,N,J,Ut,ee,Kt)}}function wf(v,N,J,W,q,At){if(L!==null&&q.isNodeMaterial)L.setObject(v,q);if(v.onBeforeRender(P,N,J,W,q,At),v.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),q.onBeforeRender(P,N,J,W,v,At),q.transparent===!0&&q.side===Wn&&q.forceSinglePass===!1)q.side=mn,q.needsUpdate=!0,P.renderBufferDirect(J,N,W,q,v,At),q.side=Ur,q.needsUpdate=!0,P.renderBufferDirect(J,N,W,q,v,At),q.side=Wn;else P.renderBufferDirect(J,N,W,q,v,At);v.onAfterRender(P,N,J,W,q,At)}function Tf(v){let N=0;for(let J of v)if(J.texture!==null)N++;return N}function po(v,N,J){if(N.isScene!==!0)N=he;let W=jt.get(v),q=R.state.lights,At=R.state.shadowsArray,Gt=q.state.version,Rt=dt.getParameters(v,q.state,At,N,J,R.state.lightProbeGridArray),Ut=dt.getProgramCacheKey(Rt),Kt=W.programs;W.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;let ee=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;if(W.envMap=Ye.get(v.envMap||W.environment,ee),W.envMapRotation=W.environment!==null&&v.envMap===null?N.environmentRotation:v.envMapRotation,Kt===void 0)v.addEventListener("dispose",Dt),Kt=new Map,W.programs=Kt,W.programVariants=new Map;let _e=Kt.get(Ut);if(_e!==void 0){if(W.currentProgram===_e&&W.lightsStateVersion===Gt)return Af(v,Rt),_e}else{if(Rt.uniforms=dt.getUniforms(v),L!==null&&v.isNodeMaterial)L.build(v,J,Rt);v.onBeforeCompile(Rt,P),_e=dt.acquireProgram(Rt,Ut),Kt.set(Ut,_e),W.uniforms=Rt.uniforms}let qt=W.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)qt.clippingPlanes=Q.uniform;if(Af(v,Rt),W.needsLights=Q0(v),W.lightsStateVersion=Gt,W.needsLights)qt.ambientLightColor.value=q.state.ambient,qt.sunLights.value=q.state.sun,qt.sunLightShadows.value=q.state.sunShadow,qt.directionalLights.value=q.state.directional,qt.directionalLightShadows.value=q.state.directionalShadow,qt.spotLights.value=q.state.spot,qt.spotLightShadows.value=q.state.spotShadow,qt.rectAreaLights.value=q.state.rectArea,qt.ltc_1.value=q.state.rectAreaLTC1,qt.ltc_2.value=q.state.rectAreaLTC2,qt.pointLights.value=q.state.point,qt.pointLightShadows.value=q.state.pointShadow,qt.hemisphereLights.value=q.state.hemi,qt.sunShadowMatrix.value=q.state.sunShadowMatrix,qt.sunShadowCascade.value=q.state.sunShadowCascade,qt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,qt.spotLightMatrix.value=q.state.spotLightMatrix,qt.spotLightMap.value=q.state.spotLightMap,qt.pointShadowMatrix.value=q.state.pointShadowMatrix;return W.numLightProbeGrids=Tf(R.state.lightProbeGridArray),W.currentProgram=_e,W.uniformsList=null,_e}function J0(v,N,J,W,q){let At=jt.get(v),Gt=At.currentProgram.id+","+W+","+q,Rt=At.programVariants.get(Gt);if(Rt===void 0)Rt=po(v,N,J),At.programVariants.set(Gt,Rt);else At.currentProgram=Rt,At.uniformsList=null,At.outputColorSpace=W,At.toneMapping=q;return Rt}function Ef(v){if(v.uniformsList===null){let N=v.currentProgram.getUniforms();v.uniformsList=Zo.seqWithValue(N.seq,v.uniforms)}return v.uniformsList}function Af(v,N){let J=jt.get(v);J.outputColorSpace=N.outputColorSpace,J.batching=N.batching,J.batchingColor=N.batchingColor,J.instancing=N.instancing,J.instancingColor=N.instancingColor,J.instancingMorph=N.instancingMorph,J.skinning=N.skinning,J.morphTargets=N.morphTargets,J.morphNormals=N.morphNormals,J.morphColors=N.morphColors,J.morphTargetsCount=N.morphTargetsCount,J.numClippingPlanes=N.numClippingPlanes,J.numIntersection=N.numClipIntersection,J.vertexAlphas=N.vertexAlphas,J.vertexTangents=N.vertexTangents,J.toneMapping=N.toneMapping}function K0(v,N,J,W,q){if(N.isScene!==!0)N=he;ne.resetTextureUnits();let At=N.fog,Gt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,Rt=G===null?P.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:xe.workingColorSpace,Ut=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Kt=Ye.get(W.envMap||Gt,Ut),ee=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,_e=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),qt=!!J.morphAttributes.position,me=!!J.morphAttributes.normal,Be=!!J.morphAttributes.color,Ie=xi;if(W.toneMapped){if(G===null||G.isXRRenderTarget===!0)Ie=P.toneMapping}let Ce=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,hn=Ce!==void 0?Ce.length:0,Ht=jt.get(W),yn=R.state.lights;if(gt===!0){if(bt===!0||v!==H){let De=v===H&&W.id===ot;Q.setState(W,v,De)}}let be=!1,Is=!1;if(W.version===Ht.__version){if(Ht.needsLights&&Ht.lightsStateVersion!==yn.state.version)be=!0;else if(q.isBatchedMesh&&Ht.batching===!1)be=!0;else if(!q.isBatchedMesh&&Ht.batching===!0)be=!0;else if(q.isBatchedMesh&&Ht.batchingColor===!0&&q._colorsTexture===null)be=!0;else if(q.isBatchedMesh&&Ht.batchingColor===!1&&q._colorsTexture!==null)be=!0;else if(q.isInstancedMesh&&Ht.instancing===!1)be=!0;else if(!q.isInstancedMesh&&Ht.instancing===!0)be=!0;else if(q.isSkinnedMesh&&Ht.skinning===!1)be=!0;else if(!q.isSkinnedMesh&&Ht.skinning===!0)be=!0;else if(q.isInstancedMesh&&Ht.instancingColor===!0&&q.instanceColor===null)be=!0;else if(q.isInstancedMesh&&Ht.instancingColor===!1&&q.instanceColor!==null)be=!0;else if(q.isInstancedMesh&&Ht.instancingMorph===!0&&q.morphTexture===null)be=!0;else if(q.isInstancedMesh&&Ht.instancingMorph===!1&&q.morphTexture!==null)be=!0;else if(Ht.envMap!==Kt)be=!0;else if(W.fog===!0&&Ht.fog!==At)be=!0;else if(Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==Q.numPlanes||Ht.numIntersection!==Q.numIntersection))be=!0;else if(Ht.vertexAlphas!==ee)be=!0;else if(Ht.vertexTangents!==_e)be=!0;else if(Ht.morphTargets!==qt)be=!0;else if(Ht.morphNormals!==me)be=!0;else if(Ht.morphColors!==Be)be=!0;else if(Ht.morphTargetsCount!==hn)be=!0;else if(Ht.numLightProbeGrids!==Tf(R.state.lightProbeGridArray))be=!0;else if(Ht.outputColorSpace!==Rt||Ht.toneMapping!==Ie)Is=!0}else be=!0,Ht.__version=W.version;let un=Ht.currentProgram;if(be===!0||Is===!0){if(un=Is===!0?J0(W,N,q,Rt,Ie):po(W,N,q),L&&W.isNodeMaterial)L.onUpdateProgram(W,un,Ht)}let Fa=!1,ns=!1,Ds=!1,ve=un.getUniforms(),je=Ht.uniforms;if(Tt.useProgram(un.program))Fa=!0,ns=!0,Ds=!0;if(W.id!==ot)ot=W.id,ns=!0;if(Fa||H!==v){if(Tt.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();ve.setValue(O,"projectionMatrix",v.projectionMatrix),ve.setValue(O,"viewMatrix",v.matrixWorldInverse);let Ze=ve.map.cameraPosition;if(Ze!==void 0)Ze.setValue(O,zt.setFromMatrixPosition(v.matrixWorld));if(He.logarithmicDepthBuffer)ve.setValue(O,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)ve.setValue(O,"isOrthographic",v.isOrthographicCamera===!0);if(H!==v)H=v,ns=!0,Ds=!0}if(Ht.needsLights){if(yn.state.sunShadowMap.length>0)ve.setValue(O,"sunShadowMap",yn.state.sunShadowMap,ne);if(yn.state.directionalShadowMap.length>0)ve.setValue(O,"directionalShadowMap",yn.state.directionalShadowMap,ne);if(yn.state.spotShadowMap.length>0)ve.setValue(O,"spotShadowMap",yn.state.spotShadowMap,ne);if(yn.state.pointShadowMap.length>0)ve.setValue(O,"pointShadowMap",yn.state.pointShadowMap,ne)}if(q.isSkinnedMesh){ve.setOptional(O,q,"bindMatrix"),ve.setOptional(O,q,"bindMatrixInverse");let De=q.skeleton;if(De){if(De.boneTexture===null)De.computeBoneTexture();ve.setValue(O,"boneTexture",De.boneTexture,ne)}}if(q.isBatchedMesh){if(ve.setOptional(O,q,"batchingTexture"),ve.setValue(O,"batchingTexture",q._matricesTexture,ne),ve.setOptional(O,q,"batchingIdTexture"),ve.setValue(O,"batchingIdTexture",q._indirectTexture,ne),ve.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null)ve.setValue(O,"batchingColorTexture",q._colorsTexture,ne)}let ei=J.morphAttributes;if(ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)Jt.update(q,J,un);if(ns||Ht.receiveShadow!==q.receiveShadow)Ht.receiveShadow=q.receiveShadow,ve.setValue(O,"receiveShadow",q.receiveShadow);if((W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null)je.envMapIntensity.value=N.environmentIntensity;if(je.dfgLUT!==void 0)je.dfgLUT.value=uS();if(ns){if(ve.setValue(O,"toneMappingExposure",P.toneMappingExposure),Ht.needsLights)j0(je,Ds);if(At&&W.fog===!0)ct.refreshFogUniforms(je,At);if(ct.refreshMaterialUniforms(je,W,j,k,R.state.transmissionRenderTarget[v.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let De=T,Ze=0;for(let di of R.state.lightProbeGridArray){if(di.texture===null)continue;De.textures[Ze]=di.texture,De.min[Ze]=di.boundingBox.min,De.max[Ze]=di.boundingBox.max,De.resolution[Ze]=di.resolution,De.intensity[Ze]=di.intensity,Ze++}for(let di in De)De[di].length=Ze;je.probesSH.value=De.textures,je.probesMin.value=De.min,je.probesMax.value=De.max,je.probesResolution.value=De.resolution,je.probesIntensity.value=De.intensity}Zo.upload(O,Ef(Ht),je,ne)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)Zo.upload(O,Ef(Ht),je,ne),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)ve.setValue(O,"center",q.center);if(ve.setValue(O,"modelViewMatrix",q.modelViewMatrix),ve.setValue(O,"normalMatrix",q.normalMatrix),ve.setValue(O,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let De=W.uniformsGroups;for(let Ze=0,di=De.length;Ze<di;Ze++){let Cf=De[Ze];It.update(Cf,un),It.bind(Cf,un)}}return un}function j0(v,N){v.ambientLightColor.needsUpdate=N,v.sunLights.needsUpdate=N,v.sunLightShadows.needsUpdate=N,v.directionalLights.needsUpdate=N,v.directionalLightShadows.needsUpdate=N,v.pointLights.needsUpdate=N,v.pointLightShadows.needsUpdate=N,v.spotLights.needsUpdate=N,v.spotLightShadows.needsUpdate=N,v.rectAreaLights.needsUpdate=N,v.hemisphereLights.needsUpdate=N}function Q0(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return st},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(v,N,J){let W=jt.get(v);if(W.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1)W.__useRenderToTexture=!1;jt.get(v.texture).__webglTexture=N,jt.get(v.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,N){let J=jt.get(v);J.__webglFramebuffer=N,J.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(v,N=0,J=0){G=v,Y=N,st=J;let W=null,q=!1,At=!1;if(v){let Rt=jt.get(v);if(Rt.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(O.FRAMEBUFFER,Rt.__webglFramebuffer),Z.copy(v.viewport),Pt.copy(v.scissor),Mt=v.scissorTest,Tt.viewport(Z),Tt.scissor(Pt),Tt.setScissorTest(Mt),ot=-1;return}else if(Rt.__webglFramebuffer===void 0)ne.setupRenderTarget(v);else if(Rt.__hasExternalTextures)ne.rebindTextures(v,jt.get(v.texture).__webglTexture,jt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let ee=v.depthTexture;if(Rt.__boundDepthTexture!==ee){if(ee!==null&&jt.has(ee)&&(v.width!==ee.image.width||v.height!==ee.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(v)}}let Ut=v.texture;if(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)At=!0;let Kt=jt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(Kt[N]))W=Kt[N][J];else W=Kt[N];q=!0}else if(v.samples>0&&ne.useMultisampledRTT(v)===!1)W=jt.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(Kt))W=Kt[J];else W=Kt;Z.copy(v.viewport),Pt.copy(v.scissor),Mt=v.scissorTest}else Z.copy(ft).multiplyScalar(j).round(),Pt.copy(mt).multiplyScalar(j).round(),Mt=Ot;if(J!==0)W=X;if(Tt.bindFramebuffer(O.FRAMEBUFFER,W))Tt.drawBuffers(v,W);if(Tt.viewport(Z),Tt.scissor(Pt),Tt.setScissorTest(Mt),q){let Rt=jt.get(v.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,Rt.__webglTexture,J)}else if(At){let Rt=N;for(let Ut=0;Ut<v.textures.length;Ut++){let Kt=jt.get(v.textures[Ut]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ut,Kt.__webglTexture,J,Rt)}}else if(v!==null&&J!==0){let Rt=jt.get(v.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Rt.__webglTexture,J)}ot=-1};function Rf(v){let N=jt.get(v);if(N.__readFormat!==v.format||N.__readType!==v.type)N.__readFormat=v.format,N.__readType=v.type,N.__formatReadable=He.textureFormatReadable(v.format),N.__typeReadable=He.textureTypeReadable(v.type);return N}if(this.readRenderTargetPixels=function(v,N,J,W,q,At,Gt,Rt=0){if(!(v&&v.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=jt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Gt!==void 0)Ut=Ut[Gt];if(Array.isArray(Ut))Ut=Ut[0];if(Ut){let Kt=Tt.getBoundFramebuffer(O.READ_FRAMEBUFFER);Tt.bindFramebuffer(O.READ_FRAMEBUFFER,Ut);try{let ee=v.textures[Rt],{format:_e,type:qt}=ee;if(v.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+Rt);let me=Rf(ee);if(me.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(N>=0&&N<=v.width-W&&(J>=0&&J<=v.height-q))O.readPixels(N,J,W,q,ut.convert(_e),ut.convert(qt),At)}finally{Tt.bindFramebuffer(O.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(v,N,J,W,q,At,Gt,Rt=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=jt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Gt!==void 0)Ut=Ut[Gt];if(Array.isArray(Ut))Ut=Ut[0];if(Ut)if(N>=0&&N<=v.width-W&&(J>=0&&J<=v.height-q)){let Kt=Tt.getBoundFramebuffer(O.READ_FRAMEBUFFER);Tt.bindFramebuffer(O.READ_FRAMEBUFFER,Ut);let ee=v.textures[Rt],{format:_e,type:qt}=ee;if(v.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+Rt);let me=Rf(ee);if(me.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.bufferData(O.PIXEL_PACK_BUFFER,At.byteLength,O.STREAM_READ),O.readPixels(N,J,W,q,ut.convert(_e),ut.convert(qt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(O.READ_FRAMEBUFFER,Kt);let Ie=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await lm(O,Ie,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,At),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Be),O.deleteSync(Ie),At}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,N=null,J=0){let W=Math.pow(2,-J),q=Math.floor(v.image.width*W),At=Math.floor(v.image.height*W),Gt=N!==null?N.x:0,Rt=N!==null?N.y:0;ne.setTexture2D(v,0),Tt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,Gt,Rt,q,At),Tt.unbindTexture()},this.copyTextureToTexture=function(v,N,J=null,W=null,q=0,At=0){let Gt,Rt,Ut,Kt,ee,_e,qt,me,Be,Ie=v.isCompressedTexture?v.mipmaps[At]:v.image;if(J!==null)Gt=J.max.x-J.min.x,Rt=J.max.y-J.min.y,Ut=J.isBox3?J.max.z-J.min.z:1,Kt=J.min.x,ee=J.min.y,_e=J.isBox3?J.min.z:0;else{let ve=Math.pow(2,-q);if(Gt=Math.floor(v.width*ve),Rt=Math.floor(v.height*ve),v.isDataArrayTexture)Ut=Ie.depth;else if(v.isData3DTexture)Ut=Math.floor(Ie.depth*ve);else Ut=1;Kt=0,ee=0,_e=0}if(W!==null)qt=W.x,me=W.y,Be=W.z;else qt=0,me=0,Be=0;let Ce=ut.convert(N.format),hn=ut.convert(N.type),Ht;if(N.isData3DTexture)ne.setTexture3D(N,0),Ht=O.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)ne.setTexture2DArray(N,0),Ht=O.TEXTURE_2D_ARRAY;else ne.setTexture2D(N,0),Ht=O.TEXTURE_2D;Tt.activeTexture(O.TEXTURE0),Tt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),Tt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),Tt.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let yn=Tt.getParameter(O.UNPACK_ROW_LENGTH),be=Tt.getParameter(O.UNPACK_IMAGE_HEIGHT),Is=Tt.getParameter(O.UNPACK_SKIP_PIXELS),un=Tt.getParameter(O.UNPACK_SKIP_ROWS),Fa=Tt.getParameter(O.UNPACK_SKIP_IMAGES);Tt.pixelStorei(O.UNPACK_ROW_LENGTH,Ie.width),Tt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ie.height),Tt.pixelStorei(O.UNPACK_SKIP_PIXELS,Kt),Tt.pixelStorei(O.UNPACK_SKIP_ROWS,ee),Tt.pixelStorei(O.UNPACK_SKIP_IMAGES,_e);let ns=v.isDataArrayTexture||v.isData3DTexture,Ds=N.isDataArrayTexture||N.isData3DTexture;if(v.isDepthTexture){let ve=jt.get(v),je=jt.get(N),ei=jt.get(ve.__renderTarget),De=jt.get(je.__renderTarget);Tt.bindFramebuffer(O.READ_FRAMEBUFFER,ei.__webglFramebuffer),Tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ze=0;Ze<Ut;Ze++){if(ns)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,jt.get(v).__webglTexture,q,_e+Ze),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,jt.get(N).__webglTexture,At,Be+Ze);O.blitFramebuffer(Kt,ee,Kt+Gt,ee+Rt,qt,me,qt+Gt,me+Rt,O.DEPTH_BUFFER_BIT,O.NEAREST)}Tt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||v.isRenderTargetTexture||jt.has(v)){let ve=jt.get(v),je=jt.get(N);Tt.bindFramebuffer(O.READ_FRAMEBUFFER,F),Tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let ei=0;ei<Ut;ei++){if(ns)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ve.__webglTexture,q,_e+ei);else O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,q);if(Ds)O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,je.__webglTexture,At,Be+ei);else O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,je.__webglTexture,At);if(q!==0)O.blitFramebuffer(Kt,ee,Kt+Gt,ee+Rt,qt,me,qt+Gt,me+Rt,O.COLOR_BUFFER_BIT,O.NEAREST);else if(Ds)O.copyTexSubImage3D(Ht,At,qt,me,Be+ei,Kt,ee,Gt,Rt);else O.copyTexSubImage2D(Ht,At,qt,me,Kt,ee,Gt,Rt)}Tt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Ds)if(v.isDataTexture||v.isData3DTexture)O.texSubImage3D(Ht,At,qt,me,Be,Gt,Rt,Ut,Ce,hn,Ie.data);else if(N.isCompressedArrayTexture)O.compressedTexSubImage3D(Ht,At,qt,me,Be,Ie.width,Ie.height,Ut,Ce,Ie.data);else O.texSubImage3D(Ht,At,qt,me,Be,Gt,Rt,Ut,Ce,hn,Ie);else if(v.isDataTexture)O.texSubImage2D(O.TEXTURE_2D,At,qt,me,Gt,Rt,Ce,hn,Ie.data);else if(v.isCompressedTexture)O.compressedTexSubImage2D(O.TEXTURE_2D,At,qt,me,Ie.width,Ie.height,Ce,Ie.data);else O.texSubImage2D(O.TEXTURE_2D,At,qt,me,Gt,Rt,Ce,hn,Ie);if(Tt.pixelStorei(O.UNPACK_ROW_LENGTH,yn),Tt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,be),Tt.pixelStorei(O.UNPACK_SKIP_PIXELS,Is),Tt.pixelStorei(O.UNPACK_SKIP_ROWS,un),Tt.pixelStorei(O.UNPACK_SKIP_IMAGES,Fa),At===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0)O.generateMipmap(Ht);Tt.unbindTexture()},this.initRenderTarget=function(v){if(jt.get(v).__webglFramebuffer===void 0)ne.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)ne.setTextureCube(v,0);else if(v.isData3DTexture)ne.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)ne.setTexture2DArray(v,0);else ne.setTexture2D(v,0);Tt.unbindTexture()},this.resetState=function(){Y=0,st=0,G=null,Tt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mu}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}var ug={type:"change"},sd={type:"start"},fg={type:"end"},ec=new zo,dg=new Vn,dS=Math.cos(70*Au.DEG2RAD),Ke=new I,Cn=2*Math.PI,Se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},id=0.000001;class rd extends Zl{constructor(t,e=null){super(t,e);if(this.state=Se.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:as.ROTATE,MIDDLE:as.DOLLY,RIGHT:as.PAN},this.touches={ONE:ls.ROTATE,TWO:ls.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Sn,this._lastTargetPosition=new I,this._quat=new Sn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xo,this._sphericalDelta=new Xo,this._scale=1,this._panOffset=new I,this._rotateStart=new _t,this._rotateEnd=new _t,this._rotateDelta=new _t,this._panStart=new _t,this._panEnd=new _t,this._panDelta=new _t,this._dollyStart=new _t,this._dollyEnd=new _t,this._dollyDelta=new _t,this._dollyDirection=new I,this._mouse=new _t,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pS.bind(this),this._onPointerDown=fS.bind(this),this._onPointerUp=mS.bind(this),this._onContextMenu=SS.bind(this),this._onMouseWheel=xS.bind(this),this._onKeyDown=vS.bind(this),this._onTouchStart=yS.bind(this),this._onTouchMove=bS.bind(this),this._onMouseDown=gS.bind(this),this._onMouseMove=_S.bind(this),this._interceptControlDown=MS.bind(this),this._interceptControlUp=wS.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(t){if(this._cursorStyle=t,t==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=Se.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(ug),this.update(),this.state=Se.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;if(Ke.copy(e).sub(this.target),Ke.applyQuaternion(this._quat),this._spherical.setFromVector3(Ke),this.autoRotate&&this.state===Se.NONE)this._rotateLeft(this._getAutoRotationAngle(t));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=Cn;else if(n>Math.PI)n-=Cn;if(i<-Math.PI)i+=Cn;else if(i>Math.PI)i-=Cn;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Ke.setFromSpherical(this._spherical),Ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ke),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=Ke.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=Ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(ec.origin.copy(this.object.position),ec.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ec.direction))<dS)this.object.lookAt(this.target);else dg.setFromNormalAndCoplanarPoint(this.object.up,this.target),ec.intersectPlane(dg,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>id||8*(1-this._lastQuaternion.dot(this.object.quaternion))>id||this._lastTargetPosition.distanceToSquared(this.target)>id)return this.dispatchEvent(ug),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(t){if(t!==null)return Cn/60*this.autoRotateSpeed*t;else return Cn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*0.01);return Math.pow(0.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ke.setFromMatrixColumn(e,0),Ke.multiplyScalar(-t),this._panOffset.add(Ke)}_panUp(t,e){if(this.screenSpacePanning===!0)Ke.setFromMatrixColumn(e,1);else Ke.setFromMatrixColumn(e,0),Ke.crossVectors(this.object.up,Ke);Ke.multiplyScalar(t),this._panOffset.add(Ke)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Ke.copy(i).sub(this.target);let s=Ke.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){if(this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){if(this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0)this._dollyIn(this._getZoomScale(t.deltaY));else if(t.deltaY>0)this._dollyOut(this._getZoomScale(t.deltaY));this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(Cn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);e=!0;break;case this.keys.BOTTOM:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(-Cn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);e=!0;break;case this.keys.LEFT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(Cn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);e=!0;break;case this.keys.RIGHT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(-Cn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);e=!0;break}if(e)t.preventDefault(),this.update()}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enablePan)this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enableRotate)this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=0.5*(t.pageX+n.x),s=0.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(t.pageX+e.x)*0.5,o=(t.pageY+e.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enablePan)this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enableRotate)this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];if(e===void 0)e=new _t,this._pointerPositions[t.pointerId]=e;e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(t.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function fS(t){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(t))return;if(this._addPointer(t),t.pointerType==="touch")this._onTouchStart(t);else this._onMouseDown(t);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function pS(t){if(this.enabled===!1)return;if(t.pointerType==="touch")this._onTouchMove(t);else this._onMouseMove(t)}function mS(t){switch(this._removePointer(t),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fg),this.state=Se.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function gS(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case as.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=Se.DOLLY;break;case as.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=Se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=Se.ROTATE}break;case as.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=Se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=Se.PAN}break;default:this.state=Se.NONE}if(this.state!==Se.NONE)this.dispatchEvent(sd)}function _S(t){switch(this.state){case Se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case Se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case Se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function xS(t){if(this.enabled===!1||this.enableZoom===!1||this.state!==Se.NONE)return;t.preventDefault(),this.dispatchEvent(sd),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(fg)}function vS(t){if(this.enabled===!1)return;this._handleKeyDown(t)}function yS(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case ls.ROTATE:if(this.enableRotate===!1){this.state=Se.NONE;break}this._handleTouchStartRotate(t),this.state=Se.TOUCH_ROTATE;break;case ls.PAN:if(this.enablePan===!1){this.state=Se.NONE;break}this._handleTouchStartPan(t),this.state=Se.TOUCH_PAN;break;default:this.state=Se.NONE}break;case 2:switch(this.touches.TWO){case ls.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=Se.TOUCH_DOLLY_PAN;break;case ls.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=Se.TOUCH_DOLLY_ROTATE;break;default:this.state=Se.NONE}break;default:this.state=Se.NONE}if(this.state!==Se.NONE)this.dispatchEvent(sd)}function bS(t){switch(this._trackPointer(t),this.state){case Se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case Se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case Se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case Se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=Se.NONE}}function SS(t){if(this.enabled===!1)return;t.preventDefault()}function MS(t){if(t.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function wS(t){if(t.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class od extends Br{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let t=new Yn;t.deleteAttribute("uv");let e=new Js({side:mn}),n=new Js,i=new Xl(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new ke(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new Cl(t,n,6),o=new bn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new ke(t,Wr(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new ke(t,Wr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new ke(t,Wr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let h=new ke(t,Wr(43));h.position.set(-0.462,8.89,14.52),h.scale.set(4.38,5.441,0.088),this.add(h);let d=new ke(t,Wr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,0.1),this.add(d);let u=new ke(t,Wr(100));u.position.set(0,20,0),u.scale.set(1,0.1,1),this.add(u)}dispose(){super.dispose();let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function Wr(t){return new zr({color:0,emissive:16777215,emissiveIntensity:t})}var $o=new I;function Kn(t,e,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;$o.copy(e),$o[i]=0,$o.normalize();let c=0.5*o/(o+a),h=1-$o.angleTo(t)/l;if(Math.sign($o[n])===1)return h*c;else return a/(o+a)+c+c*(1-h)}class nc extends Yn{constructor(t=1,e=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(t/2,e/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new I,l=new I,c=new I(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=h.length/6,_=new I,b=0.5/r;for(let p=0,g=0;p<h.length;p+=3,g+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*b,l.y-=Math.sign(l.y)*b,l.z-=Math.sign(l.z)*b,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*s,h[p+1]=c.y*Math.sign(a.y)+l.y*s,h[p+2]=c.z*Math.sign(a.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:_.set(1,0,0),u[g+0]=Kn(_,l,"z","y",s,n),u[g+1]=1-Kn(_,l,"y","z",s,e);break;case 1:_.set(-1,0,0),u[g+0]=1-Kn(_,l,"z","y",s,n),u[g+1]=1-Kn(_,l,"y","z",s,e);break;case 2:_.set(0,1,0),u[g+0]=1-Kn(_,l,"x","z",s,t),u[g+1]=Kn(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),u[g+0]=1-Kn(_,l,"x","z",s,t),u[g+1]=1-Kn(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),u[g+0]=1-Kn(_,l,"x","y",s,t),u[g+1]=1-Kn(_,l,"y","x",s,e);break;case 5:_.set(0,0,-1),u[g+0]=Kn(_,l,"x","y",s,t),u[g+1]=1-Kn(_,l,"y","x",s,e);break}}static fromJSON(t){return new nc(t.width,t.height,t.depth,t.segments,t.radius)}}var Ft=Math.PI,lt=(t,e=0.6,n=0,i={})=>new Js({color:t,roughness:e,metalness:n,...i}),an=lt(1513243,0.55),hA=lt(2368554,0.7),ce=lt(11843775,0.3,0.95),tn=lt(14725194,0.3,0.95),Pn=lt(1118484,0.4),Qe=lt(11580603,0.35,0.9),ic=lt(15921902,0.5),vt=(t,e,n,i=0)=>i?new nc(t,e,n,3,i):new Yn(t,e,n),$t=(t,e,n=32,i=t)=>new kr(t,i,e,n),z=(t,e,n,i=0,s=0,r=0)=>{let o=new ke(e,n);return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,t.add(o),o},TS=24,en=(t,e,n,i=TS)=>{let s=document.createElement("canvas");s.width=t*i,s.height=e*i;let r=s.getContext("2d"),o=new Dl(s);return o.userData.go=()=>{r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,t,e),r.textBaseline="middle",n(r,t,e),o.needsUpdate=!0},o.userData.go(),o.colorSpace=Ml,o.anisotropy=8,o},se=(t,e,n,i,s=1.5,r="#f4f4f4",o="center",a=0)=>{t.save(),t.translate(n,i),t.rotate(a),t.fillStyle=r,t.font=`700 ${s}px Cove,Menlo,monospace`,t.textAlign=o,t.fillText(e,0,0),t.restore()},wi=(t,e,n,i,s,r=1.6,o)=>{let a=lt(i,0.5),l=(c)=>lt(16777215,0.45,0.05,{map:en(e,n,(h)=>{h.fillStyle="#"+new ue(i).getHexString(),h.fillRect(0,0,e,n),c(h,e,n)})});return z(t,vt(e,r,n),[a,a,s?l(s):a,o?l(o):a,a,a],0,-r/2,0)},sc=(t,e,n,i=0.85,s="#d8b25a")=>{t.fillStyle=s,t.beginPath(),t.arc(e,n,i,0,7),t.fill(),t.fillStyle="#1a1a1a",t.beginPath(),t.arc(e,n,i*0.5,0,7),t.fill()},tr=(t,e,n,i=1.6,s=0.8,r=Pn)=>{z(t,vt(i,0.6,s),r,e,0.3,n),z(t,vt(i*0.22,0.64,s),Qe,e-i*0.4,0.32,n),z(t,vt(i*0.22,0.64,s),Qe,e+i*0.4,0.32,n)},pg=(t)=>t.traverse((e)=>{for(let n of[].concat(e.material||[]))n.map?.userData.go?.()});function mg(t=470,e=330){return z(new ge,vt(t,3,e,1.4),[0,0,1,0,0,0].map((n)=>n?lt(16777215,0.85,0,{map:en(t/10,e/10,(i,s,r)=>{i.fillStyle="#1d1838",i.fillRect(0,0,s,r);for(let[o,a,l]of[[1,0.035,"#2a2350"],[5,0.08,"#40357a"]]){i.lineWidth=a,i.strokeStyle=l;for(let c=0;c<=s;c+=o)i.beginPath(),i.moveTo(c,0),i.lineTo(c,r),i.stroke();for(let c=0;c<=r;c+=o)i.beginPath(),i.moveTo(0,c),i.lineTo(s,c),i.stroke()}})}):lt(1906744,0.9)),0,-1.5,8)}function gg(t,e){let n=new nd({antialias:!0,powerPreference:"low-power"});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=pl,n.toneMapping=Lo,n.toneMappingExposure=0.82,t.prepend(n.domElement);let i=new Br;i.background=new ue(1380395),i.environment=new Gr(n).fromScene(new od,0.04).texture,i.environmentIntensity=0.55;let s=new pn(30,1,5,4000),r=new rd(s,n.domElement);r.minDistance=45,r.maxDistance=900,r.maxPolarAngle=1.45,r.zoomToCursor=!0;let o=new Yl(16774114,2.7);return o.position.set(-150,330,140),o.castShadow=!0,o.shadow.mapSize.set(4096,4096),Object.assign(o.shadow.camera,{left:-e,right:e,top:e*0.8,bottom:-e*0.8,near:50,far:800}),o.shadow.bias=-0.0004,o.shadow.normalBias=0.12,o.shadow.radius=4,i.add(o),{ren:n,sc:i,cam:s,ctl:r}}var Wt=(t,e,n)=>{let i=Math.max(0,Math.min(1,(t-e)/(n-e)));return i<0.5?4*i**3:1-(2-2*i)**3/2};function _g({G:t,P:e,loose:n,tags:i,STEPS:s,onPlay:r=()=>{},area:o=130,matSize:a=[300,220]}){let l=document.getElementById("stage"),c=document.getElementById("lay"),{ren:h,sc:d,cam:u,ctl:m}=gg(l,o),_=mg(...a);_.position.z=6,d.add(_,t);for(let k in n)d.add(n[k]);let b=lt(16762967,0.35,0.3,{emissive:16753183,emissiveIntensity:0.35}),p=new Map,g=new I;t.traverse((k)=>k.isMesh&&p.set(k,k.material));let w=0,T=0,M=0,R=0,A=!1,f=0,y=!1,P=0,U=()=>s[w],L=()=>U().play?.d||0,X=()=>{let k=U();for(let j in e)e[j].visible=k.on.includes(j);for(let j in n)n[j].visible=k.loose==j;t.traverse((j)=>{if(j.isMesh)j.material=p.get(j)});for(let j of k.hot||[])e[j].traverse((K)=>{if(K.isMesh)K.material=b})},F=()=>{t.rotation.x=T*Ft,t.position.set(0,9+T*13+Math.sin(T*Ft)*22,U().z||0),t.updateMatrixWorld(!0)},B=()=>{let{clientWidth:k,clientHeight:j}=l,K=[...U().lab||[],...U().say?.(f)||[]].map(([at,ft,mt,Ot,it])=>[at,t.localToWorld(new I(ft,mt,Ot)),it]);for(let[at,ft,mt,Ot]of i)if(n[Ot].visible)ft.updateWorldMatrix(!0,!1),K.push([at,ft.localToWorld(mt.clone())]);c.innerHTML=K.map(([at,ft,mt])=>{g.copy(ft).project(u);let Ot=at.length*4.4+12;return`<span class="${mt||""}" style="left:${Math.max(Ot,Math.min(k-Ot,(g.x+1)/2*k)).toFixed(1)}px;top:${((1-g.y)/2*j).toFixed(1)}px">${at}</span>`}).join("")},Y=new pn(24,1,5,500),st=()=>{let k=U().zoom?.(f);if(!k?.length)return;let{clientWidth:j,clientHeight:K}=l,at=Math.round(Math.min(190,j*0.27,K*0.34)),ft=Math.round(at*0.86),mt="";h.setScissorTest(!0),k.forEach((Ot,it)=>{let ht=k.length>1?at:at*2+10,gt=Ot.right?j-10-ht:10+it*(ht+10),bt=Ot.low?K-ft-98:10,Ct=t.localToWorld(new I(...Ot.p));Y.aspect=ht/ft,Y.position.copy(Ct).add(new I(...Ot.dir||[0,0.95,0.3]).normalize().multiplyScalar(Ot.w/Y.aspect/2/Math.tan(Y.fov*Ft/360))),Y.lookAt(Ct),Y.updateProjectionMatrix(),Y.updateMatrixWorld(),h.setViewport(gt,K-bt-ft,ht,ft),h.setScissor(gt,K-bt-ft,ht,ft),h.render(d,Y),mt+=`<div class="cu ${Ot.c||""}" style="left:${gt}px;top:${bt}px;width:${ht}px;height:${ft}px"><b>${Ot.q}</b></div>`+(Ot.marks||[]).map(([zt,Yt,...he])=>(g.copy(t.localToWorld(new I(...he))).project(Y),`<span class="mk" style="left:${(gt+(g.x+1)/2*ht+Yt*ht*0.2).toFixed(1)}px;top:${(bt+(1-g.y)/2*ft).toFixed(1)}px">${zt}</span>`)).join("")}),h.setScissorTest(!1),h.setViewport(0,0,j,K),c.insertAdjacentHTML("beforeend",mt)},G=()=>{R||=requestAnimationFrame(()=>{R=0,h.render(d,u),B(),st()})};m.addEventListener("change",G),m.addEventListener("start",()=>A=!0);let ot=()=>{},H=()=>{},Z=(k)=>{ot(U().on),f=Math.max(0,Math.min(L(),k)),U().play?.f(f),H(),t.updateMatrixWorld(!0),r(L()?f/L():1,y),G()},Pt=(k)=>{if(!y)return;let j=Math.min(0.25,(k-P)/1000);if(P=k,f+j>=L())y=!1;if(Z(f+j),y)requestAnimationFrame(Pt)},Mt=()=>{if(!L())return;if(f>=L())Z(0);y=!0,P=performance.now(),r(f/L(),y),requestAnimationFrame(Pt)},nt=()=>{y=!1,r(L()?f/L():1,y)},pt=()=>{let k=U(),j=l.clientWidth/l.clientHeight,[K,at,ft,mt=0,Ot=6]=k.view||[94,84,2],it=new I(mt,Ot,ft),ht=Math.max(at,K/j)/2/Math.tan(u.fov*Ft/360)*1.06;return[it.clone().addScaledVector((k.dir?new I(...k.dir):new I(0,1,T>0.5?0.34:k.tilt??0.8)).normalize(),ht),it]};function S(k=850,j){cancelAnimationFrame(M);let K=T,at=U().flip?1:0;T=at,F();let[ft,mt]=pt(),Ot=u.position.clone(),it=m.target.clone(),ht=(Ct)=>{T=K+(at-K)*Ct,F(),u.position.lerpVectors(Ot,ft,Ct),m.target.lerpVectors(it,mt,Ct),m.update(),G()};if(!k)return ht(1),j?.();ht(0);let gt=performance.now(),bt=(Ct)=>{let zt=Math.max(0,Math.min(1,(Ct-gt)/k));if(ht(Wt(zt,0,1)),zt<1)M=requestAnimationFrame(bt);else j?.()};M=requestAnimationFrame(bt)}return new ResizeObserver(()=>{let{clientWidth:k,clientHeight:j}=l;if(!k||!j)return;if(h.setSize(k,j,!1),u.aspect=k/j,u.updateProjectionMatrix(),!A)S(0);G()}).observe(l),document.fonts.load("700 20px Cove").then(()=>{pg(d),G()}),X(),F(),{STEPS:s,onPose(k,j){ot=k,H=j},repose(){Z(f)},info:()=>{let k=performance.now();return h.render(d,u),h.getContext().finish(),[+(performance.now()-k).toFixed(1),h.info.render.calls]},at:Z,play:Mt,pause:nt,get f(){return T},get t(){return f},get d(){return L()},get on(){return y},toggle(){y?nt():Mt()},home(){A=!1,S(600)},step(k,j=!0){let K=!!U().loose!=!!s[k].loose||!!U().far!=!!s[k].far;nt(),U().play?.f(L()),w=k,A=!1,f=0,X(),Z(j?0:L()),S(K?0:850,()=>{if(j&&w==k)Mt()})}}}var cd="3V3 3V3 RST 4 5 6 7 15 16 17 18 8 3 46 9 10 11 12 13 14 5V GND".split(" "),hd="GND TX RX 1 2 42 41 40 39 38 37 36 35 0 45 48 47 21 20 19 GND GND".split(" "),_s=(t)=>(t-12.5)*2.54,xs=(t)=>(t-9.5)*2.54,ad=(t)=>23-t,Me={pinBack:1,sockBack:3,sockFront:13,pinFront:15,extra:16,power:18},ud={"5V":[1,6],"3V3":[8,11],GND:[13,24]},yg=[{k:"mic",n:"Microphone",c:16762967,p:{WS:"4",SCK:"5",SD:"6"}},{k:"amp",n:"Amplifier",c:15763770,p:{DIN:"7",BCLK:"15",LRC:"16"}},{k:"blue",n:"Blue button",c:3516392,p:{A:"17"}},{k:"led",n:"Light bar",c:15329774,p:{DIN:"18"}},{k:"knob",n:"Knob press",c:4177762,p:{SW:"8"}},{k:"touch",n:"Touch",c:10124266,p:{T_IRQ:"12",T_DO:"13",T_CS:"14"}},{k:"turn",n:"Knob",c:4177762,p:{CLK:"1",DT:"2"}},{k:"screen",n:"Screen",c:15229108,p:{LED:"42",CS:"41",DC:"40",RESET:"39"}},{k:"red",n:"Red button",c:14826318,p:{A:"38"}},{k:"bus",n:"Screen and touch",c:15229108,p:{SCK:"21",SDI:"47",T_CLK:"21b",T_DIN:"47b"}}],ES=[...new Set(yg.flatMap((t)=>Object.values(t.p)).map((t)=>t.replace("b","")))],AS=["21","47"],ld=(t)=>{let e=cd.indexOf(t);return e>=0?{c:ad(e),r:Me.pinBack,s:Me.sockBack}:{c:ad(hd.indexOf(t)),r:Me.pinFront,s:Me.sockFront}},dd=ES.map((t)=>({v:t,...ld(t),e:AS.includes(t)?Me.extra:ld(t).r})).sort((t,e)=>t.r-e.r||e.c-t.c),RS=[[9,12,Me.pinBack],[3,4,Me.pinBack],[7,14,Me.pinFront],[2,6,Me.pinFront],[2,6,Me.extra],...Object.values(ud).map(([t,e])=>[e-t+1,t,Me.power])],bg=[Me.sockBack,Me.sockFront].flatMap((t)=>[...new Set([2,23,...t==Me.sockBack?[3]:[],...dd.filter((e)=>e.s==t).map((e)=>e.c)])].sort((e,n)=>e-n).map((e)=>[e,t])),Sg=[["w_5v","5V",[3,Me.sockBack],[1,Me.power],55],["w_3v3","3V3",[23,Me.sockBack],[11,Me.power],65],["w_gnd","GND",[23,Me.sockFront],[23,Me.power],20]],er=(t,e)=>String.fromCharCode(83-e)+t;var rc=(t,e)=>(e==Me.sockBack?cd:hd)[23-t],Jo=(t,e)=>[er(t,e),"ESP32 socket, "+(/^\d/.test(rc(t,e))?"pin ":"")+rc(t,e)],gs=(t,e)=>[er(e,Me.power),t+" row"],CS=(t,e)=>t==e,xg=(t)=>{let e=(i)=>bg.some((s)=>s[0]==i&&s[1]==t),n=[];for(let i=22;i>=2;i--)if((e(i)||e(i+1))&&!CS(rc(i,t),rc(i+1,t)))n.push([...Jo(i+1,t),...Jo(i,t),[]]);return n},vg=(t)=>dd.flatMap((e,n)=>e.s!=t?[]:[[...Jo(e.c,t),er(e.c,e.r),"wire pin "+e.v,["links:"+n]],...e.e!=e.r?[[...Jo(e.c,t),er(e.c,e.e),"second wire pin "+e.v,["links:"+n]]]:[]]),pA=[{k:"jback",n:"Back row: pin wires",ok:1,step:8,p:vg(Me.sockBack)},{k:"jfront",n:"Front row: pin wires",ok:1,step:8,p:vg(Me.sockFront)},{k:"nback",n:"Back row: neighbours",step:8,p:xg(Me.sockBack)},{k:"nfront",n:"Front row: neighbours",step:8,p:xg(Me.sockFront)},{k:"rails",n:"The 3 power rows, end to end",ok:1,step:11,p:Object.entries(ud).map(([t,[e,n]],i)=>[er(e,Me.power),t+" row, first pin",er(n,Me.power),t+" row, last pin",["rails:"+i]])},{k:"feeds",n:"ESP32 sockets to the power rows",ok:1,step:11,p:Sg.map(([t,e,[n,i]])=>[...Jo(n,i),...gs(e,e=="GND"?13:e=="3V3"?8:6),[t]])},{k:"apart",n:"Power rows apart",step:11,p:[[...gs("5V",5),...gs("GND",16),[]],[...gs("3V3",10),...gs("GND",14),[]],[...gs("5V",6),...gs("3V3",8),[]],[er(6,Me.extra),"second wire pin 21",...gs("5V",6),[]]]}];var fd=new ge,et={};var Xt=(t,e)=>{let n=new ge;e(n),fd.add(n),et[t]=n};var pd=lt(13666894,0.35,0.85),Mg=lt(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8});var ir=new I(0,-1,0),nr=(t,e,n,i)=>t.quaternion.setFromUnitVectors(ir,new I(e,n,i).normalize());Xt("iron",(t)=>{let e=new ge;z(e,$t(1.3,7,20,0.25),lt(13209434,0.35,0.8),0,3.5,0),z(e,$t(2,16),ce,0,15,0),z(e,$t(3.4,3),lt(2763312,0.6),0,24,0),z(e,$t(3,34),lt(4156415,0.5),0,42,0),nr(e,0.55,1,0.5),t.add(e);let n=new ge;z(n,$t(0.4,40,10),lt(14672874,0.3,0.9),0,20,0),nr(n,-0.9,1,0.35),t.add(n)});var oc=(t,e)=>{let n=new ge;return z(n,$t(0.7,9,14,0.12),ce,0,4.5,0),z(n,$t(2.1,26,20,1.6),lt(e,0.5),0,22,0),z(n,$t(2.8,1.6),lt(e,0.5),0,10,0),n.scale.setScalar(0.75),t.add(n),n};Xt("probes",(t)=>{nr(oc(t,14826318),0.45,-1,-0.25),nr(oc(t,2434348),-0.45,-1,-0.25)});var ln=(t,e)=>t.position.y=e,ai=(t)=>et[t].children,Ko=et.iron.children,md=(t,e,n,i=-1.9)=>{Ko[0].position.set(t,i-n,e),Ko[1].position.set(t-0.3,i-0.2-n*1.6,e)};for(let t of Ko)t.scale.setScalar(0.6);Ko[0].quaternion.setFromUnitVectors(ir,new I(-0.5,1,0.45).normalize());Ko[1].quaternion.setFromUnitVectors(ir,new I(0.8,1,0.3).normalize());var vA=[[0.45,-1,-0.25],[-0.45,-1,-0.25]].map((t)=>new Sn().setFromUnitVectors(ir,new I(...t).normalize())),yA=[[0.45,1,0.3],[-0.45,1,0.3]].map((t)=>new Sn().setFromUnitVectors(ir,new I(...t).normalize()));var PS=["OFF","750","200","200u","2000u","20m","200m","10A","hFE","","200","2000","20k","200k","2000k","200m","2000m","20","200","1000"],IS=[[1,2,"#e9e9ee"],[3,6,"#4fc06a"],[7,8,"#ff6b6b"],[10,14,"#4fc06a"],[15,19,"#e9e9ee"]],vs=10,Xi=17,DS=0,xd=2,Qo=(t)=>t*Ft/10,ac=(t,e)=>[Math.sin(Qo(t))*e,xd-Math.cos(Qo(t))*e],Xr=(t)=>new I(...t),vd={red:[23,38],black:[23,52]},jo="",In,sr,Eg,lc;Xt("dmm",(t)=>{In=new ge,t.add(In),z(In,vt(70,24,126,5),lt(1710623,0.6),0,12,0);let e=z(In,new Fn(66,122),lt(16777215,0.6,0,{map:en(66,122,(i)=>{i.fillStyle="#16161a",i.fillRect(0,0,66,122),i.translate(33,61);for(let[s,r,o]of IS)i.strokeStyle=o,i.lineWidth=0.6,i.beginPath(),i.arc(0,xd,30,Qo(s)-Ft/2-0.11,Qo(r)-Ft/2+0.11),i.stroke();PS.forEach((s,r)=>{let[o,a]=ac(r,24.6);se(i,s,o,a,r==vs||r==Xi?4.2:s.length>3?2.3:2.9,r?"#fff":"#ff6b6b"),i.fillStyle="#fff";let[l,c]=ac(r,20);i.beginPath(),i.arc(l,c,0.5,0,7),i.fill()});{let[s,r]=ac(9,24.6);i.fillStyle="#ff6b6b",i.beginPath(),i.moveTo(s-1.6,r-1.6),i.lineTo(s+1.2,r),i.lineTo(s-1.6,r+1.6),i.fill(),i.fillRect(s+1.2,r-1.6,0.5,3.2)}se(i,"DCV",-27,-25,3.4,"#fff"),se(i,"ACV",27,-25,3.4,"#fff"),se(i,"Ω",-14,32,4.4,"#4fc06a"),se(i,"DT-830B",-18,42,4,"#fff"),se(i,"DIGITAL",-18,47,2.6,"#cfcfd6"),se(i,"MULTIMETER",-18,50.4,2.6,"#cfcfd6"),se(i,"VΩmA",12.5,38,3.4,"#ff8b8b"),se(i,"COM",12.5,52,3.4,"#fff"),se(i,"10A",26,27.5,2.6,"#ff6b6b")},14)}),0,24.06,0);e.rotation.x=-Ft/2,e.castShadow=!1;for(let[i,s]of[[29,32],...Object.values(vd)])z(In,$t(3.4,0.8),an,i==29?29:i,24.3,s);let n=z(In,new Fn(50,21),lt(16777215,0.35,0,{map:en(50,21,(i)=>{if(i.fillStyle="#a9bb9f",i.fillRect(0,0,50,21),!jo)return;i.fillStyle="#141a14",i.font="700 17px Cove,Menlo,monospace",i.textBaseline="middle";let s=/^-?1$/.test(jo);i.textAlign=s?"left":"right",i.fillText(jo,s?5:47,11.6)},10)}),0,24.2,-46);n.rotation.x=-Ft/2,n.castShadow=!1,Eg=n.material.map,sr=new ge,sr.position.set(0,24,xd),In.add(sr),z(sr,$t(17,4,48),lt(986899,0.5),0,2,0),z(sr,vt(8,5,32,1.5),lt(2105382,0.5),0,5.5,0),z(sr,vt(1.6,0.5,9),lt(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.7}),0,8.1,-10.5),lc=z(In,new ms(4.3,0.55,10,32),lt(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.9}),0,24.6,0),lc.rotation.x=Ft/2;for(let[i,s]of[["red",14164783],["black",2434348]]){let[r,o]=vd[i];z(In,$t(3,9),lt(s,0.5),r,28,o)}for(let i of[14826318,2434348]){let s=oc(t,i);s.name="tip"}for(let i of[14164783,2434348])z(t,new En,lt(i,0.5)).name="lead";for(let i of[0,1]){let s=z(t,new ms(2.6,0.45,8,32),new ds({color:16762967,depthTest:!1}));s.name="halo",s.renderOrder=9,s.castShadow=!1,s.rotation.x=Ft/2}});var yd=(t)=>et.dmm.children.filter((e)=>e.name==t),gd=yd("tip"),LS=yd("lead"),NS=yd("halo"),US=(t)=>{if(t!=jo)jo=t,Eg.userData.go()},OS=(t)=>{let e=Math.floor(t);return Qo(e)+(t-e)*Ft/10},FS=(t)=>{sr.rotation.y=-OS(t);let[e,n]=ac(Math.round(t),24.6);lc.position.set(e,24.6,n),lc.visible=Math.round(t)!=0};var Ti=(t,e,n)=>new Sn().setFromUnitVectors(ir,Xr([t,e,n]).normalize()),BS={1:[Ti(0.4,-1,-0.75),Ti(-0.4,-1,-0.75)],"-1":[Ti(0.4,1,0.75),Ti(-0.4,1,0.75)]},_n=2.8,nn=1.5;function Ei(t,{to:e=vs,from:n=e,spot:i=[-166,-9,50],scale:s=0.62,size:r=1.5,sg:o=1,cap:a=[-60,24,-76],rest:l,before:c,plain:h,lean:d,halo:u=1,lead:m=nn,good:_=[i[0],i[1]+o*16,i[2]-o*(63*s+7)]}={}){let b=m+t.length*_n+0.2,p=e==Xi?"0.00":"1",g=l||[[i[0]+34,i[1]+o*3,i[2]+o*6],[i[0]+40,i[1]+o*3,i[2]+o*16]],w=(R)=>{let A=Math.floor((R-m)/_n);return R<m?[-1,0]:[Math.min(A,t.length-1),R-m-Math.min(A,t.length-1)*_n]};return{play:{d:b,f:(R)=>{c?.(R),In.position.set(...i),In.scale.setScalar(s),In.rotation.x=o>0?0:Ft;let A=Wt(R,0.2,1.1),[f,y]=w(R),P=(H)=>t[H]?.[8]??e,U=P(Math.max(f,0)),L=U==Xi+1?"00.0":U>=vs&&U<=vs+4?"1":"0.00";FS(f<1?n+(U-n)*A:P(f-1)+(U-P(f-1))*Wt(y,0.1,0.75));let X=f<1?g:t[f-1],F=f<0?g:t[f],B=Wt(y,0,0.85),Y=f>=0&&y>0.85&&!t[f][7],st=f<0?"":t[f][2],G=typeof st=="function"?st(y):st;US(hc&&Y?G=="1"?"00.3":L:n==DS&&R<0.5?"":!Y?L:y<1.05&&G!="1"&&U==Xi?(+G*0.93).toFixed(2):G),gd.forEach((H,Z)=>{if(H.scale.setScalar(r*0.75),H.quaternion.copy((d||BS[o])[Z]),H.position.set(...[0,1,2].map((Pt)=>X[Z][Pt]+(F[Z][Pt]-X[Z][Pt])*B)),X[Z].some((Pt,Mt)=>Math.abs(Pt-F[Z][Mt])>0.1))H.position.y+=o*Math.sin(B*Ft)*14;if(Y&&!Z&&t[f][9])H.position.x+=t[f][9]*Wt(y,1.1,2.6);H.updateMatrix()}),NS.forEach((H,Z)=>{if(H.visible=Y,Y){if(H.position.set(...F[Z]),H.position.y+=o*0.3,!Z&&t[f][9])H.position.x+=t[f][9]*Wt(y,1.1,2.6);H.scale.setScalar(u*r*(0.75+0.3*Math.abs(Math.sin((y-0.85)*4)))),H.material.color.set(hc?16727536:F[3]===!1?16762967:8188570)}}),In.updateMatrix(),LS.forEach((H,Z)=>{let[Pt,Mt]=vd[Z?"black":"red"],nt=Xr([Pt,32,Mt]).applyMatrix4(In.matrix),pt=Xr([0,36,0]).applyMatrix4(gd[Z].matrix),S=Xr([0,1,0]).applyQuaternion(gd[Z].quaternion),k=i[1]+o*3,j=new An([nt,nt.clone().add(Xr([5,o*5,0])),Xr([nt.x+(pt.x-nt.x)*0.5,k+o*(10+Z*3),Math[o>0?"max":"min"](nt.z,pt.z)+o*(4+Z*5)]),pt.clone().addScaledVector(S,11),pt],!1,"centripetal");H.geometry.dispose(),H.geometry=new Rn(j,48,0.95*r/1.5,8)});let ot=new Set(f>=0&&(Y||t[f][7]&&y>1.3)?t[f][4]||[]:[]);for(let H of _d)if(!ot.has(H))wg(H).material=Tg[H],_d.delete(H);for(let H of ot){let Z=wg(H);if(Z.material!=cc)Tg[H]=Z.material,Z.material=cc,_d.add(H)}},lead:m,list:t},say:(R)=>{let[A,f]=w(R);if(A<0)return[];if(t[A][7])return[[t[A][5],...a]];if(t[A][6]==="")return[[t[A][5],...a]];let y=t[A][6]||(t[A][2]=="1"?"only a 1, or above 50":"00.0 to 03.0");return[[(h?"":`${A+1} of ${t.length}: `)+t[A][5],...a],[`Good: ${y}`,..._,"good"]]}}}var wg=(t)=>{let[e,n]=t.split(":"),i=et[e];return n?i.children[n].children[0]:i.children[0]},cc=lt(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),_d=new Set,Tg={};var hc=!1,bd=()=>hc,Ag=(t)=>{hc=!!t,cc.color.set(t?16727536:8188570),cc.emissive.set(t?14684368:4186218)};var Re=(t,e,n,i,s,r,o)=>({id:t,side:"under",a:e,an:n,b:i,bn:s,col:r,thick:o}),dc={drvPower:[Re("v1","K4","BAT row","X11","Driver 1, VM","red",1),Re("g1","P2","GND row","X13","Driver 1, GND","black",1),Re("v2","L4","BAT row","X2","Driver 2, VM","red",1),Re("g2","O2","GND row","X4","Driver 2, GND","black",1)],drv3v3:[Re("a1","I10","3V3 row","R11","Driver 1, PWMA","orange"),Re("a2","R11","Driver 1, PWMA","R17","Driver 1, PWMB","orange"),Re("a3","R11","Driver 1, PWMA","X12","Driver 1, VCC","orange"),Re("a4","H10","3V3 row","R8","Driver 2, PWMB","orange"),Re("a5","R8","Driver 2, PWMB","R2","Driver 2, PWMA","orange"),Re("a6","R2","Driver 2, PWMA","X3","Driver 2, VCC","orange")],standby:[Re("s1","E6","ESP32 pin 4","R5","Driver 2, STBY","white"),Re("s2","R5","Driver 2, STBY","R14","Driver 1, STBY","white")],front:[Re("f1","J16","ESP32 pin 32","R13","Driver 1, AIN1","yellow"),Re("f2","I16","ESP32 pin 33","R12","Driver 1, AIN2","green"),Re("f3","H16","ESP32 pin 25","R15","Driver 1, BIN1","blue"),Re("f4","G16","ESP32 pin 26","R16","Driver 1, BIN2","purple")],rear:[Re("r1","F6","ESP32 pin 16 (RX2)","R4","Driver 2, AIN1","yellow"),Re("r2","G6","ESP32 pin 17 (TX2)","R3","Driver 2, AIN2","green"),Re("r3","K6","ESP32 pin 21","R6","Driver 2, BIN1","blue"),Re("r4","N6","ESP32 pin 22","R7","Driver 2, BIN2","purple")],motors:[["Front left","X14","AO1","X15","AO2"],["Front right","X17","BO1","X16","BO2"],["Rear left","X5","AO1","X6","AO2"],["Rear right","X8","BO1","X7","BO2"]],sense:[Re("n1","L3","the 2 resistors","L16","ESP32 pin 34","green")],lights:[Re("wl","E4","5V row","whiteL","white lights, resistors","red"),Re("ws","I6","ESP32 pin 18","whiteS","white lights, short legs","white"),Re("rs","J6","ESP32 pin 19","redL","red lights, resistors","yellow"),Re("rg","K2","GND row","redS","red lights, short legs","black"),Re("ol","C16","ESP32 pin 13","leftL","left yellow light, resistor","orange"),Re("or","O6","ESP32 pin 23","rightL","right yellow light, resistor","blue"),Re("og","M2","GND row","turnS","yellow lights, short legs","black")]},ta=(t)=>dc[t].map((e)=>[e.a,e.an,e.b,e.bn,["w_"+e.id]]),Rg=["GND","PWMB","BIN2","BIN1","STBY","AIN1","AIN2","PWMA"],Cg=["GND","BO1","BO2","AO2","AO1","GND","VCC","VM"],uc=(t,e,n,i)=>i.slice(1).map((s,r)=>[n+(e-r),`Driver ${t}, ${i[r]}`,n+(e-r-1),`Driver ${t}, ${s}`,[]]),qr={BAT:["M4","BAT row, row 4"],"5V":["C4","5V row, row 4"],GND:["H2","GND row, row 2"],"3V3":["E10","3V3 row, row 10"]},kS=[{k:"rows",n:"ESP32 to the power rows",ok:1,p:[["A16","ESP32 pin VIN","C4","5V row, row 4",["links:0"]],["B6","ESP32 pin GND","H2","GND row, row 2",["links:1"]],["A6","ESP32 pin 3V3","E10","3V3 row, row 10",["links:2"]]]},{k:"power",n:"Battery power to the drivers",ok:1,p:ta("drvPower")},{k:"v33",n:"3.3V to the drivers",ok:1,p:ta("drv3v3")},{k:"stby",n:"The on signal",ok:1,p:ta("standby")},{k:"front",n:"Signals for the front wheels",ok:1,p:ta("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,p:ta("rear")},{k:"apart",n:"Power rows",p:[["BAT","3V3"],["BAT","5V"],["BAT","GND"],["5V","GND"],["3V3","GND"],["5V","3V3"]].map(([t,e])=>qr[t][0]<qr[e][0]?[...qr[t],...qr[e],[]]:[...qr[e],...qr[t],[]])},{k:"d1l",n:"Driver 1, ESP32 side",p:uc(1,18,"R",Rg)},{k:"d1r",n:"Driver 1, motor side",p:uc(1,18,"X",Cg)},{k:"d2l",n:"Driver 2, ESP32 side",p:uc(2,9,"R",Rg)},{k:"d2r",n:"Driver 2, motor side",p:uc(2,9,"X",Cg)},{k:"esp",n:"ESP32 legs",p:[["A16","VIN","B16","GND"],["F16","27","G16","26"],["H16","25","I16","33"],["J16","32","K16","35"],["A6","3V3","B6","GND"],["D6","2","E6","4"],["G6","TX2","H6","5"],["J6","19","K6","21"],["K6","21","L6","RX0"],["M6","TX0","N6","22"],["N6","22","O6","23"]].map(([t,e,n,i])=>[t,"ESP32 pin "+e,n,"ESP32 pin "+i,[]])}],zS="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),GS="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),Pg=(t)=>String.fromCharCode(65+t),Ig=(t,e)=>t.map((n,i)=>[Pg(i)+e,"ESP32 pin "+n,Pg(i+1)+e,i<14?"ESP32 pin "+t[i+1]:"empty leg",[]]),Yr=(t)=>kS.find((e)=>e.k==t),EA=[{k:"rails",n:"The 4 bare wires, end to end",ok:1,wire:0,p:[["A4","5V row, first end","G4","5V row, other end",[]],["I4","BAT row, first end","P4","BAT row, other end",[]],["A2","GND row, first end","P2","GND row, other end",[]],["B10","3V3 row, first end","I10","3V3 row, other end",[]]]},Yr("rows"),Yr("apart"),{k:"e16",n:"ESP32 legs, row 16",p:Ig(zS,16)},{k:"e6",n:"ESP32 legs, row 6",p:Ig(GS,6)},Yr("d1l"),Yr("d1r"),Yr("d2l"),Yr("d2r")],AA={k:"motor",n:"The 4 motors",ok:1,p:dc.motors.map(([t,e,n,i,s],r)=>[e,`${t}, ${n}`,i,`${t}, ${s}`,[]])},RA={k:"mgap",n:"Between the motor wires",p:[["X18","Driver 1, GND","X17","Front right, BO1"],["X16","Front right, BO2","X15","Front left, AO2"],["X14","Front left, AO1","X13","Driver 1, GND"],["X9","Driver 2, GND","X8","Rear right, BO1"],["X7","Rear right, BO2","X6","Rear left, AO2"],["X5","Rear left, AO1","X4","Driver 2, GND"]].map((t)=>[...t,[]])};var Ai=(t,e,n)=>[["A number, 00.0 to 03.0","g","ok"],["Only a 1","r","bad",t,e],["It jumps, or it is above 03.0","","bad",n||"The contact is weak. Press harder on bare metal and test again. The same? Heat both ends of this wire again, until the solder flows onto both parts.",e]],Zr=(t)=>[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",t]];var Dg="Must be connected",Lg="Must not touch",fc="Measure volts";Xt("blob",(t)=>{z(t,new on(1,18,12),lt(16727536,0.35,0.2,{emissive:14684368,emissiveIntensity:0.7})).scale.set(0.9,0.7,1.7)});var OA=[Ti(0.95,1,0.12),Ti(-0.95,1,0.12)];var HS=[["A16","A4"],["B6","B2"],["A6","B10"]],FA=[...HS,...["drvPower","drv3v3","standby","front","rear"].flatMap((t)=>dc[t].map((e)=>[e.a,e.b]))];function Ng(t){let e=[];for(let a in et)if(a.startsWith("w_")){let[,l,c]=et[a].children;e.push({id:a,o:[et[a]],e:[l.position,c.position]})}for(let a of["mbred","mbblk"])if(et[a])e.push({id:a,o:[et[a]],e:[]});if(et.links?.children.forEach((a,l)=>e.push({id:"links:"+l,o:[a],e:[a.children[1].position,a.children[2].position]})),et.mstub)for(let a=0;a<et.mstub.children.length;a+=2){let[l,c]=et.mstub.children.slice(a,a+2);e.push({id:"mstub",o:[l,c],e:[c.position]})}let n=["dmm","probes"].flatMap((a)=>et[a]?a=="dmm"?et[a].children.filter((l)=>l.name=="tip"||l.name=="lead"):et[a].children:[]),i={mode:"all",tips:!0,pts:[],glow:[]},s=new Set,r=new Map(Object.entries(et).map(([a,l])=>[l,a])),o=(a,l)=>Math.hypot(a.x-l[0],a.z-l[2])<1.3&&Math.abs(a.y-l[1])<5;return t.onPose((a)=>{for(let l of s){let c=r.get(l);l.visible=!c||a.includes(c)}s.clear()},()=>{let a=(l)=>{if(l.visible)l.visible=!1,s.add(l)};if(!i.tips)n.forEach(a);if(i.mode=="all")return;for(let l of e)if(i.mode=="none"||!(i.glow.includes(l.id)||l.e.some((c)=>i.pts.some((h)=>o(c,h)))))l.o.forEach(a)}),t.show=(a)=>{Object.assign(i,a),t.repose()},t.shown=()=>e.filter((a)=>a.o[0].visible&&(!a.id.startsWith("links")||et.links.visible)&&(a.id!="mstub"||et.mstub.visible)).map((a)=>a.id),t}var Ug=(t,e,n)=>z(t,$t(0.35,1.5,14,0.95),Qe,_s(e),-2.3,xs(n)).rotation.x=Ft,Sd=(t,e,n,i,s)=>{for(let r=0;r<n;r++){let o=_s(e+r),a=xs(i);if(s)z(t,vt(2.44,8.5,2.5),an,o,4.25,a),z(t,vt(1.1,0.2,1.1),lt(328966,0.9),o,8.5,a),z(t,vt(0.6,3.4,0.3),tn,o,-1.5,a);else z(t,vt(2.44,2.5,2.5),an,o,1.25,a),z(t,vt(0.64,8.5,0.64),tn,o,4.25,a),z(t,vt(0.64,3.2,0.64),tn,o,-1.5,a)}},ZA=lt(13666894,0.35,0.85);var pc=24,mc=18,Mn=(t,e)=>String.fromCharCode(64+e)+t,wn=(t)=>[+t.slice(1),t.charCodeAt(0)-64],Vt=_s,ea=(t)=>19-t,Bt=(t)=>xs(ea(t)),Td="5V CMD SD3 SD2 G13 GND G12 G14 G27 G26 G25 G33 G32 G35 G34 SN SP EN 3V3".split(" "),Ed="CLK SD0 SD1 G15 G2 G0 G4 G16 G17 G5 G18 G19 GND G21 RXD TXD G22 G23 GND".split(" "),Ri=-3,Qn=17,ci=7,qi=15,na="GND PWMB BIN2 BIN1 STBY AIN1 AIN2 PWMA".split(" "),Ad="GND BO1 BO2 AO2 AO1 GND VCC VM".split(" "),Ci=[18,24],Pi=[18,9],Yi={};Td.forEach((t,e)=>Ri+e>0&&(Yi[Mn(Ri+e,Qn)]="ESP32 "+t));Ed.forEach((t,e)=>Ri+e>0&&(Yi[Mn(Ri+e,ci)]="ESP32 "+t));Pi.forEach((t,e)=>{na.forEach((n,i)=>Yi[Mn(Ci[0],t-i)]=`Driver ${e+1}, ${n}`),Ad.forEach((n,i)=>Yi[Mn(Ci[1],t-i)]=`Driver ${e+1}, ${n}`)});var wd={GND:[1,16,2],BAT:[1,10,4]};for(let t in wd){let[e,n,i]=wd[t];for(let s=e;s<=n;s++)Yi[Mn(s,i)]=t+" row"}Yi.C1="the 2 resistors";var cn=(t,e,n,i,s,r={})=>({id:t,net:e,col:n,thick:i,a:s[0],b:s.at(-1),way:s.slice(1,-1),...r}),$r=(t,e,n,i)=>cn(t,e,"copper",0,n,{bare:1,dots:i}),Dn={gnd:[$r("g1","GND",["B1","B16"],["B1","B3","B5","B10","B16"]),$r("g2","GND",["G15","G16","I16","I18"],["G15","G16","I16","I17","I18"]),cn("g3","GND","black",1,["B16","G16"],{top:1}),cn("g4","GND","black",1,["I17","R17"],{top:1,bend:"R18"})],bat:[$r("p1","BAT",["D1","D10"],["D1","D3","D5","D7","D10"]),$r("p2","BAT",["A22","A24","B24"],["A22","A23","A24","B24"]),cn("p3","BAT","red",1,["D7",[7,1.6],[7.8,1],[21,1],"A22"],{top:1}),cn("p4","BAT","red",1,["A23",[21.6,2.4],[21.6,8.6],"J23"],{top:1,bend:"K24"})],v33:[$r("v1","3V3",["Q18","Q19","B19","B18"],["Q18","Q19","N19","L19","K19","H19","E19","C19","B19","B18"]),...["N","K","H","E"].map((t,e)=>$r("v"+(e+2),"3V3",[t+19,t+18],[t+18])),cn("v6","3V3","orange",0,["Q15","Q18"]),cn("v7","3V3","orange",0,["L19","L24"]),cn("v8","3V3","orange",0,["C19","C24"])],front:[cn("f1","G32","yellow",0,["Q9",[9.3,16],[17.3,16],"P18"]),cn("f2","G33","green",0,["Q8",[8,15.6],[8.6,15],[17.3,15],"O18"]),cn("f3","G25","blue",0,["Q7",[7,13.6],[7.6,13],[17.3,13],"M18"]),cn("f4","G26","purple",0,["Q6",[6,12.6],[6.6,12],[17.3,12],"L18"])],rear:[cn("r1","G23","yellow",0,["G14",[14.5,6.1],[17.1,6.1],"G18"]),cn("r2","G22","green",0,["G13",[13.4,5.2],[17.2,5.2],"F18"]),cn("r3","G21","blue",0,["G10",[11.2,6],[12.7,4],[17.3,4],"D18"]),cn("r4","G19","purple",0,["G8",[8.7,6],[10.8,5.5],[12.1,3],[17.3,3],"C18"])],sense:[cn("n1","G34","white",0,["C1",[0,3.7],[0,16.2],[0.2,18.2],[0.8,18.65],[9.8,18.65],[10.7,18.1],"Q11"])]},ia=["D10","B10"],Bg=[["D1","C1","33k"],["C1","B1","5k"]],li=(t,e,n,i,s,r,o,a,l)=>({id:t,net:e,h:n,to:i,col:s,thick:r,n:o,old:a,dir:l}),ys={power:[li("sb","BAT","D3","D3","red",1,"Switch, the battery +","J4","f"),li("pg","GND","B3","B3","black",1,"Protection board P-","G2","f"),li("ip","BAT","D5","D5","red",1,"5V module IN+","K4","f"),li("im","GND","B5","B5","black",1,"5V module IN-","J2","f")],motors:[["Front left",14,"AO1",15,"AO2","X14","X15"],["Front right",17,"BO1",16,"BO2","X17","X16"],["Rear left",5,"AO1",6,"AO2","X5","X6"],["Rear right",8,"BO1",7,"BO2","X8","X7"]].flatMap(([t,e,n,i,s,r,o],a)=>[li("m"+a+0,`D${a<2?1:2} ${n}`,null,Mn(24,e),"red",1,`${t} motor, tab 1`,r,"r"),li("m"+a+1,`D${a<2?1:2} ${s}`,null,Mn(24,i),"black",1,`${t} motor, tab 2`,o,"r")]),lights:[li("ws","G13","R1","Q1","white",0,"White lights, short legs","I6","b"),li("lg","GND","R2","Q2","black",0,"Red and yellow lights, short legs","K2 and M2","b"),li("ol","G12","R3","Q3","orange",0,"Left yellow light, resistor","C16","b"),li("or","G14","R4","Q4","blue",0,"Right yellow light, resistor","O6","b"),li("rs","G27","R5","Q5","yellow",0,"Red lights, resistors","J6","b")]},gc=Object.values(Dn).flat(),VS=Object.values(ys).flat(),WS=(t)=>typeof t=="string"?wn(t):t,Rd=(t)=>[t.a,...t.way,t.b].map(WS),kg=(t)=>{let e=Rd(t),n=0;for(let i=1;i<e.length;i++)n+=Math.hypot(e[i][0]-e[i-1][0],e[i][1]-e[i-1][1])*2.54;return Math.ceil((n+(t.bare?5:t.top?12:9))/5)*5},XS=new Set([...gc.flatMap((t)=>t.dots||[t.a,t.b]),...VS.map((t)=>t.to)]),Kr=[Qn,ci].flatMap((t)=>Array.from({length:qi},(e,n)=>n+1).filter((e)=>e==1||e==qi||XS.has(Mn(e,t))).map((e)=>[e,t])),_c=Pi.flatMap((t)=>Ci.flatMap((e)=>na.map((n,i)=>[e,t-i]))),jn=(t,e,n=[])=>[t,Yi[t],e,Yi[e],n.map((i)=>"w_"+i)],Md=(t)=>Dn[t].map((e)=>jn(e.a,e.b,[e.id])),Og=(t)=>{let e=(i)=>Kr.some((s)=>s[0]==i&&s[1]==t),n=[];for(let i=1;i<qi;i++)if(e(i)||e(i+1))n.push(jn(Mn(i,t),Mn(i+1,t)));return n},Jr=(t,e)=>na.slice(1).map((n,i)=>jn(Mn(e,Pi[t]-i),Mn(e,Pi[t]-i-1))),Fg=[["D8","B8"],["D8","Q18"],["Q18","R18"],["K24","L24"],["B24","C24"],["K24","I24"]].map(([t,e])=>jn(t,e)),Cd=[{k:"eback",n:"ESP32 socket, row Q",at:"legs",p:Og(Qn)},{k:"efront",n:"ESP32 socket, row G",at:"legs",p:Og(ci)},{k:"d1l",n:"Driver 1, number 18",at:"legs",p:Jr(0,18)},{k:"d1r",n:"Driver 1, number 24",at:"legs",p:Jr(0,24)},{k:"d2l",n:"Driver 2, number 18",at:"legs",p:Jr(1,18)},{k:"d2r",n:"Driver 2, number 24",at:"legs",p:Jr(1,24)},{k:"gnd",n:"GND, the black line",ok:1,at:"lines",p:[jn("B1","B16",["g1"]),jn("B8","G15",["g1","g2","g3"]),jn("B8","I18",["g1","g2","g3"]),jn("B8","R18",["g1","g2","g3","g4"])]},{k:"bat",n:"Battery power, the red line",ok:1,at:"lines",p:[jn("D1","D10",["p1"]),jn("D8","B24",["p1","p2","p3"]),jn("D8","K24",["p1","p2","p3","p4"])]},{k:"v33",n:"3.3V, the orange line",ok:1,at:"lines",p:["Q18","N18","L24","K18","H18","E18","C24","B18"].map((t,e)=>jn("Q15",t,["v6","v1",...[[],["v2"],["v7"],["v3"],["v4"],["v5"],["v8"],[]][e]]))},{k:"apart",n:"The 3 lines must be apart",at:"lines",p:Fg},{k:"front",n:"Signals for the front wheels",ok:1,at:"wires",p:Md("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,at:"wires",p:Md("rear")},{k:"sense",n:"Battery check wire",ok:1,at:"wires",p:Md("sense")},{k:"again",n:"The 3 lines again",at:"wires",p:Fg},{k:"s1",n:"Driver 1, number 18, again",at:"wires",p:Jr(0,18)},{k:"s2",n:"Driver 2, number 18, again",at:"wires",p:Jr(1,18)}];var Ii=70,sa=50,Hg=(t)=>String.fromCharCode(64+t),Ve=(t)=>{let[e,n]=wn(t);return[Vt(e),-2.9,Bt(n)]},Id=(t)=>{let[e,n]=wn(t);return[Vt(e),0.4,Bt(n)]},bs={red:14826318,black:4867680,orange:15763770,white:15658738,yellow:15911244,green:4177762,blue:3516392,purple:10124266},qS={GND:lt(10195908,0.3,0.8),BAT:lt(14715530,0.3,0.8),"3V3":lt(15250042,0.3,0.8)},ra=(t)=>new I(...t),Dd=(t,e,n)=>{z(t,new ms(1.15,0.28,8,24),Mg,Vt(e),0.3,Bt(n)).rotation.x=Ft/2},zg=(t,e,n,i,s,r,o)=>{t.fillStyle=r,t.beginPath(),t.arc(e,n,i,0,7),t.fill(),t.fillStyle=o,t.beginPath(),t.arc(e,n,s,0,7),t.fill()},Gg=(t,e)=>{let n=(i)=>sa/2+(e?-i:i);for(let i=1;i<=pc;i++)for(let s=1;s<=mc;s++)zg(t,Ii/2+Vt(i),n(Bt(s)),0.98,0.5,"#dfe5e8","#0a0d12");t.fillStyle="#c3cbce";for(let i of[1.7,Ii-1.7])for(let s=0;s<16;s++)t.beginPath(),t.roundRect(i-1.6,n((s-7.5)*2.7)-1.05,3.2,2.1,1.05),t.fill();for(let i of[1.8,Ii-1.8])for(let s of[1.9,sa-1.9])zg(t,i,s,1.35,1.15,"#59626b","#0a0d12");if(e)return;for(let i=1;i<=pc;i++)se(t,String(i),Ii/2+Vt(i),48.75,1.2,"#cdd6dc","center",-Ft/2);for(let i=1;i<=mc;i++)se(t,Hg(i),4.35,sa/2+Bt(i),1.15,"#cdd6dc","center",-Ft/2);se(t,"50*70MM",32.3,1.2,1.5,"#e6ecf0")};Xt("board",(t)=>wi(t,Ii,sa,1778219,(e)=>Gg(e),1.6,(e)=>Gg(e,!0)));Xt("ruler",(t)=>{for(let e of[1,-1]){let n=z(t,new Fn(84,62),lt(16777215,0.6,0,{transparent:!0,map:en(84,62,(i)=>{for(let s=1;s<=pc;s++)for(let r of[2.6,59.4])se(i,String(s),42+Vt(s),r,1.75,"#ffc857");for(let s=1;s<=mc;s++)for(let r of[3.4,80.6])se(i,Hg(s),r,31+e*Bt(s),1.8,"#7cf29a")})}),0,e>0?-0.2:-1.4,0);n.rotation.x=-e*Ft/2,n.castShadow=!1}});var oa=()=>{let t=new ge,e=(o)=>(o-9)*2.54,i=e(0)-4.07,s=(o,a,l,c)=>a.forEach((h,d)=>{sc(o,e(d)-i,l),se(o,h=="5V"?"V5":h,e(d)-i,l+c*2.8,h.length>2?1.1:1.4,"#fff","center",c>0?0:0)});wi(t,53.9,28.4,1381658,(o)=>{s(o,Td,1.5,1),s(o,Ed,26.9,-1)},1.4),z(t,vt(18,3,16.4,0.4),ce,11.6,1.5,0);let r=z(t,new Fn(15,14),lt(16777215,0.4,0.5,{map:en(15,14,(o)=>{o.fillStyle="#cfc7ae",o.fillRect(0,0,15,14),se(o,"ESP-32",7.5,4,2.2,"#444"),se(o,"WiFi  CE  FCC",7.5,8,1.2,"#555"),se(o,"XX5R69",7.5,11,1.3,"#555")})}),11.6,3.03,0);r.rotation.x=-Ft/2,z(t,vt(6,0.8,17),lt(3816770,0.6),23.8,0.4,0),z(t,vt(8.2,3.2,9,1.3),ce,i+1.6,1.7,0),z(t,vt(0.3,1.7,6.6,0.1),Pn,i-2.55,1.7,0);for(let o of[-7.4,7.4])z(t,vt(4.2,1.6,3.2,0.3),ce,i+3,0.8,o),z(t,$t(0.9,0.6),an,i+3,1.8,o);z(t,vt(3.6,1.6,6.2),Pn,i+11.8,0.8,-5.6),z(t,vt(1.8,1.7,3.6,0.2),ce,i+14.6,0.85,-5.6),z(t,vt(5,1,5),Pn,i+13,0.5,2.4),z(t,vt(2.8,1.8,4.6,0.3),lt(4165568,0.5),i+18,0.9,-2),z(t,vt(1.8,1.5,4,0.3),lt(4165568,0.5),i+21.6,0.8,-1.6);for(let o=0;o<8;o++)tr(t,i+25.2,-5.6+o*1.9,2.4,0.9);for(let o of[3.4,7])z(t,vt(1.6,1.1,2.6),Pn,i+21,0.55,o);for(let o of[-12.7,12.7])for(let a=0;a<19;a++)z(t,$t(0.75,0.9,10),Qe,e(a),0.4,o),z(t,vt(0.6,8,0.6),tn,e(a),-5,o),z(t,vt(2.44,2.5,2.5),an,e(a),-2.65,o);return t},xc=()=>{let t=new ge;wi(t,18.4,21,11735580,(e)=>[[na,1.58,1],[Ad,16.82,-1]].forEach(([n,i,s])=>n.forEach((r,o)=>{let a=10.5+(o-3.5)*2.54;sc(e,i,a,0.95),se(e,r,i+s*1.35,a,1.05,"#fff",s>0?"left":"right")})),1.4),z(t,vt(4.6,1.1,6.6),Pn,0,0.6,-1.5),z(t,vt(3,1.8,2),lt(13208124,0.5),0,0.9,7.4),tr(t,1.6,4.6),tr(t,-1.6,4.6);for(let e of[-7.62,7.62])for(let n=0;n<8;n++){let i=(n-3.5)*2.54;z(t,$t(0.7,0.9,10),Qe,e,0.4,i),z(t,vt(0.6,8,0.6),tn,e,-5,i),z(t,vt(2.5,2.5,2.44),an,e,-2.65,i)}return t},aa=()=>{let t=new ge;z(t,$t(4,11.5),lt(16777215,0.45,0,{map:en(25,11.5,(n)=>{n.fillStyle="#10131f",n.fillRect(0,0,25,11.5);for(let i of[3.2,15.8])se(n,"330µF",i+3,4.4,2.1),se(n,"25V",i+3,7.4,2.1)})}),0,7,0),z(t,$t(3.7,0.3),ce,0,12.8,0);let e=z(t,new kr(4.04,4.04,11.3,16,1,!0,-0.4,0.8),lt(15132910,0.5,0,{side:Wn}),0,7,0);e.castShadow=!1;for(let[n,i]of[[-1.8,3.4],[1.8,2.6]])z(t,$t(0.35,i),ce,0,1.3-i/2+0.6,n);return t};Xt("sockEsp",(t)=>{for(let e of[Qn,ci]){let n=new ge;Sd(n,1,qi,ea(e),1),t.add(n)}});Xt("sockDrv",(t)=>{for(let e of Pi){let n=new ge;for(let i of Ci)for(let s=0;s<8;s++)Sd(n,i,1,ea(e-s),1);t.add(n)}});Xt("joints",(t)=>{for(let[e,n]of[...Kr,..._c])Ug(t,e,ea(n))});var Vg=[Vt(Ri+9),12.5,Bt((Qn+ci)/2)];Xt("esp",(t)=>{let e=oa();e.position.set(...Vg),t.add(e)});Xt("drv",(t)=>{for(let e of Pi){let n=xc();n.position.set(Vt((Ci[0]+Ci[1])/2),12.5,Bt(e-3.5)),t.add(n)}});Xt("cap",(t)=>{let e=aa(),[n,i]=wn(ia[0]),s=wn(ia[1])[1];e.position.set(Vt(n),0,(Bt(i)+Bt(s))/2),t.add(e)});Xt("capDots",(t)=>{for(let e of ia){let[n,,i]=Ve(e);z(t,new on(1.1,16,12),Qe,n,-2.5,i).scale.y=0.8}});Xt("usb",(t)=>{z(t,vt(8,2.4,8.4,1),ce,-4,0,0),z(t,vt(17,6,11,1.6),lt(3355451,0.6),-15.5,0,0),z(t,new Rn(new An([[-23,0,0],[-34,-2,0],[-50,-10,8],[-75,-14.5,26]].map(ra)),40,1.7,12),lt(3355451,0.6))});var YS={"33k":[15764012,15764012,1118481,13639712,8014368],"5k":[3120708,8014368,1118481,8014368,8014368]};Xt("rsense",(t)=>Bg.forEach(([e,n,i],s)=>{let[r,,o]=Id(e),a=new ge,l=Id(n)[2]-o,c=s?1:0;a.position.set(r,0,o);let h=new ge;h.position.set(0,6,c*l),z(h,$t(1.25,6.4,20),lt(9226208,0.5)),YS[i].forEach((d,u)=>z(h,$t(1.32,0.7,20),lt(d,0.5),0,2.3-u*1.15,0)),a.add(h),z(a,$t(0.3,3),ce,0,1.4,c*l),z(a,new Rn(new An([[0,9,c*l],[0,11,l*0.5],[0,9,(1-c)*l],[0,0,(1-c)*l]].map(ra)),24,0.3,8),ce),t.add(a)}));Xt("senseDots",(t)=>{for(let e of["D1","C1","B1"]){let[n,,i]=Ve(e);z(t,new on(1.05,16,12),Qe,n,-2.4,i).scale.y=0.8}});class Wg extends Vo{constructor(t){super();for(let e=1;e<t.length;e++)this.add(new Ho(ra(t[e-1]),ra(t[e])))}}var Pd=(t,e,n,i,s)=>z(t,new Rn(s?new Wg(e):new An(e.map(ra),!1,"centripetal",0.5),s?160:120,i,10),n),rr=(t,e,n)=>{let i=z(t,new on(n,16,12),Qe,...e);return i.scale.y=0.8,i};for(let t of gc)Xt("w_"+t.id,(e)=>{let n=Rd(t),i=Ve(t.a),s=Ve(t.b);if(t.bare){Pd(e,n.map(([l,c])=>[Vt(l),-2.35,Bt(c)]),qS[t.net],0.5,!0),rr(e,[i[0],-2.35,i[2]],1.1),rr(e,[s[0],-2.35,s[2]],1.1);for(let l of t.dots)if(l!=t.a&&l!=t.b){let c=Ve(l);rr(e,[c[0],-2.35,c[2]],1.1)}return}if(t.top){let l=Ve(t.bend||t.b);Pd(e,[[i[0],-2.4,i[2]],[i[0],0.2,i[2]],...n.slice(1,-1).map(([c,h])=>[Vt(c),1.15,Bt(h)]),...n.length<3?[[i[0],1.15,i[2]+(s[2]-i[2])*0.12],[i[0],1.15,s[2]-(s[2]-i[2])*0.12]]:[],[s[0],0.2,s[2]],[s[0],-2.4,s[2]],...t.bend?[[l[0],-2.7,l[2]]]:[]],lt(bs[t.col],0.45),0.95),rr(e,[i[0],-2.6,i[2]],1.25),rr(e,[l[0],-2.7,l[2]],1.25);return}let r=t.net=="3V3"?-3.5:-3.6,o=n.length<3?[[i[0]+(s[0]-i[0])*0.15,r,i[2]+(s[2]-i[2])*0.15],[s[0]-(s[0]-i[0])*0.15,r,s[2]-(s[2]-i[2])*0.15]]:n.slice(1,-1).map(([a,l])=>[Vt(a),r,Bt(l)]);Pd(e,[i,...o,s],lt(bs[t.col],0.45),0.62),rr(e,i,1),rr(e,s,1)});var Xg=[Vt(Ri),8.6,Bt(Qn)];Xt("drvSolo",(t)=>{let e=xc();e.position.set(0,12.5,0),t.add(e)});Xt("tEsp",(t)=>{for(let e of[Qn,ci]){let n=new ge;for(let i=1;i<=qi;i++)Dd(n,i,e);t.add(n)}});Xt("tDrv",(t)=>{for(let e of Pi){let n=new ge;for(let i of Ci)for(let s=0;s<8;s++)Dd(n,i,e-s);t.add(n)}});Xt("tCap",(t)=>{for(let e of ia)Dd(t,...wn(e))});var jr=new zr({color:16101376}),ZS=new zr({color:13209344}),vc=lt(3812352,0.9),Ld=lt(1315863,0.38),$S=lt(12172482,0.38,0.75),qg=lt(14262362,0.3,0.85),Yg=lt(15331826,0.3,0,{transparent:!0,opacity:0.62,side:Wn}),$g=(t,e,n)=>new ke(new zl(t,{depth:e,bevelEnabled:!1,curveSegments:20}),n),yc=(t,e,n,i,s)=>{let r=$g(e,n,s);return r.rotation.x=Ft/2,r.position.y=i+n,r.castShadow=r.receiveShadow=!0,t.add(r),r},bc=(t,e,n,i,s)=>{let r=$g(e,i,s);return r.rotation.y=Ft/2,r.position.set(n,9.4,0),r.castShadow=r.receiveShadow=!0,t.add(r),r},Zg=(t,e,n,i,s)=>{let r=new ps;return r.moveTo(t+i,-n),r.lineTo(e-s,-n),r.quadraticCurveTo(e,-n,e,-n+s),r.lineTo(e,n-s),r.quadraticCurveTo(e,n,e-s,n),r.lineTo(t+i,n),r.quadraticCurveTo(t,n,t,n-i),r.lineTo(t,-n+i),r.quadraticCurveTo(t,-n,t+i,-n),r},Sc=(t,e)=>{let n=new Ao;return e(n),t.holes.push(n),t},Nd=(t,e)=>{let n=new ps,i=Math.asin(e/t);return n.absarc(0,0,t,-i,i,!1),n.absarc(0,0,t,Ft-i,Ft+i,!1),n},la=[[-21.2,18.1,-8.9],[-21.2,18.1,8.9]];function Mc(){let t=new ge;yc(t,Zg(0,37.4,11.25,0.6,4),18.8,0,jr),bc(t,Nd(11.4,9.2),-10.5,10.6,jr),z(t,vt(10,15,19.6,0.8),jr,-5.2,9.4,0);{let e=Zg(37,42.2,2.8,0.2,1.2);Sc(e,(n)=>n.absarc(39.8,0,1.5,0,Ft*2,!0)),yc(t,e,2.2,8.3,jr)}z(t,vt(37.2,0.12,22.7),ZS,18.7,9.4,0);for(let e of[18.85,-0.05])for(let n of[-8.8,8.8])z(t,$t(1.6,0.1,20),vc,5.4,e,n).castShadow=!1;for(let e of[-9.2,9.2])z(t,$t(0.9,0.1,16),vc,1.6,18.85,e).castShadow=!1,z(t,$t(0.7,0.1,16),vc,34.6,18.85,e).castShadow=!1,z(t,$t(1.7,0.5,16),ce,2.6,-0.2,e*0.66);z(t,$t(1.9,1.6,20),jr,14.4,-0.7,0);{let e=z(t,new Fn(6,12),lt(16777215,0.6,0,{transparent:!0,map:en(6,12,(n)=>{n.strokeStyle="#d99f00",n.lineWidth=0.5,n.beginPath(),n.roundRect(0.6,0.6,4.8,10.8,1.6),n.stroke(),n.beginPath();for(let[i,s,r,o]of[[1.7,3,4.3,3],[1.7,5,4.3,5],[3,3,3,5],[1.7,7,4.3,7],[1.7,9,4.3,9],[3,7,3,9]])n.moveTo(i,s),n.lineTo(r,o);n.stroke()})}),4.4,18.87,0);e.rotation.x=-Ft/2,e.castShadow=!1}z(t,$t(2.7,37,24),ic,25.3,9.4,0),z(t,$t(1,0.1,16),vc,25.3,27.95,0),bc(t,Nd(10,7.7),-18.6,8.4,$S),bc(t,Nd(10.05,7.75),-23.6,5.2,Ld);{let e=z(t,$t(6,1.6,32),Ld,-24.2,9.4,0);e.rotation.z=Ft/2;let n=z(t,$t(1,1.6,16),ce,-25.6,9.4,0);n.rotation.z=Ft/2}for(let e of[-9.9,9.9])z(t,vt(3,3.6,0.5),Ld,-19.4,9.4,e);for(let e of[18.5,-0.5]){let n=new ps;for(let[i,[s,r]]of[[-25.4,-4.4],[-13.4,-4.4],[-12.2,-6],[-3.4,-6],[-3.4,6],[-12.2,6],[-13.4,4.4],[-25.4,4.4]].entries())n[i?"lineTo":"moveTo"](s,r);Sc(n,(i)=>{i.moveTo(-10.8,-3.2),i.lineTo(-10.8,3.2),i.lineTo(-5.2,3.2),i.lineTo(-5.2,-3.2)}),yc(t,n,0.8,e,Yg).castShadow=!1,z(t,vt(2.6,1.8,4.6,0.3),jr,-7,e>0?19.2:-0.4,0)}{let e=new ps;e.absellipse(0,0,8,9.9,0,Ft*2,!1),Sc(e,(n)=>n.absellipse(0,0,4.9,6.3,0,Ft*2,!0)),bc(t,e,-26,0.8,Yg).castShadow=!1}for(let e of[-1,1]){let n=new ps;n.moveTo(-22.5,e*4.2),n.lineTo(-19.9,e*4.2),n.lineTo(-19.9,e*10.2),n.lineTo(-20.6,e*10.9),n.lineTo(-21.8,e*10.9),n.lineTo(-22.5,e*10.2),Sc(n,(s)=>s.absellipse(-21.2,e*8.9,0.75,1.1,0,Ft*2,!0));let i=yc(t,n,0.4,17.5,qg);i.material=qg}return t}function wc(){let t=new ge,e=z(t,new on(3.4,28,18),lt(13202474,0.5),-21.2,21,0);e.scale.y=0.42;let n=z(t,new Fn(5,2.6),lt(16777215,0.6,0,{transparent:!0,map:en(5,2.6,(i)=>se(i,"104",2.5,1.3,2,"#2a1408"),24)}),-21.2,22.5,0);n.rotation.set(-Ft/2,0,-Ft/2),n.castShadow=!1;for(let[i,s,r]of la)z(t,new Rn(new An([[i,20.6,Math.sign(r)*2.6],[i,20.7,Math.sign(r)*5.4],[i,19.6,r*0.92],[i,s-0.8,r]].map((o)=>new I(...o)),!1,"centripetal"),24,0.3,8),ce);return t}var Jg=0.213,Kg=3.5,ca=(t,e,n,i,s)=>{let r=new ge;return r.position.set(e,n,i),r.rotation.y=s,t.position.y=Kg,t.rotation.z=Jg,r.add(t),r},Tc=(t,e,n,i,s)=>{let r=new I(...t).applyAxisAngle(new I(0,0,1),Jg);return r.y+=Kg,r.applyAxisAngle(new I(0,1,0),s),[r.x+e,r.y+n,r.z+i]};var JS=(t)=>new I(...t),jg=(t,e,n,i)=>z(t,new Rn(new An(e.map(JS),!1,"centripetal"),40,n,10),i),or=(t,e,n,i,s,r,o,a=28)=>{let l=z(t,$t(e,n,a),i,s,r,o);return l.rotation.x=Ft/2,l},KS=lt(1052692,0.7),jS=[15759900,15759900,7027222,13214266],ha=(t,e)=>[t-3,e,51],ua=(t,e)=>[t-3,e,38],da=(t,e)=>[t+3,e,55];function fa(t,e,n,i){let s=i==16777215;Xt(t+"A",(r)=>{let o=lt(s?15331583:i,0.18,0,{transparent:!0,opacity:s?0.55:0.72,emissive:i,emissiveIntensity:s?0.06:0.18});or(r,2.9,1,o,e,n,71),or(r,2.5,5.6,o,e,n,74.2),z(r,new on(2.5,28,18),o,e,n,77),z(r,vt(1.5,0.5,3.4),ce,e-1,n,73.4),z(r,vt(0.9,0.5,4.2),ce,e+1,n,73.8),jg(r,[[e-1.27,n,71],[e-1.27,n,68.4],[e-3,n,65],[e-3,n,58],[e-3,n,50.6]],0.32,ce),jg(r,[[e+1.27,n,71],[e+1.27,n,68.4],[e+3,n,65],[e+3,n,60],[e+3,n,54.8]],0.32,ce)}),Xt(t+"R",(r)=>{let o=lt(14205588,0.55);or(r,0.3,13.6,ce,e-3,n,44.6,10),or(r,1.05,4.4,o,e-3,n,44.6);for(let a of[-1,1])or(r,1.3,1.5,o,e-3,n,44.6+a*2.4);jS.forEach((a,l)=>or(r,l==3?1.33:1.09,0.55,lt(a,0.5),e-3,n,[46.5,45.4,44.2,42.2][l]))}),Xt(t+"B",(r)=>{let o=z(r,new on(0.85,18,12),Qe,...ha(e,n));o.scale.z=1.8}),Xt(t+"H",(r)=>[[ha(e,n),5],[ua(e,n),6],[da(e,n),6]].forEach(([o,a])=>or(r,1.05,a,KS,o[0],o[1],o[2]-0.4,20))),Xt(t+"G",(r)=>{for(let[o,a]of[[4,0.5],[7,0.2]]){let l=z(r,new on(o,24,16),new ds({color:s?16777215:i,transparent:!0,opacity:a,depthWrite:!1}),e,n,76);l.castShadow=l.receiveShadow=!1}})}var Bn=-9,Ss=(t)=>new I(...t),ar=(t,e,n,i)=>Xt(t,(s)=>{let r=new ge;r.position.set(e,Bn,n),i(r),s.add(r)}),Ud=(t,e,n,i,s,r)=>{let o=z(t,new Fn(e,n),lt(16777215,0.6,0,{transparent:!0,map:en(e,n,s,r)}),0,i,0);return o.rotation.x=-Ft/2,o.castShadow=!1,o};ar("holder",-150,-36,(t)=>{z(t,vt(77,2,41,0.6),an,0,1,0);for(let e of[-20,0,20])z(t,vt(77,14,1.6,0.4),an,0,8,e);for(let e of[-37.8,37.8])z(t,vt(1.6,14,41,0.4),an,e,8,0);for(let[e,n]of[[-36,-10],[36,10]])for(let i=0;i<4;i++){let s=z(t,new ms(5.4-i*0.9,0.5,8,24),ce,e-Math.sign(e)*i*1.3,10,n);s.rotation.y=Ft/2}for(let[e,n]of[[36,-10],[-36,10]])z(t,$t(3.6,1.6),tn,e,10,n).rotation.z=Ft/2;for(let[e,n]of[[39,-10],[39,10],[-39,10]])z(t,$t(2.6,0.9,6),tn,e,10,n).rotation.z=Ft/2;z(t,$t(0.45,20),ce,-36,7.5,0).rotation.x=Ft/2,Ud(t,70,38,2.1,(e)=>{e.save(),se(e,"-",14,9,7,"#c9c5dd"),se(e,"+",58,9,7,"#c9c5dd"),se(e,"+",12,29,7,"#c9c5dd"),se(e,"-",56,29,7,"#c9c5dd"),e.restore()})});ar("cells",-150,-36,(t)=>{for(let[e,n]of[[-10,1],[10,-1]]){let i=new ge,s=z(i,$t(9.1,65,40),lt(16777215,0.45,0,{map:en(57,65,(r)=>{r.fillStyle="#2f9e52",r.fillRect(0,0,57,65);for(let o of[14,42])se(r,"18650",o,26,5,"#fff"),se(r,"3.7V",o,34,5,"#fff")},10)}));z(i,$t(9.12,0.8,40),lt(15263976,0.5),0,32.6,0),z(i,$t(3,1.6),ce,0,33.6,0),i.rotation.z=-n*Ft/2,i.position.set(0,11.4,e),t.add(i);for(let[r,o]of[["+",n*25],["-",-n*25]]){let a=Ud(t,12,12,20.6,(l)=>{l.fillStyle=r=="+"?"#d42b3a":"#15151a",l.beginPath(),l.arc(6,6,5.4,0,7),l.fill(),se(l,r,6,6.3,9,"#fff")});a.position.x=o,a.position.z=e}}});ar("fuse",-92,28,(t)=>{let e=(n,i,s,r)=>{z(t,$t(n,i,32),s,r,7,0).rotation.z=Ft/2};e(6.4,13,lt(1776416,0.5),11),e(7.6,3,lt(2763312,0.5),3.5),e(7,1.6,lt(10134445,0.5),1),e(5.4,9,lt(1776416,0.5),-4),e(4.6,9,lt(2105382,0.5),-12),z(t,vt(6,0.6,3.6),ce,-20,7,0),z(t,vt(4,0.6,6),ce,-10,9,5.4)});var kn={bm:["B-",-18.5,-7.4],mid:["BM",-18.5,0],bp:["B+",-18.5,7.4],pm:["P-",18.5,-4.4],pp:["P+",18.5,4.4]};ar("bms",-76,-6,(t)=>{t.position.y=Bn+1.6,wi(t,44,22,1195924,(e)=>{for(let n in kn){let[i,s,r]=kn[n];e.fillStyle="#c9ced4",e.fillRect(22+s-2.6,11+r-1.9,5.2,3.8),se(e,i,22+s+(s<0?5.6:-5.6),11+r,3,"#fff")}se(e,"HX-2S-JH20",22,19.4,2.6,"#cfe0ff")},1.6);for(let e of[-3,6])for(let n of[-6.4,1])z(t,vt(6,2.2,6,0.3),Pn,e,1.1,n),z(t,vt(1.4,0.8,5),ce,e+3.6,0.5,n)});ar("switch",-46,56,(t)=>{z(t,vt(21,2,15,0.6),lt(1776416,0.5),0,13,0),z(t,vt(19,12,12.6,0.6),lt(2105382,0.6),0,6.5,0);let e=z(t,vt(16,4,10,1),lt(2894899,0.4),0,14.4,0);e.rotation.z=0.16,Ud(e,14,8,2.05,(n)=>{se(n,"I",3.4,4,5,"#fff"),se(n,"O",10.6,4,5,"#fff")});for(let n of[-10.5,10.5])z(t,vt(5,0.7,4),ce,n+Math.sign(n)*1.6,5,0);z(t,vt(24,1.6,18,0.6),lt(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),0,11.6,0).name="lit"});Xt("press",(t)=>{let e=lt(16762967,0.35,0,{emissive:16753183,emissiveIntensity:0.5}),n=z(t,$t(3.4,8,24,0.1),e,0,4,0);z(t,$t(1.5,12),e,0,13,0)});var Qr={ip:["IN+",-9.3,6.6],im:["IN-",-9.3,-6.6],op:["OUT+",9.3,6.6],om:["OUT-",9.3,-6.6]};ar("buck",26,58,(t)=>{t.position.y=Bn+1.6,wi(t,22.1,16.8,1018445,(n)=>{for(let i in Qr){let[s,r,o]=Qr[i],a=11.05+r,l=Math.sign(o);n.strokeStyle="#f2f5f2",n.lineWidth=0.22,n.strokeRect(a-1.25,8.4+(l>0?2.8:-7.85),2.5,5.05);for(let c of[4.06,6.6]){let h=8.4+l*c;if(n.fillStyle="#d6dade",l>0)n.fillRect(a-0.85,h-0.85,1.7,1.7);else n.beginPath(),n.arc(a,h,0.9,0,7),n.fill();n.fillStyle="#10141a",n.beginPath(),n.arc(a,h,0.5,0,7),n.fill()}se(n,s,a-Math.sign(r)*3.2,8.4+l*7.3,1.35,"#fff")}},1.4),z(t,vt(7.4,3.8,7.4,0.7),lt(9276038,0.5,0.3),3.6,1.9,-1.2);let e=z(t,new Fn(6,4),lt(16777215,0.6,0,{transparent:!0,map:en(6,4,(n)=>se(n,"4R7",3,2.1,2.8,"#26262a"),40)}),3.6,3.83,-1.2);e.rotation.x=-Ft/2,e.castShadow=!1,z(t,vt(4.9,1.5,3.9,0.2),Pn,-3.4,0.75,0.4);for(let n of[-1.8,2.6])for(let i=0;i<4;i++)z(t,vt(0.45,0.3,1),ce,-5.3+i*1.27,0.2,n);z(t,vt(4.4,1.6,2.3,0.2),Pn,-3.8,0.8,-3.5);for(let n of[-9.3,9.3]){z(t,vt(1.6,1.2,2),lt(12159578,0.5),n,0.6,0);for(let i of[-1.3,1.3])z(t,vt(1.6,1.25,0.6),Qe,n,0.6,i)}for(let n of[-5.6,-3,-0.4])tr(t,n,5.2)});var Zi={gnd:["GND",17.4,-6.6],bat:["BAT",17.4,6.6]};ar("charge",-76,-56,(t)=>{t.position.y=Bn+1.6,wi(t,39,18,1220698,(e)=>{for(let n in Zi){let[i,s,r]=Zi[n];e.fillStyle="#d6dade",e.beginPath(),e.arc(19.5+s,9+r,1.5,0,7),e.fill(),se(e,i,19.5+s-4.2,9+r,2.3,"#fff")}},1.6),z(t,vt(8,3.2,9,1.2),ce,-17.4,1.6,0),z(t,vt(7,4,7,0.5),lt(10396070,0.5),-5,2,4.4),z(t,vt(5,1.5,4),Pn,-2,0.7,-4),z(t,vt(5,1.5,4),Pn,5,0.7,-4)});var Od=[0,Bn,-6,Ft/2],to=la.map((t)=>Tc(t,...Od));Xt("mbig",(t)=>t.add(ca(Mc(),...Od)));Xt("mbcap",(t)=>t.add(ca(wc(),...Od)));[["mbred","red",0],["mbblk","black",1]].forEach(([t,e,n])=>Xt(t,(i)=>{let[s,r,o]=to[n],a=n?1:-1;z(i,new Rn(new An([[s,r+0.3,o],[s+a*4,r+1.6,o+1.5],[s+a*11,r-4,o+6],[s+a*16,Bn+2,o+16],[s+a*15,Bn+1.4,o+44]].map(Ss),!1,"centripetal"),70,0.95,12),lt({red:14688300,black:2434348}[e],0.45));let l=new An([[s-a*1,r-0.4,o],[s,r+0.3,o],[s+a*1.4,r+1.1,o+0.5]].map(Ss));z(i,new Rn(l,12,0.5,8),pd)}));Xt("mbdot",(t)=>to.forEach(([e,n,i])=>{let s=z(t,new on(1.5,18,12),Qe,e,n+0.3,i);s.scale.y=0.6}));Xt("mbglue",(t)=>to.forEach(([e,n,i],s)=>{z(t,new on(4.2,24,16),lt(16774876,0.25,0,{transparent:!0,opacity:0.5}),e+(s?0.8:-0.8),n+0.6,i+0.4).scale.set(0.85,0.55,0.8)}));Xt("iron2",(t)=>{let e=new ge;z(e,$t(1.3,7,20,0.25),lt(13209434,0.35,0.8),0,3.5,0),z(e,$t(2,16),ce,0,15,0),z(e,$t(3.4,3),lt(2763312,0.6),0,24,0),z(e,$t(3,34),lt(4156415,0.5),0,42,0),e.scale.setScalar(0.7),t.add(e)});Xt("plug",(t)=>{let e=new ge;e.position.set(-97,Bn+3.2,-56),z(e,vt(7,2.6,8.4,1),ce,-1.5,0,0),z(e,vt(7,6,11,1.6),lt(15921902,0.5),-8,0,0),z(e,new Rn(new An([[-9,0,-4],[-9,1,-14],[-6,0,-30],[6,-1,-52]].map(Ss)),40,1.8,12),lt(15921902,0.5)),t.add(e)});Xt("chled",(t)=>z(t,vt(2.4,1.2,1.6),lt(16724016,0.3,0,{emissive:16719904,emissiveIntensity:3}),-66,Bn+2.4,-50));var xn=(t,e,n)=>{let i=et[t].children[0].position,[,s,r]=e[n];return[i.x+s,Bn+2,i.z+r]},Tn=(t)=>{let e=et.switch.children[0];e.children[2].rotation.z=t?0.27:-0.27,e.children.find((n)=>n.name=="lit").visible=!!t},pa=(t,e,n,i)=>{et.press.visible=t>e&&t<n+0.7,et.press.position.set(i?-40.5:-51.5,Bn+16+22*(1-Wt(t,e,n))+22*Wt(t,n+0.2,n+0.7),56)};var D=Bn,ze=(t)=>t.map((e)=>"w_"+e),Xd=(t,e,n)=>{let[i,s,r]=xn(t,e,n);return[i,s+0.4,r]},Li={},c0=(t,e,n)=>{let i=z(t,new on(n,16,12),Qe,...e);return i.scale.y=0.8,i},we=(t,e,n,i,s,r,o={})=>{Li[t]={id:t,col:e,from:s,to:r,...o},Xt("w_"+t,(a)=>{let l=Li[t].c=new An(i.map(Ss),!1,"centripetal",0.5),c=[i[0],i.at(-1)];if(o.board)c.reverse();z(a,new Rn(l,Math.max(60,Math.round(l.getLength())),n?0.95:0.62,10),lt(bs[e],0.45));for(let h of c)c0(a,h,n?1.2:1);o.more?.(a)})},Fc=(t,e=8)=>{let[n,i]=wn(t),s=Vt(n),r=Bt(i);return[[s,e,r+2],[s,0.4,r],[s,-2.5,r]]};we("mid","white",0,[[-189.8,D+10,-26],[-196,D+6,-16],[-172,D+2,4],[-120,D+2,4],[-104,D+4,-4],xn("bms",kn,"mid")],"gold contact outside","BM");we("hp","red",1,[[-111,D+8,-34],[-106,D+6,-26],[-112,D+2,-8],[-122,D+2,12],[-122,D+6,26],[-113,D+7,28]],"red wire of the holder","fuse, end tab");we("fb","red",1,[[-102,D+9.4,34],[-102,D+9,42],[-74,D+3,42],[-70,D+3,18],[-86,D+6,10],xn("bms",kn,"bp")],"fuse, side tab","B+");we("hm","black",1,[[-111,D+8,-38],[-104,D+7,-38],[-100,D+4,-24],xn("bms",kn,"bm")],"black wire of the holder","B-");we("ps","red",1,[xn("bms",kn,"pp"),[-50,D+6,2],[-48,D+2,22],[-66,D+2,40],[-68,D+5,54],[-59,D+5,56]],"P+","switch, first tab");we("cb","red",1,[xn("charge",Zi,"bat"),[-50,D+6,-46],[-46,D+4,-14],[-50,D+6,0],xn("bms",kn,"pp")],"BAT","P+");we("cg","black",1,[xn("charge",Zi,"gnd"),[-46,D+6,-60],[-42,D+4,-34],[-48,D+6,-12],xn("bms",kn,"pm")],"GND, beside BAT","P-");we("Lsb","red",1,[[-33,D+5,56],[-26,D+6,55],[-23,D+7,40],[-24,4,24],...Fc("D3")],"switch, second tab","D3",{board:1});we("Lpg","black",1,[xn("bms",kn,"pm"),[-50,D+7,-4],[-46,D+4,16],[-38,D+7,30],[-28,2,29],...Fc("B3",5)],"P-","B3",{board:1});we("Lip","red",1,[xn("buck",Qr,"ip"),[8,D+6,64],[-6,D+9,50],[-16,3,30],...Fc("D5")],"5V module IN+","D5",{board:1});we("Lim","black",1,[xn("buck",Qr,"im"),[8,D+5,48],[-4,D+7,38],[-16,2,29],...Fc("B5",5)],"5V module IN-","B5",{board:1});var co=xn("buck",Qr,"op"),[Ji,,Es]=Xg;we("Lop","red",0,[co,[42,D+5,70],[32,D+1.6,78],[4,D+1.6,78],[-16,D+1.6,68],[-28,D+1.4,42],[-42,D+1.4,22],[-47,D+1.4,-4],[-45,D+0.9,-16],[Ji,D+1.1,Es],[Ji,-5,Es]],"5V module OUT+","pin V5",{more:(t)=>z(t,vt(2.5,14,2.5,0.15),lt(7829388,0.5),Ji,1.5,Es)});var Ts=9,Ln=D+1.6,ti=92,h0=lt(4473935,0.5),qd=lt(14258778,0.35,0.8),u0=lt(7039872,0.55),ji=(t,e,n,i,s)=>{let r=z(t,$t(e,i-n,14),s,(n+i)/2,0,0);return r.rotation.z=Ft/2,r},d0=(t)=>{z(t,vt(14,2.5,2.5,0.15),h0,-32,0,0),z(t,vt(0.1,1.7,1.7),tn,-39.02,0,0),z(t,vt(0.12,1,1),lt(328967,0.9),-39.04,0,0),z(t,vt(3.4,0.1,1.1),tn,-30.5,1.24,0),ji(t,0.62,-25,-5,lt(bs.red,0.45))},Qi=(t,e)=>{let n=new ge;return n.position.set(Ts,Ln,ti),e(n),t.add(n),n},f0=[co,[42,D+5,68.5],[47,Ln+0.6,80],[40,Ln,91.4],[31,Ln,ti],[22,Ln,ti],[14,Ln,ti]];we("Lfree","red",1,f0,"5V module OUT+","the 5V plug",{more:(t)=>{t.children[2].scale.setScalar(0.01),Qi(t,(e)=>{d0(e),ji(e,1.45,-8,8,u0)})}});we("PA","red",1,f0,"5V module OUT+","its free end",{more:(t)=>{t.children[2].scale.setScalar(0.01),Qi(t,(e)=>ji(e,0.5,-4,5,qd))}});Xt("pIns",(t)=>{Qi(t,(e)=>ji(e,0.95,-4,5,lt(bs.red,0.45))),Qi(t,(e)=>ji(e,0.62,-5,3,lt(bs.red,0.45)))});Xt("pJ",(t)=>Qi(t,(e)=>{d0(e),ji(e,0.34,-5,3,qd)}));Xt("pOff",(t)=>Qi(t,(e)=>{ji(e,0.62,3,12,lt(bs.red,0.45)),z(e,vt(8,2.5,2.5,0.15),h0,16,0,0),ji(e,0.32,20,26,tn)}));Xt("pTw",(t)=>Qi(t,(e)=>{for(let n of[0,1])z(e,new Rn(new An(Array.from({length:40},(i,s)=>new I(-4.5+s*0.23,Math.sin(s*0.55+n*Ft)*0.5,Math.cos(s*0.55+n*Ft)*0.5))),90,0.3,8),qd)}));Xt("pSol",(t)=>Qi(t,(e)=>{z(e,new on(1.1,20,14),Qe).scale.set(4,0.95,0.95)}));Xt("pSl",(t)=>Qi(t,(e)=>ji(e,1.9,-8,8,u0)));Xt("snip",(t)=>{let e=new ge;for(let n of[-1,1]){let i=new ge;z(i,vt(2,3,14,0.4),ce,0,0,5),z(i,vt(4,5,34,1.6),lt(14688300,0.5),n*1.5,0,28),e.add(i)}e.scale.setScalar(0.6),t.add(e)});var Yd=-44,p0=54,ba=Yd-22.86,Sa=p0-12.7;Xt("espT",(t)=>{let e=oa();e.position.set(Yd,0,p0),t.add(e);let n=z(t,new ms(2.3,0.4,10,32),new ds({color:16762967}),ba,-5,Sa);n.rotation.x=Ft/2,n.castShadow=!1});Xt("ghost",(t)=>{let e=lt(16762967,0.4,0,{transparent:!0,opacity:0.7});z(t,vt(2.5,14,2.5,0.15),e,ba,-7,Sa),z(t,$t(0.62,5),e,ba,-16.5,Sa)});var Dc=["holder","fuse","bms","switch","buck","charge"],lo=["mid","hp","fb","hm","ps","cb","cg"],zd=["Lsb","Lpg","Lip","Lim"];Xt("glass",(t)=>{let e=new ge;e.position.set(-88,D+7,28),e.rotation.z=Ft/2,z(e,$t(2.4,14),lt(14676991,0.1,0,{transparent:!0,opacity:0.45}));for(let n of[-8,8])z(e,$t(2.6,4),ce,0,n,0);z(e,$t(0.25,13,8),ce),t.add(e)});var QS=(t,e)=>{let n=Wt(t,e,e+1),i=Wt(t,e+0.8,e+1.8);et.glass.visible=i<0.99,et.glass.children[0].position.x=-88+46*(1-n),et.fuse.children[0].children[0].position.x=11+58*(1-i)},oo=(t,e,n)=>t.children.forEach((i,s)=>{let r=Math.floor(s/3);i.position.y=(s%3?20.6:11.4)+44*(1-Wt(e,n+r*0.9,n+0.9+r*0.9))}),As=([t,e,n])=>[t,13-e,-n],ho=(t)=>{t.rotation.x=Ft,t.position.y=13},Lc={holder:[-48,-74],bms:[30,-78],fuse:[16,-104],switch:[74,-70],buck:[62,-34]},Zd=(t,e,[n,i])=>{let s=et[e].children[0].clone();return s.position.x=n,s.position.z=i,s.name=e,t.add(s),s},Gd;Xt("uset",(t)=>{ho(t);for(let e in Lc){let n=Zd(t,e,Lc[e]);if(e=="switch")Gd=n}});Xt("ucells",(t)=>{ho(t),Zd(t,"cells",Lc.holder)});Xt("upress",(t)=>{ho(t);let e=et.press.clone();e.visible=!0,e.position.set(68.5,D+16,-70),t.add(e)});var $d=(t)=>{Gd.children[2].rotation.z=t?0.27:-0.27,Gd.children.find((e)=>e.name=="lit").visible=!!t},Fe=(t,e,n,i,s)=>we(t,e,n,i.map(As),"","",s),Bc=(t,e=5)=>{let[n,i]=wn(t);return[[Vt(n),e,-Bt(i)-3],[Vt(n),12.6,-Bt(i)],[Vt(n),15.5,-Bt(i)]]};Fe("Umid","white",0,[[-87.8,D+10,-64],[-92,D+5,-56],[-80,D+2,-46],[-20,D+2,-46],[0,D+4,-62],[11.5,D+2,-78]]);Fe("Uhp","red",1,[[-9,D+8,-72],[-4,D+9,-80],[-12,D+6,-96],[-5,D+7,-104]]);Fe("Uhm","black",1,[[-9,D+8,-76],[0,D+7,-82],[11.5,D+2,-85.4]]);Fe("Ufb","red",1,[[6,D+9.4,-98],[4,D+12,-90],[4,D+12,-76],[11.5,D+2,-70.6]]);Fe("Ups","red",1,[[48.5,D+2,-73.6],[54,D+6,-72],[61,D+5,-70]]);Fe("Usb","red",1,[[87,D+5,-70],[94,D+4,-62],[84,D+2,-53],[50,D+2,-51],[10,D+2,-44],[-16,D+6,-34],...Bc("D3")],{board:1});Fe("Upg","black",1,[[48.5,D+2,-82.4],[55,D+8,-84],[54,D+8,-64],[20,D+6,-57],[-20,D+6,-42],...Bc("B3",4)],{board:1});Fe("Uip","red",1,[[52.7,D+2,-27.4],[44,D+5,-28],[20,D+4,-26],[-8,D+6,-20],...Bc("D5")],{board:1});Fe("Uim","black",1,[[52.7,D+2,-40.6],[44,D+4,-40],[14,D+3,-36],[-10,D+6,-29],...Bc("B5",4)],{board:1});Fe("Uplug","red",0,[[71.3,D+2,-27.4],[80,D+5,-26],[98,D+3,-20],[106,D+3,-8],[98,D+2.5,-4]],{more:(t)=>{z(t,vt(14,2.5,2.5,0.15),lt(3881798,0.5),91,13-D-2.5,4),z(t,vt(0.4,1,1),tn,83.95,13-D-2.5,4)}});Fe("Uv5","red",0,[[71.3,D+2,-27.4],[84,D+4,-20],[84,D+2,14],[52,D+2,34],[0,D+3,38],[-34,D+14,34],[Ji-1,21,26],[Ji,23.5,-Es],[Ji,18,-Es]],{more:(t)=>z(t,vt(2.5,14,2.5,0.15),lt(7829388,0.5),Ji,1.5,Es)});var tM=["Umid","Uhp","Uhm","Ufb","Ups","Usb","Upg","Uip","Uim"],Jd=["uset",...ze(tM)],Kd=[204,200,-42,8],jd={cap:[80,14,-13],good:[80,14,-26]},wa={pg:As([48.5,D+2.4,-82.4]),sb:As([88.6,D+5.4,-70]),plug:As([83.7,D+2.5,-4])},Qd=[["Batteries",-48,13-D-22,74],["Switch",74,13-D-20,84],["5V module",62,13-D,19]],tf=5.2,kc=(t)=>{oo(et.ucells.children[0],t,0.3),et.upress.visible=t>2.3&&t<3.9,et.upress.children[0].position.y=D+16+22*(1-Wt(t,2.3,3.1))+22*Wt(t,3.3,3.9),$d(t>3.1)},m0=()=>$d(!1),zc=104,Ma=[-16,-48,48,16],ef=["Front left","Front right","Rear left","Rear right"],g0=(t,e)=>Xt(t,(n)=>{if(e)ho(n);for(let i of Ma)for(let s of[Mc(),wc()])n.add(ca(s,zc,D,e?-i:i,0))});g0("motL",0);g0("motU",1);ys.motors.forEach((t,e)=>{let n=e>>1,i=e&1,s=wn(t.to)[1],r=Vt(wn(t.to)[0]),o=Bt(s),a=s>9?o+0.35:o-0.25;for(let l of[0,1]){let c=Tc(la[i],zc,D,l?-Ma[n]:Ma[n],0);if(l)c=As(c);let h=l?13-D-14:D+2,d=(c[2]+o)/2;we((l?"U":"L")+t.id,t.col,1,[c,[c[0]-8,c[1]+(l?-0.8:0.8),c[2]],[64,h,d+(c[2]-o)*0.22],[50,l?1:D+3,o+(c[2]-o)*0.16],[Ii/2+5,-3.4,o*1.04],[Ii/2-1.7,-2.9,a],[r,-2.8,o]],ef[n]+" motor",t.to,{board:1,more:(u)=>{u.children[1].scale.set(1,0.7,0.8),c0(u,[Ii/2-1.9,-2.5,a],1.5).scale.set(1.15,0.7,0.8)}})}});var eM=ef.map((t,e)=>[t,zc+8,26,Ma[e]]),nM=ef.map((t,e)=>[t,zc+8,-13,Ma[e]]),Qg=ys.motors.map((t)=>({...t,id:"U"+t.id})),iM=ys.motors.map((t)=>"L"+t.id),re=D+2.9,Ta=[["w1",-46,16777215],["w2",-30,16777215],["yl",-10,16757760],["yr",8,16757760],["r1",30,16722474],["r2",46,16722474]],_0=[..."ARBHG"];for(let[t,e,n]of Ta){fa("c"+t,-e,re,n);for(let i of _0)et["c"+t+i].rotation.y=Ft}var x0=(t)=>[-t[0],t[1],-t[2]],Ea=Object.fromEntries(Ta.map((t)=>[t[0],t[1]])),Rs=(t)=>x0(ua(-Ea[t],re)),hi=(t)=>x0(da(-Ea[t],re)),Nc=re+3.4,Aa=(t)=>{let[e,n]=wn(t),i=Vt(e),s=Bt(n);return[[i,2,s-13],[i,6,s-3],[i,0.4,s],[i,-2.4,s],[i,-2.8,Bt(n-1)]]},Gc=(t,e)=>[t,[t[0]+(e[0]-t[0])*0.2,Nc,t[2]-2],[t[0]+(e[0]-t[0])*0.8,Nc,e[2]-2],e],sM=[co[0],co[1],62.1];we("Lws2","white",0,Gc(hi("w1"),hi("w2")),"short leg, white 1","short leg, white 2");we("Lws","white",0,[hi("w2"),[hi("w2")[0]+1.5,re+1,-47],[-31,D+6,-38],...Aa("R1")],"short legs of the white lights","R1",{board:1});we("Lwr","red",0,[Rs("w1"),[-41,re+1,-34],[-31,re+1,-34],Rs("w2")],"resistor, white 1","resistor, white 2");we("Lw5","red",0,[Rs("w2"),[-22,D+1.6,-33],[0,D+1.4,-33],[40,D+1.4,-32],[49,D+1.4,-20],[50,D+1.4,24],[47,D+3,52],sM],"resistors of the white lights","OUT+");we("Lg3","black",0,Gc(hi("r2"),hi("r1")),"short leg, red 2","short leg, red 1");we("Lg2","black",0,Gc(hi("r1"),hi("yr")),"short leg, red 1","short leg, right yellow");we("Lg1","black",0,Gc(hi("yr"),hi("yl")),"short leg, right yellow","short leg, left yellow");we("Llg","black",0,[hi("yl"),[-15,re+1,-48],[-21,D+5,-41],...Aa("R2")],"short legs of red and yellow","R2",{board:1});we("Lol","orange",0,[Rs("yl"),[-11,D+4,-35],...Aa("R3")],"left yellow, resistor","R3",{board:1});we("Lor","blue",0,[Rs("yr"),[2,D+4,-35],[-10,D+7,-33],...Aa("R4")],"right yellow, resistor","R4",{board:1});we("Lrr","yellow",0,[Rs("r2"),[47,re+1,-34],[35,re+1,-34],Rs("r1")],"resistor, red 2","resistor, red 1");we("Lrs","yellow",0,[Rs("r1"),[26,D+4,-34],[4,D+5,-31],[-9,D+9,-29],...Aa("R5")],"resistors of the red lights","R5",{board:1});var Di=-66,Uc=-38,v0=([t,e,n])=>[Di-t,e,Uc-n],hr=v0(ua(0,re)),Pc=v0(da(0,re)),Ec=[..."ARBH"].map((t)=>"pw"+t);fa("pw",0,re,16722474);for(let t of _0)et["pw"+t].rotation.y=Ft,et["pw"+t].position.set(Di,0,Uc);{let t=et.pwR,e=(n,i,s,r)=>{let o=z(t,$t(i,n,24),lt(s,0.5),-3,re,r);o.rotation.x=Ft/2};for(let n of t.children.slice(1))n.visible=!1;e(6.4,1.25,9226208,44.6),[3120708,8014368,1118481,8014368,8014368].forEach((n,i)=>e(0.7,1.32,n,46.9-i*1.15))}we("Lp1","red",0,[hr,[hr[0]+4,re+1.4,hr[2]+5],[-50,D+5,-68],[-46,D+7,-57],[-51,D+5,-49.6],xn("charge",Zi,"bat")],"resistor of the light","BAT");we("Lp2","black",0,[Pc,[Pc[0]+1,re+2.4,Pc[2]+6],[-66,D+5,-74],[-61.5,D+5,-66],xn("charge",Zi,"gnd")],"short leg of the light","GND");var Fd=["Lwr","Lw5","Lws2","Lws","Lol","Lor","Lrr","Lrs","Lg3","Lg2","Lg1","Llg"],t0=Ta.map((t)=>t[0]).flatMap((t)=>[..."ARBH"].map((e)=>"c"+t+e)),e0=[["2 white",-38],["2 yellow",-1],["2 red",38]].map(([t,e])=>[t,e,D+4,-92]),y0=[];for(let[t,e,n]of Ta){fa("v"+t,e,re,n);for(let i of"ARBHG")ho(et["v"+t+i]),y0.push("v"+t+i)}Xt("ubuck",(t)=>{ho(t),Zd(t,"buck",Lc.buck)});var ts=(t)=>ua(Ea[t],re),ui=(t)=>da(Ea[t],re),Hc=(t,e)=>[t,[t[0]+(e[0]-t[0])*0.2,Nc,t[2]+2],[t[0]+(e[0]-t[0])*0.8,Nc,e[2]+2],e],Ra=(t)=>{let[e,n]=wn(t),i=Vt(e),s=-Bt(n),r=-Bt(n-1);return[[i,1,s+9],[i,7,s+2],[i,12.6,s],[i,15.6,s-0.2],[i,16.1,s-1.3],[i,15.6,r]]},rM=[71.3,D+2,-27.4];Fe("Vws2","white",0,Hc(ui("w1"),ui("w2")));Fe("Vws","white",0,[ui("w2"),[-28.6,re+1,45],...Ra("R1")],{board:1});Fe("Vwr","red",0,[ts("w1"),[-46,re+1,34],[-36,re+1,34],ts("w2")]);Fe("Vw5","red",0,[ts("w2"),[-28,D+1.6,33],[0,D+1.4,32],[56,D+1.4,32],[78,D+1.6,20],[81,D+3,-14],rM]);Fe("Vg3","black",0,Hc(ui("r2"),ui("r1")));Fe("Vg2","black",0,Hc(ui("r1"),ui("yr")));Fe("Vg1","black",0,Hc(ui("yr"),ui("yl")));Fe("Vlg","black",0,[ui("yl"),[-15,re+5,47],[-23,D+7,37],...Ra("R2")],{board:1});Fe("Vol","orange",0,[ts("yl"),[-17,D+4,34],...Ra("R3")],{board:1});Fe("Vor","blue",0,[ts("yr"),[-1,D+4,34],[-13,D+7,32],...Ra("R4")],{board:1});Fe("Vrr","yellow",0,[ts("r2"),[41,re+1,34],[29,re+1,34],ts("r1")]);Fe("Vrs","yellow",0,[ts("r1"),[22,D+4,34],[0,D+6,30],[-12,D+9,29],...Ra("R5")],{board:1});var Hd=["Vws2","Vws","Vwr","Vw5","Vg3","Vg2","Vg1","Vlg","Vol","Vor","Vrr","Vrs"],n0={P:lt(16758333,0.4,0,{emissive:16751135,emissiveIntensity:0.45}),G:lt(10982655,0.4,0,{emissive:8151807,emissiveIntensity:0.45})},oM=Object.fromEntries(Hd.map((t)=>[t,et["w_"+t].children[0].material]));for(let[t,e]of[["dotP",16773296],["dotG",15130367]])Xt(t,(n)=>{for(let i=0;i<10;i++){let s=z(n,new on(1.35,18,12),new ds({color:e,transparent:!0,depthTest:!1}));s.renderOrder=10,s.castShadow=s.receiveShadow=!1}});var Vd=[16777215,16777215,16722474,16722474,16757760,16757760],ao=(t)=>-37.5+t*15;Vd.forEach((t,e)=>fa("p"+e,ao(e),re,t));var i0=2.6,Ic=()=>{et.iron2.visible=!1},xa=(t,e)=>{let n=24*(1-Wt(e,0,0.28))+24*Wt(e,0.78,1),i=et.iron2.children[0];if(et.iron2.visible=e>0&&e<1,!et.iron2.visible)return!1;return i.position.set(t[0]+n*0.5,t[1]+0.6+n,t[2]+n*0.3),nr(i,-0.5,-1,-0.3),!0},lr=(t,{t0:e=0,cap:n=[-110,D,70],also:i,also0:s,step:r=i0,title:o}={})=>({play:{d:e+t.length*r+0.5,f:(a)=>{let l=!1;if(s?.(a),t.forEach((c,h)=>{let d=e+h*r,u=r/i0,m=et["w_"+c],[_,b,p]=m.children,g=Li[c].board?p:b,w=Li[c].board?b:p,T=_.geometry.index.count;m.visible=a>d,_.geometry.setDrawRange(0,Math.floor(T*Wt(a,d+0.4*u,d+1.5*u)/60)*60),g.visible=a>d+0.4*u,w.visible=a>d+1.9*u;for(let[M,R,A]of[[g,d],[w,d+1.6*u,Li[c].board]])if(!A&&a>R&&a<R+0.9*u)l=xa(M.position.toArray(),(a-R)/(0.9*u))||l}),!l)Ic();i?.(a)}},say:(a)=>{if(a<e)return o?[[o,...n]]:[];let l=Math.min(t.length-1,Math.floor((a-e)/r)),c=Li[t[l]];return a>=e+t.length*r+0.3?[]:[[`${t.length>1?`${l+1} of ${t.length}: `:""}${c.from} to ${c.to}`,...n]]}}),Ki=(t,e,n,i=16)=>[t,e,i,n],$i=Ki("Battery holder",-150,-36,D+8),eo=Ki("Fuse, 5A",-92,54,D),no=Ki("Blue board",-72,11,D),Ms=Ki("Switch",-46,72,0),Ac=Ki("Charging board",-76,-40,D),ma=Ki("5V module",26,79,D),s0=(t,e)=>()=>[{p:t[0],w:t[1],q:t[2],c:t[3]},{p:e[0],w:e[1],q:e[2]}];Xt("pulse",(t)=>{for(let[e,n,i]of[[8,16758062,0.4],[3.6,16773304,1]]){let s=z(t,new on(e,24,16),new ds({color:n,transparent:!0,opacity:i,depthTest:!1}));s.renderOrder=9+i,s.castShadow=s.receiveShadow=!1}});var Bd=[["hp",0,"1. Out of the batteries, on the red wire"],["fb",0,"2. Through the 5A fuse"],["ps",0,"3. Through the blue protection board"],["Lsb",0,"4. Through the switch, to row D of your board"],["Lip",1,"5. From row D to the 5V module"],["Lop",0,"6. As 5 volts to the ESP32"]],io=1.9,ws=3.4;Xt("cap2",(t)=>{let e=aa();e.rotation.x=-Ft/2,e.position.set(66,D+4.2,70),t.add(e)});var r0=(t)=>[...t,...Dc,"cells",...ze([...lo,...zd])],aM=[["holder","cells"],["fuse"],["bms"],["switch"],["charge"],["buck"]],lM=[350,190,-2,-26],Vc={gold:[-115.4,D+12,-46],spring:[-118,D+14,-26],mid:[-190.4,D+11,-26]},w2=[-58.1,D+5.5,56],cM=[-33.9,D+5.5,56],cr=(t)=>Xd("bms",kn,t),hM=(t,e)=>(n)=>{let[i,,s,,]=t[Math.max(0,Math.min(t.length-1,Math.floor((n-e)/_n)))];return[{p:i[0],w:26,q:"Red tip: "+i[1],c:"rd"},{p:s[0],w:26,q:"Black tip: "+s[1]}]},Rc=(t,e,n={})=>({hide:1,on:[...e,"dmm"],far:1,view:[206,182,-12,-112],lab:[],zoom:hM(t,n.lead||nn),...Ei(t.map((i)=>[i[0][0],i[2][0],i[4],i[5],ze(i[6]||[]),i[7],i[8]]),{plain:1,cap:[-66,D,-80],good:[-66,D,-92],...n})}),uM=[Vc.gold,"gold contact"],dM=[Vc.spring,"spring"],fM=[Vc.mid,"gold contact, other end"],Ue=Object.fromEntries(Object.keys(kn).map((t)=>[t,[cr(t),kn[t][0]]]));var Oc=[cM,"second tab"],va=[Xd("charge",Zi,"bat"),"BAT"],Wd=[Xd("charge",Zi,"gnd"),"GND"],so="00.0 to 03.0",ya="only a 1, or above 50",ro=[[uM,"holder, end with the red wire",Ue.bp,"blue board","00.6",!0,["hp","fb"],"Holder plus to B+, through the fuse",so],[dM,"holder, same end",Ue.bm,"blue board","00.4",!0,["hm"],"Holder minus to B-",so],[fM,"holder, outside, at the end without wires",Ue.mid,"blue board","00.5",!0,["mid"],"White wire to BM",so],[Ue.pp,"blue board",Oc,"switch, the tab for the cable to D3","00.5",!0,["ps"],"P+ through the switch, I pressed",so],[Ue.pp,"blue board",Oc,"switch, the tab for the cable to D3","1",!1,[],"The same, O pressed","only a 1"],[va,"charging board",Ue.pp,"blue board","00.4",!0,["cb"],"BAT to P+",so],[Wd,"charging board, beside BAT",Ue.pm,"blue board","00.4",!0,["cg"],"GND to P-",so],[Ue.bp,"blue board",Ue.bm,"blue board","1",!1,[],"B+ and B-, not connected",ya],[Ue.mid,"blue board",Ue.bm,"blue board","1",!1,[],"BM and B-, not connected",ya],[Ue.bp,"blue board",Ue.mid,"blue board","1",!1,[],"B+ and BM, not connected",ya],[Ue.pp,"blue board",Ue.pm,"blue board","1",!1,[],"P+ and P-, not connected",ya]],o0="3.0 to 4.2 V",kd="6.4 to 8.4 V",ga=[[Ue.mid,"blue board",Ue.bm,"blue board","3.80",!0,[],"Battery 1: BM and B-",o0],[Ue.bp,"blue board",Ue.mid,"blue board","3.80",!0,[],"Battery 2: B+ and BM",o0],[Ue.bp,"blue board",Ue.bm,"blue board","7.60",!0,[],"Both together: B+ and B-",kd],[Ue.pp,"blue board",Ue.pm,"blue board","7.60",!0,[],"After the blue board: P+ and P-",kd],[Oc,"switch, the tab for the cable to D3",Ue.pm,"blue board","7.60",!0,[],"After the switch, I pressed",kd],[Oc,"switch, the tab for the cable to D3",Ue.pm,"blue board","0.00",!0,[],"After the switch, O pressed","close to 0"]],Cc=[...Dc.filter((t)=>t!="buck"),...ze(lo)],a0=3.4,_a=(t,e)=>Math.floor((t-e)/_n),l0=(t)=>`<b>Batteries out</b>, then test this wire again. ${t} Is the wire good? Then a battery does not touch its contacts: push it down and turn it a little.<a class="fx" href="battery/#check-alone-1">Show me: test one battery alone</a>`,pM=(t,e)=>[[t,"g","ok"],["A minus in front","r","bad","First check your tips: red on the first name, black on the second. Are they right? Then a battery is the wrong way around. Take <b>both batteries out</b> now. The flat end goes to the spring."],["Something else","r","bad",e]];Tn(!1);$d(!1);var b0=Object.keys(Li).map((t)=>"w_"+t);function S0({b10:t,grow:e}){let n={};n.all={on:[...r0(t),"esp","drv","w_Lop","motL",...ze(iM),...t0,...ze(Fd),...Ec,"pwG",...ze(["Lp1","Lp2"]),"pulse"],far:1,view:lM,get lab(){return innerWidth<901?[["Batteries",-160,D+20,-70],["Fuse",-100,D,54],Ms,ma,["Lights",0,D+4,-98],["Motors",112,D+30,-80]]:[$i,eo,no,Ms,Ac,ma,Ki("Your board",16,34,0),...eM,...e0,["Power light",Di-24,D,-112]]},play:{d:ws+Bd.length*io+0.4,f:(S)=>{aM.forEach((at,ft)=>at.forEach((mt)=>ln(et[mt],46*(1-Wt(S,ft*0.35,ft*0.35+0.8)))));let k=Math.floor((S-ws)/io),j=Wt(S-ws-k*io,0.1,io-0.15),K=Bd[k];if(et.pulse.visible=!!K&&S>ws,K){let at=Li[K[0]].c.getPointAt(K[1]?1-j:j);et.pulse.position.set(at.x,at.y+1.4,at.z)}Tn(S>ws+2.6*io)}},say:(S)=>{let k=Bd[Math.floor((S-ws)/io)];return[[k&&S>ws?k[2]:S<ws?"All parts of your car":"This is the way of the power",-40,D,96]]}},n.holder={on:["holder","bms","w_mid","iron2"],far:1,view:[176,134,-26,-124],lab:[$i,no],zoom:s0([Vc.mid,34,"Gold contact"],[cr("mid"),20,"BM"]),...lr(["mid"],{step:4,cap:[-168,D,24]})},n.fuse={on:["holder","bms","fuse","glass",...ze(["mid","hp","fb"]),"iron2"],far:1,view:[176,146,-16,-118],lab:[$i,no],zoom:(S)=>S<2.8?[{p:[-82,D+7,28],w:74,q:"The glass fuse goes in, then the cap"}]:[{p:[-112,D+7,28],w:26,q:"End tab"},{p:[-102,D+9,34],w:26,q:"Side tab"}],...lr(["hp","fb"],{t0:2.8,title:"5A fuse in, cap on, turn it closed",cap:[-168,D,24],also0:(S)=>QS(S,0.4)})},n.bms={on:["holder","bms","fuse",...ze(["mid","hp","fb","hm"]),"iron2"],far:1,view:[176,146,-16,-118],lab:[$i,eo],zoom:(S)=>[{p:[cr("mid")[0]+6,cr("mid")[1],cr("mid")[2]+1],w:50,q:"B- black, BM white, B+ red"}],...lr(["hm"],{step:4,cap:[-168,D,24]})},n.switch={on:["holder","cells","bms","fuse","switch","press",...ze(["mid","hp","fb","hm","ps"]),"iron2"].filter((S)=>S!="cells"),far:1,view:[184,164,-8,-106],lab:[$i,eo,no,Ms],zoom:()=>[{p:[-46,D+12,56],w:44,q:"I = ON, O = OFF"}],...lr(["ps"],{step:3,cap:[-168,D,24],also:(S)=>{if(pa(S,3.4,4.2),S>5.2)pa(S,5.4,6.2,1);Tn(S>4.2&&S<6.2)}})},n.switch.play.d=7.2;let i=n.switch.say;n.switch.say=(S)=>S<3.2?i(S):[[S<5.3?"Press I: ON":"Press O: OFF. Leave it like this",-168,D,24]],n.charge={on:["holder","bms","fuse","switch","charge",...ze(lo),"iron2"],far:1,view:[184,172,-14,-106],lab:[$i,eo,Ms,Ac],zoom:s0([[va[0][0]-2,va[0][1],-56],26,"End without USB"],[[cr("pp")[0]-2,cr("pp")[1],-6],26,"P- and P+"]),...lr(["cb","cg"],{cap:[-168,D,24]})},n.charge.play.f=((S)=>(k)=>{Tn(!1),S(k)})(n.charge.play.f);let s={before:(S)=>Tn(_a(S,nn)==3)},r={to:Xi,from:vs,lead:a0,before:(S)=>{oo(et.cells.children[0],S,0.8),Tn(_a(S,a0)==4)}};n.testOhm={...Rc([ro[0],ro[1],ro[3],ro[7]],Cc,{before:(S)=>Tn(_a(S,nn)==2)}),hide:0},n.testVolt={...Rc([ga[0],ga[2],ga[3]],[...Cc,"cells"],{...r,before:(S)=>{oo(et.cells.children[0],S,0.8),Tn(!1)}}),hide:0},n.cables={on:[...t,...Dc,...ze([...lo,...zd]),"iron"],far:1,view:[262,196,-14,-74],lab:[$i,eo,no,Ac,Ki("Switch",-46,74,0),ma],zoom:()=>[{p:[-21.6,0,17],w:30,q:"Red in row D, black in row B",marks:[["D3",-1,Vt(3),0,Bt(4)],["B3",-1,Vt(3),0,Bt(2)],["D5",1,Vt(5),0,Bt(4)],["B5",1,Vt(5),0,Bt(2)]]}],...e(ys.power.map((S)=>({...S,id:"L"+S.id})),2.8,[-60,D,92])};let o=[[3,"1. Cut a jumper wire. Keep the half with the hole"],[5.4,"2. Take off 5 mm of plastic at both ends"],[7.6,"3. Push heat shrink on the red cable first"],[9.8,"4. Twist the 2 metal ends together"],[12,"5. Solder them"],[14.4,"6. Heat shrink over the joint, then warm it"],[99,"7. Later, in step 34: from below, on pin V5"]];n.cables.play.f=((S)=>(k)=>{Tn(!1),S(k)})(n.cables.play.f),n.plug={on:[...t,"buck",...ze(["Lip","Lim","PA"]),"pIns","pJ","pOff","pTw","pSol","pSl","snip","espT","ghost","iron2"],far:1,view:[176,186,40,-22],lab:[["5V module",24,D,78],["OUT+",53,D+2,62],["OUT- stays empty",60,D+2,50],["ESP32, still out of the board",Yd,D,76]],say:(S)=>[[o.find((k)=>S<k[0])[1],-12,D,108]],zoom:(S)=>S<3?[{p:[-24,Ln,ti],w:76,q:"Socket with a hole: keep. Pin: not needed"}]:S<5.4?[{p:[-4,Ln,ti],w:52,q:"5 mm of bare metal on both"}]:S<7.6?[{p:[20,Ln,ti],w:46,q:"Heat shrink goes on first"}]:S<12?[{p:[Ts,Ln,ti],w:32,q:S<9.8?"Twist them":"Solder them"}]:S<14.4?[{p:[14,Ln,ti],w:42,q:"No bare metal may be visible"}]:[{p:[ba+7,9,Sa+2],w:46,q:"First pin at the USB end",dir:[-0.9,0.3,-0.8],marks:[["V5",-0.4,ba,17,Sa]]}],play:{d:18.5,f:(S)=>{let k=(bt)=>et[bt].children[0],j=Ts-30*(1-Wt(S,7.8,9.2));k("pJ").position.x=j;let K=et.snip.children[0],at=0.24*(1-Wt(S,1.5,1.7));et.snip.visible=S>0.4&&S<2.3,K.position.set(Ts-27,Ln,ti+3+34*(1-Wt(S,0.5,1.3))+34*Wt(S,1.8,2.3)),K.children[0].rotation.y=-at,K.children[1].rotation.y=at,et.pOff.visible=S<3,k("pOff").position.set(Ts-30+10*Wt(S,1.7,2.8),Ln,ti+12*Wt(S,1.7,2.8));let ft=Wt(S,3.4,4.8),[mt,Ot]=et.pIns.children;et.pIns.visible=S<4.8,mt.position.x=Ts-9*ft,Ot.position.x=Ts-30+9*ft,et.pSl.visible=S>5.5;let it=k("pSl");it.position.x=S<12?-2+28*Wt(S,5.7,7.2):26-17*Wt(S,12.1,13.2);let ht=1-0.24*Wt(S,13.4,14.2);if(it.scale.set(1,ht,ht),et.pTw.visible=S>9.1,et.pSol.visible=S>11,!(S>9.9&&S<11.8&&xa([Ts,Ln+0.8,ti],(S-9.9)/1.9)))Ic();let gt=Wt(S,14.5,15.7);ln(et.espT,21*gt),et.ghost.visible=S>15.5,ln(et.ghost,21-24*(1-Wt(S,15.7,17.2)))}}},n.motor={on:["mbig","mbcap","mbred","mbblk","mbdot","mbglue","iron2"],far:1,view:[104,80,2],lab:[],say:(S)=>{let[k,j]=to,K=[["Tab 1, left",k[0]-13,k[1],k[2]-1],["Tab 2, right",j[0]+13,j[1],j[2]-1]],at=S<1.4?"Logo side up, black end to you":S<3?"1. Capacitor 104 on the clear strap":S<4.6?"2. Red wire in tab 1":S<6.2?"3. Black wire in tab 2":S<9.6?"4. Solder both tabs, 2 seconds each":"5. Hot glue on both tabs";return[...K,[at,0,D,32]]},play:{d:11,f:(S)=>{et.mbcap.visible=S>1.4,ln(et.mbcap,26*(1-Wt(S,1.5,2.6))),[["mbred",3],["mbblk",4.6]].forEach(([j,K])=>{let[at,ft]=et[j].children,mt=at.geometry.index.count;et[j].visible=S>K,at.geometry.setDrawRange(0,Math.floor(mt*Wt(S,K,K+1.2)/72)*72),ft.visible=S>K+0.1});let k=!1;if(to.forEach((j,K)=>{let at=6.3+K*1.6;if(et.mbdot.children[K].visible=S>at+0.8,S>at&&S<at+1.5)k=xa(j,(S-at)/1.5)}),!k)Ic();et.mbglue.visible=S>9.7}}},n.motors={on:[...t,"motU",...Qg.map((S)=>"w_"+S.id),"iron"],flip:1,far:1,view:[184,142,0,52],lab:nM,...e(Qg,2,[6,-4,40])},n.lamp={on:[...Vd.flatMap((S,k)=>[..."ARBH"].map((j)=>"p"+k+j)),"iron2"],far:1,view:[124,70,58],lab:[["2 white",ao(0.5),D,84],["2 red",ao(2.5),D,84],["2 yellow",ao(4.5),D,84]],say:(S)=>{let k=Math.floor((S-0.8)/1.3);return[[S<0.8?"6 lights, long leg on the left":k<6?`Light ${k+1}: 330 ohm on the long leg`:"Heat shrink over every bare leg",0,D,28]]},zoom:(S)=>{let k=Math.max(0,Math.min(5,Math.floor((S-0.8)/1.3)));return[{p:ha(ao(k),re),w:24,q:"Long leg and resistor"}]},play:{d:10.6,f:(S)=>{let k=!1;if(Vd.forEach((j,K)=>{let at=S-0.8-K*1.3,ft=(Ot)=>et["p"+K+Ot];if(ft("R").visible=at>0,ft("R").position.z=-24*(1-Wt(at,0,0.5)),ft("B").visible=at>0.9,at>0.5&&at<1.3)k=xa(ha(ao(K),re),(at-0.5)/0.8)||k;let mt=Wt(S,8.8+K*0.08,9.7+K*0.08);ft("H").visible=mt>0.01,ft("H").position.z=-14*(1-mt)}),!k)Ic()}}};let a=(S,k,j)=>{let K=[...S,...k.flatMap((ft)=>{let mt=ft[0]=="-",Ot=Li[mt?ft.slice(1):ft].c.getSpacedPoints(50);return mt?Ot.reverse():Ot}),...j],at=new Vo;return K.reduce((ft,mt)=>ft.distanceTo(mt)>0.05?(at.add(new Ho(ft,mt)),mt):ft),at},l=(S)=>Ea[S],c=(S)=>[ts(S),[l(S)-3,re,58],[l(S)-1.3,re,68.4],[l(S),re,74]].map((k)=>Ss(As(k))),h=(S)=>[[l(S),re,74],[l(S)+1.3,re,68.4],[l(S)+3,re,62],ui(S)].map((k)=>Ss(As(k))),d=-61,u=[{k:"white",n:"2 white lights",x:-38,from:["OUT+",98,8,31],to:["R1 = pin 13",d,-4,-24],L:{w2:[["-Vw5"],["Vws"]],w1:[["-Vw5","-Vwr"],["Vws2","Vws"]]},z:[0,1]},{k:"yl",n:"Left yellow light",x:-10,from:["R3 = pin 12",d,-4,-18],to:["R2 = GND",d,-4,-29],L:{yl:[["-Vol"],["Vlg"]]},z:[3,2]},{k:"yr",n:"Right yellow light",x:8,from:["R4 = pin 14",d,-4,-18],to:["R2 = GND",d,-4,-29],L:{yr:[["-Vor"],["Vg1","Vlg"]]},z:[4,2]},{k:"red",n:"2 red lights",x:38,from:["R5 = pin 27",d,-4,-18],to:["R2 = GND",d,-4,-29],L:{r1:[["-Vrs"],["Vg2","Vg1","Vlg"]],r2:[["-Vrs","-Vrr"],["Vg3","Vg2","Vg1","Vlg"]]},z:[5,2]}];for(let S of u)S.P=[...new Set(Object.values(S.L).flatMap((k)=>k[0]))].map((k)=>k.slice(1)),S.G=[...new Set(Object.values(S.L).flatMap((k)=>k[1]))],S.W=Object.entries(S.L).map(([k,[j,K]])=>[a([],j,c(k)),a(h(k),K,[])]);let m=4.8,_=Ta.map((S)=>S[0]),b=t.filter((S)=>!/^w_[frnv]\d/.test(S)),p=(S)=>({p:[Vt(3),-3,Bt(18)+1],w:26,q:`Hole R${S}, soldered to leg Q${S}`,marks:[["R"+S,0,Vt(S),-3,Bt(18)-3]]}),g=(S)=>({p:As([62,D+2,-34]),w:46,q:S}),w=(S,k)=>{let j=(K)=>{let at=Math.min(S.length-1,Math.floor(K/m));return k&&K>S.length*m?[null,0]:[S[at],K-at*m]};return{hide:1,on:[...b,"ubuck",...ze(["Uip","Uim",...Hd]),...y0,"dotP","dotG"],flip:1,far:1,view:[160,200,22,12],lab:[],zoom:(K)=>{let[at,ft]=j(K);if(!at)return[];let mt=at.z[ft<2.2?0:1];return[mt?p(mt):g("Power starts at OUT+")]},say:(K)=>{let[at,ft]=j(K);if(!at)return[["Power: OUT+, R3, R4, R5",40,8,58,"pwr"],["GND: R1 and R2",40,8,48,"gnd"],["All 6 lights have power and GND",12,20,-96]];return[["START: "+at.from[0],...at.from.slice(1),"pwr"],["END: "+at.to[0],...at.to.slice(1),"gnd"],[at.n,at.x,18,-85],ft<2?[`Power goes from ${at.from[0].split(" ")[0]} ${Object.keys(at.L).length>1?"to both lights":"to the light"}`,12,20,-97,"pwr"]:ft<2.5?[Object.keys(at.L).length>1?"Both lights are on":"The light is on",12,20,-97]:[`GND goes back to ${at.to[0].split(" ")[0]}`,12,20,-97,"gnd"]]},play:{d:S.length*m+(k?3:0),f:(K)=>{let[at,ft]=j(K);for(let mt of Hd){let Ot=et["w_"+mt],it=at?at.P.includes(mt)?"P":at.G.includes(mt)?"G":"":"all";Ot.visible=!!it,Ot.children[0].material=n0[it]||oM[mt]}et.w_Uip.visible=et.w_Uim.visible=!at;for(let mt of _)et["v"+mt+"G"].visible=at?mt in at.L&&ft>2:!0;for(let[mt,Ot,it]of[["dotP",0,0.1],["dotG",1,2.4]])et[mt].children.forEach((ht,gt)=>{let bt=at?.W[gt%(at.W.length||1)],Ct=(ft-it)/1.75*1.32-Math.floor(gt/(at?.W.length||1))*0.08;if(ht.visible=!!bt&&Math.floor(gt/at.W.length)<5&&Ct>0&&Ct<1,ht.visible){let zt=bt[Ot].getPointAt(Ct);ht.position.set(zt.x,zt.y-0.8,zt.z)}})}}}};n.back=w(u,!0),n.backs=Object.fromEntries(u.map((S)=>["b"+S.k,w([S])]));let T=(S)=>S.map(Ss),M=T([hr,[hr[0],re,-96],[Di+1.3,re,-106],[Di,re,-112]]),R=T([[Di,re,-112],[Di-1.3,re,-106],[Di-3,re,-100],Pc]),A=[a([],["hp","fb","-cb","-Lp1"],M),a(R,["Lp2","cg","-hm"],[])],f={hp:"P",fb:"P",cb:"P",Lp1:"P",Lp2:"G",cg:"G",hm:"G"},y=Object.fromEntries(Object.keys(f).map((S)=>[S,et["w_"+S].children[0].material])),P=(S,k)=>{for(let j in f)et["w_"+j].children[0].material=k?n0[f[j]]:y[j];["dotP","dotG"].forEach((j,K)=>et[j].children.forEach((at,ft)=>{let mt=(S-(K?1.6:0))/2.6*1.3-ft*0.06;if(at.visible=k&&ft<6&&mt>0&&mt<1,at.visible){let Ot=A[K].getPointAt(mt);at.position.set(Ot.x,Ot.y+0.8,Ot.z)}}))},U=["holder","fuse","bms","switch","charge",...ze(lo),...Ec,"pwG",...ze(["Lp1","Lp2"])],L=[190,210,-23,-108],X=[Ki("Battery holder",-150,-36,D+8),eo,no,Ms,["Charging board",-88,D,-40],["Power light",Di-25,D,-110]],F=(S,k,j)=>{et.cells.visible=S>k&&S<j+1.7,oo(et.cells.children[0],S<j?S:j+1.8-(S-j),S<j?k:j)},B=lr(["Lp1","Lp2"],{t0:3.4,step:2.6}),Y=[-12,D,-104];n.plight={on:[...U,"cells","dotP","dotG","iron2"],far:1,view:L,lab:X,zoom:(S)=>S<3.4?[{p:[hr[0],re,-89],w:32,q:"5k resistor on the long leg"}]:S<8.8?[{p:[-55,D+2,-56],w:46,q:"Red to BAT, black to GND"}]:[{p:[-46,D+12,56],w:44,q:"The switch is still on O = OFF"}],say:(S)=>[[S<3.4?"1. Solder the 5k resistor to the long leg":S<6?"2. Red wire: resistor to BAT":S<8.8?"3. Black wire: short leg to GND":S<10.8?"4. Put the batteries in":S<15.6?"The light is on, before the button":"Batteries out: the light goes off",...Y]].concat(S>10.8&&S<15.6?[["START: battery +",-150,D,-4,"pwr"],["END: battery -",-150,D,6,"gnd"]]:[]),play:{d:18,f:(S)=>{if(Tn(!1),B.play.f(S),ln(et.pwA,26*(1-Wt(S,0,0.8))),et.pwR.visible=S>0.9,et.pwR.position.z=Uc+24*(1-Wt(S,0.9,1.6)),et.pwB.visible=S>2.4,S>1.8&&S<3.2)xa([hr[0],re,Uc-51],(S-1.8)/1.4);et.pwH.visible=S>3.2,F(S,8.9,15.6);let k=S>10.8&&S<15.6;et.pwG.visible=k,P(S-10.8,k)}}};let st=[[-150,D+2,30],[-140,D+2,30]],G=[[va[0],Wd[0],"1",!0,[],"BAT and GND, not connected",ya],[...st,"1",!0,[],"Batteries in, switch on O","",1],[...st,"1",!0,[],"Batteries out again","",1]],ot={hide:1,on:[...U,"cells","dmm"],far:1,view:[206,206,-28,-112],lab:[],zoom:(S)=>{let k=_a(S,nn);return k<1?[{p:va[0],w:26,q:"Red tip: BAT",c:"rd"},{p:Wd[0],w:26,q:"Black tip: GND"}]:[{p:[Di,re,-112],w:34,q:k==1?"The light is on":"The light is off"}]},...Ei(G,{plain:1,cap:[-22,D,-106],good:[-22,D,-118],before:(S)=>{Tn(!1);let k=_a(S,nn),j=S-nn-_n;F(j,0,_n+0.1),et.pwG.visible=j>1.7&&j<_n+0.3}})};n.lamps={on:[...t,"buck",...ze(["Lip","Lim"]),...t0,...ze(Fd),"iron2"],far:1,view:[152,218,-22,8],lab:[...e0,["5V module",-14,D,67]],zoom:(S)=>S<1.6||S>3.2?[{p:[Vt(3),6,Bt(18)-2],w:34,q:"Row R, holes 1 to 5",dir:[0,0.8,-0.6],marks:[["1",0,Vt(1),1,Bt(18)-4.5],["5",0,Vt(5),1,Bt(18)-4.5]]}]:[{p:[30,D+2,60],w:46,q:"White lights: red cable to OUT+",marks:[["OUT+",0.5,...co]]}],...lr(Fd,{step:1.6,cap:[-28,D,48]})},n.full={on:[...r0(t),...Ec,"pwG",...ze(["Lp1","Lp2"]),"esp","drv","w_Lop","w_Lfree","press"],far:1,view:[262,196,-14,-74],lab:[$i,Ms,ma],zoom:(S)=>S<3?[{p:[Ji+3,4,Es+3],w:52,q:"From below, on pin V5",dir:[-1,0.28,-0.75],marks:[["V5",-0.5,Ji,9,Es]]}]:[{p:[Vt(21),8,Bt(9.5)],w:60,q:"PWMA side to the ESP32"}],say:(S)=>[[S<1.6?"1. The ESP32, 3V3 in Q15":S<3?"2. The 5V plug on pin V5":S<5.6?"3. The 2 drivers":S<7.8?"4. Batteries in":"5. Press I",-20,D,84]],play:{d:9.6,f:(S)=>{et.esp.position.y=26*(1-Wt(S,0.2,1.5));let k=Wt(S,1.7,2.6),j=et.w_Lop.children;et.w_Lfree.visible=S<1.7,et.w_Lop.visible=S>1.7,j[3].position.y=1.5-9*(1-k),et.drv.children.forEach((K,at)=>{let ft=3.1+at*1.2;K.visible=S>ft,ln(K,12.5+24*(1-Wt(S,ft,ft+1.1)))}),et.cells.visible=S>5.6,et.pwG.visible=S>7.6,oo(et.cells.children[0],S,5.7),pa(S,7.8,8.6),Tn(S>8.6)}}};let H=[["Lsb",0,"Battery power goes to row D"],[0,"cap","Motors pull hard: this capacitor helps"],["Lip",1,"The 5V module makes 5 volts"],["Lop",0,"Now 5 volts skip the board"],[0,"cap2","No 5V row, so this one is a spare"]],Z=2.6;n.one={hide:1,on:[...t,"esp","switch","buck",...ze([...zd,"Lop"]),"cap2","pulse"].filter((S)=>S!="w_Lpg"),far:1,view:[170,176,4,6],lab:[Ms,ma,["Spare",66,D,84]],zoom:(S)=>S<2*Z?[{p:[Vt(10),8,Bt(3)],w:34,q:"Stays: battery row, D10 and B10"}]:S<4*Z?[{p:[30,D+2,60],w:46,q:"5 volts leave here",marks:[["OUT+",0.5,...co]]}]:[{p:[66,D+4,66],w:44,q:"Old board: it sat on the 5V row"}],say:(S)=>[[H[Math.min(4,Math.floor(S/Z))].at(-1),2,D,40]],play:{d:5*Z,f:(S)=>{Tn(!0);let k=Math.min(4,Math.floor(S/Z)),j=Wt(S-k*Z,0.15,Z-0.5),K=H[k],at=S-k*Z;for(let ft of["cap","cap2"])ln(et[ft],K[1]==ft&&at<1.8?Math.abs(Math.sin(at/0.6*Ft))*7:0);if(et.pulse.visible=!!K[0],K[0]){let ft=Li[K[0]].c.getPointAt(K[1]?1-j:j);et.pulse.position.set(ft.x,ft.y+1.4,ft.z)}}}},n.load={on:[...Dc.filter((S)=>S!="buck"),"cells",...ze(lo),...Ec,"pwG",...ze(["Lp1","Lp2"]),"plug","chled","press"],far:1,view:[200,184,-16,-112],lab:[$i,Ac,Ms],zoom:()=>[{p:[-92,D+3,-56],w:46,q:"USB-C of the charging board"}],say:(S)=>[[S<1.8?"1. Switch on O = OFF":S<4?"2. Charger in the charging board":"Small light on this board: it charges",-168,D,24]],play:{d:5.4,f:(S)=>{oo(et.cells.children[0],9,0),pa(S,0.3,1.2,1),Tn(S<1.2);let k=Wt(S,2,3.4),j=et.plug.children[0];et.plug.visible=S>1.9,j.position.set(-97-26*(1-k),D+3.2+10*(1-k),-56),et.chled.visible=S>3.6}}};let Pt=["The <b>fuse</b> first: is a 5A fuse inside, and is the cap turned closed? Take the fuse out and measure it alone: 00.0 to 03.0 is good, only a 1 means it is blown. Fuse good? Then heat the red wires on both fuse tabs and on B+ again.","The black wire from the holder to <b>B-</b> has no contact. Heat both ends again.","The white wire to <b>BM</b> has no contact. Heat both ends again, only 2 seconds on the holder.","Is the switch on <b>I</b>? Then the red wire from <b>P+</b> to the first tab has no contact. Heat both ends again.","","The red wire from <b>BAT</b> to <b>P+</b> has no contact. Heat both ends again.","The black wire from <b>GND</b> to <b>P-</b> has no contact. Heat both ends again."],Mt=(S)=>({a:[S[0][1],S[1]],b:[S[2][1],S[3]],nm:S[7]}),nt=[l0("BM and B- have the white and the black wire."),l0("B+ and BM have the red wire with the fuse, and the white wire."),"Were the first 2 places good? Then press the tips harder on B+ and B-. If one of them was wrong, fix that one first.","Are the first 3 places good? Then the blue board is <b>asleep</b>. That is normal. Plug the charger into the charging board for 10 seconds, pull it out, and measure again.","Is the switch really on <b>I</b>? Then heat the red wire from P+ to the switch again, with the <b>batteries out</b>.","Press <b>O</b> again. Still a voltage? The 2 tabs of the switch are joined, or your cable is on the wrong tab. Take the <b>batteries out</b> first."],pt=[{k:"pw",all:1,at:"testOhm",n:"All wires and the fuse, no batteries",g:"Test the power parts",sc:Rc(ro,Cc,s),set:"Batteries <b>out</b>, charger out, no ESP32, no drivers. Dial on <b>200 Ω</b>. Touch the 2 tips together first: about 00.4.",end:'<div class="box ok"><b>The fuse and all wires are good</b>Now go to the next step. There you put the batteries in.</div>',items:ro.map((S,k)=>({...Mt(S),more:k==3?"Press <b>I</b> on the switch.":k==4?"Now press <b>O</b>. Leave it on O after this test.":"",q:k==4?[["Only a 1","g","ok"],["A number","r","bad","Is the switch really on <b>O</b>? Then its 2 tabs are joined. Look for solder or a loose strand between them."]]:k<7?Ai(Pt[k]):Zr(`<b>${S[0][1]}</b> and <b>${S[2][1]}</b> are joined. Do <b>not</b> put in the batteries. Look for solder or a loose strand between them on the blue board, and send me a photo.`)}))},{k:"pv",all:1,at:"testVolt",n:"The batteries, step by step",g:"Test the power parts",sc:Rc(ga,[...Cc,"cells"],r),set:"Switch on <b>O</b>. Turn the dial to <b>20 DCV</b> first. Then put both batteries in, opposite ways: the flat end goes to the spring. The 2 tips must never touch each other now.",end:'<div class="box ok"><b>Your batteries, fuse and switch are good</b>Press <b>O</b> and take <b>both batteries out</b> now. Then go to the next step.</div>',items:ga.map((S,k)=>({...Mt(S),more:k==4?"Press <b>I</b> on the switch.":k==5?"Now press <b>O</b>.":"",q:k==5?[["Close to 0","g","ok"],["6 volts or more","r","bad",nt[5]]]:pM(k<2?"3.0 to 4.2":"6.4 to 8.4",nt[k])}))}];return pt.push({k:"plt",at:"plight",all:1,n:"The power light",g:"Test the power light",sc:ot,set:"Batteries <b>out</b>, charger out, switch on <b>O</b>. Dial on <b>200 Ω</b>.",end:'<div class="box ok"><b>The power light works</b>From now on: light on = the batteries have contact. Light off = no power, look at the batteries first.</div>',items:[{nm:"BAT and GND, not joined",a:["BAT","charging board"],b:["GND","charging board, beside BAT"],q:Zr("<b>No batteries.</b> BAT and GND are joined. Look for solder or a loose strand between your 2 new wires.")},{nm:"Batteries in: light on",a:["O","the switch stays off"],b:["On","the light, not very bright"],lab:["Switch","Good"],more:"Put <b>both batteries</b> in, opposite ways. The flat end goes to the spring.",ask:"Is the power light on?",q:[["Yes, it is on","g","ok"],["It is very weak","","ok"],["No, it is off","r","bad","<b>1.</b> Push both batteries down and turn them a little.<br><b>2.</b> Still off? The blue board can be asleep: plug the charger in for 10 seconds, then pull it out.<br><b>3.</b> Still off? Batteries <b>out</b>. Then the 2 legs of the light are swapped: the <b>long</b> leg with the resistor goes to <b>BAT</b>. This does not break the light."],["Something gets hot","r","bad","Take <b>both batteries out</b> now. BAT and GND are joined somewhere. Do the first test of this list again."]]},{nm:"Batteries out: light off",a:["Out","both batteries"],b:["Off","the light"],lab:["Batteries","Good"],more:"Take <b>both batteries out</b> again. You need them out for the next step.",ask:"Is the light off now?",q:[["Yes, it is off","g","ok"],["No, still on","r","bad","Is the charger or a USB cable still in? Pull it out."]]}]}),{S:n,LISTS:pt}}var Wc={},D0=[],mM=lt(328966,0.9),L0=(t,e)=>{let n=new ge;e(n,(i,s,r,o,a)=>D0.push([i,s,new I(r,o,a),t])),Wc[t]=n},sf=(t,e,n,i)=>{let s=new ge;s.position.set(n,0,i);for(let r=0;r<e;r++){let o=(r+0.5)*2.54;z(s,vt(2.44,2.5,8.5),an,o,1.25,0),z(s,vt(1.1,1.1,0.2),mM,o,1.25,4.2),z(s,vt(0.5,0.3,3.2),tn,o,1.25,-5.8)}return t.add(s),s};L0("whole",(t,e)=>{let n=oa();n.position.set(78,10,-22),t.add(n),e("ESP32, 38 pins",n,0,6,-19);for(let r of[0,1]){let o=xc();if(o.position.set(-90+r*27,10,-22),t.add(o),r)e("2 motor drivers",o,-13,6,-15)}let i=aa();i.rotation.x=-Ft/2,i.position.set(44,5,76),t.add(i),e("1 capacitor, 330uF",i,0,0,18);let s=sf(t,40,-104,56);sf(t,40,-104,74),e("2 socket strips, 40 holes",s,50,4,-12)});var N0=[[15,-58,52],[15,-14,52],[8,30,52],[8,-58,78],[8,-28,78],[8,2,78]],M0=[-52,-11.36,29.28,-52,-29.14,-6.280000000000001];L0("cut",(t,e)=>N0.forEach(([n,i,s])=>e(n+" holes",sf(t,n,i,s),n*1.27,4,9)));var gM=(t)=>"w_"+t.id,Cs=(t,e=()=>!0)=>Dn[t].filter(e).map(gM),Xc=(t)=>t.bare,qc=(t)=>t.top;var _M=["board","ruler"],U0=[..._M,"sockEsp"],O0=[...U0,"sockDrv"],uf=[...O0,"joints"],F0=[...uf,...Cs("gnd",Xc),...Cs("bat",Xc)],B0=[...F0,...Cs("v33")],k0=[...B0,...Cs("gnd",qc),...Cs("bat",qc)],es=[...k0,"cap","capDots"],z0=[...es,...Cs("front")],G0=[...z0,...Cs("rear")],pr=[...G0,"rsense","senseDots",...Cs("sense")],Da=[96,84,2],ur=[96,88,2],df=[...Kr,..._c],xM=(t,e)=>df.findIndex((n)=>n[0]==t&&n[1]==e),H0=[[1,Qn],[qi,Qn],[1,ci],[qi,ci],...Pi.flatMap((t)=>Ci.flatMap((e)=>[[e,t],[e,t-7]]))].map((t)=>xM(...t)),vM=df.map((t,e)=>e).filter((t)=>!H0.includes(t)),rf=[...H0.map((t,e)=>[t,0.3+e*0.45,0.45]),...vM.map((t,e)=>[t,5.9+e*0.16,0.16])],Ca=rf.at(-1)[1]+0.5,yM={d:Ca+0.6,f:(t)=>{let e=rf[0],n=ai("joints");for(let r of rf)if(n[r[0]].visible=t>r[1]+r[2]*0.5,t>=r[1]-0.05)e=r;et.iron.visible=t<Ca;let i=n[e[0]].position,s=e[2]>0.3;md(i.x,i.z,(1-Wt(t,0,0.3))*25+(s?Math.max(0,Math.cos((t-e[1])/e[2]*Ft*2))*3:0)+Wt(t,Ca-0.3,Ca)*25)}},Pa=(t)=>t&&t.replace(/^(ESP32 )?G(\d+)$/,"$1pin $2"),bM={GND:"GND",BAT:"battery","3V3":"3.3V"},dr=(t,e=2,n=[0,-8,Bt(10)])=>({play:{d:t.length*e+0.5,f:(i)=>{let s=null;if(t.forEach((r,o)=>{let a=o*e,l=et["w_"+r.id],[c,h,d,...u]=l.children,m=c.geometry.index.count,_="to"in r,b=r.top?0.55:0.62;l.visible=i>a,c.geometry.setDrawRange(0,Math.floor(m*Wt(i,a+0.25,a+e*b)/60)*60);let p=_?[[h,0.66]]:r.top?[[h,0.58],[d,0.76]]:[[h,0.02],[d,0.64]];if(h.visible=i>a+e*p[0][1]+0.1,d.visible=_||i>a+e*p[1][1]+0.1,u.forEach((g,w)=>{g.visible=_||i>a+e*(0.7+0.25*w/Math.max(1,u.length))}),!r.top){for(let[g,w]of p)if(i>a+e*w&&i<a+e*(w+0.22))s=g.position}}),et.iron.visible=!!s,s)md(s.x,s.z,0,-3)}},say:(i)=>{let s=Math.min(t.length-1,Math.floor(i/e)),r=t[s];return i>=t.length*e+0.3?[]:[[`${s+1} of ${t.length}: `+("to"in r?r.h&&r.h!=r.to?`${r.n}, in ${r.h}, then to ${r.to}`:`${r.n}, ${r.to}`:`${bM[r.net]||Pa(r.net)}, hole ${r.a} to ${r.bend||r.b}`),...n]]}}),Ge=[{on:pr,flip:1,view:ur,lab:[["ESP32 pins",Vt(3),-8,Bt(17)],["ESP32 pins",Vt(3),-8,Bt(7)],["Driver 1",Vt(21.4),-8,Bt(15.4)],["Driver 2",Vt(21.4),-8,Bt(6)]]},{on:["board"],loose:"whole",z:-22,view:[240,150,18],lab:[["Your black board",0,4,-31]],play:{d:2.4,f:(t)=>Wc.whole.children.forEach((e,n)=>{e.userData.y??=e.position.y,ln(e,e.userData.y+(1-Wt(t,n*0.2,n*0.2+0.7))*45)})}},{on:[],loose:"cut",view:[140,78,62],play:{d:3.6,f:(t)=>Wc.cut.children.forEach((e,n)=>{let i=0.5+n*0.45;e.position.x=M0[n]+(N0[n][1]-M0[n])*Wt(t,i,i+0.6)})}},{on:[...U0,"esp","tEsp"],view:[116,92,2,-8],lab:[["USB end hangs over the edge",Vt(-2.6),24,Bt(12)],["Row Q, 1 to 15",Vt(9),16,Bt(19.6)],["Row G, 1 to 15",Vt(9),8,Bt(4.6)]],play:{d:4.2,f:(t)=>{let e=23*(1-Wt(t,1.9,3.7));et.esp.position.y=e,ln(et.sockEsp,e-11*(1-Wt(t,0.4,1.5))),et.tEsp.visible=t<3.5}}},{on:[...O0,"esp","drv","tDrv"],view:[116,92,2,-8],lab:[["Driver 1, front wheels",Vt(21),18,Bt(20)],["Driver 2, rear wheels",Vt(21),14,Bt(-0.2)]],play:{d:5.4,f:(t)=>[0,1].forEach((e)=>{let n=e*2.3,i=22*(1-Wt(t,n+1.2,n+2.5));ln(ai("drv")[e],12.5+i),ln(ai("sockDrv")[e],i-11*(1-Wt(t,n+0.2,n+1))),ai("tDrv")[e].visible=t<n+2.4,ai("drv")[e].visible=ai("sockDrv")[e].visible=!e||t>1.9})}},{on:[...uf,"iron"],flip:1,hot:["joints"],view:ur,say:(t)=>[[t<5.8?"First: the 2 ends of every piece":t<Ca?"Then only the glowing legs":df.length+" legs done",0,-9,Bt(12)]],play:yM},null,{on:[...F0,"iron"],flip:1,view:ur,...dr([...Dn.gnd.filter(Xc),...Dn.bat.filter(Xc)],2.8)},{on:[...B0,"iron"],flip:1,view:ur,...dr(Dn.v33,2.2)},{on:[...k0,"iron"],view:Da,...dr([...Dn.gnd.filter(qc),...Dn.bat.filter(qc)],2.8,[Vt(8),14,Bt(12)])},{on:[...es,"tCap"],view:Da,lab:[["Long leg, D10",Vt(5.6),6,Bt(5.6)],["Stripe side, B10",Vt(5.4),6,Bt(1)]],play:{d:2.6,f:(t)=>{let e=ai("cap")[0];ln(e,24*(1-Wt(t,0.8,2.1))),e.rotation.y=-Ft*0.9*(1-Wt(t,0.1,1.1)),et.tCap.visible=t<2,et.capDots.visible=t>2.3}}},null,null,{on:[...z0,"iron"],flip:1,view:ur,...dr(Dn.front,2.4,[Vt(8),-8,Bt(9.4)])},{on:[...G0,"iron"],flip:1,view:ur,...dr(Dn.rear,2.4,[Vt(8),-8,Bt(9.4)])},{on:[...pr,"iron"],view:Da,lab:[["33k: D1 and C1",Vt(5.2),10,Bt(5.4)],["5k: C1 and B1",Vt(5),6,Bt(0.6)]],zoom:()=>[{p:[Vt(1),5,Bt(3)],w:30,q:"33k at the back, 5k in front"}],play:{d:3.2,f:(t)=>{et.iron.visible=!1,ai("rsense").forEach((e,n)=>{let i=n*1.4+0.2;e.visible=t>i,ln(e,26*(1-Wt(t,i+0.1,i+1.2)))})}}},null,null,null,null,null,null],ff=[Ti(0.95,1,0.12),Ti(-0.95,1,0.12)],of=([t,e])=>Math.hypot(t[0]-e[0],t[2]-e[2])<4,pf=[146,100,5,-22],mr=(t,e,n=nn)=>Math.max(0,Math.min(e-1,Math.floor((t-n)/_n))),Ua=(t,e,{ok:n,to:i=vs,extra:s,lead:r=nn,view:o=pf,lab:a=[],...l}={})=>{let c=t.map((d)=>[d[8]||Ve(d[0]),Ve(d[2])]),h=t.map((d,u)=>[...c[u],d[5]||(n?"00.4":"1"),n??!0,d[4]||[],d[6]||(n?`${d[0]} to ${d[2]}`:`${d[0]} and ${d[2]}, not connected`),d[7]]);return{on:[...e,"dmm","blob"],flip:1,far:1,view:o,lab:a,zoom:(d)=>{let u=mr(d,t.length,r),[m,_]=c[u],[b,,p]=t[u];return of(c[u])?[{p:m.map((g,w)=>(g+_[w])/2),w:24,q:`Red ${b}, black ${p}`,marks:Math.abs(m[0]-_[0])<1?[]:[[b,-1,...m],[p,1,..._]]}]:[{p:m,w:15,q:`Red tip: ${b}`,c:"rd"},{p:_,w:15,q:`Black tip: ${p}`}]},...Ei(h,{plain:1,to:i,lead:r,sg:-1,spot:[-68,22,-12],scale:0.54,size:0.9,halo:0.6,lean:ff,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-46,19,-10],[-46,19,-18]],before:(d)=>{let u=mr(d,t.length,r),[m,_]=c[u],b=et.blob.children[0];et.blob.visible=bd()&&n===!1&&of([m,_]),b.position.set((m[0]+_[0])/2,-2.9,(m[2]+_[2])/2),b.rotation.y=Math.abs(m[0]-_[0])>1?Ft/2:0,s?.(d)},...l})}},V0={legs:[6,uf],lines:[11,es],wires:[16,pr]},W0="Nothing is plugged in: no ESP32, no drivers, no cable, no batteries. Turn the board over, front to back, so 1 stays on the left. Dial on <b>200 Ω</b>. Tips together first: about 00.4.",vn=[];for(let t of Cd){let[e,n]=V0[t.at];vn.push({k:t.k,n:t.n,g:t.ok?Dg:Lg,step:e,sc:{hide:1,...Ua(t.p,n,{ok:!!t.ok})},set:W0+(t.ok?"":" Wait until the number stops."),items:t.p.map(([i,s,r,o])=>({a:[i,Pa(s)],b:[r,Pa(o)],q:t.ok?Ai(`Press the tips harder on bare solder. Still a 1? A joint between <b>${i}</b> and <b>${r}</b> has no contact. Look at the glowing wires in the picture. Heat their joints again and add a little solder.`):Zr(of([Ve(i),Ve(r)])?`<b>${i}</b> and <b>${r}</b> are joined, but they must be apart. Look for solder or a thin loose strand between them. Clean the iron tip, add flux and pull the tip through the gap. Test again before you go on.`:`The ${Pa(s)} and the ${Pa(o)} are joined. Do <b>not</b> put in the batteries or the ESP32. Wait 5 seconds and read again, because the capacitor can move the number first. Still below 50? Send me a photo of this side.`)}))})}var af=Vt(10),lf=(Bt(4)+Bt(2))/2,w0="<b>No batteries, no power.</b> It is the wrong way round. Heat its 2 joints underneath and pull it out. Turn it around: the leg on the <b>stripe</b> side goes in <b>B10</b>, the other leg in <b>D10</b>. Did it already get battery power this way? Then take a new one.";vn.push({k:"capway",n:"The capacitor: which way round",g:"Test the capacitor",step:10,sc:{hide:1,on:[...es,"tCap"],view:Da,lab:[],zoom:(t)=>mr(t,2)?[{p:[af,1,lf],w:22,q:"Stripe leg B10, other leg D10"}]:[{p:[af,20,lf+3],w:22,q:"The light stripe is minus"}],say:(t)=>mr(t,2)?[["Long leg, D10",Vt(5.6),6,Bt(5.6)],["Stripe side, B10",Vt(5.4),6,Bt(1)]]:[["Stripe to row B, the front edge",Vt(8),34,Bt(2)]],play:{d:nn+2*_n+0.2,lead:nn,list:[],f:(t)=>{let e=ai("cap")[0],n=t-nn-_n;ln(e,14*(1-Wt(n,0.3,1.3))),e.rotation.y=-Ft*0.95*(1-Wt(t,0.5,2.2)),et.tCap.visible=n>0&&n<1.3,et.capDots.visible=n>1.4}}},set:"No batteries, no USB cable. Letters up, 1 on the left. You only look, no multimeter yet.",items:[{nm:"The stripe",a:["Stripe","light, with minus signs, from top to bottom"],b:["Row B","side of the board edge, where A is"],lab:["Look for","It must be at"],ask:"Where is the stripe on your capacitor?",q:[["At row B, the board edge","g","ok"],["At row D, the ESP32 side","r","bad",w0],["I see no stripe","","bad","Look at it from all sides, it can face the drivers. The stripe is light and has minus signs. Still nothing? <b>No batteries.</b> Send me a photo."]]},{nm:"The 2 holes",a:["D10","leg without the stripe, battery +"],b:["B10","leg on the stripe side, GND"],lab:["Plus leg","Minus leg"],ask:"Are the 2 legs in D10 and B10?",q:[["Yes","g","ok"],["The other way round","r","bad",w0],["Another hole","","bad","Any hole of <b>row D, 1 to 10</b> is good for the plus leg, and any hole of <b>row B, 1 to 16</b> for the stripe leg, if it is soldered to the bare wire there. Another row? Move that leg."]]}]});var T0=(t,e,n,i)=>(s)=>{let r=t+(e-t)*Math.min(1,Math.max(0,s-0.85)/n)**1.4;return s<0.85||r>=e?"1":(r<0?"-":"")+Math.abs(r).toFixed(i).padStart(4,"0")},sn=[Ve("D10"),Ve("B10")];vn.push({k:"cap",n:"The capacitor: measure it",g:"Test the capacitor",step:10,sc:{hide:1,on:[...es,"dmm","blob"],flip:1,far:1,view:pf,lab:[],zoom:(t)=>{let e=mr(t,5),[n,i]=[[sn[0],Ve("D1")],[sn[1],Ve("B1")],sn,sn,[sn[1],sn[0]]][e],s=[["D10","D1"],["B10","B1"],["D10","B10"],["D10","B10"],["B10","D10"]][e];return[{p:n,w:15,q:`Red tip: ${s[0]}`,c:"rd"},{p:i,w:15,q:`Black tip: ${s[1]}`}]},...Ei([[sn[0],Ve("D1"),"00.4",!0,["w_p1"],"Plus leg and battery row","00.0 to 03.0"],[sn[1],Ve("B1"),"00.4",!0,["w_g1"],"Stripe leg and GND row","00.0 to 03.0"],[...sn,"1",!0,[],"The 2 legs, not joined","only a 1"],[...sn,T0(0.4,20,1.5,2),!0,[],"Dial on 20k: it fills up","the number climbs, then a 1",0,12],[sn[1],sn[0],T0(-9,20,1.5,2),!0,[],"Tips swapped: it moves again","the number moves, then a 1",0,12]],{plain:1,sg:-1,spot:[-68,22,-12],scale:0.54,size:0.9,halo:0.6,lean:ff,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-46,19,-10],[-46,19,-18]],before:()=>{et.blob.visible=!1}})},set:W0,end:'<div class="box ok"><b>The capacitor is right</b>The stripe is on GND, both legs have contact, nothing is joined, and it fills up. You can go on.</div>',items:[{nm:"Plus leg to battery row",a:["D10","the end of the leg itself"],b:["D1","battery row"],q:Ai("The plus leg has no contact. Heat D10 again for 2 seconds and add a little solder, until it flows onto the leg <b>and</b> the bare wire.")},{nm:"Stripe leg to GND row",a:["B10","the end of the leg itself"],b:["B1","GND row"],q:Ai("The stripe leg has no contact. Heat B10 again for 2 seconds and add a little solder, until it flows onto the leg <b>and</b> the bare wire.")},{nm:"The 2 legs are not joined",a:["D10","plus leg"],b:["B10","stripe leg"],more:"Dial on <b>200 Ω</b>. It is right when nothing moves: here the capacitor fills up too fast to see.",q:[["Only a 1","g","ok"],["It stays at a number below 50","r","bad","<b>No batteries.</b> Battery and GND are joined. Look for solder between row B and row D, also at C10. Clean it with flux and a clean iron tip. Still the same with clean joints? The capacitor is broken: take a new one."]]},{nm:"It fills up",a:["D10","plus leg"],b:["B10","stripe leg"],more:"Turn the dial to <b>20k</b> in the Ω part. Look at the screen first, then touch both legs and hold.",ask:"What does the number do?",q:[["It climbs, then only a 1","g","ok"],["A 1 at once","","ok"],["It stops at a number and stays","r","bad","Hold it for 30 seconds. Still no 1? If the 2 resistors are not on the board yet, the capacitor leaks: take a new one."]]},{nm:"Swap the tips",a:["B10","stripe leg"],b:["D10","plus leg"],more:"Dial stays on <b>20k</b>. Now red and black change places. Look at the screen in the <b>first second</b>. Every time you swap, it must move again. This is safe for the capacitor.",ask:"Does the number move, before the 1?",q:[["Yes, it moves","g","ok"],["No, always a 1 at once","r","bad","Is the dial really on <b>20k</b>? Press both tips hard on the leg ends, and swap 2 more times. Still no movement? Were the first 2 places of this list good (00.0 to 03.0)? Then the capacitor does not work: take a new one. Were they not good? Then heat that leg again."]]}]});var E0=(t,e,n)=>`<span style="display:block;background:var(--panel);border-top:5px solid ${e?"var(--green)":"#ff8b9b"};padding:10px"><svg viewBox="0 0 120 74" style="width:100%;display:block" aria-hidden="true"><rect y="46" width="120" height="16" fill="#23262e"/><rect x="26" y="42" width="68" height="5" fill="#d9d9e2"/><rect x="54" y="${e?8:4}" width="12" height="66" fill="#a9adb8"/>${n}</svg><span style="display:block;font-size:14px;line-height:1.35;margin-top:6px"><b style="color:${e?"var(--green)":"#ff8b9b"}">${e?"Strong":"Weak"}</b><br>${t}</span></span>`,SM=`<span style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px">${E0("Like a small hill. It lies flat on the ring, and closes all around the leg.",1,'<path d="M26 43Q50 38 53 14H67Q70 38 94 43Z" fill="#c9ccd6"/><path d="M36 40Q52 34 55 18" stroke="#fff" stroke-width="3" fill="none"/>')}${E0("Like a ball on the leg. It does not hold the ring, or you see a dark gap.",0,'<circle cx="60" cy="24" r="16" fill="#8e929e"/><path d="M40 41H80" stroke="#0d0821" stroke-width="4"/>')}</span>`,A0=(t)=>Ai(`The push opened the joint. Heat <b>${t}</b> for 2 seconds, add a little solder, and hold the capacitor still for 5 seconds while it cools.`);vn.push({k:"capfirm",n:"Strong joints: push it",g:"Test the capacitor",step:10,sc:{hide:1,on:es,view:Da,lab:[["Push gently",Vt(5.2),16,Bt(3)]],zoom:()=>[{p:[af,5,lf+2],w:26,q:"It must not wobble"}],play:{d:nn+_n+0.2,lead:nn,list:[],f:(t)=>{let e=ai("cap")[0],n=Math.max(0,t-0.8);e.rotation.z=Math.sin(n*5)*0.035*Math.exp(-(n%1.6*1.2))}}},set:"No batteries, no USB cable. Letters up. Push the capacitor softly with one finger, left and right. Do not pull hard: the legs are thin.",items:[{nm:"Push it gently",a:["Push","softly, with one finger"],b:["Firm","it stands still"],lab:["Do","Good"],ask:"Does it stand still?",q:[["Yes, it is firm","g","ok"],["It wobbles","r","bad","Press the capacitor down onto the board. Turn the board over and heat one leg for 2 seconds, let it cool, then the other leg. A little space under the capacitor is no problem when the 2 joints are good. A drop of <b>hot glue</b> on its side also keeps it still."]]}]});vn.push({k:"capjoin",n:"Strong joints: look and measure",g:"Test the capacitor",step:10,sc:{hide:1,on:[...es,"dmm","blob"],flip:1,far:1,view:pf,lab:[],zoom:(t)=>[[{p:sn[0],w:13,q:"D10: like a small hill"},{p:sn[1],w:13,q:"B10: like a small hill"}],[{p:sn[0],w:15,q:"Red tip: D10",c:"rd"},{p:Ve("D1"),w:15,q:"Black tip: D1"}],[{p:sn[1],w:15,q:"Red tip: B10",c:"rd"},{p:Ve("B1"),w:15,q:"Black tip: B1"}]][mr(t,3)],...Ei([[[-26,0,-44],[-18,0,-50],"1",!0,["w_p1","w_g1"],"Look at D10 and B10","",1],[sn[0],Ve("D1"),"00.4",!0,["w_p1"],"Plus leg, after the push","00.0 to 03.0"],[sn[1],Ve("B1"),"00.4",!0,["w_g1"],"Stripe leg, after the push","00.0 to 03.0"]],{plain:1,sg:-1,spot:[-68,22,-12],scale:0.54,size:0.9,halo:0.6,lean:ff,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-46,19,-10],[-46,19,-18]],before:()=>{et.blob.visible=!1}})},set:"Nothing is plugged in. Turn the board over, front to back, so 1 stays on the left.",end:'<div class="box ok"><b>The capacitor is strong</b>It stands still, both joints hold the ring and the leg, and the numbers are still good after the push.</div>',items:[{nm:"Look at the 2 joints",more:SM,a:["D10","plus leg"],b:["B10","stripe leg"],lab:["Joint 1","Joint 2"],ask:"What do your 2 joints look like?",q:[["Both like a small hill","g","ok"],["One is a ball, or has a gap","r","bad","Put a little flux on it. Hold the iron on the <b>ring and the leg</b> together for 2 seconds, then touch it with a little solder until it flows flat. Take the iron away and do not move anything for 5 seconds."]]},{nm:"Plus leg, after the push",a:["D10","the end of the leg itself"],b:["D1","battery row"],more:"Dial on <b>200 Ω</b>. Push the capacitor once more, then measure.",q:A0("D10")},{nm:"Stripe leg, after the push",a:["B10","the end of the leg itself"],b:["B1","GND row"],q:A0("B10")}]});vn.push({k:"pol",all:1,n:"Red and black are not swapped",g:"Before the batteries",step:17,sc:{hide:1,...Ua([["P-","blue board","B10","stripe leg",["w_Upg"],"00.4","P- of the blue board and the stripe leg","00.0 to 03.0",wa.pg],["Switch","tab with the cable to D3","D10","plus leg",["w_Usb"],"00.4","Switch tab and the plus leg","00.0 to 03.0",wa.sb],["P-","blue board","D10","plus leg",[],"1","P- and the plus leg, not connected","only a 1, or above 50",wa.pg]],[...pr,...Jd],{view:Kd,lab:Qd.slice(1),extra:m0,...jd})},set:"Batteries <b>out</b>, no USB cable, no ESP32, no drivers. Dial on <b>200 Ω</b>. The red tip goes to the <b>other end</b> of the cable, away from this board.",end:'<div class="box ok"><b>Plus and minus are right</b>The batteries cannot reach the capacitor the wrong way round.</div>',items:[{nm:"P- to the stripe leg",a:["P-","blue protection board"],b:["B10","stripe leg of the capacitor"],q:Ai("The black cable from P- has no contact, or it is not in row <b>B</b>. It must go in <b>B3</b>.")},{nm:"Switch to the plus leg",a:["Switch","the tab with the cable to D3"],b:["D10","plus leg of the capacitor"],q:Ai("The red cable from the switch has no contact, or it is not in row <b>D</b>. It must go in <b>D3</b>.")},{nm:"P- away from the plus leg",a:["P-","blue protection board"],b:["D10","plus leg of the capacitor"],q:Zr("<b>No batteries.</b> Black and red are swapped or joined. Black belongs in <b>B3</b>, red in <b>D3</b>. With batteries the capacitor could burst.")}]});var uo=(t)=>(t-3.5)*2.54,R0=(t,e)=>[t?7.62:-7.62,13.6,uo(e)],MM=[["VM",1,7,"VCC",1,6],["VCC",1,6,"GND",1,5],["VM",1,7,"GND",1,5],["GND",0,0,"GND",1,0],["GND",0,0,"GND",1,5]];var wM=["Driver 1","Driver 2"],C0=(t,e,n)=>t=="VM"?"corner pin, beside VCC":t=="VCC"?"between VM and GND":n==5?"beside VCC":e?"corner, beside BO1":"corner, beside PWMB",P0=wM.flatMap((t)=>MM.map((e)=>[t,...e]));vn.push({k:"drv",n:"Each red driver alone",g:"Test the old drivers",step:1,sc:{hide:1,on:["drvSolo","dmm"],view:[96,62,2,-20],lab:[["PWMA side",-15,16,0],["VM",14,15,uo(7)],["VCC",15,15,uo(6)],["GND",15,15,uo(5)],["GND",14,15,uo(0)],["GND",-14,15,uo(0)]],...Ei(P0.map(([t,e,n,i,s,r,o])=>[R0(n,i),R0(r,o),e==s?"00.4":"1",e==s,[],`${t}: ${e} and ${s}`]),{plain:1,spot:[-58,-9,8],scale:0.54,size:0.6,halo:0.5,cap:[2,0,22],good:[2,0,28],rest:[[-32,-6,14],[-32,-6,24]]})},set:"The drivers were in the old board when the ESP32 broke. Take them <b>out</b> and lay one on the table. Dial on <b>200 Ω</b>. Touch the silver points on top. The names are printed underneath.",end:'<div class="box ok"><b>Both drivers are good</b>Write 1 and 2 on them, and go on.</div>',items:P0.map(([t,e,n,i,s,r,o])=>({nm:`${t}: ${e} and ${s}`+(e==s?o?", beside VCC":", 2 corners":""),a:[e,`${t}, ${C0(e,n,i)}`],b:[s,`${t}, ${C0(s,r,o)}`],q:e==s?Ai(`These GND pins must be one metal. If ${t} never shows a number here, do not use it. Tell me.`):[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",`Swap the red and the black tip and read again. Still below 50? <b>${t} is broken</b>. Do not use it: it can break the new ESP32. Buy the same red TB6612FNG with 8 pins on each side.`]]}))});var I0=(t,e)=>[Vt(Ri+t),13.6,Bt(e)],TM=[["V5",0],["3V3",18]].reverse().map(([t,e])=>[I0(e,Qn),I0(18,ci),"1",!1,[],t+" and GND"]);vn.push({k:"alone",n:"The ESP32 alone, before it goes in",g:"Test the ESP32",step:12,sc:{hide:1,on:["esp","dmm"],view:[150,90,4,-30],lab:[["3V3",Vt(15.4),17,Bt(19.2)],["V5",Vt(-3.4),17,Bt(19.2)],["GND",Vt(15.4),17,Bt(4.8)]],...Ei(TM,{plain:1,spot:[-84,-9,8],scale:0.54,size:0.9,cap:[6,20,-34],good:[6,20,-26],rest:[[-56,-6,14],[-56,-6,24]]})},set:"The ESP32 lies <b>alone</b> on the table, no cable. Dial on <b>200 Ω</b>. Touch the small silver points on top, beside the names.",items:[["3V3","last pin, antenna end"],["V5","first pin, USB end"]].map(([t,e])=>({a:[t,e],b:["GND","other row, antenna end"],q:[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad","Swap the red and the black tip and read again. Still below 50? This ESP32 has a <b>short inside</b>, like the old one. Do not put it in the board and do not connect USB. Tell me the number."]]}))});var mf=(t,e,n,i)=>({hide:1,...Ua(t,e,{to:Xi,extra:n,...i})}),gf=[...pr,...Jd,"ucells","upress"],_f={lead:tf,view:Kd,lab:Qd,...jd},fr="B8",X0=[["Close to 0","g","ok"],["1 volt or more","r","bad","Pull the cable out, or press the switch to O, <b>now</b>. Power is where it must not be. Do not put anything in. Send me a photo of the underside and tell me the number."]],cf=[["3.2 to 3.4","g","ok"],["Something else","r","bad","Take the power off: pull the USB cable out, or press the switch to O. Take out the part that you put in last. If the ESP32 was warm, leave it out and tell me the number."]],zn=(t,e,n,i,s,r)=>[t,e,fr,"GND row",[],n,i,s,r],q0=()=>{et.usb.position.set(Vt(Ri)-4.6,14.2,Bt(12)),et.usb.visible=!0},EM=[zn("H19","3.3V line","3.30","3.3V line","3.2 to 3.4 V"),zn("D8","BAT row","0.02","BAT row","close to 0")];vn.push({k:"usb",n:"First power, with USB",g:fc,step:12,sc:mf(EM,[...es,"esp","usb"],q0),set:"Only the ESP32 is in, <b>USB on the left</b> when you look from the top. No drivers, no batteries. Lay the board upside down on something that is not metal, then connect the USB cable. Dial on <b>20 DCV</b>. The black tip stays on the GND row.",items:[{a:["H19","3.3V line"],b:[fr,"GND row"],q:cf},{a:["D8","BAT row"],b:[fr,"GND row"],q:X0}]});var Y0=[["6.4 to 8.4","g","ok"],["A minus in front, like -7.6","r","bad","Press the switch to O <b>now</b> and take the batteries out. Are the 2 tips swapped? Black belongs on the GND row. If the tips are right, the red and black cables are swapped, and the capacitor got power the wrong way round: take a new capacitor, and put red in <b>D3</b>, black in <b>B3</b>."],["0","r","bad","Press the switch to O. Test the battery itself first: B+ and B- must show 6.4 to 8.4. Is that good? Then the red cable from the switch to <b>D3</b> has no contact, or the protection board is asleep: plug the charger in for 5 seconds."],["Something else","","bad","Press the switch to O and charge the batteries first. Then test again."]],AM=[["4.8 to 5.2","g","ok"],["Above 5.5","r","bad","Press the switch to O <b>now</b>. IN and OUT of the 5V module are swapped, or the red wires are mixed up. This plug must <b>not</b> go on the ESP32. Send me a photo."],["0","","bad","Press the switch to O. Check the cables of the 5V module: IN+ from <b>D5</b>, IN- from <b>B5</b>, and the plug wire on OUT+."]],fo=[zn("D8","BAT row","7.60","BAT row","6.4 to 8.4 V"),zn("K24","Driver 1, VM","7.60","Driver 1, VM","6.4 to 8.4 V"),zn("L24","Driver 1, VCC","0.00","Driver 1, VCC","close to 0"),zn("B24","Driver 2, VM","7.60","Driver 2, VM","6.4 to 8.4 V"),zn("C24","Driver 2, VCC","0.00","Driver 2, VCC","close to 0"),zn("Q15","ESP32 3V3","0.00","Socket hole for 3V3","close to 0"),zn("C1","the 2 resistors","1.00","Battery check","0.80 to 1.15 V"),zn("Plug","inside the 5V plug","5.02","The 5V plug","4.8 to 5.2 V",wa.plug)];vn.push({k:"batt",n:"Battery power, all sockets empty",g:fc,step:20,sc:mf(fo,[...gf,"w_Uplug"],kc,_f),set:"ESP32 and both drivers <b>out</b>, the 5V plug hangs free and touches nothing. No USB cable. Board upside down on something that is not metal, wheels in the air. Dial on <b>20 DCV</b>. Batteries in, press <b>I</b>. Each tip touches <b>only one</b> solder point.",end:'<div class="box ok"><b>The board is safe</b>Press the switch to O and take the batteries out. Then go to the last step.</div>',items:fo.map((t)=>({a:[t[0],t[1]],b:[fr,"GND row"],q:t[0]=="C1"?[["0.80 to 1.15","g","ok"],["1.45 to 2.00","","ok"],["Above 2.5","r","bad","Press the switch to O. The 33k and the 5k are swapped, or the 5k has no contact at C1 or B1. Pin 34 must never get more than 3.3 V."],["0","","bad","The 33k has no contact at D1 or C1. Heat both again."]]:/^7/.test(t[5])?Y0:/^5/.test(t[5])?AM:X0}))});var RM=[zn("H19","3.3V line","3.30","ESP32 in: 3.3V line","3.2 to 3.4 V"),zn("H19","3.3V line","3.30","Drivers in too: 3.3V line","3.2 to 3.4 V"),zn("D8","BAT row","7.60","Drivers in too: BAT row","6.4 to 8.4 V")];vn.push({k:"final",n:"ESP32 first, then the drivers",g:fc,step:21,sc:mf(RM,[...gf,"esp","drv","w_Uv5"],(t)=>{kc(t),et.drv.visible=mr(t,3,tf)>0},_f),set:"Batteries <b>out</b>. Push in only the ESP32, USB on the left from the top. Push the <b>5V plug</b> on its first pin, V5. Then batteries in, press <b>I</b>, dial on <b>20 DCV</b>. Something hot? Press O at once.",items:[{nm:"ESP32 in",a:["H19","3.3V line"],b:[fr,"GND row"],q:cf},{nm:"Drivers in too: 3.3V line",more:"Press <b>O</b>, batteries out. Push in both drivers, <b>PWMA side to the ESP32</b>, GND ends at the back. Batteries in, press <b>I</b>.",a:["H19","3.3V line"],b:[fr,"GND row"],q:cf},{nm:"Drivers in too: BAT row",a:["D8","BAT row"],b:[fr,"GND row"],q:Y0}]});var xf=(t,e,n)=>Ua(e.map(([i,s])=>Cd.find((r)=>r.k==i).p[s]),V0[t][1],{ok:n});Ge[6]=xf("legs",[["eback",4],["efront",7],["d1l",0],["d2r",6]],!1);Ge[11]=xf("lines",[["gnd",0],["gnd",3],["bat",2],["v33",7]],!0);Ge[16]=xf("wires",[["front",0],["front",1],["rear",0],["sense",0]],!0);Ge[12]={on:[...es,"esp","usb"],view:[140,100,2,-14],lab:[["3V3 in hole Q15",Vt(15),20,Bt(19.4)]],play:{d:3,f:(t)=>{et.esp.position.y=24*(1-Wt(t,0.2,1.4)),q0(),et.usb.position.x-=45*(1-Wt(t,1.5,2.6)),et.usb.visible=t>1.3}}};Ge[20]=Ua([fo[0],fo[1],fo[2],fo[7]],[...gf,"w_Uplug"],{to:Xi,extra:kc,..._f});var Z0,hf;{let{S:t,LISTS:e}=S0({b10:pr,grow:dr}),n=["all","holder","fuse","bms","switch","charge","testOhm","testVolt","cables","plug","motor","motors","lamp","lamps","plight",20,"full","load"],i=Object.fromEntries(n.map((o,a)=>[o,17+a])),s={17:i.cables,20:i[20],21:i.full};Z0=t.one,hf={back:t.back,...t.backs},delete t.backs;let r=Ge[20];Ge.splice(17,5,...n.map((o)=>o==20?r:t[o]));for(let o of vn)o.step=s[o.step]??o.step;for(let{at:o,...a}of e)vn.push({...a,step:i[o]})}var CM=Ge.length,vf={under:Ge.length};Ge.push({hide:1,on:[...pr,"iron"],flip:1,view:ur,...dr(Dn.sense,3.4,[Vt(12),-8,Bt(12)])});vf.one=Ge.length;Ge.push(Z0);for(let t in hf)vf[t]=Ge.length,Ge.push(hf[t]);vn.sort((t,e)=>t.step-e.step);for(let t of vn)t.s=Ge.length,Ge.push(t.sc),delete t.sc;if(Ge.some((t)=>!t))throw Error("empty step");var Na={};for(let[t,e]of Object.entries(Dn))for(let n of e)Na["w_"+n.id]={gnd:"gnd",bat:"bat",v33:"v33"}[t]||"sig";for(let t of b0)Na[t]="cab";var Ia=new Set,nf=new Set,La=_g({G:fd,P:et,loose:Wc,tags:D0,STEPS:Ge,onPlay:(t,e)=>dispatchEvent(new CustomEvent("guide",{detail:[t,e]}))}),PM=La.onPose;La.onPose=(t,e)=>PM((n)=>{for(let i of nf)et[i].visible=n.includes(i);nf.clear(),t(n)},()=>{if(e(),!document.body.classList.contains("ckon")){for(let n in Na)if(Ia.has(Na[n])&&et[n].visible)et[n].visible=!1,nf.add(n)}});var IM=(t,e=()=>!0)=>(Dn[t]||ys[t]).filter(e).map((n)=>("to"in n)?{...n}:{id:n.id,col:n.col,net:n.net,bare:n.bare,top:n.top,a:n.a,b:n.b,bend:n.bend,mm:kg(n)});window.B1=Object.assign(Ng(La),{N:CM,SCENE:vf,fault:Ag,LEAD:nn,DM:_n,CHECKS:vn,rowsOf:IM,LEGS:Kr,H:Mn,SIDE:["Top: 1 on the left, A in front","Underside: 1 on the left, A at the back"],hidden:Ia,job(t){Ia.has(t)?Ia.delete(t):Ia.add(t),La.repose()},jobs:(t)=>[...new Set(Ge[t].on.map((e)=>Na[e]).filter(Boolean))],turn(t){return Ge[t].flip=Ge[t].flip?0:1,La.home(),Ge[t].flip}});})();
