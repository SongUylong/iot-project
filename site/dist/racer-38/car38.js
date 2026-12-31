(()=>{var rp="188",rs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},os={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},op=0,mh=1,ap=2;var wo=1,ol=2,Dr=3,Lr=0,pn=1,Wn=2,Os=0,To=1,gh=2,_h=3,xh=4,lp=5;var Nr=100,cp=101,hp=102,up=103,dp=104,fp=200,pp=201,mp=202,gp=203,_p=204,xp=205,vp=206,yp=207,bp=208,Sp=209,Mp=210,wp=211,Tp=212,Ep=213,Ap=214,Rp=0,Cp=1,Pp=2,vh=3,Ip=4,Dp=5,Lp=6,Np=7,Up=0,Op=1,Fp=2,vi=0,yh=1,bh=2,Sh=3,Eo=4,Mh=5,wh=6,Th=7;var Fs=301,as=302,Ao=303,Ro=304,Bp=1000,al=1001,kp=1002,Nn=1003,ll=1004;var Eh=1005;var Xn=1006,zp=1007;var Ur=1008;var oi=1009,Gp=1010,Hp=1011,Co=1012,Ah=1013,ls=1014,yi=1015,bi=1016,Rh=1017,Ch=1018,Bs=1020,Vp=35902,Wp=35899,Xp=1021,qp=1022,ki=1023,ks=1026,zi=1027,Yp=1028,Ph=1029,zs=1030,Ih=1031;var Dh=1033,cl=33776,hl=33777,ul=33778,dl=33779,Lh=35840,Nh=35841,Uh=35842,Oh=35843,Fh=36196,Bh=37492,kh=37496,zh=37488,Gh=37489,fl=37490,Hh=37491,Vh=37808,Wh=37809,Xh=37810,qh=37811,Yh=37812,Zh=37813,$h=37814,Jh=37815,Kh=37816,jh=37817,Qh=37818,tu=37819,eu=37820,nu=37821,iu=36492,su=36494,ru=36495,ou=36283,au=36284,pl=36285,lu=36286;var cu=0,Zp=1,Gs="",ml="srgb",hu="srgb-linear",uu="linear",Pe="srgb";var $p=512,Jp=513,Kp=514,du=515,jp=516,Qp=517,fu=518,pu=519;var mu="300 es",gu=2000;function $0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var J0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")J0.Float16Array=Float16Array;function K0(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function vo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function tm(){let t=vo("canvas");return t.style.display="block",t}var wf={},Cr=null;function _u(...t){let e="THREE."+t.shift();if(Cr)Cr("log",e,...t);else console.log(e,...t)}function em(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function te(...t){t=em(t);let e="THREE."+t.shift();if(Cr)Cr("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Qt(...t){t=em(t);let e="THREE."+t.shift();if(Cr)Cr("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function gi(...t){let e=t.join(" ");if(e in wf)return;wf[e]=!0,te(...t)}function nm(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var im={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Si{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tf=1234567,mo=Math.PI/180,Pr=180/Math.PI;function Hs(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[t&255]+un[t>>8&255]+un[t>>16&255]+un[t>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[n&63|128]+un[n>>8&255]+"-"+un[n>>16&255]+un[n>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function ae(t,e,n){return Math.max(e,Math.min(n,t))}function xu(t,e){return(t%e+e)%e}function j0(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function Q0(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function go(t,e,n){return(1-n)*t+n*e}function t_(t,e,n,i){return go(t,e,1-Math.exp(-n*i))}function e_(t,e=1){return e-Math.abs(xu(t,e*2)-e)}function n_(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function i_(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function s_(t,e){return t+Math.floor(Math.random()*(e-t+1))}function r_(t,e){return t+Math.random()*(e-t)}function o_(t){return t*(0.5-Math.random())}function a_(t){if(t!==void 0)Tf=t;let e=Tf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function l_(t){return t*mo}function c_(t){return t*Pr}function h_(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function u_(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function Po(t){return Math.pow(2,Math.floor(Math.log2(t)))}function d_(t,e,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),g=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":t.set(a*h,l*d,l*u,a*c);break;case"YZY":t.set(l*u,a*h,l*d,a*c);break;case"ZXZ":t.set(l*d,l*u,a*h,a*c);break;case"XZX":t.set(a*h,l*x,l*g,a*c);break;case"YXY":t.set(l*g,a*h,l*x,a*c);break;case"ZYZ":t.set(l*x,l*g,a*h,a*c);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vu(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sm(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=vu(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function rm(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=vu(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var yu={DEG2RAD:mo,RAD2DEG:Pr,generateUUID:Hs,clamp:ae,euclideanModulo:xu,mapLinear:j0,inverseLerp:Q0,lerp:go,damp:t_,pingpong:e_,smoothstep:n_,smootherstep:i_,randInt:s_,randFloat:r_,randFloatSpread:o_,seededRandom:a_,degToRad:l_,radToDeg:c_,isPowerOfTwo:h_,ceilPowerOfTwo:u_,floorPowerOfTwo:Po,setQuaternionFromProperEuler:d_,normalize:rm,denormalize:sm};class ht{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class yn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],g=s[r+2],x=s[r+3];if(h!==x||a!==d||l!==u||c!==g){let w=a*d+l*u+c*g+h*x;if(w<0)d=-d,u=-u,g=-g,x=-x,w=-w;let m=1-o;if(w<0.9995){let _=Math.acos(w),p=Math.sin(_);m=Math.sin(m*_)/p,o=Math.sin(o*_)/p,a=a*m+d*o,l=l*m+u*o,c=c*m+g*o,h=h*m+x*o}else{a=a*m+d*o,l=l*m+u*o,c=c*m+g*o,h=h*m+x*o;let _=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=_,l*=_,c*=_,h*=_}}t[e]=a,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],g=s[r+3];return t[e]=o*g+c*h+a*u-l*d,t[e+1]=a*g+c*d+l*h-o*u,t[e+2]=l*g+c*u+o*d-a*h,t[e+3]=c*g-o*h-a*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),d=a(n/2),u=a(i/2),g=a(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*g,this._y=l*u*h-d*c*g,this._z=l*c*g+d*u*h,this._w=l*c*h-d*u*g;break;case"YXZ":this._x=d*c*h+l*u*g,this._y=l*u*h-d*c*g,this._z=l*c*g-d*u*h,this._w=l*c*h+d*u*g;break;case"ZXY":this._x=d*c*h-l*u*g,this._y=l*u*h+d*c*g,this._z=l*c*g+d*u*h,this._w=l*c*h-d*u*g;break;case"ZYX":this._x=d*c*h-l*u*g,this._y=l*u*h+d*c*g,this._z=l*c*g-d*u*h,this._w=l*c*h+d*u*g;break;case"YZX":this._x=d*c*h+l*u*g,this._y=l*u*h+d*c*g,this._z=l*c*g-d*u*h,this._w=l*c*h-d*u*g;break;case"XZY":this._x=d*c*h-l*u*g,this._y=l*u*h-d*c*g,this._z=l*c*g+d*u*h,this._w=l*c*h+d*u*g;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10],d=n+o+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-a)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>o&&n>h){let u=2*Math.sqrt(1+n-o-h);this._w=(c-a)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(a+c)/u}else{let u=2*Math.sqrt(1+h-n-o);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(a+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:o,_y:a,_z:l,_w:c}=e;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,o=this.dot(t);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-e;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,e=Math.sin(e*l)/c,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ef.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ef.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=t,l=2*(r*i-o*n),c=2*(o*e-s*i),h=2*(s*n-r*e);return this.x=e+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:o,z:a}=e;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hc.copy(this).projectOnVector(t),this.sub(Hc)}reflect(t){return this.sub(Hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Hc=new P,Ef=new yn;class ie{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l)}set(t,e,n,i,s,r,o,a,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],g=n[8],x=i[0],w=i[3],m=i[6],_=i[1],p=i[4],v=i[7],M=i[2],E=i[5],T=i[8];return s[0]=r*x+o*_+a*M,s[3]=r*w+o*p+a*E,s[6]=r*m+o*v+a*T,s[1]=l*x+c*_+h*M,s[4]=l*w+c*p+h*E,s[7]=l*m+c*v+h*T,s[2]=d*x+u*_+g*M,s[5]=d*w+u*p+g*E,s[8]=d*m+u*v+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=c*r-o*l,d=o*a-c*s,u=l*s-r*a,g=e*h+n*d+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(i*l-c*n)*x,t[2]=(o*n-i*r)*x,t[3]=d*x,t[4]=(c*e-i*a)*x,t[5]=(i*s-o*e)*x,t[6]=u*x,t[7]=(n*a-l*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+t,-i*l,i*a,-i*(-l*r+a*o)+o+e,0,0,1),this}scale(t,e){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(t,e)),this}rotate(t){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-t)),this}translate(t,e){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Vc=new ie,Af=new ie().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Rf=new ie().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function f_(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=Rr(s.r),s.g=Rr(s.g),s.b=Rr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var _e=f_();function Bi(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function Rr(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var pr;class bu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(pr===void 0)pr=vo("canvas");pr.width=t.width,pr.height=t.height;let i=pr.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=pr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Bi(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Bi(e[n]/255)*255);else e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var p_=0;class Io{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=Hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(Wc(i[r].image));else s.push(Wc(i[r]))}else s=Wc(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function Wc(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return bu.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return te("Texture: Unable to serialize Texture."),{}}var m_=0,Xc=new P;class sn extends Si{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=sn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=Hs(),this.name="",this.source=new Io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=300;sn.DEFAULT_ANISOTROPY=1;class Ne{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,o=0.1,a=t.elements,l=a[0],c=a[4],h=a[8],d=a[1],u=a[5],g=a[9],x=a[2],w=a[6],m=a[10];if(Math.abs(c-d)<0.01&&Math.abs(h-x)<0.01&&Math.abs(g-w)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+x)<0.1&&Math.abs(g+w)<0.1&&Math.abs(l+u+m-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let p=(l+1)/2,v=(u+1)/2,M=(m+1)/2,E=(c+d)/4,T=(h+x)/4,f=(g+w)/4;if(p>v&&p>M)if(p<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(p),i=E/n,s=T/n;else if(v>M)if(v<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(v),n=E/i,s=f/i;else if(M<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(M),n=T/s,i=f/s;return this.set(n,i,s,e),this}let _=Math.sqrt((w-g)*(w-g)+(h-x)*(h-x)+(d-c)*(d-c));if(Math.abs(_)<0.001)_=1;return this.x=(w-g)/_,this.y=(h-x)/_,this.z=(d-c)/_,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Su extends Si{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new sn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=t,a.height=e,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Io(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qn extends Su{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class gl extends sn{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mu extends sn{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ae{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,o,a,l,c,h,d,u,g,x,w){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l,c,h,d,u,g,x,w)}set(t,e,n,i,s,r,o,a,l,c,h,d,u,g,x,w){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=o,m[13]=a,m[2]=l,m[6]=c,m[10]=h,m[14]=d,m[3]=u,m[7]=g,m[11]=x,m[15]=w,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ae().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/mr.setFromMatrixColumn(t,0).length(),s=1/mr.setFromMatrixColumn(t,1).length(),r=1/mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=r*c,u=r*h,g=o*c,x=o*h;e[0]=a*c,e[4]=-a*h,e[8]=l,e[1]=u+g*l,e[5]=d-x*l,e[9]=-o*a,e[2]=x-d*l,e[6]=g+u*l,e[10]=r*a}else if(t.order==="YXZ"){let d=a*c,u=a*h,g=l*c,x=l*h;e[0]=d+x*o,e[4]=g*o-u,e[8]=r*l,e[1]=r*h,e[5]=r*c,e[9]=-o,e[2]=u*o-g,e[6]=x+d*o,e[10]=r*a}else if(t.order==="ZXY"){let d=a*c,u=a*h,g=l*c,x=l*h;e[0]=d-x*o,e[4]=-r*h,e[8]=g+u*o,e[1]=u+g*o,e[5]=r*c,e[9]=x-d*o,e[2]=-r*l,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let d=r*c,u=r*h,g=o*c,x=o*h;e[0]=a*c,e[4]=g*l-u,e[8]=d*l+x,e[1]=a*h,e[5]=x*l+d,e[9]=u*l-g,e[2]=-l,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let d=r*a,u=r*l,g=o*a,x=o*l;e[0]=a*c,e[4]=x-d*h,e[8]=g*h+u,e[1]=h,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=u*h+g,e[10]=d-x*h}else if(t.order==="XZY"){let d=r*a,u=r*l,g=o*a,x=o*l;e[0]=a*c,e[4]=-h,e[8]=l*c,e[1]=d*h+x,e[5]=r*c,e[9]=u*h-g,e[2]=g*h-u,e[6]=o*c,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(g_,t,__)}lookAt(t,e,n){let i=this.elements;if(Dn.subVectors(t,e),Dn.lengthSq()===0)Dn.z=1;if(Dn.normalize(),es.crossVectors(n,Dn),es.lengthSq()===0){if(Math.abs(n.z)===1)Dn.x+=0.0001;else Dn.z+=0.0001;Dn.normalize(),es.crossVectors(n,Dn)}return es.normalize(),Pa.crossVectors(Dn,es),i[0]=es.x,i[4]=Pa.x,i[8]=Dn.x,i[1]=es.y,i[5]=Pa.y,i[9]=Dn.y,i[2]=es.z,i[6]=Pa.z,i[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],g=n[2],x=n[6],w=n[10],m=n[14],_=n[3],p=n[7],v=n[11],M=n[15],E=i[0],T=i[4],f=i[8],S=i[12],C=i[1],D=i[5],I=i[9],V=i[13],O=i[2],F=i[6],X=i[10],Q=i[14],k=i[3],et=i[7],G=i[11],Y=i[15];return s[0]=r*E+o*C+a*O+l*k,s[4]=r*T+o*D+a*F+l*et,s[8]=r*f+o*I+a*X+l*G,s[12]=r*S+o*V+a*Q+l*Y,s[1]=c*E+h*C+d*O+u*k,s[5]=c*T+h*D+d*F+u*et,s[9]=c*f+h*I+d*X+u*G,s[13]=c*S+h*V+d*Q+u*Y,s[2]=g*E+x*C+w*O+m*k,s[6]=g*T+x*D+w*F+m*et,s[10]=g*f+x*I+w*X+m*G,s[14]=g*S+x*V+w*Q+m*Y,s[3]=_*E+p*C+v*O+M*k,s[7]=_*T+p*D+v*F+M*et,s[11]=_*f+p*I+v*X+M*G,s[15]=_*S+p*V+v*Q+M*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],l=t[13],c=t[2],h=t[6],d=t[10],u=t[14],g=t[3],x=t[7],w=t[11],m=t[15],_=a*u-l*d,p=o*u-l*h,v=o*d-a*h,M=r*u-l*c,E=r*d-a*c,T=r*h-o*c;return e*(x*_-w*p+m*v)-n*(g*_-w*M+m*E)+i*(g*p-x*M+m*T)-s*(g*v-x*E+w*T)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],a=t[2],l=t[6],c=t[10];return e*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=t[9],d=t[10],u=t[11],g=t[12],x=t[13],w=t[14],m=t[15],_=e*o-n*r,p=e*a-i*r,v=e*l-s*r,M=n*a-i*o,E=n*l-s*o,T=i*l-s*a,f=c*x-h*g,S=c*w-d*g,C=c*m-u*g,D=h*w-d*x,I=h*m-u*x,V=d*m-u*w,O=_*V-p*I+v*D+M*C-E*S+T*f;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/O;return t[0]=(o*V-a*I+l*D)*F,t[1]=(i*I-n*V-s*D)*F,t[2]=(x*T-w*E+m*M)*F,t[3]=(d*E-h*T-u*M)*F,t[4]=(a*C-r*V-l*S)*F,t[5]=(e*V-i*C+s*S)*F,t[6]=(w*v-g*T-m*p)*F,t[7]=(c*T-d*v+u*p)*F,t[8]=(r*I-o*C+l*f)*F,t[9]=(n*C-e*I-s*f)*F,t[10]=(g*E-x*v+m*_)*F,t[11]=(h*v-c*E-u*_)*F,t[12]=(o*S-r*D-a*f)*F,t[13]=(e*D-n*S+i*f)*F,t[14]=(x*p-g*M-w*_)*F,t[15]=(c*M-h*p+d*_)*F,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:o,z:a}=t,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=e,l=s+s,c=r+r,h=o+o,d=s*l,u=s*c,g=s*h,x=r*c,w=r*h,m=o*h,_=a*l,p=a*c,v=a*h,{x:M,y:E,z:T}=n;return i[0]=(1-(x+m))*M,i[1]=(u+v)*M,i[2]=(g-p)*M,i[3]=0,i[4]=(u-v)*E,i[5]=(1-(d+m))*E,i[6]=(w+_)*E,i[7]=0,i[8]=(g+p)*T,i[9]=(w-_)*T,i[10]=(1-(d+x))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=mr.set(i[0],i[1],i[2]).length(),o=mr.set(i[4],i[5],i[6]).length(),a=mr.set(i[8],i[9],i[10]).length();if(s<0)r=-r;ni.copy(this);let l=1/r,c=1/o,h=1/a;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=c,ni.elements[5]*=c,ni.elements[6]*=c,ni.elements[8]*=h,ni.elements[9]*=h,ni.elements[10]*=h,e.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),g,x;if(a)g=s/(r-s),x=r*s/(r-s);else if(o===2000)g=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(o===2001)g=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),g,x;if(a)g=1/(r-s),x=r/(r-s);else if(o===2000)g=-2/(r-s),x=-(r+s)/(r-s);else if(o===2001)g=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var mr=new P,ni=new Ae,g_=new P(0,0,0),__=new P(1,1,1),es=new P,Pa=new P,Dn=new P,Cf=new Ae,Pf=new yn;class xi{constructor(t=0,e=0,n=0,i=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(e){case"XYZ":if(this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ae(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,u),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ae(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,u);break;case"XZY":if(this._z=Math.asin(-ae(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return Cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class _l{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var x_=0,If=new P,gr=new yn,Di=new Ae,Ia=new P,ao=new P,v_=new P,y_=new yn,Df=new P(1,0,0),Lf=new P(0,1,0),Nf=new P(0,0,1),Uf={type:"added"},b_={type:"removed"},_r={type:"childadded",child:null},qc={type:"childremoved",child:null},Yc=!0,Zc=!0;class vn extends Si{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vn.DEFAULT_UP.clone();let t=new P,e=new xi,n=new yn,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ae},normalMatrix:{value:new ie}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=Yc,this.matrixWorldAutoUpdate=Zc,this.matrixWorldNeedsUpdate=!1,this.layers=new _l,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(Df,t)}rotateY(t){return this.rotateOnAxis(Lf,t)}rotateZ(t){return this.rotateOnAxis(Nf,t)}translateOnAxis(t,e){return If.copy(t).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Df,t)}translateY(t){return this.translateOnAxis(Lf,t)}translateZ(t){return this.translateOnAxis(Nf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Ia.copy(t);else Ia.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Di.lookAt(ao,Ia,this.up);else Di.lookAt(Ia,ao,this.up);if(this.quaternion.setFromRotationMatrix(Di),i)Di.extractRotation(i.matrixWorld),gr.setFromRotationMatrix(Di),this.quaternion.premultiply(gr.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Qt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uf),_r.child=t,this.dispatchEvent(_r),_r.child=null;else Qt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(b_),qc.child=t,this.dispatchEvent(qc),qc.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld);return t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uf),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,t,v_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,y_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(t);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(t.shapes,h)}else s(t.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),l=r(t.textures),c=r(t.images),h=r(t.shapes),d=r(t.skeletons),u=r(t.animations),g=r(t.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(g.length>0)n.nodes=g}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc=t}}vn.DEFAULT_UP=new P(0,1,0);class me extends vn{constructor(){super();this.isGroup=!0,this.type="Group"}}var S_={type:"move"};class Do{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let x of t.hand.values()){let w=e.getJointPose(x,n),m=this._getHandJoint(l,x);if(w!==null)m.matrix.fromArray(w.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=w.radius;m.visible=w!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,g=0.005;if(l.inputState.pinching&&d>u+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&d<=u-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(a!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(o!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(S_)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function $c(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class he{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=_e.workingColorSpace){if(t=xu(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=$c(r,s,t+0.3333333333333333),this.g=$c(r,s,t),this.b=$c(r,s,t-0.3333333333333333)}return _e.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)te("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=om[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else te("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return _e.workingToColorSpace(dn.copy(this),t),Math.round(ae(dn.r*255,0,255))*65536+Math.round(ae(dn.g*255,0,255))*256+Math.round(ae(dn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(dn.copy(this),e);let{r:n,g:i,b:s}=dn,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=0.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return t.h=a,t.s=l,t.l=c,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t="srgb"){_e.workingToColorSpace(dn.copy(this),t);let{r:e,g:n,b:i}=dn;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(ii),t.getHSL(Rs),ii.s===0)ii.h=Rs.h;if(Rs.s===0)Rs.h=ii.h;let n=go(ii.h,Rs.h,e),i=go(ii.s,Rs.s,e),s=go(ii.l,Rs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var dn=new he;he.NAMES=om;class Or extends vn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var si=new P,Li=new P,Jc=new P,Ni=new P,xr=new P,vr=new P,Of=new P,Kc=new P,jc=new P,Qc=new P,th=new Ne,eh=new Ne,nh=new Ne;class Fi{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),si.subVectors(t,e),i.cross(si);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){si.subVectors(i,e),Li.subVectors(n,e),Jc.subVectors(t,e);let r=si.dot(si),o=si.dot(Li),a=si.dot(Jc),l=Li.dot(Li),c=Li.dot(Jc),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*a-o*c)*d,g=(r*c-o*a)*d;return s.set(1-u-g,g,u)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Ni)===null)return!1;return Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,i,s,r,o,a){if(this.getBarycoord(t,e,n,i,Ni)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Ni.x),a.addScaledVector(r,Ni.y),a.addScaledVector(o,Ni.z),a}static getInterpolatedAttribute(t,e,n,i,s,r){return th.setScalar(0),eh.setScalar(0),nh.setScalar(0),th.fromBufferAttribute(t,e),eh.fromBufferAttribute(t,n),nh.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(th,s.x),r.addScaledVector(eh,s.y),r.addScaledVector(nh,s.z),r}static isFrontFacing(t,e,n,i){return si.subVectors(n,e),Li.subVectors(t,e),si.cross(Li).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),si.cross(Li).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Fi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Fi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Fi.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Fi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;xr.subVectors(i,n),vr.subVectors(s,n),Kc.subVectors(t,n);let a=xr.dot(Kc),l=vr.dot(Kc);if(a<=0&&l<=0)return e.copy(n);jc.subVectors(t,i);let c=xr.dot(jc),h=vr.dot(jc);if(c>=0&&h<=c)return e.copy(i);let d=a*h-c*l;if(d<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),e.copy(n).addScaledVector(xr,r);Qc.subVectors(t,s);let u=xr.dot(Qc),g=vr.dot(Qc);if(g>=0&&u<=g)return e.copy(s);let x=u*l-a*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(vr,o);let w=c*g-u*h;if(w<=0&&h-c>=0&&u-g>=0)return Of.subVectors(s,i),o=(h-c)/(h-c+(u-g)),e.copy(i).addScaledVector(Of,o);let m=1/(w+x+d);return r=x*m,o=d*m,e.copy(n).addScaledVector(xr,r).addScaledVector(vr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Gi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(t.isMesh===!0)t.getVertexPosition(r,ri);else ri.fromBufferAttribute(s,r);ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Da.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Da.copy(n.boundingBox)}Da.applyMatrix4(t.matrixWorld),this.union(Da)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(lo),La.subVectors(this.max,lo),yr.subVectors(t.a,lo),br.subVectors(t.b,lo),Sr.subVectors(t.c,lo),!ih(M_,yr,br,Sr,La))return!1;ns.subVectors(br,yr),is.subVectors(Sr,br),Cs.subVectors(yr,Sr);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Cs.z,Cs.y,ns.z,0,-ns.x,is.z,0,-is.x,Cs.z,0,-Cs.x,-ns.y,ns.x,0,-is.y,is.x,0,-Cs.y,Cs.x,0];if(!ih(e,yr,br,Sr,La))return!1;return Na.crossVectors(ns,is),e=[Na.x,Na.y,Na.z],ih(e,yr,br,Sr,La)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(ri).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Ui=[new P,new P,new P,new P,new P,new P,new P,new P],ri=new P,Da=new Gi,yr=new P,br=new P,Sr=new P,ns=new P,is=new P,Cs=new P,lo=new P,La=new P,Na=new P,Ps=new P,M_=[1,0,0,0,1,0,0,0,1];function ih(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){Ps.fromArray(t,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=e.dot(Ps),c=n.dot(Ps),h=i.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var We=new P,Ua=new ht,w_=0;class _i extends Si{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:w_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?vu(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ua.fromBufferAttribute(this,e),Ua.applyMatrix3(t),this.setXY(e,Ua.x,Ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rm(t,this.array)}}class xl extends _i{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class vl extends _i{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Le extends _i{constructor(t,e,n){super(new Float32Array(t),e,n)}}var T_=new Gi,co=new P,sh=new P;class Vs{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else T_.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;co.subVectors(t,this.center);let e=co.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(co,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(co.copy(t.center).add(sh)),this.expandByPoint(co.copy(t.center).sub(sh));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var E_=0,Hn=new Ae,rh=new vn,Mr=new P,Ln=new Gi,ho=new Gi,pi=new P,Oa=new P,Fa=new P;class wn extends Si{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E_++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new(($0(t))?vl:xl)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ie().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return rh.lookAt(t),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Gi;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Ln.setFromBufferAttribute(s),this.morphTargetsRelative)Oa.addVectors(this.boundingBox.min,Ln.min),Fa.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Oa),this.boundingBox.expandByPoint(Fa);else this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Vs;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];if(ho.setFromBufferAttribute(o),this.morphTargetsRelative)Oa.addVectors(Ln.min,ho.min),Fa.addVectors(Ln.max,ho.max),Ln.expandByPoint(Oa),Ln.expandByPoint(Fa);else Ln.expandByPoint(ho.min),Ln.expandByPoint(ho.max)}Ln.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)pi.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(pi));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(pi.fromBufferAttribute(o,l),a)Mr.fromBufferAttribute(t,l),pi.add(Mr);i=Math.max(i,n.distanceToSquared(pi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new _i(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let S=0;S<n.count;S++)o[S]=new P,a[S]=new P;let c=new P,h=new P,d=new P,u=new ht,g=new ht,x=new ht,w=new P,m=new P;function _(S,C,D){l[S]=l[C]=l[D]=1,c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,D),u.fromBufferAttribute(s,S),g.fromBufferAttribute(s,C),x.fromBufferAttribute(s,D),h.sub(c),d.sub(c),g.sub(u),x.sub(u);let I=1/(g.x*x.y-x.x*g.y);if(!isFinite(I))return;w.copy(h).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(I),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(I),o[S].add(w),o[C].add(w),o[D].add(w),a[S].add(m),a[C].add(m),a[D].add(m)}let p=this.groups;if(p.length===0)p=[{start:0,count:t.count}];for(let S=0,C=p.length;S<C;++S){let D=p[S],{start:I,count:V}=D;for(let O=I,F=Math.min(t.count,I+V);O<F;O+=3)_(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let v=new P,M=new P,E=new P,T=new P;function f(S){E.fromBufferAttribute(i,S),T.copy(E);let C=o[S];if(v.copy(C),v.sub(E.multiplyScalar(E.dot(C))).normalize(),v.lengthSq()===0){if(Math.abs(T.x)<0.9)v.set(1,0,0);else v.set(0,1,0);v.crossVectors(T,v).normalize()}M.crossVectors(T,C);let I=M.dot(a[S])<0?-1:1;r.setXYZW(S,v.x,v.y,v.z,I)}for(let S=0,C=n.count;S<C;++S)if(l[S])f(S);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _i(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new P,s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),x=t.getX(d+1),w=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,w),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,g),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,w),o.add(c),a.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(w,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(o,a){let{array:l,itemSize:c,normalized:h}=o,d=new l.constructor(a.length*c),u=0,g=0;for(let x=0,w=a.length;x<w;x++){if(o.isInterleavedBufferAttribute)u=a[x]*o.data.stride+o.offset;else u=a[x]*c;for(let m=0;m<c;m++)d[g++]=l[u++]}return new _i(d,c,h)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new wn,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=t(a,n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=t(d,n);a.push(u)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)t[l]=a[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let a in n){let l=n[a];t.data.attributes[a]=l.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(t.data))}if(c.length>0)i[a]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)t.data.boundingSphere=o.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=t.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var oh=new P,A_=new P,R_=new ie;class Vn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=oh.subVectors(n,e).cross(A_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(oh),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||R_.getNormalMatrix(t),i=this.coplanarPoint(oh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var C_=0;class cs extends Si{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new he().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new Vn().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ht().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Oi=new P,ah=new P,Ba=new P,ka=new P;class Lo{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){ah.copy(t).add(e).multiplyScalar(0.5),Ba.copy(e).sub(t).normalize(),ka.copy(this.origin).sub(ah);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(Ba),o=ka.dot(this.direction),a=-ka.dot(Ba),l=ka.lengthSq(),c=Math.abs(1-r*r),h,d,u,g;if(c>0)if(h=r*a-o,d=r*o-a,g=s*c,h>=0)if(d>=-g)if(d<=g){let x=1/c;h*=x,d*=x,u=h*(h+r*d+2*o)+d*(r*h+d+2*a)+l}else d=s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;else d=-s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;else if(d<=-g)h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-a),s),u=-h*h+d*(d+2*a)+l;else if(d<=g)h=0,d=Math.min(Math.max(-s,-a),s),u=d*(d+2*a)+l;else h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-a),s),u=-h*h+d*(d+2*a)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(ah).addScaledVector(Ba,d);return u}intersectSphere(t,e){if(t.radius<0)return null;Oi.subVectors(t.center,this.origin);let n=Oi.dot(this.direction),i=Oi.dot(Oi)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,e);return this.at(o,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l;else n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l;if(c>=0)s=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c;else s=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(t.min.z-d.z)*h,a=(t.max.z-d.z)*h;else o=(t.max.z-d.z)*h,a=(t.min.z-d.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,h=t.x-r.x,d=t.y-r.y,u=t.z-r.z,g=e.x-r.x,x=e.y-r.y,w=e.z-r.z,m=n.x-r.x,_=n.y-r.y,p=n.z-r.z,v=Math.abs(a),M=Math.abs(l),E=Math.abs(c),T,f,S,C,D,I,V,O,F,X,Q,k;if(v>=M&&v>=E)if(S=a,I=h,F=g,k=m,a>=0)T=l,f=c,C=d,D=u,V=x,O=w,X=_,Q=p;else T=c,f=l,C=u,D=d,V=w,O=x,X=p,Q=_;else if(M>=E)if(S=l,I=d,F=x,k=_,l>=0)T=c,f=a,C=u,D=h,V=w,O=g,X=p,Q=m;else T=a,f=c,C=h,D=u,V=g,O=w,X=m,Q=p;else if(S=c,I=u,F=w,k=p,c>=0)T=a,f=l,C=h,D=d,V=g,O=x,X=m,Q=_;else T=l,f=a,C=d,D=h,V=x,O=g,X=_,Q=m;if(S===0)return null;let et=T/S,G=f/S,Y=1/S,Tt=C-et*I,Mt=D-G*I,K=V-et*F,lt=O-G*F,Lt=X-et*k,ct=Q-G*k,ut=Lt*lt-ct*K,dt=Tt*ct-Mt*Lt,Kt=K*Mt-lt*Tt;if(i){if(ut<0||dt<0||Kt<0)return null}else if((ut<0||dt<0||Kt<0)&&(ut>0||dt>0||Kt>0))return null;let Ht=ut+dt+Kt;if(Ht===0)return null;let Ft=Y*(ut*I+dt*F+Kt*k);if(Ht>0?Ft<0:Ft>0)return null;return this.at(Ft/Ht,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Hi extends cs{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Ff=new Ae,Is=new Lo,za=new Vs,Bf=new P,Ga=new P,Ha=new P,Va=new P,kf=new P,zf=new P,Gf=new P,Wa=new ht,Xa=new ht,qa=new ht,lh=new Ne,Ya=new Ne,Hf=new P,Za=new P;class ke extends vn{constructor(t=new wn,e=new Hi){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ya.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=a[l];if(h===0)continue;if(lh.fromBufferAttribute(r[l],e),o)Ya.addScaledVector(lh,h);else Ya.addScaledVector(lh.sub(n),h)}n.add(Ya)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(za.copy(n.boundingSphere),za.applyMatrix4(s),Is.copy(t.ray).recast(t.near),za.containsPoint(Is.origin)===!1){if(Is.intersectSphere(za,Bf)===null)return;if(Is.origin.distanceToSquared(Bf)>(t.far-t.near)**2)return}if(Ff.copy(s).invert(),Is.copy(t.ray).applyMatrix4(Ff),n.boundingBox!==null){if(Is.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Is)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(o!==null)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){let w=d[g],m=r[w.materialIndex],_=Math.max(w.start,u.start),p=Math.min(o.count,Math.min(w.start+w.count,u.start+u.count));for(let v=_,M=p;v<M;v+=3){let E=o.getX(v),T=o.getX(v+1),f=o.getX(v+2);if(i=$a(this,m,t,n,l,c,h,E,T,f),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=w.materialIndex,e.push(i)}}else{let g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let w=g,m=x;w<m;w+=3){let _=o.getX(w),p=o.getX(w+1),v=o.getX(w+2);if(i=$a(this,r,t,n,l,c,h,_,p,v),i)i.faceIndex=Math.floor(w/3),e.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){let w=d[g],m=r[w.materialIndex],_=Math.max(w.start,u.start),p=Math.min(a.count,Math.min(w.start+w.count,u.start+u.count));for(let v=_,M=p;v<M;v+=3){let E=v,T=v+1,f=v+2;if(i=$a(this,m,t,n,l,c,h,E,T,f),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=w.materialIndex,e.push(i)}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let w=g,m=x;w<m;w+=3){let _=w,p=w+1,v=w+2;if(i=$a(this,r,t,n,l,c,h,_,p,v),i)i.faceIndex=Math.floor(w/3),e.push(i)}}}}function P_(t,e,n,i,s,r,o,a){let l;if(e.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,e.side===0,a);if(l===null)return null;Za.copy(a),Za.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Za);if(c<n.near||c>n.far)return null;return{distance:c,point:Za.clone(),object:t}}function $a(t,e,n,i,s,r,o,a,l,c){t.getVertexAttribute("position",a,Ga),t.getVertexAttribute("position",l,Ha),t.getVertexAttribute("position",c,Va);let h=P_(t,e,n,i,Ga,Ha,Va,Hf);if(h){let d=new P;if(Fi.getBarycoord(Hf,Ga,Ha,Va,d),s)t.getVertexAttribute("uv",a,Wa),t.getVertexAttribute("uv",l,Xa),t.getVertexAttribute("uv",c,qa),h.uv=new ht().addScaledVector(Wa,d.x).addScaledVector(Xa,d.y).addScaledVector(qa,d.z);if(r)t.getVertexAttribute("uv1",a,Wa),t.getVertexAttribute("uv1",l,Xa),t.getVertexAttribute("uv1",c,qa),h.uv1=new ht().addScaledVector(Wa,d.x).addScaledVector(Xa,d.y).addScaledVector(qa,d.z);if(o){if(t.getVertexAttribute("normal",a,kf),t.getVertexAttribute("normal",l,zf),t.getVertexAttribute("normal",c,Gf),h.normal=new P().addScaledVector(kf,d.x).addScaledVector(zf,d.y).addScaledVector(Gf,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a,b:l,c,normal:new P,materialIndex:0};Fi.getNormal(Ga,Ha,Va,u.normal),h.face=u,h.barycoord=d}return h}class yl extends sn{constructor(t=null,e=1,n=1,i,s,r,o,a,l=1003,c=1003,h,d){super(null,r,o,a,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sl extends _i{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var wr=new Ae,Vf=new Ae,Ja=[],Wf=new Gi,I_=new Ae,uo=new ke,fo=new Vs;class bl extends ke{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new sl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,I_)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new Gi;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),Wf.copy(t.boundingBox).applyMatrix4(wr),this.boundingBox.union(Wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Vs;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),fo.copy(t.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(fo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(fo.copy(this.boundingSphere),fo.applyMatrix4(n),t.ray.intersectsSphere(fo)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,wr),Vf.multiplyMatrices(n,wr),uo.matrixWorld=Vf,uo.raycast(t,Ja);for(let r=0,o=Ja.length;r<o;r++){let a=Ja[r];a.instanceId=s,a.object=this,e.push(a)}Ja.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new sl(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new yl(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*t;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Ds=new Vs,D_=new ht(0.5,0.5),Ka=new P;class Ns{constructor(t=new Vn,e=new Vn,n=new Vn,i=new Vn,s=new Vn,r=new Vn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],g=s[8],x=s[9],w=s[10],m=s[11],_=s[12],p=s[13],v=s[14],M=s[15];if(i[0].setComponents(l-r,u-c,m-g,M-_).normalize(),i[1].setComponents(l+r,u+c,m+g,M+_).normalize(),i[2].setComponents(l+o,u+h,m+x,M+p).normalize(),i[3].setComponents(l-o,u-h,m-x,M-p).normalize(),n)i[4].setComponents(a,d,w,v).normalize(),i[5].setComponents(l-a,u-d,m-w,M-v).normalize();else if(i[4].setComponents(l-a,u-d,m-w,M-v).normalize(),e===2000)i[5].setComponents(l+a,u+d,m+w,M+v).normalize();else if(e===2001)i[5].setComponents(a,d,w,v).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){Ds.center.set(0,0,0);let e=D_.distanceTo(t.center);return Ds.radius=0.7071067811865476+e,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ka.x=i.normal.x>0?t.max.x:t.min.x,Ka.y=i.normal.y>0?t.max.y:t.min.y,Ka.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Xf=new Ae;class Sl{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(Xf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Ns;n[i].setFromProjectionMatrix(Xf,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Ns;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new Sl().copy(this)}}class Ml extends sn{constructor(t=[],e=301,n,i,s,r,o,a,l,c){super(t,e,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wl extends sn{constructor(t,e,n,i,s,r,o,a,l){super(t,e,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class hs extends sn{constructor(t,e,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Io(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Tl extends hs{constructor(t,e=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,o,a,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class El extends sn{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Yn extends wn{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],d=0,u=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2));function g(x,w,m,_,p,v,M,E,T,f,S){let C=v/T,D=M/f,I=v/2,V=M/2,O=E/2,F=T+1,X=f+1,Q=0,k=0,et=new P;for(let G=0;G<X;G++){let Y=G*D-V;for(let Tt=0;Tt<F;Tt++){let Mt=Tt*C-I;et[x]=Mt*_,et[w]=Y*p,et[m]=O,l.push(et.x,et.y,et.z),et[x]=0,et[w]=0,et[m]=E>0?1:-1,c.push(et.x,et.y,et.z),h.push(Tt/T),h.push(1-G/f),Q+=1}}for(let G=0;G<f;G++)for(let Y=0;Y<T;Y++){let Tt=d+Y+F*G,Mt=d+Y+F*(G+1),K=d+(Y+1)+F*(G+1),lt=d+(Y+1)+F*G;a.push(Tt,Mt,lt),a.push(Mt,K,lt),k+=6}o.addGroup(u,k,S),u+=k,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Fr extends wn{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],g=0,x=[],w=n/2,m=0;if(_(),r===!1){if(t>0)p(!0);if(e>0)p(!1)}this.setIndex(c),this.setAttribute("position",new Le(h,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(u,2));function _(){let v=new P,M=new P,E=0,T=(e-t)/n;for(let f=0;f<=s;f++){let S=[],C=f/s,D=C*(e-t)+t;for(let I=0;I<=i;I++){let V=I/i,O=V*a+o,F=Math.sin(O),X=Math.cos(O);M.x=D*F,M.y=-C*n+w,M.z=D*X,h.push(M.x,M.y,M.z),v.set(F,T,X).normalize(),d.push(v.x,v.y,v.z),u.push(V,1-C),S.push(g++)}x.push(S)}for(let f=0;f<i;f++)for(let S=0;S<s;S++){let C=x[S][f],D=x[S+1][f],I=x[S+1][f+1],V=x[S][f+1];if(t>0||S!==0)c.push(C,D,V),E+=3;if(e>0||S!==s-1)c.push(D,I,V),E+=3}l.addGroup(m,E,0),m+=E}function p(v){let M=g,E=new ht,T=new P,f=0,S=v===!0?t:e,C=v===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,w*C,0),d.push(0,C,0),u.push(0.5,0.5),g++;let D=g;for(let I=0;I<=i;I++){let O=I/i*a+o,F=Math.cos(O),X=Math.sin(O);T.x=S*X,T.y=w*C,T.z=S*F,h.push(T.x,T.y,T.z),d.push(0,C,0),E.x=F*0.5+0.5,E.y=X*0.5*C+0.5,u.push(E.x,E.y),g++}for(let I=0;I<i;I++){let V=M+I,O=D+I;if(v===!0)c.push(O,O+1,V);else c.push(O+1,O,V);f+=3}l.addGroup(m,f,v===!0?1:2),m+=f}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,u=(r-c)/d;return(i+u)/(s-1)}getTangent(t,e){let i=t-0.0001,s=t+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=e||(r.isVector2?new ht:new P);return a.copy(o).sub(r).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],s=[],r=[],o=new P,a=new Ae;for(let u=0;u<=t;u++){let g=u/t;i[u]=this.getTangentAt(g,new P)}s[0]=new P,r[0]=new P;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(d<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ae(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(a.makeRotationAxis(o,g))}r[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(ae(s[0].dot(s[t]),-1,1));if(u/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0)u=-u;for(let g=1;g<=t;g++)s[g].applyMatrix4(a.makeRotationAxis(i[g],u*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class No extends Zn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(t,e=new ht){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=a-this.aX,u=l-this.aY;a=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(a,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class wu extends No{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Tu(){let t=0,e=0,n=0,i=0;function s(r,o,a,l){t=r,e=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,g=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,g*=h,s(o,a,u,g)},calc:function(r){let o=r*r,a=o*r;return t+e*r+n*o+i*a}}}var qf=new P,Yf=new P,ch=new Tu,hh=new Tu,uh=new Tu;class Tn extends Zn{constructor(t=[],e=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else Yf.subVectors(i[0],i[1]).add(i[0]),l=Yf;let h=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else qf.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=qf;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,g=Math.pow(l.distanceToSquared(h),u),x=Math.pow(h.distanceToSquared(d),u),w=Math.pow(d.distanceToSquared(c),u);if(x<0.0001)x=1;if(g<0.0001)g=x;if(w<0.0001)w=x;ch.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,g,x,w),hh.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,g,x,w),uh.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,g,x,w)}else if(this.curveType==="catmullrom")ch.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),hh.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),uh.initCatmullRom(l.z,h.z,d.z,c.z,this.tension);return n.set(ch.calc(a),hh.calc(a),uh.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Zf(t,e,n,i,s){let r=(i-e)*0.5,o=(s-n)*0.5,a=t*t,l=t*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*t+n}function L_(t,e){let n=1-t;return n*n*e}function N_(t,e){return 2*(1-t)*t*e}function U_(t,e){return t*t*e}function _o(t,e,n,i){return L_(t,e)+N_(t,n)+U_(t,i)}function O_(t,e){let n=1-t;return n*n*n*e}function F_(t,e){let n=1-t;return 3*n*n*t*e}function B_(t,e){return 3*(1-t)*t*t*e}function k_(t,e){return t*t*t*e}function xo(t,e,n,i,s){return O_(t,e)+F_(t,n)+B_(t,i)+k_(t,s)}class Al extends Zn{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(xo(t,i.x,s.x,r.x,o.x),xo(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Eu extends Zn{constructor(t=new P,e=new P,n=new P,i=new P){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(xo(t,i.x,s.x,r.x,o.x),xo(t,i.y,s.y,r.y,o.y),xo(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rl extends Zn{constructor(t=new ht,e=new ht){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uo extends Zn{constructor(t=new P,e=new P){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cl extends Zn{constructor(t=new ht,e=new ht,n=new ht){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(_o(t,i.x,s.x,r.x),_o(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pl extends Zn{constructor(t=new P,e=new P,n=new P){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(_o(t,i.x,s.x,r.x),_o(t,i.y,s.y,r.y),_o(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Il extends Zn{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Zf(o,a.x,l.x,c.x,h.x),Zf(o,a.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var rl=Object.freeze({__proto__:null,ArcCurve:wu,CatmullRomCurve3:Tn,CubicBezierCurve:Al,CubicBezierCurve3:Eu,EllipseCurve:No,LineCurve:Rl,LineCurve3:Uo,QuadraticBezierCurve:Cl,QuadraticBezierCurve3:Pl,SplineCurve:Il});class Oo extends Zn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,a=r.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];if(n&&n.equals(c))continue;e.push(c),n=c}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new rl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class yo extends Oo{constructor(t){super();if(this.type="Path",this.currentPoint=new ht,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Rl(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Cl(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let o=new Al(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Il(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+o,e+a,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,s,r,o,a),this}absellipse(t,e,n,i,s,r,o,a){let l=new No(t,e,n,i,s,r,o,a);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class us extends yo{constructor(t){super(t);this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new yo().fromJSON(i))}return this}}function z_(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=am(t,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i)r=X_(t,e,r,n);if(t.length>80*n){a=t[0],l=t[1];let h=a,d=l;for(let u=n;u<s;u+=n){let g=t[u],x=t[u+1];if(g<a)a=g;if(x<l)l=x;if(g>h)h=g;if(x>d)d=x}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return bo(r,o,n,a,l,c,0),o}function am(t,e,n,i,s){let r;if(s===nx(t,e,n,i)>0)for(let o=e;o<n;o+=i)r=$f(o/i|0,t[o],t[o+1],r);else for(let o=n-i;o>=e;o-=i)r=$f(o/i|0,t[o],t[o+1],r);if(r&&Ir(r,r.next))Mo(r),r=r.next;return r}function Us(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(Ir(n,n.next)||Fe(n.prev,n,n.next)===0)){if(Mo(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function bo(t,e,n,i,s,r,o){if(!t)return;if(!o&&r)J_(t,i,s,r);let a=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(r?H_(t,i,s,r):G_(t)){e.push(l.i,t.i,c.i),Mo(t),t=c.next,a=c.next;continue}if(t=c,t===a){if(!o)bo(Us(t),e,n,i,s,r,1);else if(o===1)t=V_(Us(t),e),bo(t,e,n,i,s,r,2);else if(o===2)W_(t,e,n,i,s,r);break}}}function G_(t){let e=t.prev,n=t,i=t.next;if(Fe(e,n,i)>=0)return!1;let s=e.x,r=n.x,o=i.x,a=e.y,l=n.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),g=Math.max(a,l,c),x=i.next;while(x!==e){if(x.x>=h&&x.x<=u&&x.y>=d&&x.y<=g&&po(s,a,r,l,o,c,x.x,x.y)&&Fe(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function H_(t,e,n,i){let s=t.prev,r=t,o=t.next;if(Fe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,g=Math.min(a,l,c),x=Math.min(h,d,u),w=Math.max(a,l,c),m=Math.max(h,d,u),_=fh(g,x,e,n,i),p=fh(w,m,e,n,i),{prevZ:v,nextZ:M}=t;while(v&&v.z>=_&&M&&M.z<=p){if(v.x>=g&&v.x<=w&&v.y>=x&&v.y<=m&&v!==s&&v!==o&&po(a,h,l,d,c,u,v.x,v.y)&&Fe(v.prev,v,v.next)>=0)return!1;if(v=v.prevZ,M.x>=g&&M.x<=w&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&po(a,h,l,d,c,u,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}while(v&&v.z>=_){if(v.x>=g&&v.x<=w&&v.y>=x&&v.y<=m&&v!==s&&v!==o&&po(a,h,l,d,c,u,v.x,v.y)&&Fe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}while(M&&M.z<=p){if(M.x>=g&&M.x<=w&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&po(a,h,l,d,c,u,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function V_(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!Ir(i,s)&&cm(i,n,n.next,s)&&So(i,s)&&So(s,i))e.push(i.i,n.i,s.i),Mo(n),Mo(n.next),n=t=s;n=n.next}while(n!==t);return Us(n)}function W_(t,e,n,i,s,r){let o=t;do{let a=o.next.next;while(a!==o.prev){if(o.i!==a.i&&Q_(o,a)){let l=hm(o,a);o=Us(o,o.next),l=Us(l,l.next),bo(o,e,n,i,s,r,0),bo(l,e,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==t)}function X_(t,e,n,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:t.length,c=am(t,a,l,i,!1);if(c===c.next)c.steiner=!0;s.push(j_(c))}s.sort(q_);for(let r=0;r<s.length;r++)n=Y_(s[r],n);return n}function q_(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function Y_(t,e){let n=Z_(t,e);if(!n)return e;let i=hm(n,t);return Us(i,i.next),Us(n,n.next)}function Z_(t,e){let n=e,{x:i,y:s}=t,r=-1/0,o;if(Ir(t,n))return n;do{if(Ir(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,o=n.x<n.next.x?n:n.next,d===i)return o}}n=n.next}while(n!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&lm(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(So(n,t)&&(d<h||d===h&&(n.x>o.x||n.x===o.x&&$_(o,n))))o=n,h=d}n=n.next}while(n!==a);return o}function $_(t,e){return Fe(t.prev,t,e.prev)<0&&Fe(e.next,t,t.next)<0}function J_(t,e,n,i){let s=t;do{if(s.z===0)s.z=fh(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,K_(s)}function K_(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let o=i,a=0;for(let c=0;c<n;c++)if(a++,o=o.nextZ,!o)break;let l=n;while(a>0||l>0&&o){if(a!==0&&(l===0||!o||i.z<=o.z))s=i,i=i.nextZ,a--;else s=o,o=o.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=o}r.nextZ=null,n*=2}while(e>1);return t}function fh(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function j_(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function lm(t,e,n,i,s,r,o,a){return(s-o)*(e-a)>=(t-o)*(r-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function po(t,e,n,i,s,r,o,a){return!(t===o&&e===a)&&lm(t,e,n,i,s,r,o,a)}function Q_(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!tx(t,e)&&(So(t,e)&&So(e,t)&&ex(t,e)&&(Fe(t.prev,t,e.prev)||Fe(t,e.prev,e))||Ir(t,e)&&Fe(t.prev,t,t.next)>0&&Fe(e.prev,e,e.next)>0)}function Fe(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Ir(t,e){return t.x===e.x&&t.y===e.y}function cm(t,e,n,i){let s=Qa(Fe(t,e,n)),r=Qa(Fe(t,e,i)),o=Qa(Fe(n,i,t)),a=Qa(Fe(n,i,e));if(s!==r&&o!==a)return!0;if(s===0&&ja(t,n,e))return!0;if(r===0&&ja(t,i,e))return!0;if(o===0&&ja(n,t,i))return!0;if(a===0&&ja(n,e,i))return!0;return!1}function ja(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Qa(t){return t>0?1:t<0?-1:0}function tx(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&cm(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function So(t,e){return Fe(t.prev,t,t.next)<0?Fe(t,e,t.next)>=0&&Fe(t,t.prev,e)>=0:Fe(t,e,t.prev)<0||Fe(t,t.next,e)<0}function ex(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function hm(t,e){let n=ph(t.i,t.x,t.y),i=ph(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function $f(t,e,n,i){let s=ph(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Mo(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function ph(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nx(t,e,n,i){let s=0;for(let r=e,o=n-i;r<n;r+=i)s+=(t[o]-t[r])*(t[r+1]+t[o+1]),o=r;return s}class um{static triangulate(t,e,n=2){return z_(t,e,n)}}class Ls{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return Ls.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Jf(t),Kf(n,t);let r=t.length;e.forEach(Jf);for(let a=0;a<e.length;a++)i.push(r),r+=e[a].length,Kf(n,e[a]);let o=um.triangulate(n,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}}function Jf(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function Kf(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Dl extends wn{constructor(t=new us([new ht(0.5,0.5),new ht(-0.5,0.5),new ht(-0.5,-0.5),new ht(0.5,-0.5)]),e={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];r(l)}this.setAttribute("position",new Le(i,3)),this.setAttribute("uv",new Le(s,2)),this.computeVertexNormals();function r(o){let a=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:0.2,g=e.bevelSize!==void 0?e.bevelSize:u-0.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,w=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:ix,p,v=!1,M,E,T,f;if(m){p=m.getSpacedPoints(c),v=!0,d=!1;let tt=m.isCatmullRomCurve3?m.closed:!1;M=m.computeFrenetFrames(c,tt),E=new P,T=new P,f=new P}if(!d)w=0,u=0,g=0,x=0;let S=o.extractPoints(l),{shape:C,holes:D}=S;if(!Ls.isClockWise(C))C=C.reverse();for(let tt=0,at=D.length;tt<at;tt++){let ft=D[tt];if(Ls.isClockWise(ft))D[tt]=ft.reverse()}function V(tt){let wt=tt[0];for(let Et=1;Et<=tt.length;Et++){let Wt=Et%tt.length,Xt=tt[Wt],ce=Xt.x-wt.x,de=Xt.y-wt.y,ye=ce*ce+de*de,N=Math.max(Math.abs(Xt.x),Math.abs(Xt.y),Math.abs(wt.x),Math.abs(wt.y)),Xe=0.000000000000000000010000000000000001*N*N;if(ye<=Xe){tt.splice(Wt,1),Et--;continue}wt=Xt}}V(C),D.forEach(V);let O=D.length,F=C;for(let tt=0;tt<O;tt++){let at=D[tt];C=C.concat(at)}function X(tt,at,ft){if(!at)Qt("ExtrudeGeometry: vec does not exist");return tt.clone().addScaledVector(at,ft)}let Q=C.length;function k(tt,at,ft){let wt,Et,Wt,Xt=tt.x-at.x,ce=tt.y-at.y,de=ft.x-tt.x,ye=ft.y-tt.y,N=Xt*Xt+ce*ce,Xe=Xt*ye-ce*de;if(Math.abs(Xe)>Number.EPSILON){let re=Math.sqrt(N),Ge=Math.sqrt(de*de+ye*ye),vt=at.x-ce/re,Te=at.y+Xt/re,jt=ft.x-ye/Ge,ne=ft.y+de/Ge,qe=((jt-vt)*ye-(ne-Te)*de)/(Xt*ye-ce*de);wt=vt+Xt*qe-tt.x,Et=Te+ce*qe-tt.y;let A=wt*wt+Et*Et;if(A<=2)return new ht(wt,Et);else Wt=Math.sqrt(A/2)}else{let re=!1;if(Xt>Number.EPSILON){if(de>Number.EPSILON)re=!0}else if(Xt<-Number.EPSILON){if(de<-Number.EPSILON)re=!0}else if(Math.sign(ce)===Math.sign(ye))re=!0;if(re)wt=-ce,Et=Xt,Wt=Math.sqrt(N);else wt=Xt,Et=ce,Wt=Math.sqrt(N/2)}return new ht(wt/Wt,Et/Wt)}let et=[];for(let tt=0,at=F.length,ft=at-1,wt=tt+1;tt<at;tt++,ft++,wt++){if(ft===at)ft=0;if(wt===at)wt=0;et[tt]=k(F[tt],F[ft],F[wt])}let G=[],Y,Tt=et.concat();for(let tt=0,at=O;tt<at;tt++){let ft=D[tt];Y=[];for(let wt=0,Et=ft.length,Wt=Et-1,Xt=wt+1;wt<Et;wt++,Wt++,Xt++){if(Wt===Et)Wt=0;if(Xt===Et)Xt=0;Y[wt]=k(ft[wt],ft[Wt],ft[Xt])}G.push(Y),Tt=Tt.concat(Y)}let Mt;if(w===0)Mt=Ls.triangulateShape(F,D);else{let tt=[],at=[];for(let ft=0;ft<w;ft++){let wt=ft/w,Et=u*Math.cos(wt*Math.PI/2),Wt=g*Math.sin(wt*Math.PI/2)+x;for(let Xt=0,ce=F.length;Xt<ce;Xt++){let de=X(F[Xt],et[Xt],Wt);if(dt(de.x,de.y,-Et),wt===0)tt.push(de)}for(let Xt=0,ce=O;Xt<ce;Xt++){let de=D[Xt];Y=G[Xt];let ye=[];for(let N=0,Xe=de.length;N<Xe;N++){let re=X(de[N],Y[N],Wt);if(dt(re.x,re.y,-Et),wt===0)ye.push(re)}if(wt===0)at.push(ye)}}Mt=Ls.triangulateShape(tt,at)}let K=Mt.length,lt=g+x;for(let tt=0;tt<Q;tt++){let at=d?X(C[tt],Tt[tt],lt):C[tt];if(!v)dt(at.x,at.y,0);else T.copy(M.normals[0]).multiplyScalar(at.x),E.copy(M.binormals[0]).multiplyScalar(at.y),f.copy(p[0]).add(T).add(E),dt(f.x,f.y,f.z)}for(let tt=1;tt<=c;tt++)for(let at=0;at<Q;at++){let ft=d?X(C[at],Tt[at],lt):C[at];if(!v)dt(ft.x,ft.y,h/c*tt);else T.copy(M.normals[tt]).multiplyScalar(ft.x),E.copy(M.binormals[tt]).multiplyScalar(ft.y),f.copy(p[tt]).add(T).add(E),dt(f.x,f.y,f.z)}for(let tt=w-1;tt>=0;tt--){let at=tt/w,ft=u*Math.cos(at*Math.PI/2),wt=g*Math.sin(at*Math.PI/2)+x;for(let Et=0,Wt=F.length;Et<Wt;Et++){let Xt=X(F[Et],et[Et],wt);dt(Xt.x,Xt.y,h+ft)}for(let Et=0,Wt=D.length;Et<Wt;Et++){let Xt=D[Et];Y=G[Et];for(let ce=0,de=Xt.length;ce<de;ce++){let ye=X(Xt[ce],Y[ce],wt);if(!v)dt(ye.x,ye.y,h+ft);else dt(ye.x,ye.y+p[c-1].y,p[c-1].x+ft)}}}Lt(),ct();function Lt(){let tt=i.length/3;if(d){let at=0,ft=Q*at;for(let wt=0;wt<K;wt++){let Et=Mt[wt];Kt(Et[2]+ft,Et[1]+ft,Et[0]+ft)}at=c+w*2,ft=Q*at;for(let wt=0;wt<K;wt++){let Et=Mt[wt];Kt(Et[0]+ft,Et[1]+ft,Et[2]+ft)}}else{for(let at=0;at<K;at++){let ft=Mt[at];Kt(ft[2],ft[1],ft[0])}for(let at=0;at<K;at++){let ft=Mt[at];Kt(ft[0]+Q*c,ft[1]+Q*c,ft[2]+Q*c)}}n.addGroup(tt,i.length/3-tt,0)}function ct(){let tt=i.length/3,at=0;ut(F,at),at+=F.length;for(let ft=0,wt=D.length;ft<wt;ft++){let Et=D[ft];ut(Et,at),at+=Et.length}n.addGroup(tt,i.length/3-tt,1)}function ut(tt,at){let ft=tt.length;while(--ft>=0){let wt=ft,Et=ft-1;if(Et<0)Et=tt.length-1;for(let Wt=0,Xt=c+w*2;Wt<Xt;Wt++){let ce=Q*Wt,de=Q*(Wt+1),ye=at+wt+ce,N=at+Et+ce,Xe=at+Et+de,re=at+wt+de;Ht(ye,N,Xe,re)}}}function dt(tt,at,ft){a.push(tt),a.push(at),a.push(ft)}function Kt(tt,at,ft){Ft(tt),Ft(at),Ft(ft);let wt=i.length/3,Et=_.generateTopUV(n,i,wt-3,wt-2,wt-1);Zt(Et[0]),Zt(Et[1]),Zt(Et[2])}function Ht(tt,at,ft,wt){Ft(tt),Ft(at),Ft(wt),Ft(at),Ft(ft),Ft(wt);let Et=i.length/3,Wt=_.generateSideWallUV(n,i,Et-6,Et-3,Et-2,Et-1);Zt(Wt[0]),Zt(Wt[1]),Zt(Wt[3]),Zt(Wt[1]),Zt(Wt[2]),Zt(Wt[3])}function Ft(tt){i.push(a[tt*3+0]),i.push(a[tt*3+1]),i.push(a[tt*3+2])}function Zt(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return sx(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new rl[i.type]().fromJSON(i);return new Dl(n,t.options)}}var ix={generateTopUV:function(t,e,n,i,s){let r=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ht(r,o),new ht(a,l),new ht(c,h)]},generateSideWallUV:function(t,e,n,i,s,r){let o=e[n*3],a=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],g=e[s*3+1],x=e[s*3+2],w=e[r*3],m=e[r*3+1],_=e[r*3+2];if(Math.abs(a-h)<Math.abs(o-c))return[new ht(o,1-l),new ht(c,1-d),new ht(u,1-x),new ht(w,1-_)];else return[new ht(a,1-l),new ht(h,1-d),new ht(g,1-x),new ht(m,1-_)]}};function sx(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class Un extends wn{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=t/o,d=e/a,u=[],g=[],x=[],w=[];for(let m=0;m<c;m++){let _=m*d-r;for(let p=0;p<l;p++){let v=p*h-s;g.push(v,-_,0),x.push(0,0,1),w.push(p/o),w.push(1-m/a)}}for(let m=0;m<a;m++)for(let _=0;_<o;_++){let p=_+l*m,v=_+l*(m+1),M=_+1+l*(m+1),E=_+1+l*m;u.push(p,v,E),u.push(v,M,E)}this.setIndex(u),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(w,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.width,t.height,t.widthSegments,t.heightSegments)}}class je extends wn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],h=new P,d=new P,u=[],g=[],x=[],w=[];for(let m=0;m<=n;m++){let _=[],p=m/n,v=r+p*o,M=t*Math.cos(v),E=Math.sqrt(t*t-M*M),T=0;if(m===0&&r===0)T=0.5/e;else if(m===n&&a===Math.PI)T=-0.5/e;for(let f=0;f<=e;f++){let S=f/e,C=i+S*s;h.x=-E*Math.cos(C),h.y=M,h.z=E*Math.sin(C),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),w.push(S+T,1-p),_.push(l++)}c.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let p=c[m][_+1],v=c[m][_],M=c[m+1][_],E=c[m+1][_+1];if(m!==0||r>0)u.push(p,v,E);if(m!==n-1||a<Math.PI)u.push(v,M,E)}this.setIndex(u),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(w,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ds extends wn{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],d=new P,u=new P,g=new P;for(let x=0;x<=n;x++){let w=r+x/n*o;for(let m=0;m<=i;m++){let _=m/i*s;u.x=(t+e*Math.cos(w))*Math.cos(_),u.y=(t+e*Math.cos(w))*Math.sin(_),u.z=e*Math.sin(w),l.push(u.x,u.y,u.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),g.subVectors(u,d).normalize(),c.push(g.x,g.y,g.z),h.push(m/i),h.push(x/n)}}for(let x=1;x<=n;x++)for(let w=1;w<=i;w++){let m=(i+1)*x+w-1,_=(i+1)*(x-1)+w-1,p=(i+1)*(x-1)+w,v=(i+1)*x+w;a.push(m,_,v),a.push(_,p,v)}this.setIndex(a),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ds(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class En extends wn{constructor(t=new Pl(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new P,a=new P,l=new ht,c=new P,h=[],d=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Le(h,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(u,2));function x(){for(let p=0;p<e;p++)w(p);w(s===!1?e:0),_(),m()}function w(p){c=t.getPointAt(p/e,c);let v=r.normals[p],M=r.binormals[p];for(let E=0;E<=i;E++){let T=E/i*Math.PI*2,f=Math.sin(T),S=-Math.cos(T);a.x=S*v.x+f*M.x,a.y=S*v.y+f*M.y,a.z=S*v.z+f*M.z,a.normalize(),d.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,h.push(o.x,o.y,o.z)}}function m(){for(let p=1;p<=e;p++)for(let v=1;v<=i;v++){let M=(i+1)*(p-1)+(v-1),E=(i+1)*p+(v-1),T=(i+1)*p+v,f=(i+1)*(p-1)+v;g.push(M,E,f),g.push(E,T,f)}}function _(){for(let p=0;p<=e;p++)for(let v=0;v<=i;v++)l.x=p/e,l.y=v/i,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new En(new rl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Ws(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(jf(s))if(s.isRenderTargetTexture)te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(jf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function mn(t){let e={};for(let n=0;n<t.length;n++){let i=Ws(t[n]);for(let s in i)e[s]=i[s]}return e}function jf(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function rx(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Au(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return _e.workingColorSpace}var dm={clone:Ws,merge:mn},ox=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ax=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vi extends cs{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ox,this.fragmentShader=ax,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=rx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new he().setHex(i.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ae().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Ru extends Vi{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Xs extends cs{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Br extends cs{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Cu extends cs{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Pu extends cs{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Tr(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function tl(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class qs{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];if(t<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let o=n+r>>>1;if(t<e[o])r=o;else n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Iu extends qs{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,o=2*e-n;break;case 2402:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,a=2*n-e;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-e)/(i-e),x=g*g,w=x*g,m=-d*w+2*d*x-d*g,_=(1+d)*w+(-1.5-2*d)*x+(-0.5+d)*g+1,p=(-1-u)*w+(1.5+u)*x+0.5*g,v=u*w-u*x;for(let M=0;M!==o;++M)s[M]=m*r[c+M]+_*r[l+M]+p*r[a+M]+v*r[h+M];return s}}class Du extends qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=(n-e)/(i-e),h=1-c;for(let d=0;d!==o;++d)s[d]=r[l+d]*h+r[a+d]*c;return s}}class Lu extends qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Nu extends qs{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let g=(n-e)/(i-e),x=1-g;for(let w=0;w!==o;++w)s[w]=r[l+w]*x+r[a+w]*g;return s}let d=o*2,u=t-1;for(let g=0;g!==o;++g){let x=r[l+g],w=r[a+g],m=u*d+g*2,_=h[m],p=h[m+1],v=t*d+g*2,M=c[v],E=c[v+1],T=cx(n,e,_,M,i);s[g]=fm(T,x,p,E,w)}return s}}function fm(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function lx(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function cx(t,e,n,i,s){let r=(t-e)/(s-e);for(let o=0;o<8;o++){let a=fm(r,e,n,i,s)-t;if(Math.abs(a)<0.0000000001)break;let l=lx(r,e,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class $n{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tr(e,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Tr(t.times,Array),values:Tr(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(tl(t.settings))n.settings={inTangents:Tr(t.settings.inTangents,Array),outTangents:Tr(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Du(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Nu(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(tl(this.settings))Qf(this.settings.inTangents,t),Qf(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(tl(this.settings))tp(this.settings.inTangents,t),tp(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Qt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Qt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){Qt("KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){Qt("KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0){if(K0(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(!i){let h=o*n,d=h-n,u=h+n;for(let g=0;g!==n;++g){let x=e[h+g];if(x!==e[d+g]||x!==e[u+g]){a=!0;break}}}else a=!0;if(a){if(o!==r){t[r]=t[o];let h=o*n,d=r*n;for(let u=0;u!==n;++u)e[d+u]=e[h+u]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)e[a+l]=e[o+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,tl(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Qf(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function tp(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=2301;class Ys extends $n{constructor(t,e,n){super(t,e,n)}}Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=2300;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;class Uu extends $n{constructor(t,e,n,i){super(t,e,n,i)}}Uu.prototype.ValueTypeName="color";class Ou extends $n{constructor(t,e,n,i){super(t,e,n,i)}}Ou.prototype.ValueTypeName="number";class Fu extends qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),l=t*o;for(let c=l+o;l!==c;l+=4)yn.slerpFlat(s,0,r,l-o,r,l,a);return s}}class Ll extends $n{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Fu(this.times,this.values,this.getValueSize(),t)}}Ll.prototype.ValueTypeName="quaternion";Ll.prototype.InterpolantFactoryMethodSmooth=void 0;class Zs extends $n{constructor(t,e,n){super(t,e,n)}}Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=2300;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;class Bu extends $n{constructor(t,e,n,i){super(t,e,n,i)}}Bu.prototype.ValueTypeName="vector";class ku{constructor(t,e,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],g=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var pm=new ku;class zu{constructor(t){if(this.manager=t!==void 0?t:pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}zu.DEFAULT_MATERIAL_NAME="__DEFAULT";class Nl extends vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}var dh=new Ae,ep=new P,np=new P;class Ul{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ep.setFromMatrixPosition(t.matrixWorld),e.position.copy(ep),np.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(np),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(dh,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);e.multiply(dh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var el=new P,nl=new yn,mi=new P;class Ol extends vn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(el,nl,mi),mi.x===1&&mi.y===1&&mi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(el,nl,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(el,nl,mi),mi.x===1&&mi.y===1&&mi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(el,nl,mi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var ss=new P,ip=new ht,sp=new ht;class fn extends Ol{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=Pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mo*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(mo*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ss.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,ip,sp),e.subVectors(sp,ip)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mo*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,e-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=t*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class mm extends Ul{constructor(){super(new fn(90,1,0.5,500));this.isPointLightShadow=!0}}class Fl extends Nl{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new mm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Bl extends Ol{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class gm extends Ul{constructor(){super(new Bl(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class kl extends Nl{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new gm}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var Er=-90,Ar=1;class Fo extends vn{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new fn(Er,Ar,t,e);i.layers=this.layers,this.add(i);let s=new fn(Er,Ar,t,e);s.layers=this.layers,this.add(s);let r=new fn(Er,Ar,t,e);r.layers=this.layers,this.add(r);let o=new fn(Er,Ar,t,e);o.layers=this.layers,this.add(o);let a=new fn(Er,Ar,t,e);a.layers=this.layers,this.add(a);let l=new fn(Er,Ar,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,a]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let w=!1;if(t.isWebGLRenderer===!0)w=t.state.buffers.depth.getReversed();else w=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),w&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),w&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),w&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,3,i),w&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,4,i),w&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),w&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(h,d,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Gu extends fn{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var Hu="\\[\\]\\.:\\/",hx=new RegExp("["+Hu+"]","g"),Vu="[^"+Hu+"]",ux="[^"+Hu.replace("\\.","")+"]",dx=/((?:WC+[\/:])*)/.source.replace("WC",Vu),fx=/(WCOD+)?/.source.replace("WCOD",ux),px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),gx=new RegExp("^"+dx+fx+px+mx+"$"),_x=["material","materials","bones","map"],il=["__proto__","constructor","prototype"];class _m{constructor(t,e,n){let i=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ee{constructor(t,e,n){this.path=e,this.parsedPath=n||Ee.parseTrackName(e),this.node=Ee.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Ee(t,e,n);else return new Ee.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hx,"")}static parseTrackName(t){let e=gx.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(_x.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Ee.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(il.includes(n)||il.includes(e.objectIndex)||il.includes(i)||il.includes(s)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ee.Composite=_m;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RM=new Float32Array(1);class Bo{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ae(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){if(this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(t,n),this.phi=Math.acos(ae(e/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class xm{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}class zl extends Si{constructor(t,e=null){super();this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(this.domElement!==null)this.disconnect();this.domElement=t}disconnect(){}dispose(){}update(){}}function Wu(t,e,n,i){let s=xx(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xx(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)te("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function zm(){let t=null,e=!1,n=null,i=null;function s(r,o){i=t.requestAnimationFrame(s),n(r,o)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function vx(t){let e=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,g=t.createBuffer();t.bindBuffer(c,g),t.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=t.HALF_FLOAT;else if(h instanceof Uint16Array)x=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=t.SHORT;else if(h instanceof Uint32Array)x=t.UNSIGNED_INT;else if(h instanceof Int32Array)x=t.INT;else if(h instanceof Int8Array)x=t.BYTE;else if(h instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(t.bindBuffer(h,l),u.length===0)t.bufferSubData(h,0,d);else{u.sort(s);let g=0;for(let x=1;x<u.length;x++){let w=u[g],m=u[x];if(m.start<=w.start+w.count+1)w.count=Math.max(w.count,m.start+m.count-w.start);else++g,u[g]=m}u.length=g+1;for(let x=0,w=u.length;x<w;x++){let m=u[x];t.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=e.get(l);if(!d||d.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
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
#endif`,Sx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ex=`#ifdef USE_AOMAP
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
#endif`,Ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rx=`#ifdef USE_BATCHING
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
#endif`,Cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lx=`#ifdef USE_IRIDESCENCE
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
#endif`,Nx=`#ifdef USE_BUMPMAP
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vx=`#define PI 3.141592653589793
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
} // validated`,Wx=`vec3 transformedNormal = objectNormal;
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
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$x="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o1=`#ifdef USE_GRADIENTMAP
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
}`,a1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,u1=`#ifdef USE_ANISOTROPY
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
#endif`,d1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g1=`PhysicalMaterial material;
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
#endif`,_1=`uniform sampler2D dfgLUT;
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
}`,x1=`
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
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
#endif`,y1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,S1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C1=`#if defined( USE_POINTS_UV )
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
#endif`,P1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L1=`#if defined( USE_MORPHCOLORS )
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
#endif`,N1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`#ifdef USE_MORPHTARGETS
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
#endif`,O1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H1=`#ifdef USE_NORMALMAP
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
#endif`,V1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sv=`float getShadowMask() {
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
}`,rv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fv=`#ifdef USE_TRANSMISSION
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
#endif`,pv=`#ifdef USE_TRANSMISSION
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var _v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yv=`uniform sampler2D t2D;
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform float backgroundBlurriness;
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`#include <common>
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
}`,Ev=`#if DEPTH_PACKING == 3200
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
}`,Av=`#define DISTANCE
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
}`,Rv=`#define DISTANCE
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`uniform float scale;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,Lv=`#include <common>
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Uv=`#define LAMBERT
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
}`,Ov=`#define LAMBERT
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
}`,Fv=`#define MATCAP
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
}`,Bv=`#define MATCAP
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
}`,kv=`#define NORMAL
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
}`,zv=`#define NORMAL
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
}`,Gv=`#define PHONG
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
}`,Hv=`#define PHONG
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
}`,Vv=`#define STANDARD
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
}`,Wv=`#define STANDARD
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
}`,Xv=`#define TOON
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
}`,qv=`#define TOON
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
}`,Yv=`uniform float size;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,$v=`#include <common>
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
}`,Jv=`uniform vec3 color;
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
}`,Kv=`uniform float rotation;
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
}`,jv=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:yx,alphahash_pars_fragment:bx,alphamap_fragment:Sx,alphamap_pars_fragment:Mx,alphatest_fragment:wx,alphatest_pars_fragment:Tx,aomap_fragment:Ex,aomap_pars_fragment:Ax,batching_pars_vertex:Rx,batching_vertex:Cx,begin_vertex:Px,beginnormal_vertex:Ix,bsdfs:Dx,iridescence_fragment:Lx,bumpmap_pars_fragment:Nx,clipping_planes_fragment:Ux,clipping_planes_pars_fragment:Ox,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Bx,color_fragment:kx,color_pars_fragment:zx,color_pars_vertex:Gx,color_vertex:Hx,common:Vx,defaultnormal_vertex:Wx,displacementmap_pars_vertex:Xx,displacementmap_vertex:qx,emissivemap_fragment:Yx,emissivemap_pars_fragment:Zx,colorspace_fragment:$x,colorspace_pars_fragment:Jx,envmap_fragment:Kx,envmap_common_pars_fragment:jx,envmap_pars_fragment:Qx,envmap_pars_vertex:t1,envmap_physical_pars_fragment:u1,envmap_vertex:e1,fog_vertex:n1,fog_pars_vertex:i1,fog_fragment:s1,fog_pars_fragment:r1,gradientmap_pars_fragment:o1,lightmap_pars_fragment:a1,lights_lambert_fragment:l1,lights_lambert_pars_fragment:c1,lights_pars_begin:h1,lights_toon_fragment:d1,lights_toon_pars_fragment:f1,lights_phong_fragment:p1,lights_phong_pars_fragment:m1,lights_physical_fragment:g1,lights_physical_pars_fragment:_1,lights_fragment_begin:x1,lights_fragment_maps:v1,lights_fragment_end:y1,lightprobes_pars_fragment:b1,logdepthbuf_fragment:S1,logdepthbuf_pars_fragment:M1,logdepthbuf_pars_vertex:w1,logdepthbuf_vertex:T1,map_fragment:E1,map_pars_fragment:A1,map_particle_fragment:R1,map_particle_pars_fragment:C1,metalnessmap_fragment:P1,metalnessmap_pars_fragment:I1,morphinstance_vertex:D1,morphcolor_vertex:L1,morphnormal_vertex:N1,morphtarget_pars_vertex:U1,morphtarget_vertex:O1,normal_fragment_begin:F1,normal_fragment_maps:B1,normal_pars_fragment:k1,normal_pars_vertex:z1,normal_vertex:G1,normalmap_pars_fragment:H1,clearcoat_normal_fragment_begin:V1,clearcoat_normal_fragment_maps:W1,clearcoat_pars_fragment:X1,iridescence_pars_fragment:q1,opaque_fragment:Y1,packing:Z1,premultiplied_alpha_fragment:$1,project_vertex:J1,dithering_fragment:K1,dithering_pars_fragment:j1,roughnessmap_fragment:Q1,roughnessmap_pars_fragment:tv,shadowmap_pars_fragment:ev,shadowmap_pars_vertex:nv,shadowmap_vertex:iv,shadowmask_pars_fragment:sv,skinbase_vertex:rv,skinning_pars_vertex:ov,skinning_vertex:av,skinnormal_vertex:lv,specularmap_fragment:cv,specularmap_pars_fragment:hv,tonemapping_fragment:uv,tonemapping_pars_fragment:dv,transmission_fragment:fv,transmission_pars_fragment:pv,uv_pars_fragment:mv,uv_pars_vertex:gv,uv_vertex:_v,worldpos_vertex:xv,background_vert:vv,background_frag:yv,backgroundCube_vert:bv,backgroundCube_frag:Sv,cube_vert:Mv,cube_frag:wv,depth_vert:Tv,depth_frag:Ev,distance_vert:Av,distance_frag:Rv,equirect_vert:Cv,equirect_frag:Pv,linedashed_vert:Iv,linedashed_frag:Dv,meshbasic_vert:Lv,meshbasic_frag:Nv,meshlambert_vert:Uv,meshlambert_frag:Ov,meshmatcap_vert:Fv,meshmatcap_frag:Bv,meshnormal_vert:kv,meshnormal_frag:zv,meshphong_vert:Gv,meshphong_frag:Hv,meshphysical_vert:Vv,meshphysical_frag:Wv,meshtoon_vert:Xv,meshtoon_frag:qv,points_vert:Yv,points_frag:Zv,shadow_vert:$v,shadow_frag:Jv,sprite_vert:Kv,sprite_frag:jv};class Wl extends qn{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ml(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Yn(5,5,5),s=new Vi({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Os});s.uniforms.tEquirect.value=e;let r=new ke(i,s),o=e.minFilter;if(e.minFilter===Ur)e.minFilter=Xn;return new Fo(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class Zu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fo(1,10,null),this._boxMesh=new ke(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===Fs||t.mapping===as){if(this._cubemapMaterial===null)this._cubemapMaterial=ym(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=vm(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=ym(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=vm(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Vl(t,e,n){return new Wl(t,{minFilter:Ur,generateMipmaps:e,type:bi,colorSpace:hu,depthBuffer:n})}function zr(t,e,n){return new Vi({name:t,uniforms:e,vertexShader:ue.cube_vert,fragmentShader:n,side:pn,blending:Os,depthTest:!1,depthWrite:!1})}function vm(t){return zr(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ym(t){return zr(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qv=256,bm=256,ty=512;class Gm{constructor(t){this._cubeMapGenerator=new Zu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Po(6/s),16),Qv),o=Math.min(2*r,bm),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Vl(r,!1,!1),n.texture.minFilter=Xn;let h=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=ey();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Fs||t.mapping===as?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Po(i),bm),ty);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Vl(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function ey(){return zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new ht(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},wi={basic:{uniforms:mn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:mn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:mn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:mn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:mn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new he(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:mn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:mn([Pt.points,Pt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:mn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:mn([Pt.common,Pt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:mn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:mn([Pt.sprite,Pt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:mn([Pt.common,Pt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:mn([Pt.lights,Pt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};wi.physical={uniforms:mn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Gl={r:0,b:0,g:0},ny=new Ae,Hm=new ie;Hm.set(-1,0,0,0,1,0,0,0,1);function iy(t,e,n,i,s,r){let o=new he(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,g=new WeakMap,x=null;function w(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let f=T.mapping;if((f===Fs||f===as||f===Ao||f===Ro)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1)T=m(E);else T=e.get(T)}return T}function m(E){let T=E.background,f=g.get(E);if(f===void 0)f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},g.set(E,f);let S=E.backgroundBlurriness;if(f.texture!==T||f.version!==T.pmremVersion||f.blurriness!==S){let C=T.image;if(!(C&&(T.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;if(x===null)x=new Gm(t);if(f.renderTarget=x.fromTexture(T,S,f.renderTarget),f.texture!==T){if(f.texture!==null)f.texture.removeEventListener("dispose",f.onTextureDispose);T.addEventListener("dispose",f.onTextureDispose),f.texture=T}f.version=T.pmremVersion,f.blurriness=S}return f.renderTarget.texture}function _(E){let T=!1,f=w(E);if(f===null)v(o,a);else if(f&&f.isColor)v(f,1),T=!0;let S=t.xr.getEnvironmentBlendMode();if(S==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(S==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||T)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function p(E,T){let f=w(T);if(f&&f.isCubeTexture){if(c===void 0)c=new ke(new Yn(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:Ws(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ny.makeRotationFromEuler(T.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Hm);if(c.material.toneMapped=_e.getTransfer(f.colorSpace)!==Pe,h!==f||d!==f.version||u!==t.toneMapping)c.material.needsUpdate=!0,h=f,d=f.version,u=t.toneMapping;c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)}else if(f&&f.isTexture){if(l===void 0)l=new ke(new Un(2,2),new Vi({name:"BackgroundMaterial",uniforms:Ws(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=_e.getTransfer(f.colorSpace)!==Pe,f.matrixAutoUpdate===!0)f.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(f.matrix),h!==f||d!==f.version||u!==t.toneMapping)l.material.needsUpdate=!0,h=f,d=f.version,u=t.toneMapping;l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)}}function v(E,T){E.getRGB(Gl,Au(t)),n.buffers.color.setClear(Gl.r,Gl.g,Gl.b,T,r)}function M(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(g=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return o},setClearColor:function(E,T=1){o.set(E),a=T,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,v(o,a)},render:_,addToRenderList:p,dispose:M}}function sy(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(I,V,O,F,X){let Q=!1,k=d(I,F,O,V);if(r!==k)r=k,c(r.object);if(Q=g(I,F,O,X),Q)x(I,F,O,X);if(X!==null)e.update(X,t.ELEMENT_ARRAY_BUFFER);if(Q||o){if(o=!1,M(I,V,O,F),X!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(X).buffer)}}function l(){return t.createVertexArray()}function c(I){return t.bindVertexArray(I)}function h(I){return t.deleteVertexArray(I)}function d(I,V,O,F){let X=F.wireframe===!0,Q=i[V.id];if(Q===void 0)Q={},i[V.id]=Q;let k=I.isInstancedMesh===!0?I.id:0,et=Q[k];if(et===void 0)et={},Q[k]=et;let G=et[O.id];if(G===void 0)G={},et[O.id]=G;let Y=G[X];if(Y===void 0)Y=u(l()),G[X]=Y;return Y}function u(I){let V=[],O=[],F=[];for(let X=0;X<n;X++)V[X]=0,O[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:O,attributeDivisors:F,object:I,attributes:{},index:null}}function g(I,V,O,F){let X=r.attributes,Q=V.attributes,k=0,et=O.getAttributes();for(let G in et)if(et[G].location>=0){let Tt=X[G],Mt=Q[G];if(Mt===void 0){if(G==="instanceMatrix"&&I.instanceMatrix)Mt=I.instanceMatrix;if(G==="instanceColor"&&I.instanceColor)Mt=I.instanceColor}if(Tt===void 0)return!0;if(Tt.attribute!==Mt)return!0;if(Mt&&Tt.data!==Mt.data)return!0;k++}if(r.attributesNum!==k)return!0;if(r.index!==F)return!0;return!1}function x(I,V,O,F){let X={},Q=V.attributes,k=0,et=O.getAttributes();for(let G in et)if(et[G].location>=0){let Tt=Q[G];if(Tt===void 0){if(G==="instanceMatrix"&&I.instanceMatrix)Tt=I.instanceMatrix;if(G==="instanceColor"&&I.instanceColor)Tt=I.instanceColor}let Mt={};if(Mt.attribute=Tt,Tt&&Tt.data)Mt.data=Tt.data;X[G]=Mt,k++}r.attributes=X,r.attributesNum=k,r.index=F}function w(){let I=r.newAttributes;for(let V=0,O=I.length;V<O;V++)I[V]=0}function m(I){_(I,0)}function _(I,V){let O=r.newAttributes,F=r.enabledAttributes,X=r.attributeDivisors;if(O[I]=1,F[I]===0)t.enableVertexAttribArray(I),F[I]=1;if(X[I]!==V)t.vertexAttribDivisor(I,V),X[I]=V}function p(){let I=r.newAttributes,V=r.enabledAttributes;for(let O=0,F=V.length;O<F;O++)if(V[O]!==I[O])t.disableVertexAttribArray(O),V[O]=0}function v(I,V,O,F,X,Q,k){if(k===!0)t.vertexAttribIPointer(I,V,O,X,Q);else t.vertexAttribPointer(I,V,O,F,X,Q)}function M(I,V,O,F){w();let X=F.attributes,Q=O.getAttributes(),k=V.defaultAttributeValues;for(let et in Q){let G=Q[et];if(G.location>=0){let Y=X[et];if(Y===void 0){if(et==="instanceMatrix"&&I.instanceMatrix)Y=I.instanceMatrix;if(et==="instanceColor"&&I.instanceColor)Y=I.instanceColor}if(Y!==void 0){let Tt=Y.normalized,Mt=Y.itemSize,K=e.get(Y);if(K===void 0)continue;let{buffer:lt,type:Lt,bytesPerElement:ct}=K,ut=Lt===t.INT||Lt===t.UNSIGNED_INT||Y.gpuType===Ah;if(Y.isInterleavedBufferAttribute){let dt=Y.data,Kt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Ht=Y.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Ft=0;Ft<G.locationSize;Ft++)_(G.location+Ft,dt.meshPerAttribute);if(I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=dt.meshPerAttribute*dt.count}else for(let Ft=0;Ft<G.locationSize;Ft++)m(G.location+Ft);t.bindBuffer(t.ARRAY_BUFFER,lt);for(let Ft=0;Ft<G.locationSize;Ft++)v(G.location+Ft,Mt/G.locationSize,Lt,Tt,Kt*ct,(Ht+Mt/G.locationSize*Ft)*ct,ut)}else{if(Y.isInstancedBufferAttribute){for(let dt=0;dt<G.locationSize;dt++)_(G.location+dt,Y.meshPerAttribute);if(I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=Y.meshPerAttribute*Y.count}else for(let dt=0;dt<G.locationSize;dt++)m(G.location+dt);t.bindBuffer(t.ARRAY_BUFFER,lt);for(let dt=0;dt<G.locationSize;dt++)v(G.location+dt,Mt/G.locationSize,Lt,Tt,Mt*ct,Mt/G.locationSize*dt*ct,ut)}}else if(k!==void 0){let Tt=k[et];if(Tt!==void 0)switch(Tt.length){case 2:t.vertexAttrib2fv(G.location,Tt);break;case 3:t.vertexAttrib3fv(G.location,Tt);break;case 4:t.vertexAttrib4fv(G.location,Tt);break;default:t.vertexAttrib1fv(G.location,Tt)}}}}p()}function E(){C();for(let I in i){let V=i[I];for(let O in V){let F=V[O];for(let X in F){let Q=F[X];for(let k in Q)h(Q[k].object),delete Q[k];delete F[X]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;let V=i[I.id];for(let O in V){let F=V[O];for(let X in F){let Q=F[X];for(let k in Q)h(Q[k].object),delete Q[k];delete F[X]}}delete i[I.id]}function f(I){for(let V in i){let O=i[V];for(let F in O){let X=O[F];if(X[I.id]===void 0)continue;let Q=X[I.id];for(let k in Q)h(Q[k].object),delete Q[k];delete X[I.id]}}}function S(I){for(let V in i){let O=i[V],F=I.isInstancedMesh===!0?I.id:0,X=O[F];if(X===void 0)continue;for(let Q in X){let k=X[Q];for(let et in k)h(k[et].object),delete k[et];delete X[Q]}if(delete O[F],Object.keys(O).length===0)delete i[V]}}function C(){if(D(),o=!0,r===s)return;r=s,c(r.object)}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:D,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:f,initAttributes:w,enableAttribute:m,disableUnusedAttributes:p}}function ry(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;t.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function oy(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){if(f!==ki&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(f){let S=f===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(f!==oi&&f!==yi&&!S&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(f){if(f==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";f="mediump"}if(f==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),p=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),T=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:p,maxVaryings:v,maxFragmentUniforms:M,maxSamples:E,samples:T}}function ay(t){let e=this,n=null,i=0,s=!1,r=!1,o=new Vn,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let g=d.length!==0||u||i!==0||s;return s=u,i=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,g){let{clippingPlanes:x,clipIntersection:w,clipShadows:m}=d,_=t.get(d);if(!s||x===null||x.length===0||r&&!m)if(r)h(null);else c();else{let p=r?0:i,v=p*4,M=_.clippingState||null;l.value=M,M=h(x,u,v,g);for(let E=0;E!==v;++E)M[E]=n[E];_.clippingState=M,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=p}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(d,u,g,x){let w=d!==null?d.length:0,m=null;if(w!==0){if(m=l.value,x!==!0||m===null){let _=g+w*4,p=u.matrixWorldInverse;if(a.getNormalMatrix(p),m===null||m.length<_)m=new Float32Array(_);for(let v=0,M=g;v!==w;++v,M+=4)o.copy(d[v]).applyMatrix4(p,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,m}}var Sm=256,ly=3,cy=20,Vm=256,Wm=16,hy=3,uy=new P,dy=new he;class kr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:o=uy}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:g}=a,x=t.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,x===null)t.background=a.getClearColor(dy);let w=new Fo(n,i,c);if(w.position.copy(o),w.update(a,t),a.autoClear=h,a.autoClearColor=d,a.autoClearDepth=u,a.autoClearStencil=g,t.background=x,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Sm,Po(t))}_fromTexture(t,e){if(t.mapping===Fs||t.mapping===as)this._setSize(t.image.length===0?Sm:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vl(t,!1,!1),n=Math.log2(t)-ly;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Vl(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=fy(),this._integrationMaterial=py();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Wm);for(let r=0;r<=n;r++){let o=kr.lodToRoughness(r,n);if(r>n-hy)s.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let a=o>0?Math.log2(e)+0.5*Math.log2(6/(Vm*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=my();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function fy(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vm}u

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
	`)}function py(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wm}},`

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
	`)}function my(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cy}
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
	`)}function gy(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,g=!1){if(u===null||u===void 0)return null;if(g)return o(u);return r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Ao||g===Ro)if(e.has(u)){let x=e.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let w=new Wl(x.height);return w.fromEquirectangularTexture(t,u),e.set(u,w),u.addEventListener("dispose",c),a(w.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,x=g===Ao||g===Ro,w=g===Fs||g===as;if(x||w){let m=n.get(u),_=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_){if(i===null)i=new kr(t);return m=x?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),m.texture}else if(m!==void 0)return m.texture;else{let p=u.image;if(x&&p&&p.height>0||w&&p&&l(p)){if(i===null)i=new kr(t);return m=x?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),u.addEventListener("dispose",h),m.texture}else return null}}}return u}function a(u,g){if(g===Ao)u.mapping=Fs;else if(g===Ro)u.mapping=as;return u}function l(u){let g=0,x=6;for(let w=0;w<x;w++)if(u[w]!==void 0)g++;return g===x}function c(u){let g=u.target;g.removeEventListener("dispose",c);let x=e.get(g);if(x!==void 0)e.delete(g),x.dispose()}function h(u){let g=u.target;g.removeEventListener("dispose",h);let x=n.get(g);if(x!==void 0)n.delete(g),x.dispose()}function d(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function _y(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)gi("WebGLRenderer: "+i+" extension not supported.");return s}}}function xy(t,e,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((x)=>delete s[x]);function a(x){l(x.target)}function l(x){if(x.index!==null)e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let w=r.get(x);if(w)e.remove(w),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,w){if(s[w.id]!==void 0)return w;return w.addEventListener("dispose",a),s[w.id]=new WeakRef(w),o.register(w,w.id,w),n.memory.geometries++,w}function h(x){let w=x.attributes;for(let m in w)e.update(w[m],t.ARRAY_BUFFER)}function d(x){let w=x.index,m=x.attributes.position,_=0;if(m===void 0)return;let p=w!==null?w.count:m.count-1,M=new(m.count>=65535?vl:xl)(Math.ceil(p/3)*6,1),E=M.array;if(w!==null){let f=w.array;_=w.version;for(let S=0,C=0;S<p;S+=3){let D=f[S+0],I=f[S+1],V=f[S+2];E[C++]=D,E[C++]=I,E[C++]=I,E[C++]=V,E[C++]=V,E[C++]=D}}else{_=m.version;for(let f=0,S=0;f<p;f+=3){let C=f+0,D=f+1,I=f+2;E[S++]=C,E[S++]=D,E[S++]=D,E[S++]=I,E[S++]=I,E[S++]=C}}M.version=_;let T=r.get(x);if(T)e.remove(T);r.set(x,M)}function u(x){let w=r.get(x);if(w){let m=x.index;if(m!==null){if(w.version<m.version)d(x)}}else d(x);return r.get(x)}function g(){for(let x in s){let w=s[x].deref();if(w!==void 0)l(w)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function vy(t,e,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){t.drawElements(i,u,r,d*o),n.update(u,i,1)}function c(d,u,g){if(g===0)return;t.drawElementsInstanced(i,u,r,d*o,g),n.update(u,i,g)}function h(d,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,g);let w=0;for(let m=0;m<g;m++)w+=u[m];n.update(w,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yy(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function by(t,e,n){let i=new WeakMap,s=new Ne;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let C=function(){f.dispose(),i.delete(a),a.removeEventListener("dispose",C)};if(u!==void 0)u.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],p=a.morphAttributes.color||[],v=0;if(g===!0)v=1;if(x===!0)v=2;if(w===!0)v=3;let M=a.attributes.position.count*v,E=1;if(M>e.maxTextureSize)E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize;let T=new Float32Array(M*E*4*d),f=new gl(T,M,E,d);f.type=yi,f.needsUpdate=!0;let S=v*4;for(let D=0;D<d;D++){let I=m[D],V=_[D],O=p[D],F=M*E*4*D;for(let X=0;X<I.count;X++){let Q=X*S;if(g===!0)s.fromBufferAttribute(I,X),T[F+Q+0]=s.x,T[F+Q+1]=s.y,T[F+Q+2]=s.z,T[F+Q+3]=0;if(x===!0)s.fromBufferAttribute(V,X),T[F+Q+4]=s.x,T[F+Q+5]=s.y,T[F+Q+6]=s.z,T[F+Q+7]=0;if(w===!0)s.fromBufferAttribute(O,X),T[F+Q+8]=s.x,T[F+Q+9]=s.y,T[F+Q+10]=s.z,T[F+Q+11]=O.itemSize===4?s.w:1}}u={count:d,texture:f,size:new ht(M,E)},i.set(a,u),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let g=0;for(let w=0;w<c.length;w++)g+=c[w];let x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function Sy(t,e,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h)e.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let g=c.skeleton;if(r.get(g)!==h)g.update(),r.set(g,h)}return u}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var My={[yh]:"LINEAR_TONE_MAPPING",[bh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[Eo]:"ACES_FILMIC_TONE_MAPPING",[wh]:"AGX_TONE_MAPPING",[Th]:"NEUTRAL_TONE_MAPPING",[Mh]:"CUSTOM_TONE_MAPPING"};function wy(t,e,n,i,s,r){let o=new qn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new wn;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let d=new Ru({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ke(h,d),g=new Bl(-1,1,1,-1,0,1),x=null,w=null,m=!1,_,p=null,v=[],M=!1,E=performance.now();this.setSize=function(T,f){if(o.setSize(T,f),a!==null)a.setSize(T,f);if(l!==null)l.setSize(T,f);for(let S=0;S<v.length;S++){let C=v[S];if(C.setSize)C.setSize(T,f)}},this.setEffects=function(T){v=T,M=v.length>0&&v[0].isRenderPass===!0;let{width:f,height:S}=o;if(v.length>0&&a===null)a=new qn(f,S,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new qn(f,S,{type:bi,depthBuffer:!1,stencilBuffer:!1});let C=s===!0&&v.some((D)=>D.needsDepthTexture===!0);if(C!==(o.depthTexture!==null)){if(C===!0&&c===null){if(c=new hs(f,S),r===!0)c.format=zi,c.type=Bs}o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C}for(let D=0;D<v.length;D++){let I=v[D];if(I.setSize)I.setSize(f,S);if(C&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(T,f){if(m)return!1;if(T.toneMapping===vi&&v.length===0)return!1;if(p=f,f!==null){let{width:S,height:C}=f;if(o.width!==S||o.height!==C)this.setSize(S,C)}if(M===!1)T.setRenderTarget(o);return _=T.toneMapping,T.toneMapping=vi,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=_,m=!0;let f=performance.now(),S=(f-E)/1000;E=f;let C=o,D=a;for(let I=0;I<v.length;I++){let V=v[I];if(V.enabled===!1)continue;if(V.render(T,D,C,S),V.needsSwap!==!1)C=D,D=D===a?l:a}if(x!==T.outputColorSpace||w!==T.toneMapping){if(x=T.outputColorSpace,w=T.toneMapping,d.defines={},_e.getTransfer(x)===Pe)d.defines.SRGB_TRANSFER="";let I=My[w];if(I)d.defines[I]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,T.setRenderTarget(p),T.render(u,g),p=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var Xm=new sn,qm=new hs(1,1),Ym=new Tl(1),Zm=new gl,$m=new Mu,Jm=new Ml,Mm=[],wm=[],Tm=new Float32Array(16),Em=new Float32Array(9),Am=new Float32Array(4);function Gr(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Mm[s];if(r===void 0)r=new Float32Array(s),Mm[s]=r;if(e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function Ze(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function $e(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Xl(t,e){let n=wm[e];if(n===void 0)n=new Int32Array(e),wm[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Ty(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function Ey(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ze(n,e))return;t.uniform2fv(this.addr,e),$e(n,e)}}function Ay(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Ze(n,e))return;t.uniform3fv(this.addr,e),$e(n,e)}}function Ry(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ze(n,e))return;t.uniform4fv(this.addr,e),$e(n,e)}}function Cy(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ze(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),$e(n,e)}else{if(Ze(n,i))return;Am.set(i),t.uniformMatrix2fv(this.addr,!1,Am),$e(n,i)}}function Py(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ze(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),$e(n,e)}else{if(Ze(n,i))return;Em.set(i),t.uniformMatrix3fv(this.addr,!1,Em),$e(n,i)}}function Iy(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ze(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),$e(n,e)}else{if(Ze(n,i))return;Tm.set(i),t.uniformMatrix4fv(this.addr,!1,Tm),$e(n,i)}}function Dy(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function Ly(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ze(n,e))return;t.uniform2iv(this.addr,e),$e(n,e)}}function Ny(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Ze(n,e))return;t.uniform3iv(this.addr,e),$e(n,e)}}function Uy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ze(n,e))return;t.uniform4iv(this.addr,e),$e(n,e)}}function Oy(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function Fy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ze(n,e))return;t.uniform2uiv(this.addr,e),$e(n,e)}}function By(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Ze(n,e))return;t.uniform3uiv(this.addr,e),$e(n,e)}}function ky(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ze(n,e))return;t.uniform4uiv(this.addr,e),$e(n,e)}}function ql(t){if(t.version===0)t.compareFunction=pu,t.needsUpdate=!0;return t}function zy(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=ql(qm);else r=Xm;n.setTexture2D(e||r,s)}function Gy(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||$m,s)}function Hy(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=ql(Ym);else r=Jm;n.setTextureCube(e||r,s)}function Vy(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||Zm,s)}function Wy(t){switch(t){case 5126:return Ty;case 35664:return Ey;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Py;case 35676:return Iy;case 5124:case 35670:return Dy;case 35667:case 35671:return Ly;case 35668:case 35672:return Ny;case 35669:case 35673:return Uy;case 5125:return Oy;case 36294:return Fy;case 36295:return By;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Vy}}function Xy(t,e){t.uniform1fv(this.addr,e)}function qy(t,e){let n=Gr(e,this.size,2);t.uniform2fv(this.addr,n)}function Yy(t,e){let n=Gr(e,this.size,3);t.uniform3fv(this.addr,n)}function Zy(t,e){let n=Gr(e,this.size,4);t.uniform4fv(this.addr,n)}function $y(t,e){let n=Gr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Jy(t,e){let n=Gr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Ky(t,e){let n=Gr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function jy(t,e){t.uniform1iv(this.addr,e)}function Qy(t,e){t.uniform2iv(this.addr,e)}function tb(t,e){t.uniform3iv(this.addr,e)}function eb(t,e){t.uniform4iv(this.addr,e)}function nb(t,e){t.uniform1uiv(this.addr,e)}function ib(t,e){t.uniform2uiv(this.addr,e)}function sb(t,e){t.uniform3uiv(this.addr,e)}function rb(t,e){t.uniform4uiv(this.addr,e)}function ob(t,e,n){let i=this.cache,s=e.length,r=Xl(n,s);if(!Ze(i,r))t.uniform1iv(this.addr,r),$e(i,r);let o;if(this.type===t.SAMPLER_2D_SHADOW)o=ql(qm);else o=Xm;for(let a=0;a!==s;++a)n.setTexture2D(e[a]||o,r[a])}function ab(t,e,n){let i=this.cache,s=e.length,r=Xl(n,s);if(!Ze(i,r))t.uniform1iv(this.addr,r),$e(i,r);for(let o=0;o!==s;++o)n.setTexture3D(e[o]||$m,r[o])}function lb(t,e,n){let i=this.cache,s=e.length,r=Xl(n,s);if(!Ze(i,r))t.uniform1iv(this.addr,r),$e(i,r);let o;if(this.type===t.SAMPLER_CUBE_SHADOW)o=ql(Ym);else o=Jm;for(let a=0;a!==s;++a)n.setTextureCube(e[a]||o,r[a])}function cb(t,e,n){let i=this.cache,s=e.length,r=Xl(n,s);if(!Ze(i,r))t.uniform1iv(this.addr,r),$e(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||Zm,r[o])}function hb(t){switch(t){case 5126:return Xy;case 35664:return qy;case 35665:return Yy;case 35666:return Zy;case 35674:return $y;case 35675:return Jy;case 35676:return Ky;case 5124:case 35670:return jy;case 35667:case 35671:return Qy;case 35668:case 35672:return tb;case 35669:case 35673:return eb;case 5125:return nb;case 36294:return ib;case 36295:return sb;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return ob;case 35679:case 36299:case 36307:return ab;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return cb}}class Km{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wy(e.type)}}class jm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hb(e.type)}}class Qm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(t,e[o.id],n)}}}var Xu=/(\w+)(\])?(\[|\.)?/g;function Rm(t,e){t.seq.push(e),t.map[e.id]=e}function ub(t,e,n){let i=t.name,s=i.length;Xu.lastIndex=0;while(!0){let r=Xu.exec(i),o=Xu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){Rm(n,c===void 0?new Km(a,t,e):new jm(a,t,e));break}else{let d=n.map[a];if(d===void 0)d=new Qm(a),Rm(n,d);n=d}}}class Go{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=t.getActiveUniform(e,r),a=t.getUniformLocation(e,o.name);ub(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let o=e[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function Cm(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var db=37297,fb=0;function pb(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Pm=new ie;function mb(t){_e._getMatrix(Pm,_e.workingColorSpace,t);let e=`mat3( ${Pm.elements.map((n)=>n.toFixed(4))} )`;switch(_e.getTransfer(t)){case uu:return[e,"LinearTransferOETF"];case Pe:return[e,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Im(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+pb(t.getShaderSource(e),a)}else return r}function gb(t,e){let n=mb(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _b={[yh]:"Linear",[bh]:"Reinhard",[Sh]:"Cineon",[Eo]:"ACESFilmic",[wh]:"AgX",[Th]:"Neutral",[Mh]:"Custom"};function xb(t,e){let n=_b[e];if(n===void 0)return te("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Hl=new P;function vb(){_e.getLuminanceCoefficients(Hl);let t=Hl.x.toFixed(4),e=Hl.y.toFixed(4),n=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function yb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function bb(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function Sb(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;if(r.type===t.FLOAT_MAT2)a=2;if(r.type===t.FLOAT_MAT3)a=3;if(r.type===t.FLOAT_MAT4)a=4;n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function zo(t){return t!==""}function Dm(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(t){return t.replace(Mb,wb)}function wb(t,e){let n=ue[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yu(n)}var Tb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nm(t){return t.replace(Tb,Eb)}function Eb(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Um(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var Ab={[wo]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function Rb(t){return Ab[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cb={[as]:"ENVMAP_MODE_REFRACTION"};function Pb(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Cb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ib={[Up]:"ENVMAP_BLENDING_MULTIPLY",[Op]:"ENVMAP_BLENDING_MIX",[Fp]:"ENVMAP_BLENDING_ADD"};function Db(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return Ib[t.combine]||"ENVMAP_BLENDING_NONE"}function Lb(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=Rb(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Pb(n),d=Db(n),u=yb(n),g=bb(r),x=s.createProgram(),w,m,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(w=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(zo).join(`
`),w.length>0)w+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(zo).join(`
`),m.length>0)m+=`
`}else w=[Um(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),m=[Um(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==vi?"#define TONE_MAPPING":"",n.toneMapping!==vi?ue.tonemapping_pars_fragment:"",n.toneMapping!==vi?xb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,gb("linearToOutputTexel",n.outputColorSpace),vb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(zo).join(`
`);if(o=Yu(o),o=Dm(o,n),o=Lm(o,n),a=Yu(a),a=Dm(a,n),a=Lm(a,n),o=Nm(o),a=Nm(a),n.isRawShaderMaterial!==!0)_=`#version 300 es
`,w=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,m=["#define varying in",n.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let p=_+w+o,v=_+m+a,M=Cm(s,s.VERTEX_SHADER,p),E=Cm(s,s.FRAGMENT_SHADER,v);if(s.attachShader(x,M),s.attachShader(x,E),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function T(D){if(t.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",V=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(E)||"",F=I.trim(),X=V.trim(),Q=O.trim(),k=!0,et=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,x,M,E);else{let G=Im(s,M,"vertex"),Y=Im(s,E,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+G+`
`+Y)}else if(F!=="")te("WebGLProgram: Program Info Log:",F);else if(X===""||Q==="")et=!1;if(et)D.diagnostics={runnable:k,programLog:F,vertexShader:{log:X,prefix:w},fragmentShader:{log:Q,prefix:m}}}s.deleteShader(M),s.deleteShader(E),f=new Go(s,x),S=Sb(s,x)}let f;this.getUniforms=function(){if(f===void 0)T(this);return f};let S;this.getAttributes=function(){if(S===void 0)T(this);return S};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=s.getProgramParameter(x,db);return C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=fb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=E,this}var Nb=0;class tg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new eg(t),e.set(t,n);return n}}class eg{constructor(t){this.id=Nb++,this.code=t,this.usedTimes=0}}function Ub(t){return t===zs||t===fl||t===pl}function Ob(t,e,n,i,s,r){let o=new _l,a=new tg,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){if(l.add(f),f===0)return"uv";return`uv${f}`}function x(f,S,C,D,I,V){let O=D.fog,F=I.geometry,X=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?D.environment:null,Q=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,k=e.get(f.envMap||X,Q),et=u[f.type],G=i.precision;if(f.precision!==null){if(G=i.getMaxPrecision(f.precision),G!==f.precision)te("WebGLProgram.getParameters:",f.precision,"not supported, using",G,"instead.")}let Y=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Tt=Y!==void 0?Y.length:0,Mt=0;if(F.morphAttributes.position!==void 0)Mt=1;if(F.morphAttributes.normal!==void 0)Mt=2;if(F.morphAttributes.color!==void 0)Mt=3;let K,lt,Lt,ct;if(et){let Ct=wi[et];K=Ct.vertexShader,lt=Ct.fragmentShader}else{K=f.vertexShader,lt=f.fragmentShader;let Ct=a.getVertexShaderStage(f),fe=a.getFragmentShaderStage(f);a.update(f,Ct,fe),Lt=Ct.id,ct=fe.id}let ut=t.getRenderTarget(),dt=t.state.buffers.depth.getReversed(),Kt=I.isInstancedMesh===!0,Ht=I.isBatchedMesh===!0,Ft=!!f.map,Zt=!!f.matcap,tt=!!k,at=tt&&k.isPMREMTexture===!0,ft=!!f.aoMap,wt=!!f.lightMap,Et=!!f.bumpMap&&f.wireframe===!1,Wt=!!f.normalMap,Xt=!!f.displacementMap,ce=!!f.emissiveMap,de=!!f.metalnessMap,ye=!!f.roughnessMap,N=f.anisotropy>0,Xe=f.clearcoat>0,re=f.diffuseRoughness>0,Ge=f.dispersion>0,vt=f.retroreflectivity>0,Te=f.iridescence>0,jt=f.sheen>0,ne=f.transmission>0,qe=N&&!!f.anisotropyMap,A=Xe&&!!f.clearcoatMap,y=Xe&&!!f.clearcoatNormalMap,z=Xe&&!!f.clearcoatRoughnessMap,ot=re&&!!f.diffuseRoughnessMap,it=Te&&!!f.iridescenceMap,gt=Te&&!!f.iridescenceThicknessMap,yt=jt&&!!f.sheenColorMap,Z=jt&&!!f.sheenRoughnessMap,j=!!f.specularMap,xt=!!f.specularColorMap,$t=!!f.specularIntensityMap,R=ne&&!!f.transmissionMap,J=ne&&!!f.thicknessMap,rt=!!f.gradientMap,pt=!!f.alphaMap,Rt=f.alphaTest>0,It=!!f.alphaHash,Ot=!!f.extensions,_t=vi;if(f.toneMapped){if(ut===null||ut.isXRRenderTarget===!0)_t=t.toneMapping}let oe=at?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,qt={shaderID:et,shaderType:f.type,shaderName:f.name,vertexShader:K,fragmentShader:lt,defines:f.defines,customVertexShaderID:Lt,customFragmentShaderID:ct,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:G,batching:Ht,batchingColor:Ht&&I._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&I.instanceColor!==null,instancingMorph:Kt&&I.morphTexture!==null,outputColorSpace:ut===null?t.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ft,matcap:Zt,envMap:tt,envMapMode:tt&&k.mapping,envMapPMREM:at,envMapMaxLod:at?oe.length-1:null,envMapSize:at?oe[0].width:null,aoMap:ft,lightMap:wt,bumpMap:Et,normalMap:Wt,displacementMap:Xt,emissiveMap:ce,normalMapObjectSpace:Wt&&f.normalMapType===Zp,normalMapTangentSpace:Wt&&f.normalMapType===cu,packedNormalMap:Wt&&f.normalMapType===cu&&Ub(f.normalMap.format),metalnessMap:de,roughnessMap:ye,anisotropy:N,anisotropyMap:qe,clearcoat:Xe,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:z,diffuseRoughness:re,diffuseRoughnessMap:ot,dispersion:Ge,retroreflection:vt,iridescence:Te,iridescenceMap:it,iridescenceThicknessMap:gt,sheen:jt,sheenColorMap:yt,sheenRoughnessMap:Z,specularMap:j,specularColorMap:xt,specularIntensityMap:$t,transmission:ne,transmissionMap:R,thicknessMap:J,gradientMap:rt,opaque:f.transparent===!1&&f.blending===To&&f.alphaToCoverage===!1,alphaMap:pt,alphaTest:Rt,alphaHash:It,combine:f.combine,mapUv:Ft&&g(f.map.channel),aoMapUv:ft&&g(f.aoMap.channel),lightMapUv:wt&&g(f.lightMap.channel),bumpMapUv:Et&&g(f.bumpMap.channel),normalMapUv:Wt&&g(f.normalMap.channel),displacementMapUv:Xt&&g(f.displacementMap.channel),emissiveMapUv:ce&&g(f.emissiveMap.channel),metalnessMapUv:de&&g(f.metalnessMap.channel),roughnessMapUv:ye&&g(f.roughnessMap.channel),anisotropyMapUv:qe&&g(f.anisotropyMap.channel),clearcoatMapUv:A&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:y&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&g(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&g(f.diffuseRoughnessMap.channel),iridescenceMapUv:it&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:Z&&g(f.sheenRoughnessMap.channel),specularMapUv:j&&g(f.specularMap.channel),specularColorMapUv:xt&&g(f.specularColorMap.channel),specularIntensityMapUv:$t&&g(f.specularIntensityMap.channel),transmissionMapUv:R&&g(f.transmissionMap.channel),thicknessMapUv:J&&g(f.thicknessMap.channel),alphaMapUv:pt&&g(f.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Wt||N),vertexNormals:!!F.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Ft||pt),fog:!!O,useFog:f.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||F.attributes.normal===void 0&&Wt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Mt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter((Ct)=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:_t,decodeVideoTexture:Ft&&f.map.isVideoTexture===!0&&_e.getTransfer(f.map.colorSpace)===Pe,decodeVideoTextureEmissive:ce&&f.emissiveMap.isVideoTexture===!0&&_e.getTransfer(f.emissiveMap.colorSpace)===Pe,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Wn,flipSided:f.side===pn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Ot&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&f.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function w(f){let S=[];if(f.shaderID)S.push(f.shaderID);else S.push(f.customVertexShaderID),S.push(f.customFragmentShaderID);if(f.defines!==void 0)for(let C in f.defines)S.push(C),S.push(f.defines[C]);if(f.isRawShaderMaterial===!1)m(S,f),_(S,f);return S.push(f.customProgramCacheKey),S.join()}function m(f,S){f.push(S.precision),f.push(S.outputColorSpace),f.push(S.envMapMode),f.push(S.envMapPMREM),f.push(S.envMapMaxLod),f.push(S.envMapSize),f.push(S.mapUv),f.push(S.alphaMapUv),f.push(S.lightMapUv),f.push(S.aoMapUv),f.push(S.bumpMapUv),f.push(S.normalMapUv),f.push(S.displacementMapUv),f.push(S.emissiveMapUv),f.push(S.metalnessMapUv),f.push(S.roughnessMapUv),f.push(S.anisotropyMapUv),f.push(S.clearcoatMapUv),f.push(S.clearcoatNormalMapUv),f.push(S.clearcoatRoughnessMapUv),f.push(S.diffuseRoughnessMapUv),f.push(S.iridescenceMapUv),f.push(S.iridescenceThicknessMapUv),f.push(S.sheenColorMapUv),f.push(S.sheenRoughnessMapUv),f.push(S.specularMapUv),f.push(S.specularColorMapUv),f.push(S.specularIntensityMapUv),f.push(S.transmissionMapUv),f.push(S.thicknessMapUv),f.push(S.combine),f.push(S.fogExp2),f.push(S.sizeAttenuation),f.push(S.morphTargetsCount),f.push(S.numSunLights),f.push(S.numDirLights),f.push(S.numPointLights),f.push(S.numSpotLights),f.push(S.numSpotLightMaps),f.push(S.numHemiLights),f.push(S.numRectAreaLights),f.push(S.numSunLightShadows),f.push(S.numDirLightShadows),f.push(S.numPointLightShadows),f.push(S.numSpotLightShadows),f.push(S.numSpotLightShadowsWithMaps),f.push(S.numLightProbeGrids),f.push(S.shadowMapType),f.push(S.toneMapping),f.push(S.numClippingPlanes),f.push(S.numClipIntersection),f.push(S.depthPacking)}function _(f,S){if(o.disableAll(),S.instancing)o.enable(0);if(S.instancingColor)o.enable(1);if(S.instancingMorph)o.enable(2);if(S.matcap)o.enable(3);if(S.envMap)o.enable(4);if(S.normalMapObjectSpace)o.enable(5);if(S.normalMapTangentSpace)o.enable(6);if(S.clearcoat)o.enable(7);if(S.iridescence)o.enable(8);if(S.alphaTest)o.enable(9);if(S.vertexColors)o.enable(10);if(S.vertexAlphas)o.enable(11);if(S.vertexUv1s)o.enable(12);if(S.vertexUv2s)o.enable(13);if(S.vertexUv3s)o.enable(14);if(S.vertexTangents)o.enable(15);if(S.anisotropy)o.enable(16);if(S.alphaHash)o.enable(17);if(S.batching)o.enable(18);if(S.dispersion)o.enable(19);if(S.retroreflection)o.enable(24);if(S.diffuseRoughness)o.enable(25);if(S.batchingColor)o.enable(20);if(S.gradientMap)o.enable(21);if(S.packedNormalMap)o.enable(22);if(S.vertexNormals)o.enable(23);if(f.push(o.mask),o.disableAll(),S.fog)o.enable(0);if(S.useFog)o.enable(1);if(S.flatShading)o.enable(2);if(S.logarithmicDepthBuffer)o.enable(3);if(S.reversedDepthBuffer)o.enable(4);if(S.skinning)o.enable(5);if(S.morphTargets)o.enable(6);if(S.morphNormals)o.enable(7);if(S.morphColors)o.enable(8);if(S.premultipliedAlpha)o.enable(9);if(S.shadowMapEnabled)o.enable(10);if(S.doubleSided)o.enable(11);if(S.flipSided)o.enable(12);if(S.useDepthPacking)o.enable(13);if(S.dithering)o.enable(14);if(S.transmission)o.enable(15);if(S.sheen)o.enable(16);if(S.opaque)o.enable(17);if(S.pointsUvs)o.enable(18);if(S.decodeVideoTexture)o.enable(19);if(S.decodeVideoTextureEmissive)o.enable(20);if(S.alphaToCoverage)o.enable(21);if(S.numLightProbeGrids>0)o.enable(22);if(S.hasPositionAttribute)o.enable(23);f.push(o.mask)}function p(f){let S=u[f.type],C;if(S){let D=wi[S];C=dm.clone(D.uniforms)}else C=f.uniforms;return C}function v(f,S){let C=h.get(S);if(C!==void 0)++C.usedTimes;else C=new Lb(t,S,f,s),c.push(C),h.set(S,C);return C}function M(f){if(--f.usedTimes===0){let S=c.indexOf(f);c[S]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function E(f){a.remove(f)}function T(){a.dispose()}return{getParameters:x,getProgramCacheKey:w,getUniforms:p,acquireProgram:v,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:T}}function Fb(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);if(a===void 0)a={},t.set(o,a);return a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Bb(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function Om(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function Fm(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(u){let g=0;if(u.isInstancedMesh)g+=2;if(u.isSkinnedMesh)g+=1;return g}function a(u,g,x,w,m,_){let p=t[e];if(p===void 0)p={id:u.id,object:u,geometry:g,material:x,materialVariant:o(u),groupOrder:w,renderOrder:u.renderOrder,z:m,group:_},t[e]=p;else p.id=u.id,p.object=u,p.geometry=g,p.material=x,p.materialVariant=o(u),p.groupOrder=w,p.renderOrder=u.renderOrder,p.z=m,p.group=_;return e++,p}function l(u,g,x,w,m,_,p){if(p.reversedDepth===!0)m=-m;let v=a(u,g,x,w,m,_);if(x.transmission>0)i.push(v);else if(x.transparent===!0)s.push(v);else n.push(v)}function c(u,g,x,w,m,_){let p=a(u,g,x,w,m,_);if(x.transmission>0)i.unshift(p);else if(x.transparent===!0)s.unshift(p);else n.unshift(p)}function h(u,g){if(n.length>1)n.sort(u||Bb);if(i.length>1)i.sort(g||Om);if(s.length>1)s.sort(g||Om)}function d(){for(let u=e,g=t.length;u<g;u++){let x=t[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function kb(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;if(r===void 0)o=new Fm,t.set(i,[o]);else if(s>=r.length)o=new Fm,r.push(o);else o=r[s];return o}function n(){t=new WeakMap}return{get:e,dispose:n}}function zb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new P,color:new he};break;case"SpotLight":n={position:new P,direction:new P,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new he,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new he,groundColor:new he};break;case"RectAreaLight":n={color:new he,position:new P,halfWidth:new P,halfHeight:new P};break}return t[e.id]=n,n}}}function Gb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var Hb=0;function Vb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Wb(t){let e=new zb,n=Gb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Ae,o=new Ae;function a(c){let h=0,d=0,u=0,g=0,x=0,w=0,m=0,_=0,p=0,v=0,M=0,E=0,T=0,f=0,S=0,C=0;c.sort(Vb);for(let I=0,V=c.length;I<V;I++){let O=c[I],{color:F,intensity:X,distance:Q}=O,k=null;if(O.shadow&&O.shadow.map)if(O.shadow.map.texture.format===zs)k=O.shadow.map.texture;else k=O.shadow.map.depthTexture||O.shadow.map.texture;if(O.isAmbientLight)h+=F.r*X,d+=F.g*X,u+=F.b*X;else if(O.isSunLight){let et=e.get(O);if(et.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,Y=n.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[x]=Y,i.sunShadowMap[x]=k;let Tt=G.getViewportCount();for(let Mt=0;Mt<Tt;Mt++)i.sunShadowMatrix[w+Mt]=G.getMatrix(Mt),i.sunShadowCascade[w+Mt]=G._cascadeData[Mt];w+=Tt,x++}i.sun[g]=et,g++}else if(O.isDirectionalLight){let et=e.get(O);if(et.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,Y=n.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=O.shadow.matrix,E++}i.directional[m]=et,m++}else if(O.isSpotLight){let et=e.get(O);et.position.setFromMatrixPosition(O.matrixWorld),et.color.copy(F).multiplyScalar(X),et.distance=Q,et.coneCos=Math.cos(O.angle),et.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),et.decay=O.decay,i.spot[p]=et;let G=O.shadow;if(O.map){if(i.spotLightMap[S]=O.map,S++,G.updateMatrices(O),O.castShadow)C++}if(i.spotLightMatrix[p]=G.matrix,O.castShadow){let Y=n.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.spotShadow[p]=Y,i.spotShadowMap[p]=k,f++}p++}else if(O.isRectAreaLight){let et=e.get(O);et.color.copy(F).multiplyScalar(X),et.halfWidth.set(O.width*0.5,0,0),et.halfHeight.set(0,O.height*0.5,0),i.rectArea[v]=et,v++}else if(O.isPointLight){let et=e.get(O);if(et.color.copy(O.color).multiplyScalar(O.intensity),et.distance=O.distance,et.decay=O.decay,O.castShadow){let G=O.shadow,Y=n.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,i.pointShadow[_]=Y,i.pointShadowMap[_]=k,i.pointShadowMatrix[_]=O.shadow.matrix,T++}i.point[_]=et,_++}else if(O.isHemisphereLight){let et=e.get(O);et.skyColor.copy(O.color).multiplyScalar(X),et.groundColor.copy(O.groundColor).multiplyScalar(X),i.hemi[M]=et,M++}}if(v>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Pt.LTC_FLOAT_1,i.rectAreaLTC2=Pt.LTC_FLOAT_2;else i.rectAreaLTC1=Pt.LTC_HALF_1,i.rectAreaLTC2=Pt.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let D=i.hash;if(D.sunLength!==g||D.directionalLength!==m||D.pointLength!==_||D.spotLength!==p||D.rectAreaLength!==v||D.hemiLength!==M||D.numSunShadows!==x||D.numDirectionalShadows!==E||D.numPointShadows!==T||D.numSpotShadows!==f||D.numSpotMaps!==S)i.sun.length=g,i.directional.length=m,i.spot.length=p,i.rectArea.length=v,i.point.length=_,i.hemi.length=M,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,D.sunLength=g,D.directionalLength=m,D.pointLength=_,D.spotLength=p,D.rectAreaLength=v,D.hemiLength=M,D.numSunShadows=x,D.numDirectionalShadows=E,D.numPointShadows=T,D.numSpotShadows=f,D.numSpotMaps=S,i.version=Hb++}function l(c,h){let d=0,u=0,g=0,x=0,w=0,m=0,_=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let M=c[p];if(M.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(_),d++}else if(M.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),u++}else if(M.isSpotLight){let E=i.spot[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),x++}else if(M.isRectAreaLight){let E=i.rectArea[w];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(_),o.identity(),r.copy(M.matrixWorld),r.premultiply(_),o.extractRotation(r),E.halfWidth.set(M.width*0.5,0,0),E.halfHeight.set(0,M.height*0.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),w++}else if(M.isPointLight){let E=i.point[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(_),g++}else if(M.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:i}}function Bm(t){let e=new Wb(t),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function o(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function a(d){i.push(d)}function l(){e.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Xb(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;if(o===void 0)a=new Bm(t),e.set(s,[a]);else if(r>=o.length)a=new Bm(t),o.push(a);else a=o[r];return a}function i(){e=new WeakMap}return{get:n,dispose:i}}var qb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yb=`uniform sampler2D shadow_pass;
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
}`,Zb=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],$b=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],km=new Ae,ko=new P,qu=new P;function Jb(t,e,n){let i=new Ns,s=new ht,r=new ht,o=new Ne,a=new Cu,l=new Pu,c={},h=n.maxTextureSize,d={[Lr]:pn,[pn]:Lr,[Wn]:Wn},u=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:qb,fragmentShader:Yb}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let x=new wn;x.setAttribute("position",new _i(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let w=new ke(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wo;let _=this.type;this.render=function(T,f,S){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(T.length===0)return;if(this.type===ol)te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wo;let C=t.getRenderTarget(),D=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),V=t.state;if(V.setBlending(Os),V.buffers.depth.getReversed()===!0)V.buffers.color.setClear(0,0,0,0);else V.buffers.color.setClear(1,1,1,1);V.buffers.depth.setTest(!0),V.setScissorTest(!1);let O=_!==this.type;if(O)f.traverse(function(F){if(F.material)if(Array.isArray(F.material))F.material.forEach((X)=>X.needsUpdate=!0);else F.material.needsUpdate=!0});for(let F=0,X=T.length;F<X;F++){let Q=T[F],k=Q.shadow;if(k===void 0){te("WebGLShadowMap:",Q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let et=k.getFrameExtents();if(s.multiply(et),r.copy(k.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/et.x),s.x=r.x*et.x,k.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/et.y),s.y=r.y*et.y,k.mapSize.y=r.y}let G=t.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||O===!0){if(k.map!==null){if(k.map.depthTexture!==null)k.map.depthTexture.dispose(),k.map.depthTexture=null;k.map.dispose()}if(this.type===Dr){if(Q.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new qn(s.x,s.y,{format:zs,type:bi,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),k.map.texture.name=Q.name+".shadowMap",k.map.depthTexture=new hs(s.x,s.y,yi),k.map.depthTexture.name=Q.name+".shadowMapDepth",k.map.depthTexture.format=ks,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Nn,k.map.depthTexture.magFilter=Nn}else{if(Q.isPointLight)k.map=new Wl(s.x),k.map.depthTexture=new Tl(s.x,ls);else k.map=new qn(s.x,s.y),k.map.depthTexture=new hs(s.x,s.y,ls);if(k.map.depthTexture.name=Q.name+".shadowMap",k.map.depthTexture.format=ks,this.type===wo)k.map.depthTexture.compareFunction=G?fu:du,k.map.depthTexture.minFilter=Xn,k.map.depthTexture.magFilter=Xn;else k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Nn,k.map.depthTexture.magFilter=Nn}k.camera.updateProjectionMatrix()}if(k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y))k.map.setSize(s.x,s.y);let Y=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();if(Q.isPointLight!==!0)k.updateMatrices(Q,S);let Tt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let Mt=0;Mt<Y;Mt++){let K=k.getCamera(Mt);if(Q.isPointLight){let{camera:lt,matrix:Lt}=k,ct=Q.distance||lt.far;if(ct!==lt.far)lt.far=ct,lt.updateProjectionMatrix();ko.setFromMatrixPosition(Q.matrixWorld),lt.position.copy(ko),qu.copy(lt.position),qu.add(Zb[Mt]),lt.up.copy($b[Mt]),lt.lookAt(qu),lt.updateMatrixWorld(),Lt.makeTranslation(-ko.x,-ko.y,-ko.z),km.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),k._frustum.setFromProjectionMatrix(km,lt.coordinateSystem,lt.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)t.setRenderTarget(k.map,Mt),t.clear();else{if(Mt===0)t.setRenderTarget(k.map),t.clear();let lt=k.getViewport(Mt);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),V.viewport(o)}i=k.getFrustum(Mt),M(f,S,K,Q,Tt,this.type)}if(k.isPointLightShadow!==!0&&this.type===Dr)p(k,S);k.needsUpdate=!1}_=this.type,m.needsUpdate=!1,t.setRenderTarget(C,D,I)};function p(T,f){let S=e.update(w);if(u.defines.VSM_SAMPLES!==T.blurSamples)u.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new qn(s.x,s.y,{format:zs,type:bi});else if(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)T.mapPass.setSize(T.map.width,T.map.height);u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(f,null,S,u,w,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value.set(T.map.width,T.map.height),g.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(f,null,S,g,w,null)}function v(T,f,S,C){let D=null,I=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)D=I;else if(D=S.isPointLight===!0?l:a,t.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let V=D.uuid,O=f.uuid,F=c[V];if(F===void 0)F={},c[V]=F;let X=F[O];if(X===void 0)X=D.clone(),F[O]=X,f.addEventListener("dispose",E);D=X}if(D.visible=f.visible,D.wireframe=f.wireframe,C===Dr)D.side=f.shadowSide!==null?f.shadowSide:f.side;else D.side=f.shadowSide!==null?f.shadowSide:d[f.side];if(D.alphaMap=f.alphaMap,D.alphaTest=f.alphaToCoverage===!0?0.5:f.alphaTest,D.map=f.map,D.clipShadows=f.clipShadows,D.clippingPlanes=f.clippingPlanes,D.clipIntersection=f.clipIntersection,D.displacementMap=f.displacementMap,D.displacementScale=f.displacementScale,D.displacementBias=f.displacementBias,D.wireframeLinewidth=f.wireframeLinewidth,D.linewidth=f.linewidth,S.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let V=t.properties.get(D);V.light=S}return D}function M(T,f,S,C,D,I){if(T.visible===!1)return;if(T.layers.test(D)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&I===Dr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let F=e.update(T),X=T.material;if(Array.isArray(X)){let Q=F.groups;for(let k=0,et=Q.length;k<et;k++){let G=Q[k],Y=X[G.materialIndex];if(Y&&Y.visible){let Tt=v(T,Y,C,I);T.onBeforeShadow(t,T,f,S,F,Tt,G),t.renderBufferDirect(S,null,F,Tt,T,G),T.onAfterShadow(t,T,f,S,F,Tt,G)}}}else if(X.visible){let Q=v(T,X,C,I);T.onBeforeShadow(t,T,f,S,F,Q,null),t.renderBufferDirect(S,null,F,Q,T,null),T.onAfterShadow(t,T,f,S,F,Q,null)}}}let O=T.children;for(let F=0,X=O.length;F<X;F++)M(O[F],f,S,C,D,I)}function E(T){T.target.removeEventListener("dispose",E);for(let S in c){let C=c[S],D=T.target.uuid;if(D in C)C[D].dispose(),delete C[D]}}}function Kb(t,e){function n(){let R=!1,J=new Ne,rt=null,pt=new Ne(0,0,0,0);return{setMask:function(Rt){if(rt!==Rt&&!R)t.colorMask(Rt,Rt,Rt,Rt),rt=Rt},setLocked:function(Rt){R=Rt},setClear:function(Rt,It,Ot,_t,oe){if(oe===!0)Rt*=_t,It*=_t,Ot*=_t;if(J.set(Rt,It,Ot,_t),pt.equals(J)===!1)t.clearColor(Rt,It,Ot,_t),pt.copy(J)},reset:function(){R=!1,rt=null,pt.set(-1,0,0,0)}}}function i(){let R=!1,J=!1,rt=null,pt=null,Rt=null;return{setReversed:function(It){if(J!==It){let Ot=e.get("EXT_clip_control");if(It)Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT);else Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);J=It;let _t=Rt;Rt=null,this.setClear(_t)}},getReversed:function(){return J},setTest:function(It){if(It)dt(t.DEPTH_TEST);else Kt(t.DEPTH_TEST)},setMask:function(It){if(rt!==It&&!R)t.depthMask(It),rt=It},setFunc:function(It){if(J)It=im[It];if(pt!==It){switch(It){case Rp:t.depthFunc(t.NEVER);break;case Cp:t.depthFunc(t.ALWAYS);break;case Pp:t.depthFunc(t.LESS);break;case vh:t.depthFunc(t.LEQUAL);break;case Ip:t.depthFunc(t.EQUAL);break;case Dp:t.depthFunc(t.GEQUAL);break;case Lp:t.depthFunc(t.GREATER);break;case Np:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}pt=It}},setLocked:function(It){R=It},setClear:function(It){if(Rt!==It){if(Rt=It,J)It=1-It;t.clearDepth(It)}},reset:function(){R=!1,rt=null,pt=null,Rt=null,J=!1}}}function s(){let R=!1,J=null,rt=null,pt=null,Rt=null,It=null,Ot=null,_t=null,oe=null;return{setTest:function(qt){if(!R)if(qt)dt(t.STENCIL_TEST);else Kt(t.STENCIL_TEST)},setMask:function(qt){if(J!==qt&&!R)t.stencilMask(qt),J=qt},setFunc:function(qt,Ct,fe){if(rt!==qt||pt!==Ct||Rt!==fe)t.stencilFunc(qt,Ct,fe),rt=qt,pt=Ct,Rt=fe},setOp:function(qt,Ct,fe){if(It!==qt||Ot!==Ct||_t!==fe)t.stencilOp(qt,Ct,fe),It=qt,Ot=Ct,_t=fe},setLocked:function(qt){R=qt},setClear:function(qt){if(oe!==qt)t.clearStencil(qt),oe=qt},reset:function(){R=!1,J=null,rt=null,pt=null,Rt=null,It=null,Ot=null,_t=null,oe=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},d={},u={},g=new WeakMap,x=[],w=null,m=!1,_=null,p=null,v=null,M=null,E=null,T=null,f=null,S=new he(0,0,0),C=0,D=!1,I=null,V=null,O=null,F=null,X=null,Q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,et=0,G=t.getParameter(t.VERSION);if(G.indexOf("WebGL")!==-1)et=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=et>=1;else if(G.indexOf("OpenGL ES")!==-1)et=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=et>=2;let Y=null,Tt={},Mt=t.getParameter(t.SCISSOR_BOX),K=t.getParameter(t.VIEWPORT),lt=new Ne().fromArray(Mt),Lt=new Ne().fromArray(K);function ct(R,J,rt,pt){let Rt=new Uint8Array(4),It=t.createTexture();t.bindTexture(R,It),t.texParameteri(R,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(R,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ot=0;Ot<rt;Ot++)if(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)t.texImage3D(J,0,t.RGBA,1,1,pt,0,t.RGBA,t.UNSIGNED_BYTE,Rt);else t.texImage2D(J+Ot,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Rt);return It}let ut={};ut[t.TEXTURE_2D]=ct(t.TEXTURE_2D,t.TEXTURE_2D,1),ut[t.TEXTURE_CUBE_MAP]=ct(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[t.TEXTURE_2D_ARRAY]=ct(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ut[t.TEXTURE_3D]=ct(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(t.DEPTH_TEST),o.setFunc(vh),Wt(!1),Xt(mh),dt(t.CULL_FACE),wt(Os);function dt(R){if(h[R]!==!0)t.enable(R),h[R]=!0}function Kt(R){if(h[R]!==!1)t.disable(R),h[R]=!1}function Ht(R,J){if(R===t.FRAMEBUFFER){if(u[t.DRAW_FRAMEBUFFER]===J&&u[t.READ_FRAMEBUFFER]===J)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,J),u[t.DRAW_FRAMEBUFFER]=J,u[t.READ_FRAMEBUFFER]=J,!0}if(u[R]===J)return!1;return t.bindFramebuffer(R,J),u[R]=J,!0}function Ft(R){if(R===t.FRAMEBUFFER)R=t.DRAW_FRAMEBUFFER;return u[R]||null}function Zt(R,J){let rt=x,pt=!1;if(R){if(rt=g.get(J),rt===void 0)rt=[],g.set(J,rt);let Rt=R.textures;if(rt.length!==Rt.length||rt[0]!==t.COLOR_ATTACHMENT0){for(let It=0,Ot=Rt.length;It<Ot;It++)rt[It]=t.COLOR_ATTACHMENT0+It;rt.length=Rt.length,pt=!0}}else if(rt[0]!==t.BACK)rt[0]=t.BACK,pt=!0;if(pt)t.drawBuffers(rt)}function tt(R){if(w!==R)return t.useProgram(R),w=R,!0;return!1}let at={[Nr]:t.FUNC_ADD,[cp]:t.FUNC_SUBTRACT,[hp]:t.FUNC_REVERSE_SUBTRACT};at[up]=t.MIN,at[dp]=t.MAX;let ft={[fp]:t.ZERO,[pp]:t.ONE,[mp]:t.SRC_COLOR,[_p]:t.SRC_ALPHA,[Mp]:t.SRC_ALPHA_SATURATE,[bp]:t.DST_COLOR,[vp]:t.DST_ALPHA,[gp]:t.ONE_MINUS_SRC_COLOR,[xp]:t.ONE_MINUS_SRC_ALPHA,[Sp]:t.ONE_MINUS_DST_COLOR,[yp]:t.ONE_MINUS_DST_ALPHA,[wp]:t.CONSTANT_COLOR,[Tp]:t.ONE_MINUS_CONSTANT_COLOR,[Ep]:t.CONSTANT_ALPHA,[Ap]:t.ONE_MINUS_CONSTANT_ALPHA};function wt(R,J,rt,pt,Rt,It,Ot,_t,oe,qt){if(R===Os){if(m===!0)Kt(t.BLEND),m=!1;return}if(m===!1)dt(t.BLEND),m=!0;if(R!==lp){if(R!==_||qt!==D){if(p!==Nr||E!==Nr)t.blendEquation(t.FUNC_ADD),p=Nr,E=Nr;if(qt)switch(R){case To:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case gh:t.blendFunc(t.ONE,t.ONE);break;case _h:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case xh:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Qt("WebGLState: Invalid blending: ",R);break}else switch(R){case To:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case gh:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case _h:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",R);break}v=null,M=null,T=null,f=null,S.set(0,0,0),C=0,_=R,D=qt}return}if(Rt=Rt||J,It=It||rt,Ot=Ot||pt,J!==p||Rt!==E)t.blendEquationSeparate(at[J],at[Rt]),p=J,E=Rt;if(rt!==v||pt!==M||It!==T||Ot!==f)t.blendFuncSeparate(ft[rt],ft[pt],ft[It],ft[Ot]),v=rt,M=pt,T=It,f=Ot;if(_t.equals(S)===!1||oe!==C)t.blendColor(_t.r,_t.g,_t.b,oe),S.copy(_t),C=oe;_=R,D=!1}function Et(R,J){R.side===Wn?Kt(t.CULL_FACE):dt(t.CULL_FACE);let rt=R.side===pn;if(J)rt=!rt;Wt(rt),R.blending===To&&R.transparent===!1?wt(Os):wt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let pt=R.stencilWrite;if(a.setTest(pt),pt)a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass);de(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?dt(t.SAMPLE_ALPHA_TO_COVERAGE):Kt(t.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(R){if(I!==R){if(R)t.frontFace(t.CW);else t.frontFace(t.CCW);I=R}}function Xt(R){if(R!==op){if(dt(t.CULL_FACE),R!==V)if(R===mh)t.cullFace(t.BACK);else if(R===ap)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Kt(t.CULL_FACE);V=R}function ce(R){if(R!==O){if(k)t.lineWidth(R);O=R}}function de(R,J,rt){if(R){if(dt(t.POLYGON_OFFSET_FILL),F!==J||X!==rt){if(F=J,X=rt,o.getReversed())J=-J,rt=-rt;t.polygonOffset(J,rt)}}else Kt(t.POLYGON_OFFSET_FILL)}function ye(R){if(R)dt(t.SCISSOR_TEST);else Kt(t.SCISSOR_TEST)}function N(R){if(R===void 0)R=t.TEXTURE0+Q-1;if(Y!==R)t.activeTexture(R),Y=R}function Xe(R,J,rt){if(rt===void 0)if(Y===null)rt=t.TEXTURE0+Q-1;else rt=Y;let pt=Tt[rt];if(pt===void 0)pt={type:void 0,texture:void 0},Tt[rt]=pt;if(pt.type!==R||pt.texture!==J){if(Y!==rt)t.activeTexture(rt),Y=rt;t.bindTexture(R,J||ut[R]),pt.type=R,pt.texture=J}}function re(){let R=Tt[Y];if(R!==void 0&&R.type!==void 0)t.bindTexture(R.type,null),R.type=void 0,R.texture=void 0}function Ge(){try{t.compressedTexImage2D(...arguments)}catch(R){Qt("WebGLState:",R)}}function vt(){try{t.compressedTexImage3D(...arguments)}catch(R){Qt("WebGLState:",R)}}function Te(){try{t.texSubImage2D(...arguments)}catch(R){Qt("WebGLState:",R)}}function jt(){try{t.texSubImage3D(...arguments)}catch(R){Qt("WebGLState:",R)}}function ne(){try{t.compressedTexSubImage2D(...arguments)}catch(R){Qt("WebGLState:",R)}}function qe(){try{t.compressedTexSubImage3D(...arguments)}catch(R){Qt("WebGLState:",R)}}function A(){try{t.texStorage2D(...arguments)}catch(R){Qt("WebGLState:",R)}}function y(){try{t.texStorage3D(...arguments)}catch(R){Qt("WebGLState:",R)}}function z(){try{t.texImage2D(...arguments)}catch(R){Qt("WebGLState:",R)}}function ot(){try{t.texImage3D(...arguments)}catch(R){Qt("WebGLState:",R)}}function it(R){if(d[R]!==void 0)return d[R];else return t.getParameter(R)}function gt(R,J){if(d[R]!==J)t.pixelStorei(R,J),d[R]=J}function yt(R){if(lt.equals(R)===!1)t.scissor(R.x,R.y,R.z,R.w),lt.copy(R)}function Z(R){if(Lt.equals(R)===!1)t.viewport(R.x,R.y,R.z,R.w),Lt.copy(R)}function j(R,J){let rt=c.get(J);if(rt===void 0)rt=new WeakMap,c.set(J,rt);let pt=rt.get(R);if(pt===void 0)pt=t.getUniformBlockIndex(J,R.name),t.uniformBlockBinding(J,pt,pt),rt.set(R,pt)}function xt(R,J,rt){let Rt=c.get(J).get(R);if(l[Rt]!==rt)t.bindBufferBase(t.UNIFORM_BUFFER,Rt,rt),l[Rt]=rt}function $t(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},Y=null,Tt={},u={},l={},g=new WeakMap,x=[],w=null,m=!1,_=null,p=null,v=null,M=null,E=null,T=null,f=null,S=new he(0,0,0),C=0,D=!1,I=null,V=null,O=null,F=null,X=null,lt.set(0,0,t.canvas.width,t.canvas.height),Lt.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Kt,bindFramebuffer:Ht,getBoundFramebuffer:Ft,drawBuffers:Zt,useProgram:tt,setBlending:wt,setMaterial:Et,setFlipSided:Wt,setCullFace:Xt,setLineWidth:ce,setPolygonOffset:de,setScissorTest:ye,activeTexture:N,bindTexture:Xe,unbindTexture:re,compressedTexImage2D:Ge,compressedTexImage3D:vt,texImage2D:z,texImage3D:ot,pixelStorei:gt,getParameter:it,updateUBOMapping:j,uniformBlockBinding:xt,texStorage2D:A,texStorage3D:y,texSubImage2D:Te,texSubImage3D:jt,compressedTexSubImage2D:ne,compressedTexSubImage3D:qe,scissor:yt,viewport:Z,reset:$t}}function jb(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,d=new Set,u,g=new WeakMap,x=new Set,w=new FinalizationRegistry((A)=>x.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function _(A,y){return m?new OffscreenCanvas(A,y):vo("canvas")}function p(A,y,z){let ot=1,it=qe(A);if(it.width>z||it.height>z)ot=z/Math.max(it.width,it.height);if(ot<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let gt=Math.floor(ot*it.width),yt=Math.floor(ot*it.height);if(u===void 0)u=_(gt,yt);let Z=y?_(gt,yt):u;return Z.width=gt,Z.height=yt,Z.getContext("2d").drawImage(A,0,0,gt,yt),te("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+gt+"x"+yt+")."),Z}else{if("data"in A)te("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+").");return A}return A}function v(A){if(A.type===yi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function M(A){t.generateMipmap(A)}function E(A){if(A.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function T(A,y,z,ot,it,gt=!1){if(A!==null){if(t[A]!==void 0)return t[A];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let yt;if(ot){if(yt=e.get("EXT_texture_norm16"),!yt)te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Z=y;if(y===t.RED){if(z===t.FLOAT)Z=t.R32F;if(z===t.HALF_FLOAT)Z=t.R16F;if(z===t.UNSIGNED_BYTE)Z=t.R8;if(z===t.UNSIGNED_SHORT&&yt)Z=yt.R16_EXT;if(z===t.SHORT&&yt)Z=yt.R16_SNORM_EXT}if(y===t.RED_INTEGER){if(z===t.UNSIGNED_BYTE)Z=t.R8UI;if(z===t.UNSIGNED_SHORT)Z=t.R16UI;if(z===t.UNSIGNED_INT)Z=t.R32UI;if(z===t.BYTE)Z=t.R8I;if(z===t.SHORT)Z=t.R16I;if(z===t.INT)Z=t.R32I}if(y===t.RG){if(z===t.FLOAT)Z=t.RG32F;if(z===t.HALF_FLOAT)Z=t.RG16F;if(z===t.UNSIGNED_BYTE)Z=t.RG8;if(z===t.UNSIGNED_SHORT&&yt)Z=yt.RG16_EXT;if(z===t.SHORT&&yt)Z=yt.RG16_SNORM_EXT}if(y===t.RG_INTEGER){if(z===t.UNSIGNED_BYTE)Z=t.RG8UI;if(z===t.UNSIGNED_SHORT)Z=t.RG16UI;if(z===t.UNSIGNED_INT)Z=t.RG32UI;if(z===t.BYTE)Z=t.RG8I;if(z===t.SHORT)Z=t.RG16I;if(z===t.INT)Z=t.RG32I}if(y===t.RGB_INTEGER){if(z===t.UNSIGNED_BYTE)Z=t.RGB8UI;if(z===t.UNSIGNED_SHORT)Z=t.RGB16UI;if(z===t.UNSIGNED_INT)Z=t.RGB32UI;if(z===t.BYTE)Z=t.RGB8I;if(z===t.SHORT)Z=t.RGB16I;if(z===t.INT)Z=t.RGB32I}if(y===t.RGBA_INTEGER){if(z===t.UNSIGNED_BYTE)Z=t.RGBA8UI;if(z===t.UNSIGNED_SHORT)Z=t.RGBA16UI;if(z===t.UNSIGNED_INT)Z=t.RGBA32UI;if(z===t.BYTE)Z=t.RGBA8I;if(z===t.SHORT)Z=t.RGBA16I;if(z===t.INT)Z=t.RGBA32I}if(y===t.RGB){if(z===t.UNSIGNED_SHORT&&yt)Z=yt.RGB16_EXT;if(z===t.SHORT&&yt)Z=yt.RGB16_SNORM_EXT;if(z===t.UNSIGNED_INT_5_9_9_9_REV)Z=t.RGB9_E5;if(z===t.UNSIGNED_INT_10F_11F_11F_REV)Z=t.R11F_G11F_B10F}if(y===t.RGBA){let j=gt?uu:_e.getTransfer(it);if(z===t.FLOAT)Z=t.RGBA32F;if(z===t.HALF_FLOAT)Z=t.RGBA16F;if(z===t.UNSIGNED_BYTE)Z=j===Pe?t.SRGB8_ALPHA8:t.RGBA8;if(z===t.UNSIGNED_SHORT&&yt)Z=yt.RGBA16_EXT;if(z===t.SHORT&&yt)Z=yt.RGBA16_SNORM_EXT;if(z===t.UNSIGNED_SHORT_4_4_4_4)Z=t.RGBA4;if(z===t.UNSIGNED_SHORT_5_5_5_1)Z=t.RGB5_A1}if(Z===t.R16F||Z===t.R32F||Z===t.RG16F||Z===t.RG32F||Z===t.RGBA16F||Z===t.RGBA32F)e.get("EXT_color_buffer_float");return Z}function f(A,y){let z;if(A){if(y===null||y===ls||y===Bs)z=t.DEPTH24_STENCIL8;else if(y===yi)z=t.DEPTH32F_STENCIL8;else if(y===Co)z=t.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(y===null||y===ls||y===Bs)z=t.DEPTH_COMPONENT24;else if(y===yi)z=t.DEPTH_COMPONENT32F;else if(y===Co)z=t.DEPTH_COMPONENT16;return z}function S(A,y){if(v(A)===!0||A.isFramebufferTexture&&A.minFilter!==Nn&&A.minFilter!==Xn)return Math.log2(Math.max(y.width,y.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return y.mipmaps.length;else return 1}function C(A){let y=new WeakRef(A);i.get(A).__ref=y,x.add(y),w.register(A,y,y)}function D(A){let y=i.get(A).__ref;if(y===void 0)return;x.delete(y),w.unregister(y)}function I(A){O(A.target)}function V(A){F(A.target)}function O(A){if(A.removeEventListener("dispose",I),D(A),Q(A),A.isVideoTexture)h.delete(A);if(A.isHTMLTexture)d.delete(A)}function F(A){A.removeEventListener("dispose",V),D(A),et(A)}function X(){for(let A of x){let y=A.deref();if(y===void 0)continue;if(y.isRenderTarget===!0)F(y);else O(y)}x.clear(),d.clear()}function Q(A){let y=i.get(A);if(y.__webglInit===void 0)return;let z=A.source,ot=g.get(z);if(ot){let it=ot[y.__cacheKey];if(it.usedTimes--,it.usedTimes===0)k(A);if(Object.keys(ot).length===0)g.delete(z)}i.remove(A)}function k(A){let y=i.get(A);t.deleteTexture(y.__webglTexture);let z=A.source,ot=g.get(z);delete ot[y.__cacheKey],o.memory.textures--}function et(A){let y=i.get(A);if(y.__depthDisposeCallback)y.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A)O(z);if(A.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(y.__webglFramebuffer[it]))for(let gt=0;gt<y.__webglFramebuffer[it].length;gt++)t.deleteFramebuffer(y.__webglFramebuffer[it][gt]);else t.deleteFramebuffer(y.__webglFramebuffer[it]);if(y.__webglDepthbuffer)t.deleteRenderbuffer(y.__webglDepthbuffer[it])}else{if(Array.isArray(y.__webglFramebuffer))for(let it=0;it<y.__webglFramebuffer.length;it++)t.deleteFramebuffer(y.__webglFramebuffer[it]);else t.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer)t.deleteRenderbuffer(y.__webglDepthbuffer);if(y.__webglMultisampledFramebuffer)t.deleteFramebuffer(y.__webglMultisampledFramebuffer);if(y.__webglColorRenderbuffer){for(let it=0;it<y.__webglColorRenderbuffer.length;it++)if(y.__webglColorRenderbuffer[it])t.deleteRenderbuffer(y.__webglColorRenderbuffer[it])}if(y.__webglDepthRenderbuffer)t.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ot=A.textures;for(let it=0,gt=ot.length;it<gt;it++){let yt=i.get(ot[it]);if(yt.__webglTexture)t.deleteTexture(yt.__webglTexture),o.memory.textures--;i.remove(ot[it])}i.remove(A)}let G=0;function Y(){G=0}function Tt(){return G}function Mt(A){G=A}function K(){let A=G;if(A>=s.maxTextures)te("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures);return G+=1,A}function lt(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function Lt(A,y){let z=i.get(A);if(A.isVideoTexture)jt(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let ot=A.image;if(ot===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(z,A,y);return}}else if(A.isExternalTexture)z.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,z.__webglTexture,t.TEXTURE0+y)}function ct(A,y){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){wt(z,A,y);return}else if(A.isExternalTexture)z.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,z.__webglTexture,t.TEXTURE0+y)}function ut(A,y){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){wt(z,A,y);return}n.bindTexture(t.TEXTURE_3D,z.__webglTexture,t.TEXTURE0+y)}function dt(A,y){let z=i.get(A);if(A.version>0&&z.__version!==A.version){Et(z,A,y);return}n.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+y)}let Kt={[Bp]:t.REPEAT,[al]:t.CLAMP_TO_EDGE,[kp]:t.MIRRORED_REPEAT},Ht={[Nn]:t.NEAREST,[ll]:t.NEAREST_MIPMAP_NEAREST,[Eh]:t.NEAREST_MIPMAP_LINEAR,[Xn]:t.LINEAR,[zp]:t.LINEAR_MIPMAP_NEAREST,[Ur]:t.LINEAR_MIPMAP_LINEAR},Ft={[$p]:t.NEVER,[pu]:t.ALWAYS,[Jp]:t.LESS,[du]:t.LEQUAL,[Kp]:t.EQUAL,[fu]:t.GEQUAL,[jp]:t.GREATER,[Qp]:t.NOTEQUAL};function Zt(A,y){let{magFilter:z,minFilter:ot}=y;if(y.type===yi&&y.format!==ks&&y.format!==zi&&e.has("OES_texture_float_linear")===!1){if(z!==Nn||ot!==Nn&&ot!==ll)gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");z=Nn,ot=ot!==Nn&&ot!==Xn&&y.mipmaps.length>0?ll:Nn}if(t.texParameteri(A,t.TEXTURE_WRAP_S,Kt[y.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,Kt[y.wrapT]),A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)t.texParameteri(A,t.TEXTURE_WRAP_R,Kt[y.wrapR]);if(t.texParameteri(A,t.TEXTURE_MAG_FILTER,Ht[z]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,Ht[ot]),y.compareFunction)t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,Ft[y.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Nn)return;if(y.minFilter!==Eh&&y.minFilter!==Ur)return;if(y.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let it=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function tt(A,y){let z=!1;if(A.__webglInit===void 0)A.__webglInit=!0,y.addEventListener("dispose",I),C(y);let ot=y.source,it=g.get(ot);if(it===void 0)it={},g.set(ot,it);let gt=lt(y);if(gt!==A.__cacheKey){if(it[gt]===void 0)it[gt]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,z=!0;it[gt].usedTimes++;let yt=it[A.__cacheKey];if(yt!==void 0){if(it[A.__cacheKey].usedTimes--,yt.usedTimes===0)k(y)}A.__cacheKey=gt,A.__webglTexture=it[gt].texture}return z}function at(A,y,z){return Math.floor(Math.floor(A/z)/y)}function ft(A,y,z,ot){let gt=A.updateRanges;if(gt.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,y.width,y.height,z,ot,y.data);else{gt.sort(($t,R)=>$t.start-R.start);let yt=0;for(let $t=1;$t<gt.length;$t++){let R=gt[yt],J=gt[$t],rt=R.start+R.count,pt=at(J.start,y.width,4),Rt=at(R.start,y.width,4);if(J.start<=rt+1&&pt===Rt&&at(J.start+J.count-1,y.width,4)===pt)R.count=Math.max(R.count,J.start+J.count-R.start);else++yt,gt[yt]=J}gt.length=yt+1;let Z=n.getParameter(t.UNPACK_ROW_LENGTH),j=n.getParameter(t.UNPACK_SKIP_PIXELS),xt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,y.width);for(let $t=0,R=gt.length;$t<R;$t++){let J=gt[$t],rt=Math.floor(J.start/4),pt=Math.ceil(J.count/4),Rt=rt%y.width,It=Math.floor(rt/y.width),Ot=pt,_t=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Rt),n.pixelStorei(t.UNPACK_SKIP_ROWS,It),n.texSubImage2D(t.TEXTURE_2D,0,Rt,It,Ot,1,z,ot,y.data)}A.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Z),n.pixelStorei(t.UNPACK_SKIP_PIXELS,j),n.pixelStorei(t.UNPACK_SKIP_ROWS,xt)}}function wt(A,y,z){let ot=t.TEXTURE_2D;if(y.isDataArrayTexture||y.isCompressedArrayTexture)ot=t.TEXTURE_2D_ARRAY;if(y.isData3DTexture)ot=t.TEXTURE_3D;let it=tt(A,y),gt=y.source;n.bindTexture(ot,A.__webglTexture,t.TEXTURE0+z);let yt=i.get(gt);if(gt.version!==yt.__version||it===!0){if(n.activeTexture(t.TEXTURE0+z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let _t=_e.getPrimaries(_e.workingColorSpace),oe=y.colorSpace===Gs?null:_e.getPrimaries(y.colorSpace),qt=y.colorSpace===Gs||_t===oe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}n.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment);let j=p(y.image,!1,s.maxTextureSize);j=ne(y,j);let xt=r.convert(y.format,y.colorSpace),$t=r.convert(y.type),R=T(y.internalFormat,xt,$t,y.normalized,y.colorSpace,y.isVideoTexture);Zt(ot,y);let J,rt=y.mipmaps,pt=y.isVideoTexture!==!0,Rt=yt.__version===void 0||it===!0,It=gt.dataReady,Ot=S(y,j);if(y.isDepthTexture){if(R=f(y.format===zi,y.type),Rt)if(pt)n.texStorage2D(t.TEXTURE_2D,1,R,j.width,j.height);else n.texImage2D(t.TEXTURE_2D,0,R,j.width,j.height,0,xt,$t,null)}else if(y.isDataTexture)if(rt.length>0){if(pt&&Rt)n.texStorage2D(t.TEXTURE_2D,Ot,R,rt[0].width,rt[0].height);for(let _t=0,oe=rt.length;_t<oe;_t++)if(J=rt[_t],pt){if(It)n.texSubImage2D(t.TEXTURE_2D,_t,0,0,J.width,J.height,xt,$t,J.data)}else n.texImage2D(t.TEXTURE_2D,_t,R,J.width,J.height,0,xt,$t,J.data);y.generateMipmaps=!1}else if(pt){if(Rt)n.texStorage2D(t.TEXTURE_2D,Ot,R,j.width,j.height);if(It)ft(y,j,xt,$t)}else n.texImage2D(t.TEXTURE_2D,0,R,j.width,j.height,0,xt,$t,j.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){if(pt&&Rt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ot,R,rt[0].width,rt[0].height,j.depth);for(let _t=0,oe=rt.length;_t<oe;_t++)if(J=rt[_t],y.format!==ki)if(xt!==null)if(pt){if(It)if(y.layerUpdates.size>0){let qt=Wu(J.width,J.height,y.format,y.type);for(let Ct of y.layerUpdates){let fe=J.data.subarray(Ct*qt/J.data.BYTES_PER_ELEMENT,(Ct+1)*qt/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,_t,0,0,Ct,J.width,J.height,1,xt,fe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,_t,0,0,0,J.width,J.height,j.depth,xt,J.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,_t,R,J.width,J.height,j.depth,0,J.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pt){if(It)n.texSubImage3D(t.TEXTURE_2D_ARRAY,_t,0,0,0,J.width,J.height,j.depth,xt,$t,J.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,_t,R,J.width,J.height,j.depth,0,xt,$t,J.data);if(y.layerUpdates.size>0)y.clearLayerUpdates()}else{if(pt&&Rt)n.texStorage2D(t.TEXTURE_2D,Ot,R,rt[0].width,rt[0].height);for(let _t=0,oe=rt.length;_t<oe;_t++)if(J=rt[_t],y.format!==ki)if(xt!==null)if(pt){if(It)n.compressedTexSubImage2D(t.TEXTURE_2D,_t,0,0,J.width,J.height,xt,J.data)}else n.compressedTexImage2D(t.TEXTURE_2D,_t,R,J.width,J.height,0,J.data);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pt){if(It)n.texSubImage2D(t.TEXTURE_2D,_t,0,0,J.width,J.height,xt,$t,J.data)}else n.texImage2D(t.TEXTURE_2D,_t,R,J.width,J.height,0,xt,$t,J.data)}else if(y.isDataArrayTexture)if(pt){if(Rt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ot,R,j.width,j.height,j.depth);if(It)if(y.layerUpdates.size>0){let _t=Wu(j.width,j.height,y.format,y.type);for(let oe of y.layerUpdates){let qt=j.data.subarray(oe*_t/j.data.BYTES_PER_ELEMENT,(oe+1)*_t/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,oe,j.width,j.height,1,xt,$t,qt)}y.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,xt,$t,j.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,R,j.width,j.height,j.depth,0,xt,$t,j.data);else if(y.isData3DTexture)if(pt){if(Rt)n.texStorage3D(t.TEXTURE_3D,Ot,R,j.width,j.height,j.depth);if(It)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,xt,$t,j.data)}else n.texImage3D(t.TEXTURE_3D,0,R,j.width,j.height,j.depth,0,xt,$t,j.data);else if(y.isFramebufferTexture){if(Rt)if(pt)n.texStorage2D(t.TEXTURE_2D,Ot,R,j.width,j.height);else{let _t=j.width,oe=j.height;for(let qt=0;qt<Ot;qt++)n.texImage2D(t.TEXTURE_2D,qt,R,_t,oe,0,xt,$t,null),_t>>=1,oe>>=1}}else if(y.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let _t=t.canvas;if(_t.getAttribute("content")!=="drawable")_t.setAttribute("content","drawable");if(!j.hasAttribute("drawable"))j.setAttribute("drawable","");if(j.parentNode!==_t){_t.appendChild(j),d.add(y),_t.onpaint=(fe)=>{let Ve=fe.changedElements;for(let Gn of d)if(Ve.includes(Gn.image))Gn.needsUpdate=!0},_t.requestPaint();return}let oe;try{oe=_t.getElementImageDefaultSize(j)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;_t.requestPaint();return}let qt=Math.ceil(oe.width),Ct=Math.ceil(oe.height);if(qt===0||Ct===0)return;if(Rt||A.__width!==qt||A.__height!==Ct)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,qt,Ct,0,t.RGBA,t.UNSIGNED_BYTE,null),A.__width=qt,A.__height=Ct;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,j,{width:qt,height:Ct}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(rt.length>0){if(pt&&Rt){let _t=qe(rt[0]);n.texStorage2D(t.TEXTURE_2D,Ot,R,_t.width,_t.height)}for(let _t=0,oe=rt.length;_t<oe;_t++)if(J=rt[_t],pt){if(It)n.texSubImage2D(t.TEXTURE_2D,_t,0,0,xt,$t,J)}else n.texImage2D(t.TEXTURE_2D,_t,R,xt,$t,J);y.generateMipmaps=!1}else if(pt){if(Rt){let _t=qe(j);n.texStorage2D(t.TEXTURE_2D,Ot,R,_t.width,_t.height)}if(It)n.texSubImage2D(t.TEXTURE_2D,0,0,0,xt,$t,j)}else n.texImage2D(t.TEXTURE_2D,0,R,xt,$t,j);if(v(y)&&y.mipmapsAutoUpdate===!0)M(ot);if(yt.__version=gt.version,y.onUpdate)y.onUpdate(y)}A.__version=y.version}function Et(A,y,z){if(y.image.length!==6)return;let ot=tt(A,y),it=y.source;n.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+z);let gt=i.get(it);if(it.version!==gt.__version||ot===!0){n.activeTexture(t.TEXTURE0+z);let yt=_e.getPrimaries(_e.workingColorSpace),Z=y.colorSpace===Gs?null:_e.getPrimaries(y.colorSpace),j=y.colorSpace===Gs||yt===Z?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let xt=y.isCompressedTexture||y.image[0].isCompressedTexture,$t=y.image[0]&&y.image[0].isDataTexture,R=[];for(let Ct=0;Ct<6;Ct++){if(!xt&&!$t)R[Ct]=p(y.image[Ct],!0,s.maxCubemapSize);else R[Ct]=$t?y.image[Ct].image:y.image[Ct];R[Ct]=ne(y,R[Ct])}let J=R[0],rt=r.convert(y.format,y.colorSpace),pt=r.convert(y.type),Rt=T(y.internalFormat,rt,pt,y.normalized,y.colorSpace),It=y.isVideoTexture!==!0,Ot=gt.__version===void 0||ot===!0,_t=it.dataReady,oe=S(y,J);Zt(t.TEXTURE_CUBE_MAP,y);let qt;if(y.isDepthTexture){if(Rt=f(y.format===zi,y.type),Ot)if(It)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Rt,J.width,J.height);else for(let Ct=0;Ct<6;Ct++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Rt,J.width,J.height,0,rt,pt,null)}else if(xt){if(It&&Ot)n.texStorage2D(t.TEXTURE_CUBE_MAP,oe,Rt,J.width,J.height);for(let Ct=0;Ct<6;Ct++){qt=R[Ct].mipmaps;for(let fe=0;fe<qt.length;fe++){let Ve=qt[fe];if(y.format!==ki)if(rt!==null)if(It){if(_t)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,fe,0,0,Ve.width,Ve.height,rt,Ve.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,fe,Rt,Ve.width,Ve.height,0,Ve.data);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(It){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,fe,0,0,Ve.width,Ve.height,rt,pt,Ve.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,fe,Rt,Ve.width,Ve.height,0,rt,pt,Ve.data)}}}else{if(qt=y.mipmaps,It&&Ot){if(qt.length>0)oe++;let Ct=qe(R[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,oe,Rt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if($t){if(It){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,R[Ct].width,R[Ct].height,rt,pt,R[Ct].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Rt,R[Ct].width,R[Ct].height,0,rt,pt,R[Ct].data);for(let fe=0;fe<qt.length;fe++){let Gn=qt[fe].image[Ct].image;if(It){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,fe+1,0,0,Gn.width,Gn.height,rt,pt,Gn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,fe+1,Rt,Gn.width,Gn.height,0,rt,pt,Gn.data)}}else{if(It){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,rt,pt,R[Ct])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Rt,rt,pt,R[Ct]);for(let fe=0;fe<qt.length;fe++){let Ve=qt[fe];if(It){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,fe+1,0,0,rt,pt,Ve.image[Ct])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,fe+1,Rt,rt,pt,Ve.image[Ct])}}}if(v(y)&&y.mipmapsAutoUpdate===!0)M(t.TEXTURE_CUBE_MAP);if(gt.__version=it.version,y.onUpdate)y.onUpdate(y)}A.__version=y.version}function Wt(A,y,z,ot,it,gt){let yt=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),j=T(z.internalFormat,yt,Z,z.normalized,z.colorSpace),xt=i.get(y),$t=i.get(z);if($t.__renderTarget=y,!xt.__hasExternalTextures){let R=Math.max(1,y.width>>gt),J=Math.max(1,y.height>>gt);if(it===t.TEXTURE_3D||it===t.TEXTURE_2D_ARRAY)n.texImage3D(it,gt,j,R,J,y.depth,0,yt,Z,null);else n.texImage2D(it,gt,j,R,J,0,yt,Z,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,A),Te(y))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ot,it,$t.__webglTexture,0,vt(y));else if(it===t.TEXTURE_2D||it>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,ot,it,$t.__webglTexture,gt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Xt(A,y,z){if(t.bindRenderbuffer(t.RENDERBUFFER,A),y.depthBuffer){let ot=y.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,gt=f(y.stencilBuffer,it),yt=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(Te(y))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,vt(y),gt,y.width,y.height);else if(z)t.renderbufferStorageMultisample(t.RENDERBUFFER,vt(y),gt,y.width,y.height);else t.renderbufferStorage(t.RENDERBUFFER,gt,y.width,y.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,yt,t.RENDERBUFFER,A)}else{let ot=y.textures;for(let it=0;it<ot.length;it++){let gt=ot[it],yt=r.convert(gt.format,gt.colorSpace),Z=r.convert(gt.type),j=T(gt.internalFormat,yt,Z,gt.normalized,gt.colorSpace);if(Te(y))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,vt(y),j,y.width,y.height);else if(z)t.renderbufferStorageMultisample(t.RENDERBUFFER,vt(y),j,y.width,y.height);else t.renderbufferStorage(t.RENDERBUFFER,j,y.width,y.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ce(A,y,z){let ot=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(y.depthTexture);it.__renderTarget=y;let gt=ot?y.depthTexture.image[0]:y.depthTexture.image;if(!it.__webglTexture||gt.width!==y.width||gt.height!==y.height)gt.width=y.width,gt.height=y.height,y.depthTexture.needsUpdate=!0;if(ot)dt(y.depthTexture,0);else Lt(y.depthTexture,0);let yt=it.__webglTexture,Z=vt(y),j=ot?t.TEXTURE_CUBE_MAP_POSITIVE_X+z:t.TEXTURE_2D,xt=y.depthTexture.format===zi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(y.depthTexture.format===ks)if(Te(y))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,xt,j,yt,0,Z);else t.framebufferTexture2D(t.FRAMEBUFFER,xt,j,yt,0);else if(y.depthTexture.format===zi)if(Te(y))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,xt,j,yt,0,Z);else t.framebufferTexture2D(t.FRAMEBUFFER,xt,j,yt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(A){let y=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let ot=A.depthTexture;if(y.__depthDisposeCallback)y.__depthDisposeCallback();if(ot){let it=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),y.__depthDisposeCallback=it}y.__boundDepthTexture=ot}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let ot=0;ot<6;ot++)ce(y.__webglFramebuffer[ot],A,ot);else if(A.texture.mipmaps.length>0)ce(y.__webglFramebuffer[0],A,0);else ce(y.__webglFramebuffer,A,0);else if(z){y.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[ot]),y.__webglDepthbuffer[ot]===void 0)y.__webglDepthbuffer[ot]=t.createRenderbuffer(),Xt(y.__webglDepthbuffer[ot],A,!1);else{let it=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,gt=y.__webglDepthbuffer[ot];t.bindRenderbuffer(t.RENDERBUFFER,gt),t.framebufferRenderbuffer(t.FRAMEBUFFER,it,t.RENDERBUFFER,gt)}}else{if(A.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer);if(y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=t.createRenderbuffer(),Xt(y.__webglDepthbuffer,A,!1);else{let it=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,gt=y.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,gt),t.framebufferRenderbuffer(t.FRAMEBUFFER,it,t.RENDERBUFFER,gt)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ye(A,y,z){let ot=i.get(A);if(y!==void 0)Wt(ot.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(z!==void 0)de(A)}function N(A){let y=A.texture,z=i.get(A),ot=i.get(y);A.addEventListener("dispose",V),C(A);let it=A.textures,gt=A.isWebGLCubeRenderTarget===!0,yt=it.length>1;if(!yt){if(ot.__webglTexture===void 0)ot.__webglTexture=t.createTexture();ot.__version=y.version,o.memory.textures++}if(gt){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let j=0;j<y.mipmaps.length;j++)z.__webglFramebuffer[Z][j]=t.createFramebuffer()}else z.__webglFramebuffer[Z]=t.createFramebuffer()}else{if(y.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<y.mipmaps.length;Z++)z.__webglFramebuffer[Z]=t.createFramebuffer()}else z.__webglFramebuffer=t.createFramebuffer();if(yt)for(let Z=0,j=it.length;Z<j;Z++){let xt=i.get(it[Z]);if(xt.__webglTexture===void 0)xt.__webglTexture=t.createTexture(),o.memory.textures++}if(A.samples>0&&Te(A)===!1){z.__webglMultisampledFramebuffer=t.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<it.length;Z++){let j=it[Z];z.__webglColorRenderbuffer[Z]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let xt=r.convert(j.format,j.colorSpace),$t=r.convert(j.type),R=T(j.internalFormat,xt,$t,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),J=vt(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,J,R,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Z,t.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer)z.__webglDepthRenderbuffer=t.createRenderbuffer(),Xt(z.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(gt){n.bindTexture(t.TEXTURE_CUBE_MAP,ot.__webglTexture),Zt(t.TEXTURE_CUBE_MAP,y);for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)Wt(z.__webglFramebuffer[Z][j],A,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else Wt(z.__webglFramebuffer[Z],A,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);if(v(y))M(t.TEXTURE_CUBE_MAP);else if(y.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,y.mipmaps.length-1);n.unbindTexture()}else if(yt){for(let Z=0,j=it.length;Z<j;Z++){let xt=it[Z],$t=i.get(xt),R=t.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)R=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(R,$t.__webglTexture),Zt(R,xt),Wt(z.__webglFramebuffer,A,xt,t.COLOR_ATTACHMENT0+Z,R,0),v(xt))M(R)}n.unbindTexture()}else{let Z=t.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)Z=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(Z,ot.__webglTexture),Zt(Z,y),y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)Wt(z.__webglFramebuffer[j],A,y,t.COLOR_ATTACHMENT0,Z,j);else Wt(z.__webglFramebuffer,A,y,t.COLOR_ATTACHMENT0,Z,0);if(v(y))M(Z);else if(y.mipmaps.length>0)t.texParameteri(Z,t.TEXTURE_MAX_LEVEL,y.mipmaps.length-1);n.unbindTexture()}if(A.depthBuffer)de(A)}function Xe(A){let y=A.textures;for(let z=0,ot=y.length;z<ot;z++){let it=y[z];if(v(it)&&it.mipmapsAutoUpdate===!0){let gt=E(A),yt=i.get(it).__webglTexture;n.bindTexture(gt,yt),M(gt),n.unbindTexture()}}}let re=[];function Ge(A){if(A.samples>0){if(Te(A)===!1){let{textures:y,width:z,height:ot}=A,it=t.COLOR_BUFFER_BIT,gt=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,yt=i.get(A),Z=y.length>1;if(Z)for(let xt=0;xt<y.length;xt++)n.bindFramebuffer(t.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,yt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let xt=0;xt<y.length;xt++){if(A.resolveDepthBuffer){if(A.depthBuffer)it|=t.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)it|=t.STENCIL_BUFFER_BIT}if(Z){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let $t=i.get(y[xt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,$t,0)}if(t.blitFramebuffer(0,0,z,ot,0,0,z,ot,it,t.NEAREST),l===!0){if(re.length=0,re.push(t.COLOR_ATTACHMENT0+xt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)re.push(gt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,re)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Z)for(let xt=0;xt<y.length;xt++){n.bindFramebuffer(t.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xt,t.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let $t=i.get(y[xt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,yt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xt,t.TEXTURE_2D,$t,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[y])}}}function vt(A){return Math.min(s.maxSamples,A.samples)}function Te(A){let y=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function jt(A){let y=o.render.frame;if(h.get(A)!==y)h.set(A,y),A.update()}function ne(A,y){let{colorSpace:z,format:ot,type:it}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return y;if(z!==hu&&z!==Gs)if(_e.getTransfer(z)===Pe){if(ot!==ki||it!==oi)te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Qt("WebGLTextures: Unsupported texture color space:",z);return y}function qe(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)c.width=A.displayWidth,c.height=A.displayHeight;else c.width=A.width,c.height=A.height;return c}this.allocateTextureUnit=K,this.resetTextureUnits=Y,this.getTextureUnits=Tt,this.setTextureUnits=Mt,this.setTexture2D=Lt,this.setTexture2DArray=ct,this.setTexture3D=ut,this.setTextureCube=dt,this.rebindTextures=ye,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=Te,this.dispose=X}function Qb(t,e){function n(i,s=Gs){let r,o=_e.getTransfer(s);if(i===oi)return t.UNSIGNED_BYTE;if(i===Rh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Ch)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Vp)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Wp)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gp)return t.BYTE;if(i===Hp)return t.SHORT;if(i===Co)return t.UNSIGNED_SHORT;if(i===Ah)return t.INT;if(i===ls)return t.UNSIGNED_INT;if(i===yi)return t.FLOAT;if(i===bi)return t.HALF_FLOAT;if(i===Xp)return t.ALPHA;if(i===qp)return t.RGB;if(i===ki)return t.RGBA;if(i===ks)return t.DEPTH_COMPONENT;if(i===zi)return t.DEPTH_STENCIL;if(i===Yp)return t.RED;if(i===Ph)return t.RED_INTEGER;if(i===zs)return t.RG;if(i===Ih)return t.RG_INTEGER;if(i===Dh)return t.RGBA_INTEGER;if(i===cl||i===hl||i===ul||i===dl)if(o===Pe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===cl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===cl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ul)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lh||i===Nh||i===Uh||i===Oh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fh||i===Bh||i===kh||i===zh||i===Gh||i===fl||i===Hh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fh||i===Bh)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===zh)return r.COMPRESSED_R11_EAC;if(i===Gh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===fl)return r.COMPRESSED_RG11_EAC;if(i===Hh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vh||i===Wh||i===Xh||i===qh||i===Yh||i===Zh||i===$h||i===Jh||i===Kh||i===jh||i===Qh||i===tu||i===eu||i===nu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$h)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===iu||i===su||i===ru)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===iu)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===su)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ru)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ou||i===au||i===pl||i===lu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ou)return r.COMPRESSED_RED_RGTC1_EXT;if(i===au)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Bs)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var tS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eS=`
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

}`;class ng{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new El(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new Vi({vertexShader:tS,fragmentShader:eS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Un(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ig extends Si{constructor(t,e){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,d=null,u=null,g=null,x=typeof XRWebGLBinding<"u",w=new ng,m={},_=e.getContextAttributes(),p=null,v=null,M=[],E=[],T=new ht,f=null,S=null,C=new fn;C.viewport=new Ne;let D=new fn;D.viewport=new Ne;let I=[C,D],V=new Gu,O=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let lt=M[K];if(lt===void 0)lt=new Do,M[K]=lt;return lt.getTargetRaySpace()},this.getControllerGrip=function(K){let lt=M[K];if(lt===void 0)lt=new Do,M[K]=lt;return lt.getGripSpace()},this.getHand=function(K){let lt=M[K];if(lt===void 0)lt=new Do,M[K]=lt;return lt.getHandSpace()};function X(K){let lt=E.indexOf(K.inputSource);if(lt===-1)return;let Lt=M[lt];if(Lt!==void 0)Lt.update(K.inputSource,K.frame,l||r),Lt.dispatchEvent({type:K.type,data:K.inputSource})}function Q(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",k);for(let K=0;K<M.length;K++){let lt=E[K];if(lt===null)continue;E[K]=null,M[K].disconnect(lt)}O=null,F=null,w.reset();for(let K in m)delete m[K];if(t.setRenderTarget(p),u=null,d=null,h=null,i=null,v=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(f),t.setSize(T.width,T.height,!1),S!==null){let K=S.camera;K.fov=S.fov,K.zoom=S.zoom,K.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){if(s=K,n.isPresenting===!0)te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){if(o=K,n.isPresenting===!0)te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&x)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",k),_.xrCompatible!==!0)await e.makeXRCompatible();if(f=t.getPixelRatio(),t.getSize(T),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Lt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,Lt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new qn(u.framebufferWidth,u.framebufferHeight,{format:ki,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Lt=null,ct=null,ut=null;if(_.depth)ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=_.stencil?zi:ks,ct=_.stencil?Bs:ls;let dt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(dt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new qn(d.textureWidth,d.textureHeight,{format:ki,type:oi,depthTexture:new hs(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),Mt.setContext(i),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function k(K){for(let lt=0;lt<K.removed.length;lt++){let Lt=K.removed[lt],ct=E.indexOf(Lt);if(ct>=0)E[ct]=null,M[ct].disconnect(Lt)}for(let lt=0;lt<K.added.length;lt++){let Lt=K.added[lt],ct=E.indexOf(Lt);if(ct===-1){for(let dt=0;dt<M.length;dt++)if(dt>=E.length){E.push(Lt),ct=dt;break}else if(E[dt]===null){E[dt]=Lt,ct=dt;break}if(ct===-1)break}let ut=M[ct];if(ut)ut.connect(Lt)}}function et(K,lt){if(lt===null)K.matrixWorld.copy(K.matrix);else K.matrixWorld.multiplyMatrices(lt.matrixWorld,K.matrix);K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let{near:lt,far:Lt}=K;if(w.texture!==null){if(w.depthNear>0)lt=w.depthNear;if(w.depthFar>0)Lt=w.depthFar}if(V.near=D.near=C.near=lt,V.far=D.far=C.far=Lt,O!==V.near||F!==V.far)i.updateRenderState({depthNear:V.near,depthFar:V.far}),O=V.near,F=V.far;V.layers.mask=K.layers.mask|6,C.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;let ct=K.parent,ut=V.cameras;et(V,ct);for(let dt=0;dt<ut.length;dt++)et(ut[dt],ct);if(V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),S===null&&K.isPerspectiveCamera)S={camera:K,fov:K.fov,zoom:K.zoom};G(K,V,ct)};function G(K,lt,Lt){if(Lt===null)K.matrix.copy(lt.matrixWorld);else K.matrix.copy(Lt.matrixWorld),K.matrix.invert(),K.matrix.multiply(lt.matrixWorld);if(K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse),K.isPerspectiveCamera)K.fov=Pr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1}this.getCamera=function(){return V},this.getFoveation=function(){if(d===null&&u===null)return;return a},this.setFoveation=function(K){if(a=K,d!==null)d.fixedFoveation=K;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=K},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(V)},this.getCameraTexture=function(K){return m[K]};let Y=null;function Tt(K,lt){if(c=lt.getViewerPose(l||r),g=lt,c!==null){let Lt=c.views;if(u!==null)t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v);let ct=!1;if(Lt.length!==V.cameras.length)V.cameras.length=0,ct=!0;for(let Ht=0;Ht<Lt.length;Ht++){let Ft=Lt[Ht],Zt=null;if(u!==null)Zt=u.getViewport(Ft);else{let at=h.getViewSubImage(d,Ft);if(Zt=at.viewport,Ht===0)t.setRenderTargetTextures(v,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(v)}let tt=I[Ht];if(tt===void 0)tt=new fn,tt.layers.enable(Ht),tt.viewport=new Ne,I[Ht]=tt;if(tt.matrix.fromArray(Ft.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ft.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Ht===0)V.matrix.copy(tt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale);if(ct===!0)V.cameras.push(tt)}let ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Ht=h.getDepthInformation(Lt[0]);if(Ht&&Ht.isValid&&Ht.texture)w.init(Ht,i.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let Ht=0;Ht<Lt.length;Ht++){let Ft=Lt[Ht].camera;if(Ft){let Zt=m[Ft];if(!Zt)Zt=new El,m[Ft]=Zt;let tt=h.getCameraImage(Ft);Zt.sourceTexture=tt}}}}for(let Lt=0;Lt<M.length;Lt++){let ct=E[Lt],ut=M[Lt];if(ct!==null&&ut!==void 0)ut.update(ct,lt,l||r)}if(Y)Y(K,lt);if(lt.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:lt});g=null}let Mt=new zm;Mt.setAnimationLoop(Tt),this.setAnimationLoop=function(K){Y=K},this.dispose=function(){}}}var nS=new Ae,sg=new ie;sg.set(-1,0,0,0,1,0,0,0,1);function iS(t,e){function n(m,_){if(m.matrixAutoUpdate===!0)m.updateMatrix();_.value.copy(m.matrix)}function i(m,_){if(_.color.getRGB(m.fogColor.value,Au(t)),_.isFog)m.fogNear.value=_.near,m.fogFar.value=_.far;else if(_.isFogExp2)m.fogDensity.value=_.density}function s(m,_,p,v,M){if(_.isNodeMaterial)_.uniformsNeedUpdate=!1;else if(_.isMeshBasicMaterial)r(m,_);else if(_.isMeshLambertMaterial){if(r(m,_),_.envMap)m.envMapIntensity.value=_.envMapIntensity}else if(_.isMeshToonMaterial)r(m,_),d(m,_);else if(_.isMeshPhongMaterial){if(r(m,_),h(m,_),_.envMap)m.envMapIntensity.value=_.envMapIntensity}else if(_.isMeshStandardMaterial){if(r(m,_),u(m,_),_.isMeshPhysicalMaterial)g(m,_,M)}else if(_.isMeshMatcapMaterial)r(m,_),x(m,_);else if(_.isMeshDepthMaterial)r(m,_);else if(_.isMeshDistanceMaterial)r(m,_),w(m,_);else if(_.isMeshNormalMaterial)r(m,_);else if(_.isLineBasicMaterial){if(o(m,_),_.isLineDashedMaterial)a(m,_)}else if(_.isPointsMaterial)l(m,_,p,v);else if(_.isSpriteMaterial)c(m,_);else if(_.isShadowMaterial)m.color.value.copy(_.color),m.opacity.value=_.opacity;else if(_.isShaderMaterial)_.uniformsNeedUpdate=!1}function r(m,_){if(m.opacity.value=_.opacity,_.color)m.diffuse.value.copy(_.color);if(_.emissive)m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity);if(_.map)m.map.value=_.map,n(_.map,m.mapTransform);if(_.alphaMap)m.alphaMap.value=_.alphaMap,n(_.alphaMap,m.alphaMapTransform);if(_.bumpMap){if(m.bumpMap.value=_.bumpMap,n(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===pn)m.bumpScale.value*=-1}if(_.normalMap){if(m.normalMap.value=_.normalMap,n(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===pn)m.normalScale.value.negate()}if(_.displacementMap)m.displacementMap.value=_.displacementMap,n(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias;if(_.emissiveMap)m.emissiveMap.value=_.emissiveMap,n(_.emissiveMap,m.emissiveMapTransform);if(_.specularMap)m.specularMap.value=_.specularMap,n(_.specularMap,m.specularMapTransform);if(_.alphaTest>0)m.alphaTest.value=_.alphaTest;let p=e.get(_),{envMap:v,envMapRotation:M}=p;if(v){if(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(nS.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(sg);m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio}if(_.lightMap)m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,n(_.lightMap,m.lightMapTransform);if(_.aoMap)m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,n(_.aoMap,m.aoMapTransform)}function o(m,_){if(m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map)m.map.value=_.map,n(_.map,m.mapTransform)}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,p,v){if(m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*p,m.scale.value=v*0.5,_.map)m.map.value=_.map,n(_.map,m.uvTransform);if(_.alphaMap)m.alphaMap.value=_.alphaMap,n(_.alphaMap,m.alphaMapTransform);if(_.alphaTest>0)m.alphaTest.value=_.alphaTest}function c(m,_){if(m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map)m.map.value=_.map,n(_.map,m.mapTransform);if(_.alphaMap)m.alphaMap.value=_.alphaMap,n(_.alphaMap,m.alphaMapTransform);if(_.alphaTest>0)m.alphaTest.value=_.alphaTest}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,0.0001)}function d(m,_){if(_.gradientMap)m.gradientMap.value=_.gradientMap}function u(m,_){if(m.metalness.value=_.metalness,_.metalnessMap)m.metalnessMap.value=_.metalnessMap,n(_.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=_.roughness,_.roughnessMap)m.roughnessMap.value=_.roughnessMap,n(_.roughnessMap,m.roughnessMapTransform);if(_.envMap)m.envMapIntensity.value=_.envMapIntensity}function g(m,_,p){if(m.ior.value=_.ior,_.diffuseRoughness>0){if(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap)m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,n(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(_.sheen>0){if(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap)m.sheenColorMap.value=_.sheenColorMap,n(_.sheenColorMap,m.sheenColorMapTransform);if(_.sheenRoughnessMap)m.sheenRoughnessMap.value=_.sheenRoughnessMap,n(_.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(_.clearcoat>0){if(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap)m.clearcoatMap.value=_.clearcoatMap,n(_.clearcoatMap,m.clearcoatMapTransform);if(_.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,n(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(_.clearcoatNormalMap){if(m.clearcoatNormalMap.value=_.clearcoatNormalMap,n(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===pn)m.clearcoatNormalScale.value.negate()}}if(_.dispersion>0)m.dispersion.value=_.dispersion;if(_.retroreflectivity>0)m.retroreflectivity.value=_.retroreflectivity;if(_.iridescence>0){if(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap)m.iridescenceMap.value=_.iridescenceMap,n(_.iridescenceMap,m.iridescenceMapTransform);if(_.iridescenceThicknessMap)m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,n(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(_.transmission>0){if(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=p.texture,m.transmissionSamplerSize.value.set(p.width,p.height),_.transmissionMap)m.transmissionMap.value=_.transmissionMap,n(_.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=_.thickness,_.thicknessMap)m.thicknessMap.value=_.thicknessMap,n(_.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)}if(_.anisotropy>0){if(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap)m.anisotropyMap.value=_.anisotropyMap,n(_.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap)m.specularColorMap.value=_.specularColorMap,n(_.specularColorMap,m.specularColorMapTransform);if(_.specularIntensityMap)m.specularIntensityMap.value=_.specularIntensityMap,n(_.specularIntensityMap,m.specularIntensityMapTransform)}function x(m,_){if(_.matcap)m.matcap.value=_.matcap}function w(m,_){let p=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(p.matrixWorld),m.nearDistance.value=p.shadow.camera.near,m.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sS(t,e,n,i){let s={},r={};function o(p,v){let M=v.program;i.uniformBlockBinding(p,M,s[p.id])}function a(p,v){let M=s[p.id];if(M===void 0)x(p),M=l(p),s[p.id]=M,p.addEventListener("dispose",m);let E=v.program;i.updateUBOMapping(p,E);let T=e.render.frame;if(r[p.id]!==T)c(p),r[p.id]=T}function l(p){let v=t.createBuffer(),{__size:M,usage:E}=p;return t.bindBuffer(t.UNIFORM_BUFFER,v),t.bufferData(t.UNIFORM_BUFFER,M,E),t.bindBuffer(t.UNIFORM_BUFFER,null),v}function c(p){let v=s[p.id],{uniforms:M,__cache:E}=p;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let T=0,f=M.length;T<f;T++){let S=M[T];if(Array.isArray(S))for(let C=0,D=S.length;C<D;C++)h(S[C],T,C,E);else h(S,T,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(p,v,M,E){if(u(p,v,M,E)===!0){let{__offset:T,value:f}=p;if(Array.isArray(f)){let S=0;for(let C=0;C<f.length;C++){let D=f[C],I=w(D,!0);d(D,p.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,p.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,T,p.__data)}}function d(p,v,M){if(typeof p==="number"||typeof p==="boolean")v[M]=p;else if(p.isMatrix3)v[M]=p.elements[0],v[M+1]=p.elements[1],v[M+2]=p.elements[2],v[M+3]=0,v[M+4]=p.elements[3],v[M+5]=p.elements[4],v[M+6]=p.elements[5],v[M+7]=0,v[M+8]=p.elements[6],v[M+9]=p.elements[7],v[M+10]=p.elements[8],v[M+11]=0;else if(ArrayBuffer.isView(p))v.set(p.subarray(0,v.length-M),M);else p.toArray(v,M)}function u(p,v,M,E){let T=p.value,f=v+"_"+M;if(Array.isArray(T)){if(E[f]===void 0)E[f]=[];let S=E[f],C=!1;for(let D=0;D<T.length;D++)if(g(T[D],S,D)===!0)C=!0;return C}return g(T,E,f)}function g(p,v,M){if(v[M]===void 0){if(typeof p==="number"||typeof p==="boolean")v[M]=p;else if(ArrayBuffer.isView(p))v[M]=p.slice();else v[M]=p.clone();return!0}else{let E=v[M];if(typeof p==="number"||typeof p==="boolean"){if(E!==p)return v[M]=p,!0}else if(ArrayBuffer.isView(p))return!0;else if(E.equals(p)===!1)return E.copy(p),!0}return!1}function x(p){let v=p.uniforms,M=0,E=16;for(let f=0,S=v.length;f<S;f++){let C=Array.isArray(v[f])?v[f]:[v[f]];for(let D=0,I=C.length;D<I;D++){let V=C[D],O=Array.isArray(V.value)?V.value:[V.value],F=Array.isArray(v[f])||Array.isArray(V.value),X=M;for(let k=0,et=O.length;k<et;k++){let G=O[k],Y=w(G,F),Tt=M%E,Mt=Tt%Y.boundary,K=Tt+Mt;if(M+=Mt,K!==0&&E-K<Y.storage)M+=E-K;if(k===0)X=M;M+=Y.storage}let Q=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new Q((M-X)/Float32Array.BYTES_PER_ELEMENT),V.__offset=X}}let T=M%E;if(T>0)M+=E-T;return p.__size=M,p.__cache={},this}function w(p,v){let M={boundary:0,storage:0};if(typeof p==="number"||typeof p==="boolean")M.boundary=4,M.storage=4;else if(p.isVector2)M.boundary=8,M.storage=8;else if(p.isVector3||p.isColor)M.boundary=16,M.storage=12;else if(p.isVector4)M.boundary=16,M.storage=16;else if(p.isMatrix3)M.boundary=16,M.storage=48;else if(p.isMatrix4)M.boundary=16,M.storage=64;else if(p.isTexture)te("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(p))M.boundary=16,M.storage=p.byteLength;else te("WebGLRenderer: Unsupported uniform value type.",p);if(v===!0)M.boundary=16,M.storage=Math.ceil(M.storage/16)*16;return M}function m(p){let v=p.target;v.removeEventListener("dispose",m),t.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function _(){for(let p in s)t.deleteBuffer(s[p]);s={},r={}}return{bind:o,update:a,dispose:_}}var rS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function oS(){if(Mi===null)Mi=new yl(rS,16,16,zs,bi),Mi.name="DFG_LUT",Mi.minFilter=Xn,Mi.magFilter=Xn,Mi.wrapS=al,Mi.wrapT=al,Mi.generateMipmaps=!1,Mi.needsUpdate=!0;return Mi}class $u{constructor(t={}){let{canvas:e=tm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=oi}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let x=u,w=new Set([Dh,Ih,Ph]),m=new Set([oi,ls,Co,Bs,Rh,Ch]),_=new Uint32Array(4),p=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,E=null,T=[],f=[],S=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,I=null,V=null,O=null,F=null;this._outputColorSpace=ml;let X=0,Q=0,k=null,et=-1,G=null,Y=new Ne,Tt=new Ne,Mt=null,K=new he(0),lt=0,{width:Lt,height:ct}=e,ut=1,dt=null,Kt=null,Ht=new Ne(0,0,Lt,ct),Ft=new Ne(0,0,Lt,ct),Zt=!1,tt=new Ns,at=new Sl,ft=!1,wt=!1,Et=new Ae,Wt=new P,Xt=new Ne,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function ye(){return k===null?ut:1}let N=n;function Xe(b,L){return e.getContext(b,L)}let re,Ge,vt,Te,jt,ne,qe,A,y,z,ot,it,gt,yt,Z,j,xt,$t,R,J,rt,pt,Rt;try{let b={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${rp}`);if(e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",qt,!1),N===null){if(N=Xe("webgl2",b),N===null)if(Xe("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(b){throw e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),Qt("WebGLRenderer: "+b.message),b}function It(){if(re=new _y(N),re.init(),rt=new Qb(N,re),Ge=new oy(N,re,t,rt),vt=new Kb(N,re),Ge.reversedDepthBuffer&&d)vt.buffers.depth.setReversed(!0);V=N.createFramebuffer(),O=N.createFramebuffer(),F=N.createFramebuffer(),Te=new yy(N),jt=new Fb,ne=new jb(N,re,vt,jt,Ge,rt,Te),qe=new gy(C),A=new vx(N),pt=new sy(N,A),y=new xy(N,A,Te,pt),z=new Sy(N,y,A,pt,Te),$t=new by(N,Ge,ne),Z=new ay(jt),ot=new Ob(C,qe,re,Ge,pt,Z),it=new iS(C,jt),gt=new kb,yt=new Xb(re),xt=new iy(C,qe,vt,z,g,a),j=new Jb(C,z,Ge),Rt=new sS(N,Te,Ge,vt),R=new ry(N,re,Te),J=new vy(N,re,Te),Te.programs=ot.programs,C.capabilities=Ge,C.extensions=re,C.properties=jt,C.renderLists=gt,C.shadowMap=j,C.state=vt,C.info=Te}if(x!==oi)S=new wy(x,e.width,e.height,o,i,s);let Ot=new ig(C,N);this.xr=Ot,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=re.get("WEBGL_lose_context");if(b)b.loseContext()},this.forceContextRestore=function(){let b=re.get("WEBGL_lose_context");if(b)b.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(b){if(b===void 0||b===ut)return;ut=b,this.setSize(Lt,ct,!1)},this.getSize=function(b){return b.set(Lt,ct)},this.setSize=function(b,L,q=!0){if(Ot.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Lt=b,ct=L,e.width=Math.floor(b*ut),e.height=Math.floor(L*ut),q===!0)e.style.width=b+"px",e.style.height=L+"px";if(S!==null)S.setSize(e.width,e.height);this.setViewport(0,0,b,L)},this.getDrawingBufferSize=function(b){return b.set(Lt*ut,ct*ut).floor()},this.setDrawingBufferSize=function(b,L,q){if(Lt=b,ct=L,ut=q,e.width=Math.floor(b*q),e.height=Math.floor(L*q),S!==null)S.setSize(e.width,e.height);this.setViewport(0,0,b,L)},this.setEffects=function(b){if(x===oi){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let L=0;L<b.length;L++)if(b[L].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Y)},this.getViewport=function(b){return b.copy(Ht)},this.setViewport=function(b,L,q,H){if(b.isVector4)Ht.set(b.x,b.y,b.z,b.w);else Ht.set(b,L,q,H);vt.viewport(Y.copy(Ht).multiplyScalar(ye()).round())},this.getScissor=function(b){return b.copy(Ft)},this.setScissor=function(b,L,q,H){if(b.isVector4)Ft.set(b.x,b.y,b.z,b.w);else Ft.set(b,L,q,H);vt.scissor(Tt.copy(Ft).multiplyScalar(ye()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(b){vt.setScissorTest(Zt=b)},this.setOpaqueSort=function(b){dt=b},this.setTransparentSort=function(b){Kt=b},this.getClearColor=function(b){return b.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(b=!0,L=!0,q=!0){let H=0;if(b){let W=!1;if(k!==null){let bt=k.texture.format;W=w.has(bt)}if(W){let bt=k.texture.type,Bt=m.has(bt),St=xt.getClearColor(),Dt=xt.getClearAlpha(),{r:Jt,g:ee,b:ge}=St;if(Bt)_[0]=Jt,_[1]=ee,_[2]=ge,_[3]=Dt,N.clearBufferuiv(N.COLOR,0,_);else p[0]=Jt,p[1]=ee,p[2]=ge,p[3]=Dt,N.clearBufferiv(N.COLOR,0,p)}else H|=N.COLOR_BUFFER_BIT}if(L)H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(q)H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(H!==0)N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),I=b},this.dispose=function(){if(e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),S!==null)S.dispose();xt.dispose(),gt.dispose(),yt.dispose(),ne.dispose(),jt.dispose(),qe.dispose(),z.dispose(),y.dispose(),pt.dispose(),Rt.dispose(),ot.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",pf),Ot.removeEventListener("sessionend",mf),Ts.stop()};function _t(b){b.preventDefault(),_u("WebGLRenderer: Context Lost."),D=!0}function oe(){_u("WebGLRenderer: Context Restored."),D=!1;let b=Te.autoReset,L=j.enabled,q=j.autoUpdate,H=j.needsUpdate,W=j.type;It(),Te.autoReset=b,j.enabled=L,j.autoUpdate=q,j.needsUpdate=H,j.type=W}function qt(b){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ct(b){let L=b.target;L.removeEventListener("dispose",Ct),fe(L)}function fe(b){Ve(b),jt.remove(b)}function Ve(b){let L=jt.get(b).programs;if(L!==void 0){if(L.forEach(function(q){ot.releaseProgram(q)}),b.isShaderMaterial||b.isNodeMaterial)ot.releaseShaderCache(b)}}this.renderBufferDirect=function(b,L,q,H,W,bt){if(L===null)L=ce;let Bt=W.isMesh&&W.matrixWorld.determinantAffine()<0,St=q0(b,L,q,H,W);vt.setMaterial(H,Bt);let Dt=q.index,Jt=1;if(H.wireframe===!0){if(Dt=y.getWireframeAttribute(q),Dt===void 0)return;Jt=2}let ee=q.drawRange,ge=q.attributes.position,Vt=ee.start*Jt,pe=(ee.start+ee.count)*Jt;if(bt!==null)Vt=Math.max(Vt,bt.start*Jt),pe=Math.min(pe,(bt.start+bt.count)*Jt);if(Dt!==null)Vt=Math.max(Vt,0),pe=Math.min(pe,Dt.count);else if(ge!==void 0&&ge!==null)Vt=Math.max(Vt,0),pe=Math.min(pe,ge.count);let Be=pe-Vt;if(Be<0||Be===1/0)return;pt.setup(W,H,St,q,Dt);let Ie,Ce=R;if(Dt!==null)Ie=A.get(Dt),Ce=J,Ce.setIndex(Ie);if(W.isMesh)if(H.wireframe===!0)vt.setLineWidth(H.wireframeLinewidth*ye()),Ce.setMode(N.LINES);else Ce.setMode(N.TRIANGLES);else if(W.isLine){let cn=H.linewidth;if(cn===void 0)cn=1;if(vt.setLineWidth(cn*ye()),W.isLineSegments)Ce.setMode(N.LINES);else if(W.isLineLoop)Ce.setMode(N.LINE_LOOP);else Ce.setMode(N.LINE_STRIP)}else if(W.isPoints)Ce.setMode(N.POINTS);else if(W.isSprite)Ce.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(!re.get("WEBGL_multi_draw")){let{_multiDrawStarts:cn,_multiDrawCounts:kt,_multiDrawCount:xn}=W,be=Dt?A.get(Dt).bytesPerElement:1,Es=jt.get(H).currentProgram.getUniforms();for(let hn=0;hn<xn;hn++)Es.setValue(N,"_gl_DrawID",hn),Ce.render(cn[hn]/be,kt[hn])}else Ce.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)Ce.renderInstances(Vt,Be,W.count);else if(q.isInstancedBufferGeometry){let cn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,kt=Math.min(q.instanceCount,cn);Ce.renderInstances(Vt,Be,kt)}else Ce.render(Vt,Be)};function Gn(b,L,q,H){if(I!==null&&b.isNodeMaterial)I.setObject(H,b);if(ft===!0)Z.setState(b,q,!1);if(b.transparent===!0&&b.side===Wn&&b.forceSinglePass===!1)b.side=pn,b.needsUpdate=!0,oo(b,L,H),b.side=Lr,b.needsUpdate=!0,oo(b,L,H),b.side=Wn;else oo(b,L,H)}this.compile=function(b,L,q=null){if(q===null)q=b;if(I!==null)I.renderStart(b,L,q);if(E=yt.get(q),E.init(L),f.push(E),q.traverseVisible(function(W){if(W.isLight&&W.layers.test(L.layers)){if(E.pushLight(W),W.castShadow)E.pushShadow(W)}}),b!==q)b.traverseVisible(function(W){if(W.isLight&&W.layers.test(L.layers)){if(E.pushLight(W),W.castShadow)E.pushShadow(W)}});if(E.setupLights(),I!==null)I.updateLights(E.state.lightsArray);if(wt=this.localClippingEnabled,ft=Z.init(this.clippingPlanes,wt),ft===!0)Z.setGlobalState(this.clippingPlanes,L);if(I!==null)j.render(E.state.shadowsArray,q,L);let H=new Set;if(b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let bt=W.material;if(bt)if(Array.isArray(bt))for(let Bt=0;Bt<bt.length;Bt++){let St=bt[Bt];Gn(St,q,L,W),H.add(St)}else Gn(bt,q,L,W),H.add(bt)}),E=f.pop(),I!==null)I.renderEnd();return H},this.compileAsync=function(b,L,q=null){let H=this.compile(b,L,q);return new Promise((W)=>{function bt(){if(H.forEach(function(Bt){let Dt=jt.get(Bt).currentProgram;if(Dt===void 0||Dt.isReady())H.delete(Bt)}),H.size===0){W(b);return}setTimeout(bt,10)}if(re.get("KHR_parallel_shader_compile")!==null)bt();else setTimeout(bt,10)})};let zc=null;function W0(b){if(zc)zc(b)}function pf(){Ts.stop()}function mf(){Ts.start()}let Ts=new zm;if(Ts.setAnimationLoop(W0),typeof self<"u")Ts.setContext(self);this.setAnimationLoop=function(b){zc=b,Ot.setAnimationLoop(b),b===null?Ts.stop():Ts.start()},Ot.addEventListener("sessionstart",pf),Ot.addEventListener("sessionend",mf),this.render=function(b,L){if(L!==void 0&&L.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(I!==null)I.renderStart(b,L);let q=Ot.enabled===!0&&Ot.isPresenting===!0,H=S!==null&&(k===null||q)&&S.begin(C,k);if(b.matrixWorldAutoUpdate===!0)b.updateMatrixWorld();if(L.parent===null&&L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(Ot.enabled===!0&&Ot.isPresenting===!0&&(S===null||S.isCompositing()===!1)){if(Ot.cameraAutoUpdate===!0)Ot.updateCamera(L);L=Ot.getCamera()}if(b.isScene===!0)b.onBeforeRender(C,b,L,k);if(E=yt.get(b,f.length),E.init(L),E.state.textureUnits=ne.getTextureUnits(),f.push(E),Et.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera)at.setFromArrayCamera(L);else tt.setFromProjectionMatrix(Et,gu,L.reversedDepth);if(wt=this.localClippingEnabled,ft=Z.init(this.clippingPlanes,wt),M=gt.get(b,T.length),M.init(),T.push(M),this.info.render.frame++,Ot.enabled===!0&&Ot.isPresenting===!0){let Bt=C.xr.getDepthSensingMesh();if(Bt!==null)Gc(Bt,L,-1/0,C.sortObjects)}if(Gc(b,L,0,C.sortObjects),M.finish(),I!==null)I.updateLights(E.state.lightsArray);if(C.sortObjects===!0)M.sort(dt,Kt);if(de=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,de)xt.addToRenderList(M,b);if(this.info.autoReset===!0)this.info.reset();if(ft===!0)Z.beginShadows();let W=E.state.shadowsArray;if(j.render(W,b,L),ft===!0)Z.endShadows();if((H&&S.hasRenderPass())===!1){let Bt=M.opaque,St=M.transmissive;if(E.setupLights(),L.isArrayCamera){let Dt=L.cameras;if(St.length>0)for(let Jt=0,ee=Dt.length;Jt<ee;Jt++){let ge=Dt[Jt];_f(Bt,St,b,ge)}if(de)xt.render(b);for(let Jt=0,ee=Dt.length;Jt<ee;Jt++){let ge=Dt[Jt];gf(M,b,ge,ge.viewport)}}else{if(St.length>0)_f(Bt,St,b,L);if(de)xt.render(b);gf(M,b,L)}}if(k!==null&&Q===0)ne.updateMultisampleRenderTarget(k),ne.updateRenderTargetMipmap(k);if(H)S.end(C);if(b.isScene===!0)b.onAfterRender(C,b,L);if(pt.resetDefaultState(),et=-1,G=null,f.pop(),f.length>0){if(E=f[f.length-1],ne.setTextureUnits(E.state.textureUnits),ft===!0)Z.setGlobalState(C.clippingPlanes,E.state.camera)}else E=null;if(T.pop(),T.length>0)M=T[T.length-1];else M=null;if(I!==null)I.renderEnd()};function Gc(b,L,q,H){if(b.visible===!1)return;if(b.layers.test(L.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD){if(b.autoUpdate===!0)b.update(L)}else if(b.isLight){if(E.pushLight(b),b.castShadow)E.pushShadow(b)}else if(b.isSprite){let Bt=L.isArrayCamera?at:tt;if(!b.frustumCulled||b.intersectsFrustum(Bt)){if(H)Xt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Et);let St=z.update(b),Dt=b.material;if(Dt.visible)M.push(b,St,Dt,q,Xt.z,null,L)}}else if(b.isMesh||b.isLine||b.isPoints){let Bt=L.isArrayCamera?at:tt;if(!b.frustumCulled||b.intersectsFrustum(Bt)){let St=z.update(b),Dt=b.material;if(H){if(b.boundingSphere!==void 0){if(b.boundingSphere===null)b.computeBoundingSphere();Xt.copy(b.boundingSphere.center)}else{if(St.boundingSphere===null)St.computeBoundingSphere();Xt.copy(St.boundingSphere.center)}Xt.applyMatrix4(b.matrixWorld).applyMatrix4(Et)}if(Array.isArray(Dt)){let Jt=St.groups;for(let ee=0,ge=Jt.length;ee<ge;ee++){let Vt=Jt[ee],pe=Dt[Vt.materialIndex];if(pe&&pe.visible)M.push(b,St,pe,q,Xt.z,Vt,L)}}else if(Dt.visible)M.push(b,St,Dt,q,Xt.z,null,L)}}}let bt=b.children;for(let Bt=0,St=bt.length;Bt<St;Bt++)Gc(bt[Bt],L,q,H)}function gf(b,L,q,H){let{opaque:W,transmissive:bt,transparent:Bt}=b;if(E.setupLightsView(q),ft===!0)Z.setGlobalState(C.clippingPlanes,q);if(H)vt.viewport(Y.copy(H));if(W.length>0)Ra(W,L,q);if(bt.length>0)Ra(bt,L,q);if(Bt.length>0)Ra(Bt,L,q);vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function _f(b,L,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let Vt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new qn(1,1,{generateMipmaps:!0,type:Vt?bi:oi,minFilter:Ur,samples:Math.max(4,Ge.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let bt=E.state.transmissionRenderTarget[H.id],Bt=H.viewport||Y;bt.setSize(Bt.z*C.transmissionResolutionScale,Bt.w*C.transmissionResolutionScale);let St=C.getRenderTarget(),Dt=C.getActiveCubeFace(),Jt=C.getActiveMipmapLevel();if(C.setRenderTarget(bt),C.getClearColor(K),lt=C.getClearAlpha(),lt<1)C.setClearColor(16777215,0.5);if(C.clear(),de)xt.render(q);let ee=C.toneMapping;C.toneMapping=vi;let ge=H.viewport;if(H.viewport!==void 0)H.viewport=void 0;if(E.setupLightsView(H),ft===!0)Z.setGlobalState(C.clippingPlanes,H);if(Ra(b,q,H),ne.updateMultisampleRenderTarget(bt),ne.updateRenderTargetMipmap(bt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let pe=0,Be=L.length;pe<Be;pe++){let Ie=L[pe],{object:Ce,geometry:cn,material:kt,group:xn}=Ie;if(kt.side===Wn&&Ce.layers.test(H.layers)){let be=kt.side;kt.side=pn,kt.needsUpdate=!0,xf(Ce,q,H,cn,kt,xn),kt.side=be,kt.needsUpdate=!0,Vt=!0}}if(Vt===!0)ne.updateMultisampleRenderTarget(bt),ne.updateRenderTargetMipmap(bt)}if(C.setRenderTarget(St,Dt,Jt),C.setClearColor(K,lt),ge!==void 0)H.viewport=ge;C.toneMapping=ee}function Ra(b,L,q){let H=L.isScene===!0?L.overrideMaterial:null;for(let W=0,bt=b.length;W<bt;W++){let Bt=b[W],{object:St,geometry:Dt,group:Jt}=Bt,ee=Bt.material;if(ee.allowOverride===!0&&H!==null)ee=H;if(St.layers.test(q.layers))xf(St,L,q,Dt,ee,Jt)}}function xf(b,L,q,H,W,bt){if(I!==null&&W.isNodeMaterial)I.setObject(b,W);if(b.onBeforeRender(C,L,q,H,W,bt),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(C,L,q,H,b,bt),W.transparent===!0&&W.side===Wn&&W.forceSinglePass===!1)W.side=pn,W.needsUpdate=!0,C.renderBufferDirect(q,L,H,W,b,bt),W.side=Lr,W.needsUpdate=!0,C.renderBufferDirect(q,L,H,W,b,bt),W.side=Wn;else C.renderBufferDirect(q,L,H,W,b,bt);b.onAfterRender(C,L,q,H,W,bt)}function vf(b){let L=0;for(let q of b)if(q.texture!==null)L++;return L}function oo(b,L,q){if(L.isScene!==!0)L=ce;let H=jt.get(b),W=E.state.lights,bt=E.state.shadowsArray,Bt=W.state.version,St=ot.getParameters(b,W.state,bt,L,q,E.state.lightProbeGridArray),Dt=ot.getProgramCacheKey(St),Jt=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?L.environment:null,H.fog=L.fog;let ee=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;if(H.envMap=qe.get(b.envMap||H.environment,ee),H.envMapRotation=H.environment!==null&&b.envMap===null?L.environmentRotation:b.envMapRotation,Jt===void 0)b.addEventListener("dispose",Ct),Jt=new Map,H.programs=Jt,H.programVariants=new Map;let ge=Jt.get(Dt);if(ge!==void 0){if(H.currentProgram===ge&&H.lightsStateVersion===Bt)return bf(b,St),ge}else{if(St.uniforms=ot.getUniforms(b),I!==null&&b.isNodeMaterial)I.build(b,q,St);b.onBeforeCompile(St,C),ge=ot.acquireProgram(St,Dt),Jt.set(Dt,ge),H.uniforms=St.uniforms}let Vt=H.uniforms;if(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)Vt.clippingPlanes=Z.uniform;if(bf(b,St),H.needsLights=Z0(b),H.lightsStateVersion=Bt,H.needsLights)Vt.ambientLightColor.value=W.state.ambient,Vt.sunLights.value=W.state.sun,Vt.sunLightShadows.value=W.state.sunShadow,Vt.directionalLights.value=W.state.directional,Vt.directionalLightShadows.value=W.state.directionalShadow,Vt.spotLights.value=W.state.spot,Vt.spotLightShadows.value=W.state.spotShadow,Vt.rectAreaLights.value=W.state.rectArea,Vt.ltc_1.value=W.state.rectAreaLTC1,Vt.ltc_2.value=W.state.rectAreaLTC2,Vt.pointLights.value=W.state.point,Vt.pointLightShadows.value=W.state.pointShadow,Vt.hemisphereLights.value=W.state.hemi,Vt.sunShadowMatrix.value=W.state.sunShadowMatrix,Vt.sunShadowCascade.value=W.state.sunShadowCascade,Vt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Vt.spotLightMatrix.value=W.state.spotLightMatrix,Vt.spotLightMap.value=W.state.spotLightMap,Vt.pointShadowMatrix.value=W.state.pointShadowMatrix;return H.numLightProbeGrids=vf(E.state.lightProbeGridArray),H.currentProgram=ge,H.uniformsList=null,ge}function X0(b,L,q,H,W){let bt=jt.get(b),Bt=bt.currentProgram.id+","+H+","+W,St=bt.programVariants.get(Bt);if(St===void 0)St=oo(b,L,q),bt.programVariants.set(Bt,St);else bt.currentProgram=St,bt.uniformsList=null,bt.outputColorSpace=H,bt.toneMapping=W;return St}function yf(b){if(b.uniformsList===null){let L=b.currentProgram.getUniforms();b.uniformsList=Go.seqWithValue(L.seq,b.uniforms)}return b.uniformsList}function bf(b,L){let q=jt.get(b);q.outputColorSpace=L.outputColorSpace,q.batching=L.batching,q.batchingColor=L.batchingColor,q.instancing=L.instancing,q.instancingColor=L.instancingColor,q.instancingMorph=L.instancingMorph,q.skinning=L.skinning,q.morphTargets=L.morphTargets,q.morphNormals=L.morphNormals,q.morphColors=L.morphColors,q.morphTargetsCount=L.morphTargetsCount,q.numClippingPlanes=L.numClippingPlanes,q.numIntersection=L.numClipIntersection,q.vertexAlphas=L.vertexAlphas,q.vertexTangents=L.vertexTangents,q.toneMapping=L.toneMapping}function q0(b,L,q,H,W){if(L.isScene!==!0)L=ce;ne.resetTextureUnits();let bt=L.fog,Bt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?L.environment:null,St=k===null?C.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:_e.workingColorSpace,Dt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Jt=qe.get(H.envMap||Bt,Dt),ee=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ge=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Vt=!!q.morphAttributes.position,pe=!!q.morphAttributes.normal,Be=!!q.morphAttributes.color,Ie=vi;if(H.toneMapped){if(k===null||k.isXRRenderTarget===!0)Ie=C.toneMapping}let Ce=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,cn=Ce!==void 0?Ce.length:0,kt=jt.get(H),xn=E.state.lights;if(ft===!0){if(wt===!0||b!==G){let De=b===G&&H.id===et;Z.setState(H,b,De)}}let be=!1,Es=!1;if(H.version===kt.__version){if(kt.needsLights&&kt.lightsStateVersion!==xn.state.version)be=!0;else if(W.isBatchedMesh&&kt.batching===!1)be=!0;else if(!W.isBatchedMesh&&kt.batching===!0)be=!0;else if(W.isBatchedMesh&&kt.batchingColor===!0&&W._colorsTexture===null)be=!0;else if(W.isBatchedMesh&&kt.batchingColor===!1&&W._colorsTexture!==null)be=!0;else if(W.isInstancedMesh&&kt.instancing===!1)be=!0;else if(!W.isInstancedMesh&&kt.instancing===!0)be=!0;else if(W.isSkinnedMesh&&kt.skinning===!1)be=!0;else if(!W.isSkinnedMesh&&kt.skinning===!0)be=!0;else if(W.isInstancedMesh&&kt.instancingColor===!0&&W.instanceColor===null)be=!0;else if(W.isInstancedMesh&&kt.instancingColor===!1&&W.instanceColor!==null)be=!0;else if(W.isInstancedMesh&&kt.instancingMorph===!0&&W.morphTexture===null)be=!0;else if(W.isInstancedMesh&&kt.instancingMorph===!1&&W.morphTexture!==null)be=!0;else if(kt.envMap!==Jt)be=!0;else if(H.fog===!0&&kt.fog!==bt)be=!0;else if(kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==Z.numPlanes||kt.numIntersection!==Z.numIntersection))be=!0;else if(kt.vertexAlphas!==ee)be=!0;else if(kt.vertexTangents!==ge)be=!0;else if(kt.morphTargets!==Vt)be=!0;else if(kt.morphNormals!==pe)be=!0;else if(kt.morphColors!==Be)be=!0;else if(kt.morphTargetsCount!==cn)be=!0;else if(kt.numLightProbeGrids!==vf(E.state.lightProbeGridArray))be=!0;else if(kt.outputColorSpace!==St||kt.toneMapping!==Ie)Es=!0}else be=!0,kt.__version=H.version;let hn=kt.currentProgram;if(be===!0||Es===!0){if(hn=Es===!0?X0(H,L,W,St,Ie):oo(H,L,W),I&&H.isNodeMaterial)I.onUpdateProgram(H,hn,kt)}let Ca=!1,ts=!1,As=!1,ve=hn.getUniforms(),Ke=kt.uniforms;if(vt.useProgram(hn.program))Ca=!0,ts=!0,As=!0;if(H.id!==et)et=H.id,ts=!0;if(Ca||G!==b){if(vt.buffers.depth.getReversed()&&b.reversedDepth!==!0)b._reversedDepth=!0,b.updateProjectionMatrix();ve.setValue(N,"projectionMatrix",b.projectionMatrix),ve.setValue(N,"viewMatrix",b.matrixWorldInverse);let Ye=ve.map.cameraPosition;if(Ye!==void 0)Ye.setValue(N,Wt.setFromMatrixPosition(b.matrixWorld));if(Ge.logarithmicDepthBuffer)ve.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2));if(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)ve.setValue(N,"isOrthographic",b.isOrthographicCamera===!0);if(G!==b)G=b,ts=!0,As=!0}if(kt.needsLights){if(xn.state.sunShadowMap.length>0)ve.setValue(N,"sunShadowMap",xn.state.sunShadowMap,ne);if(xn.state.directionalShadowMap.length>0)ve.setValue(N,"directionalShadowMap",xn.state.directionalShadowMap,ne);if(xn.state.spotShadowMap.length>0)ve.setValue(N,"spotShadowMap",xn.state.spotShadowMap,ne);if(xn.state.pointShadowMap.length>0)ve.setValue(N,"pointShadowMap",xn.state.pointShadowMap,ne)}if(W.isSkinnedMesh){ve.setOptional(N,W,"bindMatrix"),ve.setOptional(N,W,"bindMatrixInverse");let De=W.skeleton;if(De){if(De.boneTexture===null)De.computeBoneTexture();ve.setValue(N,"boneTexture",De.boneTexture,ne)}}if(W.isBatchedMesh){if(ve.setOptional(N,W,"batchingTexture"),ve.setValue(N,"batchingTexture",W._matricesTexture,ne),ve.setOptional(N,W,"batchingIdTexture"),ve.setValue(N,"batchingIdTexture",W._indirectTexture,ne),ve.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null)ve.setValue(N,"batchingColorTexture",W._colorsTexture,ne)}let ei=q.morphAttributes;if(ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)$t.update(W,q,hn);if(ts||kt.receiveShadow!==W.receiveShadow)kt.receiveShadow=W.receiveShadow,ve.setValue(N,"receiveShadow",W.receiveShadow);if((H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&L.environment!==null)Ke.envMapIntensity.value=L.environmentIntensity;if(Ke.dfgLUT!==void 0)Ke.dfgLUT.value=oS();if(ts){if(ve.setValue(N,"toneMappingExposure",C.toneMappingExposure),kt.needsLights)Y0(Ke,As);if(bt&&H.fog===!0)it.refreshFogUniforms(Ke,bt);if(it.refreshMaterialUniforms(Ke,H,ut,ct,E.state.transmissionRenderTarget[b.id]),kt.needsLights&&kt.numLightProbeGrids>0){let De=v,Ye=0;for(let fi of E.state.lightProbeGridArray){if(fi.texture===null)continue;De.textures[Ye]=fi.texture,De.min[Ye]=fi.boundingBox.min,De.max[Ye]=fi.boundingBox.max,De.resolution[Ye]=fi.resolution,De.intensity[Ye]=fi.intensity,Ye++}for(let fi in De)De[fi].length=Ye;Ke.probesSH.value=De.textures,Ke.probesMin.value=De.min,Ke.probesMax.value=De.max,Ke.probesResolution.value=De.resolution,Ke.probesIntensity.value=De.intensity}Go.upload(N,yf(kt),Ke,ne)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0)Go.upload(N,yf(kt),Ke,ne),H.uniformsNeedUpdate=!1;if(H.isSpriteMaterial)ve.setValue(N,"center",W.center);if(ve.setValue(N,"modelViewMatrix",W.modelViewMatrix),ve.setValue(N,"normalMatrix",W.normalMatrix),ve.setValue(N,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let De=H.uniformsGroups;for(let Ye=0,fi=De.length;Ye<fi;Ye++){let Mf=De[Ye];Rt.update(Mf,hn),Rt.bind(Mf,hn)}}return hn}function Y0(b,L){b.ambientLightColor.needsUpdate=L,b.sunLights.needsUpdate=L,b.sunLightShadows.needsUpdate=L,b.directionalLights.needsUpdate=L,b.directionalLightShadows.needsUpdate=L,b.pointLights.needsUpdate=L,b.pointLightShadows.needsUpdate=L,b.spotLights.needsUpdate=L,b.spotLightShadows.needsUpdate=L,b.rectAreaLights.needsUpdate=L,b.hemisphereLights.needsUpdate=L}function Z0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(b,L,q){let H=jt.get(b);if(H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1)H.__useRenderToTexture=!1;jt.get(b.texture).__webglTexture=L,jt.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,L){let q=jt.get(b);q.__webglFramebuffer=L,q.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(b,L=0,q=0){k=b,X=L,Q=q;let H=null,W=!1,bt=!1;if(b){let St=jt.get(b);if(St.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(N.FRAMEBUFFER,St.__webglFramebuffer),Y.copy(b.viewport),Tt.copy(b.scissor),Mt=b.scissorTest,vt.viewport(Y),vt.scissor(Tt),vt.setScissorTest(Mt),et=-1;return}else if(St.__webglFramebuffer===void 0)ne.setupRenderTarget(b);else if(St.__hasExternalTextures)ne.rebindTextures(b,jt.get(b.texture).__webglTexture,jt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ee=b.depthTexture;if(St.__boundDepthTexture!==ee){if(ee!==null&&jt.has(ee)&&(b.width!==ee.image.width||b.height!==ee.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(b)}}let Dt=b.texture;if(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)bt=!0;let Jt=jt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget){if(Array.isArray(Jt[L]))H=Jt[L][q];else H=Jt[L];W=!0}else if(b.samples>0&&ne.useMultisampledRTT(b)===!1)H=jt.get(b).__webglMultisampledFramebuffer;else if(Array.isArray(Jt))H=Jt[q];else H=Jt;Y.copy(b.viewport),Tt.copy(b.scissor),Mt=b.scissorTest}else Y.copy(Ht).multiplyScalar(ut).round(),Tt.copy(Ft).multiplyScalar(ut).round(),Mt=Zt;if(q!==0)H=V;if(vt.bindFramebuffer(N.FRAMEBUFFER,H))vt.drawBuffers(b,H);if(vt.viewport(Y),vt.scissor(Tt),vt.setScissorTest(Mt),W){let St=jt.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,St.__webglTexture,q)}else if(bt){let St=L;for(let Dt=0;Dt<b.textures.length;Dt++){let Jt=jt.get(b.textures[Dt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Dt,Jt.__webglTexture,q,St)}}else if(b!==null&&q!==0){let St=jt.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,St.__webglTexture,q)}et=-1};function Sf(b){let L=jt.get(b);if(L.__readFormat!==b.format||L.__readType!==b.type)L.__readFormat=b.format,L.__readType=b.type,L.__formatReadable=Ge.textureFormatReadable(b.format),L.__typeReadable=Ge.textureTypeReadable(b.type);return L}if(this.readRenderTargetPixels=function(b,L,q,H,W,bt,Bt,St=0){if(!(b&&b.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=jt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Bt!==void 0)Dt=Dt[Bt];if(Array.isArray(Dt))Dt=Dt[0];if(Dt){let Jt=vt.getBoundFramebuffer(N.READ_FRAMEBUFFER);vt.bindFramebuffer(N.READ_FRAMEBUFFER,Dt);try{let ee=b.textures[St],{format:ge,type:Vt}=ee;if(b.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+St);let pe=Sf(ee);if(pe.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(L>=0&&L<=b.width-H&&(q>=0&&q<=b.height-W))N.readPixels(L,q,H,W,rt.convert(ge),rt.convert(Vt),bt)}finally{vt.bindFramebuffer(N.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(b,L,q,H,W,bt,Bt,St=0){if(!(b&&b.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=jt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Bt!==void 0)Dt=Dt[Bt];if(Array.isArray(Dt))Dt=Dt[0];if(Dt)if(L>=0&&L<=b.width-H&&(q>=0&&q<=b.height-W)){let Jt=vt.getBoundFramebuffer(N.READ_FRAMEBUFFER);vt.bindFramebuffer(N.READ_FRAMEBUFFER,Dt);let ee=b.textures[St],{format:ge,type:Vt}=ee;if(b.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+St);let pe=Sf(ee);if(pe.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Be),N.bufferData(N.PIXEL_PACK_BUFFER,bt.byteLength,N.STREAM_READ),N.readPixels(L,q,H,W,rt.convert(ge),rt.convert(Vt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(N.READ_FRAMEBUFFER,Jt);let Ie=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await nm(N,Ie,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Be),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,bt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Be),N.deleteSync(Ie),bt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,L=null,q=0){let H=Math.pow(2,-q),W=Math.floor(b.image.width*H),bt=Math.floor(b.image.height*H),Bt=L!==null?L.x:0,St=L!==null?L.y:0;ne.setTexture2D(b,0),vt.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,Bt,St,W,bt),vt.unbindTexture()},this.copyTextureToTexture=function(b,L,q=null,H=null,W=0,bt=0){let Bt,St,Dt,Jt,ee,ge,Vt,pe,Be,Ie=b.isCompressedTexture?b.mipmaps[bt]:b.image;if(q!==null)Bt=q.max.x-q.min.x,St=q.max.y-q.min.y,Dt=q.isBox3?q.max.z-q.min.z:1,Jt=q.min.x,ee=q.min.y,ge=q.isBox3?q.min.z:0;else{let ve=Math.pow(2,-W);if(Bt=Math.floor(b.width*ve),St=Math.floor(b.height*ve),b.isDataArrayTexture)Dt=Ie.depth;else if(b.isData3DTexture)Dt=Math.floor(Ie.depth*ve);else Dt=1;Jt=0,ee=0,ge=0}if(H!==null)Vt=H.x,pe=H.y,Be=H.z;else Vt=0,pe=0,Be=0;let Ce=rt.convert(L.format),cn=rt.convert(L.type),kt;if(L.isData3DTexture)ne.setTexture3D(L,0),kt=N.TEXTURE_3D;else if(L.isDataArrayTexture||L.isCompressedArrayTexture)ne.setTexture2DArray(L,0),kt=N.TEXTURE_2D_ARRAY;else ne.setTexture2D(L,0),kt=N.TEXTURE_2D;vt.activeTexture(N.TEXTURE0),vt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),vt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),vt.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let xn=vt.getParameter(N.UNPACK_ROW_LENGTH),be=vt.getParameter(N.UNPACK_IMAGE_HEIGHT),Es=vt.getParameter(N.UNPACK_SKIP_PIXELS),hn=vt.getParameter(N.UNPACK_SKIP_ROWS),Ca=vt.getParameter(N.UNPACK_SKIP_IMAGES);vt.pixelStorei(N.UNPACK_ROW_LENGTH,Ie.width),vt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ie.height),vt.pixelStorei(N.UNPACK_SKIP_PIXELS,Jt),vt.pixelStorei(N.UNPACK_SKIP_ROWS,ee),vt.pixelStorei(N.UNPACK_SKIP_IMAGES,ge);let ts=b.isDataArrayTexture||b.isData3DTexture,As=L.isDataArrayTexture||L.isData3DTexture;if(b.isDepthTexture){let ve=jt.get(b),Ke=jt.get(L),ei=jt.get(ve.__renderTarget),De=jt.get(Ke.__renderTarget);vt.bindFramebuffer(N.READ_FRAMEBUFFER,ei.__webglFramebuffer),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ye=0;Ye<Dt;Ye++){if(ts)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,jt.get(b).__webglTexture,W,ge+Ye),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,jt.get(L).__webglTexture,bt,Be+Ye);N.blitFramebuffer(Jt,ee,Jt+Bt,ee+St,Vt,pe,Vt+Bt,pe+St,N.DEPTH_BUFFER_BIT,N.NEAREST)}vt.bindFramebuffer(N.READ_FRAMEBUFFER,null),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||jt.has(b)){let ve=jt.get(b),Ke=jt.get(L);vt.bindFramebuffer(N.READ_FRAMEBUFFER,O),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,F);for(let ei=0;ei<Dt;ei++){if(ts)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ve.__webglTexture,W,ge+ei);else N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ve.__webglTexture,W);if(As)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ke.__webglTexture,bt,Be+ei);else N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ke.__webglTexture,bt);if(W!==0)N.blitFramebuffer(Jt,ee,Jt+Bt,ee+St,Vt,pe,Vt+Bt,pe+St,N.COLOR_BUFFER_BIT,N.NEAREST);else if(As)N.copyTexSubImage3D(kt,bt,Vt,pe,Be+ei,Jt,ee,Bt,St);else N.copyTexSubImage2D(kt,bt,Vt,pe,Jt,ee,Bt,St)}vt.bindFramebuffer(N.READ_FRAMEBUFFER,null),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(As)if(b.isDataTexture||b.isData3DTexture)N.texSubImage3D(kt,bt,Vt,pe,Be,Bt,St,Dt,Ce,cn,Ie.data);else if(L.isCompressedArrayTexture)N.compressedTexSubImage3D(kt,bt,Vt,pe,Be,Ie.width,Ie.height,Dt,Ce,Ie.data);else N.texSubImage3D(kt,bt,Vt,pe,Be,Bt,St,Dt,Ce,cn,Ie);else if(b.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,bt,Vt,pe,Bt,St,Ce,cn,Ie.data);else if(b.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,bt,Vt,pe,Ie.width,Ie.height,Ce,Ie.data);else N.texSubImage2D(N.TEXTURE_2D,bt,Vt,pe,Bt,St,Ce,cn,Ie);if(vt.pixelStorei(N.UNPACK_ROW_LENGTH,xn),vt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,be),vt.pixelStorei(N.UNPACK_SKIP_PIXELS,Es),vt.pixelStorei(N.UNPACK_SKIP_ROWS,hn),vt.pixelStorei(N.UNPACK_SKIP_IMAGES,Ca),bt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0)N.generateMipmap(kt);vt.unbindTexture()},this.initRenderTarget=function(b){if(jt.get(b).__webglFramebuffer===void 0)ne.setupRenderTarget(b)},this.initTexture=function(b){if(b.isCubeTexture)ne.setTextureCube(b,0);else if(b.isData3DTexture)ne.setTexture3D(b,0);else if(b.isDataArrayTexture||b.isCompressedArrayTexture)ne.setTexture2DArray(b,0);else ne.setTexture2D(b,0);vt.unbindTexture()},this.resetState=function(){X=0,Q=0,k=null,vt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gu}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}}var rg={type:"change"},Ku={type:"start"},ag={type:"end"},Yl=new Lo,og=new Vn,aS=Math.cos(70*yu.DEG2RAD),Je=new P,An=2*Math.PI,Se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ju=0.000001;class ju extends zl{constructor(t,e=null){super(t,e);if(this.state=Se.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rs.ROTATE,MIDDLE:rs.DOLLY,RIGHT:rs.PAN},this.touches={ONE:os.ROTATE,TWO:os.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new yn,this._lastTargetPosition=new P,this._quat=new yn().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Bo,this._sphericalDelta=new Bo,this._scale=1,this._panOffset=new P,this._rotateStart=new ht,this._rotateEnd=new ht,this._rotateDelta=new ht,this._panStart=new ht,this._panEnd=new ht,this._panDelta=new ht,this._dollyStart=new ht,this._dollyEnd=new ht,this._dollyDelta=new ht,this._dollyDirection=new P,this._mouse=new ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cS.bind(this),this._onPointerDown=lS.bind(this),this._onPointerUp=hS.bind(this),this._onContextMenu=_S.bind(this),this._onMouseWheel=fS.bind(this),this._onKeyDown=pS.bind(this),this._onTouchStart=mS.bind(this),this._onTouchMove=gS.bind(this),this._onMouseDown=uS.bind(this),this._onMouseMove=dS.bind(this),this._interceptControlDown=xS.bind(this),this._interceptControlUp=vS.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(t){if(this._cursorStyle=t,t==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=Se.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(rg),this.update(),this.state=Se.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;if(Je.copy(e).sub(this.target),Je.applyQuaternion(this._quat),this._spherical.setFromVector3(Je),this.autoRotate&&this.state===Se.NONE)this._rotateLeft(this._getAutoRotationAngle(t));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=An;else if(n>Math.PI)n-=An;if(i<-Math.PI)i+=An;else if(i>Math.PI)i-=An;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Je.setFromSpherical(this._spherical),Je.applyQuaternion(this._quatInverse),e.copy(this.target).add(Je),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=Je.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=Je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(Yl.origin.copy(this.object.position),Yl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yl.direction))<aS)this.object.lookAt(this.target);else og.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yl.intersectPlane(og,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ju||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ju||this._lastTargetPosition.distanceToSquared(this.target)>Ju)return this.dispatchEvent(rg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(t){if(t!==null)return An/60*this.autoRotateSpeed*t;else return An/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*0.01);return Math.pow(0.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Je.setFromMatrixColumn(e,0),Je.multiplyScalar(-t),this._panOffset.add(Je)}_panUp(t,e){if(this.screenSpacePanning===!0)Je.setFromMatrixColumn(e,1);else Je.setFromMatrixColumn(e,0),Je.crossVectors(this.object.up,Je);Je.multiplyScalar(t),this._panOffset.add(Je)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Je.copy(i).sub(this.target);let s=Je.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(An*this._rotateDelta.x/e.clientHeight),this._rotateUp(An*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){if(this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){if(this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0)this._dollyIn(this._getZoomScale(t.deltaY));else if(t.deltaY>0)this._dollyOut(this._getZoomScale(t.deltaY));this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(An*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);e=!0;break;case this.keys.BOTTOM:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(-An*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);e=!0;break;case this.keys.LEFT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(An*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);e=!0;break;case this.keys.RIGHT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(-An*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);e=!0;break}if(e)t.preventDefault(),this.update()}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enablePan)this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enableRotate)this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=0.5*(t.pageX+n.x),s=0.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(An*this._rotateDelta.x/e.clientHeight),this._rotateUp(An*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(t.pageX+e.x)*0.5,o=(t.pageY+e.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enablePan)this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enableRotate)this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];if(e===void 0)e=new ht,this._pointerPositions[t.pointerId]=e;e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(t.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function lS(t){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(t))return;if(this._addPointer(t),t.pointerType==="touch")this._onTouchStart(t);else this._onMouseDown(t);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function cS(t){if(this.enabled===!1)return;if(t.pointerType==="touch")this._onTouchMove(t);else this._onMouseMove(t)}function hS(t){switch(this._removePointer(t),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ag),this.state=Se.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function uS(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case rs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=Se.DOLLY;break;case rs.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=Se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=Se.ROTATE}break;case rs.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=Se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=Se.PAN}break;default:this.state=Se.NONE}if(this.state!==Se.NONE)this.dispatchEvent(Ku)}function dS(t){switch(this.state){case Se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case Se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case Se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function fS(t){if(this.enabled===!1||this.enableZoom===!1||this.state!==Se.NONE)return;t.preventDefault(),this.dispatchEvent(Ku),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(ag)}function pS(t){if(this.enabled===!1)return;this._handleKeyDown(t)}function mS(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case os.ROTATE:if(this.enableRotate===!1){this.state=Se.NONE;break}this._handleTouchStartRotate(t),this.state=Se.TOUCH_ROTATE;break;case os.PAN:if(this.enablePan===!1){this.state=Se.NONE;break}this._handleTouchStartPan(t),this.state=Se.TOUCH_PAN;break;default:this.state=Se.NONE}break;case 2:switch(this.touches.TWO){case os.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=Se.TOUCH_DOLLY_PAN;break;case os.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=Se.TOUCH_DOLLY_ROTATE;break;default:this.state=Se.NONE}break;default:this.state=Se.NONE}if(this.state!==Se.NONE)this.dispatchEvent(Ku)}function gS(t){switch(this._trackPointer(t),this.state){case Se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case Se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case Se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case Se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=Se.NONE}}function _S(t){if(this.enabled===!1)return;t.preventDefault()}function xS(t){if(t.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function vS(t){if(t.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class Qu extends Or{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let t=new Yn;t.deleteAttribute("uv");let e=new Xs({side:pn}),n=new Xs,i=new Fl(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new ke(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new bl(t,n,6),o=new vn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new ke(t,Hr(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new ke(t,Hr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new ke(t,Hr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let h=new ke(t,Hr(43));h.position.set(-0.462,8.89,14.52),h.scale.set(4.38,5.441,0.088),this.add(h);let d=new ke(t,Hr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,0.1),this.add(d);let u=new ke(t,Hr(100));u.position.set(0,20,0),u.scale.set(1,0.1,1),this.add(u)}dispose(){super.dispose();let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function Hr(t){return new Br({color:0,emissive:16777215,emissiveIntensity:t})}var Ho=new P;function Kn(t,e,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ho.copy(e),Ho[i]=0,Ho.normalize();let c=0.5*o/(o+a),h=1-Ho.angleTo(t)/l;if(Math.sign(Ho[n])===1)return h*c;else return a/(o+a)+c+c*(1-h)}class Zl extends Yn{constructor(t=1,e=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(t/2,e/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new P,l=new P,c=new P(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=h.length/6,x=new P,w=0.5/r;for(let m=0,_=0;m<h.length;m+=3,_+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*w,l.y-=Math.sign(l.y)*w,l.z-=Math.sign(l.z)*w,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*s,h[m+1]=c.y*Math.sign(a.y)+l.y*s,h[m+2]=c.z*Math.sign(a.z)+l.z*s,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/g)){case 0:x.set(1,0,0),u[_+0]=Kn(x,l,"z","y",s,n),u[_+1]=1-Kn(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),u[_+0]=1-Kn(x,l,"z","y",s,n),u[_+1]=1-Kn(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),u[_+0]=1-Kn(x,l,"x","z",s,t),u[_+1]=Kn(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),u[_+0]=1-Kn(x,l,"x","z",s,t),u[_+1]=1-Kn(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),u[_+0]=1-Kn(x,l,"x","y",s,t),u[_+1]=1-Kn(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),u[_+0]=Kn(x,l,"x","y",s,t),u[_+1]=1-Kn(x,l,"y","x",s,e);break}}static fromJSON(t){return new Zl(t.width,t.height,t.depth,t.segments,t.radius)}}var Nt=Math.PI,nt=(t,e=0.6,n=0,i={})=>new Xs({color:t,roughness:e,metalness:n,...i}),rn=nt(1513243,0.55),oA=nt(2368554,0.7),le=nt(11843775,0.3,0.95),tn=nt(14725194,0.3,0.95),Rn=nt(1118484,0.4),Qe=nt(11580603,0.35,0.9),$l=nt(15921902,0.5),mt=(t,e,n,i=0)=>i?new Zl(t,e,n,3,i):new Yn(t,e,n),Yt=(t,e,n=32,i=t)=>new Fr(t,i,e,n),B=(t,e,n,i=0,s=0,r=0)=>{let o=new ke(e,n);return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,t.add(o),o},yS=24,en=(t,e,n,i=yS)=>{let s=document.createElement("canvas");s.width=t*i,s.height=e*i;let r=s.getContext("2d"),o=new wl(s);return o.userData.go=()=>{r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,t,e),r.textBaseline="middle",n(r,t,e),o.needsUpdate=!0},o.userData.go(),o.colorSpace=ml,o.anisotropy=8,o},se=(t,e,n,i,s=1.5,r="#f4f4f4",o="center",a=0)=>{t.save(),t.translate(n,i),t.rotate(a),t.fillStyle=r,t.font=`700 ${s}px Cove,Menlo,monospace`,t.textAlign=o,t.fillText(e,0,0),t.restore()},Ti=(t,e,n,i,s,r=1.6,o)=>{let a=nt(i,0.5),l=(c)=>nt(16777215,0.45,0.05,{map:en(e,n,(h)=>{h.fillStyle="#"+new he(i).getHexString(),h.fillRect(0,0,e,n),c(h,e,n)})});return B(t,mt(e,r,n),[a,a,s?l(s):a,o?l(o):a,a,a],0,-r/2,0)},Jl=(t,e,n,i=0.85,s="#d8b25a")=>{t.fillStyle=s,t.beginPath(),t.arc(e,n,i,0,7),t.fill(),t.fillStyle="#1a1a1a",t.beginPath(),t.arc(e,n,i*0.5,0,7),t.fill()},$s=(t,e,n,i=1.6,s=0.8,r=Rn)=>{B(t,mt(i,0.6,s),r,e,0.3,n),B(t,mt(i*0.22,0.64,s),Qe,e-i*0.4,0.32,n),B(t,mt(i*0.22,0.64,s),Qe,e+i*0.4,0.32,n)},lg=(t)=>t.traverse((e)=>{for(let n of[].concat(e.material||[]))n.map?.userData.go?.()});function cg(t=470,e=330){return B(new me,mt(t,3,e,1.4),[0,0,1,0,0,0].map((n)=>n?nt(16777215,0.85,0,{map:en(t/10,e/10,(i,s,r)=>{i.fillStyle="#1d1838",i.fillRect(0,0,s,r);for(let[o,a,l]of[[1,0.035,"#2a2350"],[5,0.08,"#40357a"]]){i.lineWidth=a,i.strokeStyle=l;for(let c=0;c<=s;c+=o)i.beginPath(),i.moveTo(c,0),i.lineTo(c,r),i.stroke();for(let c=0;c<=r;c+=o)i.beginPath(),i.moveTo(0,c),i.lineTo(s,c),i.stroke()}})}):nt(1906744,0.9)),0,-1.5,8)}function hg(t,e){let n=new $u({antialias:!0,powerPreference:"low-power"});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=ol,n.toneMapping=Eo,n.toneMappingExposure=0.82,t.prepend(n.domElement);let i=new Or;i.background=new he(1380395),i.environment=new kr(n).fromScene(new Qu,0.04).texture,i.environmentIntensity=0.55;let s=new fn(30,1,5,4000),r=new ju(s,n.domElement);r.minDistance=45,r.maxDistance=900,r.maxPolarAngle=1.45,r.zoomToCursor=!0;let o=new kl(16774114,2.7);return o.position.set(-150,330,140),o.castShadow=!0,o.shadow.mapSize.set(4096,4096),Object.assign(o.shadow.camera,{left:-e,right:e,top:e*0.8,bottom:-e*0.8,near:50,far:800}),o.shadow.bias=-0.0004,o.shadow.normalBias=0.12,o.shadow.radius=4,i.add(o),{ren:n,sc:i,cam:s,ctl:r}}var Gt=(t,e,n)=>{let i=Math.max(0,Math.min(1,(t-e)/(n-e)));return i<0.5?4*i**3:1-(2-2*i)**3/2};function ug({G:t,P:e,loose:n,tags:i,STEPS:s,onPlay:r=()=>{},area:o=130,matSize:a=[300,220]}){let l=document.getElementById("stage"),c=document.getElementById("lay"),{ren:h,sc:d,cam:u,ctl:g}=hg(l,o),x=cg(...a);x.position.z=6,d.add(x,t);for(let ct in n)d.add(n[ct]);let w=nt(16762967,0.35,0.3,{emissive:16753183,emissiveIntensity:0.35}),m=new Map,_=new P;t.traverse((ct)=>ct.isMesh&&m.set(ct,ct.material));let p=0,v=0,M=0,E=0,T=!1,f=0,S=!1,C=0,D=()=>s[p],I=()=>D().play?.d||0,V=()=>{let ct=D();for(let ut in e)e[ut].visible=ct.on.includes(ut);for(let ut in n)n[ut].visible=ct.loose==ut;t.traverse((ut)=>{if(ut.isMesh)ut.material=m.get(ut)});for(let ut of ct.hot||[])e[ut].traverse((dt)=>{if(dt.isMesh)dt.material=w})},O=()=>{t.rotation.x=v*Nt,t.position.set(0,9+v*13+Math.sin(v*Nt)*22,D().z||0),t.updateMatrixWorld(!0)},F=()=>{let{clientWidth:ct,clientHeight:ut}=l,dt=[...D().lab||[],...D().say?.(f)||[]].map(([Kt,Ht,Ft,Zt,tt])=>[Kt,t.localToWorld(new P(Ht,Ft,Zt)),tt]);for(let[Kt,Ht,Ft,Zt]of i)if(n[Zt].visible)Ht.updateWorldMatrix(!0,!1),dt.push([Kt,Ht.localToWorld(Ft.clone())]);c.innerHTML=dt.map(([Kt,Ht,Ft])=>{_.copy(Ht).project(u);let Zt=Kt.length*4.4+12;return`<span class="${Ft||""}" style="left:${Math.max(Zt,Math.min(ct-Zt,(_.x+1)/2*ct)).toFixed(1)}px;top:${((1-_.y)/2*ut).toFixed(1)}px">${Kt}</span>`}).join("")},X=new fn(24,1,5,500),Q=()=>{let ct=D().zoom?.(f);if(!ct?.length)return;let{clientWidth:ut,clientHeight:dt}=l,Kt=Math.round(Math.min(190,ut*0.27,dt*0.34)),Ht=Math.round(Kt*0.86),Ft="";h.setScissorTest(!0),ct.forEach((Zt,tt)=>{let at=ct.length>1?Kt:Kt*2+10,ft=Zt.right?ut-10-at:10+tt*(at+10),wt=Zt.low?dt-Ht-98:10,Et=t.localToWorld(new P(...Zt.p));X.aspect=at/Ht,X.position.copy(Et).add(new P(...Zt.dir||[0,0.95,0.3]).normalize().multiplyScalar(Zt.w/X.aspect/2/Math.tan(X.fov*Nt/360))),X.lookAt(Et),X.updateProjectionMatrix(),X.updateMatrixWorld(),h.setViewport(ft,dt-wt-Ht,at,Ht),h.setScissor(ft,dt-wt-Ht,at,Ht),h.render(d,X),Ft+=`<div class="cu ${Zt.c||""}" style="left:${ft}px;top:${wt}px;width:${at}px;height:${Ht}px"><b>${Zt.q}</b></div>`+(Zt.marks||[]).map(([Wt,Xt,...ce])=>(_.copy(t.localToWorld(new P(...ce))).project(X),`<span class="mk" style="left:${(ft+(_.x+1)/2*at+Xt*at*0.2).toFixed(1)}px;top:${(wt+(1-_.y)/2*Ht).toFixed(1)}px">${Wt}</span>`)).join("")}),h.setScissorTest(!1),h.setViewport(0,0,ut,dt),c.insertAdjacentHTML("beforeend",Ft)},k=()=>{E||=requestAnimationFrame(()=>{E=0,h.render(d,u),F(),Q()})};g.addEventListener("change",k),g.addEventListener("start",()=>T=!0);let et=()=>{},G=()=>{},Y=(ct)=>{et(D().on),f=Math.max(0,Math.min(I(),ct)),D().play?.f(f),G(),t.updateMatrixWorld(!0),r(I()?f/I():1,S),k()},Tt=(ct)=>{if(!S)return;let ut=Math.min(0.25,(ct-C)/1000);if(C=ct,f+ut>=I())S=!1;if(Y(f+ut),S)requestAnimationFrame(Tt)},Mt=()=>{if(!I())return;if(f>=I())Y(0);S=!0,C=performance.now(),r(f/I(),S),requestAnimationFrame(Tt)},K=()=>{S=!1,r(I()?f/I():1,S)},lt=()=>{let ct=D(),ut=l.clientWidth/l.clientHeight,[dt,Kt,Ht,Ft=0,Zt=6]=ct.view||[94,84,2],tt=new P(Ft,Zt,Ht),at=Math.max(Kt,dt/ut)/2/Math.tan(u.fov*Nt/360)*1.06;return[tt.clone().addScaledVector((ct.dir?new P(...ct.dir):new P(0,1,v>0.5?0.34:ct.tilt??0.8)).normalize(),at),tt]};function Lt(ct=850,ut){cancelAnimationFrame(M);let dt=v,Kt=D().flip?1:0;v=Kt,O();let[Ht,Ft]=lt(),Zt=u.position.clone(),tt=g.target.clone(),at=(Et)=>{v=dt+(Kt-dt)*Et,O(),u.position.lerpVectors(Zt,Ht,Et),g.target.lerpVectors(tt,Ft,Et),g.update(),k()};if(!ct)return at(1),ut?.();at(0);let ft=performance.now(),wt=(Et)=>{let Wt=Math.max(0,Math.min(1,(Et-ft)/ct));if(at(Gt(Wt,0,1)),Wt<1)M=requestAnimationFrame(wt);else ut?.()};M=requestAnimationFrame(wt)}return new ResizeObserver(()=>{let{clientWidth:ct,clientHeight:ut}=l;if(!ct||!ut)return;if(h.setSize(ct,ut,!1),u.aspect=ct/ut,u.updateProjectionMatrix(),!T)Lt(0);k()}).observe(l),document.fonts.load("700 20px Cove").then(()=>{lg(d),k()}),V(),O(),{STEPS:s,onPose(ct,ut){et=ct,G=ut},repose(){Y(f)},info:()=>{let ct=performance.now();return h.render(d,u),h.getContext().finish(),[+(performance.now()-ct).toFixed(1),h.info.render.calls]},at:Y,play:Mt,pause:K,get f(){return v},get t(){return f},get d(){return I()},get on(){return S},toggle(){S?K():Mt()},home(){T=!1,Lt(600)},step(ct,ut=!0){let dt=!!D().loose!=!!s[ct].loose||!!D().far!=!!s[ct].far;K(),D().play?.f(I()),p=ct,T=!1,f=0,V(),Y(ut?0:I()),Lt(dt?0:850,()=>{if(ut&&p==ct)Mt()})}}}var nd="3V3 3V3 RST 4 5 6 7 15 16 17 18 8 3 46 9 10 11 12 13 14 5V GND".split(" "),id="GND TX RX 1 2 42 41 40 39 38 37 36 35 0 45 48 47 21 20 19 GND GND".split(" "),ps=(t)=>(t-12.5)*2.54,ms=(t)=>(t-9.5)*2.54,td=(t)=>23-t,Me={pinBack:1,sockBack:3,sockFront:13,pinFront:15,extra:16,power:18},sd={"5V":[1,6],"3V3":[8,11],GND:[13,24]},pg=[{k:"mic",n:"Microphone",c:16762967,p:{WS:"4",SCK:"5",SD:"6"}},{k:"amp",n:"Amplifier",c:15763770,p:{DIN:"7",BCLK:"15",LRC:"16"}},{k:"blue",n:"Blue button",c:3516392,p:{A:"17"}},{k:"led",n:"Light bar",c:15329774,p:{DIN:"18"}},{k:"knob",n:"Knob press",c:4177762,p:{SW:"8"}},{k:"touch",n:"Touch",c:10124266,p:{T_IRQ:"12",T_DO:"13",T_CS:"14"}},{k:"turn",n:"Knob",c:4177762,p:{CLK:"1",DT:"2"}},{k:"screen",n:"Screen",c:15229108,p:{LED:"42",CS:"41",DC:"40",RESET:"39"}},{k:"red",n:"Red button",c:14826318,p:{A:"38"}},{k:"bus",n:"Screen and touch",c:15229108,p:{SCK:"21",SDI:"47",T_CLK:"21b",T_DIN:"47b"}}],bS=[...new Set(pg.flatMap((t)=>Object.values(t.p)).map((t)=>t.replace("b","")))],SS=["21","47"],ed=(t)=>{let e=nd.indexOf(t);return e>=0?{c:td(e),r:Me.pinBack,s:Me.sockBack}:{c:td(id.indexOf(t)),r:Me.pinFront,s:Me.sockFront}},rd=bS.map((t)=>({v:t,...ed(t),e:SS.includes(t)?Me.extra:ed(t).r})).sort((t,e)=>t.r-e.r||e.c-t.c),MS=[[9,12,Me.pinBack],[3,4,Me.pinBack],[7,14,Me.pinFront],[2,6,Me.pinFront],[2,6,Me.extra],...Object.values(sd).map(([t,e])=>[e-t+1,t,Me.power])],mg=[Me.sockBack,Me.sockFront].flatMap((t)=>[...new Set([2,23,...t==Me.sockBack?[3]:[],...rd.filter((e)=>e.s==t).map((e)=>e.c)])].sort((e,n)=>e-n).map((e)=>[e,t])),gg=[["w_5v","5V",[3,Me.sockBack],[1,Me.power],55],["w_3v3","3V3",[23,Me.sockBack],[11,Me.power],65],["w_gnd","GND",[23,Me.sockFront],[23,Me.power],20]],Js=(t,e)=>String.fromCharCode(83-e)+t;var Kl=(t,e)=>(e==Me.sockBack?nd:id)[23-t],Vo=(t,e)=>[Js(t,e),"ESP32 socket, "+(/^\d/.test(Kl(t,e))?"pin ":"")+Kl(t,e)],fs=(t,e)=>[Js(e,Me.power),t+" row"],wS=(t,e)=>t==e,dg=(t)=>{let e=(i)=>mg.some((s)=>s[0]==i&&s[1]==t),n=[];for(let i=22;i>=2;i--)if((e(i)||e(i+1))&&!wS(Kl(i,t),Kl(i+1,t)))n.push([...Vo(i+1,t),...Vo(i,t),[]]);return n},fg=(t)=>rd.flatMap((e,n)=>e.s!=t?[]:[[...Vo(e.c,t),Js(e.c,e.r),"wire pin "+e.v,["links:"+n]],...e.e!=e.r?[[...Vo(e.c,t),Js(e.c,e.e),"second wire pin "+e.v,["links:"+n]]]:[]]),hA=[{k:"jback",n:"Back row: pin wires",ok:1,step:8,p:fg(Me.sockBack)},{k:"jfront",n:"Front row: pin wires",ok:1,step:8,p:fg(Me.sockFront)},{k:"nback",n:"Back row: neighbours",step:8,p:dg(Me.sockBack)},{k:"nfront",n:"Front row: neighbours",step:8,p:dg(Me.sockFront)},{k:"rails",n:"The 3 power rows, end to end",ok:1,step:11,p:Object.entries(sd).map(([t,[e,n]],i)=>[Js(e,Me.power),t+" row, first pin",Js(n,Me.power),t+" row, last pin",["rails:"+i]])},{k:"feeds",n:"ESP32 sockets to the power rows",ok:1,step:11,p:gg.map(([t,e,[n,i]])=>[...Vo(n,i),...fs(e,e=="GND"?13:e=="3V3"?8:6),[t]])},{k:"apart",n:"Power rows apart",step:11,p:[[...fs("5V",5),...fs("GND",16),[]],[...fs("3V3",10),...fs("GND",14),[]],[...fs("5V",6),...fs("3V3",8),[]],[Js(6,Me.extra),"second wire pin 21",...fs("5V",6),[]]]}];var od=new me,st={};var zt=(t,e)=>{let n=new me;e(n),od.add(n),st[t]=n};var ad=nt(13666894,0.35,0.85),_g=nt(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8});var js=new P(0,-1,0),Ks=(t,e,n,i)=>t.quaternion.setFromUnitVectors(js,new P(e,n,i).normalize());zt("iron",(t)=>{let e=new me;B(e,Yt(1.3,7,20,0.25),nt(13209434,0.35,0.8),0,3.5,0),B(e,Yt(2,16),le,0,15,0),B(e,Yt(3.4,3),nt(2763312,0.6),0,24,0),B(e,Yt(3,34),nt(4156415,0.5),0,42,0),Ks(e,0.55,1,0.5),t.add(e);let n=new me;B(n,Yt(0.4,40,10),nt(14672874,0.3,0.9),0,20,0),Ks(n,-0.9,1,0.35),t.add(n)});var jl=(t,e)=>{let n=new me;return B(n,Yt(0.7,9,14,0.12),le,0,4.5,0),B(n,Yt(2.1,26,20,1.6),nt(e,0.5),0,22,0),B(n,Yt(2.8,1.6),nt(e,0.5),0,10,0),n.scale.setScalar(0.75),t.add(n),n};zt("probes",(t)=>{Ks(jl(t,14826318),0.45,-1,-0.25),Ks(jl(t,2434348),-0.45,-1,-0.25)});var gn=(t,e)=>t.position.y=e,ai=(t)=>st[t].children,Wo=st.iron.children,ld=(t,e,n,i=-1.9)=>{Wo[0].position.set(t,i-n,e),Wo[1].position.set(t-0.3,i-0.2-n*1.6,e)};for(let t of Wo)t.scale.setScalar(0.6);Wo[0].quaternion.setFromUnitVectors(js,new P(-0.5,1,0.45).normalize());Wo[1].quaternion.setFromUnitVectors(js,new P(0.8,1,0.3).normalize());var mA=[[0.45,-1,-0.25],[-0.45,-1,-0.25]].map((t)=>new yn().setFromUnitVectors(js,new P(...t).normalize())),gA=[[0.45,1,0.3],[-0.45,1,0.3]].map((t)=>new yn().setFromUnitVectors(js,new P(...t).normalize()));var TS=["OFF","750","200","200u","2000u","20m","200m","10A","hFE","","200","2000","20k","200k","2000k","200m","2000m","20","200","1000"],ES=[[1,2,"#e9e9ee"],[3,6,"#4fc06a"],[7,8,"#ff6b6b"],[10,14,"#4fc06a"],[15,19,"#e9e9ee"]],gs=10,Wi=17,AS=0,ud=2,qo=(t)=>t*Nt/10,Ql=(t,e)=>[Math.sin(qo(t))*e,ud-Math.cos(qo(t))*e],Vr=(t)=>new P(...t),dd={red:[23,38],black:[23,52]},Xo="",Cn,Qs,yg,tc;zt("dmm",(t)=>{Cn=new me,t.add(Cn),B(Cn,mt(70,24,126,5),nt(1710623,0.6),0,12,0);let e=B(Cn,new Un(66,122),nt(16777215,0.6,0,{map:en(66,122,(i)=>{i.fillStyle="#16161a",i.fillRect(0,0,66,122),i.translate(33,61);for(let[s,r,o]of ES)i.strokeStyle=o,i.lineWidth=0.6,i.beginPath(),i.arc(0,ud,30,qo(s)-Nt/2-0.11,qo(r)-Nt/2+0.11),i.stroke();TS.forEach((s,r)=>{let[o,a]=Ql(r,24.6);se(i,s,o,a,r==gs||r==Wi?4.2:s.length>3?2.3:2.9,r?"#fff":"#ff6b6b"),i.fillStyle="#fff";let[l,c]=Ql(r,20);i.beginPath(),i.arc(l,c,0.5,0,7),i.fill()});{let[s,r]=Ql(9,24.6);i.fillStyle="#ff6b6b",i.beginPath(),i.moveTo(s-1.6,r-1.6),i.lineTo(s+1.2,r),i.lineTo(s-1.6,r+1.6),i.fill(),i.fillRect(s+1.2,r-1.6,0.5,3.2)}se(i,"DCV",-27,-25,3.4,"#fff"),se(i,"ACV",27,-25,3.4,"#fff"),se(i,"Ω",-14,32,4.4,"#4fc06a"),se(i,"DT-830B",-18,42,4,"#fff"),se(i,"DIGITAL",-18,47,2.6,"#cfcfd6"),se(i,"MULTIMETER",-18,50.4,2.6,"#cfcfd6"),se(i,"VΩmA",12.5,38,3.4,"#ff8b8b"),se(i,"COM",12.5,52,3.4,"#fff"),se(i,"10A",26,27.5,2.6,"#ff6b6b")},14)}),0,24.06,0);e.rotation.x=-Nt/2,e.castShadow=!1;for(let[i,s]of[[29,32],...Object.values(dd)])B(Cn,Yt(3.4,0.8),rn,i==29?29:i,24.3,s);let n=B(Cn,new Un(50,21),nt(16777215,0.35,0,{map:en(50,21,(i)=>{if(i.fillStyle="#a9bb9f",i.fillRect(0,0,50,21),!Xo)return;i.fillStyle="#141a14",i.font="700 17px Cove,Menlo,monospace",i.textBaseline="middle";let s=/^-?1$/.test(Xo);i.textAlign=s?"left":"right",i.fillText(Xo,s?5:47,11.6)},10)}),0,24.2,-46);n.rotation.x=-Nt/2,n.castShadow=!1,yg=n.material.map,Qs=new me,Qs.position.set(0,24,ud),Cn.add(Qs),B(Qs,Yt(17,4,48),nt(986899,0.5),0,2,0),B(Qs,mt(8,5,32,1.5),nt(2105382,0.5),0,5.5,0),B(Qs,mt(1.6,0.5,9),nt(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.7}),0,8.1,-10.5),tc=B(Cn,new ds(4.3,0.55,10,32),nt(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.9}),0,24.6,0),tc.rotation.x=Nt/2;for(let[i,s]of[["red",14164783],["black",2434348]]){let[r,o]=dd[i];B(Cn,Yt(3,9),nt(s,0.5),r,28,o)}for(let i of[14826318,2434348]){let s=jl(t,i);s.name="tip"}for(let i of[14164783,2434348])B(t,new wn,nt(i,0.5)).name="lead";for(let i of[0,1]){let s=B(t,new ds(2.6,0.45,8,32),new Hi({color:16762967,depthTest:!1}));s.name="halo",s.renderOrder=9,s.castShadow=!1,s.rotation.x=Nt/2}});var fd=(t)=>st.dmm.children.filter((e)=>e.name==t),cd=fd("tip"),RS=fd("lead"),CS=fd("halo"),PS=(t)=>{if(t!=Xo)Xo=t,yg.userData.go()},IS=(t)=>{let e=Math.floor(t);return qo(e)+(t-e)*Nt/10},DS=(t)=>{Qs.rotation.y=-IS(t);let[e,n]=Ql(Math.round(t),24.6);tc.position.set(e,24.6,n),tc.visible=Math.round(t)!=0};var Ei=(t,e,n)=>new yn().setFromUnitVectors(js,Vr([t,e,n]).normalize()),LS={1:[Ei(0.4,-1,-0.75),Ei(-0.4,-1,-0.75)],"-1":[Ei(0.4,1,0.75),Ei(-0.4,1,0.75)]},On=2.8,bn=1.5;function Xi(t,{to:e=gs,from:n=e,spot:i=[-166,-9,50],scale:s=0.62,size:r=1.5,sg:o=1,cap:a=[-60,24,-76],rest:l,before:c,plain:h,lean:d,halo:u=1,lead:g=bn,good:x=[i[0],i[1]+o*16,i[2]-o*(63*s+7)]}={}){let w=g+t.length*On+0.2,m=e==Wi?"0.00":"1",_=l||[[i[0]+34,i[1]+o*3,i[2]+o*6],[i[0]+40,i[1]+o*3,i[2]+o*16]],p=(E)=>{let T=Math.floor((E-g)/On);return E<g?[-1,0]:[Math.min(T,t.length-1),E-g-Math.min(T,t.length-1)*On]};return{play:{d:w,f:(E)=>{c?.(E),Cn.position.set(...i),Cn.scale.setScalar(s),Cn.rotation.x=o>0?0:Nt;let T=Gt(E,0.2,1.1),[f,S]=p(E),C=(G)=>t[G]?.[8]??e,D=C(Math.max(f,0)),I=D==Wi+1?"00.0":D>=gs&&D<=gs+4?"1":"0.00";DS(f<1?n+(D-n)*T:C(f-1)+(D-C(f-1))*Gt(S,0.1,0.75));let V=f<1?_:t[f-1],O=f<0?_:t[f],F=Gt(S,0,0.85),X=f>=0&&S>0.85&&!t[f][7],Q=f<0?"":t[f][2],k=typeof Q=="function"?Q(S):Q;PS(nc&&X?k=="1"?"00.3":I:n==AS&&E<0.5?"":!X?I:S<1.05&&k!="1"&&D==Wi?(+k*0.93).toFixed(2):k),cd.forEach((G,Y)=>{if(G.scale.setScalar(r*0.75),G.quaternion.copy((d||LS[o])[Y]),G.position.set(...[0,1,2].map((Tt)=>V[Y][Tt]+(O[Y][Tt]-V[Y][Tt])*F)),V[Y].some((Tt,Mt)=>Math.abs(Tt-O[Y][Mt])>0.1))G.position.y+=o*Math.sin(F*Nt)*14;if(X&&!Y&&t[f][9])G.position.x+=t[f][9]*Gt(S,1.1,2.6);G.updateMatrix()}),CS.forEach((G,Y)=>{if(G.visible=X,X){if(G.position.set(...O[Y]),G.position.y+=o*0.3,!Y&&t[f][9])G.position.x+=t[f][9]*Gt(S,1.1,2.6);G.scale.setScalar(u*r*(0.75+0.3*Math.abs(Math.sin((S-0.85)*4)))),G.material.color.set(nc?16727536:O[3]===!1?16762967:8188570)}}),Cn.updateMatrix(),RS.forEach((G,Y)=>{let[Tt,Mt]=dd[Y?"black":"red"],K=Vr([Tt,32,Mt]).applyMatrix4(Cn.matrix),lt=Vr([0,36,0]).applyMatrix4(cd[Y].matrix),Lt=Vr([0,1,0]).applyQuaternion(cd[Y].quaternion),ct=i[1]+o*3,ut=new Tn([K,K.clone().add(Vr([5,o*5,0])),Vr([K.x+(lt.x-K.x)*0.5,ct+o*(10+Y*3),Math[o>0?"max":"min"](K.z,lt.z)+o*(4+Y*5)]),lt.clone().addScaledVector(Lt,11),lt],!1,"centripetal");G.geometry.dispose(),G.geometry=new En(ut,48,0.95*r/1.5,8)});let et=new Set(f>=0&&(X||t[f][7]&&S>1.3)?t[f][4]||[]:[]);for(let G of hd)if(!et.has(G))xg(G).material=vg[G],hd.delete(G);for(let G of et){let Y=xg(G);if(Y.material!=ec)vg[G]=Y.material,Y.material=ec,hd.add(G)}},lead:g,list:t},say:(E)=>{let[T,f]=p(E);if(T<0)return[];if(t[T][7])return[[t[T][5],...a]];if(t[T][6]==="")return[[t[T][5],...a]];let S=t[T][6]||(t[T][2]=="1"?"only a 1, or above 50":"00.0 to 03.0");return[[(h?"":`${T+1} of ${t.length}: `)+t[T][5],...a],[`Good: ${S}`,...x,"good"]]}}}var xg=(t)=>{let[e,n]=t.split(":"),i=st[e];return n?i.children[n].children[0]:i.children[0]},ec=nt(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),hd=new Set,vg={};var nc=!1,pd=()=>nc,bg=(t)=>{nc=!!t,ec.color.set(t?16727536:8188570),ec.emissive.set(t?14684368:4186218)};var Re=(t,e,n,i,s,r,o)=>({id:t,side:"under",a:e,an:n,b:i,bn:s,col:r,thick:o}),sc={drvPower:[Re("v1","K4","BAT row","X11","Driver 1, VM","red",1),Re("g1","P2","GND row","X13","Driver 1, GND","black",1),Re("v2","L4","BAT row","X2","Driver 2, VM","red",1),Re("g2","O2","GND row","X4","Driver 2, GND","black",1)],drv3v3:[Re("a1","I10","3V3 row","R11","Driver 1, PWMA","orange"),Re("a2","R11","Driver 1, PWMA","R17","Driver 1, PWMB","orange"),Re("a3","R11","Driver 1, PWMA","X12","Driver 1, VCC","orange"),Re("a4","H10","3V3 row","R8","Driver 2, PWMB","orange"),Re("a5","R8","Driver 2, PWMB","R2","Driver 2, PWMA","orange"),Re("a6","R2","Driver 2, PWMA","X3","Driver 2, VCC","orange")],standby:[Re("s1","E6","ESP32 pin 4","R5","Driver 2, STBY","white"),Re("s2","R5","Driver 2, STBY","R14","Driver 1, STBY","white")],front:[Re("f1","J16","ESP32 pin 32","R13","Driver 1, AIN1","yellow"),Re("f2","I16","ESP32 pin 33","R12","Driver 1, AIN2","green"),Re("f3","H16","ESP32 pin 25","R15","Driver 1, BIN1","blue"),Re("f4","G16","ESP32 pin 26","R16","Driver 1, BIN2","purple")],rear:[Re("r1","F6","ESP32 pin 16 (RX2)","R4","Driver 2, AIN1","yellow"),Re("r2","G6","ESP32 pin 17 (TX2)","R3","Driver 2, AIN2","green"),Re("r3","K6","ESP32 pin 21","R6","Driver 2, BIN1","blue"),Re("r4","N6","ESP32 pin 22","R7","Driver 2, BIN2","purple")],motors:[["Front left","X14","AO1","X15","AO2"],["Front right","X17","BO1","X16","BO2"],["Rear left","X5","AO1","X6","AO2"],["Rear right","X8","BO1","X7","BO2"]],sense:[Re("n1","L3","the 2 resistors","L16","ESP32 pin 34","green")],lights:[Re("wl","E4","5V row","whiteL","white lights, resistors","red"),Re("ws","I6","ESP32 pin 18","whiteS","white lights, short legs","white"),Re("rs","J6","ESP32 pin 19","redL","red lights, resistors","yellow"),Re("rg","K2","GND row","redS","red lights, short legs","black"),Re("ol","C16","ESP32 pin 13","leftL","left yellow light, resistor","orange"),Re("or","O6","ESP32 pin 23","rightL","right yellow light, resistor","blue"),Re("og","M2","GND row","turnS","yellow lights, short legs","black")]},Yo=(t)=>sc[t].map((e)=>[e.a,e.an,e.b,e.bn,["w_"+e.id]]),Sg=["GND","PWMB","BIN2","BIN1","STBY","AIN1","AIN2","PWMA"],Mg=["GND","BO1","BO2","AO2","AO1","GND","VCC","VM"],ic=(t,e,n,i)=>i.slice(1).map((s,r)=>[n+(e-r),`Driver ${t}, ${i[r]}`,n+(e-r-1),`Driver ${t}, ${s}`,[]]),Wr={BAT:["M4","BAT row, row 4"],"5V":["C4","5V row, row 4"],GND:["H2","GND row, row 2"],"3V3":["E10","3V3 row, row 10"]},NS=[{k:"rows",n:"ESP32 to the power rows",ok:1,p:[["A16","ESP32 pin VIN","C4","5V row, row 4",["links:0"]],["B6","ESP32 pin GND","H2","GND row, row 2",["links:1"]],["A6","ESP32 pin 3V3","E10","3V3 row, row 10",["links:2"]]]},{k:"power",n:"Battery power to the drivers",ok:1,p:Yo("drvPower")},{k:"v33",n:"3.3V to the drivers",ok:1,p:Yo("drv3v3")},{k:"stby",n:"The on signal",ok:1,p:Yo("standby")},{k:"front",n:"Signals for the front wheels",ok:1,p:Yo("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,p:Yo("rear")},{k:"apart",n:"Power rows",p:[["BAT","3V3"],["BAT","5V"],["BAT","GND"],["5V","GND"],["3V3","GND"],["5V","3V3"]].map(([t,e])=>Wr[t][0]<Wr[e][0]?[...Wr[t],...Wr[e],[]]:[...Wr[e],...Wr[t],[]])},{k:"d1l",n:"Driver 1, ESP32 side",p:ic(1,18,"R",Sg)},{k:"d1r",n:"Driver 1, motor side",p:ic(1,18,"X",Mg)},{k:"d2l",n:"Driver 2, ESP32 side",p:ic(2,9,"R",Sg)},{k:"d2r",n:"Driver 2, motor side",p:ic(2,9,"X",Mg)},{k:"esp",n:"ESP32 legs",p:[["A16","VIN","B16","GND"],["F16","27","G16","26"],["H16","25","I16","33"],["J16","32","K16","35"],["A6","3V3","B6","GND"],["D6","2","E6","4"],["G6","TX2","H6","5"],["J6","19","K6","21"],["K6","21","L6","RX0"],["M6","TX0","N6","22"],["N6","22","O6","23"]].map(([t,e,n,i])=>[t,"ESP32 pin "+e,n,"ESP32 pin "+i,[]])}],US="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),OS="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),wg=(t)=>String.fromCharCode(65+t),Tg=(t,e)=>t.map((n,i)=>[wg(i)+e,"ESP32 pin "+n,wg(i+1)+e,i<14?"ESP32 pin "+t[i+1]:"empty leg",[]]),Xr=(t)=>NS.find((e)=>e.k==t),SA=[{k:"rails",n:"The 4 bare wires, end to end",ok:1,wire:0,p:[["A4","5V row, first end","G4","5V row, other end",[]],["I4","BAT row, first end","P4","BAT row, other end",[]],["A2","GND row, first end","P2","GND row, other end",[]],["B10","3V3 row, first end","I10","3V3 row, other end",[]]]},Xr("rows"),Xr("apart"),{k:"e16",n:"ESP32 legs, row 16",p:Tg(US,16)},{k:"e6",n:"ESP32 legs, row 6",p:Tg(OS,6)},Xr("d1l"),Xr("d1r"),Xr("d2l"),Xr("d2r")],MA={k:"motor",n:"The 4 motors",ok:1,p:sc.motors.map(([t,e,n,i,s],r)=>[e,`${t}, ${n}`,i,`${t}, ${s}`,[]])},wA={k:"mgap",n:"Between the motor wires",p:[["X18","Driver 1, GND","X17","Front right, BO1"],["X16","Front right, BO2","X15","Front left, AO2"],["X14","Front left, AO1","X13","Driver 1, GND"],["X9","Driver 2, GND","X8","Rear right, BO1"],["X7","Rear right, BO2","X6","Rear left, AO2"],["X5","Rear left, AO1","X4","Driver 2, GND"]].map((t)=>[...t,[]])};var Ai=(t,e,n)=>[["A number, 00.0 to 03.0","g","ok"],["Only a 1","r","bad",t,e],["It jumps, or it is above 03.0","","bad",n||"The contact is weak. Press harder on bare metal and test again. The same? Heat both ends of this wire again, until the solder flows onto both parts.",e]],Zo=(t)=>[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",t]];var Eg="Must be connected",Ag="Must not touch",rc="Measure volts";zt("blob",(t)=>{B(t,new je(1,18,12),nt(16727536,0.35,0.2,{emissive:14684368,emissiveIntensity:0.7})).scale.set(0.9,0.7,1.7)});var DA=[Ei(0.95,1,0.12),Ei(-0.95,1,0.12)];var FS=[["A16","A4"],["B6","B2"],["A6","B10"]],LA=[...FS,...["drvPower","drv3v3","standby","front","rear"].flatMap((t)=>sc[t].map((e)=>[e.a,e.b]))];function Rg(t){let e=[];for(let a in st)if(a.startsWith("w_")){let[,l,c]=st[a].children;e.push({id:a,o:[st[a]],e:[l.position,c.position]})}for(let a of["mbred","mbblk"])if(st[a])e.push({id:a,o:[st[a]],e:[]});if(st.links?.children.forEach((a,l)=>e.push({id:"links:"+l,o:[a],e:[a.children[1].position,a.children[2].position]})),st.mstub)for(let a=0;a<st.mstub.children.length;a+=2){let[l,c]=st.mstub.children.slice(a,a+2);e.push({id:"mstub",o:[l,c],e:[c.position]})}let n=["dmm","probes"].flatMap((a)=>st[a]?a=="dmm"?st[a].children.filter((l)=>l.name=="tip"||l.name=="lead"):st[a].children:[]),i={mode:"all",tips:!0,pts:[],glow:[]},s=new Set,r=new Map(Object.entries(st).map(([a,l])=>[l,a])),o=(a,l)=>Math.hypot(a.x-l[0],a.z-l[2])<1.3&&Math.abs(a.y-l[1])<5;return t.onPose((a)=>{for(let l of s){let c=r.get(l);l.visible=!c||a.includes(c)}s.clear()},()=>{let a=(l)=>{if(l.visible)l.visible=!1,s.add(l)};if(!i.tips)n.forEach(a);if(i.mode=="all")return;for(let l of e)if(i.mode=="none"||!(i.glow.includes(l.id)||l.e.some((c)=>i.pts.some((h)=>o(c,h)))))l.o.forEach(a)}),t.show=(a)=>{Object.assign(i,a),t.repose()},t.shown=()=>e.filter((a)=>a.o[0].visible&&(!a.id.startsWith("links")||st.links.visible)&&(a.id!="mstub"||st.mstub.visible)).map((a)=>a.id),t}var Cg=(t,e,n)=>B(t,Yt(0.35,1.5,14,0.95),Qe,ps(e),-2.3,ms(n)).rotation.x=Nt,md=(t,e,n,i,s)=>{for(let r=0;r<n;r++){let o=ps(e+r),a=ms(i);if(s)B(t,mt(2.44,8.5,2.5),rn,o,4.25,a),B(t,mt(1.1,0.2,1.1),nt(328966,0.9),o,8.5,a),B(t,mt(0.6,3.4,0.3),tn,o,-1.5,a);else B(t,mt(2.44,2.5,2.5),rn,o,1.25,a),B(t,mt(0.64,8.5,0.64),tn,o,4.25,a),B(t,mt(0.64,3.2,0.64),tn,o,-1.5,a)}},WA=nt(13666894,0.35,0.85);var oc=24,ac=18,Sn=(t,e)=>String.fromCharCode(64+e)+t,an=(t)=>[+t.slice(1),t.charCodeAt(0)-64],Ut=ps,$o=(t)=>19-t,At=(t)=>ms($o(t)),xd="5V CMD SD3 SD2 G13 GND G12 G14 G27 G26 G25 G33 G32 G35 G34 SN SP EN 3V3".split(" "),vd="CLK SD0 SD1 G15 G2 G0 G4 G16 G17 G5 G18 G19 GND G21 RXD TXD G22 G23 GND".split(" "),Ri=-3,Qn=17,ci=7,qi=15,Jo="GND PWMB BIN2 BIN1 STBY AIN1 AIN2 PWMA".split(" "),yd="GND BO1 BO2 AO2 AO1 GND VCC VM".split(" "),Ci=[18,24],Pi=[18,9],Yi={};xd.forEach((t,e)=>Ri+e>0&&(Yi[Sn(Ri+e,Qn)]="ESP32 "+t));vd.forEach((t,e)=>Ri+e>0&&(Yi[Sn(Ri+e,ci)]="ESP32 "+t));Pi.forEach((t,e)=>{Jo.forEach((n,i)=>Yi[Sn(Ci[0],t-i)]=`Driver ${e+1}, ${n}`),yd.forEach((n,i)=>Yi[Sn(Ci[1],t-i)]=`Driver ${e+1}, ${n}`)});var _d={GND:[1,16,2],BAT:[1,10,4]};for(let t in _d){let[e,n,i]=_d[t];for(let s=e;s<=n;s++)Yi[Sn(s,i)]=t+" row"}Yi.C1="the 2 resistors";var on=(t,e,n,i,s,r={})=>({id:t,net:e,col:n,thick:i,a:s[0],b:s.at(-1),way:s.slice(1,-1),...r}),qr=(t,e,n,i)=>on(t,e,"copper",0,n,{bare:1,dots:i}),Pn={gnd:[qr("g1","GND",["B1","B16"],["B1","B3","B5","B10","B16"]),qr("g2","GND",["G15","G16","I16","I18"],["G15","G16","I16","I17","I18"]),on("g3","GND","black",1,["B16","G16"],{top:1}),on("g4","GND","black",1,["I17","R17"],{top:1,bend:"R18"})],bat:[qr("p1","BAT",["D1","D10"],["D1","D3","D5","D7","D10"]),qr("p2","BAT",["A22","A24","B24"],["A22","A23","A24","B24"]),on("p3","BAT","red",1,["D7",[7,1.6],[7.8,1],[21,1],"A22"],{top:1}),on("p4","BAT","red",1,["A23",[21.6,2.4],[21.6,8.6],"J23"],{top:1,bend:"K24"})],v33:[qr("v1","3V3",["Q18","Q19","B19","B18"],["Q18","Q19","N19","L19","K19","H19","E19","C19","B19","B18"]),...["N","K","H","E"].map((t,e)=>qr("v"+(e+2),"3V3",[t+19,t+18],[t+18])),on("v6","3V3","orange",0,["Q15","Q18"]),on("v7","3V3","orange",0,["L19","L24"]),on("v8","3V3","orange",0,["C19","C24"])],front:[on("f1","G32","yellow",0,["Q9",[9.3,16],[17.3,16],"P18"]),on("f2","G33","green",0,["Q8",[8,15.6],[8.6,15],[17.3,15],"O18"]),on("f3","G25","blue",0,["Q7",[7,13.6],[7.6,13],[17.3,13],"M18"]),on("f4","G26","purple",0,["Q6",[6,12.6],[6.6,12],[17.3,12],"L18"])],rear:[on("r1","G23","yellow",0,["G14",[14.5,6.1],[17.1,6.1],"G18"]),on("r2","G22","green",0,["G13",[13.4,5.2],[17.2,5.2],"F18"]),on("r3","G21","blue",0,["G10",[11.2,6],[12.7,4],[17.3,4],"D18"]),on("r4","G19","purple",0,["G8",[8.7,6],[10.8,5.5],[12.1,3],[17.3,3],"C18"])],sense:[on("n1","G34","white",0,["C1",[0,3.7],[0,16.2],[0.2,18.2],[0.8,18.65],[9.8,18.65],[10.7,18.1],"Q11"])]},Ko=["D10","B10"],Dg=[["D1","C1","33k"],["C1","B1","5k"]],li=(t,e,n,i,s,r,o,a,l)=>({id:t,net:e,h:n,to:i,col:s,thick:r,n:o,old:a,dir:l}),_s={power:[li("sb","BAT","D3","D3","red",1,"Switch, the battery +","J4","f"),li("pg","GND","B3","B3","black",1,"Protection board P-","G2","f"),li("ip","BAT","D5","D5","red",1,"5V module IN+","K4","f"),li("im","GND","B5","B5","black",1,"5V module IN-","J2","f")],motors:[["Front left",14,"AO1",15,"AO2","X14","X15"],["Front right",17,"BO1",16,"BO2","X17","X16"],["Rear left",5,"AO1",6,"AO2","X5","X6"],["Rear right",8,"BO1",7,"BO2","X8","X7"]].flatMap(([t,e,n,i,s,r,o],a)=>[li("m"+a+0,`D${a<2?1:2} ${n}`,null,Sn(24,e),"red",1,`${t} motor, tab 1`,r,"r"),li("m"+a+1,`D${a<2?1:2} ${s}`,null,Sn(24,i),"black",1,`${t} motor, tab 2`,o,"r")]),lights:[li("ws","G13","R1","Q1","white",0,"White lights, short legs","I6","b"),li("lg","GND","R2","Q2","black",0,"Red and yellow lights, short legs","K2 and M2","b"),li("ol","G12","R3","Q3","orange",0,"Left yellow light, resistor","C16","b"),li("or","G14","R4","Q4","blue",0,"Right yellow light, resistor","O6","b"),li("rs","G27","R5","Q5","yellow",0,"Red lights, resistors","J6","b")]},lc=Object.values(Pn).flat(),BS=Object.values(_s).flat(),kS=(t)=>typeof t=="string"?an(t):t,bd=(t)=>[t.a,...t.way,t.b].map(kS),Lg=(t)=>{let e=bd(t),n=0;for(let i=1;i<e.length;i++)n+=Math.hypot(e[i][0]-e[i-1][0],e[i][1]-e[i-1][1])*2.54;return Math.ceil((n+(t.bare?5:t.top?12:9))/5)*5},zS=new Set([...lc.flatMap((t)=>t.dots||[t.a,t.b]),...BS.map((t)=>t.to)]),Zr=[Qn,ci].flatMap((t)=>Array.from({length:qi},(e,n)=>n+1).filter((e)=>e==1||e==qi||zS.has(Sn(e,t))).map((e)=>[e,t])),cc=Pi.flatMap((t)=>Ci.flatMap((e)=>Jo.map((n,i)=>[e,t-i]))),jn=(t,e,n=[])=>[t,Yi[t],e,Yi[e],n.map((i)=>"w_"+i)],gd=(t)=>Pn[t].map((e)=>jn(e.a,e.b,[e.id])),Pg=(t)=>{let e=(i)=>Zr.some((s)=>s[0]==i&&s[1]==t),n=[];for(let i=1;i<qi;i++)if(e(i)||e(i+1))n.push(jn(Sn(i,t),Sn(i+1,t)));return n},Yr=(t,e)=>Jo.slice(1).map((n,i)=>jn(Sn(e,Pi[t]-i),Sn(e,Pi[t]-i-1))),Ig=[["D8","B8"],["D8","Q18"],["Q18","R18"],["K24","L24"],["B24","C24"],["K24","I24"]].map(([t,e])=>jn(t,e)),Sd=[{k:"eback",n:"ESP32 socket, row Q",at:"legs",p:Pg(Qn)},{k:"efront",n:"ESP32 socket, row G",at:"legs",p:Pg(ci)},{k:"d1l",n:"Driver 1, number 18",at:"legs",p:Yr(0,18)},{k:"d1r",n:"Driver 1, number 24",at:"legs",p:Yr(0,24)},{k:"d2l",n:"Driver 2, number 18",at:"legs",p:Yr(1,18)},{k:"d2r",n:"Driver 2, number 24",at:"legs",p:Yr(1,24)},{k:"gnd",n:"GND, the black line",ok:1,at:"lines",p:[jn("B1","B16",["g1"]),jn("B8","G15",["g1","g2","g3"]),jn("B8","I18",["g1","g2","g3"]),jn("B8","R18",["g1","g2","g3","g4"])]},{k:"bat",n:"Battery power, the red line",ok:1,at:"lines",p:[jn("D1","D10",["p1"]),jn("D8","B24",["p1","p2","p3"]),jn("D8","K24",["p1","p2","p3","p4"])]},{k:"v33",n:"3.3V, the orange line",ok:1,at:"lines",p:["Q18","N18","L24","K18","H18","E18","C24","B18"].map((t,e)=>jn("Q15",t,["v6","v1",...[[],["v2"],["v7"],["v3"],["v4"],["v5"],["v8"],[]][e]]))},{k:"apart",n:"The 3 lines must be apart",at:"lines",p:Ig},{k:"front",n:"Signals for the front wheels",ok:1,at:"wires",p:gd("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,at:"wires",p:gd("rear")},{k:"sense",n:"Battery check wire",ok:1,at:"wires",p:gd("sense")},{k:"again",n:"The 3 lines again",at:"wires",p:Ig},{k:"s1",n:"Driver 1, number 18, again",at:"wires",p:Yr(0,18)},{k:"s2",n:"Driver 2, number 18, again",at:"wires",p:Yr(1,18)}];var Ii=70,jo=50,Og=(t)=>String.fromCharCode(64+t),He=(t)=>{let[e,n]=an(t);return[Ut(e),-2.9,At(n)]},wd=(t)=>{let[e,n]=an(t);return[Ut(e),0.4,At(n)]},xs={red:14826318,black:4867680,orange:15763770,white:15658738,yellow:15911244,green:4177762,blue:3516392,purple:10124266},GS={GND:nt(10195908,0.3,0.8),BAT:nt(14715530,0.3,0.8),"3V3":nt(15250042,0.3,0.8)},Qo=(t)=>new P(...t),Td=(t,e,n)=>{B(t,new ds(1.15,0.28,8,24),_g,Ut(e),0.3,At(n)).rotation.x=Nt/2},Ng=(t,e,n,i,s,r,o)=>{t.fillStyle=r,t.beginPath(),t.arc(e,n,i,0,7),t.fill(),t.fillStyle=o,t.beginPath(),t.arc(e,n,s,0,7),t.fill()},Ug=(t,e)=>{let n=(i)=>jo/2+(e?-i:i);for(let i=1;i<=oc;i++)for(let s=1;s<=ac;s++)Ng(t,Ii/2+Ut(i),n(At(s)),0.98,0.5,"#dfe5e8","#0a0d12");t.fillStyle="#c3cbce";for(let i of[1.7,Ii-1.7])for(let s=0;s<16;s++)t.beginPath(),t.roundRect(i-1.6,n((s-7.5)*2.7)-1.05,3.2,2.1,1.05),t.fill();for(let i of[1.8,Ii-1.8])for(let s of[1.9,jo-1.9])Ng(t,i,s,1.35,1.15,"#59626b","#0a0d12");if(e)return;for(let i=1;i<=oc;i++)se(t,String(i),Ii/2+Ut(i),48.75,1.2,"#cdd6dc","center",-Nt/2);for(let i=1;i<=ac;i++)se(t,Og(i),4.35,jo/2+At(i),1.15,"#cdd6dc","center",-Nt/2);se(t,"50*70MM",32.3,1.2,1.5,"#e6ecf0")};zt("board",(t)=>Ti(t,Ii,jo,1778219,(e)=>Ug(e),1.6,(e)=>Ug(e,!0)));zt("ruler",(t)=>{for(let e of[1,-1]){let n=B(t,new Un(84,62),nt(16777215,0.6,0,{transparent:!0,map:en(84,62,(i)=>{for(let s=1;s<=oc;s++)for(let r of[2.6,59.4])se(i,String(s),42+Ut(s),r,1.75,"#ffc857");for(let s=1;s<=ac;s++)for(let r of[3.4,80.6])se(i,Og(s),r,31+e*At(s),1.8,"#7cf29a")})}),0,e>0?-0.2:-1.4,0);n.rotation.x=-e*Nt/2,n.castShadow=!1}});var ta=()=>{let t=new me,e=(o)=>(o-9)*2.54,i=e(0)-4.07,s=(o,a,l,c)=>a.forEach((h,d)=>{Jl(o,e(d)-i,l),se(o,h=="5V"?"V5":h,e(d)-i,l+c*2.8,h.length>2?1.1:1.4,"#fff","center",c>0?0:0)});Ti(t,53.9,28.4,1381658,(o)=>{s(o,xd,1.5,1),s(o,vd,26.9,-1)},1.4),B(t,mt(18,3,16.4,0.4),le,11.6,1.5,0);let r=B(t,new Un(15,14),nt(16777215,0.4,0.5,{map:en(15,14,(o)=>{o.fillStyle="#cfc7ae",o.fillRect(0,0,15,14),se(o,"ESP-32",7.5,4,2.2,"#444"),se(o,"WiFi  CE  FCC",7.5,8,1.2,"#555"),se(o,"XX5R69",7.5,11,1.3,"#555")})}),11.6,3.03,0);r.rotation.x=-Nt/2,B(t,mt(6,0.8,17),nt(3816770,0.6),23.8,0.4,0),B(t,mt(8.2,3.2,9,1.3),le,i+1.6,1.7,0),B(t,mt(0.3,1.7,6.6,0.1),Rn,i-2.55,1.7,0);for(let o of[-7.4,7.4])B(t,mt(4.2,1.6,3.2,0.3),le,i+3,0.8,o),B(t,Yt(0.9,0.6),rn,i+3,1.8,o);B(t,mt(3.6,1.6,6.2),Rn,i+11.8,0.8,-5.6),B(t,mt(1.8,1.7,3.6,0.2),le,i+14.6,0.85,-5.6),B(t,mt(5,1,5),Rn,i+13,0.5,2.4),B(t,mt(2.8,1.8,4.6,0.3),nt(4165568,0.5),i+18,0.9,-2),B(t,mt(1.8,1.5,4,0.3),nt(4165568,0.5),i+21.6,0.8,-1.6);for(let o=0;o<8;o++)$s(t,i+25.2,-5.6+o*1.9,2.4,0.9);for(let o of[3.4,7])B(t,mt(1.6,1.1,2.6),Rn,i+21,0.55,o);for(let o of[-12.7,12.7])for(let a=0;a<19;a++)B(t,Yt(0.75,0.9,10),Qe,e(a),0.4,o),B(t,mt(0.6,8,0.6),tn,e(a),-5,o),B(t,mt(2.44,2.5,2.5),rn,e(a),-2.65,o);return t},hc=()=>{let t=new me;Ti(t,18.4,21,11735580,(e)=>[[Jo,1.58,1],[yd,16.82,-1]].forEach(([n,i,s])=>n.forEach((r,o)=>{let a=10.5+(o-3.5)*2.54;Jl(e,i,a,0.95),se(e,r,i+s*1.35,a,1.05,"#fff",s>0?"left":"right")})),1.4),B(t,mt(4.6,1.1,6.6),Rn,0,0.6,-1.5),B(t,mt(3,1.8,2),nt(13208124,0.5),0,0.9,7.4),$s(t,1.6,4.6),$s(t,-1.6,4.6);for(let e of[-7.62,7.62])for(let n=0;n<8;n++){let i=(n-3.5)*2.54;B(t,Yt(0.7,0.9,10),Qe,e,0.4,i),B(t,mt(0.6,8,0.6),tn,e,-5,i),B(t,mt(2.5,2.5,2.44),rn,e,-2.65,i)}return t},ea=()=>{let t=new me;B(t,Yt(4,11.5),nt(16777215,0.45,0,{map:en(25,11.5,(n)=>{n.fillStyle="#10131f",n.fillRect(0,0,25,11.5);for(let i of[3.2,15.8])se(n,"330µF",i+3,4.4,2.1),se(n,"25V",i+3,7.4,2.1)})}),0,7,0),B(t,Yt(3.7,0.3),le,0,12.8,0);let e=B(t,new Fr(4.04,4.04,11.3,16,1,!0,-0.4,0.8),nt(15132910,0.5,0,{side:Wn}),0,7,0);e.castShadow=!1;for(let[n,i]of[[-1.8,3.4],[1.8,2.6]])B(t,Yt(0.35,i),le,0,1.3-i/2+0.6,n);return t};zt("sockEsp",(t)=>{for(let e of[Qn,ci]){let n=new me;md(n,1,qi,$o(e),1),t.add(n)}});zt("sockDrv",(t)=>{for(let e of Pi){let n=new me;for(let i of Ci)for(let s=0;s<8;s++)md(n,i,1,$o(e-s),1);t.add(n)}});zt("joints",(t)=>{for(let[e,n]of[...Zr,...cc])Cg(t,e,$o(n))});var Fg=[Ut(Ri+9),12.5,At((Qn+ci)/2)];zt("esp",(t)=>{let e=ta();e.position.set(...Fg),t.add(e)});zt("drv",(t)=>{for(let e of Pi){let n=hc();n.position.set(Ut((Ci[0]+Ci[1])/2),12.5,At(e-3.5)),t.add(n)}});zt("cap",(t)=>{let e=ea(),[n,i]=an(Ko[0]),s=an(Ko[1])[1];e.position.set(Ut(n),0,(At(i)+At(s))/2),t.add(e)});zt("capDots",(t)=>{for(let e of Ko){let[n,,i]=He(e);B(t,new je(1.1,16,12),Qe,n,-2.5,i).scale.y=0.8}});zt("usb",(t)=>{B(t,mt(8,2.4,8.4,1),le,-4,0,0),B(t,mt(17,6,11,1.6),nt(3355451,0.6),-15.5,0,0),B(t,new En(new Tn([[-23,0,0],[-34,-2,0],[-50,-10,8],[-75,-14.5,26]].map(Qo)),40,1.7,12),nt(3355451,0.6))});var HS={"33k":[15764012,15764012,1118481,13639712,8014368],"5k":[3120708,8014368,1118481,8014368,8014368]};zt("rsense",(t)=>Dg.forEach(([e,n,i],s)=>{let[r,,o]=wd(e),a=new me,l=wd(n)[2]-o,c=s?1:0;a.position.set(r,0,o);let h=new me;h.position.set(0,6,c*l),B(h,Yt(1.25,6.4,20),nt(9226208,0.5)),HS[i].forEach((d,u)=>B(h,Yt(1.32,0.7,20),nt(d,0.5),0,2.3-u*1.15,0)),a.add(h),B(a,Yt(0.3,3),le,0,1.4,c*l),B(a,new En(new Tn([[0,9,c*l],[0,11,l*0.5],[0,9,(1-c)*l],[0,0,(1-c)*l]].map(Qo)),24,0.3,8),le),t.add(a)}));zt("senseDots",(t)=>{for(let e of["D1","C1","B1"]){let[n,,i]=He(e);B(t,new je(1.05,16,12),Qe,n,-2.4,i).scale.y=0.8}});class Bg extends Oo{constructor(t){super();for(let e=1;e<t.length;e++)this.add(new Uo(Qo(t[e-1]),Qo(t[e])))}}var Md=(t,e,n,i,s)=>B(t,new En(s?new Bg(e):new Tn(e.map(Qo),!1,"centripetal",0.5),s?160:120,i,10),n),tr=(t,e,n)=>{let i=B(t,new je(n,16,12),Qe,...e);return i.scale.y=0.8,i};for(let t of lc)zt("w_"+t.id,(e)=>{let n=bd(t),i=He(t.a),s=He(t.b);if(t.bare){Md(e,n.map(([l,c])=>[Ut(l),-2.35,At(c)]),GS[t.net],0.5,!0),tr(e,[i[0],-2.35,i[2]],1.1),tr(e,[s[0],-2.35,s[2]],1.1);for(let l of t.dots)if(l!=t.a&&l!=t.b){let c=He(l);tr(e,[c[0],-2.35,c[2]],1.1)}return}if(t.top){let l=He(t.bend||t.b);Md(e,[[i[0],-2.4,i[2]],[i[0],0.2,i[2]],...n.slice(1,-1).map(([c,h])=>[Ut(c),1.15,At(h)]),...n.length<3?[[i[0],1.15,i[2]+(s[2]-i[2])*0.12],[i[0],1.15,s[2]-(s[2]-i[2])*0.12]]:[],[s[0],0.2,s[2]],[s[0],-2.4,s[2]],...t.bend?[[l[0],-2.7,l[2]]]:[]],nt(xs[t.col],0.45),0.95),tr(e,[i[0],-2.6,i[2]],1.25),tr(e,[l[0],-2.7,l[2]],1.25);return}let r=t.net=="3V3"?-3.5:-3.6,o=n.length<3?[[i[0]+(s[0]-i[0])*0.15,r,i[2]+(s[2]-i[2])*0.15],[s[0]-(s[0]-i[0])*0.15,r,s[2]-(s[2]-i[2])*0.15]]:n.slice(1,-1).map(([a,l])=>[Ut(a),r,At(l)]);Md(e,[i,...o,s],nt(xs[t.col],0.45),0.62),tr(e,i,1),tr(e,s,1)});var kg=[Ut(Ri),8.6,At(Qn)];zt("drvSolo",(t)=>{let e=hc();e.position.set(0,12.5,0),t.add(e)});zt("tEsp",(t)=>{for(let e of[Qn,ci]){let n=new me;for(let i=1;i<=qi;i++)Td(n,i,e);t.add(n)}});zt("tDrv",(t)=>{for(let e of Pi){let n=new me;for(let i of Ci)for(let s=0;s<8;s++)Td(n,i,e-s);t.add(n)}});zt("tCap",(t)=>{for(let e of Ko)Td(t,...an(e))});var $r=new Br({color:16101376}),VS=new Br({color:13209344}),uc=nt(3812352,0.9),Ed=nt(1315863,0.38),WS=nt(12172482,0.38,0.75),zg=nt(14262362,0.3,0.85),Gg=nt(15331826,0.3,0,{transparent:!0,opacity:0.62,side:Wn}),Vg=(t,e,n)=>new ke(new Dl(t,{depth:e,bevelEnabled:!1,curveSegments:20}),n),dc=(t,e,n,i,s)=>{let r=Vg(e,n,s);return r.rotation.x=Nt/2,r.position.y=i+n,r.castShadow=r.receiveShadow=!0,t.add(r),r},fc=(t,e,n,i,s)=>{let r=Vg(e,i,s);return r.rotation.y=Nt/2,r.position.set(n,9.4,0),r.castShadow=r.receiveShadow=!0,t.add(r),r},Hg=(t,e,n,i,s)=>{let r=new us;return r.moveTo(t+i,-n),r.lineTo(e-s,-n),r.quadraticCurveTo(e,-n,e,-n+s),r.lineTo(e,n-s),r.quadraticCurveTo(e,n,e-s,n),r.lineTo(t+i,n),r.quadraticCurveTo(t,n,t,n-i),r.lineTo(t,-n+i),r.quadraticCurveTo(t,-n,t+i,-n),r},pc=(t,e)=>{let n=new yo;return e(n),t.holes.push(n),t},Ad=(t,e)=>{let n=new us,i=Math.asin(e/t);return n.absarc(0,0,t,-i,i,!1),n.absarc(0,0,t,Nt-i,Nt+i,!1),n},na=[[-21.2,18.1,-8.9],[-21.2,18.1,8.9]];function mc(){let t=new me;dc(t,Hg(0,37.4,11.25,0.6,4),18.8,0,$r),fc(t,Ad(11.4,9.2),-10.5,10.6,$r),B(t,mt(10,15,19.6,0.8),$r,-5.2,9.4,0);{let e=Hg(37,42.2,2.8,0.2,1.2);pc(e,(n)=>n.absarc(39.8,0,1.5,0,Nt*2,!0)),dc(t,e,2.2,8.3,$r)}B(t,mt(37.2,0.12,22.7),VS,18.7,9.4,0);for(let e of[18.85,-0.05])for(let n of[-8.8,8.8])B(t,Yt(1.6,0.1,20),uc,5.4,e,n).castShadow=!1;for(let e of[-9.2,9.2])B(t,Yt(0.9,0.1,16),uc,1.6,18.85,e).castShadow=!1,B(t,Yt(0.7,0.1,16),uc,34.6,18.85,e).castShadow=!1,B(t,Yt(1.7,0.5,16),le,2.6,-0.2,e*0.66);B(t,Yt(1.9,1.6,20),$r,14.4,-0.7,0);{let e=B(t,new Un(6,12),nt(16777215,0.6,0,{transparent:!0,map:en(6,12,(n)=>{n.strokeStyle="#d99f00",n.lineWidth=0.5,n.beginPath(),n.roundRect(0.6,0.6,4.8,10.8,1.6),n.stroke(),n.beginPath();for(let[i,s,r,o]of[[1.7,3,4.3,3],[1.7,5,4.3,5],[3,3,3,5],[1.7,7,4.3,7],[1.7,9,4.3,9],[3,7,3,9]])n.moveTo(i,s),n.lineTo(r,o);n.stroke()})}),4.4,18.87,0);e.rotation.x=-Nt/2,e.castShadow=!1}B(t,Yt(2.7,37,24),$l,25.3,9.4,0),B(t,Yt(1,0.1,16),uc,25.3,27.95,0),fc(t,Ad(10,7.7),-18.6,8.4,WS),fc(t,Ad(10.05,7.75),-23.6,5.2,Ed);{let e=B(t,Yt(6,1.6,32),Ed,-24.2,9.4,0);e.rotation.z=Nt/2;let n=B(t,Yt(1,1.6,16),le,-25.6,9.4,0);n.rotation.z=Nt/2}for(let e of[-9.9,9.9])B(t,mt(3,3.6,0.5),Ed,-19.4,9.4,e);for(let e of[18.5,-0.5]){let n=new us;for(let[i,[s,r]]of[[-25.4,-4.4],[-13.4,-4.4],[-12.2,-6],[-3.4,-6],[-3.4,6],[-12.2,6],[-13.4,4.4],[-25.4,4.4]].entries())n[i?"lineTo":"moveTo"](s,r);pc(n,(i)=>{i.moveTo(-10.8,-3.2),i.lineTo(-10.8,3.2),i.lineTo(-5.2,3.2),i.lineTo(-5.2,-3.2)}),dc(t,n,0.8,e,Gg).castShadow=!1,B(t,mt(2.6,1.8,4.6,0.3),$r,-7,e>0?19.2:-0.4,0)}{let e=new us;e.absellipse(0,0,8,9.9,0,Nt*2,!1),pc(e,(n)=>n.absellipse(0,0,4.9,6.3,0,Nt*2,!0)),fc(t,e,-26,0.8,Gg).castShadow=!1}for(let e of[-1,1]){let n=new us;n.moveTo(-22.5,e*4.2),n.lineTo(-19.9,e*4.2),n.lineTo(-19.9,e*10.2),n.lineTo(-20.6,e*10.9),n.lineTo(-21.8,e*10.9),n.lineTo(-22.5,e*10.2),pc(n,(s)=>s.absellipse(-21.2,e*8.9,0.75,1.1,0,Nt*2,!0));let i=dc(t,n,0.4,17.5,zg);i.material=zg}return t}function gc(){let t=new me,e=B(t,new je(3.4,28,18),nt(13202474,0.5),-21.2,21,0);e.scale.y=0.42;let n=B(t,new Un(5,2.6),nt(16777215,0.6,0,{transparent:!0,map:en(5,2.6,(i)=>se(i,"104",2.5,1.3,2,"#2a1408"),24)}),-21.2,22.5,0);n.rotation.set(-Nt/2,0,-Nt/2),n.castShadow=!1;for(let[i,s,r]of na)B(t,new En(new Tn([[i,20.6,Math.sign(r)*2.6],[i,20.7,Math.sign(r)*5.4],[i,19.6,r*0.92],[i,s-0.8,r]].map((o)=>new P(...o)),!1,"centripetal"),24,0.3,8),le);return t}var Wg=0.213,Xg=3.5,ia=(t,e,n,i,s)=>{let r=new me;return r.position.set(e,n,i),r.rotation.y=s,t.position.y=Xg,t.rotation.z=Wg,r.add(t),r},_c=(t,e,n,i,s)=>{let r=new P(...t).applyAxisAngle(new P(0,0,1),Wg);return r.y+=Xg,r.applyAxisAngle(new P(0,1,0),s),[r.x+e,r.y+n,r.z+i]};var XS=(t)=>new P(...t),qg=(t,e,n,i)=>B(t,new En(new Tn(e.map(XS),!1,"centripetal"),40,n,10),i),er=(t,e,n,i,s,r,o,a=28)=>{let l=B(t,Yt(e,n,a),i,s,r,o);return l.rotation.x=Nt/2,l},qS=nt(1052692,0.7),YS=[15759900,15759900,7027222,13214266],sa=(t,e)=>[t-3,e,51],ra=(t,e)=>[t-3,e,38],oa=(t,e)=>[t+3,e,55];function aa(t,e,n,i){let s=i==16777215;zt(t+"A",(r)=>{let o=nt(s?15331583:i,0.18,0,{transparent:!0,opacity:s?0.55:0.72,emissive:i,emissiveIntensity:s?0.06:0.18});er(r,2.9,1,o,e,n,71),er(r,2.5,5.6,o,e,n,74.2),B(r,new je(2.5,28,18),o,e,n,77),B(r,mt(1.5,0.5,3.4),le,e-1,n,73.4),B(r,mt(0.9,0.5,4.2),le,e+1,n,73.8),qg(r,[[e-1.27,n,71],[e-1.27,n,68.4],[e-3,n,65],[e-3,n,58],[e-3,n,50.6]],0.32,le),qg(r,[[e+1.27,n,71],[e+1.27,n,68.4],[e+3,n,65],[e+3,n,60],[e+3,n,54.8]],0.32,le)}),zt(t+"R",(r)=>{let o=nt(14205588,0.55);er(r,0.3,13.6,le,e-3,n,44.6,10),er(r,1.05,4.4,o,e-3,n,44.6);for(let a of[-1,1])er(r,1.3,1.5,o,e-3,n,44.6+a*2.4);YS.forEach((a,l)=>er(r,l==3?1.33:1.09,0.55,nt(a,0.5),e-3,n,[46.5,45.4,44.2,42.2][l]))}),zt(t+"B",(r)=>{let o=B(r,new je(0.85,18,12),Qe,...sa(e,n));o.scale.z=1.8}),zt(t+"H",(r)=>[[sa(e,n),5],[ra(e,n),6],[oa(e,n),6]].forEach(([o,a])=>er(r,1.05,a,qS,o[0],o[1],o[2]-0.4,20))),zt(t+"G",(r)=>{for(let[o,a]of[[4,0.5],[7,0.2]]){let l=B(r,new je(o,24,16),new Hi({color:s?16777215:i,transparent:!0,opacity:a,depthWrite:!1}),e,n,76);l.castShadow=l.receiveShadow=!1}})}var Fn=-9,nr=(t)=>new P(...t),rr=(t,e,n,i)=>zt(t,(s)=>{let r=new me;r.position.set(e,Fn,n),i(r),s.add(r)}),Rd=(t,e,n,i,s,r)=>{let o=B(t,new Un(e,n),nt(16777215,0.6,0,{transparent:!0,map:en(e,n,s,r)}),0,i,0);return o.rotation.x=-Nt/2,o.castShadow=!1,o};rr("holder",-150,-36,(t)=>{B(t,mt(77,2,41,0.6),rn,0,1,0);for(let e of[-20,0,20])B(t,mt(77,14,1.6,0.4),rn,0,8,e);for(let e of[-37.8,37.8])B(t,mt(1.6,14,41,0.4),rn,e,8,0);for(let[e,n]of[[-36,-10],[36,10]])for(let i=0;i<4;i++){let s=B(t,new ds(5.4-i*0.9,0.5,8,24),le,e-Math.sign(e)*i*1.3,10,n);s.rotation.y=Nt/2}for(let[e,n]of[[36,-10],[-36,10]])B(t,Yt(3.6,1.6),tn,e,10,n).rotation.z=Nt/2;for(let[e,n]of[[39,-10],[39,10],[-39,10]])B(t,Yt(2.6,0.9,6),tn,e,10,n).rotation.z=Nt/2;B(t,Yt(0.45,20),le,-36,7.5,0).rotation.x=Nt/2,Rd(t,70,38,2.1,(e)=>{e.save(),se(e,"-",14,9,7,"#c9c5dd"),se(e,"+",58,9,7,"#c9c5dd"),se(e,"+",12,29,7,"#c9c5dd"),se(e,"-",56,29,7,"#c9c5dd"),e.restore()})});rr("cells",-150,-36,(t)=>{for(let[e,n]of[[-10,1],[10,-1]]){let i=new me,s=B(i,Yt(9.1,65,40),nt(16777215,0.45,0,{map:en(57,65,(r)=>{r.fillStyle="#2f9e52",r.fillRect(0,0,57,65);for(let o of[14,42])se(r,"18650",o,26,5,"#fff"),se(r,"3.7V",o,34,5,"#fff")},10)}));B(i,Yt(9.12,0.8,40),nt(15263976,0.5),0,32.6,0),B(i,Yt(3,1.6),le,0,33.6,0),i.rotation.z=-n*Nt/2,i.position.set(0,11.4,e),t.add(i);for(let[r,o]of[["+",n*25],["-",-n*25]]){let a=Rd(t,12,12,20.6,(l)=>{l.fillStyle=r=="+"?"#d42b3a":"#15151a",l.beginPath(),l.arc(6,6,5.4,0,7),l.fill(),se(l,r,6,6.3,9,"#fff")});a.position.x=o,a.position.z=e}}});rr("fuse",-92,28,(t)=>{let e=(n,i,s,r)=>{B(t,Yt(n,i,32),s,r,7,0).rotation.z=Nt/2};e(6.4,13,nt(1776416,0.5),11),e(7.6,3,nt(2763312,0.5),3.5),e(7,1.6,nt(10134445,0.5),1),e(5.4,9,nt(1776416,0.5),-4),e(4.6,9,nt(2105382,0.5),-12),B(t,mt(6,0.6,3.6),le,-20,7,0),B(t,mt(4,0.6,6),le,-10,9,5.4)});var Bn={bm:["B-",-18.5,-7.4],mid:["BM",-18.5,0],bp:["B+",-18.5,7.4],pm:["P-",18.5,-4.4],pp:["P+",18.5,4.4]};rr("bms",-76,-6,(t)=>{t.position.y=Fn+1.6,Ti(t,44,22,1195924,(e)=>{for(let n in Bn){let[i,s,r]=Bn[n];e.fillStyle="#c9ced4",e.fillRect(22+s-2.6,11+r-1.9,5.2,3.8),se(e,i,22+s+(s<0?5.6:-5.6),11+r,3,"#fff")}se(e,"HX-2S-JH20",22,19.4,2.6,"#cfe0ff")},1.6);for(let e of[-3,6])for(let n of[-6.4,1])B(t,mt(6,2.2,6,0.3),Rn,e,1.1,n),B(t,mt(1.4,0.8,5),le,e+3.6,0.5,n)});rr("switch",-46,56,(t)=>{B(t,mt(21,2,15,0.6),nt(1776416,0.5),0,13,0),B(t,mt(19,12,12.6,0.6),nt(2105382,0.6),0,6.5,0);let e=B(t,mt(16,4,10,1),nt(2894899,0.4),0,14.4,0);e.rotation.z=0.16,Rd(e,14,8,2.05,(n)=>{se(n,"I",3.4,4,5,"#fff"),se(n,"O",10.6,4,5,"#fff")});for(let n of[-10.5,10.5])B(t,mt(5,0.7,4),le,n+Math.sign(n)*1.6,5,0);B(t,mt(24,1.6,18,0.6),nt(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),0,11.6,0).name="lit"});zt("press",(t)=>{let e=nt(16762967,0.35,0,{emissive:16753183,emissiveIntensity:0.5}),n=B(t,Yt(3.4,8,24,0.1),e,0,4,0);B(t,Yt(1.5,12),e,0,13,0)});var ir={ip:["IN+",-9.3,6.6],im:["IN-",-9.3,-6.6],op:["OUT+",9.3,6.6],om:["OUT-",9.3,-6.6]};rr("buck",26,58,(t)=>{t.position.y=Fn+1.6,Ti(t,22.1,16.8,1018445,(n)=>{for(let i in ir){let[s,r,o]=ir[i],a=11.05+r,l=Math.sign(o);n.strokeStyle="#f2f5f2",n.lineWidth=0.22,n.strokeRect(a-1.25,8.4+(l>0?2.8:-7.85),2.5,5.05);for(let c of[4.06,6.6]){let h=8.4+l*c;if(n.fillStyle="#d6dade",l>0)n.fillRect(a-0.85,h-0.85,1.7,1.7);else n.beginPath(),n.arc(a,h,0.9,0,7),n.fill();n.fillStyle="#10141a",n.beginPath(),n.arc(a,h,0.5,0,7),n.fill()}se(n,s,a-Math.sign(r)*3.2,8.4+l*7.3,1.35,"#fff")}},1.4),B(t,mt(7.4,3.8,7.4,0.7),nt(9276038,0.5,0.3),3.6,1.9,-1.2);let e=B(t,new Un(6,4),nt(16777215,0.6,0,{transparent:!0,map:en(6,4,(n)=>se(n,"4R7",3,2.1,2.8,"#26262a"),40)}),3.6,3.83,-1.2);e.rotation.x=-Nt/2,e.castShadow=!1,B(t,mt(4.9,1.5,3.9,0.2),Rn,-3.4,0.75,0.4);for(let n of[-1.8,2.6])for(let i=0;i<4;i++)B(t,mt(0.45,0.3,1),le,-5.3+i*1.27,0.2,n);B(t,mt(4.4,1.6,2.3,0.2),Rn,-3.8,0.8,-3.5);for(let n of[-9.3,9.3]){B(t,mt(1.6,1.2,2),nt(12159578,0.5),n,0.6,0);for(let i of[-1.3,1.3])B(t,mt(1.6,1.25,0.6),Qe,n,0.6,i)}for(let n of[-5.6,-3,-0.4])$s(t,n,5.2)});var sr={gnd:["GND",17.4,-6.6],bat:["BAT",17.4,6.6]};rr("charge",-76,-56,(t)=>{t.position.y=Fn+1.6,Ti(t,39,18,1220698,(e)=>{for(let n in sr){let[i,s,r]=sr[n];e.fillStyle="#d6dade",e.beginPath(),e.arc(19.5+s,9+r,1.5,0,7),e.fill(),se(e,i,19.5+s-4.2,9+r,2.3,"#fff")}},1.6),B(t,mt(8,3.2,9,1.2),le,-17.4,1.6,0),B(t,mt(7,4,7,0.5),nt(10396070,0.5),-5,2,4.4),B(t,mt(5,1.5,4),Rn,-2,0.7,-4),B(t,mt(5,1.5,4),Rn,5,0.7,-4)});var Cd=[0,Fn,-6,Nt/2],Jr=na.map((t)=>_c(t,...Cd));zt("mbig",(t)=>t.add(ia(mc(),...Cd)));zt("mbcap",(t)=>t.add(ia(gc(),...Cd)));[["mbred","red",0],["mbblk","black",1]].forEach(([t,e,n])=>zt(t,(i)=>{let[s,r,o]=Jr[n],a=n?1:-1;B(i,new En(new Tn([[s,r+0.3,o],[s+a*4,r+1.6,o+1.5],[s+a*11,r-4,o+6],[s+a*16,Fn+2,o+16],[s+a*15,Fn+1.4,o+44]].map(nr),!1,"centripetal"),70,0.95,12),nt({red:14688300,black:2434348}[e],0.45));let l=new Tn([[s-a*1,r-0.4,o],[s,r+0.3,o],[s+a*1.4,r+1.1,o+0.5]].map(nr));B(i,new En(l,12,0.5,8),ad)}));zt("mbdot",(t)=>Jr.forEach(([e,n,i])=>{let s=B(t,new je(1.5,18,12),Qe,e,n+0.3,i);s.scale.y=0.6}));zt("mbglue",(t)=>Jr.forEach(([e,n,i],s)=>{B(t,new je(4.2,24,16),nt(16774876,0.25,0,{transparent:!0,opacity:0.5}),e+(s?0.8:-0.8),n+0.6,i+0.4).scale.set(0.85,0.55,0.8)}));zt("iron2",(t)=>{let e=new me;B(e,Yt(1.3,7,20,0.25),nt(13209434,0.35,0.8),0,3.5,0),B(e,Yt(2,16),le,0,15,0),B(e,Yt(3.4,3),nt(2763312,0.6),0,24,0),B(e,Yt(3,34),nt(4156415,0.5),0,42,0),e.scale.setScalar(0.7),t.add(e)});zt("plug",(t)=>{let e=new me;e.position.set(-97,Fn+3.2,-56),B(e,mt(7,2.6,8.4,1),le,-1.5,0,0),B(e,mt(7,6,11,1.6),nt(15921902,0.5),-8,0,0),B(e,new En(new Tn([[-9,0,-4],[-9,1,-14],[-6,0,-30],[6,-1,-52]].map(nr)),40,1.8,12),nt(15921902,0.5)),t.add(e)});zt("chled",(t)=>B(t,mt(2.4,1.2,1.6),nt(16724016,0.3,0,{emissive:16719904,emissiveIntensity:3}),-66,Fn+2.4,-50));var Mn=(t,e,n)=>{let i=st[t].children[0].position,[,s,r]=e[n];return[i.x+s,Fn+2,i.z+r]},kn=(t)=>{let e=st.switch.children[0];e.children[2].rotation.z=t?0.27:-0.27,e.children.find((n)=>n.name=="lit").visible=!!t},la=(t,e,n,i)=>{st.press.visible=t>e&&t<n+0.7,st.press.position.set(i?-40.5:-51.5,Fn+16+22*(1-Gt(t,e,n))+22*Gt(t,n+0.2,n+0.7),56)};var U=Fn,ln=(t)=>t.map((e)=>"w_"+e),zd=(t,e,n)=>{let[i,s,r]=Mn(t,e,n);return[i,s+0.4,r]},hi={},n0=(t,e,n)=>{let i=B(t,new je(n,16,12),Qe,...e);return i.scale.y=0.8,i},we=(t,e,n,i,s,r,o={})=>{hi[t]={id:t,col:e,from:s,to:r,...o},zt("w_"+t,(a)=>{let l=hi[t].c=new Tn(i.map(nr),!1,"centripetal",0.5),c=[i[0],i.at(-1)];if(o.board)c.reverse();B(a,new En(l,Math.max(60,Math.round(l.getLength())),n?0.95:0.62,10),nt(xs[e],0.45));for(let h of c)n0(a,h,n?1.2:1);o.more?.(a)})},Rc=(t,e=8)=>{let[n,i]=an(t),s=Ut(n),r=At(i);return[[s,e,r+2],[s,0.4,r],[s,-2.5,r]]};we("mid","white",0,[[-189.8,U+10,-26],[-196,U+6,-16],[-172,U+2,4],[-120,U+2,4],[-104,U+4,-4],Mn("bms",Bn,"mid")],"gold contact outside","BM");we("hp","red",1,[[-111,U+8,-34],[-106,U+6,-26],[-112,U+2,-8],[-122,U+2,12],[-122,U+6,26],[-113,U+7,28]],"red wire of the holder","fuse, end tab");we("fb","red",1,[[-102,U+9.4,34],[-102,U+9,42],[-74,U+3,42],[-70,U+3,18],[-86,U+6,10],Mn("bms",Bn,"bp")],"fuse, side tab","B+");we("hm","black",1,[[-111,U+8,-38],[-104,U+7,-38],[-100,U+4,-24],Mn("bms",Bn,"bm")],"black wire of the holder","B-");we("ps","red",1,[Mn("bms",Bn,"pp"),[-50,U+6,2],[-48,U+2,22],[-66,U+2,40],[-68,U+5,54],[-59,U+5,56]],"P+","switch, first tab");we("cb","red",1,[Mn("charge",sr,"bat"),[-50,U+6,-46],[-46,U+4,-14],[-50,U+6,0],Mn("bms",Bn,"pp")],"BAT","P+");we("cg","black",1,[Mn("charge",sr,"gnd"),[-46,U+6,-60],[-42,U+4,-34],[-48,U+6,-12],Mn("bms",Bn,"pm")],"GND, beside BAT","P-");we("Lsb","red",1,[[-33,U+5,56],[-26,U+6,55],[-23,U+7,40],[-24,4,24],...Rc("D3")],"switch, second tab","D3",{board:1});we("Lpg","black",1,[Mn("bms",Bn,"pm"),[-50,U+7,-4],[-46,U+4,16],[-38,U+7,30],[-28,2,29],...Rc("B3",5)],"P-","B3",{board:1});we("Lip","red",1,[Mn("buck",ir,"ip"),[8,U+6,64],[-6,U+9,50],[-16,3,30],...Rc("D5")],"5V module IN+","D5",{board:1});we("Lim","black",1,[Mn("buck",ir,"im"),[8,U+5,48],[-4,U+7,38],[-16,2,29],...Rc("B5",5)],"5V module IN-","B5",{board:1});var no=Mn("buck",ir,"op"),[$i,,bs]=kg;we("Lop","red",0,[no,[42,U+5,70],[32,U+1.6,78],[4,U+1.6,78],[-16,U+1.6,68],[-28,U+1.4,42],[-42,U+1.4,22],[-47,U+1.4,-4],[-45,U+0.9,-16],[$i,U+1.1,bs],[$i,-5,bs]],"5V module OUT+","pin V5",{more:(t)=>B(t,mt(2.5,14,2.5,0.15),nt(7829388,0.5),$i,1.5,bs)});var ys=9,In=U+1.6,ti=92,i0=nt(4473935,0.5),Gd=nt(14258778,0.35,0.8),s0=nt(7039872,0.55),Ji=(t,e,n,i,s)=>{let r=B(t,Yt(e,i-n,14),s,(n+i)/2,0,0);return r.rotation.z=Nt/2,r},r0=(t)=>{B(t,mt(14,2.5,2.5,0.15),i0,-32,0,0),B(t,mt(0.1,1.7,1.7),tn,-39.02,0,0),B(t,mt(0.12,1,1),nt(328967,0.9),-39.04,0,0),B(t,mt(3.4,0.1,1.1),tn,-30.5,1.24,0),Ji(t,0.62,-25,-5,nt(xs.red,0.45))},Ki=(t,e)=>{let n=new me;return n.position.set(ys,In,ti),e(n),t.add(n),n},o0=[no,[42,U+5,68.5],[47,In+0.6,80],[40,In,91.4],[31,In,ti],[22,In,ti],[14,In,ti]];we("Lfree","red",1,o0,"5V module OUT+","the 5V plug",{more:(t)=>{t.children[2].scale.setScalar(0.01),Ki(t,(e)=>{r0(e),Ji(e,1.45,-8,8,s0)})}});we("PA","red",1,o0,"5V module OUT+","its free end",{more:(t)=>{t.children[2].scale.setScalar(0.01),Ki(t,(e)=>Ji(e,0.5,-4,5,Gd))}});zt("pIns",(t)=>{Ki(t,(e)=>Ji(e,0.95,-4,5,nt(xs.red,0.45))),Ki(t,(e)=>Ji(e,0.62,-5,3,nt(xs.red,0.45)))});zt("pJ",(t)=>Ki(t,(e)=>{r0(e),Ji(e,0.34,-5,3,Gd)}));zt("pOff",(t)=>Ki(t,(e)=>{Ji(e,0.62,3,12,nt(xs.red,0.45)),B(e,mt(8,2.5,2.5,0.15),i0,16,0,0),Ji(e,0.32,20,26,tn)}));zt("pTw",(t)=>Ki(t,(e)=>{for(let n of[0,1])B(e,new En(new Tn(Array.from({length:40},(i,s)=>new P(-4.5+s*0.23,Math.sin(s*0.55+n*Nt)*0.5,Math.cos(s*0.55+n*Nt)*0.5))),90,0.3,8),Gd)}));zt("pSol",(t)=>Ki(t,(e)=>{B(e,new je(1.1,20,14),Qe).scale.set(4,0.95,0.95)}));zt("pSl",(t)=>Ki(t,(e)=>Ji(e,1.9,-8,8,s0)));zt("snip",(t)=>{let e=new me;for(let n of[-1,1]){let i=new me;B(i,mt(2,3,14,0.4),le,0,0,5),B(i,mt(4,5,34,1.6),nt(14688300,0.5),n*1.5,0,28),e.add(i)}e.scale.setScalar(0.6),t.add(e)});var Hd=-44,a0=54,ma=Hd-22.86,ga=a0-12.7;zt("espT",(t)=>{let e=ta();e.position.set(Hd,0,a0),t.add(e);let n=B(t,new ds(2.3,0.4,10,32),new Hi({color:16762967}),ma,-5,ga);n.rotation.x=Nt/2,n.castShadow=!1});zt("ghost",(t)=>{let e=nt(16762967,0.4,0,{transparent:!0,opacity:0.7});B(t,mt(2.5,14,2.5,0.15),e,ma,-7,ga),B(t,Yt(0.62,5),e,ma,-16.5,ga)});var wc=["holder","fuse","bms","switch","buck","charge"],pa=["mid","hp","fb","hm","ps","cb","cg"],Nd=["Lsb","Lpg","Lip","Lim"];zt("glass",(t)=>{let e=new me;e.position.set(-88,U+7,28),e.rotation.z=Nt/2,B(e,Yt(2.4,14),nt(14676991,0.1,0,{transparent:!0,opacity:0.45}));for(let n of[-8,8])B(e,Yt(2.6,4),le,0,n,0);B(e,Yt(0.25,13,8),le),t.add(e)});var ZS=(t,e)=>{let n=Gt(t,e,e+1),i=Gt(t,e+0.8,e+1.8);st.glass.visible=i<0.99,st.glass.children[0].position.x=-88+46*(1-n),st.fuse.children[0].children[0].position.x=11+58*(1-i)},fa=(t,e,n)=>t.children.forEach((i,s)=>{let r=Math.floor(s/3);i.position.y=(s%3?20.6:11.4)+44*(1-Gt(e,n+r*0.9,n+0.9+r*0.9))}),eo=([t,e,n])=>[t,13-e,-n],io=(t)=>{t.rotation.x=Nt,t.position.y=13},Tc={holder:[-48,-74],bms:[30,-78],fuse:[16,-104],switch:[74,-70],buck:[62,-34]},Vd=(t,e,[n,i])=>{let s=st[e].children[0].clone();return s.position.x=n,s.position.z=i,s.name=e,t.add(s),s},Ud;zt("uset",(t)=>{io(t);for(let e in Tc){let n=Vd(t,e,Tc[e]);if(e=="switch")Ud=n}});zt("ucells",(t)=>{io(t),Vd(t,"cells",Tc.holder)});zt("upress",(t)=>{io(t);let e=st.press.clone();e.visible=!0,e.position.set(68.5,U+16,-70),t.add(e)});var Wd=(t)=>{Ud.children[2].rotation.z=t?0.27:-0.27,Ud.children.find((e)=>e.name=="lit").visible=!!t},Oe=(t,e,n,i,s)=>we(t,e,n,i.map(eo),"","",s),Cc=(t,e=5)=>{let[n,i]=an(t);return[[Ut(n),e,-At(i)-3],[Ut(n),12.6,-At(i)],[Ut(n),15.5,-At(i)]]};Oe("Umid","white",0,[[-87.8,U+10,-64],[-92,U+5,-56],[-80,U+2,-46],[-20,U+2,-46],[0,U+4,-62],[11.5,U+2,-78]]);Oe("Uhp","red",1,[[-9,U+8,-72],[-4,U+9,-80],[-12,U+6,-96],[-5,U+7,-104]]);Oe("Uhm","black",1,[[-9,U+8,-76],[0,U+7,-82],[11.5,U+2,-85.4]]);Oe("Ufb","red",1,[[6,U+9.4,-98],[4,U+12,-90],[4,U+12,-76],[11.5,U+2,-70.6]]);Oe("Ups","red",1,[[48.5,U+2,-73.6],[54,U+6,-72],[61,U+5,-70]]);Oe("Usb","red",1,[[87,U+5,-70],[94,U+4,-62],[84,U+2,-53],[50,U+2,-51],[10,U+2,-44],[-16,U+6,-34],...Cc("D3")],{board:1});Oe("Upg","black",1,[[48.5,U+2,-82.4],[55,U+8,-84],[54,U+8,-64],[20,U+6,-57],[-20,U+6,-42],...Cc("B3",4)],{board:1});Oe("Uip","red",1,[[52.7,U+2,-27.4],[44,U+5,-28],[20,U+4,-26],[-8,U+6,-20],...Cc("D5")],{board:1});Oe("Uim","black",1,[[52.7,U+2,-40.6],[44,U+4,-40],[14,U+3,-36],[-10,U+6,-29],...Cc("B5",4)],{board:1});Oe("Uplug","red",0,[[71.3,U+2,-27.4],[80,U+5,-26],[98,U+3,-20],[106,U+3,-8],[98,U+2.5,-4]],{more:(t)=>{B(t,mt(14,2.5,2.5,0.15),nt(3881798,0.5),91,13-U-2.5,4),B(t,mt(0.4,1,1),tn,83.95,13-U-2.5,4)}});Oe("Uv5","red",0,[[71.3,U+2,-27.4],[84,U+4,-20],[84,U+2,14],[52,U+2,34],[0,U+3,38],[-34,U+14,34],[$i-1,21,26],[$i,23.5,-bs],[$i,18,-bs]],{more:(t)=>B(t,mt(2.5,14,2.5,0.15),nt(7829388,0.5),$i,1.5,bs)});var $S=["Umid","Uhp","Uhm","Ufb","Ups","Usb","Upg","Uip","Uim"],Xd=["uset",...ln($S)],qd=[204,200,-42,8],Yd={cap:[80,14,-13],good:[80,14,-26]},xa={pg:eo([48.5,U+2.4,-82.4]),sb:eo([88.6,U+5.4,-70]),plug:eo([83.7,U+2.5,-4])},Zd=[["Batteries",-48,13-U-22,74],["Switch",74,13-U-20,84],["5V module",62,13-U,19]],$d=5.2,Pc=(t)=>{fa(st.ucells.children[0],t,0.3),st.upress.visible=t>2.3&&t<3.9,st.upress.children[0].position.y=U+16+22*(1-Gt(t,2.3,3.1))+22*Gt(t,3.3,3.9),Wd(t>3.1)},l0=()=>Wd(!1),Ic=104,_a=[-16,-48,48,16],Jd=["Front left","Front right","Rear left","Rear right"],c0=(t,e)=>zt(t,(n)=>{if(e)io(n);for(let i of _a)for(let s of[mc(),gc()])n.add(ia(s,Ic,U,e?-i:i,0))});c0("motL",0);c0("motU",1);_s.motors.forEach((t,e)=>{let n=e>>1,i=e&1,s=an(t.to)[1],r=Ut(an(t.to)[0]),o=At(s),a=s>9?o+0.35:o-0.25;for(let l of[0,1]){let c=_c(na[i],Ic,U,l?-_a[n]:_a[n],0);if(l)c=eo(c);let h=l?13-U-14:U+2,d=(c[2]+o)/2;we((l?"U":"L")+t.id,t.col,1,[c,[c[0]-8,c[1]+(l?-0.8:0.8),c[2]],[64,h,d+(c[2]-o)*0.22],[50,l?1:U+3,o+(c[2]-o)*0.16],[Ii/2+5,-3.4,o*1.04],[Ii/2-1.7,-2.9,a],[r,-2.8,o]],Jd[n]+" motor",t.to,{board:1,more:(u)=>{u.children[1].scale.set(1,0.7,0.8),n0(u,[Ii/2-1.9,-2.5,a],1.5).scale.set(1.15,0.7,0.8)}})}});var JS=Jd.map((t,e)=>[t,Ic+8,26,_a[e]]),KS=Jd.map((t,e)=>[t,Ic+8,-13,_a[e]]),Yg=_s.motors.map((t)=>({...t,id:"U"+t.id})),jS=_s.motors.map((t)=>"L"+t.id),xe=U+2.9,Dc=[["w1",-46,16777215],["w2",-30,16777215],["yl",-10,16757760],["yr",8,16757760],["r1",30,16722474],["r2",46,16722474]],QS=[..."ARBHG"];for(let[t,e,n]of Dc){aa("c"+t,-e,xe,n);for(let i of QS)st["c"+t+i].rotation.y=Nt}aa("cbat",62,xe,16722474);var h0=(t)=>[-t[0],t[1],-t[2]],Lc=Object.fromEntries(Dc.map((t)=>[t[0],t[1]])),Ss=(t)=>h0(ra(-Lc[t],xe)),ui=(t)=>h0(oa(-Lc[t],xe)),Ec=xe+3.4,va=(t)=>{let[e,n]=an(t),i=Ut(e),s=At(n);return[[i,2,s-13],[i,6,s-3],[i,0.4,s],[i,-2.4,s],[i,-2.8,At(n-1)]]},Nc=(t,e)=>[t,[t[0]+(e[0]-t[0])*0.2,Ec,t[2]-2],[t[0]+(e[0]-t[0])*0.8,Ec,e[2]-2],e],u0=Mn("buck",ir,"om"),d0=[no[0],no[1],62.1];we("Lws2","white",0,Nc(ui("w1"),ui("w2")),"short leg, white 1","short leg, white 2");we("Lws","white",0,[ui("w2"),[ui("w2")[0]+1.5,xe+1,-47],[-31,U+6,-38],...va("R1")],"short legs of the white lights","R1",{board:1});we("Lwr","red",0,[Ss("w1"),[-41,xe+1,-34],[-31,xe+1,-34],Ss("w2")],"resistor, white 1","resistor, white 2");we("Lw5","red",0,[Ss("w2"),[-22,U+1.6,-33],[0,U+1.4,-33],[40,U+1.4,-32],[49,U+1.4,-20],[50,U+1.4,24],[47,U+3,52],d0],"resistors of the white lights","OUT+");we("Lg3","black",0,Nc(ui("r2"),ui("r1")),"short leg, red 2","short leg, red 1");we("Lg2","black",0,Nc(ui("r1"),ui("yr")),"short leg, red 1","short leg, right yellow");we("Lg1","black",0,Nc(ui("yr"),ui("yl")),"short leg, right yellow","short leg, left yellow");we("Llg","black",0,[ui("yl"),[-15,xe+1,-48],[-21,U+5,-41],...va("R2")],"short legs of red and yellow","R2",{board:1});we("Lol","orange",0,[Ss("yl"),[-11,U+4,-35],...va("R3")],"left yellow, resistor","R3",{board:1});we("Lor","blue",0,[Ss("yr"),[2,U+4,-35],[-10,U+7,-33],...va("R4")],"right yellow, resistor","R4",{board:1});we("Lrr","yellow",0,[Ss("r2"),[47,xe+1,-34],[35,xe+1,-34],Ss("r1")],"resistor, red 2","resistor, red 1");we("Lrs","yellow",0,[Ss("r1"),[26,U+4,-34],[4,U+5,-31],[-9,U+9,-29],...va("R5")],"resistors of the red lights","R5",{board:1});we("Lb1","red",0,[ra(62,xe),[56,xe+1,34],[48,xe+2,42],[43,xe+1,56],d0],"battery light, resistor","OUT+");we("Lb2","black",0,[oa(62,xe),[62,xe+1.4,50],[50,xe-0.6,48],u0],"battery light, short leg","OUT-");var Pd=["Lwr","Lw5","Lws2","Lws","Lol","Lor","Lrr","Lrs","Lg3","Lg2","Lg1","Llg","Lb1","Lb2"],Zg=[...Dc.map((t)=>t[0]),"bat"].flatMap((t)=>[..."ARBH"].map((e)=>"c"+t+e)),$g=[["2 white",-38],["2 yellow",-1],["2 red",38]].map(([t,e])=>[t,e,U+4,-92]),f0=[];for(let[t,e,n]of[...Dc,["bat",92,16722474]]){aa("v"+t,e,xe,n);for(let i of"ARBH")io(st["v"+t+i]),f0.push("v"+t+i)}zt("ubuck",(t)=>{io(t),Vd(t,"buck",Tc.buck)});var ji=(t)=>ra(t=="bat"?92:Lc[t],xe),di=(t)=>oa(t=="bat"?92:Lc[t],xe),Uc=(t,e)=>[t,[t[0]+(e[0]-t[0])*0.2,Ec,t[2]+2],[t[0]+(e[0]-t[0])*0.8,Ec,e[2]+2],e],ya=(t)=>{let[e,n]=an(t),i=Ut(e),s=-At(n),r=-At(n-1);return[[i,1,s+9],[i,7,s+2],[i,12.6,s],[i,15.6,s-0.2],[i,16.1,s-1.3],[i,15.6,r]]},p0=[71.3,U+2,-27.4],tM=[71.3,U+2,-40.6];Oe("Vws2","white",0,Uc(di("w1"),di("w2")));Oe("Vws","white",0,[di("w2"),[-28.6,xe+1,45],...ya("R1")],{board:1});Oe("Vwr","red",0,[ji("w1"),[-46,xe+1,34],[-36,xe+1,34],ji("w2")]);Oe("Vw5","red",0,[ji("w2"),[-28,U+1.6,33],[0,U+1.4,32],[56,U+1.4,32],[78,U+1.6,20],[81,U+3,-14],p0]);Oe("Vg3","black",0,Uc(di("r2"),di("r1")));Oe("Vg2","black",0,Uc(di("r1"),di("yr")));Oe("Vg1","black",0,Uc(di("yr"),di("yl")));Oe("Vlg","black",0,[di("yl"),[-15,xe+5,47],[-23,U+7,37],...ya("R2")],{board:1});Oe("Vol","orange",0,[ji("yl"),[-17,U+4,34],...ya("R3")],{board:1});Oe("Vor","blue",0,[ji("yr"),[-1,U+4,34],[-13,U+7,32],...ya("R4")],{board:1});Oe("Vrr","yellow",0,[ji("r2"),[41,xe+1,34],[29,xe+1,34],ji("r1")]);Oe("Vrs","yellow",0,[ji("r1"),[22,U+4,34],[0,U+6,30],[-12,U+9,29],...ya("R5")],{board:1});Oe("Vb1","red",0,[ji("bat"),[89,xe+1,26],[84,xe+1,-8],p0]);Oe("Vb2","black",0,[di("bat"),[99,xe+1,44],[101,xe+1,-10],[90,xe+1,-38],tM]);var eM=["Vws2","Vws","Vwr","Vw5","Vg3","Vg2","Vg1","Vlg","Vol","Vor","Vrr","Vrs","Vb1","Vb2"],Od=[Ut(2),-4,At(17)],Fd=[Ut(15),-4,At(7)];zt("inEsp",(t)=>{let e=new Hi({color:13616383});for(let n=1;n<15;n++){let i=B(t,new je(0.6,12,8),e,...[0,1,2].map((s)=>Od[s]+(Fd[s]-Od[s])*n/15-(s==1?2:0)));i.castShadow=!1}});for(let[t,e]of[["dotP",16765803],["dotG",12035839]])zt(t,(n)=>{for(let i=0;i<3;i++){let s=new me;for(let[r,o]of[[2.9,0.4],[1.3,1]]){let a=B(s,new je(r,20,14),new Hi({color:e,transparent:!0,opacity:o,depthTest:!1}));a.renderOrder=9+o,a.castShadow=a.receiveShadow=!1}n.add(s)}});var Bd=[16777215,16777215,16722474,16722474,16757760,16757760,16722474],ar=(t)=>-45+t*15;Bd.forEach((t,e)=>aa("p"+e,ar(e),xe,t));var Jg=2.6,Sc=()=>{st.iron2.visible=!1},Mc=(t,e)=>{let n=24*(1-Gt(e,0,0.28))+24*Gt(e,0.78,1),i=st.iron2.children[0];if(st.iron2.visible=e>0&&e<1,!st.iron2.visible)return!1;return i.position.set(t[0]+n*0.5,t[1]+0.6+n,t[2]+n*0.3),Ks(i,-0.5,-1,-0.3),!0},Kr=(t,{t0:e=0,cap:n=[-110,U,70],also:i,also0:s,step:r=Jg,title:o}={})=>({play:{d:e+t.length*r+0.5,f:(a)=>{let l=!1;if(s?.(a),t.forEach((c,h)=>{let d=e+h*r,u=r/Jg,g=st["w_"+c],[x,w,m]=g.children,_=hi[c].board?m:w,p=hi[c].board?w:m,v=x.geometry.index.count;g.visible=a>d,x.geometry.setDrawRange(0,Math.floor(v*Gt(a,d+0.4*u,d+1.5*u)/60)*60),_.visible=a>d+0.4*u,p.visible=a>d+1.9*u;for(let[M,E,T]of[[_,d],[p,d+1.6*u,hi[c].board]])if(!T&&a>E&&a<E+0.9*u)l=Mc(M.position.toArray(),(a-E)/(0.9*u))||l}),!l)Sc();i?.(a)}},say:(a)=>{if(a<e)return o?[[o,...n]]:[];let l=Math.min(t.length-1,Math.floor((a-e)/r)),c=hi[t[l]];return a>=e+t.length*r+0.3?[]:[[`${t.length>1?`${l+1} of ${t.length}: `:""}${c.from} to ${c.to}`,...n]]}}),Ms=(t,e,n,i=16)=>[t,e,i,n],Zi=Ms("Battery holder",-150,-36,U+8),ca=Ms("Fuse, 5A",-92,54,U),ha=Ms("Blue board",-72,11,U),or=Ms("Switch",-46,72,0),xc=Ms("Charging board",-76,-40,U),ua=Ms("5V module",26,79,U),Kg=(t,e)=>()=>[{p:t[0],w:t[1],q:t[2],c:t[3]},{p:e[0],w:e[1],q:e[2]}];zt("pulse",(t)=>{for(let[e,n,i]of[[8,16758062,0.4],[3.6,16773304,1]]){let s=B(t,new je(e,24,16),new Hi({color:n,transparent:!0,opacity:i,depthTest:!1}));s.renderOrder=9+i,s.castShadow=s.receiveShadow=!1}});var Id=[["hp",0,"1. Out of the batteries, on the red wire"],["fb",0,"2. Through the 5A fuse"],["ps",0,"3. Through the blue protection board"],["Lsb",0,"4. Through the switch, to row D of your board"],["Lip",1,"5. From row D to the 5V module"],["Lop",0,"6. As 5 volts to the ESP32"]],jr=1.9,vs=3.4;zt("cap2",(t)=>{let e=ea();e.rotation.x=-Nt/2,e.position.set(66,U+4.2,70),t.add(e)});var jg=(t)=>[...t,...wc,"cells",...ln([...pa,...Nd])],nM=[["holder","cells"],["fuse"],["bms"],["switch"],["charge"],["buck"]],iM=[350,190,-2,-26],Oc={gold:[-115.4,U+12,-46],spring:[-118,U+14,-26],mid:[-190.4,U+11,-26]},y2=[-58.1,U+5.5,56],sM=[-33.9,U+5.5,56],lr=(t)=>zd("bms",Bn,t),rM=(t,e)=>(n)=>{let[i,,s,,]=t[Math.max(0,Math.min(t.length-1,Math.floor((n-e)/On)))];return[{p:i[0],w:26,q:"Red tip: "+i[1],c:"rd"},{p:s[0],w:26,q:"Black tip: "+s[1]}]},vc=(t,e,n={})=>({hide:1,on:[...e,"dmm"],far:1,view:[206,182,-12,-112],lab:[],zoom:rM(t,n.lead||bn),...Xi(t.map((i)=>[i[0][0],i[2][0],i[4],i[5],ln(i[6]||[]),i[7],i[8]]),{plain:1,cap:[-66,U,-80],good:[-66,U,-92],...n})}),oM=[Oc.gold,"gold contact"],aM=[Oc.spring,"spring"],lM=[Oc.mid,"gold contact, other end"],Ue=Object.fromEntries(Object.keys(Bn).map((t)=>[t,[lr(t),Bn[t][0]]]));var Ac=[sM,"second tab"],kd=[zd("charge",sr,"bat"),"BAT"],cM=[zd("charge",sr,"gnd"),"GND"],Qr="00.0 to 03.0",yc="only a 1, or above 50",to=[[oM,"holder, end with the red wire",Ue.bp,"blue board","00.6",!0,["hp","fb"],"Holder plus to B+, through the fuse",Qr],[aM,"holder, same end",Ue.bm,"blue board","00.4",!0,["hm"],"Holder minus to B-",Qr],[lM,"holder, outside, at the end without wires",Ue.mid,"blue board","00.5",!0,["mid"],"White wire to BM",Qr],[Ue.pp,"blue board",Ac,"switch, the tab for the cable to D3","00.5",!0,["ps"],"P+ through the switch, I pressed",Qr],[Ue.pp,"blue board",Ac,"switch, the tab for the cable to D3","1",!1,[],"The same, O pressed","only a 1"],[kd,"charging board",Ue.pp,"blue board","00.4",!0,["cb"],"BAT to P+",Qr],[cM,"charging board, beside BAT",Ue.pm,"blue board","00.4",!0,["cg"],"GND to P-",Qr],[Ue.bp,"blue board",Ue.bm,"blue board","1",!1,[],"B+ and B-, not connected",yc],[Ue.mid,"blue board",Ue.bm,"blue board","1",!1,[],"BM and B-, not connected",yc],[Ue.bp,"blue board",Ue.mid,"blue board","1",!1,[],"B+ and BM, not connected",yc],[Ue.pp,"blue board",Ue.pm,"blue board","1",!1,[],"P+ and P-, not connected",yc]],Qg="3.0 to 4.2 V",Dd="6.4 to 8.4 V",da=[[Ue.mid,"blue board",Ue.bm,"blue board","3.80",!0,[],"Battery 1: BM and B-",Qg],[Ue.bp,"blue board",Ue.mid,"blue board","3.80",!0,[],"Battery 2: B+ and BM",Qg],[Ue.bp,"blue board",Ue.bm,"blue board","7.60",!0,[],"Both together: B+ and B-",Dd],[Ue.pp,"blue board",Ue.pm,"blue board","7.60",!0,[],"After the blue board: P+ and P-",Dd],[Ac,"switch, the tab for the cable to D3",Ue.pm,"blue board","7.60",!0,[],"After the switch, I pressed",Dd],[Ac,"switch, the tab for the cable to D3",Ue.pm,"blue board","0.00",!0,[],"After the switch, O pressed","close to 0"]],bc=[...wc.filter((t)=>t!="buck"),...ln(pa)],t0=3.4,Ld=(t,e)=>Math.floor((t-e)/On),e0=(t)=>`<b>Batteries out</b>, then test this wire again. ${t} Is the wire good? Then a battery does not touch its contacts: push it down and turn it a little.<a class="fx" href="battery/#check-alone-1">Show me: test one battery alone</a>`,hM=(t,e)=>[[t,"g","ok"],["A minus in front","r","bad","First check your tips: red on the first name, black on the second. Are they right? Then a battery is the wrong way around. Take <b>both batteries out</b> now. The flat end goes to the spring."],["Something else","r","bad",e]];kn(!1);Wd(!1);var m0=Object.keys(hi).map((t)=>"w_"+t);function g0({b10:t,grow:e}){let n={};n.all={on:[...jg(t),"esp","drv","w_Lop","motL",...ln(jS),...Zg,...ln(Pd),"pulse"],far:1,view:iM,get lab(){return innerWidth<901?[["Batteries",-160,U+20,-70],["Fuse",-100,U,54],or,ua,["Lights",0,U+4,-98],["Motors",112,U+30,-80]]:[Zi,ca,ha,or,xc,ua,Ms("Your board",16,34,0),...JS,...$g,["Battery light",62,U+4,84]]},play:{d:vs+Id.length*jr+0.4,f:(p)=>{nM.forEach((T,f)=>T.forEach((S)=>gn(st[S],46*(1-Gt(p,f*0.35,f*0.35+0.8)))));let v=Math.floor((p-vs)/jr),M=Gt(p-vs-v*jr,0.1,jr-0.15),E=Id[v];if(st.pulse.visible=!!E&&p>vs,E){let T=hi[E[0]].c.getPointAt(E[1]?1-M:M);st.pulse.position.set(T.x,T.y+1.4,T.z)}kn(p>vs+2.6*jr)}},say:(p)=>{let v=Id[Math.floor((p-vs)/jr)];return[[v&&p>vs?v[2]:p<vs?"All parts of your car":"This is the way of the power",-40,U,96]]}},n.holder={on:["holder","bms","w_mid","iron2"],far:1,view:[176,134,-26,-124],lab:[Zi,ha],zoom:Kg([Oc.mid,34,"Gold contact"],[lr("mid"),20,"BM"]),...Kr(["mid"],{step:4,cap:[-168,U,24]})},n.fuse={on:["holder","bms","fuse","glass",...ln(["mid","hp","fb"]),"iron2"],far:1,view:[176,146,-16,-118],lab:[Zi,ha],zoom:(p)=>p<2.8?[{p:[-82,U+7,28],w:74,q:"The glass fuse goes in, then the cap"}]:[{p:[-112,U+7,28],w:26,q:"End tab"},{p:[-102,U+9,34],w:26,q:"Side tab"}],...Kr(["hp","fb"],{t0:2.8,title:"5A fuse in, cap on, turn it closed",cap:[-168,U,24],also0:(p)=>ZS(p,0.4)})},n.bms={on:["holder","bms","fuse",...ln(["mid","hp","fb","hm"]),"iron2"],far:1,view:[176,146,-16,-118],lab:[Zi,ca],zoom:(p)=>[{p:[lr("mid")[0]+6,lr("mid")[1],lr("mid")[2]+1],w:50,q:"B- black, BM white, B+ red"}],...Kr(["hm"],{step:4,cap:[-168,U,24]})},n.switch={on:["holder","cells","bms","fuse","switch","press",...ln(["mid","hp","fb","hm","ps"]),"iron2"].filter((p)=>p!="cells"),far:1,view:[184,164,-8,-106],lab:[Zi,ca,ha,or],zoom:()=>[{p:[-46,U+12,56],w:44,q:"I = ON, O = OFF"}],...Kr(["ps"],{step:3,cap:[-168,U,24],also:(p)=>{if(la(p,3.4,4.2),p>5.2)la(p,5.4,6.2,1);kn(p>4.2&&p<6.2)}})},n.switch.play.d=7.2;let i=n.switch.say;n.switch.say=(p)=>p<3.2?i(p):[[p<5.3?"Press I: ON":"Press O: OFF. Leave it like this",-168,U,24]],n.charge={on:["holder","bms","fuse","switch","charge",...ln(pa),"iron2"],far:1,view:[184,172,-14,-106],lab:[Zi,ca,or,xc],zoom:Kg([[kd[0][0]-2,kd[0][1],-56],26,"End without USB"],[[lr("pp")[0]-2,lr("pp")[1],-6],26,"P- and P+"]),...Kr(["cb","cg"],{cap:[-168,U,24]})},n.charge.play.f=((p)=>(v)=>{kn(!1),p(v)})(n.charge.play.f);let s={before:(p)=>kn(Ld(p,bn)==3)},r={to:Wi,from:gs,lead:t0,before:(p)=>{fa(st.cells.children[0],p,0.8),kn(Ld(p,t0)==4)}};n.testOhm={...vc([to[0],to[1],to[3],to[7]],bc,{before:(p)=>kn(Ld(p,bn)==2)}),hide:0},n.testVolt={...vc([da[0],da[2],da[3]],[...bc,"cells"],{...r,before:(p)=>{fa(st.cells.children[0],p,0.8),kn(!1)}}),hide:0},n.cables={on:[...t,...wc,...ln([...pa,...Nd]),"iron"],far:1,view:[262,196,-14,-74],lab:[Zi,ca,ha,xc,Ms("Switch",-46,74,0),ua],zoom:()=>[{p:[-21.6,0,17],w:30,q:"Red in row D, black in row B",marks:[["D3",-1,Ut(3),0,At(4)],["B3",-1,Ut(3),0,At(2)],["D5",1,Ut(5),0,At(4)],["B5",1,Ut(5),0,At(2)]]}],...e(_s.power.map((p)=>({...p,id:"L"+p.id})),2.8,[-60,U,92])};let o=[[3,"1. Cut a jumper wire. Keep the half with the hole"],[5.4,"2. Take off 5 mm of plastic at both ends"],[7.6,"3. Push heat shrink on the red cable first"],[9.8,"4. Twist the 2 metal ends together"],[12,"5. Solder them"],[14.4,"6. Heat shrink over the joint, then warm it"],[99,"7. Later, in step 33: from below, on pin V5"]];n.cables.play.f=((p)=>(v)=>{kn(!1),p(v)})(n.cables.play.f),n.plug={on:[...t,"buck",...ln(["Lip","Lim","PA"]),"pIns","pJ","pOff","pTw","pSol","pSl","snip","espT","ghost","iron2"],far:1,view:[176,186,40,-22],lab:[["5V module",24,U,78],["OUT+",53,U+2,62],["OUT- stays empty",60,U+2,50],["ESP32, still out of the board",Hd,U,76]],say:(p)=>[[o.find((v)=>p<v[0])[1],-12,U,108]],zoom:(p)=>p<3?[{p:[-24,In,ti],w:76,q:"Socket with a hole: keep. Pin: not needed"}]:p<5.4?[{p:[-4,In,ti],w:52,q:"5 mm of bare metal on both"}]:p<7.6?[{p:[20,In,ti],w:46,q:"Heat shrink goes on first"}]:p<12?[{p:[ys,In,ti],w:32,q:p<9.8?"Twist them":"Solder them"}]:p<14.4?[{p:[14,In,ti],w:42,q:"No bare metal may be visible"}]:[{p:[ma+7,9,ga+2],w:46,q:"First pin at the USB end",dir:[-0.9,0.3,-0.8],marks:[["V5",-0.4,ma,17,ga]]}],play:{d:18.5,f:(p)=>{let v=(O)=>st[O].children[0],M=ys-30*(1-Gt(p,7.8,9.2));v("pJ").position.x=M;let E=st.snip.children[0],T=0.24*(1-Gt(p,1.5,1.7));st.snip.visible=p>0.4&&p<2.3,E.position.set(ys-27,In,ti+3+34*(1-Gt(p,0.5,1.3))+34*Gt(p,1.8,2.3)),E.children[0].rotation.y=-T,E.children[1].rotation.y=T,st.pOff.visible=p<3,v("pOff").position.set(ys-30+10*Gt(p,1.7,2.8),In,ti+12*Gt(p,1.7,2.8));let f=Gt(p,3.4,4.8),[S,C]=st.pIns.children;st.pIns.visible=p<4.8,S.position.x=ys-9*f,C.position.x=ys-30+9*f,st.pSl.visible=p>5.5;let D=v("pSl");D.position.x=p<12?-2+28*Gt(p,5.7,7.2):26-17*Gt(p,12.1,13.2);let I=1-0.24*Gt(p,13.4,14.2);if(D.scale.set(1,I,I),st.pTw.visible=p>9.1,st.pSol.visible=p>11,!(p>9.9&&p<11.8&&Mc([ys,In+0.8,ti],(p-9.9)/1.9)))Sc();let V=Gt(p,14.5,15.7);gn(st.espT,21*V),st.ghost.visible=p>15.5,gn(st.ghost,21-24*(1-Gt(p,15.7,17.2)))}}},n.motor={on:["mbig","mbcap","mbred","mbblk","mbdot","mbglue","iron2"],far:1,view:[104,80,2],lab:[],say:(p)=>{let[v,M]=Jr,E=[["Tab 1, left",v[0]-13,v[1],v[2]-1],["Tab 2, right",M[0]+13,M[1],M[2]-1]],T=p<1.4?"Logo side up, black end to you":p<3?"1. Capacitor 104 on the clear strap":p<4.6?"2. Red wire in tab 1":p<6.2?"3. Black wire in tab 2":p<9.6?"4. Solder both tabs, 2 seconds each":"5. Hot glue on both tabs";return[...E,[T,0,U,32]]},play:{d:11,f:(p)=>{st.mbcap.visible=p>1.4,gn(st.mbcap,26*(1-Gt(p,1.5,2.6))),[["mbred",3],["mbblk",4.6]].forEach(([M,E])=>{let[T,f]=st[M].children,S=T.geometry.index.count;st[M].visible=p>E,T.geometry.setDrawRange(0,Math.floor(S*Gt(p,E,E+1.2)/72)*72),f.visible=p>E+0.1});let v=!1;if(Jr.forEach((M,E)=>{let T=6.3+E*1.6;if(st.mbdot.children[E].visible=p>T+0.8,p>T&&p<T+1.5)v=Mc(M,(p-T)/1.5)}),!v)Sc();st.mbglue.visible=p>9.7}}},n.motors={on:[...t,"motU",...Yg.map((p)=>"w_"+p.id),"iron"],flip:1,far:1,view:[184,142,0,52],lab:KS,...e(Yg,2,[6,-4,40])},n.lamp={on:[...Bd.flatMap((p,v)=>[..."ARBH"].map((M)=>"p"+v+M)),"iron2"],far:1,view:[124,70,58],lab:[["2 white",ar(0.5),U,84],["2 red",ar(2.5),U,84],["2 yellow",ar(4.5),U,84],["Battery light",ar(6),U,84]],say:(p)=>{let v=Math.floor((p-0.8)/1.3);return[[p<0.8?"7 lights, long leg on the left":v<7?`Light ${v+1}: 330 ohm on the long leg`:"Heat shrink over every bare leg",0,U,28]]},zoom:(p)=>{let v=Math.max(0,Math.min(6,Math.floor((p-0.8)/1.3)));return[{p:sa(ar(v),xe),w:24,q:"Long leg and resistor"}]},play:{d:12,f:(p)=>{let v=!1;if(Bd.forEach((M,E)=>{let T=p-0.8-E*1.3,f=(C)=>st["p"+E+C];if(f("R").visible=T>0,f("R").position.z=-24*(1-Gt(T,0,0.5)),f("B").visible=T>0.9,T>0.5&&T<1.3)v=Mc(sa(ar(E),xe),(T-0.5)/0.8)||v;let S=Gt(p,10.1+E*0.08,11+E*0.08);f("H").visible=S>0.01,f("H").position.z=-14*(1-S)}),!v)Sc()}}};let a=(p,v=-4)=>[Ut(an(p)[0]),v,At(an(p)[1])],l=(p)=>{let v=[].concat(p).map((M)=>typeof M=="string"?M[0]=="-"?{c:hi[M.slice(1)].c,r:1}:{c:hi[M].c}:0);return typeof[].concat(p)[0]=="string"?(M)=>{let E=Math.min(v.length-1,Math.floor(M*v.length)),T=M*v.length-E,f=v[E];return f.c.getPointAt(f.r?1-T:T)}:((M)=>(E)=>M.getPointAt(E))(p.slice(1).reduce((M,E,T)=>(M.add(new Uo(nr(p[T]),nr(E))),M),new Oo))},c=[["P",[[a("D3"),a("D5")]],"Power: battery + is on row D"],["P",["-Uip"],"Row D gives it to IN+ of the 5V module"],["P",["-Vw5","-Vb1"],"OUT+ gives 5V: white lights and battery light"],["P",["-Vol","-Vor","-Vrs"],"R3, R4, R5: the ESP32 gives power to yellow and red"],["G",[["Vg3","Vg2","Vg1","Vlg"]],"GND: all yellow and red short legs go to R2"],["G",[[a("R2"),a("Q2")]],"R2 is soldered to Q2, a GND pin of the ESP32"],["G",[[Od,Fd]],"Inside the ESP32, GND goes on to G15"],["G",[[Fd,a("G16"),a("B16"),a("B5")]],"From G15 to row B, the GND row"],["G",["-Uim"],"Row B goes to IN-, and at B3 to the battery -"],["G",["Vb2"],"Battery light: its GND is OUT-"],["G",["Vws"],"White lights: pin 13 makes the GND, at R1"]].map(([p,v,M])=>[p,v.map(l),M]),h=2.3,d=(p)=>Math.min(c.length-1,Math.floor(p/h));n.back={hide:1,on:[...t,"ubuck",...ln(["Uip","Uim",...eM]),...f0,"inEsp","dotP","dotG"],flip:1,far:1,view:[176,202,22,26],get lab(){let p=innerWidth<901,v=[["Row D: battery +",-52,-4,At(4)-1,"pwr"],["Row B: GND",-52,-4,At(2)+1,"gnd"],["OUT+",86,8,34,"pwr"],["OUT-",85,8,47,"gnd"],["IN+",40,8,20,"pwr"],["IN-",40,8,47,"gnd"],["2 white",-38,18,-84],["2 yellow",-1,18,-84],["2 red",38,18,-84],["Battery light",92,18,-84]];return p?v.slice(0,4):v},zoom:(p)=>{let v=d(p);return v<2?[{p:[Ut(4),-3,At(3)],w:30,q:"D3, D5: power. B3, B5: GND",marks:[["D3",-0.5,...a("D3")],["B3",-0.5,...a("B3")],["D5",0.5,...a("D5")],["B5",0.5,...a("B5")]]}]:v==2||v==8||v==9?[{p:eo([62,U+2,-34]),w:46,q:"+ is power, - is GND"}]:v==6||v==7?[{p:[Ut(13),-3,At(5)],w:48,q:"G15 to row B",marks:[["G15",0.3,...a("G15")],["B16",0.5,...a("B16")]]}]:[{p:[Ut(3),-3,At(18)-1.6],w:32,q:"Row R, soldered to row Q",marks:["white","GND","left","right","red"].map((M,E)=>[M,0,Ut(E+1),-3,At(18)-2.6-E%2*2.6])}]},say:(p)=>[[c[d(p)][2],26,20,-96,c[d(p)][0]=="P"?"pwr":"gnd"]],play:{d:c.length*h,f:(p)=>{let v=d(p),[M,E]=c[v],T=Gt(p-v*h,0.05,h-0.35);for(let f of["P","G"])st["dot"+f].children.forEach((S,C)=>{let D=f==M&&E[C];if(S.visible=!!D,D){let I=D(Math.min(0.999,T));S.position.set(I.x,I.y-1,I.z)}});st.inEsp.visible=v>=6}}},n.lamps={on:[...t,"buck",...ln(["Lip","Lim"]),...Zg,...ln(Pd),"iron2"],far:1,view:[152,218,-22,8],lab:[...$g,["Battery light",62,U+4,84],["5V module",-14,U,67]],zoom:(p)=>p<19.200000000000003?[{p:[Ut(3),6,At(18)-2],w:34,q:"Row R, holes 1 to 5",dir:[0,0.8,-0.6],marks:[["1",0,Ut(1),1,At(18)-4.5],["5",0,Ut(5),1,At(18)-4.5]]}]:[{p:[30,U+2,60],w:46,q:"OUT+ red, OUT- black",marks:[["OUT+",0.5,...no],["OUT-",0.5,...u0]]}],...Kr(Pd,{step:1.6,cap:[-28,U,48]})},n.full={on:[...jg(t),"esp","drv","w_Lop","w_Lfree","press"],far:1,view:[262,196,-14,-74],lab:[Zi,or,ua],zoom:(p)=>p<3?[{p:[$i+3,4,bs+3],w:52,q:"From below, on pin V5",dir:[-1,0.28,-0.75],marks:[["V5",-0.5,$i,9,bs]]}]:[{p:[Ut(21),8,At(9.5)],w:60,q:"PWMA side to the ESP32"}],say:(p)=>[[p<1.6?"1. The ESP32, 3V3 in Q15":p<3?"2. The 5V plug on pin V5":p<5.6?"3. The 2 drivers":p<7.8?"4. Batteries in":"5. Press I",-20,U,84]],play:{d:9.6,f:(p)=>{st.esp.position.y=26*(1-Gt(p,0.2,1.5));let v=Gt(p,1.7,2.6),M=st.w_Lop.children;st.w_Lfree.visible=p<1.7,st.w_Lop.visible=p>1.7,M[3].position.y=1.5-9*(1-v),st.drv.children.forEach((E,T)=>{let f=3.1+T*1.2;E.visible=p>f,gn(E,12.5+24*(1-Gt(p,f,f+1.1)))}),st.cells.visible=p>5.6,fa(st.cells.children[0],p,5.7),la(p,7.8,8.6),kn(p>8.6)}}};let u=[["Lsb",0,"Battery power goes to row D"],[0,"cap","Motors pull hard: this capacitor helps"],["Lip",1,"The 5V module makes 5 volts"],["Lop",0,"Now 5 volts skip the board"],[0,"cap2","No 5V row, so this one is a spare"]],g=2.6;n.one={hide:1,on:[...t,"esp","switch","buck",...ln([...Nd,"Lop"]),"cap2","pulse"].filter((p)=>p!="w_Lpg"),far:1,view:[170,176,4,6],lab:[or,ua,["Spare",66,U,84]],zoom:(p)=>p<2*g?[{p:[Ut(10),8,At(3)],w:34,q:"Stays: battery row, D10 and B10"}]:p<4*g?[{p:[30,U+2,60],w:46,q:"5 volts leave here",marks:[["OUT+",0.5,...no]]}]:[{p:[66,U+4,66],w:44,q:"Old board: it sat on the 5V row"}],say:(p)=>[[u[Math.min(4,Math.floor(p/g))].at(-1),2,U,40]],play:{d:5*g,f:(p)=>{kn(!0);let v=Math.min(4,Math.floor(p/g)),M=Gt(p-v*g,0.15,g-0.5),E=u[v],T=p-v*g;for(let f of["cap","cap2"])gn(st[f],E[1]==f&&T<1.8?Math.abs(Math.sin(T/0.6*Nt))*7:0);if(st.pulse.visible=!!E[0],E[0]){let f=hi[E[0]].c.getPointAt(E[1]?1-M:M);st.pulse.position.set(f.x,f.y+1.4,f.z)}}}},n.load={on:[...wc.filter((p)=>p!="buck"),"cells",...ln(pa),"plug","chled","press"],far:1,view:[200,184,-16,-112],lab:[Zi,xc,or],zoom:()=>[{p:[-92,U+3,-56],w:46,q:"USB-C of the charging board"}],say:(p)=>[[p<1.8?"1. Switch on O = OFF":p<4?"2. Charger in the charging board":"The red light: it charges",-168,U,24]],play:{d:5.4,f:(p)=>{fa(st.cells.children[0],9,0),la(p,0.3,1.2,1),kn(p<1.2);let v=Gt(p,2,3.4),M=st.plug.children[0];st.plug.visible=p>1.9,M.position.set(-97-26*(1-v),U+3.2+10*(1-v),-56),st.chled.visible=p>3.6}}};let x=["The <b>fuse</b> first: is a 5A fuse inside, and is the cap turned closed? Take the fuse out and measure it alone: 00.0 to 03.0 is good, only a 1 means it is blown. Fuse good? Then heat the red wires on both fuse tabs and on B+ again.","The black wire from the holder to <b>B-</b> has no contact. Heat both ends again.","The white wire to <b>BM</b> has no contact. Heat both ends again, only 2 seconds on the holder.","Is the switch on <b>I</b>? Then the red wire from <b>P+</b> to the first tab has no contact. Heat both ends again.","","The red wire from <b>BAT</b> to <b>P+</b> has no contact. Heat both ends again.","The black wire from <b>GND</b> to <b>P-</b> has no contact. Heat both ends again."],w=(p)=>({a:[p[0][1],p[1]],b:[p[2][1],p[3]],nm:p[7]}),m=[e0("BM and B- have the white and the black wire."),e0("B+ and BM have the red wire with the fuse, and the white wire."),"Were the first 2 places good? Then press the tips harder on B+ and B-. If one of them was wrong, fix that one first.","Are the first 3 places good? Then the blue board is <b>asleep</b>. That is normal. Plug the charger into the charging board for 10 seconds, pull it out, and measure again.","Is the switch really on <b>I</b>? Then heat the red wire from P+ to the switch again, with the <b>batteries out</b>.","Press <b>O</b> again. Still a voltage? The 2 tabs of the switch are joined, or your cable is on the wrong tab. Take the <b>batteries out</b> first."],_=[{k:"pw",all:1,at:"testOhm",n:"All wires and the fuse, no batteries",g:"Test the power parts",sc:vc(to,bc,s),set:"Batteries <b>out</b>, charger out, no ESP32, no drivers. Dial on <b>200 Ω</b>. Touch the 2 tips together first: about 00.4.",end:'<div class="box ok"><b>The fuse and all wires are good</b>Now go to the next step. There you put the batteries in.</div>',items:to.map((p,v)=>({...w(p),more:v==3?"Press <b>I</b> on the switch.":v==4?"Now press <b>O</b>. Leave it on O after this test.":"",q:v==4?[["Only a 1","g","ok"],["A number","r","bad","Is the switch really on <b>O</b>? Then its 2 tabs are joined. Look for solder or a loose strand between them."]]:v<7?Ai(x[v]):Zo(`<b>${p[0][1]}</b> and <b>${p[2][1]}</b> are joined. Do <b>not</b> put in the batteries. Look for solder or a loose strand between them on the blue board, and send me a photo.`)}))},{k:"pv",all:1,at:"testVolt",n:"The batteries, step by step",g:"Test the power parts",sc:vc(da,[...bc,"cells"],r),set:"Switch on <b>O</b>. Turn the dial to <b>20 DCV</b> first. Then put both batteries in, opposite ways: the flat end goes to the spring. The 2 tips must never touch each other now.",end:'<div class="box ok"><b>Your batteries, fuse and switch are good</b>Press <b>O</b> and take <b>both batteries out</b> now. Then go to the next step.</div>',items:da.map((p,v)=>({...w(p),more:v==4?"Press <b>I</b> on the switch.":v==5?"Now press <b>O</b>.":"",q:v==5?[["Close to 0","g","ok"],["6 volts or more","r","bad",m[5]]]:hM(v<2?"3.0 to 4.2":"6.4 to 8.4",m[v])}))}];return{S:n,LISTS:_}}var Fc={},E0=[],uM=nt(328966,0.9),A0=(t,e)=>{let n=new me;e(n,(i,s,r,o,a)=>E0.push([i,s,new P(r,o,a),t])),Fc[t]=n},jd=(t,e,n,i)=>{let s=new me;s.position.set(n,0,i);for(let r=0;r<e;r++){let o=(r+0.5)*2.54;B(s,mt(2.44,2.5,8.5),rn,o,1.25,0),B(s,mt(1.1,1.1,0.2),uM,o,1.25,4.2),B(s,mt(0.5,0.3,3.2),tn,o,1.25,-5.8)}return t.add(s),s};A0("whole",(t,e)=>{let n=ta();n.position.set(78,10,-22),t.add(n),e("ESP32, 38 pins",n,0,6,-19);for(let r of[0,1]){let o=hc();if(o.position.set(-90+r*27,10,-22),t.add(o),r)e("2 motor drivers",o,-13,6,-15)}let i=ea();i.rotation.x=-Nt/2,i.position.set(44,5,76),t.add(i),e("1 capacitor, 330uF",i,0,0,18);let s=jd(t,40,-104,56);jd(t,40,-104,74),e("2 socket strips, 40 holes",s,50,4,-12)});var R0=[[15,-58,52],[15,-14,52],[8,30,52],[8,-58,78],[8,-28,78],[8,2,78]],_0=[-52,-11.36,29.28,-52,-29.14,-6.280000000000001];A0("cut",(t,e)=>R0.forEach(([n,i,s])=>e(n+" holes",jd(t,n,i,s),n*1.27,4,9)));var dM=(t)=>"w_"+t.id,ws=(t,e=()=>!0)=>Pn[t].filter(e).map(dM),Bc=(t)=>t.bare,kc=(t)=>t.top;var fM=["board","ruler"],C0=[...fM,"sockEsp"],P0=[...C0,"sockDrv"],rf=[...P0,"joints"],I0=[...rf,...ws("gnd",Bc),...ws("bat",Bc)],D0=[...I0,...ws("v33")],L0=[...D0,...ws("gnd",kc),...ws("bat",kc)],Qi=[...L0,"cap","capDots"],N0=[...Qi,...ws("front")],U0=[...N0,...ws("rear")],dr=[...U0,"rsense","senseDots",...ws("sense")],wa=[96,84,2],cr=[96,88,2],of=[...Zr,...cc],pM=(t,e)=>of.findIndex((n)=>n[0]==t&&n[1]==e),O0=[[1,Qn],[qi,Qn],[1,ci],[qi,ci],...Pi.flatMap((t)=>Ci.flatMap((e)=>[[e,t],[e,t-7]]))].map((t)=>pM(...t)),mM=of.map((t,e)=>e).filter((t)=>!O0.includes(t)),Qd=[...O0.map((t,e)=>[t,0.3+e*0.45,0.45]),...mM.map((t,e)=>[t,5.9+e*0.16,0.16])],ba=Qd.at(-1)[1]+0.5,gM={d:ba+0.6,f:(t)=>{let e=Qd[0],n=ai("joints");for(let r of Qd)if(n[r[0]].visible=t>r[1]+r[2]*0.5,t>=r[1]-0.05)e=r;st.iron.visible=t<ba;let i=n[e[0]].position,s=e[2]>0.3;ld(i.x,i.z,(1-Gt(t,0,0.3))*25+(s?Math.max(0,Math.cos((t-e[1])/e[2]*Nt*2))*3:0)+Gt(t,ba-0.3,ba)*25)}},Sa=(t)=>t&&t.replace(/^(ESP32 )?G(\d+)$/,"$1pin $2"),_M={GND:"GND",BAT:"battery","3V3":"3.3V"},hr=(t,e=2,n=[0,-8,At(10)])=>({play:{d:t.length*e+0.5,f:(i)=>{let s=null;if(t.forEach((r,o)=>{let a=o*e,l=st["w_"+r.id],[c,h,d,...u]=l.children,g=c.geometry.index.count,x="to"in r,w=r.top?0.55:0.62;l.visible=i>a,c.geometry.setDrawRange(0,Math.floor(g*Gt(i,a+0.25,a+e*w)/60)*60);let m=x?[[h,0.66]]:r.top?[[h,0.58],[d,0.76]]:[[h,0.02],[d,0.64]];if(h.visible=i>a+e*m[0][1]+0.1,d.visible=x||i>a+e*m[1][1]+0.1,u.forEach((_,p)=>{_.visible=x||i>a+e*(0.7+0.25*p/Math.max(1,u.length))}),!r.top){for(let[_,p]of m)if(i>a+e*p&&i<a+e*(p+0.22))s=_.position}}),st.iron.visible=!!s,s)ld(s.x,s.z,0,-3)}},say:(i)=>{let s=Math.min(t.length-1,Math.floor(i/e)),r=t[s];return i>=t.length*e+0.3?[]:[[`${s+1} of ${t.length}: `+("to"in r?r.h&&r.h!=r.to?`${r.n}, in ${r.h}, then to ${r.to}`:`${r.n}, ${r.to}`:`${_M[r.net]||Sa(r.net)}, hole ${r.a} to ${r.bend||r.b}`),...n]]}}),ze=[{on:dr,flip:1,view:cr,lab:[["ESP32 pins",Ut(3),-8,At(17)],["ESP32 pins",Ut(3),-8,At(7)],["Driver 1",Ut(21.4),-8,At(15.4)],["Driver 2",Ut(21.4),-8,At(6)]]},{on:["board"],loose:"whole",z:-22,view:[240,150,18],lab:[["Your black board",0,4,-31]],play:{d:2.4,f:(t)=>Fc.whole.children.forEach((e,n)=>{e.userData.y??=e.position.y,gn(e,e.userData.y+(1-Gt(t,n*0.2,n*0.2+0.7))*45)})}},{on:[],loose:"cut",view:[140,78,62],play:{d:3.6,f:(t)=>Fc.cut.children.forEach((e,n)=>{let i=0.5+n*0.45;e.position.x=_0[n]+(R0[n][1]-_0[n])*Gt(t,i,i+0.6)})}},{on:[...C0,"esp","tEsp"],view:[116,92,2,-8],lab:[["USB end hangs over the edge",Ut(-2.6),24,At(12)],["Row Q, 1 to 15",Ut(9),16,At(19.6)],["Row G, 1 to 15",Ut(9),8,At(4.6)]],play:{d:4.2,f:(t)=>{let e=23*(1-Gt(t,1.9,3.7));st.esp.position.y=e,gn(st.sockEsp,e-11*(1-Gt(t,0.4,1.5))),st.tEsp.visible=t<3.5}}},{on:[...P0,"esp","drv","tDrv"],view:[116,92,2,-8],lab:[["Driver 1, front wheels",Ut(21),18,At(20)],["Driver 2, rear wheels",Ut(21),14,At(-0.2)]],play:{d:5.4,f:(t)=>[0,1].forEach((e)=>{let n=e*2.3,i=22*(1-Gt(t,n+1.2,n+2.5));gn(ai("drv")[e],12.5+i),gn(ai("sockDrv")[e],i-11*(1-Gt(t,n+0.2,n+1))),ai("tDrv")[e].visible=t<n+2.4,ai("drv")[e].visible=ai("sockDrv")[e].visible=!e||t>1.9})}},{on:[...rf,"iron"],flip:1,hot:["joints"],view:cr,say:(t)=>[[t<5.8?"First: the 2 ends of every piece":t<ba?"Then only the glowing legs":of.length+" legs done",0,-9,At(12)]],play:gM},null,{on:[...I0,"iron"],flip:1,view:cr,...hr([...Pn.gnd.filter(Bc),...Pn.bat.filter(Bc)],2.8)},{on:[...D0,"iron"],flip:1,view:cr,...hr(Pn.v33,2.2)},{on:[...L0,"iron"],view:wa,...hr([...Pn.gnd.filter(kc),...Pn.bat.filter(kc)],2.8,[Ut(8),14,At(12)])},{on:[...Qi,"tCap"],view:wa,lab:[["Long leg, D10",Ut(5.6),6,At(5.6)],["Stripe side, B10",Ut(5.4),6,At(1)]],play:{d:2.6,f:(t)=>{let e=ai("cap")[0];gn(e,24*(1-Gt(t,0.8,2.1))),e.rotation.y=-Nt*0.9*(1-Gt(t,0.1,1.1)),st.tCap.visible=t<2,st.capDots.visible=t>2.3}}},null,null,{on:[...N0,"iron"],flip:1,view:cr,...hr(Pn.front,2.4,[Ut(8),-8,At(9.4)])},{on:[...U0,"iron"],flip:1,view:cr,...hr(Pn.rear,2.4,[Ut(8),-8,At(9.4)])},{on:[...dr,"iron"],view:wa,lab:[["33k: D1 and C1",Ut(5.2),10,At(5.4)],["5k: C1 and B1",Ut(5),6,At(0.6)]],zoom:()=>[{p:[Ut(1),5,At(3)],w:30,q:"33k at the back, 5k in front"}],play:{d:3.2,f:(t)=>{st.iron.visible=!1,ai("rsense").forEach((e,n)=>{let i=n*1.4+0.2;e.visible=t>i,gn(e,26*(1-Gt(t,i+0.1,i+1.2)))})}}},null,null,null,null,null,null],af=[Ei(0.95,1,0.12),Ei(-0.95,1,0.12)],tf=([t,e])=>Math.hypot(t[0]-e[0],t[2]-e[2])<4,lf=[146,100,5,-22],fr=(t,e,n=bn)=>Math.max(0,Math.min(e-1,Math.floor((t-n)/On))),Aa=(t,e,{ok:n,to:i=gs,extra:s,lead:r=bn,view:o=lf,lab:a=[],...l}={})=>{let c=t.map((d)=>[d[8]||He(d[0]),He(d[2])]),h=t.map((d,u)=>[...c[u],d[5]||(n?"00.4":"1"),n??!0,d[4]||[],d[6]||(n?`${d[0]} to ${d[2]}`:`${d[0]} and ${d[2]}, not connected`),d[7]]);return{on:[...e,"dmm","blob"],flip:1,far:1,view:o,lab:a,zoom:(d)=>{let u=fr(d,t.length,r),[g,x]=c[u],[w,,m]=t[u];return tf(c[u])?[{p:g.map((_,p)=>(_+x[p])/2),w:24,q:`Red ${w}, black ${m}`,marks:Math.abs(g[0]-x[0])<1?[]:[[w,-1,...g],[m,1,...x]]}]:[{p:g,w:15,q:`Red tip: ${w}`,c:"rd"},{p:x,w:15,q:`Black tip: ${m}`}]},...Xi(h,{plain:1,to:i,lead:r,sg:-1,spot:[-68,22,-12],scale:0.54,size:0.9,halo:0.6,lean:af,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-46,19,-10],[-46,19,-18]],before:(d)=>{let u=fr(d,t.length,r),[g,x]=c[u],w=st.blob.children[0];st.blob.visible=pd()&&n===!1&&tf([g,x]),w.position.set((g[0]+x[0])/2,-2.9,(g[2]+x[2])/2),w.rotation.y=Math.abs(g[0]-x[0])>1?Nt/2:0,s?.(d)},...l})}},F0={legs:[6,rf],lines:[11,Qi],wires:[16,dr]},B0="Nothing is plugged in: no ESP32, no drivers, no cable, no batteries. Turn the board over, front to back, so 1 stays on the left. Dial on <b>200 Ω</b>. Tips together first: about 00.4.",_n=[];for(let t of Sd){let[e,n]=F0[t.at];_n.push({k:t.k,n:t.n,g:t.ok?Eg:Ag,step:e,sc:{hide:1,...Aa(t.p,n,{ok:!!t.ok})},set:B0+(t.ok?"":" Wait until the number stops."),items:t.p.map(([i,s,r,o])=>({a:[i,Sa(s)],b:[r,Sa(o)],q:t.ok?Ai(`Press the tips harder on bare solder. Still a 1? A joint between <b>${i}</b> and <b>${r}</b> has no contact. Look at the glowing wires in the picture. Heat their joints again and add a little solder.`):Zo(tf([He(i),He(r)])?`<b>${i}</b> and <b>${r}</b> are joined, but they must be apart. Look for solder or a thin loose strand between them. Clean the iron tip, add flux and pull the tip through the gap. Test again before you go on.`:`The ${Sa(s)} and the ${Sa(o)} are joined. Do <b>not</b> put in the batteries or the ESP32. Wait 5 seconds and read again, because the capacitor can move the number first. Still below 50? Send me a photo of this side.`)}))})}var ef=Ut(10),nf=(At(4)+At(2))/2,x0="<b>No batteries, no power.</b> It is the wrong way round. Heat its 2 joints underneath and pull it out. Turn it around: the leg on the <b>stripe</b> side goes in <b>B10</b>, the other leg in <b>D10</b>. Did it already get battery power this way? Then take a new one.";_n.push({k:"capway",n:"The capacitor: which way round",g:"Test the capacitor",step:10,sc:{hide:1,on:[...Qi,"tCap"],view:wa,lab:[],zoom:(t)=>fr(t,2)?[{p:[ef,1,nf],w:22,q:"Stripe leg B10, other leg D10"}]:[{p:[ef,20,nf+3],w:22,q:"The light stripe is minus"}],say:(t)=>fr(t,2)?[["Long leg, D10",Ut(5.6),6,At(5.6)],["Stripe side, B10",Ut(5.4),6,At(1)]]:[["Stripe to row B, the front edge",Ut(8),34,At(2)]],play:{d:bn+2*On+0.2,lead:bn,list:[],f:(t)=>{let e=ai("cap")[0],n=t-bn-On;gn(e,14*(1-Gt(n,0.3,1.3))),e.rotation.y=-Nt*0.95*(1-Gt(t,0.5,2.2)),st.tCap.visible=n>0&&n<1.3,st.capDots.visible=n>1.4}}},set:"No batteries, no USB cable. Letters up, 1 on the left. You only look, no multimeter yet.",items:[{nm:"The stripe",a:["Stripe","light, with minus signs, from top to bottom"],b:["Row B","side of the board edge, where A is"],lab:["Look for","It must be at"],ask:"Where is the stripe on your capacitor?",q:[["At row B, the board edge","g","ok"],["At row D, the ESP32 side","r","bad",x0],["I see no stripe","","bad","Look at it from all sides, it can face the drivers. The stripe is light and has minus signs. Still nothing? <b>No batteries.</b> Send me a photo."]]},{nm:"The 2 holes",a:["D10","leg without the stripe, battery +"],b:["B10","leg on the stripe side, GND"],lab:["Plus leg","Minus leg"],ask:"Are the 2 legs in D10 and B10?",q:[["Yes","g","ok"],["The other way round","r","bad",x0],["Another hole","","bad","Any hole of <b>row D, 1 to 10</b> is good for the plus leg, and any hole of <b>row B, 1 to 16</b> for the stripe leg, if it is soldered to the bare wire there. Another row? Move that leg."]]}]});var v0=(t,e,n,i)=>(s)=>{let r=t+(e-t)*Math.min(1,Math.max(0,s-0.85)/n)**1.4;return s<0.85||r>=e?"1":(r<0?"-":"")+Math.abs(r).toFixed(i).padStart(4,"0")},nn=[He("D10"),He("B10")];_n.push({k:"cap",n:"The capacitor: measure it",g:"Test the capacitor",step:10,sc:{hide:1,on:[...Qi,"dmm","blob"],flip:1,far:1,view:lf,lab:[],zoom:(t)=>{let e=fr(t,5),[n,i]=[[nn[0],He("D1")],[nn[1],He("B1")],nn,nn,[nn[1],nn[0]]][e],s=[["D10","D1"],["B10","B1"],["D10","B10"],["D10","B10"],["B10","D10"]][e];return[{p:n,w:15,q:`Red tip: ${s[0]}`,c:"rd"},{p:i,w:15,q:`Black tip: ${s[1]}`}]},...Xi([[nn[0],He("D1"),"00.4",!0,["w_p1"],"Plus leg and battery row","00.0 to 03.0"],[nn[1],He("B1"),"00.4",!0,["w_g1"],"Stripe leg and GND row","00.0 to 03.0"],[...nn,"1",!0,[],"The 2 legs, not joined","only a 1"],[...nn,v0(0.4,20,1.5,2),!0,[],"Dial on 20k: it fills up","the number climbs, then a 1",0,12],[nn[1],nn[0],v0(-9,20,1.5,2),!0,[],"Tips swapped: it moves again","the number moves, then a 1",0,12]],{plain:1,sg:-1,spot:[-68,22,-12],scale:0.54,size:0.9,halo:0.6,lean:af,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-46,19,-10],[-46,19,-18]],before:()=>{st.blob.visible=!1}})},set:B0,end:'<div class="box ok"><b>The capacitor is right</b>The stripe is on GND, both legs have contact, nothing is joined, and it fills up. You can go on.</div>',items:[{nm:"Plus leg to battery row",a:["D10","the end of the leg itself"],b:["D1","battery row"],q:Ai("The plus leg has no contact. Heat D10 again for 2 seconds and add a little solder, until it flows onto the leg <b>and</b> the bare wire.")},{nm:"Stripe leg to GND row",a:["B10","the end of the leg itself"],b:["B1","GND row"],q:Ai("The stripe leg has no contact. Heat B10 again for 2 seconds and add a little solder, until it flows onto the leg <b>and</b> the bare wire.")},{nm:"The 2 legs are not joined",a:["D10","plus leg"],b:["B10","stripe leg"],more:"Dial on <b>200 Ω</b>. It is right when nothing moves: here the capacitor fills up too fast to see.",q:[["Only a 1","g","ok"],["It stays at a number below 50","r","bad","<b>No batteries.</b> Battery and GND are joined. Look for solder between row B and row D, also at C10. Clean it with flux and a clean iron tip. Still the same with clean joints? The capacitor is broken: take a new one."]]},{nm:"It fills up",a:["D10","plus leg"],b:["B10","stripe leg"],more:"Turn the dial to <b>20k</b> in the Ω part. Look at the screen first, then touch both legs and hold.",ask:"What does the number do?",q:[["It climbs, then only a 1","g","ok"],["A 1 at once","","ok"],["It stops at a number and stays","r","bad","Hold it for 30 seconds. Still no 1? If the 2 resistors are not on the board yet, the capacitor leaks: take a new one."]]},{nm:"Swap the tips",a:["B10","stripe leg"],b:["D10","plus leg"],more:"Dial stays on <b>20k</b>. Now red and black change places. Look at the screen in the <b>first second</b>. Every time you swap, it must move again. This is safe for the capacitor.",ask:"Does the number move, before the 1?",q:[["Yes, it moves","g","ok"],["No, always a 1 at once","r","bad","Is the dial really on <b>20k</b>? Press both tips hard on the leg ends, and swap 2 more times. Still no movement? Were the first 2 places of this list good (00.0 to 03.0)? Then the capacitor does not work: take a new one. Were they not good? Then heat that leg again."]]}]});var y0=(t,e,n)=>`<span style="display:block;background:var(--panel);border-top:5px solid ${e?"var(--green)":"#ff8b9b"};padding:10px"><svg viewBox="0 0 120 74" style="width:100%;display:block" aria-hidden="true"><rect y="46" width="120" height="16" fill="#23262e"/><rect x="26" y="42" width="68" height="5" fill="#d9d9e2"/><rect x="54" y="${e?8:4}" width="12" height="66" fill="#a9adb8"/>${n}</svg><span style="display:block;font-size:14px;line-height:1.35;margin-top:6px"><b style="color:${e?"var(--green)":"#ff8b9b"}">${e?"Strong":"Weak"}</b><br>${t}</span></span>`,xM=`<span style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px">${y0("Like a small hill. It lies flat on the ring, and closes all around the leg.",1,'<path d="M26 43Q50 38 53 14H67Q70 38 94 43Z" fill="#c9ccd6"/><path d="M36 40Q52 34 55 18" stroke="#fff" stroke-width="3" fill="none"/>')}${y0("Like a ball on the leg. It does not hold the ring, or you see a dark gap.",0,'<circle cx="60" cy="24" r="16" fill="#8e929e"/><path d="M40 41H80" stroke="#0d0821" stroke-width="4"/>')}</span>`,b0=(t)=>Ai(`The push opened the joint. Heat <b>${t}</b> for 2 seconds, add a little solder, and hold the capacitor still for 5 seconds while it cools.`);_n.push({k:"capfirm",n:"Strong joints: push it",g:"Test the capacitor",step:10,sc:{hide:1,on:Qi,view:wa,lab:[["Push gently",Ut(5.2),16,At(3)]],zoom:()=>[{p:[ef,5,nf+2],w:26,q:"It must not wobble"}],play:{d:bn+On+0.2,lead:bn,list:[],f:(t)=>{let e=ai("cap")[0],n=Math.max(0,t-0.8);e.rotation.z=Math.sin(n*5)*0.035*Math.exp(-(n%1.6*1.2))}}},set:"No batteries, no USB cable. Letters up. Push the capacitor softly with one finger, left and right. Do not pull hard: the legs are thin.",items:[{nm:"Push it gently",a:["Push","softly, with one finger"],b:["Firm","it stands still"],lab:["Do","Good"],ask:"Does it stand still?",q:[["Yes, it is firm","g","ok"],["It wobbles","r","bad","Press the capacitor down onto the board. Turn the board over and heat one leg for 2 seconds, let it cool, then the other leg. A little space under the capacitor is no problem when the 2 joints are good. A drop of <b>hot glue</b> on its side also keeps it still."]]}]});_n.push({k:"capjoin",n:"Strong joints: look and measure",g:"Test the capacitor",step:10,sc:{hide:1,on:[...Qi,"dmm","blob"],flip:1,far:1,view:lf,lab:[],zoom:(t)=>[[{p:nn[0],w:13,q:"D10: like a small hill"},{p:nn[1],w:13,q:"B10: like a small hill"}],[{p:nn[0],w:15,q:"Red tip: D10",c:"rd"},{p:He("D1"),w:15,q:"Black tip: D1"}],[{p:nn[1],w:15,q:"Red tip: B10",c:"rd"},{p:He("B1"),w:15,q:"Black tip: B1"}]][fr(t,3)],...Xi([[[-26,0,-44],[-18,0,-50],"1",!0,["w_p1","w_g1"],"Look at D10 and B10","",1],[nn[0],He("D1"),"00.4",!0,["w_p1"],"Plus leg, after the push","00.0 to 03.0"],[nn[1],He("B1"),"00.4",!0,["w_g1"],"Stripe leg, after the push","00.0 to 03.0"]],{plain:1,sg:-1,spot:[-68,22,-12],scale:0.54,size:0.9,halo:0.6,lean:af,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-46,19,-10],[-46,19,-18]],before:()=>{st.blob.visible=!1}})},set:"Nothing is plugged in. Turn the board over, front to back, so 1 stays on the left.",end:'<div class="box ok"><b>The capacitor is strong</b>It stands still, both joints hold the ring and the leg, and the numbers are still good after the push.</div>',items:[{nm:"Look at the 2 joints",more:xM,a:["D10","plus leg"],b:["B10","stripe leg"],lab:["Joint 1","Joint 2"],ask:"What do your 2 joints look like?",q:[["Both like a small hill","g","ok"],["One is a ball, or has a gap","r","bad","Put a little flux on it. Hold the iron on the <b>ring and the leg</b> together for 2 seconds, then touch it with a little solder until it flows flat. Take the iron away and do not move anything for 5 seconds."]]},{nm:"Plus leg, after the push",a:["D10","the end of the leg itself"],b:["D1","battery row"],more:"Dial on <b>200 Ω</b>. Push the capacitor once more, then measure.",q:b0("D10")},{nm:"Stripe leg, after the push",a:["B10","the end of the leg itself"],b:["B1","GND row"],q:b0("B10")}]});_n.push({k:"pol",all:1,n:"Red and black are not swapped",g:"Before the batteries",step:17,sc:{hide:1,...Aa([["P-","blue board","B10","stripe leg",["w_Upg"],"00.4","P- of the blue board and the stripe leg","00.0 to 03.0",xa.pg],["Switch","tab with the cable to D3","D10","plus leg",["w_Usb"],"00.4","Switch tab and the plus leg","00.0 to 03.0",xa.sb],["P-","blue board","D10","plus leg",[],"1","P- and the plus leg, not connected","only a 1, or above 50",xa.pg]],[...dr,...Xd],{view:qd,lab:Zd.slice(1),extra:l0,...Yd})},set:"Batteries <b>out</b>, no USB cable, no ESP32, no drivers. Dial on <b>200 Ω</b>. The red tip goes to the <b>other end</b> of the cable, away from this board.",end:'<div class="box ok"><b>Plus and minus are right</b>The batteries cannot reach the capacitor the wrong way round.</div>',items:[{nm:"P- to the stripe leg",a:["P-","blue protection board"],b:["B10","stripe leg of the capacitor"],q:Ai("The black cable from P- has no contact, or it is not in row <b>B</b>. It must go in <b>B3</b>.")},{nm:"Switch to the plus leg",a:["Switch","the tab with the cable to D3"],b:["D10","plus leg of the capacitor"],q:Ai("The red cable from the switch has no contact, or it is not in row <b>D</b>. It must go in <b>D3</b>.")},{nm:"P- away from the plus leg",a:["P-","blue protection board"],b:["D10","plus leg of the capacitor"],q:Zo("<b>No batteries.</b> Black and red are swapped or joined. Black belongs in <b>B3</b>, red in <b>D3</b>. With batteries the capacitor could burst.")}]});var so=(t)=>(t-3.5)*2.54,S0=(t,e)=>[t?7.62:-7.62,13.6,so(e)],vM=[["VM",1,7,"VCC",1,6],["VCC",1,6,"GND",1,5],["VM",1,7,"GND",1,5],["GND",0,0,"GND",1,0],["GND",0,0,"GND",1,5]];var yM=["Driver 1","Driver 2"],M0=(t,e,n)=>t=="VM"?"corner pin, beside VCC":t=="VCC"?"between VM and GND":n==5?"beside VCC":e?"corner, beside BO1":"corner, beside PWMB",w0=yM.flatMap((t)=>vM.map((e)=>[t,...e]));_n.push({k:"drv",n:"Each red driver alone",g:"Test the old drivers",step:1,sc:{hide:1,on:["drvSolo","dmm"],view:[96,62,2,-20],lab:[["PWMA side",-15,16,0],["VM",14,15,so(7)],["VCC",15,15,so(6)],["GND",15,15,so(5)],["GND",14,15,so(0)],["GND",-14,15,so(0)]],...Xi(w0.map(([t,e,n,i,s,r,o])=>[S0(n,i),S0(r,o),e==s?"00.4":"1",e==s,[],`${t}: ${e} and ${s}`]),{plain:1,spot:[-58,-9,8],scale:0.54,size:0.6,halo:0.5,cap:[2,0,22],good:[2,0,28],rest:[[-32,-6,14],[-32,-6,24]]})},set:"The drivers were in the old board when the ESP32 broke. Take them <b>out</b> and lay one on the table. Dial on <b>200 Ω</b>. Touch the silver points on top. The names are printed underneath.",end:'<div class="box ok"><b>Both drivers are good</b>Write 1 and 2 on them, and go on.</div>',items:w0.map(([t,e,n,i,s,r,o])=>({nm:`${t}: ${e} and ${s}`+(e==s?o?", beside VCC":", 2 corners":""),a:[e,`${t}, ${M0(e,n,i)}`],b:[s,`${t}, ${M0(s,r,o)}`],q:e==s?Ai(`These GND pins must be one metal. If ${t} never shows a number here, do not use it. Tell me.`):[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",`Swap the red and the black tip and read again. Still below 50? <b>${t} is broken</b>. Do not use it: it can break the new ESP32. Buy the same red TB6612FNG with 8 pins on each side.`]]}))});var T0=(t,e)=>[Ut(Ri+t),13.6,At(e)],bM=[["V5",0],["3V3",18]].reverse().map(([t,e])=>[T0(e,Qn),T0(18,ci),"1",!1,[],t+" and GND"]);_n.push({k:"alone",n:"The ESP32 alone, before it goes in",g:"Test the ESP32",step:12,sc:{hide:1,on:["esp","dmm"],view:[150,90,4,-30],lab:[["3V3",Ut(15.4),17,At(19.2)],["V5",Ut(-3.4),17,At(19.2)],["GND",Ut(15.4),17,At(4.8)]],...Xi(bM,{plain:1,spot:[-84,-9,8],scale:0.54,size:0.9,cap:[6,20,-34],good:[6,20,-26],rest:[[-56,-6,14],[-56,-6,24]]})},set:"The ESP32 lies <b>alone</b> on the table, no cable. Dial on <b>200 Ω</b>. Touch the small silver points on top, beside the names.",items:[["3V3","last pin, antenna end"],["V5","first pin, USB end"]].map(([t,e])=>({a:[t,e],b:["GND","other row, antenna end"],q:[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad","Swap the red and the black tip and read again. Still below 50? This ESP32 has a <b>short inside</b>, like the old one. Do not put it in the board and do not connect USB. Tell me the number."]]}))});var cf=(t,e,n,i)=>({hide:1,...Aa(t,e,{to:Wi,extra:n,...i})}),hf=[...dr,...Xd,"ucells","upress"],uf={lead:$d,view:qd,lab:Zd,...Yd},ur="B8",k0=[["Close to 0","g","ok"],["1 volt or more","r","bad","Pull the cable out, or press the switch to O, <b>now</b>. Power is where it must not be. Do not put anything in. Send me a photo of the underside and tell me the number."]],sf=[["3.2 to 3.4","g","ok"],["Something else","r","bad","Take the power off: pull the USB cable out, or press the switch to O. Take out the part that you put in last. If the ESP32 was warm, leave it out and tell me the number."]],zn=(t,e,n,i,s,r)=>[t,e,ur,"GND row",[],n,i,s,r],z0=()=>{st.usb.position.set(Ut(Ri)-4.6,14.2,At(12)),st.usb.visible=!0},SM=[zn("H19","3.3V line","3.30","3.3V line","3.2 to 3.4 V"),zn("D8","BAT row","0.02","BAT row","close to 0")];_n.push({k:"usb",n:"First power, with USB",g:rc,step:12,sc:cf(SM,[...Qi,"esp","usb"],z0),set:"Only the ESP32 is in, <b>USB on the left</b> when you look from the top. No drivers, no batteries. Lay the board upside down on something that is not metal, then connect the USB cable. Dial on <b>20 DCV</b>. The black tip stays on the GND row.",items:[{a:["H19","3.3V line"],b:[ur,"GND row"],q:sf},{a:["D8","BAT row"],b:[ur,"GND row"],q:k0}]});var G0=[["6.4 to 8.4","g","ok"],["A minus in front, like -7.6","r","bad","Press the switch to O <b>now</b> and take the batteries out. Are the 2 tips swapped? Black belongs on the GND row. If the tips are right, the red and black cables are swapped, and the capacitor got power the wrong way round: take a new capacitor, and put red in <b>D3</b>, black in <b>B3</b>."],["0","r","bad","Press the switch to O. Test the battery itself first: B+ and B- must show 6.4 to 8.4. Is that good? Then the red cable from the switch to <b>D3</b> has no contact, or the protection board is asleep: plug the charger in for 5 seconds."],["Something else","","bad","Press the switch to O and charge the batteries first. Then test again."]],MM=[["4.8 to 5.2","g","ok"],["Above 5.5","r","bad","Press the switch to O <b>now</b>. IN and OUT of the 5V module are swapped, or the red wires are mixed up. This plug must <b>not</b> go on the ESP32. Send me a photo."],["0","","bad","Press the switch to O. Check the cables of the 5V module: IN+ from <b>D5</b>, IN- from <b>B5</b>, and the plug wire on OUT+."]],ro=[zn("D8","BAT row","7.60","BAT row","6.4 to 8.4 V"),zn("K24","Driver 1, VM","7.60","Driver 1, VM","6.4 to 8.4 V"),zn("L24","Driver 1, VCC","0.00","Driver 1, VCC","close to 0"),zn("B24","Driver 2, VM","7.60","Driver 2, VM","6.4 to 8.4 V"),zn("C24","Driver 2, VCC","0.00","Driver 2, VCC","close to 0"),zn("Q15","ESP32 3V3","0.00","Socket hole for 3V3","close to 0"),zn("C1","the 2 resistors","1.00","Battery check","0.80 to 1.15 V"),zn("Plug","inside the 5V plug","5.02","The 5V plug","4.8 to 5.2 V",xa.plug)];_n.push({k:"batt",n:"Battery power, all sockets empty",g:rc,step:20,sc:cf(ro,[...hf,"w_Uplug"],Pc,uf),set:"ESP32 and both drivers <b>out</b>, the 5V plug hangs free and touches nothing. No USB cable. Board upside down on something that is not metal, wheels in the air. Dial on <b>20 DCV</b>. Batteries in, press <b>I</b>. Each tip touches <b>only one</b> solder point.",end:'<div class="box ok"><b>The board is safe</b>Press the switch to O and take the batteries out. Then go to the last step.</div>',items:ro.map((t)=>({a:[t[0],t[1]],b:[ur,"GND row"],q:t[0]=="C1"?[["0.80 to 1.15","g","ok"],["1.45 to 2.00","","ok"],["Above 2.5","r","bad","Press the switch to O. The 33k and the 5k are swapped, or the 5k has no contact at C1 or B1. Pin 34 must never get more than 3.3 V."],["0","","bad","The 33k has no contact at D1 or C1. Heat both again."]]:/^7/.test(t[5])?G0:/^5/.test(t[5])?MM:k0}))});var wM=[zn("H19","3.3V line","3.30","ESP32 in: 3.3V line","3.2 to 3.4 V"),zn("H19","3.3V line","3.30","Drivers in too: 3.3V line","3.2 to 3.4 V"),zn("D8","BAT row","7.60","Drivers in too: BAT row","6.4 to 8.4 V")];_n.push({k:"final",n:"ESP32 first, then the drivers",g:rc,step:21,sc:cf(wM,[...hf,"esp","drv","w_Uv5"],(t)=>{Pc(t),st.drv.visible=fr(t,3,$d)>0},uf),set:"Batteries <b>out</b>. Push in only the ESP32, USB on the left from the top. Push the <b>5V plug</b> on its first pin, V5. Then batteries in, press <b>I</b>, dial on <b>20 DCV</b>. Something hot? Press O at once.",items:[{nm:"ESP32 in",a:["H19","3.3V line"],b:[ur,"GND row"],q:sf},{nm:"Drivers in too: 3.3V line",more:"Press <b>O</b>, batteries out. Push in both drivers, <b>PWMA side to the ESP32</b>, GND ends at the back. Batteries in, press <b>I</b>.",a:["H19","3.3V line"],b:[ur,"GND row"],q:sf},{nm:"Drivers in too: BAT row",a:["D8","BAT row"],b:[ur,"GND row"],q:G0}]});var df=(t,e,n)=>Aa(e.map(([i,s])=>Sd.find((r)=>r.k==i).p[s]),F0[t][1],{ok:n});ze[6]=df("legs",[["eback",4],["efront",7],["d1l",0],["d2r",6]],!1);ze[11]=df("lines",[["gnd",0],["gnd",3],["bat",2],["v33",7]],!0);ze[16]=df("wires",[["front",0],["front",1],["rear",0],["sense",0]],!0);ze[12]={on:[...Qi,"esp","usb"],view:[140,100,2,-14],lab:[["3V3 in hole Q15",Ut(15),20,At(19.4)]],play:{d:3,f:(t)=>{st.esp.position.y=24*(1-Gt(t,0.2,1.4)),z0(),st.usb.position.x-=45*(1-Gt(t,1.5,2.6)),st.usb.visible=t>1.3}}};ze[20]=Aa([ro[0],ro[1],ro[2],ro[7]],[...hf,"w_Uplug"],{to:Wi,extra:Pc,...uf});var H0,V0;{let{S:t,LISTS:e}=g0({b10:dr,grow:hr}),n=["all","holder","fuse","bms","switch","charge","testOhm","testVolt","cables","plug","motor","motors","lamp","lamps",20,"full","load"],i=Object.fromEntries(n.map((o,a)=>[o,17+a])),s={17:i.cables,20:i[20],21:i.full};H0=t.one,V0=t.back;let r=ze[20];ze.splice(17,5,...n.map((o)=>o==20?r:t[o]));for(let o of _n)o.step=s[o.step]??o.step;for(let{at:o,...a}of e)_n.push({...a,step:i[o]})}var TM=ze.length,ff={under:ze.length};ze.push({hide:1,on:[...dr,"iron"],flip:1,view:cr,...hr(Pn.sense,3.4,[Ut(12),-8,At(12)])});ff.one=ze.length;ze.push(H0);ff.back=ze.length;ze.push(V0);_n.sort((t,e)=>t.step-e.step);for(let t of _n)t.s=ze.length,ze.push(t.sc),delete t.sc;if(ze.some((t)=>!t))throw Error("empty step");var Ea={};for(let[t,e]of Object.entries(Pn))for(let n of e)Ea["w_"+n.id]={gnd:"gnd",bat:"bat",v33:"v33"}[t]||"sig";for(let t of m0)Ea[t]="cab";var Ma=new Set,Kd=new Set,Ta=ug({G:od,P:st,loose:Fc,tags:E0,STEPS:ze,onPlay:(t,e)=>dispatchEvent(new CustomEvent("guide",{detail:[t,e]}))}),EM=Ta.onPose;Ta.onPose=(t,e)=>EM((n)=>{for(let i of Kd)st[i].visible=n.includes(i);Kd.clear(),t(n)},()=>{if(e(),!document.body.classList.contains("ckon")){for(let n in Ea)if(Ma.has(Ea[n])&&st[n].visible)st[n].visible=!1,Kd.add(n)}});var AM=(t,e=()=>!0)=>(Pn[t]||_s[t]).filter(e).map((n)=>("to"in n)?{...n}:{id:n.id,col:n.col,net:n.net,bare:n.bare,top:n.top,a:n.a,b:n.b,bend:n.bend,mm:Lg(n)});window.B1=Object.assign(Rg(Ta),{N:TM,SCENE:ff,fault:bg,LEAD:bn,DM:On,CHECKS:_n,rowsOf:AM,LEGS:Zr,H:Sn,SIDE:["Top: 1 on the left, A in front","Underside: 1 on the left, A at the back"],hidden:Ma,job(t){Ma.has(t)?Ma.delete(t):Ma.add(t),Ta.repose()},jobs:(t)=>[...new Set(ze[t].on.map((e)=>Ea[e]).filter(Boolean))],turn(t){return ze[t].flip=ze[t].flip?0:1,Ta.home(),ze[t].flip}});})();
