(()=>{var rp="188",ss={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},op=0,mh=1,ap=2;var wo=1,ll=2,Lr=3,Nr=0,fn=1,Wn=2,Fs=0,To=1,gh=2,_h=3,xh=4,lp=5;var Ur=100,cp=101,hp=102,up=103,dp=104,fp=200,pp=201,mp=202,gp=203,_p=204,xp=205,vp=206,yp=207,bp=208,Sp=209,Mp=210,wp=211,Tp=212,Ep=213,Ap=214,Rp=0,Cp=1,Pp=2,vh=3,Ip=4,Dp=5,Lp=6,Np=7,Up=0,Op=1,Fp=2,xi=0,yh=1,bh=2,Sh=3,Eo=4,Mh=5,wh=6,Th=7;var Bs=301,os=302,Ao=303,Ro=304,Bp=1000,cl=1001,kp=1002,Nn=1003,hl=1004;var Eh=1005;var Xn=1006,zp=1007;var Or=1008;var ai=1009,Gp=1010,Hp=1011,Co=1012,Ah=1013,as=1014,vi=1015,yi=1016,Rh=1017,Ch=1018,ks=1020,Vp=35902,Wp=35899,Xp=1021,qp=1022,zi=1023,zs=1026,Gi=1027,Yp=1028,Ph=1029,Gs=1030,Ih=1031;var Dh=1033,ul=33776,dl=33777,fl=33778,pl=33779,Lh=35840,Nh=35841,Uh=35842,Oh=35843,Fh=36196,Bh=37492,kh=37496,zh=37488,Gh=37489,ml=37490,Hh=37491,Vh=37808,Wh=37809,Xh=37810,qh=37811,Yh=37812,Zh=37813,$h=37814,Jh=37815,Kh=37816,jh=37817,Qh=37818,tu=37819,eu=37820,nu=37821,iu=36492,su=36494,ru=36495,ou=36283,au=36284,gl=36285,lu=36286;var cu=0,Zp=1,Hs="",_l="srgb",hu="srgb-linear",uu="linear",Pe="srgb";var $p=512,Jp=513,Kp=514,du=515,jp=516,Qp=517,fu=518,pu=519;var mu="300 es",gu=2000;function Z0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var $0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")$0.Float16Array=Float16Array;function J0(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function vo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function tm(){let t=vo("canvas");return t.style.display="block",t}var wf={},Pr=null;function _u(...t){let e="THREE."+t.shift();if(Pr)Pr("log",e,...t);else console.log(e,...t)}function em(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function te(...t){t=em(t);let e="THREE."+t.shift();if(Pr)Pr("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Qt(...t){t=em(t);let e="THREE."+t.shift();if(Pr)Pr("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function mi(...t){let e=t.join(" ");if(e in wf)return;wf[e]=!0,te(...t)}function nm(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var im={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class bi{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tf=1234567,mo=Math.PI/180,Ir=180/Math.PI;function Vs(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[t&255]+hn[t>>8&255]+hn[t>>16&255]+hn[t>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[n&63|128]+hn[n>>8&255]+"-"+hn[n>>16&255]+hn[n>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function ae(t,e,n){return Math.max(e,Math.min(n,t))}function xu(t,e){return(t%e+e)%e}function K0(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function j0(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function go(t,e,n){return(1-n)*t+n*e}function Q0(t,e,n,i){return go(t,e,1-Math.exp(-n*i))}function t_(t,e=1){return e-Math.abs(xu(t,e*2)-e)}function e_(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function n_(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function i_(t,e){return t+Math.floor(Math.random()*(e-t+1))}function s_(t,e){return t+Math.random()*(e-t)}function r_(t){return t*(0.5-Math.random())}function o_(t){if(t!==void 0)Tf=t;let e=Tf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function a_(t){return t*mo}function l_(t){return t*Ir}function c_(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function h_(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function Po(t){return Math.pow(2,Math.floor(Math.log2(t)))}function u_(t,e,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),m=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":t.set(a*h,l*d,l*u,a*c);break;case"YZY":t.set(l*u,a*h,l*d,a*c);break;case"ZXZ":t.set(l*d,l*u,a*h,a*c);break;case"XZX":t.set(a*h,l*x,l*m,a*c);break;case"YXY":t.set(l*m,a*h,l*x,a*c);break;case"ZYZ":t.set(l*x,l*m,a*h,a*c);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vu(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sm(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=vu(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function rm(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=vu(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var yu={DEG2RAD:mo,RAD2DEG:Ir,generateUUID:Vs,clamp:ae,euclideanModulo:xu,mapLinear:K0,inverseLerp:j0,lerp:go,damp:Q0,pingpong:t_,smoothstep:e_,smootherstep:n_,randInt:i_,randFloat:s_,randFloatSpread:r_,seededRandom:o_,degToRad:a_,radToDeg:l_,isPowerOfTwo:c_,ceilPowerOfTwo:h_,floorPowerOfTwo:Po,setQuaternionFromProperEuler:u_,normalize:rm,denormalize:sm};class ht{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],m=s[r+2],x=s[r+3];if(h!==x||a!==d||l!==u||c!==m){let S=a*d+l*u+c*m+h*x;if(S<0)d=-d,u=-u,m=-m,x=-x,S=-S;let p=1-o;if(S<0.9995){let g=Math.acos(S),w=Math.sin(g);p=Math.sin(p*g)/w,o=Math.sin(o*g)/w,a=a*p+d*o,l=l*p+u*o,c=c*p+m*o,h=h*p+x*o}else{a=a*p+d*o,l=l*p+u*o,c=c*p+m*o,h=h*p+x*o;let g=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=g,l*=g,c*=g,h*=g}}t[e]=a,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],m=s[r+3];return t[e]=o*m+c*h+a*u-l*d,t[e+1]=a*m+c*d+l*h-o*u,t[e+2]=l*m+c*u+o*d-a*h,t[e+3]=c*m-o*h-a*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),d=a(n/2),u=a(i/2),m=a(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*m,this._y=l*u*h-d*c*m,this._z=l*c*m+d*u*h,this._w=l*c*h-d*u*m;break;case"YXZ":this._x=d*c*h+l*u*m,this._y=l*u*h-d*c*m,this._z=l*c*m-d*u*h,this._w=l*c*h+d*u*m;break;case"ZXY":this._x=d*c*h-l*u*m,this._y=l*u*h+d*c*m,this._z=l*c*m+d*u*h,this._w=l*c*h-d*u*m;break;case"ZYX":this._x=d*c*h-l*u*m,this._y=l*u*h+d*c*m,this._z=l*c*m-d*u*h,this._w=l*c*h+d*u*m;break;case"YZX":this._x=d*c*h+l*u*m,this._y=l*u*h+d*c*m,this._z=l*c*m-d*u*h,this._w=l*c*h-d*u*m;break;case"XZY":this._x=d*c*h-l*u*m,this._y=l*u*h-d*c*m,this._z=l*c*m+d*u*h,this._w=l*c*h+d*u*m;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10],d=n+o+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-a)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>o&&n>h){let u=2*Math.sqrt(1+n-o-h);this._w=(c-a)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(a+c)/u}else{let u=2*Math.sqrt(1+h-n-o);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(a+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:o,_y:a,_z:l,_w:c}=e;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,o=this.dot(t);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-e;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,e=Math.sin(e*l)/c,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ef.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ef.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=t,l=2*(r*i-o*n),c=2*(o*e-s*i),h=2*(s*n-r*e);return this.x=e+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:o,z:a}=e;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hc.copy(this).projectOnVector(t),this.sub(Hc)}reflect(t){return this.sub(Hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Hc=new N,Ef=new vn;class ie{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l)}set(t,e,n,i,s,r,o,a,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],m=n[8],x=i[0],S=i[3],p=i[6],g=i[1],w=i[4],T=i[7],M=i[2],C=i[5],A=i[8];return s[0]=r*x+o*g+a*M,s[3]=r*S+o*w+a*C,s[6]=r*p+o*T+a*A,s[1]=l*x+c*g+h*M,s[4]=l*S+c*w+h*C,s[7]=l*p+c*T+h*A,s[2]=d*x+u*g+m*M,s[5]=d*S+u*w+m*C,s[8]=d*p+u*T+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=c*r-o*l,d=o*a-c*s,u=l*s-r*a,m=e*h+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=h*x,t[1]=(i*l-c*n)*x,t[2]=(o*n-i*r)*x,t[3]=d*x,t[4]=(c*e-i*a)*x,t[5]=(i*s-o*e)*x,t[6]=u*x,t[7]=(n*a-l*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+t,-i*l,i*a,-i*(-l*r+a*o)+o+e,0,0,1),this}scale(t,e){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(t,e)),this}rotate(t){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-t)),this}translate(t,e){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Vc=new ie,Af=new ie().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Rf=new ie().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function d_(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var xe=d_();function ki(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function Cr(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var mr;class bu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(mr===void 0)mr=vo("canvas");mr.width=t.width,mr.height=t.height;let i=mr.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=mr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ki(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(ki(e[n]/255)*255);else e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var f_=0;class Io{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=Vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(Wc(i[r].image));else s.push(Wc(i[r]))}else s=Wc(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function Wc(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return bu.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return te("Texture: Unable to serialize Texture."),{}}var p_=0,Xc=new N;class nn extends bi{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=nn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=Vs(),this.name="",this.source=new Io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=300;nn.DEFAULT_ANISOTROPY=1;class Ne{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,o=0.1,a=t.elements,l=a[0],c=a[4],h=a[8],d=a[1],u=a[5],m=a[9],x=a[2],S=a[6],p=a[10];if(Math.abs(c-d)<0.01&&Math.abs(h-x)<0.01&&Math.abs(m-S)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+x)<0.1&&Math.abs(m+S)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,T=(u+1)/2,M=(p+1)/2,C=(c+d)/4,A=(h+x)/4,f=(m+S)/4;if(w>T&&w>M)if(w<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(w),i=C/n,s=A/n;else if(T>M)if(T<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(T),n=C/i,s=f/i;else if(M<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(M),n=A/s,i=f/s;return this.set(n,i,s,e),this}let g=Math.sqrt((S-m)*(S-m)+(h-x)*(h-x)+(d-c)*(d-c));if(Math.abs(g)<0.001)g=1;return this.x=(S-m)/g,this.y=(h-x)/g,this.z=(d-c)/g,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Su extends bi{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new nn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=t,a.height=e,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Io(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qn extends Su{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class xl extends nn{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mu extends nn{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ae{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,o,a,l,c,h,d,u,m,x,S){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l,c,h,d,u,m,x,S)}set(t,e,n,i,s,r,o,a,l,c,h,d,u,m,x,S){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=a,p[2]=l,p[6]=c,p[10]=h,p[14]=d,p[3]=u,p[7]=m,p[11]=x,p[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ae().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/gr.setFromMatrixColumn(t,0).length(),s=1/gr.setFromMatrixColumn(t,1).length(),r=1/gr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=r*c,u=r*h,m=o*c,x=o*h;e[0]=a*c,e[4]=-a*h,e[8]=l,e[1]=u+m*l,e[5]=d-x*l,e[9]=-o*a,e[2]=x-d*l,e[6]=m+u*l,e[10]=r*a}else if(t.order==="YXZ"){let d=a*c,u=a*h,m=l*c,x=l*h;e[0]=d+x*o,e[4]=m*o-u,e[8]=r*l,e[1]=r*h,e[5]=r*c,e[9]=-o,e[2]=u*o-m,e[6]=x+d*o,e[10]=r*a}else if(t.order==="ZXY"){let d=a*c,u=a*h,m=l*c,x=l*h;e[0]=d-x*o,e[4]=-r*h,e[8]=m+u*o,e[1]=u+m*o,e[5]=r*c,e[9]=x-d*o,e[2]=-r*l,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let d=r*c,u=r*h,m=o*c,x=o*h;e[0]=a*c,e[4]=m*l-u,e[8]=d*l+x,e[1]=a*h,e[5]=x*l+d,e[9]=u*l-m,e[2]=-l,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let d=r*a,u=r*l,m=o*a,x=o*l;e[0]=a*c,e[4]=x-d*h,e[8]=m*h+u,e[1]=h,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=u*h+m,e[10]=d-x*h}else if(t.order==="XZY"){let d=r*a,u=r*l,m=o*a,x=o*l;e[0]=a*c,e[4]=-h,e[8]=l*c,e[1]=d*h+x,e[5]=r*c,e[9]=u*h-m,e[2]=m*h-u,e[6]=o*c,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(m_,t,g_)}lookAt(t,e,n){let i=this.elements;if(Dn.subVectors(t,e),Dn.lengthSq()===0)Dn.z=1;if(Dn.normalize(),ts.crossVectors(n,Dn),ts.lengthSq()===0){if(Math.abs(n.z)===1)Dn.x+=0.0001;else Dn.z+=0.0001;Dn.normalize(),ts.crossVectors(n,Dn)}return ts.normalize(),Da.crossVectors(Dn,ts),i[0]=ts.x,i[4]=Da.x,i[8]=Dn.x,i[1]=ts.y,i[5]=Da.y,i[9]=Dn.y,i[2]=ts.z,i[6]=Da.z,i[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],m=n[2],x=n[6],S=n[10],p=n[14],g=n[3],w=n[7],T=n[11],M=n[15],C=i[0],A=i[4],f=i[8],b=i[12],_=i[1],R=i[5],I=i[9],U=i[13],P=i[2],L=i[6],k=i[10],J=i[14],z=i[3],tt=i[7],H=i[11],q=i[15];return s[0]=r*C+o*_+a*P+l*z,s[4]=r*A+o*R+a*L+l*tt,s[8]=r*f+o*I+a*k+l*H,s[12]=r*b+o*U+a*J+l*q,s[1]=c*C+h*_+d*P+u*z,s[5]=c*A+h*R+d*L+u*tt,s[9]=c*f+h*I+d*k+u*H,s[13]=c*b+h*U+d*J+u*q,s[2]=m*C+x*_+S*P+p*z,s[6]=m*A+x*R+S*L+p*tt,s[10]=m*f+x*I+S*k+p*H,s[14]=m*b+x*U+S*J+p*q,s[3]=g*C+w*_+T*P+M*z,s[7]=g*A+w*R+T*L+M*tt,s[11]=g*f+w*I+T*k+M*H,s[15]=g*b+w*U+T*J+M*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],l=t[13],c=t[2],h=t[6],d=t[10],u=t[14],m=t[3],x=t[7],S=t[11],p=t[15],g=a*u-l*d,w=o*u-l*h,T=o*d-a*h,M=r*u-l*c,C=r*d-a*c,A=r*h-o*c;return e*(x*g-S*w+p*T)-n*(m*g-S*M+p*C)+i*(m*w-x*M+p*A)-s*(m*T-x*C+S*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],a=t[2],l=t[6],c=t[10];return e*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=t[9],d=t[10],u=t[11],m=t[12],x=t[13],S=t[14],p=t[15],g=e*o-n*r,w=e*a-i*r,T=e*l-s*r,M=n*a-i*o,C=n*l-s*o,A=i*l-s*a,f=c*x-h*m,b=c*S-d*m,_=c*p-u*m,R=h*S-d*x,I=h*p-u*x,U=d*p-u*S,P=g*U-w*I+T*R+M*_-C*b+A*f;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return t[0]=(o*U-a*I+l*R)*L,t[1]=(i*I-n*U-s*R)*L,t[2]=(x*A-S*C+p*M)*L,t[3]=(d*C-h*A-u*M)*L,t[4]=(a*_-r*U-l*b)*L,t[5]=(e*U-i*_+s*b)*L,t[6]=(S*T-m*A-p*w)*L,t[7]=(c*A-d*T+u*w)*L,t[8]=(r*I-o*_+l*f)*L,t[9]=(n*_-e*I-s*f)*L,t[10]=(m*C-x*T+p*g)*L,t[11]=(h*T-c*C-u*g)*L,t[12]=(o*b-r*R-a*f)*L,t[13]=(e*R-n*b+i*f)*L,t[14]=(x*w-m*M-S*g)*L,t[15]=(c*M-h*w+d*g)*L,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:o,z:a}=t,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=e,l=s+s,c=r+r,h=o+o,d=s*l,u=s*c,m=s*h,x=r*c,S=r*h,p=o*h,g=a*l,w=a*c,T=a*h,{x:M,y:C,z:A}=n;return i[0]=(1-(x+p))*M,i[1]=(u+T)*M,i[2]=(m-w)*M,i[3]=0,i[4]=(u-T)*C,i[5]=(1-(d+p))*C,i[6]=(S+g)*C,i[7]=0,i[8]=(m+w)*A,i[9]=(S-g)*A,i[10]=(1-(d+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=gr.set(i[0],i[1],i[2]).length(),o=gr.set(i[4],i[5],i[6]).length(),a=gr.set(i[8],i[9],i[10]).length();if(s<0)r=-r;ii.copy(this);let l=1/r,c=1/o,h=1/a;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=c,ii.elements[5]*=c,ii.elements[6]*=c,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,e.setFromRotationMatrix(ii),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),m,x;if(a)m=s/(r-s),x=r*s/(r-s);else if(o===2000)m=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(o===2001)m=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),m,x;if(a)m=1/(r-s),x=r/(r-s);else if(o===2000)m=-2/(r-s),x=-(r+s)/(r-s);else if(o===2001)m=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var gr=new N,ii=new Ae,m_=new N(0,0,0),g_=new N(1,1,1),ts=new N,Da=new N,Dn=new N,Cf=new Ae,Pf=new vn;class _i{constructor(t=0,e=0,n=0,i=_i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(e){case"XYZ":if(this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ae(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,u),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ae(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,u);break;case"XZY":if(this._z=Math.asin(-ae(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return Cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_i.DEFAULT_ORDER="XYZ";class vl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var __=0,If=new N,_r=new vn,Li=new Ae,La=new N,ao=new N,x_=new N,v_=new vn,Df=new N(1,0,0),Lf=new N(0,1,0),Nf=new N(0,0,1),Uf={type:"added"},y_={type:"removed"},xr={type:"childadded",child:null},qc={type:"childremoved",child:null},Yc=!0,Zc=!0;class xn extends bi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();let t=new N,e=new _i,n=new vn,i=new N(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ae},normalMatrix:{value:new ie}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=Yc,this.matrixWorldAutoUpdate=Zc,this.matrixWorldNeedsUpdate=!1,this.layers=new vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(Df,t)}rotateY(t){return this.rotateOnAxis(Lf,t)}rotateZ(t){return this.rotateOnAxis(Nf,t)}translateOnAxis(t,e){return If.copy(t).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Df,t)}translateY(t){return this.translateOnAxis(Lf,t)}translateZ(t){return this.translateOnAxis(Nf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)La.copy(t);else La.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Li.lookAt(ao,La,this.up);else Li.lookAt(La,ao,this.up);if(this.quaternion.setFromRotationMatrix(Li),i)Li.extractRotation(i.matrixWorld),_r.setFromRotationMatrix(Li),this.quaternion.premultiply(_r.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Qt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uf),xr.child=t,this.dispatchEvent(xr),xr.child=null;else Qt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(y_),qc.child=t,this.dispatchEvent(qc),qc.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld);return t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uf),xr.child=t,this.dispatchEvent(xr),xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,t,x_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,v_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(t);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(t.shapes,h)}else s(t.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),l=r(t.textures),c=r(t.images),h=r(t.shapes),d=r(t.skeletons),u=r(t.animations),m=r(t.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(m.length>0)n.nodes=m}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc=t}}xn.DEFAULT_UP=new N(0,1,0);class ge extends xn{constructor(){super();this.isGroup=!0,this.type="Group"}}var b_={type:"move"};class Do{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let x of t.hand.values()){let S=e.getJointPose(x,n),p=this._getHandJoint(l,x);if(S!==null)p.matrix.fromArray(S.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=S.radius;p.visible=S!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,m=0.005;if(l.inputState.pinching&&d>u+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&d<=u-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(a!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(o!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(b_)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function $c(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class ue{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=xe.workingColorSpace){if(t=xu(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=$c(r,s,t+0.3333333333333333),this.g=$c(r,s,t),this.b=$c(r,s,t-0.3333333333333333)}return xe.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)te("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=om[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else te("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return xe.workingToColorSpace(un.copy(this),t),Math.round(ae(un.r*255,0,255))*65536+Math.round(ae(un.g*255,0,255))*256+Math.round(ae(un.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(un.copy(this),e);let{r:n,g:i,b:s}=un,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=0.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return t.h=a,t.s=l,t.l=c,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t="srgb"){xe.workingToColorSpace(un.copy(this),t);let{r:e,g:n,b:i}=un;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(si),t.getHSL(Cs),si.s===0)si.h=Cs.h;if(Cs.s===0)Cs.h=si.h;let n=go(si.h,Cs.h,e),i=go(si.s,Cs.s,e),s=go(si.l,Cs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var un=new ue;ue.NAMES=om;class Fr extends xn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var ri=new N,Ni=new N,Jc=new N,Ui=new N,vr=new N,yr=new N,Of=new N,Kc=new N,jc=new N,Qc=new N,th=new Ne,eh=new Ne,nh=new Ne;class Bi{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ri.subVectors(t,e),i.cross(ri);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ri.subVectors(i,e),Ni.subVectors(n,e),Jc.subVectors(t,e);let r=ri.dot(ri),o=ri.dot(Ni),a=ri.dot(Jc),l=Ni.dot(Ni),c=Ni.dot(Jc),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*a-o*c)*d,m=(r*c-o*a)*d;return s.set(1-u-m,m,u)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Ui)===null)return!1;return Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,i,s,r,o,a){if(this.getBarycoord(t,e,n,i,Ui)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Ui.x),a.addScaledVector(r,Ui.y),a.addScaledVector(o,Ui.z),a}static getInterpolatedAttribute(t,e,n,i,s,r){return th.setScalar(0),eh.setScalar(0),nh.setScalar(0),th.fromBufferAttribute(t,e),eh.fromBufferAttribute(t,n),nh.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(th,s.x),r.addScaledVector(eh,s.y),r.addScaledVector(nh,s.z),r}static isFrontFacing(t,e,n,i){return ri.subVectors(n,e),Ni.subVectors(t,e),ri.cross(Ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ri.cross(Ni).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Bi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Bi.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Bi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;vr.subVectors(i,n),yr.subVectors(s,n),Kc.subVectors(t,n);let a=vr.dot(Kc),l=yr.dot(Kc);if(a<=0&&l<=0)return e.copy(n);jc.subVectors(t,i);let c=vr.dot(jc),h=yr.dot(jc);if(c>=0&&h<=c)return e.copy(i);let d=a*h-c*l;if(d<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),e.copy(n).addScaledVector(vr,r);Qc.subVectors(t,s);let u=vr.dot(Qc),m=yr.dot(Qc);if(m>=0&&u<=m)return e.copy(s);let x=u*l-a*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(yr,o);let S=c*m-u*h;if(S<=0&&h-c>=0&&u-m>=0)return Of.subVectors(s,i),o=(h-c)/(h-c+(u-m)),e.copy(i).addScaledVector(Of,o);let p=1/(S+x+d);return r=x*p,o=d*p,e.copy(n).addScaledVector(vr,r).addScaledVector(yr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Hi{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(t.isMesh===!0)t.getVertexPosition(r,oi);else oi.fromBufferAttribute(s,r);oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Na.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Na.copy(n.boundingBox)}Na.applyMatrix4(t.matrixWorld),this.union(Na)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(lo),Ua.subVectors(this.max,lo),br.subVectors(t.a,lo),Sr.subVectors(t.b,lo),Mr.subVectors(t.c,lo),!ih(S_,br,Sr,Mr,Ua))return!1;es.subVectors(Sr,br),ns.subVectors(Mr,Sr),Ps.subVectors(br,Mr);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-Ps.z,Ps.y,es.z,0,-es.x,ns.z,0,-ns.x,Ps.z,0,-Ps.x,-es.y,es.x,0,-ns.y,ns.x,0,-Ps.y,Ps.x,0];if(!ih(e,br,Sr,Mr,Ua))return!1;return Oa.crossVectors(es,ns),e=[Oa.x,Oa.y,Oa.z],ih(e,br,Sr,Mr,Ua)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(oi).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Oi=[new N,new N,new N,new N,new N,new N,new N,new N],oi=new N,Na=new Hi,br=new N,Sr=new N,Mr=new N,es=new N,ns=new N,Ps=new N,lo=new N,Ua=new N,Oa=new N,Is=new N,S_=[1,0,0,0,1,0,0,0,1];function ih(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){Is.fromArray(t,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=e.dot(Is),c=n.dot(Is),h=i.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var We=new N,Fa=new ht,M_=0;class gi extends bi{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?vu(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fa.fromBufferAttribute(this,e),Fa.applyMatrix3(t),this.setXY(e,Fa.x,Fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rm(t,this.array)}}class yl extends gi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class bl extends gi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Le extends gi{constructor(t,e,n){super(new Float32Array(t),e,n)}}var w_=new Hi,co=new N,sh=new N;class Ws{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else w_.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;co.subVectors(t,this.center);let e=co.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(co,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(co.copy(t.center).add(sh)),this.expandByPoint(co.copy(t.center).sub(sh));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var T_=0,Hn=new Ae,rh=new xn,wr=new N,Ln=new Hi,ho=new Hi,fi=new N,Ba=new N,ka=new N;class wn extends bi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Z0(t))?bl:yl)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ie().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return rh.lookAt(t),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Hi;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Ln.setFromBufferAttribute(s),this.morphTargetsRelative)Ba.addVectors(this.boundingBox.min,Ln.min),ka.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Ba),this.boundingBox.expandByPoint(ka);else this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ws;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];if(ho.setFromBufferAttribute(o),this.morphTargetsRelative)Ba.addVectors(Ln.min,ho.min),ka.addVectors(Ln.max,ho.max),Ln.expandByPoint(Ba),Ln.expandByPoint(ka);else Ln.expandByPoint(ho.min),Ln.expandByPoint(ho.max)}Ln.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)fi.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(fi));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(fi.fromBufferAttribute(o,l),a)wr.fromBufferAttribute(t,l),fi.add(wr);i=Math.max(i,n.distanceToSquared(fi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new gi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let b=0;b<n.count;b++)o[b]=new N,a[b]=new N;let c=new N,h=new N,d=new N,u=new ht,m=new ht,x=new ht,S=new N,p=new N;function g(b,_,R){l[b]=l[_]=l[R]=1,c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,_),d.fromBufferAttribute(n,R),u.fromBufferAttribute(s,b),m.fromBufferAttribute(s,_),x.fromBufferAttribute(s,R),h.sub(c),d.sub(c),m.sub(u),x.sub(u);let I=1/(m.x*x.y-x.x*m.y);if(!isFinite(I))return;S.copy(h).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(I),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(I),o[b].add(S),o[_].add(S),o[R].add(S),a[b].add(p),a[_].add(p),a[R].add(p)}let w=this.groups;if(w.length===0)w=[{start:0,count:t.count}];for(let b=0,_=w.length;b<_;++b){let R=w[b],{start:I,count:U}=R;for(let P=I,L=Math.min(t.count,I+U);P<L;P+=3)g(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let T=new N,M=new N,C=new N,A=new N;function f(b){C.fromBufferAttribute(i,b),A.copy(C);let _=o[b];if(T.copy(_),T.sub(C.multiplyScalar(C.dot(_))).normalize(),T.lengthSq()===0){if(Math.abs(A.x)<0.9)T.set(1,0,0);else T.set(0,1,0);T.crossVectors(A,T).normalize()}M.crossVectors(A,_);let I=M.dot(a[b])<0?-1:1;r.setXYZW(b,T.x,T.y,T.z,I)}for(let b=0,_=n.count;b<_;++b)if(l[b])f(b);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new gi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new N,s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),x=t.getX(d+1),S=t.getX(d+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,S),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,m),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),o.add(c),a.add(c),l.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fi.fromBufferAttribute(t,e),fi.normalize(),t.setXYZ(e,fi.x,fi.y,fi.z)}toNonIndexed(){function t(o,a){let{array:l,itemSize:c,normalized:h}=o,d=new l.constructor(a.length*c),u=0,m=0;for(let x=0,S=a.length;x<S;x++){if(o.isInterleavedBufferAttribute)u=a[x]*o.data.stride+o.offset;else u=a[x]*c;for(let p=0;p<c;p++)d[m++]=l[u++]}return new gi(d,c,h)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new wn,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=t(a,n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=t(d,n);a.push(u)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)t[l]=a[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let a in n){let l=n[a];t.data.attributes[a]=l.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(t.data))}if(c.length>0)i[a]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)t.data.boundingSphere=o.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=t.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var oh=new N,E_=new N,A_=new ie;class Vn{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=oh.subVectors(n,e).cross(E_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(oh),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||A_.getNormalMatrix(t),i=this.coplanarPoint(oh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var R_=0;class ls extends bi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:R_++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new ue().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new Vn().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ht().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Fi=new N,ah=new N,za=new N,Ga=new N;class Lo{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){ah.copy(t).add(e).multiplyScalar(0.5),za.copy(e).sub(t).normalize(),Ga.copy(this.origin).sub(ah);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(za),o=Ga.dot(this.direction),a=-Ga.dot(za),l=Ga.lengthSq(),c=Math.abs(1-r*r),h,d,u,m;if(c>0)if(h=r*a-o,d=r*o-a,m=s*c,h>=0)if(d>=-m)if(d<=m){let x=1/c;h*=x,d*=x,u=h*(h+r*d+2*o)+d*(r*h+d+2*a)+l}else d=s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;else d=-s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;else if(d<=-m)h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-a),s),u=-h*h+d*(d+2*a)+l;else if(d<=m)h=0,d=Math.min(Math.max(-s,-a),s),u=d*(d+2*a)+l;else h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-a),s),u=-h*h+d*(d+2*a)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(ah).addScaledVector(za,d);return u}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),i=Fi.dot(Fi)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,e);return this.at(o,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l;else n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l;if(c>=0)s=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c;else s=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(t.min.z-d.z)*h,a=(t.max.z-d.z)*h;else o=(t.max.z-d.z)*h,a=(t.min.z-d.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,h=t.x-r.x,d=t.y-r.y,u=t.z-r.z,m=e.x-r.x,x=e.y-r.y,S=e.z-r.z,p=n.x-r.x,g=n.y-r.y,w=n.z-r.z,T=Math.abs(a),M=Math.abs(l),C=Math.abs(c),A,f,b,_,R,I,U,P,L,k,J,z;if(T>=M&&T>=C)if(b=a,I=h,L=m,z=p,a>=0)A=l,f=c,_=d,R=u,U=x,P=S,k=g,J=w;else A=c,f=l,_=u,R=d,U=S,P=x,k=w,J=g;else if(M>=C)if(b=l,I=d,L=x,z=g,l>=0)A=c,f=a,_=u,R=h,U=S,P=m,k=w,J=p;else A=a,f=c,_=h,R=u,U=m,P=S,k=p,J=w;else if(b=c,I=u,L=S,z=w,c>=0)A=a,f=l,_=h,R=d,U=m,P=x,k=p,J=g;else A=l,f=a,_=d,R=h,U=x,P=m,k=g,J=p;if(b===0)return null;let tt=A/b,H=f/b,q=1/b,yt=_-tt*I,_t=R-H*I,j=U-tt*L,lt=P-H*L,Dt=k-tt*z,ct=J-H*z,ut=Dt*lt-ct*j,dt=yt*ct-_t*Dt,Kt=j*_t-lt*yt;if(i){if(ut<0||dt<0||Kt<0)return null}else if((ut<0||dt<0||Kt<0)&&(ut>0||dt>0||Kt>0))return null;let Gt=ut+dt+Kt;if(Gt===0)return null;let Ot=q*(ut*I+dt*L+Kt*z);if(Gt>0?Ot<0:Ot>0)return null;return this.at(Ot/Gt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class cs extends ls{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Ff=new Ae,Ds=new Lo,Ha=new Ws,Bf=new N,Va=new N,Wa=new N,Xa=new N,kf=new N,zf=new N,Gf=new N,qa=new ht,Ya=new ht,Za=new ht,lh=new Ne,$a=new Ne,Hf=new N,Ja=new N;class ke extends xn{constructor(t=new wn,e=new cs){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){$a.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=a[l];if(h===0)continue;if(lh.fromBufferAttribute(r[l],e),o)$a.addScaledVector(lh,h);else $a.addScaledVector(lh.sub(n),h)}n.add($a)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ds.copy(t.ray).recast(t.near),Ha.containsPoint(Ds.origin)===!1){if(Ds.intersectSphere(Ha,Bf)===null)return;if(Ds.origin.distanceToSquared(Bf)>(t.far-t.near)**2)return}if(Ff.copy(s).invert(),Ds.copy(t.ray).applyMatrix4(Ff),n.boundingBox!==null){if(Ds.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Ds)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(o!==null)if(Array.isArray(r))for(let m=0,x=d.length;m<x;m++){let S=d[m],p=r[S.materialIndex],g=Math.max(S.start,u.start),w=Math.min(o.count,Math.min(S.start+S.count,u.start+u.count));for(let T=g,M=w;T<M;T+=3){let C=o.getX(T),A=o.getX(T+1),f=o.getX(T+2);if(i=Ka(this,p,t,n,l,c,h,C,A,f),i)i.faceIndex=Math.floor(T/3),i.face.materialIndex=S.materialIndex,e.push(i)}}else{let m=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let S=m,p=x;S<p;S+=3){let g=o.getX(S),w=o.getX(S+1),T=o.getX(S+2);if(i=Ka(this,r,t,n,l,c,h,g,w,T),i)i.faceIndex=Math.floor(S/3),e.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let m=0,x=d.length;m<x;m++){let S=d[m],p=r[S.materialIndex],g=Math.max(S.start,u.start),w=Math.min(a.count,Math.min(S.start+S.count,u.start+u.count));for(let T=g,M=w;T<M;T+=3){let C=T,A=T+1,f=T+2;if(i=Ka(this,p,t,n,l,c,h,C,A,f),i)i.faceIndex=Math.floor(T/3),i.face.materialIndex=S.materialIndex,e.push(i)}}else{let m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let S=m,p=x;S<p;S+=3){let g=S,w=S+1,T=S+2;if(i=Ka(this,r,t,n,l,c,h,g,w,T),i)i.faceIndex=Math.floor(S/3),e.push(i)}}}}function C_(t,e,n,i,s,r,o,a){let l;if(e.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,e.side===0,a);if(l===null)return null;Ja.copy(a),Ja.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Ja);if(c<n.near||c>n.far)return null;return{distance:c,point:Ja.clone(),object:t}}function Ka(t,e,n,i,s,r,o,a,l,c){t.getVertexAttribute("position",a,Va),t.getVertexAttribute("position",l,Wa),t.getVertexAttribute("position",c,Xa);let h=C_(t,e,n,i,Va,Wa,Xa,Hf);if(h){let d=new N;if(Bi.getBarycoord(Hf,Va,Wa,Xa,d),s)t.getVertexAttribute("uv",a,qa),t.getVertexAttribute("uv",l,Ya),t.getVertexAttribute("uv",c,Za),h.uv=new ht().addScaledVector(qa,d.x).addScaledVector(Ya,d.y).addScaledVector(Za,d.z);if(r)t.getVertexAttribute("uv1",a,qa),t.getVertexAttribute("uv1",l,Ya),t.getVertexAttribute("uv1",c,Za),h.uv1=new ht().addScaledVector(qa,d.x).addScaledVector(Ya,d.y).addScaledVector(Za,d.z);if(o){if(t.getVertexAttribute("normal",a,kf),t.getVertexAttribute("normal",l,zf),t.getVertexAttribute("normal",c,Gf),h.normal=new N().addScaledVector(kf,d.x).addScaledVector(zf,d.y).addScaledVector(Gf,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a,b:l,c,normal:new N,materialIndex:0};Bi.getNormal(Va,Wa,Xa,u.normal),h.face=u,h.barycoord=d}return h}class Sl extends nn{constructor(t=null,e=1,n=1,i,s,r,o,a,l=1003,c=1003,h,d){super(null,r,o,a,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ol extends gi{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var Tr=new Ae,Vf=new Ae,ja=[],Wf=new Hi,P_=new Ae,uo=new ke,fo=new Ws;class Ml extends ke{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new ol(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,P_)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new Hi;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),Wf.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ws;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),fo.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(fo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(fo.copy(this.boundingSphere),fo.applyMatrix4(n),t.ray.intersectsSphere(fo)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Tr),Vf.multiplyMatrices(n,Tr),uo.matrixWorld=Vf,uo.raycast(t,ja);for(let r=0,o=ja.length;r<o;r++){let a=ja[r];a.instanceId=s,a.object=this,e.push(a)}ja.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Sl(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*t;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Ls=new Ws,I_=new ht(0.5,0.5),Qa=new N;class Us{constructor(t=new Vn,e=new Vn,n=new Vn,i=new Vn,s=new Vn,r=new Vn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],m=s[8],x=s[9],S=s[10],p=s[11],g=s[12],w=s[13],T=s[14],M=s[15];if(i[0].setComponents(l-r,u-c,p-m,M-g).normalize(),i[1].setComponents(l+r,u+c,p+m,M+g).normalize(),i[2].setComponents(l+o,u+h,p+x,M+w).normalize(),i[3].setComponents(l-o,u-h,p-x,M-w).normalize(),n)i[4].setComponents(a,d,S,T).normalize(),i[5].setComponents(l-a,u-d,p-S,M-T).normalize();else if(i[4].setComponents(l-a,u-d,p-S,M-T).normalize(),e===2000)i[5].setComponents(l+a,u+d,p+S,M+T).normalize();else if(e===2001)i[5].setComponents(a,d,S,T).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){Ls.center.set(0,0,0);let e=I_.distanceTo(t.center);return Ls.radius=0.7071067811865476+e,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Qa.x=i.normal.x>0?t.max.x:t.min.x,Qa.y=i.normal.y>0?t.max.y:t.min.y,Qa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Xf=new Ae;class wl{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(Xf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Us;n[i].setFromProjectionMatrix(Xf,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Us;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new wl().copy(this)}}class Tl extends nn{constructor(t=[],e=301,n,i,s,r,o,a,l,c){super(t,e,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class El extends nn{constructor(t,e,n,i,s,r,o,a,l){super(t,e,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class hs extends nn{constructor(t,e,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Io(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Al extends hs{constructor(t,e=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,o,a,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Rl extends nn{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Yn extends wn{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,r,s,0),m("z","y","x",1,-1,n,e,-t,r,s,1),m("x","z","y",1,1,t,n,e,i,r,2),m("x","z","y",1,-1,t,n,-e,i,r,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2));function m(x,S,p,g,w,T,M,C,A,f,b){let _=T/A,R=M/f,I=T/2,U=M/2,P=C/2,L=A+1,k=f+1,J=0,z=0,tt=new N;for(let H=0;H<k;H++){let q=H*R-U;for(let yt=0;yt<L;yt++){let _t=yt*_-I;tt[x]=_t*g,tt[S]=q*w,tt[p]=P,l.push(tt.x,tt.y,tt.z),tt[x]=0,tt[S]=0,tt[p]=C>0?1:-1,c.push(tt.x,tt.y,tt.z),h.push(yt/A),h.push(1-H/f),J+=1}}for(let H=0;H<f;H++)for(let q=0;q<A;q++){let yt=d+q+L*H,_t=d+q+L*(H+1),j=d+(q+1)+L*(H+1),lt=d+(q+1)+L*H;a.push(yt,_t,lt),a.push(_t,j,lt),z+=6}o.addGroup(u,z,b),u+=z,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Br extends wn{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],m=0,x=[],S=n/2,p=0;if(g(),r===!1){if(t>0)w(!0);if(e>0)w(!1)}this.setIndex(c),this.setAttribute("position",new Le(h,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(u,2));function g(){let T=new N,M=new N,C=0,A=(e-t)/n;for(let f=0;f<=s;f++){let b=[],_=f/s,R=_*(e-t)+t;for(let I=0;I<=i;I++){let U=I/i,P=U*a+o,L=Math.sin(P),k=Math.cos(P);M.x=R*L,M.y=-_*n+S,M.z=R*k,h.push(M.x,M.y,M.z),T.set(L,A,k).normalize(),d.push(T.x,T.y,T.z),u.push(U,1-_),b.push(m++)}x.push(b)}for(let f=0;f<i;f++)for(let b=0;b<s;b++){let _=x[b][f],R=x[b+1][f],I=x[b+1][f+1],U=x[b][f+1];if(t>0||b!==0)c.push(_,R,U),C+=3;if(e>0||b!==s-1)c.push(R,I,U),C+=3}l.addGroup(p,C,0),p+=C}function w(T){let M=m,C=new ht,A=new N,f=0,b=T===!0?t:e,_=T===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,S*_,0),d.push(0,_,0),u.push(0.5,0.5),m++;let R=m;for(let I=0;I<=i;I++){let P=I/i*a+o,L=Math.cos(P),k=Math.sin(P);A.x=b*k,A.y=S*_,A.z=b*L,h.push(A.x,A.y,A.z),d.push(0,_,0),C.x=L*0.5+0.5,C.y=k*0.5*_+0.5,u.push(C.x,C.y),m++}for(let I=0;I<i;I++){let U=M+I,P=R+I;if(T===!0)c.push(P,P+1,U);else c.push(P+1,P,U);f+=3}l.addGroup(p,f,T===!0?1:2),p+=f}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Br(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,u=(r-c)/d;return(i+u)/(s-1)}getTangent(t,e){let i=t-0.0001,s=t+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=e||(r.isVector2?new ht:new N);return a.copy(o).sub(r).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,i=[],s=[],r=[],o=new N,a=new Ae;for(let u=0;u<=t;u++){let m=u/t;i[u]=this.getTangentAt(m,new N)}s[0]=new N,r[0]=new N;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(d<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ae(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(a.makeRotationAxis(o,m))}r[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(ae(s[0].dot(s[t]),-1,1));if(u/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0)u=-u;for(let m=1;m<=t;m++)s[m].applyMatrix4(a.makeRotationAxis(i[m],u*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class No extends Zn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(t,e=new ht){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=a-this.aX,u=l-this.aY;a=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(a,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class wu extends No{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Tu(){let t=0,e=0,n=0,i=0;function s(r,o,a,l){t=r,e=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,m*=h,s(o,a,u,m)},calc:function(r){let o=r*r,a=o*r;return t+e*r+n*o+i*a}}}var qf=new N,Yf=new N,ch=new Tu,hh=new Tu,uh=new Tu;class Tn extends Zn{constructor(t=[],e=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else Yf.subVectors(i[0],i[1]).add(i[0]),l=Yf;let h=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else qf.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=qf;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,m=Math.pow(l.distanceToSquared(h),u),x=Math.pow(h.distanceToSquared(d),u),S=Math.pow(d.distanceToSquared(c),u);if(x<0.0001)x=1;if(m<0.0001)m=x;if(S<0.0001)S=x;ch.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,m,x,S),hh.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,m,x,S),uh.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,m,x,S)}else if(this.curveType==="catmullrom")ch.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),hh.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),uh.initCatmullRom(l.z,h.z,d.z,c.z,this.tension);return n.set(ch.calc(a),hh.calc(a),uh.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Zf(t,e,n,i,s){let r=(i-e)*0.5,o=(s-n)*0.5,a=t*t,l=t*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*t+n}function D_(t,e){let n=1-t;return n*n*e}function L_(t,e){return 2*(1-t)*t*e}function N_(t,e){return t*t*e}function _o(t,e,n,i){return D_(t,e)+L_(t,n)+N_(t,i)}function U_(t,e){let n=1-t;return n*n*n*e}function O_(t,e){let n=1-t;return 3*n*n*t*e}function F_(t,e){return 3*(1-t)*t*t*e}function B_(t,e){return t*t*t*e}function xo(t,e,n,i,s){return U_(t,e)+O_(t,n)+F_(t,i)+B_(t,s)}class Cl extends Zn{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(xo(t,i.x,s.x,r.x,o.x),xo(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Eu extends Zn{constructor(t=new N,e=new N,n=new N,i=new N){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(xo(t,i.x,s.x,r.x,o.x),xo(t,i.y,s.y,r.y,o.y),xo(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pl extends Zn{constructor(t=new ht,e=new ht){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uo extends Zn{constructor(t=new N,e=new N){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Il extends Zn{constructor(t=new ht,e=new ht,n=new ht){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(_o(t,i.x,s.x,r.x),_o(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dl extends Zn{constructor(t=new N,e=new N,n=new N){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(_o(t,i.x,s.x,r.x),_o(t,i.y,s.y,r.y),_o(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ll extends Zn{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Zf(o,a.x,l.x,c.x,h.x),Zf(o,a.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var al=Object.freeze({__proto__:null,ArcCurve:wu,CatmullRomCurve3:Tn,CubicBezierCurve:Cl,CubicBezierCurve3:Eu,EllipseCurve:No,LineCurve:Pl,LineCurve3:Uo,QuadraticBezierCurve:Il,QuadraticBezierCurve3:Dl,SplineCurve:Ll});class Oo extends Zn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new al[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,a=r.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];if(n&&n.equals(c))continue;e.push(c),n=c}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new al[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class yo extends Oo{constructor(t){super();if(this.type="Path",this.currentPoint=new ht,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Pl(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Il(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let o=new Cl(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ll(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+o,e+a,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,s,r,o,a),this}absellipse(t,e,n,i,s,r,o,a){let l=new No(t,e,n,i,s,r,o,a);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class us extends yo{constructor(t){super(t);this.uuid=Vs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new yo().fromJSON(i))}return this}}function k_(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=am(t,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i)r=W_(t,e,r,n);if(t.length>80*n){a=t[0],l=t[1];let h=a,d=l;for(let u=n;u<s;u+=n){let m=t[u],x=t[u+1];if(m<a)a=m;if(x<l)l=x;if(m>h)h=m;if(x>d)d=x}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return bo(r,o,n,a,l,c,0),o}function am(t,e,n,i,s){let r;if(s===ex(t,e,n,i)>0)for(let o=e;o<n;o+=i)r=$f(o/i|0,t[o],t[o+1],r);else for(let o=n-i;o>=e;o-=i)r=$f(o/i|0,t[o],t[o+1],r);if(r&&Dr(r,r.next))Mo(r),r=r.next;return r}function Os(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(Dr(n,n.next)||Fe(n.prev,n,n.next)===0)){if(Mo(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function bo(t,e,n,i,s,r,o){if(!t)return;if(!o&&r)$_(t,i,s,r);let a=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(r?G_(t,i,s,r):z_(t)){e.push(l.i,t.i,c.i),Mo(t),t=c.next,a=c.next;continue}if(t=c,t===a){if(!o)bo(Os(t),e,n,i,s,r,1);else if(o===1)t=H_(Os(t),e),bo(t,e,n,i,s,r,2);else if(o===2)V_(t,e,n,i,s,r);break}}}function z_(t){let e=t.prev,n=t,i=t.next;if(Fe(e,n,i)>=0)return!1;let s=e.x,r=n.x,o=i.x,a=e.y,l=n.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),m=Math.max(a,l,c),x=i.next;while(x!==e){if(x.x>=h&&x.x<=u&&x.y>=d&&x.y<=m&&po(s,a,r,l,o,c,x.x,x.y)&&Fe(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function G_(t,e,n,i){let s=t.prev,r=t,o=t.next;if(Fe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,m=Math.min(a,l,c),x=Math.min(h,d,u),S=Math.max(a,l,c),p=Math.max(h,d,u),g=fh(m,x,e,n,i),w=fh(S,p,e,n,i),{prevZ:T,nextZ:M}=t;while(T&&T.z>=g&&M&&M.z<=w){if(T.x>=m&&T.x<=S&&T.y>=x&&T.y<=p&&T!==s&&T!==o&&po(a,h,l,d,c,u,T.x,T.y)&&Fe(T.prev,T,T.next)>=0)return!1;if(T=T.prevZ,M.x>=m&&M.x<=S&&M.y>=x&&M.y<=p&&M!==s&&M!==o&&po(a,h,l,d,c,u,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}while(T&&T.z>=g){if(T.x>=m&&T.x<=S&&T.y>=x&&T.y<=p&&T!==s&&T!==o&&po(a,h,l,d,c,u,T.x,T.y)&&Fe(T.prev,T,T.next)>=0)return!1;T=T.prevZ}while(M&&M.z<=w){if(M.x>=m&&M.x<=S&&M.y>=x&&M.y<=p&&M!==s&&M!==o&&po(a,h,l,d,c,u,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function H_(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!Dr(i,s)&&cm(i,n,n.next,s)&&So(i,s)&&So(s,i))e.push(i.i,n.i,s.i),Mo(n),Mo(n.next),n=t=s;n=n.next}while(n!==t);return Os(n)}function V_(t,e,n,i,s,r){let o=t;do{let a=o.next.next;while(a!==o.prev){if(o.i!==a.i&&j_(o,a)){let l=hm(o,a);o=Os(o,o.next),l=Os(l,l.next),bo(o,e,n,i,s,r,0),bo(l,e,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==t)}function W_(t,e,n,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:t.length,c=am(t,a,l,i,!1);if(c===c.next)c.steiner=!0;s.push(K_(c))}s.sort(X_);for(let r=0;r<s.length;r++)n=q_(s[r],n);return n}function X_(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function q_(t,e){let n=Y_(t,e);if(!n)return e;let i=hm(n,t);return Os(i,i.next),Os(n,n.next)}function Y_(t,e){let n=e,{x:i,y:s}=t,r=-1/0,o;if(Dr(t,n))return n;do{if(Dr(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,o=n.x<n.next.x?n:n.next,d===i)return o}}n=n.next}while(n!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&lm(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(So(n,t)&&(d<h||d===h&&(n.x>o.x||n.x===o.x&&Z_(o,n))))o=n,h=d}n=n.next}while(n!==a);return o}function Z_(t,e){return Fe(t.prev,t,e.prev)<0&&Fe(e.next,t,t.next)<0}function $_(t,e,n,i){let s=t;do{if(s.z===0)s.z=fh(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,J_(s)}function J_(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let o=i,a=0;for(let c=0;c<n;c++)if(a++,o=o.nextZ,!o)break;let l=n;while(a>0||l>0&&o){if(a!==0&&(l===0||!o||i.z<=o.z))s=i,i=i.nextZ,a--;else s=o,o=o.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=o}r.nextZ=null,n*=2}while(e>1);return t}function fh(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function K_(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function lm(t,e,n,i,s,r,o,a){return(s-o)*(e-a)>=(t-o)*(r-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function po(t,e,n,i,s,r,o,a){return!(t===o&&e===a)&&lm(t,e,n,i,s,r,o,a)}function j_(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Q_(t,e)&&(So(t,e)&&So(e,t)&&tx(t,e)&&(Fe(t.prev,t,e.prev)||Fe(t,e.prev,e))||Dr(t,e)&&Fe(t.prev,t,t.next)>0&&Fe(e.prev,e,e.next)>0)}function Fe(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Dr(t,e){return t.x===e.x&&t.y===e.y}function cm(t,e,n,i){let s=el(Fe(t,e,n)),r=el(Fe(t,e,i)),o=el(Fe(n,i,t)),a=el(Fe(n,i,e));if(s!==r&&o!==a)return!0;if(s===0&&tl(t,n,e))return!0;if(r===0&&tl(t,i,e))return!0;if(o===0&&tl(n,t,i))return!0;if(a===0&&tl(n,e,i))return!0;return!1}function tl(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function el(t){return t>0?1:t<0?-1:0}function Q_(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&cm(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function So(t,e){return Fe(t.prev,t,t.next)<0?Fe(t,e,t.next)>=0&&Fe(t,t.prev,e)>=0:Fe(t,e,t.prev)<0||Fe(t,t.next,e)<0}function tx(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function hm(t,e){let n=ph(t.i,t.x,t.y),i=ph(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function $f(t,e,n,i){let s=ph(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Mo(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function ph(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ex(t,e,n,i){let s=0;for(let r=e,o=n-i;r<n;r+=i)s+=(t[o]-t[r])*(t[r+1]+t[o+1]),o=r;return s}class um{static triangulate(t,e,n=2){return k_(t,e,n)}}class Ns{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return Ns.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Jf(t),Kf(n,t);let r=t.length;e.forEach(Jf);for(let a=0;a<e.length;a++)i.push(r),r+=e[a].length,Kf(n,e[a]);let o=um.triangulate(n,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}}function Jf(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function Kf(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Nl extends wn{constructor(t=new us([new ht(0.5,0.5),new ht(-0.5,0.5),new ht(-0.5,-0.5),new ht(0.5,-0.5)]),e={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];r(l)}this.setAttribute("position",new Le(i,3)),this.setAttribute("uv",new Le(s,2)),this.computeVertexNormals();function r(o){let a=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:0.2,m=e.bevelSize!==void 0?e.bevelSize:u-0.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,S=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:nx,w,T=!1,M,C,A,f;if(p){w=p.getSpacedPoints(c),T=!0,d=!1;let et=p.isCatmullRomCurve3?p.closed:!1;M=p.computeFrenetFrames(c,et),C=new N,A=new N,f=new N}if(!d)S=0,u=0,m=0,x=0;let b=o.extractPoints(l),{shape:_,holes:R}=b;if(!Ns.isClockWise(_))_=_.reverse();for(let et=0,at=R.length;et<at;et++){let ft=R[et];if(Ns.isClockWise(ft))R[et]=ft.reverse()}function U(et){let Tt=et[0];for(let Et=1;Et<=et.length;Et++){let Wt=Et%et.length,Xt=et[Wt],he=Xt.x-Tt.x,fe=Xt.y-Tt.y,ye=he*he+fe*fe,F=Math.max(Math.abs(Xt.x),Math.abs(Xt.y),Math.abs(Tt.x),Math.abs(Tt.y)),Xe=0.000000000000000000010000000000000001*F*F;if(ye<=Xe){et.splice(Wt,1),Et--;continue}Tt=Xt}}U(_),R.forEach(U);let P=R.length,L=_;for(let et=0;et<P;et++){let at=R[et];_=_.concat(at)}function k(et,at,ft){if(!at)Qt("ExtrudeGeometry: vec does not exist");return et.clone().addScaledVector(at,ft)}let J=_.length;function z(et,at,ft){let Tt,Et,Wt,Xt=et.x-at.x,he=et.y-at.y,fe=ft.x-et.x,ye=ft.y-et.y,F=Xt*Xt+he*he,Xe=Xt*ye-he*fe;if(Math.abs(Xe)>Number.EPSILON){let re=Math.sqrt(F),Ge=Math.sqrt(fe*fe+ye*ye),bt=at.x-he/re,Te=at.y+Xt/re,jt=ft.x-ye/Ge,ne=ft.y+fe/Ge,qe=((jt-bt)*ye-(ne-Te)*fe)/(Xt*ye-he*fe);Tt=bt+Xt*qe-et.x,Et=Te+he*qe-et.y;let E=Tt*Tt+Et*Et;if(E<=2)return new ht(Tt,Et);else Wt=Math.sqrt(E/2)}else{let re=!1;if(Xt>Number.EPSILON){if(fe>Number.EPSILON)re=!0}else if(Xt<-Number.EPSILON){if(fe<-Number.EPSILON)re=!0}else if(Math.sign(he)===Math.sign(ye))re=!0;if(re)Tt=-he,Et=Xt,Wt=Math.sqrt(F);else Tt=Xt,Et=he,Wt=Math.sqrt(F/2)}return new ht(Tt/Wt,Et/Wt)}let tt=[];for(let et=0,at=L.length,ft=at-1,Tt=et+1;et<at;et++,ft++,Tt++){if(ft===at)ft=0;if(Tt===at)Tt=0;tt[et]=z(L[et],L[ft],L[Tt])}let H=[],q,yt=tt.concat();for(let et=0,at=P;et<at;et++){let ft=R[et];q=[];for(let Tt=0,Et=ft.length,Wt=Et-1,Xt=Tt+1;Tt<Et;Tt++,Wt++,Xt++){if(Wt===Et)Wt=0;if(Xt===Et)Xt=0;q[Tt]=z(ft[Tt],ft[Wt],ft[Xt])}H.push(q),yt=yt.concat(q)}let _t;if(S===0)_t=Ns.triangulateShape(L,R);else{let et=[],at=[];for(let ft=0;ft<S;ft++){let Tt=ft/S,Et=u*Math.cos(Tt*Math.PI/2),Wt=m*Math.sin(Tt*Math.PI/2)+x;for(let Xt=0,he=L.length;Xt<he;Xt++){let fe=k(L[Xt],tt[Xt],Wt);if(dt(fe.x,fe.y,-Et),Tt===0)et.push(fe)}for(let Xt=0,he=P;Xt<he;Xt++){let fe=R[Xt];q=H[Xt];let ye=[];for(let F=0,Xe=fe.length;F<Xe;F++){let re=k(fe[F],q[F],Wt);if(dt(re.x,re.y,-Et),Tt===0)ye.push(re)}if(Tt===0)at.push(ye)}}_t=Ns.triangulateShape(et,at)}let j=_t.length,lt=m+x;for(let et=0;et<J;et++){let at=d?k(_[et],yt[et],lt):_[et];if(!T)dt(at.x,at.y,0);else A.copy(M.normals[0]).multiplyScalar(at.x),C.copy(M.binormals[0]).multiplyScalar(at.y),f.copy(w[0]).add(A).add(C),dt(f.x,f.y,f.z)}for(let et=1;et<=c;et++)for(let at=0;at<J;at++){let ft=d?k(_[at],yt[at],lt):_[at];if(!T)dt(ft.x,ft.y,h/c*et);else A.copy(M.normals[et]).multiplyScalar(ft.x),C.copy(M.binormals[et]).multiplyScalar(ft.y),f.copy(w[et]).add(A).add(C),dt(f.x,f.y,f.z)}for(let et=S-1;et>=0;et--){let at=et/S,ft=u*Math.cos(at*Math.PI/2),Tt=m*Math.sin(at*Math.PI/2)+x;for(let Et=0,Wt=L.length;Et<Wt;Et++){let Xt=k(L[Et],tt[Et],Tt);dt(Xt.x,Xt.y,h+ft)}for(let Et=0,Wt=R.length;Et<Wt;Et++){let Xt=R[Et];q=H[Et];for(let he=0,fe=Xt.length;he<fe;he++){let ye=k(Xt[he],q[he],Tt);if(!T)dt(ye.x,ye.y,h+ft);else dt(ye.x,ye.y+w[c-1].y,w[c-1].x+ft)}}}Dt(),ct();function Dt(){let et=i.length/3;if(d){let at=0,ft=J*at;for(let Tt=0;Tt<j;Tt++){let Et=_t[Tt];Kt(Et[2]+ft,Et[1]+ft,Et[0]+ft)}at=c+S*2,ft=J*at;for(let Tt=0;Tt<j;Tt++){let Et=_t[Tt];Kt(Et[0]+ft,Et[1]+ft,Et[2]+ft)}}else{for(let at=0;at<j;at++){let ft=_t[at];Kt(ft[2],ft[1],ft[0])}for(let at=0;at<j;at++){let ft=_t[at];Kt(ft[0]+J*c,ft[1]+J*c,ft[2]+J*c)}}n.addGroup(et,i.length/3-et,0)}function ct(){let et=i.length/3,at=0;ut(L,at),at+=L.length;for(let ft=0,Tt=R.length;ft<Tt;ft++){let Et=R[ft];ut(Et,at),at+=Et.length}n.addGroup(et,i.length/3-et,1)}function ut(et,at){let ft=et.length;while(--ft>=0){let Tt=ft,Et=ft-1;if(Et<0)Et=et.length-1;for(let Wt=0,Xt=c+S*2;Wt<Xt;Wt++){let he=J*Wt,fe=J*(Wt+1),ye=at+Tt+he,F=at+Et+he,Xe=at+Et+fe,re=at+Tt+fe;Gt(ye,F,Xe,re)}}}function dt(et,at,ft){a.push(et),a.push(at),a.push(ft)}function Kt(et,at,ft){Ot(et),Ot(at),Ot(ft);let Tt=i.length/3,Et=g.generateTopUV(n,i,Tt-3,Tt-2,Tt-1);Zt(Et[0]),Zt(Et[1]),Zt(Et[2])}function Gt(et,at,ft,Tt){Ot(et),Ot(at),Ot(Tt),Ot(at),Ot(ft),Ot(Tt);let Et=i.length/3,Wt=g.generateSideWallUV(n,i,Et-6,Et-3,Et-2,Et-1);Zt(Wt[0]),Zt(Wt[1]),Zt(Wt[3]),Zt(Wt[1]),Zt(Wt[2]),Zt(Wt[3])}function Ot(et){i.push(a[et*3+0]),i.push(a[et*3+1]),i.push(a[et*3+2])}function Zt(et){s.push(et.x),s.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ix(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new al[i.type]().fromJSON(i);return new Nl(n,t.options)}}var nx={generateTopUV:function(t,e,n,i,s){let r=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ht(r,o),new ht(a,l),new ht(c,h)]},generateSideWallUV:function(t,e,n,i,s,r){let o=e[n*3],a=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],m=e[s*3+1],x=e[s*3+2],S=e[r*3],p=e[r*3+1],g=e[r*3+2];if(Math.abs(a-h)<Math.abs(o-c))return[new ht(o,1-l),new ht(c,1-d),new ht(u,1-x),new ht(S,1-g)];else return[new ht(a,1-l),new ht(h,1-d),new ht(m,1-x),new ht(p,1-g)]}};function ix(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class Un extends wn{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=t/o,d=e/a,u=[],m=[],x=[],S=[];for(let p=0;p<c;p++){let g=p*d-r;for(let w=0;w<l;w++){let T=w*h-s;m.push(T,-g,0),x.push(0,0,1),S.push(w/o),S.push(1-p/a)}}for(let p=0;p<a;p++)for(let g=0;g<o;g++){let w=g+l*p,T=g+l*(p+1),M=g+1+l*(p+1),C=g+1+l*p;u.push(w,T,C),u.push(T,M,C)}this.setIndex(u),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.width,t.height,t.widthSegments,t.heightSegments)}}class sn extends wn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],h=new N,d=new N,u=[],m=[],x=[],S=[];for(let p=0;p<=n;p++){let g=[],w=p/n,T=r+w*o,M=t*Math.cos(T),C=Math.sqrt(t*t-M*M),A=0;if(p===0&&r===0)A=0.5/e;else if(p===n&&a===Math.PI)A=-0.5/e;for(let f=0;f<=e;f++){let b=f/e,_=i+b*s;h.x=-C*Math.cos(_),h.y=M,h.z=C*Math.sin(_),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),S.push(b+A,1-w),g.push(l++)}c.push(g)}for(let p=0;p<n;p++)for(let g=0;g<e;g++){let w=c[p][g+1],T=c[p][g],M=c[p+1][g],C=c[p+1][g+1];if(p!==0||r>0)u.push(w,T,C);if(p!==n-1||a<Math.PI)u.push(T,M,C)}this.setIndex(u),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ds extends wn{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],d=new N,u=new N,m=new N;for(let x=0;x<=n;x++){let S=r+x/n*o;for(let p=0;p<=i;p++){let g=p/i*s;u.x=(t+e*Math.cos(S))*Math.cos(g),u.y=(t+e*Math.cos(S))*Math.sin(g),u.z=e*Math.sin(S),l.push(u.x,u.y,u.z),d.x=t*Math.cos(g),d.y=t*Math.sin(g),m.subVectors(u,d).normalize(),c.push(m.x,m.y,m.z),h.push(p/i),h.push(x/n)}}for(let x=1;x<=n;x++)for(let S=1;S<=i;S++){let p=(i+1)*x+S-1,g=(i+1)*(x-1)+S-1,w=(i+1)*(x-1)+S,T=(i+1)*x+S;a.push(p,g,T),a.push(g,w,T)}this.setIndex(a),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ds(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class En extends wn{constructor(t=new Dl(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new N,a=new N,l=new ht,c=new N,h=[],d=[],u=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Le(h,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(u,2));function x(){for(let w=0;w<e;w++)S(w);S(s===!1?e:0),g(),p()}function S(w){c=t.getPointAt(w/e,c);let T=r.normals[w],M=r.binormals[w];for(let C=0;C<=i;C++){let A=C/i*Math.PI*2,f=Math.sin(A),b=-Math.cos(A);a.x=b*T.x+f*M.x,a.y=b*T.y+f*M.y,a.z=b*T.z+f*M.z,a.normalize(),d.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,h.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=e;w++)for(let T=1;T<=i;T++){let M=(i+1)*(w-1)+(T-1),C=(i+1)*w+(T-1),A=(i+1)*w+T,f=(i+1)*(w-1)+T;m.push(M,C,f),m.push(C,A,f)}}function g(){for(let w=0;w<=e;w++)for(let T=0;T<=i;T++)l.x=w/e,l.y=T/i,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new En(new al[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Xs(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(jf(s))if(s.isRenderTargetTexture)te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(jf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function pn(t){let e={};for(let n=0;n<t.length;n++){let i=Xs(t[n]);for(let s in i)e[s]=i[s]}return e}function jf(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function sx(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Au(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return xe.workingColorSpace}var dm={clone:Xs,merge:pn},rx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ox=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vi extends ls{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rx,this.fragmentShader=ox,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=sx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(i.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ae().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Ru extends Vi{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qs extends ls{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class kr extends ls{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Cu extends ls{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Pu extends ls{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Er(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function nl(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Ys{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];if(t<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let o=n+r>>>1;if(t<e[o])r=o;else n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Iu extends Ys{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,o=2*e-n;break;case 2402:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,a=2*n-e;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(i-e),x=m*m,S=x*m,p=-d*S+2*d*x-d*m,g=(1+d)*S+(-1.5-2*d)*x+(-0.5+d)*m+1,w=(-1-u)*S+(1.5+u)*x+0.5*m,T=u*S-u*x;for(let M=0;M!==o;++M)s[M]=p*r[c+M]+g*r[l+M]+w*r[a+M]+T*r[h+M];return s}}class Du extends Ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=(n-e)/(i-e),h=1-c;for(let d=0;d!==o;++d)s[d]=r[l+d]*h+r[a+d]*c;return s}}class Lu extends Ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Nu extends Ys{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let m=(n-e)/(i-e),x=1-m;for(let S=0;S!==o;++S)s[S]=r[l+S]*x+r[a+S]*m;return s}let d=o*2,u=t-1;for(let m=0;m!==o;++m){let x=r[l+m],S=r[a+m],p=u*d+m*2,g=h[p],w=h[p+1],T=t*d+m*2,M=c[T],C=c[T+1],A=lx(n,e,g,M,i);s[m]=fm(A,x,w,C,S)}return s}}function fm(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function ax(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function lx(t,e,n,i,s){let r=(t-e)/(s-e);for(let o=0;o<8;o++){let a=fm(r,e,n,i,s)-t;if(Math.abs(a)<0.0000000001)break;let l=ax(r,e,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class $n{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(nl(t.settings))n.settings={inTangents:Er(t.settings.inTangents,Array),outTangents:Er(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Du(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Nu(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(nl(this.settings))Qf(this.settings.inTangents,t),Qf(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(nl(this.settings))tp(this.settings.inTangents,t),tp(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Qt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Qt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){Qt("KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){Qt("KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0){if(J0(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(!i){let h=o*n,d=h-n,u=h+n;for(let m=0;m!==n;++m){let x=e[h+m];if(x!==e[d+m]||x!==e[u+m]){a=!0;break}}}else a=!0;if(a){if(o!==r){t[r]=t[o];let h=o*n,d=r*n;for(let u=0;u!==n;++u)e[d+u]=e[h+u]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)e[a+l]=e[o+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,nl(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Qf(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function tp(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=2301;class Zs extends $n{constructor(t,e,n){super(t,e,n)}}Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=2300;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;class Uu extends $n{constructor(t,e,n,i){super(t,e,n,i)}}Uu.prototype.ValueTypeName="color";class Ou extends $n{constructor(t,e,n,i){super(t,e,n,i)}}Ou.prototype.ValueTypeName="number";class Fu extends Ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),l=t*o;for(let c=l+o;l!==c;l+=4)vn.slerpFlat(s,0,r,l-o,r,l,a);return s}}class Ul extends $n{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Fu(this.times,this.values,this.getValueSize(),t)}}Ul.prototype.ValueTypeName="quaternion";Ul.prototype.InterpolantFactoryMethodSmooth=void 0;class $s extends $n{constructor(t,e,n){super(t,e,n)}}$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=2300;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;class Bu extends $n{constructor(t,e,n,i){super(t,e,n,i)}}Bu.prototype.ValueTypeName="vector";class ku{constructor(t,e,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],m=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var pm=new ku;class zu{constructor(t){if(this.manager=t!==void 0?t:pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}zu.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ol extends xn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}var dh=new Ae,ep=new N,np=new N;class Fl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ep.setFromMatrixPosition(t.matrixWorld),e.position.copy(ep),np.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(np),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(dh,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);e.multiply(dh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var il=new N,sl=new vn,pi=new N;class Bl extends xn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(il,sl,pi),pi.x===1&&pi.y===1&&pi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(il,sl,pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(il,sl,pi),pi.x===1&&pi.y===1&&pi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(il,sl,pi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var is=new N,ip=new ht,sp=new ht;class dn extends Bl{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mo*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(mo*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,ip,sp),e.subVectors(sp,ip)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mo*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,e-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=t*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class mm extends Fl{constructor(){super(new dn(90,1,0.5,500));this.isPointLightShadow=!0}}class kl extends Ol{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new mm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class zl extends Bl{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class gm extends Fl{constructor(){super(new zl(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Gl extends Ol{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new gm}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var Ar=-90,Rr=1;class Fo extends xn{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new dn(Ar,Rr,t,e);i.layers=this.layers,this.add(i);let s=new dn(Ar,Rr,t,e);s.layers=this.layers,this.add(s);let r=new dn(Ar,Rr,t,e);r.layers=this.layers,this.add(r);let o=new dn(Ar,Rr,t,e);o.layers=this.layers,this.add(o);let a=new dn(Ar,Rr,t,e);a.layers=this.layers,this.add(a);let l=new dn(Ar,Rr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,a]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;if(t.isWebGLRenderer===!0)S=t.state.buffers.depth.getReversed();else S=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,3,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,4,i),S&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),S&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(h,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Gu extends dn{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var Hu="\\[\\]\\.:\\/",cx=new RegExp("["+Hu+"]","g"),Vu="[^"+Hu+"]",hx="[^"+Hu.replace("\\.","")+"]",ux=/((?:WC+[\/:])*)/.source.replace("WC",Vu),dx=/(WCOD+)?/.source.replace("WCOD",hx),fx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),mx=new RegExp("^"+ux+dx+fx+px+"$"),gx=["material","materials","bones","map"],rl=["__proto__","constructor","prototype"];class _m{constructor(t,e,n){let i=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ee{constructor(t,e,n){this.path=e,this.parsedPath=n||Ee.parseTrackName(e),this.node=Ee.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Ee(t,e,n);else return new Ee.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cx,"")}static parseTrackName(t){let e=mx.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(gx.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Ee.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(rl.includes(n)||rl.includes(e.objectIndex)||rl.includes(i)||rl.includes(s)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ee.Composite=_m;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RM=new Float32Array(1);class Bo{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ae(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){if(this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(t,n),this.phi=Math.acos(ae(e/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class xm{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}class Hl extends bi{constructor(t,e=null){super();this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(this.domElement!==null)this.disconnect();this.domElement=t}disconnect(){}dispose(){}update(){}}function Wu(t,e,n,i){let s=_x(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function _x(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)te("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function zm(){let t=null,e=!1,n=null,i=null;function s(r,o){i=t.requestAnimationFrame(s),n(r,o)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function xx(t){let e=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,m=t.createBuffer();t.bindBuffer(c,m),t.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=t.HALF_FLOAT;else if(h instanceof Uint16Array)x=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=t.SHORT;else if(h instanceof Uint32Array)x=t.UNSIGNED_INT;else if(h instanceof Int32Array)x=t.INT;else if(h instanceof Int8Array)x=t.BYTE;else if(h instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(t.bindBuffer(h,l),u.length===0)t.bufferSubData(h,0,d);else{u.sort(s);let m=0;for(let x=1;x<u.length;x++){let S=u[m],p=u[x];if(p.start<=S.start+S.count+1)S.count=Math.max(S.count,p.start+p.count-S.start);else++m,u[m]=p}u.length=m+1;for(let x=0,S=u.length;x<S;x++){let p=u[x];t.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=e.get(l);if(!d||d.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yx=`#ifdef USE_ALPHAHASH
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
#endif`,bx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tx=`#ifdef USE_AOMAP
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
#endif`,Ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ax=`#ifdef USE_BATCHING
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
#endif`,Rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dx=`#ifdef USE_IRIDESCENCE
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
#endif`,Lx=`#ifdef USE_BUMPMAP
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
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hx=`#define PI 3.141592653589793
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
} // validated`,Vx=`vec3 transformedNormal = objectNormal;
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
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",$x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r1=`#ifdef USE_GRADIENTMAP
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
}`,o1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h1=`#ifdef USE_ANISOTROPY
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
#endif`,u1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m1=`PhysicalMaterial material;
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
#endif`,g1=`uniform sampler2D dfgLUT;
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
}`,_1=`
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
#endif`,x1=`#if defined( RE_IndirectDiffuse )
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,b1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R1=`#if defined( USE_POINTS_UV )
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
#endif`,C1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D1=`#if defined( USE_MORPHCOLORS )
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
#endif`,L1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`#ifdef USE_MORPHTARGETS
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
#endif`,U1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G1=`#ifdef USE_NORMALMAP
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
#endif`,H1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iv=`float getShadowMask() {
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
}`,sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rv=`#ifdef USE_SKINNING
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
#endif`,ov=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,av=`#ifdef USE_SKINNING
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
#endif`,lv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dv=`#ifdef USE_TRANSMISSION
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
#endif`,fv=`#ifdef USE_TRANSMISSION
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vv=`uniform sampler2D t2D;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`uniform float backgroundBlurriness;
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`#include <common>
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
}`,Tv=`#if DEPTH_PACKING == 3200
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
}`,Ev=`#define DISTANCE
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
}`,Av=`#define DISTANCE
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`uniform float scale;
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Nv=`#define LAMBERT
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
}`,Uv=`#define LAMBERT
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
}`,Ov=`#define MATCAP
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
}`,Fv=`#define MATCAP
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
}`,Bv=`#define NORMAL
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
}`,kv=`#define NORMAL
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
}`,zv=`#define PHONG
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
}`,Gv=`#define PHONG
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
}`,Hv=`#define STANDARD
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
}`,Vv=`#define STANDARD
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
}`,Wv=`#define TOON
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
}`,Xv=`#define TOON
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
}`,qv=`uniform float size;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,Zv=`#include <common>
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
}`,$v=`uniform vec3 color;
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
}`,Jv=`uniform float rotation;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:vx,alphahash_pars_fragment:yx,alphamap_fragment:bx,alphamap_pars_fragment:Sx,alphatest_fragment:Mx,alphatest_pars_fragment:wx,aomap_fragment:Tx,aomap_pars_fragment:Ex,batching_pars_vertex:Ax,batching_vertex:Rx,begin_vertex:Cx,beginnormal_vertex:Px,bsdfs:Ix,iridescence_fragment:Dx,bumpmap_pars_fragment:Lx,clipping_planes_fragment:Nx,clipping_planes_pars_fragment:Ux,clipping_planes_pars_vertex:Ox,clipping_planes_vertex:Fx,color_fragment:Bx,color_pars_fragment:kx,color_pars_vertex:zx,color_vertex:Gx,common:Hx,defaultnormal_vertex:Vx,displacementmap_pars_vertex:Wx,displacementmap_vertex:Xx,emissivemap_fragment:qx,emissivemap_pars_fragment:Yx,colorspace_fragment:Zx,colorspace_pars_fragment:$x,envmap_fragment:Jx,envmap_common_pars_fragment:Kx,envmap_pars_fragment:jx,envmap_pars_vertex:Qx,envmap_physical_pars_fragment:h1,envmap_vertex:t1,fog_vertex:e1,fog_pars_vertex:n1,fog_fragment:i1,fog_pars_fragment:s1,gradientmap_pars_fragment:r1,lightmap_pars_fragment:o1,lights_lambert_fragment:a1,lights_lambert_pars_fragment:l1,lights_pars_begin:c1,lights_toon_fragment:u1,lights_toon_pars_fragment:d1,lights_phong_fragment:f1,lights_phong_pars_fragment:p1,lights_physical_fragment:m1,lights_physical_pars_fragment:g1,lights_fragment_begin:_1,lights_fragment_maps:x1,lights_fragment_end:v1,lightprobes_pars_fragment:y1,logdepthbuf_fragment:b1,logdepthbuf_pars_fragment:S1,logdepthbuf_pars_vertex:M1,logdepthbuf_vertex:w1,map_fragment:T1,map_pars_fragment:E1,map_particle_fragment:A1,map_particle_pars_fragment:R1,metalnessmap_fragment:C1,metalnessmap_pars_fragment:P1,morphinstance_vertex:I1,morphcolor_vertex:D1,morphnormal_vertex:L1,morphtarget_pars_vertex:N1,morphtarget_vertex:U1,normal_fragment_begin:O1,normal_fragment_maps:F1,normal_pars_fragment:B1,normal_pars_vertex:k1,normal_vertex:z1,normalmap_pars_fragment:G1,clearcoat_normal_fragment_begin:H1,clearcoat_normal_fragment_maps:V1,clearcoat_pars_fragment:W1,iridescence_pars_fragment:X1,opaque_fragment:q1,packing:Y1,premultiplied_alpha_fragment:Z1,project_vertex:$1,dithering_fragment:J1,dithering_pars_fragment:K1,roughnessmap_fragment:j1,roughnessmap_pars_fragment:Q1,shadowmap_pars_fragment:tv,shadowmap_pars_vertex:ev,shadowmap_vertex:nv,shadowmask_pars_fragment:iv,skinbase_vertex:sv,skinning_pars_vertex:rv,skinning_vertex:ov,skinnormal_vertex:av,specularmap_fragment:lv,specularmap_pars_fragment:cv,tonemapping_fragment:hv,tonemapping_pars_fragment:uv,transmission_fragment:dv,transmission_pars_fragment:fv,uv_pars_fragment:pv,uv_pars_vertex:mv,uv_vertex:gv,worldpos_vertex:_v,background_vert:xv,background_frag:vv,backgroundCube_vert:yv,backgroundCube_frag:bv,cube_vert:Sv,cube_frag:Mv,depth_vert:wv,depth_frag:Tv,distance_vert:Ev,distance_frag:Av,equirect_vert:Rv,equirect_frag:Cv,linedashed_vert:Pv,linedashed_frag:Iv,meshbasic_vert:Dv,meshbasic_frag:Lv,meshlambert_vert:Nv,meshlambert_frag:Uv,meshmatcap_vert:Ov,meshmatcap_frag:Fv,meshnormal_vert:Bv,meshnormal_frag:kv,meshphong_vert:zv,meshphong_frag:Gv,meshphysical_vert:Hv,meshphysical_frag:Vv,meshtoon_vert:Wv,meshtoon_frag:Xv,points_vert:qv,points_frag:Yv,shadow_vert:Zv,shadow_frag:$v,sprite_vert:Jv,sprite_frag:Kv};class ql extends qn{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Tl(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Yn(5,5,5),s=new Vi({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Fs});s.uniforms.tEquirect.value=e;let r=new ke(i,s),o=e.minFilter;if(e.minFilter===Or)e.minFilter=Xn;return new Fo(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class Zu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fo(1,10,null),this._boxMesh=new ke(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===Bs||t.mapping===os){if(this._cubemapMaterial===null)this._cubemapMaterial=ym(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=vm(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=ym(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=vm(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Xl(t,e,n){return new ql(t,{minFilter:Or,generateMipmaps:e,type:yi,colorSpace:hu,depthBuffer:n})}function Gr(t,e,n){return new Vi({name:t,uniforms:e,vertexShader:de.cube_vert,fragmentShader:n,side:fn,blending:Fs,depthTest:!1,depthWrite:!1})}function vm(t){return Gr(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ym(t){return Gr(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var jv=256,bm=256,Qv=512;class Gm{constructor(t){this._cubeMapGenerator=new Zu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Po(6/s),16),jv),o=Math.min(2*r,bm),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Xl(r,!1,!1),n.texture.minFilter=Xn;let h=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=ty();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Bs||t.mapping===os?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Po(i),bm),Qv);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Xl(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function ty(){return Gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new ht(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Mi={basic:{uniforms:pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:pn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:pn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new ue(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:pn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:pn([Ct.points,Ct.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:pn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:pn([Ct.common,Ct.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:pn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:pn([Ct.sprite,Ct.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:pn([Ct.common,Ct.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:pn([Ct.lights,Ct.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Mi.physical={uniforms:pn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Vl={r:0,b:0,g:0},ey=new Ae,Hm=new ie;Hm.set(-1,0,0,0,1,0,0,0,1);function ny(t,e,n,i,s,r){let o=new ue(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,m=new WeakMap,x=null;function S(C){let A=C.isScene===!0?C.background:null;if(A&&A.isTexture){let f=A.mapping;if((f===Bs||f===os||f===Ao||f===Ro)&&C.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=p(C);else A=e.get(A)}return A}function p(C){let A=C.background,f=m.get(C);if(f===void 0)f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(C,f);let b=C.backgroundBlurriness;if(f.texture!==A||f.version!==A.pmremVersion||f.blurriness!==b){let _=A.image;if(!(_&&(A.isCubeTexture===!0?_.length===6&&_.includes(void 0)===!1:_.height>0)))return null;if(x===null)x=new Gm(t);if(f.renderTarget=x.fromTexture(A,b,f.renderTarget),f.texture!==A){if(f.texture!==null)f.texture.removeEventListener("dispose",f.onTextureDispose);A.addEventListener("dispose",f.onTextureDispose),f.texture=A}f.version=A.pmremVersion,f.blurriness=b}return f.renderTarget.texture}function g(C){let A=!1,f=S(C);if(f===null)T(o,a);else if(f&&f.isColor)T(f,1),A=!0;let b=t.xr.getEnvironmentBlendMode();if(b==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(b==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||A)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function w(C,A){let f=S(A);if(f&&f.isCubeTexture){if(c===void 0)c=new ke(new Yn(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:Xs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,_,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ey.makeRotationFromEuler(A.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Hm);if(c.material.toneMapped=xe.getTransfer(f.colorSpace)!==Pe,h!==f||d!==f.version||u!==t.toneMapping)c.material.needsUpdate=!0,h=f,d=f.version,u=t.toneMapping;c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)}else if(f&&f.isTexture){if(l===void 0)l=new ke(new Un(2,2),new Vi({name:"BackgroundMaterial",uniforms:Xs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=xe.getTransfer(f.colorSpace)!==Pe,f.matrixAutoUpdate===!0)f.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(f.matrix),h!==f||d!==f.version||u!==t.toneMapping)l.material.needsUpdate=!0,h=f,d=f.version,u=t.toneMapping;l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)}}function T(C,A){C.getRGB(Vl,Au(t)),n.buffers.color.setClear(Vl.r,Vl.g,Vl.b,A,r)}function M(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(m=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return o},setClearColor:function(C,A=1){o.set(C),a=A,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,T(o,a)},render:g,addToRenderList:w,dispose:M}}function iy(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(I,U,P,L,k){let J=!1,z=d(I,L,P,U);if(r!==z)r=z,c(r.object);if(J=m(I,L,P,k),J)x(I,L,P,k);if(k!==null)e.update(k,t.ELEMENT_ARRAY_BUFFER);if(J||o){if(o=!1,M(I,U,P,L),k!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer)}}function l(){return t.createVertexArray()}function c(I){return t.bindVertexArray(I)}function h(I){return t.deleteVertexArray(I)}function d(I,U,P,L){let k=L.wireframe===!0,J=i[U.id];if(J===void 0)J={},i[U.id]=J;let z=I.isInstancedMesh===!0?I.id:0,tt=J[z];if(tt===void 0)tt={},J[z]=tt;let H=tt[P.id];if(H===void 0)H={},tt[P.id]=H;let q=H[k];if(q===void 0)q=u(l()),H[k]=q;return q}function u(I){let U=[],P=[],L=[];for(let k=0;k<n;k++)U[k]=0,P[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:L,object:I,attributes:{},index:null}}function m(I,U,P,L){let k=r.attributes,J=U.attributes,z=0,tt=P.getAttributes();for(let H in tt)if(tt[H].location>=0){let yt=k[H],_t=J[H];if(_t===void 0){if(H==="instanceMatrix"&&I.instanceMatrix)_t=I.instanceMatrix;if(H==="instanceColor"&&I.instanceColor)_t=I.instanceColor}if(yt===void 0)return!0;if(yt.attribute!==_t)return!0;if(_t&&yt.data!==_t.data)return!0;z++}if(r.attributesNum!==z)return!0;if(r.index!==L)return!0;return!1}function x(I,U,P,L){let k={},J=U.attributes,z=0,tt=P.getAttributes();for(let H in tt)if(tt[H].location>=0){let yt=J[H];if(yt===void 0){if(H==="instanceMatrix"&&I.instanceMatrix)yt=I.instanceMatrix;if(H==="instanceColor"&&I.instanceColor)yt=I.instanceColor}let _t={};if(_t.attribute=yt,yt&&yt.data)_t.data=yt.data;k[H]=_t,z++}r.attributes=k,r.attributesNum=z,r.index=L}function S(){let I=r.newAttributes;for(let U=0,P=I.length;U<P;U++)I[U]=0}function p(I){g(I,0)}function g(I,U){let P=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;if(P[I]=1,L[I]===0)t.enableVertexAttribArray(I),L[I]=1;if(k[I]!==U)t.vertexAttribDivisor(I,U),k[I]=U}function w(){let I=r.newAttributes,U=r.enabledAttributes;for(let P=0,L=U.length;P<L;P++)if(U[P]!==I[P])t.disableVertexAttribArray(P),U[P]=0}function T(I,U,P,L,k,J,z){if(z===!0)t.vertexAttribIPointer(I,U,P,k,J);else t.vertexAttribPointer(I,U,P,L,k,J)}function M(I,U,P,L){S();let k=L.attributes,J=P.getAttributes(),z=U.defaultAttributeValues;for(let tt in J){let H=J[tt];if(H.location>=0){let q=k[tt];if(q===void 0){if(tt==="instanceMatrix"&&I.instanceMatrix)q=I.instanceMatrix;if(tt==="instanceColor"&&I.instanceColor)q=I.instanceColor}if(q!==void 0){let yt=q.normalized,_t=q.itemSize,j=e.get(q);if(j===void 0)continue;let{buffer:lt,type:Dt,bytesPerElement:ct}=j,ut=Dt===t.INT||Dt===t.UNSIGNED_INT||q.gpuType===Ah;if(q.isInterleavedBufferAttribute){let dt=q.data,Kt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Gt=q.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Ot=0;Ot<H.locationSize;Ot++)g(H.location+Ot,dt.meshPerAttribute);if(I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=dt.meshPerAttribute*dt.count}else for(let Ot=0;Ot<H.locationSize;Ot++)p(H.location+Ot);t.bindBuffer(t.ARRAY_BUFFER,lt);for(let Ot=0;Ot<H.locationSize;Ot++)T(H.location+Ot,_t/H.locationSize,Dt,yt,Kt*ct,(Gt+_t/H.locationSize*Ot)*ct,ut)}else{if(q.isInstancedBufferAttribute){for(let dt=0;dt<H.locationSize;dt++)g(H.location+dt,q.meshPerAttribute);if(I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=q.meshPerAttribute*q.count}else for(let dt=0;dt<H.locationSize;dt++)p(H.location+dt);t.bindBuffer(t.ARRAY_BUFFER,lt);for(let dt=0;dt<H.locationSize;dt++)T(H.location+dt,_t/H.locationSize,Dt,yt,_t*ct,_t/H.locationSize*dt*ct,ut)}}else if(z!==void 0){let yt=z[tt];if(yt!==void 0)switch(yt.length){case 2:t.vertexAttrib2fv(H.location,yt);break;case 3:t.vertexAttrib3fv(H.location,yt);break;case 4:t.vertexAttrib4fv(H.location,yt);break;default:t.vertexAttrib1fv(H.location,yt)}}}}w()}function C(){_();for(let I in i){let U=i[I];for(let P in U){let L=U[P];for(let k in L){let J=L[k];for(let z in J)h(J[z].object),delete J[z];delete L[k]}}delete i[I]}}function A(I){if(i[I.id]===void 0)return;let U=i[I.id];for(let P in U){let L=U[P];for(let k in L){let J=L[k];for(let z in J)h(J[z].object),delete J[z];delete L[k]}}delete i[I.id]}function f(I){for(let U in i){let P=i[U];for(let L in P){let k=P[L];if(k[I.id]===void 0)continue;let J=k[I.id];for(let z in J)h(J[z].object),delete J[z];delete k[I.id]}}}function b(I){for(let U in i){let P=i[U],L=I.isInstancedMesh===!0?I.id:0,k=P[L];if(k===void 0)continue;for(let J in k){let z=k[J];for(let tt in z)h(z[tt].object),delete z[tt];delete k[J]}if(delete P[L],Object.keys(P).length===0)delete i[U]}}function _(){if(R(),o=!0,r===s)return;r=s,c(r.object)}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:_,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:f,initAttributes:S,enableAttribute:p,disableUnusedAttributes:w}}function sy(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;t.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ry(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){if(f!==zi&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(f){let b=f===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(f!==ai&&f!==vi&&!b&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(f){if(f==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";f="mediump"}if(f==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),g=t.getParameter(t.MAX_VERTEX_ATTRIBS),w=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),T=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),C=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:M,maxSamples:C,samples:A}}function oy(t){let e=this,n=null,i=0,s=!1,r=!1,o=new Vn,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,m){let{clippingPlanes:x,clipIntersection:S,clipShadows:p}=d,g=t.get(d);if(!s||x===null||x.length===0||r&&!p)if(r)h(null);else c();else{let w=r?0:i,T=w*4,M=g.clippingState||null;l.value=M,M=h(x,u,T,m);for(let C=0;C!==T;++C)M[C]=n[C];g.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=w}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(d,u,m,x){let S=d!==null?d.length:0,p=null;if(S!==0){if(p=l.value,x!==!0||p===null){let g=m+S*4,w=u.matrixWorldInverse;if(a.getNormalMatrix(w),p===null||p.length<g)p=new Float32Array(g);for(let T=0,M=m;T!==S;++T,M+=4)o.copy(d[T]).applyMatrix4(w,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,p}}var Sm=256,ay=3,ly=20,Vm=256,Wm=16,cy=3,hy=new N,uy=new ue;class zr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:o=hy}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:m}=a,x=t.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,x===null)t.background=a.getClearColor(uy);let S=new Fo(n,i,c);if(S.position.copy(o),S.update(a,t),a.autoClear=h,a.autoClearColor=d,a.autoClearDepth=u,a.autoClearStencil=m,t.background=x,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Sm,Po(t))}_fromTexture(t,e){if(t.mapping===Bs||t.mapping===os)this._setSize(t.image.length===0?Sm:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xl(t,!1,!1),n=Math.log2(t)-ay;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Xl(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=dy(),this._integrationMaterial=fy();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Wm);for(let r=0;r<=n;r++){let o=zr.lodToRoughness(r,n);if(r>n-cy)s.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let a=o>0?Math.log2(e)+0.5*Math.log2(6/(Vm*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=py();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function dy(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function fy(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wm}},`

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
	`)}function py(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ly}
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
	`)}function my(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,m=!1){if(u===null||u===void 0)return null;if(m)return o(u);return r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Ao||m===Ro)if(e.has(u)){let x=e.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let S=new ql(x.height);return S.fromEquirectangularTexture(t,u),e.set(u,S),u.addEventListener("dispose",c),a(S.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,x=m===Ao||m===Ro,S=m===Bs||m===os;if(x||S){let p=n.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g){if(i===null)i=new zr(t);return p=x?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),p.texture}else if(p!==void 0)return p.texture;else{let w=u.image;if(x&&w&&w.height>0||S&&w&&l(w)){if(i===null)i=new zr(t);return p=x?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),u.addEventListener("dispose",h),p.texture}else return null}}}return u}function a(u,m){if(m===Ao)u.mapping=Bs;else if(m===Ro)u.mapping=os;return u}function l(u){let m=0,x=6;for(let S=0;S<x;S++)if(u[S]!==void 0)m++;return m===x}function c(u){let m=u.target;m.removeEventListener("dispose",c);let x=e.get(m);if(x!==void 0)e.delete(m),x.dispose()}function h(u){let m=u.target;m.removeEventListener("dispose",h);let x=n.get(m);if(x!==void 0)n.delete(m),x.dispose()}function d(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function gy(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)mi("WebGLRenderer: "+i+" extension not supported.");return s}}}function _y(t,e,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((x)=>delete s[x]);function a(x){l(x.target)}function l(x){if(x.index!==null)e.remove(x.index);for(let p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let S=r.get(x);if(S)e.remove(S),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,S){if(s[S.id]!==void 0)return S;return S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),n.memory.geometries++,S}function h(x){let S=x.attributes;for(let p in S)e.update(S[p],t.ARRAY_BUFFER)}function d(x){let S=x.index,p=x.attributes.position,g=0;if(p===void 0)return;let w=S!==null?S.count:p.count-1,M=new(p.count>=65535?bl:yl)(Math.ceil(w/3)*6,1),C=M.array;if(S!==null){let f=S.array;g=S.version;for(let b=0,_=0;b<w;b+=3){let R=f[b+0],I=f[b+1],U=f[b+2];C[_++]=R,C[_++]=I,C[_++]=I,C[_++]=U,C[_++]=U,C[_++]=R}}else{g=p.version;for(let f=0,b=0;f<w;f+=3){let _=f+0,R=f+1,I=f+2;C[b++]=_,C[b++]=R,C[b++]=R,C[b++]=I,C[b++]=I,C[b++]=_}}M.version=g;let A=r.get(x);if(A)e.remove(A);r.set(x,M)}function u(x){let S=r.get(x);if(S){let p=x.index;if(p!==null){if(S.version<p.version)d(x)}}else d(x);return r.get(x)}function m(){for(let x in s){let S=s[x].deref();if(S!==void 0)l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function xy(t,e,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){t.drawElements(i,u,r,d*o),n.update(u,i,1)}function c(d,u,m){if(m===0)return;t.drawElementsInstanced(i,u,r,d*o,m),n.update(u,i,m)}function h(d,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,m);let S=0;for(let p=0;p<m;p++)S+=u[p];n.update(S,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vy(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function yy(t,e,n){let i=new WeakMap,s=new Ne;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let _=function(){f.dispose(),i.delete(a),a.removeEventListener("dispose",_)};if(u!==void 0)u.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],T=0;if(m===!0)T=1;if(x===!0)T=2;if(S===!0)T=3;let M=a.attributes.position.count*T,C=1;if(M>e.maxTextureSize)C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize;let A=new Float32Array(M*C*4*d),f=new xl(A,M,C,d);f.type=vi,f.needsUpdate=!0;let b=T*4;for(let R=0;R<d;R++){let I=p[R],U=g[R],P=w[R],L=M*C*4*R;for(let k=0;k<I.count;k++){let J=k*b;if(m===!0)s.fromBufferAttribute(I,k),A[L+J+0]=s.x,A[L+J+1]=s.y,A[L+J+2]=s.z,A[L+J+3]=0;if(x===!0)s.fromBufferAttribute(U,k),A[L+J+4]=s.x,A[L+J+5]=s.y,A[L+J+6]=s.z,A[L+J+7]=0;if(S===!0)s.fromBufferAttribute(P,k),A[L+J+8]=s.x,A[L+J+9]=s.y,A[L+J+10]=s.z,A[L+J+11]=P.itemSize===4?s.w:1}}u={count:d,texture:f,size:new ht(M,C)},i.set(a,u),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let m=0;for(let S=0;S<c.length;S++)m+=c[S];let x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function by(t,e,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h)e.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let m=c.skeleton;if(r.get(m)!==h)m.update(),r.set(m,h)}return u}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var Sy={[yh]:"LINEAR_TONE_MAPPING",[bh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[Eo]:"ACES_FILMIC_TONE_MAPPING",[wh]:"AGX_TONE_MAPPING",[Th]:"NEUTRAL_TONE_MAPPING",[Mh]:"CUSTOM_TONE_MAPPING"};function My(t,e,n,i,s,r){let o=new qn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new wn;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let d=new Ru({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ke(h,d),m=new zl(-1,1,1,-1,0,1),x=null,S=null,p=!1,g,w=null,T=[],M=!1,C=performance.now();this.setSize=function(A,f){if(o.setSize(A,f),a!==null)a.setSize(A,f);if(l!==null)l.setSize(A,f);for(let b=0;b<T.length;b++){let _=T[b];if(_.setSize)_.setSize(A,f)}},this.setEffects=function(A){T=A,M=T.length>0&&T[0].isRenderPass===!0;let{width:f,height:b}=o;if(T.length>0&&a===null)a=new qn(f,b,{type:yi,depthBuffer:!1,stencilBuffer:!1}),l=new qn(f,b,{type:yi,depthBuffer:!1,stencilBuffer:!1});let _=s===!0&&T.some((R)=>R.needsDepthTexture===!0);if(_!==(o.depthTexture!==null)){if(_===!0&&c===null){if(c=new hs(f,b),r===!0)c.format=Gi,c.type=ks}o.dispose(),o.depthTexture=_?c:null,o.resolveDepthBuffer=_,o.storeMultisampledDepthBuffer=_}for(let R=0;R<T.length;R++){let I=T[R];if(I.setSize)I.setSize(f,b);if(_&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(A,f){if(p)return!1;if(A.toneMapping===xi&&T.length===0)return!1;if(w=f,f!==null){let{width:b,height:_}=f;if(o.width!==b||o.height!==_)this.setSize(b,_)}if(M===!1)A.setRenderTarget(o);return g=A.toneMapping,A.toneMapping=xi,!0},this.hasRenderPass=function(){return M},this.end=function(A){A.toneMapping=g,p=!0;let f=performance.now(),b=(f-C)/1000;C=f;let _=o,R=a;for(let I=0;I<T.length;I++){let U=T[I];if(U.enabled===!1)continue;if(U.render(A,R,_,b),U.needsSwap!==!1)_=R,R=R===a?l:a}if(x!==A.outputColorSpace||S!==A.toneMapping){if(x=A.outputColorSpace,S=A.toneMapping,d.defines={},xe.getTransfer(x)===Pe)d.defines.SRGB_TRANSFER="";let I=Sy[S];if(I)d.defines[I]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(w),A.render(u,m),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var Xm=new nn,qm=new hs(1,1),Ym=new Al(1),Zm=new xl,$m=new Mu,Jm=new Tl,Mm=[],wm=[],Tm=new Float32Array(16),Em=new Float32Array(9),Am=new Float32Array(4);function Hr(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Mm[s];if(r===void 0)r=new Float32Array(s),Mm[s]=r;if(e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function Ze(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function $e(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Yl(t,e){let n=wm[e];if(n===void 0)n=new Int32Array(e),wm[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function wy(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function Ty(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ze(n,e))return;t.uniform2fv(this.addr,e),$e(n,e)}}function Ey(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Ze(n,e))return;t.uniform3fv(this.addr,e),$e(n,e)}}function Ay(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ze(n,e))return;t.uniform4fv(this.addr,e),$e(n,e)}}function Ry(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ze(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),$e(n,e)}else{if(Ze(n,i))return;Am.set(i),t.uniformMatrix2fv(this.addr,!1,Am),$e(n,i)}}function Cy(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ze(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),$e(n,e)}else{if(Ze(n,i))return;Em.set(i),t.uniformMatrix3fv(this.addr,!1,Em),$e(n,i)}}function Py(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ze(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),$e(n,e)}else{if(Ze(n,i))return;Tm.set(i),t.uniformMatrix4fv(this.addr,!1,Tm),$e(n,i)}}function Iy(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function Dy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ze(n,e))return;t.uniform2iv(this.addr,e),$e(n,e)}}function Ly(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Ze(n,e))return;t.uniform3iv(this.addr,e),$e(n,e)}}function Ny(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ze(n,e))return;t.uniform4iv(this.addr,e),$e(n,e)}}function Uy(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function Oy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ze(n,e))return;t.uniform2uiv(this.addr,e),$e(n,e)}}function Fy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Ze(n,e))return;t.uniform3uiv(this.addr,e),$e(n,e)}}function By(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ze(n,e))return;t.uniform4uiv(this.addr,e),$e(n,e)}}function Zl(t){if(t.version===0)t.compareFunction=pu,t.needsUpdate=!0;return t}function ky(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=Zl(qm);else r=Xm;n.setTexture2D(e||r,s)}function zy(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||$m,s)}function Gy(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=Zl(Ym);else r=Jm;n.setTextureCube(e||r,s)}function Hy(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||Zm,s)}function Vy(t){switch(t){case 5126:return wy;case 35664:return Ty;case 35665:return Ey;case 35666:return Ay;case 35674:return Ry;case 35675:return Cy;case 35676:return Py;case 5124:case 35670:return Iy;case 35667:case 35671:return Dy;case 35668:case 35672:return Ly;case 35669:case 35673:return Ny;case 5125:return Uy;case 36294:return Oy;case 36295:return Fy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return Gy;case 36289:case 36303:case 36311:case 36292:return Hy}}function Wy(t,e){t.uniform1fv(this.addr,e)}function Xy(t,e){let n=Hr(e,this.size,2);t.uniform2fv(this.addr,n)}function qy(t,e){let n=Hr(e,this.size,3);t.uniform3fv(this.addr,n)}function Yy(t,e){let n=Hr(e,this.size,4);t.uniform4fv(this.addr,n)}function Zy(t,e){let n=Hr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function $y(t,e){let n=Hr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Jy(t,e){let n=Hr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Ky(t,e){t.uniform1iv(this.addr,e)}function jy(t,e){t.uniform2iv(this.addr,e)}function Qy(t,e){t.uniform3iv(this.addr,e)}function tb(t,e){t.uniform4iv(this.addr,e)}function eb(t,e){t.uniform1uiv(this.addr,e)}function nb(t,e){t.uniform2uiv(this.addr,e)}function ib(t,e){t.uniform3uiv(this.addr,e)}function sb(t,e){t.uniform4uiv(this.addr,e)}function rb(t,e,n){let i=this.cache,s=e.length,r=Yl(n,s);if(!Ze(i,r))t.uniform1iv(this.addr,r),$e(i,r);let o;if(this.type===t.SAMPLER_2D_SHADOW)o=Zl(qm);else o=Xm;for(let a=0;a!==s;++a)n.setTexture2D(e[a]||o,r[a])}function ob(t,e,n){let i=this.cache,s=e.length,r=Yl(n,s);if(!Ze(i,r))t.uniform1iv(this.addr,r),$e(i,r);for(let o=0;o!==s;++o)n.setTexture3D(e[o]||$m,r[o])}function ab(t,e,n){let i=this.cache,s=e.length,r=Yl(n,s);if(!Ze(i,r))t.uniform1iv(this.addr,r),$e(i,r);let o;if(this.type===t.SAMPLER_CUBE_SHADOW)o=Zl(Ym);else o=Jm;for(let a=0;a!==s;++a)n.setTextureCube(e[a]||o,r[a])}function lb(t,e,n){let i=this.cache,s=e.length,r=Yl(n,s);if(!Ze(i,r))t.uniform1iv(this.addr,r),$e(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||Zm,r[o])}function cb(t){switch(t){case 5126:return Wy;case 35664:return Xy;case 35665:return qy;case 35666:return Yy;case 35674:return Zy;case 35675:return $y;case 35676:return Jy;case 5124:case 35670:return Ky;case 35667:case 35671:return jy;case 35668:case 35672:return Qy;case 35669:case 35673:return tb;case 5125:return eb;case 36294:return nb;case 36295:return ib;case 36296:return sb;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return ob;case 35680:case 36300:case 36308:case 36293:return ab;case 36289:case 36303:case 36311:case 36292:return lb}}class Km{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vy(e.type)}}class jm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cb(e.type)}}class Qm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(t,e[o.id],n)}}}var Xu=/(\w+)(\])?(\[|\.)?/g;function Rm(t,e){t.seq.push(e),t.map[e.id]=e}function hb(t,e,n){let i=t.name,s=i.length;Xu.lastIndex=0;while(!0){let r=Xu.exec(i),o=Xu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){Rm(n,c===void 0?new Km(a,t,e):new jm(a,t,e));break}else{let d=n.map[a];if(d===void 0)d=new Qm(a),Rm(n,d);n=d}}}class Go{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=t.getActiveUniform(e,r),a=t.getUniformLocation(e,o.name);hb(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let o=e[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function Cm(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var ub=37297,db=0;function fb(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Pm=new ie;function pb(t){xe._getMatrix(Pm,xe.workingColorSpace,t);let e=`mat3( ${Pm.elements.map((n)=>n.toFixed(4))} )`;switch(xe.getTransfer(t)){case uu:return[e,"LinearTransferOETF"];case Pe:return[e,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Im(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+fb(t.getShaderSource(e),a)}else return r}function mb(t,e){let n=pb(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gb={[yh]:"Linear",[bh]:"Reinhard",[Sh]:"Cineon",[Eo]:"ACESFilmic",[wh]:"AgX",[Th]:"Neutral",[Mh]:"Custom"};function _b(t,e){let n=gb[e];if(n===void 0)return te("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Wl=new N;function xb(){xe.getLuminanceCoefficients(Wl);let t=Wl.x.toFixed(4),e=Wl.y.toFixed(4),n=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function vb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function yb(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function bb(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;if(r.type===t.FLOAT_MAT2)a=2;if(r.type===t.FLOAT_MAT3)a=3;if(r.type===t.FLOAT_MAT4)a=4;n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function zo(t){return t!==""}function Dm(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(t){return t.replace(Sb,Mb)}function Mb(t,e){let n=de[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yu(n)}var wb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nm(t){return t.replace(wb,Tb)}function Tb(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Um(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var Eb={[wo]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function Ab(t){return Eb[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rb={[os]:"ENVMAP_MODE_REFRACTION"};function Cb(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Rb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pb={[Up]:"ENVMAP_BLENDING_MULTIPLY",[Op]:"ENVMAP_BLENDING_MIX",[Fp]:"ENVMAP_BLENDING_ADD"};function Ib(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return Pb[t.combine]||"ENVMAP_BLENDING_NONE"}function Db(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=Ab(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cb(n),d=Ib(n),u=vb(n),m=yb(r),x=s.createProgram(),S,p,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(zo).join(`
`),S.length>0)S+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(zo).join(`
`),p.length>0)p+=`
`}else S=[Um(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),p=[Um(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==xi?"#define TONE_MAPPING":"",n.toneMapping!==xi?de.tonemapping_pars_fragment:"",n.toneMapping!==xi?_b("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,mb("linearToOutputTexel",n.outputColorSpace),xb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(zo).join(`
`);if(o=Yu(o),o=Dm(o,n),o=Lm(o,n),a=Yu(a),a=Dm(a,n),a=Lm(a,n),o=Nm(o),a=Nm(a),n.isRawShaderMaterial!==!0)g=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",n.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let w=g+S+o,T=g+p+a,M=Cm(s,s.VERTEX_SHADER,w),C=Cm(s,s.FRAGMENT_SHADER,T);if(s.attachShader(x,M),s.attachShader(x,C),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function A(R){if(t.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(C)||"",L=I.trim(),k=U.trim(),J=P.trim(),z=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,x,M,C);else{let H=Im(s,M,"vertex"),q=Im(s,C,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+H+`
`+q)}else if(L!=="")te("WebGLProgram: Program Info Log:",L);else if(k===""||J==="")tt=!1;if(tt)R.diagnostics={runnable:z,programLog:L,vertexShader:{log:k,prefix:S},fragmentShader:{log:J,prefix:p}}}s.deleteShader(M),s.deleteShader(C),f=new Go(s,x),b=bb(s,x)}let f;this.getUniforms=function(){if(f===void 0)A(this);return f};let b;this.getAttributes=function(){if(b===void 0)A(this);return b};let _=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(_===!1)_=s.getProgramParameter(x,ub);return _},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=db++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=C,this}var Lb=0;class tg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new eg(t),e.set(t,n);return n}}class eg{constructor(t){this.id=Lb++,this.code=t,this.usedTimes=0}}function Nb(t){return t===Gs||t===ml||t===gl}function Ub(t,e,n,i,s,r){let o=new vl,a=new tg,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){if(l.add(f),f===0)return"uv";return`uv${f}`}function x(f,b,_,R,I,U){let P=R.fog,L=I.geometry,k=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?R.environment:null,J=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,z=e.get(f.envMap||k,J),tt=u[f.type],H=i.precision;if(f.precision!==null){if(H=i.getMaxPrecision(f.precision),H!==f.precision)te("WebGLProgram.getParameters:",f.precision,"not supported, using",H,"instead.")}let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,yt=q!==void 0?q.length:0,_t=0;if(L.morphAttributes.position!==void 0)_t=1;if(L.morphAttributes.normal!==void 0)_t=2;if(L.morphAttributes.color!==void 0)_t=3;let j,lt,Dt,ct;if(tt){let Rt=Mi[tt];j=Rt.vertexShader,lt=Rt.fragmentShader}else{j=f.vertexShader,lt=f.fragmentShader;let Rt=a.getVertexShaderStage(f),pe=a.getFragmentShaderStage(f);a.update(f,Rt,pe),Dt=Rt.id,ct=pe.id}let ut=t.getRenderTarget(),dt=t.state.buffers.depth.getReversed(),Kt=I.isInstancedMesh===!0,Gt=I.isBatchedMesh===!0,Ot=!!f.map,Zt=!!f.matcap,et=!!z,at=et&&z.isPMREMTexture===!0,ft=!!f.aoMap,Tt=!!f.lightMap,Et=!!f.bumpMap&&f.wireframe===!1,Wt=!!f.normalMap,Xt=!!f.displacementMap,he=!!f.emissiveMap,fe=!!f.metalnessMap,ye=!!f.roughnessMap,F=f.anisotropy>0,Xe=f.clearcoat>0,re=f.diffuseRoughness>0,Ge=f.dispersion>0,bt=f.retroreflectivity>0,Te=f.iridescence>0,jt=f.sheen>0,ne=f.transmission>0,qe=F&&!!f.anisotropyMap,E=Xe&&!!f.clearcoatMap,v=Xe&&!!f.clearcoatNormalMap,V=Xe&&!!f.clearcoatRoughnessMap,ot=re&&!!f.diffuseRoughnessMap,st=Te&&!!f.iridescenceMap,gt=Te&&!!f.iridescenceThicknessMap,St=jt&&!!f.sheenColorMap,Z=jt&&!!f.sheenRoughnessMap,Q=!!f.specularMap,vt=!!f.specularColorMap,$t=!!f.specularIntensityMap,D=ne&&!!f.transmissionMap,K=ne&&!!f.thicknessMap,rt=!!f.gradientMap,pt=!!f.alphaMap,At=f.alphaTest>0,Pt=!!f.alphaHash,Ut=!!f.extensions,xt=xi;if(f.toneMapped){if(ut===null||ut.isXRRenderTarget===!0)xt=t.toneMapping}let oe=at?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,qt={shaderID:tt,shaderType:f.type,shaderName:f.name,vertexShader:j,fragmentShader:lt,defines:f.defines,customVertexShaderID:Dt,customFragmentShaderID:ct,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:H,batching:Gt,batchingColor:Gt&&I._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&I.instanceColor!==null,instancingMorph:Kt&&I.morphTexture!==null,outputColorSpace:ut===null?t.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ot,matcap:Zt,envMap:et,envMapMode:et&&z.mapping,envMapPMREM:at,envMapMaxLod:at?oe.length-1:null,envMapSize:at?oe[0].width:null,aoMap:ft,lightMap:Tt,bumpMap:Et,normalMap:Wt,displacementMap:Xt,emissiveMap:he,normalMapObjectSpace:Wt&&f.normalMapType===Zp,normalMapTangentSpace:Wt&&f.normalMapType===cu,packedNormalMap:Wt&&f.normalMapType===cu&&Nb(f.normalMap.format),metalnessMap:fe,roughnessMap:ye,anisotropy:F,anisotropyMap:qe,clearcoat:Xe,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:V,diffuseRoughness:re,diffuseRoughnessMap:ot,dispersion:Ge,retroreflection:bt,iridescence:Te,iridescenceMap:st,iridescenceThicknessMap:gt,sheen:jt,sheenColorMap:St,sheenRoughnessMap:Z,specularMap:Q,specularColorMap:vt,specularIntensityMap:$t,transmission:ne,transmissionMap:D,thicknessMap:K,gradientMap:rt,opaque:f.transparent===!1&&f.blending===To&&f.alphaToCoverage===!1,alphaMap:pt,alphaTest:At,alphaHash:Pt,combine:f.combine,mapUv:Ot&&m(f.map.channel),aoMapUv:ft&&m(f.aoMap.channel),lightMapUv:Tt&&m(f.lightMap.channel),bumpMapUv:Et&&m(f.bumpMap.channel),normalMapUv:Wt&&m(f.normalMap.channel),displacementMapUv:Xt&&m(f.displacementMap.channel),emissiveMapUv:he&&m(f.emissiveMap.channel),metalnessMapUv:fe&&m(f.metalnessMap.channel),roughnessMapUv:ye&&m(f.roughnessMap.channel),anisotropyMapUv:qe&&m(f.anisotropyMap.channel),clearcoatMapUv:E&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:v&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:st&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:St&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:Z&&m(f.sheenRoughnessMap.channel),specularMapUv:Q&&m(f.specularMap.channel),specularColorMapUv:vt&&m(f.specularColorMap.channel),specularIntensityMapUv:$t&&m(f.specularIntensityMap.channel),transmissionMapUv:D&&m(f.transmissionMap.channel),thicknessMapUv:K&&m(f.thicknessMap.channel),alphaMapUv:pt&&m(f.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Wt||F),vertexNormals:!!L.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Ot||pt),fog:!!P,useFog:f.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||L.attributes.normal===void 0&&Wt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:_t,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter((Rt)=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:t.shadowMap.enabled&&_.length>0,shadowMapType:t.shadowMap.type,toneMapping:xt,decodeVideoTexture:Ot&&f.map.isVideoTexture===!0&&xe.getTransfer(f.map.colorSpace)===Pe,decodeVideoTextureEmissive:he&&f.emissiveMap.isVideoTexture===!0&&xe.getTransfer(f.emissiveMap.colorSpace)===Pe,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Wn,flipSided:f.side===fn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Ut&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&f.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function S(f){let b=[];if(f.shaderID)b.push(f.shaderID);else b.push(f.customVertexShaderID),b.push(f.customFragmentShaderID);if(f.defines!==void 0)for(let _ in f.defines)b.push(_),b.push(f.defines[_]);if(f.isRawShaderMaterial===!1)p(b,f),g(b,f);return b.push(f.customProgramCacheKey),b.join()}function p(f,b){f.push(b.precision),f.push(b.outputColorSpace),f.push(b.envMapMode),f.push(b.envMapPMREM),f.push(b.envMapMaxLod),f.push(b.envMapSize),f.push(b.mapUv),f.push(b.alphaMapUv),f.push(b.lightMapUv),f.push(b.aoMapUv),f.push(b.bumpMapUv),f.push(b.normalMapUv),f.push(b.displacementMapUv),f.push(b.emissiveMapUv),f.push(b.metalnessMapUv),f.push(b.roughnessMapUv),f.push(b.anisotropyMapUv),f.push(b.clearcoatMapUv),f.push(b.clearcoatNormalMapUv),f.push(b.clearcoatRoughnessMapUv),f.push(b.diffuseRoughnessMapUv),f.push(b.iridescenceMapUv),f.push(b.iridescenceThicknessMapUv),f.push(b.sheenColorMapUv),f.push(b.sheenRoughnessMapUv),f.push(b.specularMapUv),f.push(b.specularColorMapUv),f.push(b.specularIntensityMapUv),f.push(b.transmissionMapUv),f.push(b.thicknessMapUv),f.push(b.combine),f.push(b.fogExp2),f.push(b.sizeAttenuation),f.push(b.morphTargetsCount),f.push(b.numSunLights),f.push(b.numDirLights),f.push(b.numPointLights),f.push(b.numSpotLights),f.push(b.numSpotLightMaps),f.push(b.numHemiLights),f.push(b.numRectAreaLights),f.push(b.numSunLightShadows),f.push(b.numDirLightShadows),f.push(b.numPointLightShadows),f.push(b.numSpotLightShadows),f.push(b.numSpotLightShadowsWithMaps),f.push(b.numLightProbeGrids),f.push(b.shadowMapType),f.push(b.toneMapping),f.push(b.numClippingPlanes),f.push(b.numClipIntersection),f.push(b.depthPacking)}function g(f,b){if(o.disableAll(),b.instancing)o.enable(0);if(b.instancingColor)o.enable(1);if(b.instancingMorph)o.enable(2);if(b.matcap)o.enable(3);if(b.envMap)o.enable(4);if(b.normalMapObjectSpace)o.enable(5);if(b.normalMapTangentSpace)o.enable(6);if(b.clearcoat)o.enable(7);if(b.iridescence)o.enable(8);if(b.alphaTest)o.enable(9);if(b.vertexColors)o.enable(10);if(b.vertexAlphas)o.enable(11);if(b.vertexUv1s)o.enable(12);if(b.vertexUv2s)o.enable(13);if(b.vertexUv3s)o.enable(14);if(b.vertexTangents)o.enable(15);if(b.anisotropy)o.enable(16);if(b.alphaHash)o.enable(17);if(b.batching)o.enable(18);if(b.dispersion)o.enable(19);if(b.retroreflection)o.enable(24);if(b.diffuseRoughness)o.enable(25);if(b.batchingColor)o.enable(20);if(b.gradientMap)o.enable(21);if(b.packedNormalMap)o.enable(22);if(b.vertexNormals)o.enable(23);if(f.push(o.mask),o.disableAll(),b.fog)o.enable(0);if(b.useFog)o.enable(1);if(b.flatShading)o.enable(2);if(b.logarithmicDepthBuffer)o.enable(3);if(b.reversedDepthBuffer)o.enable(4);if(b.skinning)o.enable(5);if(b.morphTargets)o.enable(6);if(b.morphNormals)o.enable(7);if(b.morphColors)o.enable(8);if(b.premultipliedAlpha)o.enable(9);if(b.shadowMapEnabled)o.enable(10);if(b.doubleSided)o.enable(11);if(b.flipSided)o.enable(12);if(b.useDepthPacking)o.enable(13);if(b.dithering)o.enable(14);if(b.transmission)o.enable(15);if(b.sheen)o.enable(16);if(b.opaque)o.enable(17);if(b.pointsUvs)o.enable(18);if(b.decodeVideoTexture)o.enable(19);if(b.decodeVideoTextureEmissive)o.enable(20);if(b.alphaToCoverage)o.enable(21);if(b.numLightProbeGrids>0)o.enable(22);if(b.hasPositionAttribute)o.enable(23);f.push(o.mask)}function w(f){let b=u[f.type],_;if(b){let R=Mi[b];_=dm.clone(R.uniforms)}else _=f.uniforms;return _}function T(f,b){let _=h.get(b);if(_!==void 0)++_.usedTimes;else _=new Db(t,b,f,s),c.push(_),h.set(b,_);return _}function M(f){if(--f.usedTimes===0){let b=c.indexOf(f);c[b]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function C(f){a.remove(f)}function A(){a.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:w,acquireProgram:T,releaseProgram:M,releaseShaderCache:C,programs:c,dispose:A}}function Ob(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);if(a===void 0)a={},t.set(o,a);return a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Fb(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function Om(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function Fm(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(u){let m=0;if(u.isInstancedMesh)m+=2;if(u.isSkinnedMesh)m+=1;return m}function a(u,m,x,S,p,g){let w=t[e];if(w===void 0)w={id:u.id,object:u,geometry:m,material:x,materialVariant:o(u),groupOrder:S,renderOrder:u.renderOrder,z:p,group:g},t[e]=w;else w.id=u.id,w.object=u,w.geometry=m,w.material=x,w.materialVariant=o(u),w.groupOrder=S,w.renderOrder=u.renderOrder,w.z=p,w.group=g;return e++,w}function l(u,m,x,S,p,g,w){if(w.reversedDepth===!0)p=-p;let T=a(u,m,x,S,p,g);if(x.transmission>0)i.push(T);else if(x.transparent===!0)s.push(T);else n.push(T)}function c(u,m,x,S,p,g){let w=a(u,m,x,S,p,g);if(x.transmission>0)i.unshift(w);else if(x.transparent===!0)s.unshift(w);else n.unshift(w)}function h(u,m){if(n.length>1)n.sort(u||Fb);if(i.length>1)i.sort(m||Om);if(s.length>1)s.sort(m||Om)}function d(){for(let u=e,m=t.length;u<m;u++){let x=t[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Bb(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;if(r===void 0)o=new Fm,t.set(i,[o]);else if(s>=r.length)o=new Fm,r.push(o);else o=r[s];return o}function n(){t=new WeakMap}return{get:e,dispose:n}}function kb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new N,color:new ue};break;case"SpotLight":n={position:new N,direction:new N,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new ue,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":n={color:new ue,position:new N,halfWidth:new N,halfHeight:new N};break}return t[e.id]=n,n}}}function zb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var Gb=0;function Hb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Vb(t){let e=new kb,n=zb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Ae,o=new Ae;function a(c){let h=0,d=0,u=0,m=0,x=0,S=0,p=0,g=0,w=0,T=0,M=0,C=0,A=0,f=0,b=0,_=0;c.sort(Hb);for(let I=0,U=c.length;I<U;I++){let P=c[I],{color:L,intensity:k,distance:J}=P,z=null;if(P.shadow&&P.shadow.map)if(P.shadow.map.texture.format===Gs)z=P.shadow.map.texture;else z=P.shadow.map.depthTexture||P.shadow.map.texture;if(P.isAmbientLight)h+=L.r*k,d+=L.g*k,u+=L.b*k;else if(P.isSunLight){let tt=e.get(P);if(tt.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,q=n.get(P);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[x]=q,i.sunShadowMap[x]=z;let yt=H.getViewportCount();for(let _t=0;_t<yt;_t++)i.sunShadowMatrix[S+_t]=H.getMatrix(_t),i.sunShadowCascade[S+_t]=H._cascadeData[_t];S+=yt,x++}i.sun[m]=tt,m++}else if(P.isDirectionalLight){let tt=e.get(P);if(tt.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,q=n.get(P);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=P.shadow.matrix,C++}i.directional[p]=tt,p++}else if(P.isSpotLight){let tt=e.get(P);tt.position.setFromMatrixPosition(P.matrixWorld),tt.color.copy(L).multiplyScalar(k),tt.distance=J,tt.coneCos=Math.cos(P.angle),tt.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),tt.decay=P.decay,i.spot[w]=tt;let H=P.shadow;if(P.map){if(i.spotLightMap[b]=P.map,b++,H.updateMatrices(P),P.castShadow)_++}if(i.spotLightMatrix[w]=H.matrix,P.castShadow){let q=n.get(P);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,i.spotShadow[w]=q,i.spotShadowMap[w]=z,f++}w++}else if(P.isRectAreaLight){let tt=e.get(P);tt.color.copy(L).multiplyScalar(k),tt.halfWidth.set(P.width*0.5,0,0),tt.halfHeight.set(0,P.height*0.5,0),i.rectArea[T]=tt,T++}else if(P.isPointLight){let tt=e.get(P);if(tt.color.copy(P.color).multiplyScalar(P.intensity),tt.distance=P.distance,tt.decay=P.decay,P.castShadow){let H=P.shadow,q=n.get(P);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,q.shadowCameraNear=H.camera.near,q.shadowCameraFar=H.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=P.shadow.matrix,A++}i.point[g]=tt,g++}else if(P.isHemisphereLight){let tt=e.get(P);tt.skyColor.copy(P.color).multiplyScalar(k),tt.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[M]=tt,M++}}if(T>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2;else i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;if(R.sunLength!==m||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==w||R.rectAreaLength!==T||R.hemiLength!==M||R.numSunShadows!==x||R.numDirectionalShadows!==C||R.numPointShadows!==A||R.numSpotShadows!==f||R.numSpotMaps!==b)i.sun.length=m,i.directional.length=p,i.spot.length=w,i.rectArea.length=T,i.point.length=g,i.hemi.length=M,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+b-_,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=_,R.sunLength=m,R.directionalLength=p,R.pointLength=g,R.spotLength=w,R.rectAreaLength=T,R.hemiLength=M,R.numSunShadows=x,R.numDirectionalShadows=C,R.numPointShadows=A,R.numSpotShadows=f,R.numSpotMaps=b,i.version=Gb++}function l(c,h){let d=0,u=0,m=0,x=0,S=0,p=0,g=h.matrixWorldInverse;for(let w=0,T=c.length;w<T;w++){let M=c[w];if(M.isSunLight){let C=i.sun[d];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let C=i.directional[u];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),u++}else if(M.isSpotLight){let C=i.spot[x];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),x++}else if(M.isRectAreaLight){let C=i.rectArea[S];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),C.halfWidth.set(M.width*0.5,0,0),C.halfHeight.set(0,M.height*0.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),S++}else if(M.isPointLight){let C=i.point[m];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),m++}else if(M.isHemisphereLight){let C=i.hemi[p];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function Bm(t){let e=new Vb(t),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function o(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function a(d){i.push(d)}function l(){e.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Wb(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;if(o===void 0)a=new Bm(t),e.set(s,[a]);else if(r>=o.length)a=new Bm(t),o.push(a);else a=o[r];return a}function i(){e=new WeakMap}return{get:n,dispose:i}}var Xb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qb=`uniform sampler2D shadow_pass;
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
}`,Yb=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Zb=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],km=new Ae,ko=new N,qu=new N;function $b(t,e,n){let i=new Us,s=new ht,r=new ht,o=new Ne,a=new Cu,l=new Pu,c={},h=n.maxTextureSize,d={[Nr]:fn,[fn]:Nr,[Wn]:Wn},u=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Xb,fragmentShader:qb}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let x=new wn;x.setAttribute("position",new gi(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let S=new ke(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wo;let g=this.type;this.render=function(A,f,b){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(A.length===0)return;if(this.type===ll)te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wo;let _=t.getRenderTarget(),R=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),U=t.state;if(U.setBlending(Fs),U.buffers.depth.getReversed()===!0)U.buffers.color.setClear(0,0,0,0);else U.buffers.color.setClear(1,1,1,1);U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=g!==this.type;if(P)f.traverse(function(L){if(L.material)if(Array.isArray(L.material))L.material.forEach((k)=>k.needsUpdate=!0);else L.material.needsUpdate=!0});for(let L=0,k=A.length;L<k;L++){let J=A[L],z=J.shadow;if(z===void 0){te("WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let tt=z.getFrameExtents();if(s.multiply(tt),r.copy(z.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,z.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,z.mapSize.y=r.y}let H=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=H,z.map===null||P===!0){if(z.map!==null){if(z.map.depthTexture!==null)z.map.depthTexture.dispose(),z.map.depthTexture=null;z.map.dispose()}if(this.type===Lr){if(J.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new qn(s.x,s.y,{format:Gs,type:yi,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),z.map.texture.name=J.name+".shadowMap",z.map.depthTexture=new hs(s.x,s.y,vi),z.map.depthTexture.name=J.name+".shadowMapDepth",z.map.depthTexture.format=zs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Nn,z.map.depthTexture.magFilter=Nn}else{if(J.isPointLight)z.map=new ql(s.x),z.map.depthTexture=new Al(s.x,as);else z.map=new qn(s.x,s.y),z.map.depthTexture=new hs(s.x,s.y,as);if(z.map.depthTexture.name=J.name+".shadowMap",z.map.depthTexture.format=zs,this.type===wo)z.map.depthTexture.compareFunction=H?fu:du,z.map.depthTexture.minFilter=Xn,z.map.depthTexture.magFilter=Xn;else z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Nn,z.map.depthTexture.magFilter=Nn}z.camera.updateProjectionMatrix()}if(z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y))z.map.setSize(s.x,s.y);let q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();if(J.isPointLight!==!0)z.updateMatrices(J,b);let yt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let _t=0;_t<q;_t++){let j=z.getCamera(_t);if(J.isPointLight){let{camera:lt,matrix:Dt}=z,ct=J.distance||lt.far;if(ct!==lt.far)lt.far=ct,lt.updateProjectionMatrix();ko.setFromMatrixPosition(J.matrixWorld),lt.position.copy(ko),qu.copy(lt.position),qu.add(Yb[_t]),lt.up.copy(Zb[_t]),lt.lookAt(qu),lt.updateMatrixWorld(),Dt.makeTranslation(-ko.x,-ko.y,-ko.z),km.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),z._frustum.setFromProjectionMatrix(km,lt.coordinateSystem,lt.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,_t),t.clear();else{if(_t===0)t.setRenderTarget(z.map),t.clear();let lt=z.getViewport(_t);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),U.viewport(o)}i=z.getFrustum(_t),M(f,b,j,J,yt,this.type)}if(z.isPointLightShadow!==!0&&this.type===Lr)w(z,b);z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,t.setRenderTarget(_,R,I)};function w(A,f){let b=e.update(S);if(u.defines.VSM_SAMPLES!==A.blurSamples)u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new qn(s.x,s.y,{format:Gs,type:yi});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(f,null,b,u,S,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(f,null,b,m,S,null)}function T(A,f,b,_){let R=null,I=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)R=I;else if(R=b.isPointLight===!0?l:a,t.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let U=R.uuid,P=f.uuid,L=c[U];if(L===void 0)L={},c[U]=L;let k=L[P];if(k===void 0)k=R.clone(),L[P]=k,f.addEventListener("dispose",C);R=k}if(R.visible=f.visible,R.wireframe=f.wireframe,_===Lr)R.side=f.shadowSide!==null?f.shadowSide:f.side;else R.side=f.shadowSide!==null?f.shadowSide:d[f.side];if(R.alphaMap=f.alphaMap,R.alphaTest=f.alphaToCoverage===!0?0.5:f.alphaTest,R.map=f.map,R.clipShadows=f.clipShadows,R.clippingPlanes=f.clippingPlanes,R.clipIntersection=f.clipIntersection,R.displacementMap=f.displacementMap,R.displacementScale=f.displacementScale,R.displacementBias=f.displacementBias,R.wireframeLinewidth=f.wireframeLinewidth,R.linewidth=f.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=t.properties.get(R);U.light=b}return R}function M(A,f,b,_,R,I){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&I===Lr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let L=e.update(A),k=A.material;if(Array.isArray(k)){let J=L.groups;for(let z=0,tt=J.length;z<tt;z++){let H=J[z],q=k[H.materialIndex];if(q&&q.visible){let yt=T(A,q,_,I);A.onBeforeShadow(t,A,f,b,L,yt,H),t.renderBufferDirect(b,null,L,yt,A,H),A.onAfterShadow(t,A,f,b,L,yt,H)}}}else if(k.visible){let J=T(A,k,_,I);A.onBeforeShadow(t,A,f,b,L,J,null),t.renderBufferDirect(b,null,L,J,A,null),A.onAfterShadow(t,A,f,b,L,J,null)}}}let P=A.children;for(let L=0,k=P.length;L<k;L++)M(P[L],f,b,_,R,I)}function C(A){A.target.removeEventListener("dispose",C);for(let b in c){let _=c[b],R=A.target.uuid;if(R in _)_[R].dispose(),delete _[R]}}}function Jb(t,e){function n(){let D=!1,K=new Ne,rt=null,pt=new Ne(0,0,0,0);return{setMask:function(At){if(rt!==At&&!D)t.colorMask(At,At,At,At),rt=At},setLocked:function(At){D=At},setClear:function(At,Pt,Ut,xt,oe){if(oe===!0)At*=xt,Pt*=xt,Ut*=xt;if(K.set(At,Pt,Ut,xt),pt.equals(K)===!1)t.clearColor(At,Pt,Ut,xt),pt.copy(K)},reset:function(){D=!1,rt=null,pt.set(-1,0,0,0)}}}function i(){let D=!1,K=!1,rt=null,pt=null,At=null;return{setReversed:function(Pt){if(K!==Pt){let Ut=e.get("EXT_clip_control");if(Pt)Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT);else Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);K=Pt;let xt=At;At=null,this.setClear(xt)}},getReversed:function(){return K},setTest:function(Pt){if(Pt)dt(t.DEPTH_TEST);else Kt(t.DEPTH_TEST)},setMask:function(Pt){if(rt!==Pt&&!D)t.depthMask(Pt),rt=Pt},setFunc:function(Pt){if(K)Pt=im[Pt];if(pt!==Pt){switch(Pt){case Rp:t.depthFunc(t.NEVER);break;case Cp:t.depthFunc(t.ALWAYS);break;case Pp:t.depthFunc(t.LESS);break;case vh:t.depthFunc(t.LEQUAL);break;case Ip:t.depthFunc(t.EQUAL);break;case Dp:t.depthFunc(t.GEQUAL);break;case Lp:t.depthFunc(t.GREATER);break;case Np:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}pt=Pt}},setLocked:function(Pt){D=Pt},setClear:function(Pt){if(At!==Pt){if(At=Pt,K)Pt=1-Pt;t.clearDepth(Pt)}},reset:function(){D=!1,rt=null,pt=null,At=null,K=!1}}}function s(){let D=!1,K=null,rt=null,pt=null,At=null,Pt=null,Ut=null,xt=null,oe=null;return{setTest:function(qt){if(!D)if(qt)dt(t.STENCIL_TEST);else Kt(t.STENCIL_TEST)},setMask:function(qt){if(K!==qt&&!D)t.stencilMask(qt),K=qt},setFunc:function(qt,Rt,pe){if(rt!==qt||pt!==Rt||At!==pe)t.stencilFunc(qt,Rt,pe),rt=qt,pt=Rt,At=pe},setOp:function(qt,Rt,pe){if(Pt!==qt||Ut!==Rt||xt!==pe)t.stencilOp(qt,Rt,pe),Pt=qt,Ut=Rt,xt=pe},setLocked:function(qt){D=qt},setClear:function(qt){if(oe!==qt)t.clearStencil(qt),oe=qt},reset:function(){D=!1,K=null,rt=null,pt=null,At=null,Pt=null,Ut=null,xt=null,oe=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},d={},u={},m=new WeakMap,x=[],S=null,p=!1,g=null,w=null,T=null,M=null,C=null,A=null,f=null,b=new ue(0,0,0),_=0,R=!1,I=null,U=null,P=null,L=null,k=null,J=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,tt=0,H=t.getParameter(t.VERSION);if(H.indexOf("WebGL")!==-1)tt=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=tt>=1;else if(H.indexOf("OpenGL ES")!==-1)tt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=tt>=2;let q=null,yt={},_t=t.getParameter(t.SCISSOR_BOX),j=t.getParameter(t.VIEWPORT),lt=new Ne().fromArray(_t),Dt=new Ne().fromArray(j);function ct(D,K,rt,pt){let At=new Uint8Array(4),Pt=t.createTexture();t.bindTexture(D,Pt),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ut=0;Ut<rt;Ut++)if(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)t.texImage3D(K,0,t.RGBA,1,1,pt,0,t.RGBA,t.UNSIGNED_BYTE,At);else t.texImage2D(K+Ut,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,At);return Pt}let ut={};ut[t.TEXTURE_2D]=ct(t.TEXTURE_2D,t.TEXTURE_2D,1),ut[t.TEXTURE_CUBE_MAP]=ct(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[t.TEXTURE_2D_ARRAY]=ct(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ut[t.TEXTURE_3D]=ct(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(t.DEPTH_TEST),o.setFunc(vh),Wt(!1),Xt(mh),dt(t.CULL_FACE),Tt(Fs);function dt(D){if(h[D]!==!0)t.enable(D),h[D]=!0}function Kt(D){if(h[D]!==!1)t.disable(D),h[D]=!1}function Gt(D,K){if(D===t.FRAMEBUFFER){if(u[t.DRAW_FRAMEBUFFER]===K&&u[t.READ_FRAMEBUFFER]===K)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,K),u[t.DRAW_FRAMEBUFFER]=K,u[t.READ_FRAMEBUFFER]=K,!0}if(u[D]===K)return!1;return t.bindFramebuffer(D,K),u[D]=K,!0}function Ot(D){if(D===t.FRAMEBUFFER)D=t.DRAW_FRAMEBUFFER;return u[D]||null}function Zt(D,K){let rt=x,pt=!1;if(D){if(rt=m.get(K),rt===void 0)rt=[],m.set(K,rt);let At=D.textures;if(rt.length!==At.length||rt[0]!==t.COLOR_ATTACHMENT0){for(let Pt=0,Ut=At.length;Pt<Ut;Pt++)rt[Pt]=t.COLOR_ATTACHMENT0+Pt;rt.length=At.length,pt=!0}}else if(rt[0]!==t.BACK)rt[0]=t.BACK,pt=!0;if(pt)t.drawBuffers(rt)}function et(D){if(S!==D)return t.useProgram(D),S=D,!0;return!1}let at={[Ur]:t.FUNC_ADD,[cp]:t.FUNC_SUBTRACT,[hp]:t.FUNC_REVERSE_SUBTRACT};at[up]=t.MIN,at[dp]=t.MAX;let ft={[fp]:t.ZERO,[pp]:t.ONE,[mp]:t.SRC_COLOR,[_p]:t.SRC_ALPHA,[Mp]:t.SRC_ALPHA_SATURATE,[bp]:t.DST_COLOR,[vp]:t.DST_ALPHA,[gp]:t.ONE_MINUS_SRC_COLOR,[xp]:t.ONE_MINUS_SRC_ALPHA,[Sp]:t.ONE_MINUS_DST_COLOR,[yp]:t.ONE_MINUS_DST_ALPHA,[wp]:t.CONSTANT_COLOR,[Tp]:t.ONE_MINUS_CONSTANT_COLOR,[Ep]:t.CONSTANT_ALPHA,[Ap]:t.ONE_MINUS_CONSTANT_ALPHA};function Tt(D,K,rt,pt,At,Pt,Ut,xt,oe,qt){if(D===Fs){if(p===!0)Kt(t.BLEND),p=!1;return}if(p===!1)dt(t.BLEND),p=!0;if(D!==lp){if(D!==g||qt!==R){if(w!==Ur||C!==Ur)t.blendEquation(t.FUNC_ADD),w=Ur,C=Ur;if(qt)switch(D){case To:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case gh:t.blendFunc(t.ONE,t.ONE);break;case _h:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case xh:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Qt("WebGLState: Invalid blending: ",D);break}else switch(D){case To:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case gh:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case _h:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",D);break}T=null,M=null,A=null,f=null,b.set(0,0,0),_=0,g=D,R=qt}return}if(At=At||K,Pt=Pt||rt,Ut=Ut||pt,K!==w||At!==C)t.blendEquationSeparate(at[K],at[At]),w=K,C=At;if(rt!==T||pt!==M||Pt!==A||Ut!==f)t.blendFuncSeparate(ft[rt],ft[pt],ft[Pt],ft[Ut]),T=rt,M=pt,A=Pt,f=Ut;if(xt.equals(b)===!1||oe!==_)t.blendColor(xt.r,xt.g,xt.b,oe),b.copy(xt),_=oe;g=D,R=!1}function Et(D,K){D.side===Wn?Kt(t.CULL_FACE):dt(t.CULL_FACE);let rt=D.side===fn;if(K)rt=!rt;Wt(rt),D.blending===To&&D.transparent===!1?Tt(Fs):Tt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let pt=D.stencilWrite;if(a.setTest(pt),pt)a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass);fe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?dt(t.SAMPLE_ALPHA_TO_COVERAGE):Kt(t.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(D){if(I!==D){if(D)t.frontFace(t.CW);else t.frontFace(t.CCW);I=D}}function Xt(D){if(D!==op){if(dt(t.CULL_FACE),D!==U)if(D===mh)t.cullFace(t.BACK);else if(D===ap)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Kt(t.CULL_FACE);U=D}function he(D){if(D!==P){if(z)t.lineWidth(D);P=D}}function fe(D,K,rt){if(D){if(dt(t.POLYGON_OFFSET_FILL),L!==K||k!==rt){if(L=K,k=rt,o.getReversed())K=-K,rt=-rt;t.polygonOffset(K,rt)}}else Kt(t.POLYGON_OFFSET_FILL)}function ye(D){if(D)dt(t.SCISSOR_TEST);else Kt(t.SCISSOR_TEST)}function F(D){if(D===void 0)D=t.TEXTURE0+J-1;if(q!==D)t.activeTexture(D),q=D}function Xe(D,K,rt){if(rt===void 0)if(q===null)rt=t.TEXTURE0+J-1;else rt=q;let pt=yt[rt];if(pt===void 0)pt={type:void 0,texture:void 0},yt[rt]=pt;if(pt.type!==D||pt.texture!==K){if(q!==rt)t.activeTexture(rt),q=rt;t.bindTexture(D,K||ut[D]),pt.type=D,pt.texture=K}}function re(){let D=yt[q];if(D!==void 0&&D.type!==void 0)t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0}function Ge(){try{t.compressedTexImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function bt(){try{t.compressedTexImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function Te(){try{t.texSubImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function jt(){try{t.texSubImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function ne(){try{t.compressedTexSubImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function qe(){try{t.compressedTexSubImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function E(){try{t.texStorage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function v(){try{t.texStorage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function V(){try{t.texImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function ot(){try{t.texImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function st(D){if(d[D]!==void 0)return d[D];else return t.getParameter(D)}function gt(D,K){if(d[D]!==K)t.pixelStorei(D,K),d[D]=K}function St(D){if(lt.equals(D)===!1)t.scissor(D.x,D.y,D.z,D.w),lt.copy(D)}function Z(D){if(Dt.equals(D)===!1)t.viewport(D.x,D.y,D.z,D.w),Dt.copy(D)}function Q(D,K){let rt=c.get(K);if(rt===void 0)rt=new WeakMap,c.set(K,rt);let pt=rt.get(D);if(pt===void 0)pt=t.getUniformBlockIndex(K,D.name),t.uniformBlockBinding(K,pt,pt),rt.set(D,pt)}function vt(D,K,rt){let At=c.get(K).get(D);if(l[At]!==rt)t.bindBufferBase(t.UNIFORM_BUFFER,At,rt),l[At]=rt}function $t(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,yt={},u={},l={},m=new WeakMap,x=[],S=null,p=!1,g=null,w=null,T=null,M=null,C=null,A=null,f=null,b=new ue(0,0,0),_=0,R=!1,I=null,U=null,P=null,L=null,k=null,lt.set(0,0,t.canvas.width,t.canvas.height),Dt.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Kt,bindFramebuffer:Gt,getBoundFramebuffer:Ot,drawBuffers:Zt,useProgram:et,setBlending:Tt,setMaterial:Et,setFlipSided:Wt,setCullFace:Xt,setLineWidth:he,setPolygonOffset:fe,setScissorTest:ye,activeTexture:F,bindTexture:Xe,unbindTexture:re,compressedTexImage2D:Ge,compressedTexImage3D:bt,texImage2D:V,texImage3D:ot,pixelStorei:gt,getParameter:st,updateUBOMapping:Q,uniformBlockBinding:vt,texStorage2D:E,texStorage3D:v,texSubImage2D:Te,texSubImage3D:jt,compressedTexSubImage2D:ne,compressedTexSubImage3D:qe,scissor:St,viewport:Z,reset:$t}}function Kb(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,d=new Set,u,m=new WeakMap,x=new Set,S=new FinalizationRegistry((E)=>x.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(E){}function g(E,v){return p?new OffscreenCanvas(E,v):vo("canvas")}function w(E,v,V){let ot=1,st=qe(E);if(st.width>V||st.height>V)ot=V/Math.max(st.width,st.height);if(ot<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let gt=Math.floor(ot*st.width),St=Math.floor(ot*st.height);if(u===void 0)u=g(gt,St);let Z=v?g(gt,St):u;return Z.width=gt,Z.height=St,Z.getContext("2d").drawImage(E,0,0,gt,St),te("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+gt+"x"+St+")."),Z}else{if("data"in E)te("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+").");return E}return E}function T(E){if(E.type===vi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return E.generateMipmaps}function M(E){t.generateMipmap(E)}function C(E){if(E.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(E.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function A(E,v,V,ot,st,gt=!1){if(E!==null){if(t[E]!==void 0)return t[E];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let St;if(ot){if(St=e.get("EXT_texture_norm16"),!St)te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Z=v;if(v===t.RED){if(V===t.FLOAT)Z=t.R32F;if(V===t.HALF_FLOAT)Z=t.R16F;if(V===t.UNSIGNED_BYTE)Z=t.R8;if(V===t.UNSIGNED_SHORT&&St)Z=St.R16_EXT;if(V===t.SHORT&&St)Z=St.R16_SNORM_EXT}if(v===t.RED_INTEGER){if(V===t.UNSIGNED_BYTE)Z=t.R8UI;if(V===t.UNSIGNED_SHORT)Z=t.R16UI;if(V===t.UNSIGNED_INT)Z=t.R32UI;if(V===t.BYTE)Z=t.R8I;if(V===t.SHORT)Z=t.R16I;if(V===t.INT)Z=t.R32I}if(v===t.RG){if(V===t.FLOAT)Z=t.RG32F;if(V===t.HALF_FLOAT)Z=t.RG16F;if(V===t.UNSIGNED_BYTE)Z=t.RG8;if(V===t.UNSIGNED_SHORT&&St)Z=St.RG16_EXT;if(V===t.SHORT&&St)Z=St.RG16_SNORM_EXT}if(v===t.RG_INTEGER){if(V===t.UNSIGNED_BYTE)Z=t.RG8UI;if(V===t.UNSIGNED_SHORT)Z=t.RG16UI;if(V===t.UNSIGNED_INT)Z=t.RG32UI;if(V===t.BYTE)Z=t.RG8I;if(V===t.SHORT)Z=t.RG16I;if(V===t.INT)Z=t.RG32I}if(v===t.RGB_INTEGER){if(V===t.UNSIGNED_BYTE)Z=t.RGB8UI;if(V===t.UNSIGNED_SHORT)Z=t.RGB16UI;if(V===t.UNSIGNED_INT)Z=t.RGB32UI;if(V===t.BYTE)Z=t.RGB8I;if(V===t.SHORT)Z=t.RGB16I;if(V===t.INT)Z=t.RGB32I}if(v===t.RGBA_INTEGER){if(V===t.UNSIGNED_BYTE)Z=t.RGBA8UI;if(V===t.UNSIGNED_SHORT)Z=t.RGBA16UI;if(V===t.UNSIGNED_INT)Z=t.RGBA32UI;if(V===t.BYTE)Z=t.RGBA8I;if(V===t.SHORT)Z=t.RGBA16I;if(V===t.INT)Z=t.RGBA32I}if(v===t.RGB){if(V===t.UNSIGNED_SHORT&&St)Z=St.RGB16_EXT;if(V===t.SHORT&&St)Z=St.RGB16_SNORM_EXT;if(V===t.UNSIGNED_INT_5_9_9_9_REV)Z=t.RGB9_E5;if(V===t.UNSIGNED_INT_10F_11F_11F_REV)Z=t.R11F_G11F_B10F}if(v===t.RGBA){let Q=gt?uu:xe.getTransfer(st);if(V===t.FLOAT)Z=t.RGBA32F;if(V===t.HALF_FLOAT)Z=t.RGBA16F;if(V===t.UNSIGNED_BYTE)Z=Q===Pe?t.SRGB8_ALPHA8:t.RGBA8;if(V===t.UNSIGNED_SHORT&&St)Z=St.RGBA16_EXT;if(V===t.SHORT&&St)Z=St.RGBA16_SNORM_EXT;if(V===t.UNSIGNED_SHORT_4_4_4_4)Z=t.RGBA4;if(V===t.UNSIGNED_SHORT_5_5_5_1)Z=t.RGB5_A1}if(Z===t.R16F||Z===t.R32F||Z===t.RG16F||Z===t.RG32F||Z===t.RGBA16F||Z===t.RGBA32F)e.get("EXT_color_buffer_float");return Z}function f(E,v){let V;if(E){if(v===null||v===as||v===ks)V=t.DEPTH24_STENCIL8;else if(v===vi)V=t.DEPTH32F_STENCIL8;else if(v===Co)V=t.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(v===null||v===as||v===ks)V=t.DEPTH_COMPONENT24;else if(v===vi)V=t.DEPTH_COMPONENT32F;else if(v===Co)V=t.DEPTH_COMPONENT16;return V}function b(E,v){if(T(E)===!0||E.isFramebufferTexture&&E.minFilter!==Nn&&E.minFilter!==Xn)return Math.log2(Math.max(v.width,v.height))+1;else if(E.mipmaps.length>0)return E.mipmaps.length;else if(E.isCompressedTexture&&Array.isArray(E.image))return v.mipmaps.length;else return 1}function _(E){let v=new WeakRef(E);i.get(E).__ref=v,x.add(v),S.register(E,v,v)}function R(E){let v=i.get(E).__ref;if(v===void 0)return;x.delete(v),S.unregister(v)}function I(E){P(E.target)}function U(E){L(E.target)}function P(E){if(E.removeEventListener("dispose",I),R(E),J(E),E.isVideoTexture)h.delete(E);if(E.isHTMLTexture)d.delete(E)}function L(E){E.removeEventListener("dispose",U),R(E),tt(E)}function k(){for(let E of x){let v=E.deref();if(v===void 0)continue;if(v.isRenderTarget===!0)L(v);else P(v)}x.clear(),d.clear()}function J(E){let v=i.get(E);if(v.__webglInit===void 0)return;let V=E.source,ot=m.get(V);if(ot){let st=ot[v.__cacheKey];if(st.usedTimes--,st.usedTimes===0)z(E);if(Object.keys(ot).length===0)m.delete(V)}i.remove(E)}function z(E){let v=i.get(E);t.deleteTexture(v.__webglTexture);let V=E.source,ot=m.get(V);delete ot[v.__cacheKey],o.memory.textures--}function tt(E){let v=i.get(E);if(v.__depthDisposeCallback)v.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E)P(V);if(E.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(v.__webglFramebuffer[st]))for(let gt=0;gt<v.__webglFramebuffer[st].length;gt++)t.deleteFramebuffer(v.__webglFramebuffer[st][gt]);else t.deleteFramebuffer(v.__webglFramebuffer[st]);if(v.__webglDepthbuffer)t.deleteRenderbuffer(v.__webglDepthbuffer[st])}else{if(Array.isArray(v.__webglFramebuffer))for(let st=0;st<v.__webglFramebuffer.length;st++)t.deleteFramebuffer(v.__webglFramebuffer[st]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer)t.deleteRenderbuffer(v.__webglDepthbuffer);if(v.__webglMultisampledFramebuffer)t.deleteFramebuffer(v.__webglMultisampledFramebuffer);if(v.__webglColorRenderbuffer){for(let st=0;st<v.__webglColorRenderbuffer.length;st++)if(v.__webglColorRenderbuffer[st])t.deleteRenderbuffer(v.__webglColorRenderbuffer[st])}if(v.__webglDepthRenderbuffer)t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ot=E.textures;for(let st=0,gt=ot.length;st<gt;st++){let St=i.get(ot[st]);if(St.__webglTexture)t.deleteTexture(St.__webglTexture),o.memory.textures--;i.remove(ot[st])}i.remove(E)}let H=0;function q(){H=0}function yt(){return H}function _t(E){H=E}function j(){let E=H;if(E>=s.maxTextures)te("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures);return H+=1,E}function lt(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function Dt(E,v){let V=i.get(E);if(E.isVideoTexture)jt(E);if(E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let ot=E.image;if(ot===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(V,E,v);return}}else if(E.isExternalTexture)V.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,V.__webglTexture,t.TEXTURE0+v)}function ct(E,v){let V=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){Tt(V,E,v);return}else if(E.isExternalTexture)V.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,V.__webglTexture,t.TEXTURE0+v)}function ut(E,v){let V=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){Tt(V,E,v);return}n.bindTexture(t.TEXTURE_3D,V.__webglTexture,t.TEXTURE0+v)}function dt(E,v){let V=i.get(E);if(E.version>0&&V.__version!==E.version){Et(V,E,v);return}n.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture,t.TEXTURE0+v)}let Kt={[Bp]:t.REPEAT,[cl]:t.CLAMP_TO_EDGE,[kp]:t.MIRRORED_REPEAT},Gt={[Nn]:t.NEAREST,[hl]:t.NEAREST_MIPMAP_NEAREST,[Eh]:t.NEAREST_MIPMAP_LINEAR,[Xn]:t.LINEAR,[zp]:t.LINEAR_MIPMAP_NEAREST,[Or]:t.LINEAR_MIPMAP_LINEAR},Ot={[$p]:t.NEVER,[pu]:t.ALWAYS,[Jp]:t.LESS,[du]:t.LEQUAL,[Kp]:t.EQUAL,[fu]:t.GEQUAL,[jp]:t.GREATER,[Qp]:t.NOTEQUAL};function Zt(E,v){let{magFilter:V,minFilter:ot}=v;if(v.type===vi&&v.format!==zs&&v.format!==Gi&&e.has("OES_texture_float_linear")===!1){if(V!==Nn||ot!==Nn&&ot!==hl)mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");V=Nn,ot=ot!==Nn&&ot!==Xn&&v.mipmaps.length>0?hl:Nn}if(t.texParameteri(E,t.TEXTURE_WRAP_S,Kt[v.wrapS]),t.texParameteri(E,t.TEXTURE_WRAP_T,Kt[v.wrapT]),E===t.TEXTURE_3D||E===t.TEXTURE_2D_ARRAY)t.texParameteri(E,t.TEXTURE_WRAP_R,Kt[v.wrapR]);if(t.texParameteri(E,t.TEXTURE_MAG_FILTER,Gt[V]),t.texParameteri(E,t.TEXTURE_MIN_FILTER,Gt[ot]),v.compareFunction)t.texParameteri(E,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(E,t.TEXTURE_COMPARE_FUNC,Ot[v.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Nn)return;if(v.minFilter!==Eh&&v.minFilter!==Or)return;if(v.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let st=e.get("EXT_texture_filter_anisotropic");t.texParameterf(E,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function et(E,v){let V=!1;if(E.__webglInit===void 0)E.__webglInit=!0,v.addEventListener("dispose",I),_(v);let ot=v.source,st=m.get(ot);if(st===void 0)st={},m.set(ot,st);let gt=lt(v);if(gt!==E.__cacheKey){if(st[gt]===void 0)st[gt]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,V=!0;st[gt].usedTimes++;let St=st[E.__cacheKey];if(St!==void 0){if(st[E.__cacheKey].usedTimes--,St.usedTimes===0)z(v)}E.__cacheKey=gt,E.__webglTexture=st[gt].texture}return V}function at(E,v,V){return Math.floor(Math.floor(E/V)/v)}function ft(E,v,V,ot){let gt=E.updateRanges;if(gt.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,v.width,v.height,V,ot,v.data);else{gt.sort(($t,D)=>$t.start-D.start);let St=0;for(let $t=1;$t<gt.length;$t++){let D=gt[St],K=gt[$t],rt=D.start+D.count,pt=at(K.start,v.width,4),At=at(D.start,v.width,4);if(K.start<=rt+1&&pt===At&&at(K.start+K.count-1,v.width,4)===pt)D.count=Math.max(D.count,K.start+K.count-D.start);else++St,gt[St]=K}gt.length=St+1;let Z=n.getParameter(t.UNPACK_ROW_LENGTH),Q=n.getParameter(t.UNPACK_SKIP_PIXELS),vt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,v.width);for(let $t=0,D=gt.length;$t<D;$t++){let K=gt[$t],rt=Math.floor(K.start/4),pt=Math.ceil(K.count/4),At=rt%v.width,Pt=Math.floor(rt/v.width),Ut=pt,xt=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,At),n.pixelStorei(t.UNPACK_SKIP_ROWS,Pt),n.texSubImage2D(t.TEXTURE_2D,0,At,Pt,Ut,1,V,ot,v.data)}E.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Z),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(t.UNPACK_SKIP_ROWS,vt)}}function Tt(E,v,V){let ot=t.TEXTURE_2D;if(v.isDataArrayTexture||v.isCompressedArrayTexture)ot=t.TEXTURE_2D_ARRAY;if(v.isData3DTexture)ot=t.TEXTURE_3D;let st=et(E,v),gt=v.source;n.bindTexture(ot,E.__webglTexture,t.TEXTURE0+V);let St=i.get(gt);if(gt.version!==St.__version||st===!0){if(n.activeTexture(t.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let xt=xe.getPrimaries(xe.workingColorSpace),oe=v.colorSpace===Hs?null:xe.getPrimaries(v.colorSpace),qt=v.colorSpace===Hs||xt===oe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment);let Q=w(v.image,!1,s.maxTextureSize);Q=ne(v,Q);let vt=r.convert(v.format,v.colorSpace),$t=r.convert(v.type),D=A(v.internalFormat,vt,$t,v.normalized,v.colorSpace,v.isVideoTexture);Zt(ot,v);let K,rt=v.mipmaps,pt=v.isVideoTexture!==!0,At=St.__version===void 0||st===!0,Pt=gt.dataReady,Ut=b(v,Q);if(v.isDepthTexture){if(D=f(v.format===Gi,v.type),At)if(pt)n.texStorage2D(t.TEXTURE_2D,1,D,Q.width,Q.height);else n.texImage2D(t.TEXTURE_2D,0,D,Q.width,Q.height,0,vt,$t,null)}else if(v.isDataTexture)if(rt.length>0){if(pt&&At)n.texStorage2D(t.TEXTURE_2D,Ut,D,rt[0].width,rt[0].height);for(let xt=0,oe=rt.length;xt<oe;xt++)if(K=rt[xt],pt){if(Pt)n.texSubImage2D(t.TEXTURE_2D,xt,0,0,K.width,K.height,vt,$t,K.data)}else n.texImage2D(t.TEXTURE_2D,xt,D,K.width,K.height,0,vt,$t,K.data);v.generateMipmaps=!1}else if(pt){if(At)n.texStorage2D(t.TEXTURE_2D,Ut,D,Q.width,Q.height);if(Pt)ft(v,Q,vt,$t)}else n.texImage2D(t.TEXTURE_2D,0,D,Q.width,Q.height,0,vt,$t,Q.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){if(pt&&At)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ut,D,rt[0].width,rt[0].height,Q.depth);for(let xt=0,oe=rt.length;xt<oe;xt++)if(K=rt[xt],v.format!==zi)if(vt!==null)if(pt){if(Pt)if(v.layerUpdates.size>0){let qt=Wu(K.width,K.height,v.format,v.type);for(let Rt of v.layerUpdates){let pe=K.data.subarray(Rt*qt/K.data.BYTES_PER_ELEMENT,(Rt+1)*qt/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,xt,0,0,Rt,K.width,K.height,1,vt,pe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,xt,0,0,0,K.width,K.height,Q.depth,vt,K.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,xt,D,K.width,K.height,Q.depth,0,K.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pt){if(Pt)n.texSubImage3D(t.TEXTURE_2D_ARRAY,xt,0,0,0,K.width,K.height,Q.depth,vt,$t,K.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,xt,D,K.width,K.height,Q.depth,0,vt,$t,K.data);if(v.layerUpdates.size>0)v.clearLayerUpdates()}else{if(pt&&At)n.texStorage2D(t.TEXTURE_2D,Ut,D,rt[0].width,rt[0].height);for(let xt=0,oe=rt.length;xt<oe;xt++)if(K=rt[xt],v.format!==zi)if(vt!==null)if(pt){if(Pt)n.compressedTexSubImage2D(t.TEXTURE_2D,xt,0,0,K.width,K.height,vt,K.data)}else n.compressedTexImage2D(t.TEXTURE_2D,xt,D,K.width,K.height,0,K.data);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pt){if(Pt)n.texSubImage2D(t.TEXTURE_2D,xt,0,0,K.width,K.height,vt,$t,K.data)}else n.texImage2D(t.TEXTURE_2D,xt,D,K.width,K.height,0,vt,$t,K.data)}else if(v.isDataArrayTexture)if(pt){if(At)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ut,D,Q.width,Q.height,Q.depth);if(Pt)if(v.layerUpdates.size>0){let xt=Wu(Q.width,Q.height,v.format,v.type);for(let oe of v.layerUpdates){let qt=Q.data.subarray(oe*xt/Q.data.BYTES_PER_ELEMENT,(oe+1)*xt/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,oe,Q.width,Q.height,1,vt,$t,qt)}v.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,vt,$t,Q.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,vt,$t,Q.data);else if(v.isData3DTexture)if(pt){if(At)n.texStorage3D(t.TEXTURE_3D,Ut,D,Q.width,Q.height,Q.depth);if(Pt)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,vt,$t,Q.data)}else n.texImage3D(t.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,vt,$t,Q.data);else if(v.isFramebufferTexture){if(At)if(pt)n.texStorage2D(t.TEXTURE_2D,Ut,D,Q.width,Q.height);else{let xt=Q.width,oe=Q.height;for(let qt=0;qt<Ut;qt++)n.texImage2D(t.TEXTURE_2D,qt,D,xt,oe,0,vt,$t,null),xt>>=1,oe>>=1}}else if(v.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let xt=t.canvas;if(xt.getAttribute("content")!=="drawable")xt.setAttribute("content","drawable");if(!Q.hasAttribute("drawable"))Q.setAttribute("drawable","");if(Q.parentNode!==xt){xt.appendChild(Q),d.add(v),xt.onpaint=(pe)=>{let Ve=pe.changedElements;for(let Gn of d)if(Ve.includes(Gn.image))Gn.needsUpdate=!0},xt.requestPaint();return}let oe;try{oe=xt.getElementImageDefaultSize(Q)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;xt.requestPaint();return}let qt=Math.ceil(oe.width),Rt=Math.ceil(oe.height);if(qt===0||Rt===0)return;if(At||E.__width!==qt||E.__height!==Rt)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,qt,Rt,0,t.RGBA,t.UNSIGNED_BYTE,null),E.__width=qt,E.__height=Rt;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,Q,{width:qt,height:Rt}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(rt.length>0){if(pt&&At){let xt=qe(rt[0]);n.texStorage2D(t.TEXTURE_2D,Ut,D,xt.width,xt.height)}for(let xt=0,oe=rt.length;xt<oe;xt++)if(K=rt[xt],pt){if(Pt)n.texSubImage2D(t.TEXTURE_2D,xt,0,0,vt,$t,K)}else n.texImage2D(t.TEXTURE_2D,xt,D,vt,$t,K);v.generateMipmaps=!1}else if(pt){if(At){let xt=qe(Q);n.texStorage2D(t.TEXTURE_2D,Ut,D,xt.width,xt.height)}if(Pt)n.texSubImage2D(t.TEXTURE_2D,0,0,0,vt,$t,Q)}else n.texImage2D(t.TEXTURE_2D,0,D,vt,$t,Q);if(T(v)&&v.mipmapsAutoUpdate===!0)M(ot);if(St.__version=gt.version,v.onUpdate)v.onUpdate(v)}E.__version=v.version}function Et(E,v,V){if(v.image.length!==6)return;let ot=et(E,v),st=v.source;n.bindTexture(t.TEXTURE_CUBE_MAP,E.__webglTexture,t.TEXTURE0+V);let gt=i.get(st);if(st.version!==gt.__version||ot===!0){n.activeTexture(t.TEXTURE0+V);let St=xe.getPrimaries(xe.workingColorSpace),Z=v.colorSpace===Hs?null:xe.getPrimaries(v.colorSpace),Q=v.colorSpace===Hs||St===Z?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let vt=v.isCompressedTexture||v.image[0].isCompressedTexture,$t=v.image[0]&&v.image[0].isDataTexture,D=[];for(let Rt=0;Rt<6;Rt++){if(!vt&&!$t)D[Rt]=w(v.image[Rt],!0,s.maxCubemapSize);else D[Rt]=$t?v.image[Rt].image:v.image[Rt];D[Rt]=ne(v,D[Rt])}let K=D[0],rt=r.convert(v.format,v.colorSpace),pt=r.convert(v.type),At=A(v.internalFormat,rt,pt,v.normalized,v.colorSpace),Pt=v.isVideoTexture!==!0,Ut=gt.__version===void 0||ot===!0,xt=st.dataReady,oe=b(v,K);Zt(t.TEXTURE_CUBE_MAP,v);let qt;if(v.isDepthTexture){if(At=f(v.format===Gi,v.type),Ut)if(Pt)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,At,K.width,K.height);else for(let Rt=0;Rt<6;Rt++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,At,K.width,K.height,0,rt,pt,null)}else if(vt){if(Pt&&Ut)n.texStorage2D(t.TEXTURE_CUBE_MAP,oe,At,K.width,K.height);for(let Rt=0;Rt<6;Rt++){qt=D[Rt].mipmaps;for(let pe=0;pe<qt.length;pe++){let Ve=qt[pe];if(v.format!==zi)if(rt!==null)if(Pt){if(xt)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe,0,0,Ve.width,Ve.height,rt,Ve.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe,At,Ve.width,Ve.height,0,Ve.data);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Pt){if(xt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe,0,0,Ve.width,Ve.height,rt,pt,Ve.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe,At,Ve.width,Ve.height,0,rt,pt,Ve.data)}}}else{if(qt=v.mipmaps,Pt&&Ut){if(qt.length>0)oe++;let Rt=qe(D[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,oe,At,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if($t){if(Pt){if(xt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,D[Rt].width,D[Rt].height,rt,pt,D[Rt].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,At,D[Rt].width,D[Rt].height,0,rt,pt,D[Rt].data);for(let pe=0;pe<qt.length;pe++){let Gn=qt[pe].image[Rt].image;if(Pt){if(xt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe+1,0,0,Gn.width,Gn.height,rt,pt,Gn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe+1,At,Gn.width,Gn.height,0,rt,pt,Gn.data)}}else{if(Pt){if(xt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,rt,pt,D[Rt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,At,rt,pt,D[Rt]);for(let pe=0;pe<qt.length;pe++){let Ve=qt[pe];if(Pt){if(xt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe+1,0,0,rt,pt,Ve.image[Rt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,pe+1,At,rt,pt,Ve.image[Rt])}}}if(T(v)&&v.mipmapsAutoUpdate===!0)M(t.TEXTURE_CUBE_MAP);if(gt.__version=st.version,v.onUpdate)v.onUpdate(v)}E.__version=v.version}function Wt(E,v,V,ot,st,gt){let St=r.convert(V.format,V.colorSpace),Z=r.convert(V.type),Q=A(V.internalFormat,St,Z,V.normalized,V.colorSpace),vt=i.get(v),$t=i.get(V);if($t.__renderTarget=v,!vt.__hasExternalTextures){let D=Math.max(1,v.width>>gt),K=Math.max(1,v.height>>gt);if(st===t.TEXTURE_3D||st===t.TEXTURE_2D_ARRAY)n.texImage3D(st,gt,Q,D,K,v.depth,0,St,Z,null);else n.texImage2D(st,gt,Q,D,K,0,St,Z,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,E),Te(v))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ot,st,$t.__webglTexture,0,bt(v));else if(st===t.TEXTURE_2D||st>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,ot,st,$t.__webglTexture,gt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Xt(E,v,V){if(t.bindRenderbuffer(t.RENDERBUFFER,E),v.depthBuffer){let ot=v.depthTexture,st=ot&&ot.isDepthTexture?ot.type:null,gt=f(v.stencilBuffer,st),St=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(Te(v))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,bt(v),gt,v.width,v.height);else if(V)t.renderbufferStorageMultisample(t.RENDERBUFFER,bt(v),gt,v.width,v.height);else t.renderbufferStorage(t.RENDERBUFFER,gt,v.width,v.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,St,t.RENDERBUFFER,E)}else{let ot=v.textures;for(let st=0;st<ot.length;st++){let gt=ot[st],St=r.convert(gt.format,gt.colorSpace),Z=r.convert(gt.type),Q=A(gt.internalFormat,St,Z,gt.normalized,gt.colorSpace);if(Te(v))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,bt(v),Q,v.width,v.height);else if(V)t.renderbufferStorageMultisample(t.RENDERBUFFER,bt(v),Q,v.width,v.height);else t.renderbufferStorage(t.RENDERBUFFER,Q,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function he(E,v,V){let ot=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(v.depthTexture);st.__renderTarget=v;let gt=ot?v.depthTexture.image[0]:v.depthTexture.image;if(!st.__webglTexture||gt.width!==v.width||gt.height!==v.height)gt.width=v.width,gt.height=v.height,v.depthTexture.needsUpdate=!0;if(ot)dt(v.depthTexture,0);else Dt(v.depthTexture,0);let St=st.__webglTexture,Z=bt(v),Q=ot?t.TEXTURE_CUBE_MAP_POSITIVE_X+V:t.TEXTURE_2D,vt=v.depthTexture.format===Gi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(v.depthTexture.format===zs)if(Te(v))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,vt,Q,St,0,Z);else t.framebufferTexture2D(t.FRAMEBUFFER,vt,Q,St,0);else if(v.depthTexture.format===Gi)if(Te(v))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,vt,Q,St,0,Z);else t.framebufferTexture2D(t.FRAMEBUFFER,vt,Q,St,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(E){let v=i.get(E),V=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let ot=E.depthTexture;if(v.__depthDisposeCallback)v.__depthDisposeCallback();if(ot){let st=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ot.removeEventListener("dispose",st)};ot.addEventListener("dispose",st),v.__depthDisposeCallback=st}v.__boundDepthTexture=ot}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let ot=0;ot<6;ot++)he(v.__webglFramebuffer[ot],E,ot);else if(E.texture.mipmaps.length>0)he(v.__webglFramebuffer[0],E,0);else he(v.__webglFramebuffer,E,0);else if(V){v.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[ot]),v.__webglDepthbuffer[ot]===void 0)v.__webglDepthbuffer[ot]=t.createRenderbuffer(),Xt(v.__webglDepthbuffer[ot],E,!1);else{let st=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,gt=v.__webglDepthbuffer[ot];t.bindRenderbuffer(t.RENDERBUFFER,gt),t.framebufferRenderbuffer(t.FRAMEBUFFER,st,t.RENDERBUFFER,gt)}}else{if(E.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer);if(v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),Xt(v.__webglDepthbuffer,E,!1);else{let st=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,gt=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,gt),t.framebufferRenderbuffer(t.FRAMEBUFFER,st,t.RENDERBUFFER,gt)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ye(E,v,V){let ot=i.get(E);if(v!==void 0)Wt(ot.__webglFramebuffer,E,E.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(V!==void 0)fe(E)}function F(E){let v=E.texture,V=i.get(E),ot=i.get(v);E.addEventListener("dispose",U),_(E);let st=E.textures,gt=E.isWebGLCubeRenderTarget===!0,St=st.length>1;if(!St){if(ot.__webglTexture===void 0)ot.__webglTexture=t.createTexture();ot.__version=v.version,o.memory.textures++}if(gt){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let Q=0;Q<v.mipmaps.length;Q++)V.__webglFramebuffer[Z][Q]=t.createFramebuffer()}else V.__webglFramebuffer[Z]=t.createFramebuffer()}else{if(v.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)V.__webglFramebuffer[Z]=t.createFramebuffer()}else V.__webglFramebuffer=t.createFramebuffer();if(St)for(let Z=0,Q=st.length;Z<Q;Z++){let vt=i.get(st[Z]);if(vt.__webglTexture===void 0)vt.__webglTexture=t.createTexture(),o.memory.textures++}if(E.samples>0&&Te(E)===!1){V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<st.length;Z++){let Q=st[Z];V.__webglColorRenderbuffer[Z]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);let vt=r.convert(Q.format,Q.colorSpace),$t=r.convert(Q.type),D=A(Q.internalFormat,vt,$t,Q.normalized,Q.colorSpace,E.isXRRenderTarget===!0),K=bt(E);t.renderbufferStorageMultisample(t.RENDERBUFFER,K,D,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Z,t.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),E.depthBuffer)V.__webglDepthRenderbuffer=t.createRenderbuffer(),Xt(V.__webglDepthRenderbuffer,E,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(gt){n.bindTexture(t.TEXTURE_CUBE_MAP,ot.__webglTexture),Zt(t.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let Q=0;Q<v.mipmaps.length;Q++)Wt(V.__webglFramebuffer[Z][Q],E,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else Wt(V.__webglFramebuffer[Z],E,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);if(T(v))M(t.TEXTURE_CUBE_MAP);else if(v.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1);n.unbindTexture()}else if(St){for(let Z=0,Q=st.length;Z<Q;Z++){let vt=st[Z],$t=i.get(vt),D=t.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)D=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(D,$t.__webglTexture),Zt(D,vt),Wt(V.__webglFramebuffer,E,vt,t.COLOR_ATTACHMENT0+Z,D,0),T(vt))M(D)}n.unbindTexture()}else{let Z=t.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)Z=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(Z,ot.__webglTexture),Zt(Z,v),v.mipmaps.length>0)for(let Q=0;Q<v.mipmaps.length;Q++)Wt(V.__webglFramebuffer[Q],E,v,t.COLOR_ATTACHMENT0,Z,Q);else Wt(V.__webglFramebuffer,E,v,t.COLOR_ATTACHMENT0,Z,0);if(T(v))M(Z);else if(v.mipmaps.length>0)t.texParameteri(Z,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1);n.unbindTexture()}if(E.depthBuffer)fe(E)}function Xe(E){let v=E.textures;for(let V=0,ot=v.length;V<ot;V++){let st=v[V];if(T(st)&&st.mipmapsAutoUpdate===!0){let gt=C(E),St=i.get(st).__webglTexture;n.bindTexture(gt,St),M(gt),n.unbindTexture()}}}let re=[];function Ge(E){if(E.samples>0){if(Te(E)===!1){let{textures:v,width:V,height:ot}=E,st=t.COLOR_BUFFER_BIT,gt=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,St=i.get(E),Z=v.length>1;if(Z)for(let vt=0;vt<v.length;vt++)n.bindFramebuffer(t.FRAMEBUFFER,St.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+vt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,St.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+vt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let vt=0;vt<v.length;vt++){if(E.resolveDepthBuffer){if(E.depthBuffer)st|=t.DEPTH_BUFFER_BIT;if(E.stencilBuffer&&E.resolveStencilBuffer)st|=t.STENCIL_BUFFER_BIT}if(Z){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let $t=i.get(v[vt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,$t,0)}if(t.blitFramebuffer(0,0,V,ot,0,0,V,ot,st,t.NEAREST),l===!0){if(re.length=0,re.push(t.COLOR_ATTACHMENT0+vt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1)re.push(gt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,re)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Z)for(let vt=0;vt<v.length;vt++){n.bindFramebuffer(t.FRAMEBUFFER,St.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+vt,t.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let $t=i.get(v[vt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,St.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+vt,t.TEXTURE_2D,$t,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function bt(E){return Math.min(s.maxSamples,E.samples)}function Te(E){let v=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function jt(E){let v=o.render.frame;if(h.get(E)!==v)h.set(E,v),E.update()}function ne(E,v){let{colorSpace:V,format:ot,type:st}=E;if(E.isCompressedTexture===!0||E.isVideoTexture===!0)return v;if(V!==hu&&V!==Hs)if(xe.getTransfer(V)===Pe){if(ot!==zi||st!==ai)te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Qt("WebGLTextures: Unsupported texture color space:",V);return v}function qe(E){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement)c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height;else if(typeof VideoFrame<"u"&&E instanceof VideoFrame)c.width=E.displayWidth,c.height=E.displayHeight;else c.width=E.width,c.height=E.height;return c}this.allocateTextureUnit=j,this.resetTextureUnits=q,this.getTextureUnits=yt,this.setTextureUnits=_t,this.setTexture2D=Dt,this.setTexture2DArray=ct,this.setTexture3D=ut,this.setTextureCube=dt,this.rebindTextures=ye,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=Te,this.dispose=k}function jb(t,e){function n(i,s=Hs){let r,o=xe.getTransfer(s);if(i===ai)return t.UNSIGNED_BYTE;if(i===Rh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Ch)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Vp)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Wp)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gp)return t.BYTE;if(i===Hp)return t.SHORT;if(i===Co)return t.UNSIGNED_SHORT;if(i===Ah)return t.INT;if(i===as)return t.UNSIGNED_INT;if(i===vi)return t.FLOAT;if(i===yi)return t.HALF_FLOAT;if(i===Xp)return t.ALPHA;if(i===qp)return t.RGB;if(i===zi)return t.RGBA;if(i===zs)return t.DEPTH_COMPONENT;if(i===Gi)return t.DEPTH_STENCIL;if(i===Yp)return t.RED;if(i===Ph)return t.RED_INTEGER;if(i===Gs)return t.RG;if(i===Ih)return t.RG_INTEGER;if(i===Dh)return t.RGBA_INTEGER;if(i===ul||i===dl||i===fl||i===pl)if(o===Pe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ul)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ul)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===dl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lh||i===Nh||i===Uh||i===Oh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fh||i===Bh||i===kh||i===zh||i===Gh||i===ml||i===Hh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fh||i===Bh)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===zh)return r.COMPRESSED_R11_EAC;if(i===Gh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ml)return r.COMPRESSED_RG11_EAC;if(i===Hh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vh||i===Wh||i===Xh||i===qh||i===Yh||i===Zh||i===$h||i===Jh||i===Kh||i===jh||i===Qh||i===tu||i===eu||i===nu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$h)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qh)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nu)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===iu||i===su||i===ru)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===iu)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===su)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ru)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ou||i===au||i===gl||i===lu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ou)return r.COMPRESSED_RED_RGTC1_EXT;if(i===au)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ks)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var Qb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tS=`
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

}`;class ng{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Rl(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new Vi({vertexShader:Qb,fragmentShader:tS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Un(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ig extends bi{constructor(t,e){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,d=null,u=null,m=null,x=typeof XRWebGLBinding<"u",S=new ng,p={},g=e.getContextAttributes(),w=null,T=null,M=[],C=[],A=new ht,f=null,b=null,_=new dn;_.viewport=new Ne;let R=new dn;R.viewport=new Ne;let I=[_,R],U=new Gu,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let lt=M[j];if(lt===void 0)lt=new Do,M[j]=lt;return lt.getTargetRaySpace()},this.getControllerGrip=function(j){let lt=M[j];if(lt===void 0)lt=new Do,M[j]=lt;return lt.getGripSpace()},this.getHand=function(j){let lt=M[j];if(lt===void 0)lt=new Do,M[j]=lt;return lt.getHandSpace()};function k(j){let lt=C.indexOf(j.inputSource);if(lt===-1)return;let Dt=M[lt];if(Dt!==void 0)Dt.update(j.inputSource,j.frame,l||r),Dt.dispatchEvent({type:j.type,data:j.inputSource})}function J(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",z);for(let j=0;j<M.length;j++){let lt=C[j];if(lt===null)continue;C[j]=null,M[j].disconnect(lt)}P=null,L=null,S.reset();for(let j in p)delete p[j];if(t.setRenderTarget(w),u=null,d=null,h=null,i=null,T=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(f),t.setSize(A.width,A.height,!1),b!==null){let j=b.camera;j.fov=b.fov,j.zoom=b.zoom,j.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){if(s=j,n.isPresenting===!0)te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){if(o=j,n.isPresenting===!0)te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&x)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",J),i.addEventListener("inputsourceschange",z),g.xrCompatible!==!0)await e.makeXRCompatible();if(f=t.getPixelRatio(),t.getSize(A),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Dt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,Dt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new qn(u.framebufferWidth,u.framebufferHeight,{format:zi,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Dt=null,ct=null,ut=null;if(g.depth)ut=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=g.stencil?Gi:zs,ct=g.stencil?ks:as;let dt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(dt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new qn(d.textureWidth,d.textureHeight,{format:zi,type:ai,depthTexture:new hs(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),_t.setContext(i),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function z(j){for(let lt=0;lt<j.removed.length;lt++){let Dt=j.removed[lt],ct=C.indexOf(Dt);if(ct>=0)C[ct]=null,M[ct].disconnect(Dt)}for(let lt=0;lt<j.added.length;lt++){let Dt=j.added[lt],ct=C.indexOf(Dt);if(ct===-1){for(let dt=0;dt<M.length;dt++)if(dt>=C.length){C.push(Dt),ct=dt;break}else if(C[dt]===null){C[dt]=Dt,ct=dt;break}if(ct===-1)break}let ut=M[ct];if(ut)ut.connect(Dt)}}function tt(j,lt){if(lt===null)j.matrixWorld.copy(j.matrix);else j.matrixWorld.multiplyMatrices(lt.matrixWorld,j.matrix);j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let{near:lt,far:Dt}=j;if(S.texture!==null){if(S.depthNear>0)lt=S.depthNear;if(S.depthFar>0)Dt=S.depthFar}if(U.near=R.near=_.near=lt,U.far=R.far=_.far=Dt,P!==U.near||L!==U.far)i.updateRenderState({depthNear:U.near,depthFar:U.far}),P=U.near,L=U.far;U.layers.mask=j.layers.mask|6,_.layers.mask=U.layers.mask&-5,R.layers.mask=U.layers.mask&-3;let ct=j.parent,ut=U.cameras;tt(U,ct);for(let dt=0;dt<ut.length;dt++)tt(ut[dt],ct);if(U.projectionMatrix.copy(_.projectionMatrix),U.projectionMatrixInverse.copy(_.projectionMatrixInverse),b===null&&j.isPerspectiveCamera)b={camera:j,fov:j.fov,zoom:j.zoom};H(j,U,ct)};function H(j,lt,Dt){if(Dt===null)j.matrix.copy(lt.matrixWorld);else j.matrix.copy(Dt.matrixWorld),j.matrix.invert(),j.matrix.multiply(lt.matrixWorld);if(j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(lt.projectionMatrix),j.projectionMatrixInverse.copy(lt.projectionMatrixInverse),j.isPerspectiveCamera)j.fov=Ir*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1}this.getCamera=function(){return U},this.getFoveation=function(){if(d===null&&u===null)return;return a},this.setFoveation=function(j){if(a=j,d!==null)d.fixedFoveation=j;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=j},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(U)},this.getCameraTexture=function(j){return p[j]};let q=null;function yt(j,lt){if(c=lt.getViewerPose(l||r),m=lt,c!==null){let Dt=c.views;if(u!==null)t.setRenderTargetFramebuffer(T,u.framebuffer),t.setRenderTarget(T);let ct=!1;if(Dt.length!==U.cameras.length)U.cameras.length=0,ct=!0;for(let Gt=0;Gt<Dt.length;Gt++){let Ot=Dt[Gt],Zt=null;if(u!==null)Zt=u.getViewport(Ot);else{let at=h.getViewSubImage(d,Ot);if(Zt=at.viewport,Gt===0)t.setRenderTargetTextures(T,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(T)}let et=I[Gt];if(et===void 0)et=new dn,et.layers.enable(Gt),et.viewport=new Ne,I[Gt]=et;if(et.matrix.fromArray(Ot.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Ot.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Gt===0)U.matrix.copy(et.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale);if(ct===!0)U.cameras.push(et)}let ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Gt=h.getDepthInformation(Dt[0]);if(Gt&&Gt.isValid&&Gt.texture)S.init(Gt,i.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let Gt=0;Gt<Dt.length;Gt++){let Ot=Dt[Gt].camera;if(Ot){let Zt=p[Ot];if(!Zt)Zt=new Rl,p[Ot]=Zt;let et=h.getCameraImage(Ot);Zt.sourceTexture=et}}}}for(let Dt=0;Dt<M.length;Dt++){let ct=C[Dt],ut=M[Dt];if(ct!==null&&ut!==void 0)ut.update(ct,lt,l||r)}if(q)q(j,lt);if(lt.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:lt});m=null}let _t=new zm;_t.setAnimationLoop(yt),this.setAnimationLoop=function(j){q=j},this.dispose=function(){}}}var eS=new Ae,sg=new ie;sg.set(-1,0,0,0,1,0,0,0,1);function nS(t,e){function n(p,g){if(p.matrixAutoUpdate===!0)p.updateMatrix();g.value.copy(p.matrix)}function i(p,g){if(g.color.getRGB(p.fogColor.value,Au(t)),g.isFog)p.fogNear.value=g.near,p.fogFar.value=g.far;else if(g.isFogExp2)p.fogDensity.value=g.density}function s(p,g,w,T,M){if(g.isNodeMaterial)g.uniformsNeedUpdate=!1;else if(g.isMeshBasicMaterial)r(p,g);else if(g.isMeshLambertMaterial){if(r(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshToonMaterial)r(p,g),d(p,g);else if(g.isMeshPhongMaterial){if(r(p,g),h(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshStandardMaterial){if(r(p,g),u(p,g),g.isMeshPhysicalMaterial)m(p,g,M)}else if(g.isMeshMatcapMaterial)r(p,g),x(p,g);else if(g.isMeshDepthMaterial)r(p,g);else if(g.isMeshDistanceMaterial)r(p,g),S(p,g);else if(g.isMeshNormalMaterial)r(p,g);else if(g.isLineBasicMaterial){if(o(p,g),g.isLineDashedMaterial)a(p,g)}else if(g.isPointsMaterial)l(p,g,w,T);else if(g.isSpriteMaterial)c(p,g);else if(g.isShadowMaterial)p.color.value.copy(g.color),p.opacity.value=g.opacity;else if(g.isShaderMaterial)g.uniformsNeedUpdate=!1}function r(p,g){if(p.opacity.value=g.opacity,g.color)p.diffuse.value.copy(g.color);if(g.emissive)p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity);if(g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.bumpMap){if(p.bumpMap.value=g.bumpMap,n(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===fn)p.bumpScale.value*=-1}if(g.normalMap){if(p.normalMap.value=g.normalMap,n(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===fn)p.normalScale.value.negate()}if(g.displacementMap)p.displacementMap.value=g.displacementMap,n(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias;if(g.emissiveMap)p.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,p.emissiveMapTransform);if(g.specularMap)p.specularMap.value=g.specularMap,n(g.specularMap,p.specularMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest;let w=e.get(g),{envMap:T,envMapRotation:M}=w;if(T){if(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(eS.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(sg);p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio}if(g.lightMap)p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,p.lightMapTransform);if(g.aoMap)p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,p.aoMapTransform)}function o(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map)p.map.value=g.map,n(g.map,p.mapTransform)}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,w,T){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*w,p.scale.value=T*0.5,g.map)p.map.value=g.map,n(g.map,p.uvTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function c(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,0.0001)}function d(p,g){if(g.gradientMap)p.gradientMap.value=g.gradientMap}function u(p,g){if(p.metalness.value=g.metalness,g.metalnessMap)p.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=g.roughness,g.roughnessMap)p.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,p.roughnessMapTransform);if(g.envMap)p.envMapIntensity.value=g.envMapIntensity}function m(p,g,w){if(p.ior.value=g.ior,g.diffuseRoughness>0){if(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap)p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(g.sheen>0){if(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap)p.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,p.sheenColorMapTransform);if(g.sheenRoughnessMap)p.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(g.clearcoat>0){if(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap)p.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,p.clearcoatMapTransform);if(g.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(g.clearcoatNormalMap){if(p.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn)p.clearcoatNormalScale.value.negate()}}if(g.dispersion>0)p.dispersion.value=g.dispersion;if(g.retroreflectivity>0)p.retroreflectivity.value=g.retroreflectivity;if(g.iridescence>0){if(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap)p.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,p.iridescenceMapTransform);if(g.iridescenceThicknessMap)p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(g.transmission>0){if(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap)p.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=g.thickness,g.thicknessMap)p.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)}if(g.anisotropy>0){if(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap)p.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap)p.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,p.specularColorMapTransform);if(g.specularIntensityMap)p.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,p.specularIntensityMapTransform)}function x(p,g){if(g.matcap)p.matcap.value=g.matcap}function S(p,g){let w=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iS(t,e,n,i){let s={},r={};function o(w,T){let M=T.program;i.uniformBlockBinding(w,M,s[w.id])}function a(w,T){let M=s[w.id];if(M===void 0)x(w),M=l(w),s[w.id]=M,w.addEventListener("dispose",p);let C=T.program;i.updateUBOMapping(w,C);let A=e.render.frame;if(r[w.id]!==A)c(w),r[w.id]=A}function l(w){let T=t.createBuffer(),{__size:M,usage:C}=w;return t.bindBuffer(t.UNIFORM_BUFFER,T),t.bufferData(t.UNIFORM_BUFFER,M,C),t.bindBuffer(t.UNIFORM_BUFFER,null),T}function c(w){let T=s[w.id],{uniforms:M,__cache:C}=w;t.bindBuffer(t.UNIFORM_BUFFER,T);for(let A=0,f=M.length;A<f;A++){let b=M[A];if(Array.isArray(b))for(let _=0,R=b.length;_<R;_++)h(b[_],A,_,C);else h(b,A,0,C)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(w,T,M,C){if(u(w,T,M,C)===!0){let{__offset:A,value:f}=w;if(Array.isArray(f)){let b=0;for(let _=0;_<f.length;_++){let R=f[_],I=S(R,!0);d(R,w.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,w.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,w.__data)}}function d(w,T,M){if(typeof w==="number"||typeof w==="boolean")T[M]=w;else if(w.isMatrix3)T[M]=w.elements[0],T[M+1]=w.elements[1],T[M+2]=w.elements[2],T[M+3]=0,T[M+4]=w.elements[3],T[M+5]=w.elements[4],T[M+6]=w.elements[5],T[M+7]=0,T[M+8]=w.elements[6],T[M+9]=w.elements[7],T[M+10]=w.elements[8],T[M+11]=0;else if(ArrayBuffer.isView(w))T.set(w.subarray(0,T.length-M),M);else w.toArray(T,M)}function u(w,T,M,C){let A=w.value,f=T+"_"+M;if(Array.isArray(A)){if(C[f]===void 0)C[f]=[];let b=C[f],_=!1;for(let R=0;R<A.length;R++)if(m(A[R],b,R)===!0)_=!0;return _}return m(A,C,f)}function m(w,T,M){if(T[M]===void 0){if(typeof w==="number"||typeof w==="boolean")T[M]=w;else if(ArrayBuffer.isView(w))T[M]=w.slice();else T[M]=w.clone();return!0}else{let C=T[M];if(typeof w==="number"||typeof w==="boolean"){if(C!==w)return T[M]=w,!0}else if(ArrayBuffer.isView(w))return!0;else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function x(w){let T=w.uniforms,M=0,C=16;for(let f=0,b=T.length;f<b;f++){let _=Array.isArray(T[f])?T[f]:[T[f]];for(let R=0,I=_.length;R<I;R++){let U=_[R],P=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(T[f])||Array.isArray(U.value),k=M;for(let z=0,tt=P.length;z<tt;z++){let H=P[z],q=S(H,L),yt=M%C,_t=yt%q.boundary,j=yt+_t;if(M+=_t,j!==0&&C-j<q.storage)M+=C-j;if(z===0)k=M;M+=q.storage}let J=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new J((M-k)/Float32Array.BYTES_PER_ELEMENT),U.__offset=k}}let A=M%C;if(A>0)M+=C-A;return w.__size=M,w.__cache={},this}function S(w,T){let M={boundary:0,storage:0};if(typeof w==="number"||typeof w==="boolean")M.boundary=4,M.storage=4;else if(w.isVector2)M.boundary=8,M.storage=8;else if(w.isVector3||w.isColor)M.boundary=16,M.storage=12;else if(w.isVector4)M.boundary=16,M.storage=16;else if(w.isMatrix3)M.boundary=16,M.storage=48;else if(w.isMatrix4)M.boundary=16,M.storage=64;else if(w.isTexture)te("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(w))M.boundary=16,M.storage=w.byteLength;else te("WebGLRenderer: Unsupported uniform value type.",w);if(T===!0)M.boundary=16,M.storage=Math.ceil(M.storage/16)*16;return M}function p(w){let T=w.target;T.removeEventListener("dispose",p),t.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let w in s)t.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:g}}var sS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function rS(){if(Si===null)Si=new Sl(sS,16,16,Gs,yi),Si.name="DFG_LUT",Si.minFilter=Xn,Si.magFilter=Xn,Si.wrapS=cl,Si.wrapT=cl,Si.generateMipmaps=!1,Si.needsUpdate=!0;return Si}class $u{constructor(t={}){let{canvas:e=tm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ai}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let x=u,S=new Set([Dh,Ih,Ph]),p=new Set([ai,as,Co,ks,Rh,Ch]),g=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,C=null,A=[],f=[],b=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,R=!1,I=null,U=null,P=null,L=null;this._outputColorSpace=_l;let k=0,J=0,z=null,tt=-1,H=null,q=new Ne,yt=new Ne,_t=null,j=new ue(0),lt=0,{width:Dt,height:ct}=e,ut=1,dt=null,Kt=null,Gt=new Ne(0,0,Dt,ct),Ot=new Ne(0,0,Dt,ct),Zt=!1,et=new Us,at=new wl,ft=!1,Tt=!1,Et=new Ae,Wt=new N,Xt=new Ne,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function ye(){return z===null?ut:1}let F=n;function Xe(y,O){return e.getContext(y,O)}let re,Ge,bt,Te,jt,ne,qe,E,v,V,ot,st,gt,St,Z,Q,vt,$t,D,K,rt,pt,At;try{let y={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${rp}`);if(e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",qt,!1),F===null){if(F=Xe("webgl2",y),F===null)if(Xe("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(y){throw e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),Qt("WebGLRenderer: "+y.message),y}function Pt(){if(re=new gy(F),re.init(),rt=new jb(F,re),Ge=new ry(F,re,t,rt),bt=new Jb(F,re),Ge.reversedDepthBuffer&&d)bt.buffers.depth.setReversed(!0);U=F.createFramebuffer(),P=F.createFramebuffer(),L=F.createFramebuffer(),Te=new vy(F),jt=new Ob,ne=new Kb(F,re,bt,jt,Ge,rt,Te),qe=new my(_),E=new xx(F),pt=new iy(F,E),v=new _y(F,E,Te,pt),V=new by(F,v,E,pt,Te),$t=new yy(F,Ge,ne),Z=new oy(jt),ot=new Ub(_,qe,re,Ge,pt,Z),st=new nS(_,jt),gt=new Bb,St=new Wb(re),vt=new ny(_,qe,bt,V,m,a),Q=new $b(_,V,Ge),At=new iS(F,Te,Ge,bt),D=new sy(F,re,Te),K=new xy(F,re,Te),Te.programs=ot.programs,_.capabilities=Ge,_.extensions=re,_.properties=jt,_.renderLists=gt,_.shadowMap=Q,_.state=bt,_.info=Te}if(x!==ai)b=new My(x,e.width,e.height,o,i,s);let Ut=new ig(_,F);this.xr=Ut,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let y=re.get("WEBGL_lose_context");if(y)y.loseContext()},this.forceContextRestore=function(){let y=re.get("WEBGL_lose_context");if(y)y.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(y){if(y===void 0||y===ut)return;ut=y,this.setSize(Dt,ct,!1)},this.getSize=function(y){return y.set(Dt,ct)},this.setSize=function(y,O,Y=!0){if(Ut.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Dt=y,ct=O,e.width=Math.floor(y*ut),e.height=Math.floor(O*ut),Y===!0)e.style.width=y+"px",e.style.height=O+"px";if(b!==null)b.setSize(e.width,e.height);this.setViewport(0,0,y,O)},this.getDrawingBufferSize=function(y){return y.set(Dt*ut,ct*ut).floor()},this.setDrawingBufferSize=function(y,O,Y){if(Dt=y,ct=O,ut=Y,e.width=Math.floor(y*Y),e.height=Math.floor(O*Y),b!==null)b.setSize(e.width,e.height);this.setViewport(0,0,y,O)},this.setEffects=function(y){if(x===ai){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let O=0;O<y.length;O++)if(y[O].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(q)},this.getViewport=function(y){return y.copy(Gt)},this.setViewport=function(y,O,Y,W){if(y.isVector4)Gt.set(y.x,y.y,y.z,y.w);else Gt.set(y,O,Y,W);bt.viewport(q.copy(Gt).multiplyScalar(ye()).round())},this.getScissor=function(y){return y.copy(Ot)},this.setScissor=function(y,O,Y,W){if(y.isVector4)Ot.set(y.x,y.y,y.z,y.w);else Ot.set(y,O,Y,W);bt.scissor(yt.copy(Ot).multiplyScalar(ye()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(y){bt.setScissorTest(Zt=y)},this.setOpaqueSort=function(y){dt=y},this.setTransparentSort=function(y){Kt=y},this.getClearColor=function(y){return y.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(y=!0,O=!0,Y=!0){let W=0;if(y){let X=!1;if(z!==null){let Mt=z.texture.format;X=S.has(Mt)}if(X){let Mt=z.texture.type,Ft=p.has(Mt),wt=vt.getClearColor(),It=vt.getClearAlpha(),{r:Jt,g:ee,b:_e}=wt;if(Ft)g[0]=Jt,g[1]=ee,g[2]=_e,g[3]=It,F.clearBufferuiv(F.COLOR,0,g);else w[0]=Jt,w[1]=ee,w[2]=_e,w[3]=It,F.clearBufferiv(F.COLOR,0,w)}else W|=F.COLOR_BUFFER_BIT}if(O)W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Y)W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(W!==0)F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),I=y},this.dispose=function(){if(e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),b!==null)b.dispose();vt.dispose(),gt.dispose(),St.dispose(),ne.dispose(),jt.dispose(),qe.dispose(),V.dispose(),v.dispose(),pt.dispose(),At.dispose(),ot.dispose(),Ut.dispose(),Ut.removeEventListener("sessionstart",pf),Ut.removeEventListener("sessionend",mf),Es.stop()};function xt(y){y.preventDefault(),_u("WebGLRenderer: Context Lost."),R=!0}function oe(){_u("WebGLRenderer: Context Restored."),R=!1;let y=Te.autoReset,O=Q.enabled,Y=Q.autoUpdate,W=Q.needsUpdate,X=Q.type;Pt(),Te.autoReset=y,Q.enabled=O,Q.autoUpdate=Y,Q.needsUpdate=W,Q.type=X}function qt(y){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Rt(y){let O=y.target;O.removeEventListener("dispose",Rt),pe(O)}function pe(y){Ve(y),jt.remove(y)}function Ve(y){let O=jt.get(y).programs;if(O!==void 0){if(O.forEach(function(Y){ot.releaseProgram(Y)}),y.isShaderMaterial||y.isNodeMaterial)ot.releaseShaderCache(y)}}this.renderBufferDirect=function(y,O,Y,W,X,Mt){if(O===null)O=he;let Ft=X.isMesh&&X.matrixWorld.determinantAffine()<0,wt=X0(y,O,Y,W,X);bt.setMaterial(W,Ft);let It=Y.index,Jt=1;if(W.wireframe===!0){if(It=v.getWireframeAttribute(Y),It===void 0)return;Jt=2}let ee=Y.drawRange,_e=Y.attributes.position,Ht=ee.start*Jt,me=(ee.start+ee.count)*Jt;if(Mt!==null)Ht=Math.max(Ht,Mt.start*Jt),me=Math.min(me,(Mt.start+Mt.count)*Jt);if(It!==null)Ht=Math.max(Ht,0),me=Math.min(me,It.count);else if(_e!==void 0&&_e!==null)Ht=Math.max(Ht,0),me=Math.min(me,_e.count);let Be=me-Ht;if(Be<0||Be===1/0)return;pt.setup(X,W,wt,Y,It);let Ie,Ce=D;if(It!==null)Ie=E.get(It),Ce=K,Ce.setIndex(Ie);if(X.isMesh)if(W.wireframe===!0)bt.setLineWidth(W.wireframeLinewidth*ye()),Ce.setMode(F.LINES);else Ce.setMode(F.TRIANGLES);else if(X.isLine){let ln=W.linewidth;if(ln===void 0)ln=1;if(bt.setLineWidth(ln*ye()),X.isLineSegments)Ce.setMode(F.LINES);else if(X.isLineLoop)Ce.setMode(F.LINE_LOOP);else Ce.setMode(F.LINE_STRIP)}else if(X.isPoints)Ce.setMode(F.POINTS);else if(X.isSprite)Ce.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(!re.get("WEBGL_multi_draw")){let{_multiDrawStarts:ln,_multiDrawCounts:Bt,_multiDrawCount:_n}=X,be=It?E.get(It).bytesPerElement:1,As=jt.get(W).currentProgram.getUniforms();for(let cn=0;cn<_n;cn++)As.setValue(F,"_gl_DrawID",cn),Ce.render(ln[cn]/be,Bt[cn])}else Ce.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)Ce.renderInstances(Ht,Be,X.count);else if(Y.isInstancedBufferGeometry){let ln=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Bt=Math.min(Y.instanceCount,ln);Ce.renderInstances(Ht,Be,Bt)}else Ce.render(Ht,Be)};function Gn(y,O,Y,W){if(I!==null&&y.isNodeMaterial)I.setObject(W,y);if(ft===!0)Z.setState(y,Y,!1);if(y.transparent===!0&&y.side===Wn&&y.forceSinglePass===!1)y.side=fn,y.needsUpdate=!0,oo(y,O,W),y.side=Nr,y.needsUpdate=!0,oo(y,O,W),y.side=Wn;else oo(y,O,W)}this.compile=function(y,O,Y=null){if(Y===null)Y=y;if(I!==null)I.renderStart(y,O,Y);if(C=St.get(Y),C.init(O),f.push(C),Y.traverseVisible(function(X){if(X.isLight&&X.layers.test(O.layers)){if(C.pushLight(X),X.castShadow)C.pushShadow(X)}}),y!==Y)y.traverseVisible(function(X){if(X.isLight&&X.layers.test(O.layers)){if(C.pushLight(X),X.castShadow)C.pushShadow(X)}});if(C.setupLights(),I!==null)I.updateLights(C.state.lightsArray);if(Tt=this.localClippingEnabled,ft=Z.init(this.clippingPlanes,Tt),ft===!0)Z.setGlobalState(this.clippingPlanes,O);if(I!==null)Q.render(C.state.shadowsArray,Y,O);let W=new Set;if(y.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Mt=X.material;if(Mt)if(Array.isArray(Mt))for(let Ft=0;Ft<Mt.length;Ft++){let wt=Mt[Ft];Gn(wt,Y,O,X),W.add(wt)}else Gn(Mt,Y,O,X),W.add(Mt)}),C=f.pop(),I!==null)I.renderEnd();return W},this.compileAsync=function(y,O,Y=null){let W=this.compile(y,O,Y);return new Promise((X)=>{function Mt(){if(W.forEach(function(Ft){let It=jt.get(Ft).currentProgram;if(It===void 0||It.isReady())W.delete(Ft)}),W.size===0){X(y);return}setTimeout(Mt,10)}if(re.get("KHR_parallel_shader_compile")!==null)Mt();else setTimeout(Mt,10)})};let zc=null;function V0(y){if(zc)zc(y)}function pf(){Es.stop()}function mf(){Es.start()}let Es=new zm;if(Es.setAnimationLoop(V0),typeof self<"u")Es.setContext(self);this.setAnimationLoop=function(y){zc=y,Ut.setAnimationLoop(y),y===null?Es.stop():Es.start()},Ut.addEventListener("sessionstart",pf),Ut.addEventListener("sessionend",mf),this.render=function(y,O){if(O!==void 0&&O.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(I!==null)I.renderStart(y,O);let Y=Ut.enabled===!0&&Ut.isPresenting===!0,W=b!==null&&(z===null||Y)&&b.begin(_,z);if(y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(O.parent===null&&O.matrixWorldAutoUpdate===!0)O.updateMatrixWorld();if(Ut.enabled===!0&&Ut.isPresenting===!0&&(b===null||b.isCompositing()===!1)){if(Ut.cameraAutoUpdate===!0)Ut.updateCamera(O);O=Ut.getCamera()}if(y.isScene===!0)y.onBeforeRender(_,y,O,z);if(C=St.get(y,f.length),C.init(O),C.state.textureUnits=ne.getTextureUnits(),f.push(C),Et.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera)at.setFromArrayCamera(O);else et.setFromProjectionMatrix(Et,gu,O.reversedDepth);if(Tt=this.localClippingEnabled,ft=Z.init(this.clippingPlanes,Tt),M=gt.get(y,A.length),M.init(),A.push(M),this.info.render.frame++,Ut.enabled===!0&&Ut.isPresenting===!0){let Ft=_.xr.getDepthSensingMesh();if(Ft!==null)Gc(Ft,O,-1/0,_.sortObjects)}if(Gc(y,O,0,_.sortObjects),M.finish(),I!==null)I.updateLights(C.state.lightsArray);if(_.sortObjects===!0)M.sort(dt,Kt);if(fe=Ut.enabled===!1||Ut.isPresenting===!1||Ut.hasDepthSensing()===!1,fe)vt.addToRenderList(M,y);if(this.info.autoReset===!0)this.info.reset();if(ft===!0)Z.beginShadows();let X=C.state.shadowsArray;if(Q.render(X,y,O),ft===!0)Z.endShadows();if((W&&b.hasRenderPass())===!1){let Ft=M.opaque,wt=M.transmissive;if(C.setupLights(),O.isArrayCamera){let It=O.cameras;if(wt.length>0)for(let Jt=0,ee=It.length;Jt<ee;Jt++){let _e=It[Jt];_f(Ft,wt,y,_e)}if(fe)vt.render(y);for(let Jt=0,ee=It.length;Jt<ee;Jt++){let _e=It[Jt];gf(M,y,_e,_e.viewport)}}else{if(wt.length>0)_f(Ft,wt,y,O);if(fe)vt.render(y);gf(M,y,O)}}if(z!==null&&J===0)ne.updateMultisampleRenderTarget(z),ne.updateRenderTargetMipmap(z);if(W)b.end(_);if(y.isScene===!0)y.onAfterRender(_,y,O);if(pt.resetDefaultState(),tt=-1,H=null,f.pop(),f.length>0){if(C=f[f.length-1],ne.setTextureUnits(C.state.textureUnits),ft===!0)Z.setGlobalState(_.clippingPlanes,C.state.camera)}else C=null;if(A.pop(),A.length>0)M=A[A.length-1];else M=null;if(I!==null)I.renderEnd()};function Gc(y,O,Y,W){if(y.visible===!1)return;if(y.layers.test(O.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD){if(y.autoUpdate===!0)y.update(O)}else if(y.isLight){if(C.pushLight(y),y.castShadow)C.pushShadow(y)}else if(y.isSprite){let Ft=O.isArrayCamera?at:et;if(!y.frustumCulled||y.intersectsFrustum(Ft)){if(W)Xt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Et);let wt=V.update(y),It=y.material;if(It.visible)M.push(y,wt,It,Y,Xt.z,null,O)}}else if(y.isMesh||y.isLine||y.isPoints){let Ft=O.isArrayCamera?at:et;if(!y.frustumCulled||y.intersectsFrustum(Ft)){let wt=V.update(y),It=y.material;if(W){if(y.boundingSphere!==void 0){if(y.boundingSphere===null)y.computeBoundingSphere();Xt.copy(y.boundingSphere.center)}else{if(wt.boundingSphere===null)wt.computeBoundingSphere();Xt.copy(wt.boundingSphere.center)}Xt.applyMatrix4(y.matrixWorld).applyMatrix4(Et)}if(Array.isArray(It)){let Jt=wt.groups;for(let ee=0,_e=Jt.length;ee<_e;ee++){let Ht=Jt[ee],me=It[Ht.materialIndex];if(me&&me.visible)M.push(y,wt,me,Y,Xt.z,Ht,O)}}else if(It.visible)M.push(y,wt,It,Y,Xt.z,null,O)}}}let Mt=y.children;for(let Ft=0,wt=Mt.length;Ft<wt;Ft++)Gc(Mt[Ft],O,Y,W)}function gf(y,O,Y,W){let{opaque:X,transmissive:Mt,transparent:Ft}=y;if(C.setupLightsView(Y),ft===!0)Z.setGlobalState(_.clippingPlanes,Y);if(W)bt.viewport(q.copy(W));if(X.length>0)Pa(X,O,Y);if(Mt.length>0)Pa(Mt,O,Y);if(Ft.length>0)Pa(Ft,O,Y);bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function _f(y,O,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[W.id]===void 0){let Ht=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[W.id]=new qn(1,1,{generateMipmaps:!0,type:Ht?yi:ai,minFilter:Or,samples:Math.max(4,Ge.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Mt=C.state.transmissionRenderTarget[W.id],Ft=W.viewport||q;Mt.setSize(Ft.z*_.transmissionResolutionScale,Ft.w*_.transmissionResolutionScale);let wt=_.getRenderTarget(),It=_.getActiveCubeFace(),Jt=_.getActiveMipmapLevel();if(_.setRenderTarget(Mt),_.getClearColor(j),lt=_.getClearAlpha(),lt<1)_.setClearColor(16777215,0.5);if(_.clear(),fe)vt.render(Y);let ee=_.toneMapping;_.toneMapping=xi;let _e=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(C.setupLightsView(W),ft===!0)Z.setGlobalState(_.clippingPlanes,W);if(Pa(y,Y,W),ne.updateMultisampleRenderTarget(Mt),ne.updateRenderTargetMipmap(Mt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let me=0,Be=O.length;me<Be;me++){let Ie=O[me],{object:Ce,geometry:ln,material:Bt,group:_n}=Ie;if(Bt.side===Wn&&Ce.layers.test(W.layers)){let be=Bt.side;Bt.side=fn,Bt.needsUpdate=!0,xf(Ce,Y,W,ln,Bt,_n),Bt.side=be,Bt.needsUpdate=!0,Ht=!0}}if(Ht===!0)ne.updateMultisampleRenderTarget(Mt),ne.updateRenderTargetMipmap(Mt)}if(_.setRenderTarget(wt,It,Jt),_.setClearColor(j,lt),_e!==void 0)W.viewport=_e;_.toneMapping=ee}function Pa(y,O,Y){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,Mt=y.length;X<Mt;X++){let Ft=y[X],{object:wt,geometry:It,group:Jt}=Ft,ee=Ft.material;if(ee.allowOverride===!0&&W!==null)ee=W;if(wt.layers.test(Y.layers))xf(wt,O,Y,It,ee,Jt)}}function xf(y,O,Y,W,X,Mt){if(I!==null&&X.isNodeMaterial)I.setObject(y,X);if(y.onBeforeRender(_,O,Y,W,X,Mt),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),X.onBeforeRender(_,O,Y,W,y,Mt),X.transparent===!0&&X.side===Wn&&X.forceSinglePass===!1)X.side=fn,X.needsUpdate=!0,_.renderBufferDirect(Y,O,W,X,y,Mt),X.side=Nr,X.needsUpdate=!0,_.renderBufferDirect(Y,O,W,X,y,Mt),X.side=Wn;else _.renderBufferDirect(Y,O,W,X,y,Mt);y.onAfterRender(_,O,Y,W,X,Mt)}function vf(y){let O=0;for(let Y of y)if(Y.texture!==null)O++;return O}function oo(y,O,Y){if(O.isScene!==!0)O=he;let W=jt.get(y),X=C.state.lights,Mt=C.state.shadowsArray,Ft=X.state.version,wt=ot.getParameters(y,X.state,Mt,O,Y,C.state.lightProbeGridArray),It=ot.getProgramCacheKey(wt),Jt=W.programs;W.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let ee=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;if(W.envMap=qe.get(y.envMap||W.environment,ee),W.envMapRotation=W.environment!==null&&y.envMap===null?O.environmentRotation:y.envMapRotation,Jt===void 0)y.addEventListener("dispose",Rt),Jt=new Map,W.programs=Jt,W.programVariants=new Map;let _e=Jt.get(It);if(_e!==void 0){if(W.currentProgram===_e&&W.lightsStateVersion===Ft)return bf(y,wt),_e}else{if(wt.uniforms=ot.getUniforms(y),I!==null&&y.isNodeMaterial)I.build(y,Y,wt);y.onBeforeCompile(wt,_),_e=ot.acquireProgram(wt,It),Jt.set(It,_e),W.uniforms=wt.uniforms}let Ht=W.uniforms;if(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)Ht.clippingPlanes=Z.uniform;if(bf(y,wt),W.needsLights=Y0(y),W.lightsStateVersion=Ft,W.needsLights)Ht.ambientLightColor.value=X.state.ambient,Ht.sunLights.value=X.state.sun,Ht.sunLightShadows.value=X.state.sunShadow,Ht.directionalLights.value=X.state.directional,Ht.directionalLightShadows.value=X.state.directionalShadow,Ht.spotLights.value=X.state.spot,Ht.spotLightShadows.value=X.state.spotShadow,Ht.rectAreaLights.value=X.state.rectArea,Ht.ltc_1.value=X.state.rectAreaLTC1,Ht.ltc_2.value=X.state.rectAreaLTC2,Ht.pointLights.value=X.state.point,Ht.pointLightShadows.value=X.state.pointShadow,Ht.hemisphereLights.value=X.state.hemi,Ht.sunShadowMatrix.value=X.state.sunShadowMatrix,Ht.sunShadowCascade.value=X.state.sunShadowCascade,Ht.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ht.spotLightMatrix.value=X.state.spotLightMatrix,Ht.spotLightMap.value=X.state.spotLightMap,Ht.pointShadowMatrix.value=X.state.pointShadowMatrix;return W.numLightProbeGrids=vf(C.state.lightProbeGridArray),W.currentProgram=_e,W.uniformsList=null,_e}function W0(y,O,Y,W,X){let Mt=jt.get(y),Ft=Mt.currentProgram.id+","+W+","+X,wt=Mt.programVariants.get(Ft);if(wt===void 0)wt=oo(y,O,Y),Mt.programVariants.set(Ft,wt);else Mt.currentProgram=wt,Mt.uniformsList=null,Mt.outputColorSpace=W,Mt.toneMapping=X;return wt}function yf(y){if(y.uniformsList===null){let O=y.currentProgram.getUniforms();y.uniformsList=Go.seqWithValue(O.seq,y.uniforms)}return y.uniformsList}function bf(y,O){let Y=jt.get(y);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function X0(y,O,Y,W,X){if(O.isScene!==!0)O=he;ne.resetTextureUnits();let Mt=O.fog,Ft=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,wt=z===null?_.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:xe.workingColorSpace,It=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Jt=qe.get(W.envMap||Ft,It),ee=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,_e=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ht=!!Y.morphAttributes.position,me=!!Y.morphAttributes.normal,Be=!!Y.morphAttributes.color,Ie=xi;if(W.toneMapped){if(z===null||z.isXRRenderTarget===!0)Ie=_.toneMapping}let Ce=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ln=Ce!==void 0?Ce.length:0,Bt=jt.get(W),_n=C.state.lights;if(ft===!0){if(Tt===!0||y!==H){let De=y===H&&W.id===tt;Z.setState(W,y,De)}}let be=!1,As=!1;if(W.version===Bt.__version){if(Bt.needsLights&&Bt.lightsStateVersion!==_n.state.version)be=!0;else if(X.isBatchedMesh&&Bt.batching===!1)be=!0;else if(!X.isBatchedMesh&&Bt.batching===!0)be=!0;else if(X.isBatchedMesh&&Bt.batchingColor===!0&&X._colorsTexture===null)be=!0;else if(X.isBatchedMesh&&Bt.batchingColor===!1&&X._colorsTexture!==null)be=!0;else if(X.isInstancedMesh&&Bt.instancing===!1)be=!0;else if(!X.isInstancedMesh&&Bt.instancing===!0)be=!0;else if(X.isSkinnedMesh&&Bt.skinning===!1)be=!0;else if(!X.isSkinnedMesh&&Bt.skinning===!0)be=!0;else if(X.isInstancedMesh&&Bt.instancingColor===!0&&X.instanceColor===null)be=!0;else if(X.isInstancedMesh&&Bt.instancingColor===!1&&X.instanceColor!==null)be=!0;else if(X.isInstancedMesh&&Bt.instancingMorph===!0&&X.morphTexture===null)be=!0;else if(X.isInstancedMesh&&Bt.instancingMorph===!1&&X.morphTexture!==null)be=!0;else if(Bt.envMap!==Jt)be=!0;else if(W.fog===!0&&Bt.fog!==Mt)be=!0;else if(Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==Z.numPlanes||Bt.numIntersection!==Z.numIntersection))be=!0;else if(Bt.vertexAlphas!==ee)be=!0;else if(Bt.vertexTangents!==_e)be=!0;else if(Bt.morphTargets!==Ht)be=!0;else if(Bt.morphNormals!==me)be=!0;else if(Bt.morphColors!==Be)be=!0;else if(Bt.morphTargetsCount!==ln)be=!0;else if(Bt.numLightProbeGrids!==vf(C.state.lightProbeGridArray))be=!0;else if(Bt.outputColorSpace!==wt||Bt.toneMapping!==Ie)As=!0}else be=!0,Bt.__version=W.version;let cn=Bt.currentProgram;if(be===!0||As===!0){if(cn=As===!0?W0(W,O,X,wt,Ie):oo(W,O,X),I&&W.isNodeMaterial)I.onUpdateProgram(W,cn,Bt)}let Ia=!1,Qi=!1,Rs=!1,ve=cn.getUniforms(),Ke=Bt.uniforms;if(bt.useProgram(cn.program))Ia=!0,Qi=!0,Rs=!0;if(W.id!==tt)tt=W.id,Qi=!0;if(Ia||H!==y){if(bt.buffers.depth.getReversed()&&y.reversedDepth!==!0)y._reversedDepth=!0,y.updateProjectionMatrix();ve.setValue(F,"projectionMatrix",y.projectionMatrix),ve.setValue(F,"viewMatrix",y.matrixWorldInverse);let Ye=ve.map.cameraPosition;if(Ye!==void 0)Ye.setValue(F,Wt.setFromMatrixPosition(y.matrixWorld));if(Ge.logarithmicDepthBuffer)ve.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)ve.setValue(F,"isOrthographic",y.isOrthographicCamera===!0);if(H!==y)H=y,Qi=!0,Rs=!0}if(Bt.needsLights){if(_n.state.sunShadowMap.length>0)ve.setValue(F,"sunShadowMap",_n.state.sunShadowMap,ne);if(_n.state.directionalShadowMap.length>0)ve.setValue(F,"directionalShadowMap",_n.state.directionalShadowMap,ne);if(_n.state.spotShadowMap.length>0)ve.setValue(F,"spotShadowMap",_n.state.spotShadowMap,ne);if(_n.state.pointShadowMap.length>0)ve.setValue(F,"pointShadowMap",_n.state.pointShadowMap,ne)}if(X.isSkinnedMesh){ve.setOptional(F,X,"bindMatrix"),ve.setOptional(F,X,"bindMatrixInverse");let De=X.skeleton;if(De){if(De.boneTexture===null)De.computeBoneTexture();ve.setValue(F,"boneTexture",De.boneTexture,ne)}}if(X.isBatchedMesh){if(ve.setOptional(F,X,"batchingTexture"),ve.setValue(F,"batchingTexture",X._matricesTexture,ne),ve.setOptional(F,X,"batchingIdTexture"),ve.setValue(F,"batchingIdTexture",X._indirectTexture,ne),ve.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null)ve.setValue(F,"batchingColorTexture",X._colorsTexture,ne)}let ni=Y.morphAttributes;if(ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)$t.update(X,Y,cn);if(Qi||Bt.receiveShadow!==X.receiveShadow)Bt.receiveShadow=X.receiveShadow,ve.setValue(F,"receiveShadow",X.receiveShadow);if((W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null)Ke.envMapIntensity.value=O.environmentIntensity;if(Ke.dfgLUT!==void 0)Ke.dfgLUT.value=rS();if(Qi){if(ve.setValue(F,"toneMappingExposure",_.toneMappingExposure),Bt.needsLights)q0(Ke,Rs);if(Mt&&W.fog===!0)st.refreshFogUniforms(Ke,Mt);if(st.refreshMaterialUniforms(Ke,W,ut,ct,C.state.transmissionRenderTarget[y.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let De=T,Ye=0;for(let di of C.state.lightProbeGridArray){if(di.texture===null)continue;De.textures[Ye]=di.texture,De.min[Ye]=di.boundingBox.min,De.max[Ye]=di.boundingBox.max,De.resolution[Ye]=di.resolution,De.intensity[Ye]=di.intensity,Ye++}for(let di in De)De[di].length=Ye;Ke.probesSH.value=De.textures,Ke.probesMin.value=De.min,Ke.probesMax.value=De.max,Ke.probesResolution.value=De.resolution,Ke.probesIntensity.value=De.intensity}Go.upload(F,yf(Bt),Ke,ne)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)Go.upload(F,yf(Bt),Ke,ne),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)ve.setValue(F,"center",X.center);if(ve.setValue(F,"modelViewMatrix",X.modelViewMatrix),ve.setValue(F,"normalMatrix",X.normalMatrix),ve.setValue(F,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let De=W.uniformsGroups;for(let Ye=0,di=De.length;Ye<di;Ye++){let Mf=De[Ye];At.update(Mf,cn),At.bind(Mf,cn)}}return cn}function q0(y,O){y.ambientLightColor.needsUpdate=O,y.sunLights.needsUpdate=O,y.sunLightShadows.needsUpdate=O,y.directionalLights.needsUpdate=O,y.directionalLightShadows.needsUpdate=O,y.pointLights.needsUpdate=O,y.pointLightShadows.needsUpdate=O,y.spotLights.needsUpdate=O,y.spotLightShadows.needsUpdate=O,y.rectAreaLights.needsUpdate=O,y.hemisphereLights.needsUpdate=O}function Y0(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(y,O,Y){let W=jt.get(y);if(W.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1)W.__useRenderToTexture=!1;jt.get(y.texture).__webglTexture=O,jt.get(y.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,O){let Y=jt.get(y);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(y,O=0,Y=0){z=y,k=O,J=Y;let W=null,X=!1,Mt=!1;if(y){let wt=jt.get(y);if(wt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(F.FRAMEBUFFER,wt.__webglFramebuffer),q.copy(y.viewport),yt.copy(y.scissor),_t=y.scissorTest,bt.viewport(q),bt.scissor(yt),bt.setScissorTest(_t),tt=-1;return}else if(wt.__webglFramebuffer===void 0)ne.setupRenderTarget(y);else if(wt.__hasExternalTextures)ne.rebindTextures(y,jt.get(y.texture).__webglTexture,jt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let ee=y.depthTexture;if(wt.__boundDepthTexture!==ee){if(ee!==null&&jt.has(ee)&&(y.width!==ee.image.width||y.height!==ee.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(y)}}let It=y.texture;if(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)Mt=!0;let Jt=jt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget){if(Array.isArray(Jt[O]))W=Jt[O][Y];else W=Jt[O];X=!0}else if(y.samples>0&&ne.useMultisampledRTT(y)===!1)W=jt.get(y).__webglMultisampledFramebuffer;else if(Array.isArray(Jt))W=Jt[Y];else W=Jt;q.copy(y.viewport),yt.copy(y.scissor),_t=y.scissorTest}else q.copy(Gt).multiplyScalar(ut).round(),yt.copy(Ot).multiplyScalar(ut).round(),_t=Zt;if(Y!==0)W=U;if(bt.bindFramebuffer(F.FRAMEBUFFER,W))bt.drawBuffers(y,W);if(bt.viewport(q),bt.scissor(yt),bt.setScissorTest(_t),X){let wt=jt.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,wt.__webglTexture,Y)}else if(Mt){let wt=O;for(let It=0;It<y.textures.length;It++){let Jt=jt.get(y.textures[It]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+It,Jt.__webglTexture,Y,wt)}}else if(y!==null&&Y!==0){let wt=jt.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wt.__webglTexture,Y)}tt=-1};function Sf(y){let O=jt.get(y);if(O.__readFormat!==y.format||O.__readType!==y.type)O.__readFormat=y.format,O.__readType=y.type,O.__formatReadable=Ge.textureFormatReadable(y.format),O.__typeReadable=Ge.textureTypeReadable(y.type);return O}if(this.readRenderTargetPixels=function(y,O,Y,W,X,Mt,Ft,wt=0){if(!(y&&y.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=jt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ft!==void 0)It=It[Ft];if(Array.isArray(It))It=It[0];if(It){let Jt=bt.getBoundFramebuffer(F.READ_FRAMEBUFFER);bt.bindFramebuffer(F.READ_FRAMEBUFFER,It);try{let ee=y.textures[wt],{format:_e,type:Ht}=ee;if(y.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+wt);let me=Sf(ee);if(me.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(O>=0&&O<=y.width-W&&(Y>=0&&Y<=y.height-X))F.readPixels(O,Y,W,X,rt.convert(_e),rt.convert(Ht),Mt)}finally{bt.bindFramebuffer(F.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(y,O,Y,W,X,Mt,Ft,wt=0){if(!(y&&y.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=jt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ft!==void 0)It=It[Ft];if(Array.isArray(It))It=It[0];if(It)if(O>=0&&O<=y.width-W&&(Y>=0&&Y<=y.height-X)){let Jt=bt.getBoundFramebuffer(F.READ_FRAMEBUFFER);bt.bindFramebuffer(F.READ_FRAMEBUFFER,It);let ee=y.textures[wt],{format:_e,type:Ht}=ee;if(y.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+wt);let me=Sf(ee);if(me.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Be),F.bufferData(F.PIXEL_PACK_BUFFER,Mt.byteLength,F.STREAM_READ),F.readPixels(O,Y,W,X,rt.convert(_e),rt.convert(Ht),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(F.READ_FRAMEBUFFER,Jt);let Ie=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await nm(F,Ie,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Be),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Mt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Be),F.deleteSync(Ie),Mt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,O=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(y.image.width*W),Mt=Math.floor(y.image.height*W),Ft=O!==null?O.x:0,wt=O!==null?O.y:0;ne.setTexture2D(y,0),bt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Ft,wt,X,Mt),bt.unbindTexture()},this.copyTextureToTexture=function(y,O,Y=null,W=null,X=0,Mt=0){let Ft,wt,It,Jt,ee,_e,Ht,me,Be,Ie=y.isCompressedTexture?y.mipmaps[Mt]:y.image;if(Y!==null)Ft=Y.max.x-Y.min.x,wt=Y.max.y-Y.min.y,It=Y.isBox3?Y.max.z-Y.min.z:1,Jt=Y.min.x,ee=Y.min.y,_e=Y.isBox3?Y.min.z:0;else{let ve=Math.pow(2,-X);if(Ft=Math.floor(y.width*ve),wt=Math.floor(y.height*ve),y.isDataArrayTexture)It=Ie.depth;else if(y.isData3DTexture)It=Math.floor(Ie.depth*ve);else It=1;Jt=0,ee=0,_e=0}if(W!==null)Ht=W.x,me=W.y,Be=W.z;else Ht=0,me=0,Be=0;let Ce=rt.convert(O.format),ln=rt.convert(O.type),Bt;if(O.isData3DTexture)ne.setTexture3D(O,0),Bt=F.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)ne.setTexture2DArray(O,0),Bt=F.TEXTURE_2D_ARRAY;else ne.setTexture2D(O,0),Bt=F.TEXTURE_2D;bt.activeTexture(F.TEXTURE0),bt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),bt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),bt.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let _n=bt.getParameter(F.UNPACK_ROW_LENGTH),be=bt.getParameter(F.UNPACK_IMAGE_HEIGHT),As=bt.getParameter(F.UNPACK_SKIP_PIXELS),cn=bt.getParameter(F.UNPACK_SKIP_ROWS),Ia=bt.getParameter(F.UNPACK_SKIP_IMAGES);bt.pixelStorei(F.UNPACK_ROW_LENGTH,Ie.width),bt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ie.height),bt.pixelStorei(F.UNPACK_SKIP_PIXELS,Jt),bt.pixelStorei(F.UNPACK_SKIP_ROWS,ee),bt.pixelStorei(F.UNPACK_SKIP_IMAGES,_e);let Qi=y.isDataArrayTexture||y.isData3DTexture,Rs=O.isDataArrayTexture||O.isData3DTexture;if(y.isDepthTexture){let ve=jt.get(y),Ke=jt.get(O),ni=jt.get(ve.__renderTarget),De=jt.get(Ke.__renderTarget);bt.bindFramebuffer(F.READ_FRAMEBUFFER,ni.__webglFramebuffer),bt.bindFramebuffer(F.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ye=0;Ye<It;Ye++){if(Qi)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,jt.get(y).__webglTexture,X,_e+Ye),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,jt.get(O).__webglTexture,Mt,Be+Ye);F.blitFramebuffer(Jt,ee,Jt+Ft,ee+wt,Ht,me,Ht+Ft,me+wt,F.DEPTH_BUFFER_BIT,F.NEAREST)}bt.bindFramebuffer(F.READ_FRAMEBUFFER,null),bt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||y.isRenderTargetTexture||jt.has(y)){let ve=jt.get(y),Ke=jt.get(O);bt.bindFramebuffer(F.READ_FRAMEBUFFER,P),bt.bindFramebuffer(F.DRAW_FRAMEBUFFER,L);for(let ni=0;ni<It;ni++){if(Qi)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ve.__webglTexture,X,_e+ni);else F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ve.__webglTexture,X);if(Rs)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ke.__webglTexture,Mt,Be+ni);else F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ke.__webglTexture,Mt);if(X!==0)F.blitFramebuffer(Jt,ee,Jt+Ft,ee+wt,Ht,me,Ht+Ft,me+wt,F.COLOR_BUFFER_BIT,F.NEAREST);else if(Rs)F.copyTexSubImage3D(Bt,Mt,Ht,me,Be+ni,Jt,ee,Ft,wt);else F.copyTexSubImage2D(Bt,Mt,Ht,me,Jt,ee,Ft,wt)}bt.bindFramebuffer(F.READ_FRAMEBUFFER,null),bt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Rs)if(y.isDataTexture||y.isData3DTexture)F.texSubImage3D(Bt,Mt,Ht,me,Be,Ft,wt,It,Ce,ln,Ie.data);else if(O.isCompressedArrayTexture)F.compressedTexSubImage3D(Bt,Mt,Ht,me,Be,Ie.width,Ie.height,It,Ce,Ie.data);else F.texSubImage3D(Bt,Mt,Ht,me,Be,Ft,wt,It,Ce,ln,Ie);else if(y.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,Mt,Ht,me,Ft,wt,Ce,ln,Ie.data);else if(y.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,Mt,Ht,me,Ie.width,Ie.height,Ce,Ie.data);else F.texSubImage2D(F.TEXTURE_2D,Mt,Ht,me,Ft,wt,Ce,ln,Ie);if(bt.pixelStorei(F.UNPACK_ROW_LENGTH,_n),bt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,be),bt.pixelStorei(F.UNPACK_SKIP_PIXELS,As),bt.pixelStorei(F.UNPACK_SKIP_ROWS,cn),bt.pixelStorei(F.UNPACK_SKIP_IMAGES,Ia),Mt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0)F.generateMipmap(Bt);bt.unbindTexture()},this.initRenderTarget=function(y){if(jt.get(y).__webglFramebuffer===void 0)ne.setupRenderTarget(y)},this.initTexture=function(y){if(y.isCubeTexture)ne.setTextureCube(y,0);else if(y.isData3DTexture)ne.setTexture3D(y,0);else if(y.isDataArrayTexture||y.isCompressedArrayTexture)ne.setTexture2DArray(y,0);else ne.setTexture2D(y,0);bt.unbindTexture()},this.resetState=function(){k=0,J=0,z=null,bt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gu}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}var rg={type:"change"},Ku={type:"start"},ag={type:"end"},$l=new Lo,og=new Vn,oS=Math.cos(70*yu.DEG2RAD),Je=new N,An=2*Math.PI,Se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ju=0.000001;class ju extends Hl{constructor(t,e=null){super(t,e);if(this.state=Se.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ss.ROTATE,MIDDLE:ss.DOLLY,RIGHT:ss.PAN},this.touches={ONE:rs.ROTATE,TWO:rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new vn,this._lastTargetPosition=new N,this._quat=new vn().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Bo,this._sphericalDelta=new Bo,this._scale=1,this._panOffset=new N,this._rotateStart=new ht,this._rotateEnd=new ht,this._rotateDelta=new ht,this._panStart=new ht,this._panEnd=new ht,this._panDelta=new ht,this._dollyStart=new ht,this._dollyEnd=new ht,this._dollyDelta=new ht,this._dollyDirection=new N,this._mouse=new ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=lS.bind(this),this._onPointerDown=aS.bind(this),this._onPointerUp=cS.bind(this),this._onContextMenu=gS.bind(this),this._onMouseWheel=dS.bind(this),this._onKeyDown=fS.bind(this),this._onTouchStart=pS.bind(this),this._onTouchMove=mS.bind(this),this._onMouseDown=hS.bind(this),this._onMouseMove=uS.bind(this),this._interceptControlDown=_S.bind(this),this._interceptControlUp=xS.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(t){if(this._cursorStyle=t,t==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=Se.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(rg),this.update(),this.state=Se.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;if(Je.copy(e).sub(this.target),Je.applyQuaternion(this._quat),this._spherical.setFromVector3(Je),this.autoRotate&&this.state===Se.NONE)this._rotateLeft(this._getAutoRotationAngle(t));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=An;else if(n>Math.PI)n-=An;if(i<-Math.PI)i+=An;else if(i>Math.PI)i-=An;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Je.setFromSpherical(this._spherical),Je.applyQuaternion(this._quatInverse),e.copy(this.target).add(Je),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=Je.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new N(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=Je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if($l.origin.copy(this.object.position),$l.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($l.direction))<oS)this.object.lookAt(this.target);else og.setFromNormalAndCoplanarPoint(this.object.up,this.target),$l.intersectPlane(og,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ju||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ju||this._lastTargetPosition.distanceToSquared(this.target)>Ju)return this.dispatchEvent(rg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(t){if(t!==null)return An/60*this.autoRotateSpeed*t;else return An/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*0.01);return Math.pow(0.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Je.setFromMatrixColumn(e,0),Je.multiplyScalar(-t),this._panOffset.add(Je)}_panUp(t,e){if(this.screenSpacePanning===!0)Je.setFromMatrixColumn(e,1);else Je.setFromMatrixColumn(e,0),Je.crossVectors(this.object.up,Je);Je.multiplyScalar(t),this._panOffset.add(Je)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Je.copy(i).sub(this.target);let s=Je.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(An*this._rotateDelta.x/e.clientHeight),this._rotateUp(An*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){if(this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){if(this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0)this._dollyIn(this._getZoomScale(t.deltaY));else if(t.deltaY>0)this._dollyOut(this._getZoomScale(t.deltaY));this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(An*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);e=!0;break;case this.keys.BOTTOM:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(-An*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);e=!0;break;case this.keys.LEFT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(An*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);e=!0;break;case this.keys.RIGHT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(-An*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);e=!0;break}if(e)t.preventDefault(),this.update()}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enablePan)this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enableRotate)this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=0.5*(t.pageX+n.x),s=0.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(An*this._rotateDelta.x/e.clientHeight),this._rotateUp(An*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(t.pageX+e.x)*0.5,o=(t.pageY+e.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enablePan)this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enableRotate)this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];if(e===void 0)e=new ht,this._pointerPositions[t.pointerId]=e;e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(t.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function aS(t){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(t))return;if(this._addPointer(t),t.pointerType==="touch")this._onTouchStart(t);else this._onMouseDown(t);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function lS(t){if(this.enabled===!1)return;if(t.pointerType==="touch")this._onTouchMove(t);else this._onMouseMove(t)}function cS(t){switch(this._removePointer(t),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ag),this.state=Se.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function hS(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ss.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=Se.DOLLY;break;case ss.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=Se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=Se.ROTATE}break;case ss.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=Se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=Se.PAN}break;default:this.state=Se.NONE}if(this.state!==Se.NONE)this.dispatchEvent(Ku)}function uS(t){switch(this.state){case Se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case Se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case Se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function dS(t){if(this.enabled===!1||this.enableZoom===!1||this.state!==Se.NONE)return;t.preventDefault(),this.dispatchEvent(Ku),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(ag)}function fS(t){if(this.enabled===!1)return;this._handleKeyDown(t)}function pS(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case rs.ROTATE:if(this.enableRotate===!1){this.state=Se.NONE;break}this._handleTouchStartRotate(t),this.state=Se.TOUCH_ROTATE;break;case rs.PAN:if(this.enablePan===!1){this.state=Se.NONE;break}this._handleTouchStartPan(t),this.state=Se.TOUCH_PAN;break;default:this.state=Se.NONE}break;case 2:switch(this.touches.TWO){case rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=Se.TOUCH_DOLLY_PAN;break;case rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=Se.TOUCH_DOLLY_ROTATE;break;default:this.state=Se.NONE}break;default:this.state=Se.NONE}if(this.state!==Se.NONE)this.dispatchEvent(Ku)}function mS(t){switch(this._trackPointer(t),this.state){case Se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case Se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case Se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case Se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=Se.NONE}}function gS(t){if(this.enabled===!1)return;t.preventDefault()}function _S(t){if(t.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function xS(t){if(t.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class Qu extends Fr{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let t=new Yn;t.deleteAttribute("uv");let e=new qs({side:fn}),n=new qs,i=new kl(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new ke(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new Ml(t,n,6),o=new xn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new ke(t,Vr(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new ke(t,Vr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new ke(t,Vr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let h=new ke(t,Vr(43));h.position.set(-0.462,8.89,14.52),h.scale.set(4.38,5.441,0.088),this.add(h);let d=new ke(t,Vr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,0.1),this.add(d);let u=new ke(t,Vr(100));u.position.set(0,20,0),u.scale.set(1,0.1,1),this.add(u)}dispose(){super.dispose();let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function Vr(t){return new kr({color:0,emissive:16777215,emissiveIntensity:t})}var Ho=new N;function Kn(t,e,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ho.copy(e),Ho[i]=0,Ho.normalize();let c=0.5*o/(o+a),h=1-Ho.angleTo(t)/l;if(Math.sign(Ho[n])===1)return h*c;else return a/(o+a)+c+c*(1-h)}class Jl extends Yn{constructor(t=1,e=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(t/2,e/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new N,l=new N,c=new N(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=h.length/6,x=new N,S=0.5/r;for(let p=0,g=0;p<h.length;p+=3,g+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*S,l.y-=Math.sign(l.y)*S,l.z-=Math.sign(l.z)*S,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*s,h[p+1]=c.y*Math.sign(a.y)+l.y*s,h[p+2]=c.z*Math.sign(a.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),u[g+0]=Kn(x,l,"z","y",s,n),u[g+1]=1-Kn(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),u[g+0]=1-Kn(x,l,"z","y",s,n),u[g+1]=1-Kn(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),u[g+0]=1-Kn(x,l,"x","z",s,t),u[g+1]=Kn(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),u[g+0]=1-Kn(x,l,"x","z",s,t),u[g+1]=1-Kn(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),u[g+0]=1-Kn(x,l,"x","y",s,t),u[g+1]=1-Kn(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),u[g+0]=Kn(x,l,"x","y",s,t),u[g+1]=1-Kn(x,l,"y","x",s,e);break}}static fromJSON(t){return new Jl(t.width,t.height,t.depth,t.segments,t.radius)}}var Nt=Math.PI,nt=(t,e=0.6,n=0,i={})=>new qs({color:t,roughness:e,metalness:n,...i}),rn=nt(1513243,0.55),oA=nt(2368554,0.7),le=nt(11843775,0.3,0.95),Qe=nt(14725194,0.3,0.95),Rn=nt(1118484,0.4),je=nt(11580603,0.35,0.9),Kl=nt(15921902,0.5),mt=(t,e,n,i=0)=>i?new Jl(t,e,n,3,i):new Yn(t,e,n),Yt=(t,e,n=32,i=t)=>new Br(t,i,e,n),G=(t,e,n,i=0,s=0,r=0)=>{let o=new ke(e,n);return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,t.add(o),o},vS=24,tn=(t,e,n,i=vS)=>{let s=document.createElement("canvas");s.width=t*i,s.height=e*i;let r=s.getContext("2d"),o=new El(s);return o.userData.go=()=>{r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,t,e),r.textBaseline="middle",n(r,t,e),o.needsUpdate=!0},o.userData.go(),o.colorSpace=_l,o.anisotropy=8,o},se=(t,e,n,i,s=1.5,r="#f4f4f4",o="center",a=0)=>{t.save(),t.translate(n,i),t.rotate(a),t.fillStyle=r,t.font=`700 ${s}px Cove,Menlo,monospace`,t.textAlign=o,t.fillText(e,0,0),t.restore()},wi=(t,e,n,i,s,r=1.6,o)=>{let a=nt(i,0.5),l=(c)=>nt(16777215,0.45,0.05,{map:tn(e,n,(h)=>{h.fillStyle="#"+new ue(i).getHexString(),h.fillRect(0,0,e,n),c(h,e,n)})});return G(t,mt(e,r,n),[a,a,s?l(s):a,o?l(o):a,a,a],0,-r/2,0)},jl=(t,e,n,i=0.85,s="#d8b25a")=>{t.fillStyle=s,t.beginPath(),t.arc(e,n,i,0,7),t.fill(),t.fillStyle="#1a1a1a",t.beginPath(),t.arc(e,n,i*0.5,0,7),t.fill()},Js=(t,e,n,i=1.6,s=0.8,r=Rn)=>{G(t,mt(i,0.6,s),r,e,0.3,n),G(t,mt(i*0.22,0.64,s),je,e-i*0.4,0.32,n),G(t,mt(i*0.22,0.64,s),je,e+i*0.4,0.32,n)},lg=(t)=>t.traverse((e)=>{for(let n of[].concat(e.material||[]))n.map?.userData.go?.()});function cg(t=470,e=330){return G(new ge,mt(t,3,e,1.4),[0,0,1,0,0,0].map((n)=>n?nt(16777215,0.85,0,{map:tn(t/10,e/10,(i,s,r)=>{i.fillStyle="#1d1838",i.fillRect(0,0,s,r);for(let[o,a,l]of[[1,0.035,"#2a2350"],[5,0.08,"#40357a"]]){i.lineWidth=a,i.strokeStyle=l;for(let c=0;c<=s;c+=o)i.beginPath(),i.moveTo(c,0),i.lineTo(c,r),i.stroke();for(let c=0;c<=r;c+=o)i.beginPath(),i.moveTo(0,c),i.lineTo(s,c),i.stroke()}})}):nt(1906744,0.9)),0,-1.5,8)}function hg(t,e){let n=new $u({antialias:!0,powerPreference:"low-power"});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=ll,n.toneMapping=Eo,n.toneMappingExposure=0.82,t.prepend(n.domElement);let i=new Fr;i.background=new ue(1380395),i.environment=new zr(n).fromScene(new Qu,0.04).texture,i.environmentIntensity=0.55;let s=new dn(30,1,5,4000),r=new ju(s,n.domElement);r.minDistance=45,r.maxDistance=900,r.maxPolarAngle=1.45,r.zoomToCursor=!0;let o=new Gl(16774114,2.7);return o.position.set(-150,330,140),o.castShadow=!0,o.shadow.mapSize.set(4096,4096),Object.assign(o.shadow.camera,{left:-e,right:e,top:e*0.8,bottom:-e*0.8,near:50,far:800}),o.shadow.bias=-0.0004,o.shadow.normalBias=0.12,o.shadow.radius=4,i.add(o),{ren:n,sc:i,cam:s,ctl:r}}var Vt=(t,e,n)=>{let i=Math.max(0,Math.min(1,(t-e)/(n-e)));return i<0.5?4*i**3:1-(2-2*i)**3/2};function ug({G:t,P:e,loose:n,tags:i,STEPS:s,onPlay:r=()=>{},area:o=130,matSize:a=[300,220]}){let l=document.getElementById("stage"),c=document.getElementById("lay"),{ren:h,sc:d,cam:u,ctl:m}=hg(l,o),x=cg(...a);x.position.z=6,d.add(x,t);for(let ct in n)d.add(n[ct]);let S=nt(16762967,0.35,0.3,{emissive:16753183,emissiveIntensity:0.35}),p=new Map,g=new N;t.traverse((ct)=>ct.isMesh&&p.set(ct,ct.material));let w=0,T=0,M=0,C=0,A=!1,f=0,b=!1,_=0,R=()=>s[w],I=()=>R().play?.d||0,U=()=>{let ct=R();for(let ut in e)e[ut].visible=ct.on.includes(ut);for(let ut in n)n[ut].visible=ct.loose==ut;t.traverse((ut)=>{if(ut.isMesh)ut.material=p.get(ut)});for(let ut of ct.hot||[])e[ut].traverse((dt)=>{if(dt.isMesh)dt.material=S})},P=()=>{t.rotation.x=T*Nt,t.position.set(0,9+T*13+Math.sin(T*Nt)*22,R().z||0),t.updateMatrixWorld(!0)},L=()=>{let{clientWidth:ct,clientHeight:ut}=l,dt=[...R().lab||[],...R().say?.(f)||[]].map(([Kt,Gt,Ot,Zt,et])=>[Kt,t.localToWorld(new N(Gt,Ot,Zt)),et]);for(let[Kt,Gt,Ot,Zt]of i)if(n[Zt].visible)Gt.updateWorldMatrix(!0,!1),dt.push([Kt,Gt.localToWorld(Ot.clone())]);c.innerHTML=dt.map(([Kt,Gt,Ot])=>{g.copy(Gt).project(u);let Zt=Kt.length*4.4+12;return`<span class="${Ot||""}" style="left:${Math.max(Zt,Math.min(ct-Zt,(g.x+1)/2*ct)).toFixed(1)}px;top:${((1-g.y)/2*ut).toFixed(1)}px">${Kt}</span>`}).join("")},k=new dn(24,1,5,500),J=()=>{let ct=R().zoom?.(f);if(!ct?.length)return;let{clientWidth:ut,clientHeight:dt}=l,Kt=Math.round(Math.min(190,ut*0.27,dt*0.34)),Gt=Math.round(Kt*0.86),Ot="";h.setScissorTest(!0),ct.forEach((Zt,et)=>{let at=ct.length>1?Kt:Kt*2+10,ft=Zt.right?ut-10-at:10+et*(at+10),Tt=Zt.low?dt-Gt-98:10,Et=t.localToWorld(new N(...Zt.p));k.aspect=at/Gt,k.position.copy(Et).add(new N(...Zt.dir||[0,0.95,0.3]).normalize().multiplyScalar(Zt.w/k.aspect/2/Math.tan(k.fov*Nt/360))),k.lookAt(Et),k.updateProjectionMatrix(),k.updateMatrixWorld(),h.setViewport(ft,dt-Tt-Gt,at,Gt),h.setScissor(ft,dt-Tt-Gt,at,Gt),h.render(d,k),Ot+=`<div class="cu ${Zt.c||""}" style="left:${ft}px;top:${Tt}px;width:${at}px;height:${Gt}px"><b>${Zt.q}</b></div>`+(Zt.marks||[]).map(([Wt,Xt,...he])=>(g.copy(t.localToWorld(new N(...he))).project(k),`<span class="mk" style="left:${(ft+(g.x+1)/2*at+Xt*at*0.2).toFixed(1)}px;top:${(Tt+(1-g.y)/2*Gt).toFixed(1)}px">${Wt}</span>`)).join("")}),h.setScissorTest(!1),h.setViewport(0,0,ut,dt),c.insertAdjacentHTML("beforeend",Ot)},z=()=>{C||=requestAnimationFrame(()=>{C=0,h.render(d,u),L(),J()})};m.addEventListener("change",z),m.addEventListener("start",()=>A=!0);let tt=()=>{},H=()=>{},q=(ct)=>{tt(R().on),f=Math.max(0,Math.min(I(),ct)),R().play?.f(f),H(),t.updateMatrixWorld(!0),r(I()?f/I():1,b),z()},yt=(ct)=>{if(!b)return;let ut=Math.min(0.25,(ct-_)/1000);if(_=ct,f+ut>=I())b=!1;if(q(f+ut),b)requestAnimationFrame(yt)},_t=()=>{if(!I())return;if(f>=I())q(0);b=!0,_=performance.now(),r(f/I(),b),requestAnimationFrame(yt)},j=()=>{b=!1,r(I()?f/I():1,b)},lt=()=>{let ct=R(),ut=l.clientWidth/l.clientHeight,[dt,Kt,Gt,Ot=0,Zt=6]=ct.view||[94,84,2],et=new N(Ot,Zt,Gt),at=Math.max(Kt,dt/ut)/2/Math.tan(u.fov*Nt/360)*1.06;return[et.clone().addScaledVector((ct.dir?new N(...ct.dir):new N(0,1,T>0.5?0.34:ct.tilt??0.8)).normalize(),at),et]};function Dt(ct=850,ut){cancelAnimationFrame(M);let dt=T,Kt=R().flip?1:0;T=Kt,P();let[Gt,Ot]=lt(),Zt=u.position.clone(),et=m.target.clone(),at=(Et)=>{T=dt+(Kt-dt)*Et,P(),u.position.lerpVectors(Zt,Gt,Et),m.target.lerpVectors(et,Ot,Et),m.update(),z()};if(!ct)return at(1),ut?.();at(0);let ft=performance.now(),Tt=(Et)=>{let Wt=Math.max(0,Math.min(1,(Et-ft)/ct));if(at(Vt(Wt,0,1)),Wt<1)M=requestAnimationFrame(Tt);else ut?.()};M=requestAnimationFrame(Tt)}return new ResizeObserver(()=>{let{clientWidth:ct,clientHeight:ut}=l;if(!ct||!ut)return;if(h.setSize(ct,ut,!1),u.aspect=ct/ut,u.updateProjectionMatrix(),!A)Dt(0);z()}).observe(l),document.fonts.load("700 20px Cove").then(()=>{lg(d),z()}),U(),P(),{STEPS:s,onPose(ct,ut){tt=ct,H=ut},repose(){q(f)},info:()=>{let ct=performance.now();return h.render(d,u),h.getContext().finish(),[+(performance.now()-ct).toFixed(1),h.info.render.calls]},at:q,play:_t,pause:j,get f(){return T},get t(){return f},get d(){return I()},get on(){return b},toggle(){b?j():_t()},home(){A=!1,Dt(600)},step(ct,ut=!0){let dt=!!R().loose!=!!s[ct].loose||!!R().far!=!!s[ct].far;j(),R().play?.f(I()),w=ct,A=!1,f=0,U(),q(ut?0:I()),Dt(dt?0:850,()=>{if(ut&&w==ct)_t()})}}}var nd="3V3 3V3 RST 4 5 6 7 15 16 17 18 8 3 46 9 10 11 12 13 14 5V GND".split(" "),id="GND TX RX 1 2 42 41 40 39 38 37 36 35 0 45 48 47 21 20 19 GND GND".split(" "),ps=(t)=>(t-12.5)*2.54,ms=(t)=>(t-9.5)*2.54,td=(t)=>23-t,Me={pinBack:1,sockBack:3,sockFront:13,pinFront:15,extra:16,power:18},sd={"5V":[1,6],"3V3":[8,11],GND:[13,24]},pg=[{k:"mic",n:"Microphone",c:16762967,p:{WS:"4",SCK:"5",SD:"6"}},{k:"amp",n:"Amplifier",c:15763770,p:{DIN:"7",BCLK:"15",LRC:"16"}},{k:"blue",n:"Blue button",c:3516392,p:{A:"17"}},{k:"led",n:"Light bar",c:15329774,p:{DIN:"18"}},{k:"knob",n:"Knob press",c:4177762,p:{SW:"8"}},{k:"touch",n:"Touch",c:10124266,p:{T_IRQ:"12",T_DO:"13",T_CS:"14"}},{k:"turn",n:"Knob",c:4177762,p:{CLK:"1",DT:"2"}},{k:"screen",n:"Screen",c:15229108,p:{LED:"42",CS:"41",DC:"40",RESET:"39"}},{k:"red",n:"Red button",c:14826318,p:{A:"38"}},{k:"bus",n:"Screen and touch",c:15229108,p:{SCK:"21",SDI:"47",T_CLK:"21b",T_DIN:"47b"}}],yS=[...new Set(pg.flatMap((t)=>Object.values(t.p)).map((t)=>t.replace("b","")))],bS=["21","47"],ed=(t)=>{let e=nd.indexOf(t);return e>=0?{c:td(e),r:Me.pinBack,s:Me.sockBack}:{c:td(id.indexOf(t)),r:Me.pinFront,s:Me.sockFront}},rd=yS.map((t)=>({v:t,...ed(t),e:bS.includes(t)?Me.extra:ed(t).r})).sort((t,e)=>t.r-e.r||e.c-t.c),SS=[[9,12,Me.pinBack],[3,4,Me.pinBack],[7,14,Me.pinFront],[2,6,Me.pinFront],[2,6,Me.extra],...Object.values(sd).map(([t,e])=>[e-t+1,t,Me.power])],mg=[Me.sockBack,Me.sockFront].flatMap((t)=>[...new Set([2,23,...t==Me.sockBack?[3]:[],...rd.filter((e)=>e.s==t).map((e)=>e.c)])].sort((e,n)=>e-n).map((e)=>[e,t])),gg=[["w_5v","5V",[3,Me.sockBack],[1,Me.power],55],["w_3v3","3V3",[23,Me.sockBack],[11,Me.power],65],["w_gnd","GND",[23,Me.sockFront],[23,Me.power],20]],Ks=(t,e)=>String.fromCharCode(83-e)+t;var Ql=(t,e)=>(e==Me.sockBack?nd:id)[23-t],Vo=(t,e)=>[Ks(t,e),"ESP32 socket, "+(/^\d/.test(Ql(t,e))?"pin ":"")+Ql(t,e)],fs=(t,e)=>[Ks(e,Me.power),t+" row"],MS=(t,e)=>t==e,dg=(t)=>{let e=(i)=>mg.some((s)=>s[0]==i&&s[1]==t),n=[];for(let i=22;i>=2;i--)if((e(i)||e(i+1))&&!MS(Ql(i,t),Ql(i+1,t)))n.push([...Vo(i+1,t),...Vo(i,t),[]]);return n},fg=(t)=>rd.flatMap((e,n)=>e.s!=t?[]:[[...Vo(e.c,t),Ks(e.c,e.r),"wire pin "+e.v,["links:"+n]],...e.e!=e.r?[[...Vo(e.c,t),Ks(e.c,e.e),"second wire pin "+e.v,["links:"+n]]]:[]]),hA=[{k:"jback",n:"Back row: pin wires",ok:1,step:8,p:fg(Me.sockBack)},{k:"jfront",n:"Front row: pin wires",ok:1,step:8,p:fg(Me.sockFront)},{k:"nback",n:"Back row: neighbours",step:8,p:dg(Me.sockBack)},{k:"nfront",n:"Front row: neighbours",step:8,p:dg(Me.sockFront)},{k:"rails",n:"The 3 power rows, end to end",ok:1,step:11,p:Object.entries(sd).map(([t,[e,n]],i)=>[Ks(e,Me.power),t+" row, first pin",Ks(n,Me.power),t+" row, last pin",["rails:"+i]])},{k:"feeds",n:"ESP32 sockets to the power rows",ok:1,step:11,p:gg.map(([t,e,[n,i]])=>[...Vo(n,i),...fs(e,e=="GND"?13:e=="3V3"?8:6),[t]])},{k:"apart",n:"Power rows apart",step:11,p:[[...fs("5V",5),...fs("GND",16),[]],[...fs("3V3",10),...fs("GND",14),[]],[...fs("5V",6),...fs("3V3",8),[]],[Ks(6,Me.extra),"second wire pin 21",...fs("5V",6),[]]]}];var od=new ge,it={};var zt=(t,e)=>{let n=new ge;e(n),od.add(n),it[t]=n};var ad=nt(13666894,0.35,0.85),_g=nt(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8});var Qs=new N(0,-1,0),js=(t,e,n,i)=>t.quaternion.setFromUnitVectors(Qs,new N(e,n,i).normalize());zt("iron",(t)=>{let e=new ge;G(e,Yt(1.3,7,20,0.25),nt(13209434,0.35,0.8),0,3.5,0),G(e,Yt(2,16),le,0,15,0),G(e,Yt(3.4,3),nt(2763312,0.6),0,24,0),G(e,Yt(3,34),nt(4156415,0.5),0,42,0),js(e,0.55,1,0.5),t.add(e);let n=new ge;G(n,Yt(0.4,40,10),nt(14672874,0.3,0.9),0,20,0),js(n,-0.9,1,0.35),t.add(n)});var tc=(t,e)=>{let n=new ge;return G(n,Yt(0.7,9,14,0.12),le,0,4.5,0),G(n,Yt(2.1,26,20,1.6),nt(e,0.5),0,22,0),G(n,Yt(2.8,1.6),nt(e,0.5),0,10,0),n.scale.setScalar(0.75),t.add(n),n};zt("probes",(t)=>{js(tc(t,14826318),0.45,-1,-0.25),js(tc(t,2434348),-0.45,-1,-0.25)});var mn=(t,e)=>t.position.y=e,li=(t)=>it[t].children,Wo=it.iron.children,ld=(t,e,n,i=-1.9)=>{Wo[0].position.set(t,i-n,e),Wo[1].position.set(t-0.3,i-0.2-n*1.6,e)};for(let t of Wo)t.scale.setScalar(0.6);Wo[0].quaternion.setFromUnitVectors(Qs,new N(-0.5,1,0.45).normalize());Wo[1].quaternion.setFromUnitVectors(Qs,new N(0.8,1,0.3).normalize());var mA=[[0.45,-1,-0.25],[-0.45,-1,-0.25]].map((t)=>new vn().setFromUnitVectors(Qs,new N(...t).normalize())),gA=[[0.45,1,0.3],[-0.45,1,0.3]].map((t)=>new vn().setFromUnitVectors(Qs,new N(...t).normalize()));var wS=["OFF","750","200","200u","2000u","20m","200m","10A","hFE","","200","2000","20k","200k","2000k","200m","2000m","20","200","1000"],TS=[[1,2,"#e9e9ee"],[3,6,"#4fc06a"],[7,8,"#ff6b6b"],[10,14,"#4fc06a"],[15,19,"#e9e9ee"]],gs=10,Wi=17,ES=0,ud=2,qo=(t)=>t*Nt/10,ec=(t,e)=>[Math.sin(qo(t))*e,ud-Math.cos(qo(t))*e],Wr=(t)=>new N(...t),dd={red:[23,38],black:[23,52]},Xo="",Cn,tr,yg,nc;zt("dmm",(t)=>{Cn=new ge,t.add(Cn),G(Cn,mt(70,24,126,5),nt(1710623,0.6),0,12,0);let e=G(Cn,new Un(66,122),nt(16777215,0.6,0,{map:tn(66,122,(i)=>{i.fillStyle="#16161a",i.fillRect(0,0,66,122),i.translate(33,61);for(let[s,r,o]of TS)i.strokeStyle=o,i.lineWidth=0.6,i.beginPath(),i.arc(0,ud,30,qo(s)-Nt/2-0.11,qo(r)-Nt/2+0.11),i.stroke();wS.forEach((s,r)=>{let[o,a]=ec(r,24.6);se(i,s,o,a,r==gs||r==Wi?4.2:s.length>3?2.3:2.9,r?"#fff":"#ff6b6b"),i.fillStyle="#fff";let[l,c]=ec(r,20);i.beginPath(),i.arc(l,c,0.5,0,7),i.fill()});{let[s,r]=ec(9,24.6);i.fillStyle="#ff6b6b",i.beginPath(),i.moveTo(s-1.6,r-1.6),i.lineTo(s+1.2,r),i.lineTo(s-1.6,r+1.6),i.fill(),i.fillRect(s+1.2,r-1.6,0.5,3.2)}se(i,"DCV",-27,-25,3.4,"#fff"),se(i,"ACV",27,-25,3.4,"#fff"),se(i,"Ω",-14,32,4.4,"#4fc06a"),se(i,"DT-830B",-18,42,4,"#fff"),se(i,"DIGITAL",-18,47,2.6,"#cfcfd6"),se(i,"MULTIMETER",-18,50.4,2.6,"#cfcfd6"),se(i,"VΩmA",12.5,38,3.4,"#ff8b8b"),se(i,"COM",12.5,52,3.4,"#fff"),se(i,"10A",26,27.5,2.6,"#ff6b6b")},14)}),0,24.06,0);e.rotation.x=-Nt/2,e.castShadow=!1;for(let[i,s]of[[29,32],...Object.values(dd)])G(Cn,Yt(3.4,0.8),rn,i==29?29:i,24.3,s);let n=G(Cn,new Un(50,21),nt(16777215,0.35,0,{map:tn(50,21,(i)=>{if(i.fillStyle="#a9bb9f",i.fillRect(0,0,50,21),!Xo)return;i.fillStyle="#141a14",i.font="700 17px Cove,Menlo,monospace",i.textBaseline="middle";let s=/^-?1$/.test(Xo);i.textAlign=s?"left":"right",i.fillText(Xo,s?5:47,11.6)},10)}),0,24.2,-46);n.rotation.x=-Nt/2,n.castShadow=!1,yg=n.material.map,tr=new ge,tr.position.set(0,24,ud),Cn.add(tr),G(tr,Yt(17,4,48),nt(986899,0.5),0,2,0),G(tr,mt(8,5,32,1.5),nt(2105382,0.5),0,5.5,0),G(tr,mt(1.6,0.5,9),nt(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.7}),0,8.1,-10.5),nc=G(Cn,new ds(4.3,0.55,10,32),nt(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.9}),0,24.6,0),nc.rotation.x=Nt/2;for(let[i,s]of[["red",14164783],["black",2434348]]){let[r,o]=dd[i];G(Cn,Yt(3,9),nt(s,0.5),r,28,o)}for(let i of[14826318,2434348]){let s=tc(t,i);s.name="tip"}for(let i of[14164783,2434348])G(t,new wn,nt(i,0.5)).name="lead";for(let i of[0,1]){let s=G(t,new ds(2.6,0.45,8,32),new cs({color:16762967,depthTest:!1}));s.name="halo",s.renderOrder=9,s.castShadow=!1,s.rotation.x=Nt/2}});var fd=(t)=>it.dmm.children.filter((e)=>e.name==t),cd=fd("tip"),AS=fd("lead"),RS=fd("halo"),CS=(t)=>{if(t!=Xo)Xo=t,yg.userData.go()},PS=(t)=>{let e=Math.floor(t);return qo(e)+(t-e)*Nt/10},IS=(t)=>{tr.rotation.y=-PS(t);let[e,n]=ec(Math.round(t),24.6);nc.position.set(e,24.6,n),nc.visible=Math.round(t)!=0};var Ti=(t,e,n)=>new vn().setFromUnitVectors(Qs,Wr([t,e,n]).normalize()),DS={1:[Ti(0.4,-1,-0.75),Ti(-0.4,-1,-0.75)],"-1":[Ti(0.4,1,0.75),Ti(-0.4,1,0.75)]},On=2.8,yn=1.5;function Xi(t,{to:e=gs,from:n=e,spot:i=[-166,-9,50],scale:s=0.62,size:r=1.5,sg:o=1,cap:a=[-60,24,-76],rest:l,before:c,plain:h,lean:d,halo:u=1,lead:m=yn,good:x=[i[0],i[1]+o*16,i[2]-o*(63*s+7)]}={}){let S=m+t.length*On+0.2,p=e==Wi?"0.00":"1",g=l||[[i[0]+34,i[1]+o*3,i[2]+o*6],[i[0]+40,i[1]+o*3,i[2]+o*16]],w=(C)=>{let A=Math.floor((C-m)/On);return C<m?[-1,0]:[Math.min(A,t.length-1),C-m-Math.min(A,t.length-1)*On]};return{play:{d:S,f:(C)=>{c?.(C),Cn.position.set(...i),Cn.scale.setScalar(s),Cn.rotation.x=o>0?0:Nt;let A=Vt(C,0.2,1.1),[f,b]=w(C),_=(H)=>t[H]?.[8]??e,R=_(Math.max(f,0)),I=R==Wi+1?"00.0":R>=gs&&R<=gs+4?"1":"0.00";IS(f<1?n+(R-n)*A:_(f-1)+(R-_(f-1))*Vt(b,0.1,0.75));let U=f<1?g:t[f-1],P=f<0?g:t[f],L=Vt(b,0,0.85),k=f>=0&&b>0.85&&!t[f][7],J=f<0?"":t[f][2],z=typeof J=="function"?J(b):J;CS(sc&&k?z=="1"?"00.3":I:n==ES&&C<0.5?"":!k?I:b<1.05&&z!="1"&&R==Wi?(+z*0.93).toFixed(2):z),cd.forEach((H,q)=>{if(H.scale.setScalar(r*0.75),H.quaternion.copy((d||DS[o])[q]),H.position.set(...[0,1,2].map((yt)=>U[q][yt]+(P[q][yt]-U[q][yt])*L)),U[q].some((yt,_t)=>Math.abs(yt-P[q][_t])>0.1))H.position.y+=o*Math.sin(L*Nt)*14;if(k&&!q&&t[f][9])H.position.x+=t[f][9]*Vt(b,1.1,2.6);H.updateMatrix()}),RS.forEach((H,q)=>{if(H.visible=k,k){if(H.position.set(...P[q]),H.position.y+=o*0.3,!q&&t[f][9])H.position.x+=t[f][9]*Vt(b,1.1,2.6);H.scale.setScalar(u*r*(0.75+0.3*Math.abs(Math.sin((b-0.85)*4)))),H.material.color.set(sc?16727536:P[3]===!1?16762967:8188570)}}),Cn.updateMatrix(),AS.forEach((H,q)=>{let[yt,_t]=dd[q?"black":"red"],j=Wr([yt,32,_t]).applyMatrix4(Cn.matrix),lt=Wr([0,36,0]).applyMatrix4(cd[q].matrix),Dt=Wr([0,1,0]).applyQuaternion(cd[q].quaternion),ct=i[1]+o*3,ut=new Tn([j,j.clone().add(Wr([5,o*5,0])),Wr([j.x+(lt.x-j.x)*0.5,ct+o*(10+q*3),Math[o>0?"max":"min"](j.z,lt.z)+o*(4+q*5)]),lt.clone().addScaledVector(Dt,11),lt],!1,"centripetal");H.geometry.dispose(),H.geometry=new En(ut,48,0.95*r/1.5,8)});let tt=new Set(f>=0&&(k||t[f][7]&&b>1.3)?t[f][4]||[]:[]);for(let H of hd)if(!tt.has(H))xg(H).material=vg[H],hd.delete(H);for(let H of tt){let q=xg(H);if(q.material!=ic)vg[H]=q.material,q.material=ic,hd.add(H)}},lead:m,list:t},say:(C)=>{let[A,f]=w(C);if(A<0)return[];if(t[A][7])return[[t[A][5],...a]];if(t[A][6]==="")return[[t[A][5],...a]];let b=t[A][6]||(t[A][2]=="1"?"only a 1, or above 50":"00.0 to 03.0");return[[(h?"":`${A+1} of ${t.length}: `)+t[A][5],...a],[`Good: ${b}`,...x,"good"]]}}}var xg=(t)=>{let[e,n]=t.split(":"),i=it[e];return n?i.children[n].children[0]:i.children[0]},ic=nt(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),hd=new Set,vg={};var sc=!1,pd=()=>sc,bg=(t)=>{sc=!!t,ic.color.set(t?16727536:8188570),ic.emissive.set(t?14684368:4186218)};var Re=(t,e,n,i,s,r,o)=>({id:t,side:"under",a:e,an:n,b:i,bn:s,col:r,thick:o}),oc={drvPower:[Re("v1","K4","BAT row","X11","Driver 1, VM","red",1),Re("g1","P2","GND row","X13","Driver 1, GND","black",1),Re("v2","L4","BAT row","X2","Driver 2, VM","red",1),Re("g2","O2","GND row","X4","Driver 2, GND","black",1)],drv3v3:[Re("a1","I10","3V3 row","R11","Driver 1, PWMA","orange"),Re("a2","R11","Driver 1, PWMA","R17","Driver 1, PWMB","orange"),Re("a3","R11","Driver 1, PWMA","X12","Driver 1, VCC","orange"),Re("a4","H10","3V3 row","R8","Driver 2, PWMB","orange"),Re("a5","R8","Driver 2, PWMB","R2","Driver 2, PWMA","orange"),Re("a6","R2","Driver 2, PWMA","X3","Driver 2, VCC","orange")],standby:[Re("s1","E6","ESP32 pin 4","R5","Driver 2, STBY","white"),Re("s2","R5","Driver 2, STBY","R14","Driver 1, STBY","white")],front:[Re("f1","J16","ESP32 pin 32","R13","Driver 1, AIN1","yellow"),Re("f2","I16","ESP32 pin 33","R12","Driver 1, AIN2","green"),Re("f3","H16","ESP32 pin 25","R15","Driver 1, BIN1","blue"),Re("f4","G16","ESP32 pin 26","R16","Driver 1, BIN2","purple")],rear:[Re("r1","F6","ESP32 pin 16 (RX2)","R4","Driver 2, AIN1","yellow"),Re("r2","G6","ESP32 pin 17 (TX2)","R3","Driver 2, AIN2","green"),Re("r3","K6","ESP32 pin 21","R6","Driver 2, BIN1","blue"),Re("r4","N6","ESP32 pin 22","R7","Driver 2, BIN2","purple")],motors:[["Front left","X14","AO1","X15","AO2"],["Front right","X17","BO1","X16","BO2"],["Rear left","X5","AO1","X6","AO2"],["Rear right","X8","BO1","X7","BO2"]],sense:[Re("n1","L3","the 2 resistors","L16","ESP32 pin 34","green")],lights:[Re("wl","E4","5V row","whiteL","white lights, resistors","red"),Re("ws","I6","ESP32 pin 18","whiteS","white lights, short legs","white"),Re("rs","J6","ESP32 pin 19","redL","red lights, resistors","yellow"),Re("rg","K2","GND row","redS","red lights, short legs","black"),Re("ol","C16","ESP32 pin 13","leftL","left yellow light, resistor","orange"),Re("or","O6","ESP32 pin 23","rightL","right yellow light, resistor","blue"),Re("og","M2","GND row","turnS","yellow lights, short legs","black")]},Yo=(t)=>oc[t].map((e)=>[e.a,e.an,e.b,e.bn,["w_"+e.id]]),Sg=["GND","PWMB","BIN2","BIN1","STBY","AIN1","AIN2","PWMA"],Mg=["GND","BO1","BO2","AO2","AO1","GND","VCC","VM"],rc=(t,e,n,i)=>i.slice(1).map((s,r)=>[n+(e-r),`Driver ${t}, ${i[r]}`,n+(e-r-1),`Driver ${t}, ${s}`,[]]),Xr={BAT:["M4","BAT row, row 4"],"5V":["C4","5V row, row 4"],GND:["H2","GND row, row 2"],"3V3":["E10","3V3 row, row 10"]},LS=[{k:"rows",n:"ESP32 to the power rows",ok:1,p:[["A16","ESP32 pin VIN","C4","5V row, row 4",["links:0"]],["B6","ESP32 pin GND","H2","GND row, row 2",["links:1"]],["A6","ESP32 pin 3V3","E10","3V3 row, row 10",["links:2"]]]},{k:"power",n:"Battery power to the drivers",ok:1,p:Yo("drvPower")},{k:"v33",n:"3.3V to the drivers",ok:1,p:Yo("drv3v3")},{k:"stby",n:"The on signal",ok:1,p:Yo("standby")},{k:"front",n:"Signals for the front wheels",ok:1,p:Yo("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,p:Yo("rear")},{k:"apart",n:"Power rows",p:[["BAT","3V3"],["BAT","5V"],["BAT","GND"],["5V","GND"],["3V3","GND"],["5V","3V3"]].map(([t,e])=>Xr[t][0]<Xr[e][0]?[...Xr[t],...Xr[e],[]]:[...Xr[e],...Xr[t],[]])},{k:"d1l",n:"Driver 1, ESP32 side",p:rc(1,18,"R",Sg)},{k:"d1r",n:"Driver 1, motor side",p:rc(1,18,"X",Mg)},{k:"d2l",n:"Driver 2, ESP32 side",p:rc(2,9,"R",Sg)},{k:"d2r",n:"Driver 2, motor side",p:rc(2,9,"X",Mg)},{k:"esp",n:"ESP32 legs",p:[["A16","VIN","B16","GND"],["F16","27","G16","26"],["H16","25","I16","33"],["J16","32","K16","35"],["A6","3V3","B6","GND"],["D6","2","E6","4"],["G6","TX2","H6","5"],["J6","19","K6","21"],["K6","21","L6","RX0"],["M6","TX0","N6","22"],["N6","22","O6","23"]].map(([t,e,n,i])=>[t,"ESP32 pin "+e,n,"ESP32 pin "+i,[]])}],NS="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),US="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),wg=(t)=>String.fromCharCode(65+t),Tg=(t,e)=>t.map((n,i)=>[wg(i)+e,"ESP32 pin "+n,wg(i+1)+e,i<14?"ESP32 pin "+t[i+1]:"empty leg",[]]),qr=(t)=>LS.find((e)=>e.k==t),SA=[{k:"rails",n:"The 4 bare wires, end to end",ok:1,wire:0,p:[["A4","5V row, first end","G4","5V row, other end",[]],["I4","BAT row, first end","P4","BAT row, other end",[]],["A2","GND row, first end","P2","GND row, other end",[]],["B10","3V3 row, first end","I10","3V3 row, other end",[]]]},qr("rows"),qr("apart"),{k:"e16",n:"ESP32 legs, row 16",p:Tg(NS,16)},{k:"e6",n:"ESP32 legs, row 6",p:Tg(US,6)},qr("d1l"),qr("d1r"),qr("d2l"),qr("d2r")],MA={k:"motor",n:"The 4 motors",ok:1,p:oc.motors.map(([t,e,n,i,s],r)=>[e,`${t}, ${n}`,i,`${t}, ${s}`,[]])},wA={k:"mgap",n:"Between the motor wires",p:[["X18","Driver 1, GND","X17","Front right, BO1"],["X16","Front right, BO2","X15","Front left, AO2"],["X14","Front left, AO1","X13","Driver 1, GND"],["X9","Driver 2, GND","X8","Rear right, BO1"],["X7","Rear right, BO2","X6","Rear left, AO2"],["X5","Rear left, AO1","X4","Driver 2, GND"]].map((t)=>[...t,[]])};var Ei=(t,e,n)=>[["A number, 00.0 to 03.0","g","ok"],["Only a 1","r","bad",t,e],["It jumps, or it is above 03.0","","bad",n||"The contact is weak. Press harder on bare metal and test again. The same? Heat both ends of this wire again, until the solder flows onto both parts.",e]],Zo=(t)=>[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",t]];var Eg="Must be connected",Ag="Must not touch",ac="Measure volts";zt("blob",(t)=>{G(t,new sn(1,18,12),nt(16727536,0.35,0.2,{emissive:14684368,emissiveIntensity:0.7})).scale.set(0.9,0.7,1.7)});var DA=[Ti(0.95,1,0.12),Ti(-0.95,1,0.12)];var OS=[["A16","A4"],["B6","B2"],["A6","B10"]],LA=[...OS,...["drvPower","drv3v3","standby","front","rear"].flatMap((t)=>oc[t].map((e)=>[e.a,e.b]))];function Rg(t){let e=[];for(let a in it)if(a.startsWith("w_")){let[,l,c]=it[a].children;e.push({id:a,o:[it[a]],e:[l.position,c.position]})}for(let a of["mbred","mbblk"])if(it[a])e.push({id:a,o:[it[a]],e:[]});if(it.links?.children.forEach((a,l)=>e.push({id:"links:"+l,o:[a],e:[a.children[1].position,a.children[2].position]})),it.mstub)for(let a=0;a<it.mstub.children.length;a+=2){let[l,c]=it.mstub.children.slice(a,a+2);e.push({id:"mstub",o:[l,c],e:[c.position]})}let n=["dmm","probes"].flatMap((a)=>it[a]?a=="dmm"?it[a].children.filter((l)=>l.name=="tip"||l.name=="lead"):it[a].children:[]),i={mode:"all",tips:!0,pts:[],glow:[]},s=new Set,r=new Map(Object.entries(it).map(([a,l])=>[l,a])),o=(a,l)=>Math.hypot(a.x-l[0],a.z-l[2])<1.3&&Math.abs(a.y-l[1])<5;return t.onPose((a)=>{for(let l of s){let c=r.get(l);l.visible=!c||a.includes(c)}s.clear()},()=>{let a=(l)=>{if(l.visible)l.visible=!1,s.add(l)};if(!i.tips)n.forEach(a);if(i.mode=="all")return;for(let l of e)if(i.mode=="none"||!(i.glow.includes(l.id)||l.e.some((c)=>i.pts.some((h)=>o(c,h)))))l.o.forEach(a)}),t.show=(a)=>{Object.assign(i,a),t.repose()},t.shown=()=>e.filter((a)=>a.o[0].visible&&(!a.id.startsWith("links")||it.links.visible)&&(a.id!="mstub"||it.mstub.visible)).map((a)=>a.id),t}var Cg=(t,e,n)=>G(t,Yt(0.35,1.5,14,0.95),je,ps(e),-2.3,ms(n)).rotation.x=Nt,md=(t,e,n,i,s)=>{for(let r=0;r<n;r++){let o=ps(e+r),a=ms(i);if(s)G(t,mt(2.44,8.5,2.5),rn,o,4.25,a),G(t,mt(1.1,0.2,1.1),nt(328966,0.9),o,8.5,a),G(t,mt(0.6,3.4,0.3),Qe,o,-1.5,a);else G(t,mt(2.44,2.5,2.5),rn,o,1.25,a),G(t,mt(0.64,8.5,0.64),Qe,o,4.25,a),G(t,mt(0.64,3.2,0.64),Qe,o,-1.5,a)}},WA=nt(13666894,0.35,0.85);var lc=24,cc=18,bn=(t,e)=>String.fromCharCode(64+e)+t,Sn=(t)=>[+t.slice(1),t.charCodeAt(0)-64],kt=ps,$o=(t)=>19-t,Lt=(t)=>ms($o(t)),xd="5V CMD SD3 SD2 G13 GND G12 G14 G27 G26 G25 G33 G32 G35 G34 SN SP EN 3V3".split(" "),vd="CLK SD0 SD1 G15 G2 G0 G4 G16 G17 G5 G18 G19 GND G21 RXD TXD G22 G23 GND".split(" "),Ai=-3,Qn=17,hi=7,qi=15,Jo="GND PWMB BIN2 BIN1 STBY AIN1 AIN2 PWMA".split(" "),yd="GND BO1 BO2 AO2 AO1 GND VCC VM".split(" "),Ri=[18,24],Ci=[18,9],Yi={};xd.forEach((t,e)=>Ai+e>0&&(Yi[bn(Ai+e,Qn)]="ESP32 "+t));vd.forEach((t,e)=>Ai+e>0&&(Yi[bn(Ai+e,hi)]="ESP32 "+t));Ci.forEach((t,e)=>{Jo.forEach((n,i)=>Yi[bn(Ri[0],t-i)]=`Driver ${e+1}, ${n}`),yd.forEach((n,i)=>Yi[bn(Ri[1],t-i)]=`Driver ${e+1}, ${n}`)});var _d={GND:[1,16,2],BAT:[1,10,4]};for(let t in _d){let[e,n,i]=_d[t];for(let s=e;s<=n;s++)Yi[bn(s,i)]=t+" row"}Yi.C1="the 2 resistors";var on=(t,e,n,i,s,r={})=>({id:t,net:e,col:n,thick:i,a:s[0],b:s.at(-1),way:s.slice(1,-1),...r}),Yr=(t,e,n,i)=>on(t,e,"copper",0,n,{bare:1,dots:i}),Pn={gnd:[Yr("g1","GND",["B1","B16"],["B1","B3","B5","B10","B16"]),Yr("g2","GND",["G15","G16","I16","I18"],["G15","G16","I16","I17","I18"]),on("g3","GND","black",1,["B16","G16"],{top:1}),on("g4","GND","black",1,["I17","R17"],{top:1,bend:"R18"})],bat:[Yr("p1","BAT",["D1","D10"],["D1","D3","D5","D7","D10"]),Yr("p2","BAT",["A22","A24","B24"],["A22","A23","A24","B24"]),on("p3","BAT","red",1,["D7",[7,1.6],[7.8,1],[21,1],"A22"],{top:1}),on("p4","BAT","red",1,["A23",[21.6,2.4],[21.6,8.6],"J23"],{top:1,bend:"K24"})],v33:[Yr("v1","3V3",["Q18","Q19","B19","B18"],["Q18","Q19","N19","L19","K19","H19","E19","C19","B19","B18"]),...["N","K","H","E"].map((t,e)=>Yr("v"+(e+2),"3V3",[t+19,t+18],[t+18])),on("v6","3V3","orange",0,["Q15","Q18"]),on("v7","3V3","orange",0,["L19","L24"]),on("v8","3V3","orange",0,["C19","C24"])],front:[on("f1","G32","yellow",0,["Q9",[9.3,16],[17.3,16],"P18"]),on("f2","G33","green",0,["Q8",[8,15.6],[8.6,15],[17.3,15],"O18"]),on("f3","G25","blue",0,["Q7",[7,13.6],[7.6,13],[17.3,13],"M18"]),on("f4","G26","purple",0,["Q6",[6,12.6],[6.6,12],[17.3,12],"L18"])],rear:[on("r1","G23","yellow",0,["G14",[14.5,6.1],[17.1,6.1],"G18"]),on("r2","G22","green",0,["G13",[13.4,5.2],[17.2,5.2],"F18"]),on("r3","G21","blue",0,["G10",[11.2,6],[12.7,4],[17.3,4],"D18"]),on("r4","G19","purple",0,["G8",[8.7,6],[10.8,5.5],[12.1,3],[17.3,3],"C18"])],sense:[on("n1","G34","white",0,["C1",[0,3.7],[0,16.2],[0.2,18.2],[0.8,18.65],[9.8,18.65],[10.7,18.1],"Q11"])]},Ko=["D10","B10"],Dg=[["D1","C1","33k"],["C1","B1","5k"]],ci=(t,e,n,i,s,r,o,a,l)=>({id:t,net:e,h:n,to:i,col:s,thick:r,n:o,old:a,dir:l}),_s={power:[ci("sb","BAT","D3","D3","red",1,"Switch, the battery +","J4","f"),ci("pg","GND","B3","B3","black",1,"Protection board P-","G2","f"),ci("ip","BAT","D5","D5","red",1,"5V module IN+","K4","f"),ci("im","GND","B5","B5","black",1,"5V module IN-","J2","f")],motors:[["Front left",14,"AO1",15,"AO2","X14","X15"],["Front right",17,"BO1",16,"BO2","X17","X16"],["Rear left",5,"AO1",6,"AO2","X5","X6"],["Rear right",8,"BO1",7,"BO2","X8","X7"]].flatMap(([t,e,n,i,s,r,o],a)=>[ci("m"+a+0,`D${a<2?1:2} ${n}`,null,bn(24,e),"red",1,`${t} motor, tab 1`,r,"r"),ci("m"+a+1,`D${a<2?1:2} ${s}`,null,bn(24,i),"black",1,`${t} motor, tab 2`,o,"r")]),lights:[ci("ws","G13","R1","Q1","white",0,"White lights, short legs","I6","b"),ci("lg","GND","R2","Q2","black",0,"Red and yellow lights, short legs","K2 and M2","b"),ci("ol","G12","R3","Q3","orange",0,"Left yellow light, resistor","C16","b"),ci("or","G14","R4","Q4","blue",0,"Right yellow light, resistor","O6","b"),ci("rs","G27","R5","Q5","yellow",0,"Red lights, resistors","J6","b")]},hc=Object.values(Pn).flat(),FS=Object.values(_s).flat(),BS=(t)=>typeof t=="string"?Sn(t):t,bd=(t)=>[t.a,...t.way,t.b].map(BS),Lg=(t)=>{let e=bd(t),n=0;for(let i=1;i<e.length;i++)n+=Math.hypot(e[i][0]-e[i-1][0],e[i][1]-e[i-1][1])*2.54;return Math.ceil((n+(t.bare?5:t.top?12:9))/5)*5},kS=new Set([...hc.flatMap((t)=>t.dots||[t.a,t.b]),...FS.map((t)=>t.to)]),$r=[Qn,hi].flatMap((t)=>Array.from({length:qi},(e,n)=>n+1).filter((e)=>e==1||e==qi||kS.has(bn(e,t))).map((e)=>[e,t])),uc=Ci.flatMap((t)=>Ri.flatMap((e)=>Jo.map((n,i)=>[e,t-i]))),jn=(t,e,n=[])=>[t,Yi[t],e,Yi[e],n.map((i)=>"w_"+i)],gd=(t)=>Pn[t].map((e)=>jn(e.a,e.b,[e.id])),Pg=(t)=>{let e=(i)=>$r.some((s)=>s[0]==i&&s[1]==t),n=[];for(let i=1;i<qi;i++)if(e(i)||e(i+1))n.push(jn(bn(i,t),bn(i+1,t)));return n},Zr=(t,e)=>Jo.slice(1).map((n,i)=>jn(bn(e,Ci[t]-i),bn(e,Ci[t]-i-1))),Ig=[["D8","B8"],["D8","Q18"],["Q18","R18"],["K24","L24"],["B24","C24"],["K24","I24"]].map(([t,e])=>jn(t,e)),Sd=[{k:"eback",n:"ESP32 socket, row Q",at:"legs",p:Pg(Qn)},{k:"efront",n:"ESP32 socket, row G",at:"legs",p:Pg(hi)},{k:"d1l",n:"Driver 1, number 18",at:"legs",p:Zr(0,18)},{k:"d1r",n:"Driver 1, number 24",at:"legs",p:Zr(0,24)},{k:"d2l",n:"Driver 2, number 18",at:"legs",p:Zr(1,18)},{k:"d2r",n:"Driver 2, number 24",at:"legs",p:Zr(1,24)},{k:"gnd",n:"GND, the black line",ok:1,at:"lines",p:[jn("B1","B16",["g1"]),jn("B8","G15",["g1","g2","g3"]),jn("B8","I18",["g1","g2","g3"]),jn("B8","R18",["g1","g2","g3","g4"])]},{k:"bat",n:"Battery power, the red line",ok:1,at:"lines",p:[jn("D1","D10",["p1"]),jn("D8","B24",["p1","p2","p3"]),jn("D8","K24",["p1","p2","p3","p4"])]},{k:"v33",n:"3.3V, the orange line",ok:1,at:"lines",p:["Q18","N18","L24","K18","H18","E18","C24","B18"].map((t,e)=>jn("Q15",t,["v6","v1",...[[],["v2"],["v7"],["v3"],["v4"],["v5"],["v8"],[]][e]]))},{k:"apart",n:"The 3 lines must be apart",at:"lines",p:Ig},{k:"front",n:"Signals for the front wheels",ok:1,at:"wires",p:gd("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,at:"wires",p:gd("rear")},{k:"sense",n:"Battery check wire",ok:1,at:"wires",p:gd("sense")},{k:"again",n:"The 3 lines again",at:"wires",p:Ig},{k:"s1",n:"Driver 1, number 18, again",at:"wires",p:Zr(0,18)},{k:"s2",n:"Driver 2, number 18, again",at:"wires",p:Zr(1,18)}];var Pi=70,jo=50,Og=(t)=>String.fromCharCode(64+t),He=(t)=>{let[e,n]=Sn(t);return[kt(e),-2.9,Lt(n)]},wd=(t)=>{let[e,n]=Sn(t);return[kt(e),0.4,Lt(n)]},xs={red:14826318,black:4867680,orange:15763770,white:15658738,yellow:15911244,green:4177762,blue:3516392,purple:10124266},zS={GND:nt(10195908,0.3,0.8),BAT:nt(14715530,0.3,0.8),"3V3":nt(15250042,0.3,0.8)},Qo=(t)=>new N(...t),Td=(t,e,n)=>{G(t,new ds(1.15,0.28,8,24),_g,kt(e),0.3,Lt(n)).rotation.x=Nt/2},Ng=(t,e,n,i,s,r,o)=>{t.fillStyle=r,t.beginPath(),t.arc(e,n,i,0,7),t.fill(),t.fillStyle=o,t.beginPath(),t.arc(e,n,s,0,7),t.fill()},Ug=(t,e)=>{let n=(i)=>jo/2+(e?-i:i);for(let i=1;i<=lc;i++)for(let s=1;s<=cc;s++)Ng(t,Pi/2+kt(i),n(Lt(s)),0.98,0.5,"#dfe5e8","#0a0d12");t.fillStyle="#c3cbce";for(let i of[1.7,Pi-1.7])for(let s=0;s<16;s++)t.beginPath(),t.roundRect(i-1.6,n((s-7.5)*2.7)-1.05,3.2,2.1,1.05),t.fill();for(let i of[1.8,Pi-1.8])for(let s of[1.9,jo-1.9])Ng(t,i,s,1.35,1.15,"#59626b","#0a0d12");if(e)return;for(let i=1;i<=lc;i++)se(t,String(i),Pi/2+kt(i),48.75,1.2,"#cdd6dc","center",-Nt/2);for(let i=1;i<=cc;i++)se(t,Og(i),4.35,jo/2+Lt(i),1.15,"#cdd6dc","center",-Nt/2);se(t,"50*70MM",32.3,1.2,1.5,"#e6ecf0")};zt("board",(t)=>wi(t,Pi,jo,1778219,(e)=>Ug(e),1.6,(e)=>Ug(e,!0)));zt("ruler",(t)=>{for(let e of[1,-1]){let n=G(t,new Un(84,62),nt(16777215,0.6,0,{transparent:!0,map:tn(84,62,(i)=>{for(let s=1;s<=lc;s++)for(let r of[2.6,59.4])se(i,String(s),42+kt(s),r,1.75,"#ffc857");for(let s=1;s<=cc;s++)for(let r of[3.4,80.6])se(i,Og(s),r,31+e*Lt(s),1.8,"#7cf29a")})}),0,e>0?-0.2:-1.4,0);n.rotation.x=-e*Nt/2,n.castShadow=!1}});var ta=()=>{let t=new ge,e=(o)=>(o-9)*2.54,i=e(0)-4.07,s=(o,a,l,c)=>a.forEach((h,d)=>{jl(o,e(d)-i,l),se(o,h=="5V"?"V5":h,e(d)-i,l+c*2.8,h.length>2?1.1:1.4,"#fff","center",c>0?0:0)});wi(t,53.9,28.4,1381658,(o)=>{s(o,xd,1.5,1),s(o,vd,26.9,-1)},1.4),G(t,mt(18,3,16.4,0.4),le,11.6,1.5,0);let r=G(t,new Un(15,14),nt(16777215,0.4,0.5,{map:tn(15,14,(o)=>{o.fillStyle="#cfc7ae",o.fillRect(0,0,15,14),se(o,"ESP-32",7.5,4,2.2,"#444"),se(o,"WiFi  CE  FCC",7.5,8,1.2,"#555"),se(o,"XX5R69",7.5,11,1.3,"#555")})}),11.6,3.03,0);r.rotation.x=-Nt/2,G(t,mt(6,0.8,17),nt(3816770,0.6),23.8,0.4,0),G(t,mt(8.2,3.2,9,1.3),le,i+1.6,1.7,0),G(t,mt(0.3,1.7,6.6,0.1),Rn,i-2.55,1.7,0);for(let o of[-7.4,7.4])G(t,mt(4.2,1.6,3.2,0.3),le,i+3,0.8,o),G(t,Yt(0.9,0.6),rn,i+3,1.8,o);G(t,mt(3.6,1.6,6.2),Rn,i+11.8,0.8,-5.6),G(t,mt(1.8,1.7,3.6,0.2),le,i+14.6,0.85,-5.6),G(t,mt(5,1,5),Rn,i+13,0.5,2.4),G(t,mt(2.8,1.8,4.6,0.3),nt(4165568,0.5),i+18,0.9,-2),G(t,mt(1.8,1.5,4,0.3),nt(4165568,0.5),i+21.6,0.8,-1.6);for(let o=0;o<8;o++)Js(t,i+25.2,-5.6+o*1.9,2.4,0.9);for(let o of[3.4,7])G(t,mt(1.6,1.1,2.6),Rn,i+21,0.55,o);for(let o of[-12.7,12.7])for(let a=0;a<19;a++)G(t,Yt(0.75,0.9,10),je,e(a),0.4,o),G(t,mt(0.6,8,0.6),Qe,e(a),-5,o),G(t,mt(2.44,2.5,2.5),rn,e(a),-2.65,o);return t},dc=()=>{let t=new ge;wi(t,18.4,21,11735580,(e)=>[[Jo,1.58,1],[yd,16.82,-1]].forEach(([n,i,s])=>n.forEach((r,o)=>{let a=10.5+(o-3.5)*2.54;jl(e,i,a,0.95),se(e,r,i+s*1.35,a,1.05,"#fff",s>0?"left":"right")})),1.4),G(t,mt(4.6,1.1,6.6),Rn,0,0.6,-1.5),G(t,mt(3,1.8,2),nt(13208124,0.5),0,0.9,7.4),Js(t,1.6,4.6),Js(t,-1.6,4.6);for(let e of[-7.62,7.62])for(let n=0;n<8;n++){let i=(n-3.5)*2.54;G(t,Yt(0.7,0.9,10),je,e,0.4,i),G(t,mt(0.6,8,0.6),Qe,e,-5,i),G(t,mt(2.5,2.5,2.44),rn,e,-2.65,i)}return t},ea=()=>{let t=new ge;G(t,Yt(4,11.5),nt(16777215,0.45,0,{map:tn(25,11.5,(n)=>{n.fillStyle="#10131f",n.fillRect(0,0,25,11.5);for(let i of[3.2,15.8])se(n,"330µF",i+3,4.4,2.1),se(n,"25V",i+3,7.4,2.1)})}),0,7,0),G(t,Yt(3.7,0.3),le,0,12.8,0);let e=G(t,new Br(4.04,4.04,11.3,16,1,!0,-0.4,0.8),nt(15132910,0.5,0,{side:Wn}),0,7,0);e.castShadow=!1;for(let[n,i]of[[-1.8,3.4],[1.8,2.6]])G(t,Yt(0.35,i),le,0,1.3-i/2+0.6,n);return t};zt("sockEsp",(t)=>{for(let e of[Qn,hi]){let n=new ge;md(n,1,qi,$o(e),1),t.add(n)}});zt("sockDrv",(t)=>{for(let e of Ci){let n=new ge;for(let i of Ri)for(let s=0;s<8;s++)md(n,i,1,$o(e-s),1);t.add(n)}});zt("joints",(t)=>{for(let[e,n]of[...$r,...uc])Cg(t,e,$o(n))});var Fg=[kt(Ai+9),12.5,Lt((Qn+hi)/2)];zt("esp",(t)=>{let e=ta();e.position.set(...Fg),t.add(e)});zt("drv",(t)=>{for(let e of Ci){let n=dc();n.position.set(kt((Ri[0]+Ri[1])/2),12.5,Lt(e-3.5)),t.add(n)}});zt("cap",(t)=>{let e=ea(),[n,i]=Sn(Ko[0]),s=Sn(Ko[1])[1];e.position.set(kt(n),0,(Lt(i)+Lt(s))/2),t.add(e)});zt("capDots",(t)=>{for(let e of Ko){let[n,,i]=He(e);G(t,new sn(1.1,16,12),je,n,-2.5,i).scale.y=0.8}});zt("usb",(t)=>{G(t,mt(8,2.4,8.4,1),le,-4,0,0),G(t,mt(17,6,11,1.6),nt(3355451,0.6),-15.5,0,0),G(t,new En(new Tn([[-23,0,0],[-34,-2,0],[-50,-10,8],[-75,-14.5,26]].map(Qo)),40,1.7,12),nt(3355451,0.6))});var GS={"33k":[15764012,15764012,1118481,13639712,8014368],"5k":[3120708,8014368,1118481,8014368,8014368]};zt("rsense",(t)=>Dg.forEach(([e,n,i],s)=>{let[r,,o]=wd(e),a=new ge,l=wd(n)[2]-o,c=s?1:0;a.position.set(r,0,o);let h=new ge;h.position.set(0,6,c*l),G(h,Yt(1.25,6.4,20),nt(9226208,0.5)),GS[i].forEach((d,u)=>G(h,Yt(1.32,0.7,20),nt(d,0.5),0,2.3-u*1.15,0)),a.add(h),G(a,Yt(0.3,3),le,0,1.4,c*l),G(a,new En(new Tn([[0,9,c*l],[0,11,l*0.5],[0,9,(1-c)*l],[0,0,(1-c)*l]].map(Qo)),24,0.3,8),le),t.add(a)}));zt("senseDots",(t)=>{for(let e of["D1","C1","B1"]){let[n,,i]=He(e);G(t,new sn(1.05,16,12),je,n,-2.4,i).scale.y=0.8}});class Bg extends Oo{constructor(t){super();for(let e=1;e<t.length;e++)this.add(new Uo(Qo(t[e-1]),Qo(t[e])))}}var Md=(t,e,n,i,s)=>G(t,new En(s?new Bg(e):new Tn(e.map(Qo),!1,"centripetal",0.5),s?160:120,i,10),n),er=(t,e,n)=>{let i=G(t,new sn(n,16,12),je,...e);return i.scale.y=0.8,i};for(let t of hc)zt("w_"+t.id,(e)=>{let n=bd(t),i=He(t.a),s=He(t.b);if(t.bare){Md(e,n.map(([l,c])=>[kt(l),-2.35,Lt(c)]),zS[t.net],0.5,!0),er(e,[i[0],-2.35,i[2]],1.1),er(e,[s[0],-2.35,s[2]],1.1);for(let l of t.dots)if(l!=t.a&&l!=t.b){let c=He(l);er(e,[c[0],-2.35,c[2]],1.1)}return}if(t.top){let l=He(t.bend||t.b);Md(e,[[i[0],-2.4,i[2]],[i[0],0.2,i[2]],...n.slice(1,-1).map(([c,h])=>[kt(c),1.15,Lt(h)]),...n.length<3?[[i[0],1.15,i[2]+(s[2]-i[2])*0.12],[i[0],1.15,s[2]-(s[2]-i[2])*0.12]]:[],[s[0],0.2,s[2]],[s[0],-2.4,s[2]],...t.bend?[[l[0],-2.7,l[2]]]:[]],nt(xs[t.col],0.45),0.95),er(e,[i[0],-2.6,i[2]],1.25),er(e,[l[0],-2.7,l[2]],1.25);return}let r=t.net=="3V3"?-3.5:-3.6,o=n.length<3?[[i[0]+(s[0]-i[0])*0.15,r,i[2]+(s[2]-i[2])*0.15],[s[0]-(s[0]-i[0])*0.15,r,s[2]-(s[2]-i[2])*0.15]]:n.slice(1,-1).map(([a,l])=>[kt(a),r,Lt(l)]);Md(e,[i,...o,s],nt(xs[t.col],0.45),0.62),er(e,i,1),er(e,s,1)});var kg=[kt(Ai),8.6,Lt(Qn)];zt("drvSolo",(t)=>{let e=dc();e.position.set(0,12.5,0),t.add(e)});zt("tEsp",(t)=>{for(let e of[Qn,hi]){let n=new ge;for(let i=1;i<=qi;i++)Td(n,i,e);t.add(n)}});zt("tDrv",(t)=>{for(let e of Ci){let n=new ge;for(let i of Ri)for(let s=0;s<8;s++)Td(n,i,e-s);t.add(n)}});zt("tCap",(t)=>{for(let e of Ko)Td(t,...Sn(e))});var Jr=new kr({color:16101376}),HS=new kr({color:13209344}),fc=nt(3812352,0.9),Ed=nt(1315863,0.38),VS=nt(12172482,0.38,0.75),zg=nt(14262362,0.3,0.85),Gg=nt(15331826,0.3,0,{transparent:!0,opacity:0.62,side:Wn}),Vg=(t,e,n)=>new ke(new Nl(t,{depth:e,bevelEnabled:!1,curveSegments:20}),n),pc=(t,e,n,i,s)=>{let r=Vg(e,n,s);return r.rotation.x=Nt/2,r.position.y=i+n,r.castShadow=r.receiveShadow=!0,t.add(r),r},mc=(t,e,n,i,s)=>{let r=Vg(e,i,s);return r.rotation.y=Nt/2,r.position.set(n,9.4,0),r.castShadow=r.receiveShadow=!0,t.add(r),r},Hg=(t,e,n,i,s)=>{let r=new us;return r.moveTo(t+i,-n),r.lineTo(e-s,-n),r.quadraticCurveTo(e,-n,e,-n+s),r.lineTo(e,n-s),r.quadraticCurveTo(e,n,e-s,n),r.lineTo(t+i,n),r.quadraticCurveTo(t,n,t,n-i),r.lineTo(t,-n+i),r.quadraticCurveTo(t,-n,t+i,-n),r},gc=(t,e)=>{let n=new yo;return e(n),t.holes.push(n),t},Ad=(t,e)=>{let n=new us,i=Math.asin(e/t);return n.absarc(0,0,t,-i,i,!1),n.absarc(0,0,t,Nt-i,Nt+i,!1),n},na=[[-21.2,18.1,-8.9],[-21.2,18.1,8.9]];function _c(){let t=new ge;pc(t,Hg(0,37.4,11.25,0.6,4),18.8,0,Jr),mc(t,Ad(11.4,9.2),-10.5,10.6,Jr),G(t,mt(10,15,19.6,0.8),Jr,-5.2,9.4,0);{let e=Hg(37,42.2,2.8,0.2,1.2);gc(e,(n)=>n.absarc(39.8,0,1.5,0,Nt*2,!0)),pc(t,e,2.2,8.3,Jr)}G(t,mt(37.2,0.12,22.7),HS,18.7,9.4,0);for(let e of[18.85,-0.05])for(let n of[-8.8,8.8])G(t,Yt(1.6,0.1,20),fc,5.4,e,n).castShadow=!1;for(let e of[-9.2,9.2])G(t,Yt(0.9,0.1,16),fc,1.6,18.85,e).castShadow=!1,G(t,Yt(0.7,0.1,16),fc,34.6,18.85,e).castShadow=!1,G(t,Yt(1.7,0.5,16),le,2.6,-0.2,e*0.66);G(t,Yt(1.9,1.6,20),Jr,14.4,-0.7,0);{let e=G(t,new Un(6,12),nt(16777215,0.6,0,{transparent:!0,map:tn(6,12,(n)=>{n.strokeStyle="#d99f00",n.lineWidth=0.5,n.beginPath(),n.roundRect(0.6,0.6,4.8,10.8,1.6),n.stroke(),n.beginPath();for(let[i,s,r,o]of[[1.7,3,4.3,3],[1.7,5,4.3,5],[3,3,3,5],[1.7,7,4.3,7],[1.7,9,4.3,9],[3,7,3,9]])n.moveTo(i,s),n.lineTo(r,o);n.stroke()})}),4.4,18.87,0);e.rotation.x=-Nt/2,e.castShadow=!1}G(t,Yt(2.7,37,24),Kl,25.3,9.4,0),G(t,Yt(1,0.1,16),fc,25.3,27.95,0),mc(t,Ad(10,7.7),-18.6,8.4,VS),mc(t,Ad(10.05,7.75),-23.6,5.2,Ed);{let e=G(t,Yt(6,1.6,32),Ed,-24.2,9.4,0);e.rotation.z=Nt/2;let n=G(t,Yt(1,1.6,16),le,-25.6,9.4,0);n.rotation.z=Nt/2}for(let e of[-9.9,9.9])G(t,mt(3,3.6,0.5),Ed,-19.4,9.4,e);for(let e of[18.5,-0.5]){let n=new us;for(let[i,[s,r]]of[[-25.4,-4.4],[-13.4,-4.4],[-12.2,-6],[-3.4,-6],[-3.4,6],[-12.2,6],[-13.4,4.4],[-25.4,4.4]].entries())n[i?"lineTo":"moveTo"](s,r);gc(n,(i)=>{i.moveTo(-10.8,-3.2),i.lineTo(-10.8,3.2),i.lineTo(-5.2,3.2),i.lineTo(-5.2,-3.2)}),pc(t,n,0.8,e,Gg).castShadow=!1,G(t,mt(2.6,1.8,4.6,0.3),Jr,-7,e>0?19.2:-0.4,0)}{let e=new us;e.absellipse(0,0,8,9.9,0,Nt*2,!1),gc(e,(n)=>n.absellipse(0,0,4.9,6.3,0,Nt*2,!0)),mc(t,e,-26,0.8,Gg).castShadow=!1}for(let e of[-1,1]){let n=new us;n.moveTo(-22.5,e*4.2),n.lineTo(-19.9,e*4.2),n.lineTo(-19.9,e*10.2),n.lineTo(-20.6,e*10.9),n.lineTo(-21.8,e*10.9),n.lineTo(-22.5,e*10.2),gc(n,(s)=>s.absellipse(-21.2,e*8.9,0.75,1.1,0,Nt*2,!0));let i=pc(t,n,0.4,17.5,zg);i.material=zg}return t}function xc(){let t=new ge,e=G(t,new sn(3.4,28,18),nt(13202474,0.5),-21.2,21,0);e.scale.y=0.42;let n=G(t,new Un(5,2.6),nt(16777215,0.6,0,{transparent:!0,map:tn(5,2.6,(i)=>se(i,"104",2.5,1.3,2,"#2a1408"),24)}),-21.2,22.5,0);n.rotation.set(-Nt/2,0,-Nt/2),n.castShadow=!1;for(let[i,s,r]of na)G(t,new En(new Tn([[i,20.6,Math.sign(r)*2.6],[i,20.7,Math.sign(r)*5.4],[i,19.6,r*0.92],[i,s-0.8,r]].map((o)=>new N(...o)),!1,"centripetal"),24,0.3,8),le);return t}var Wg=0.213,Xg=3.5,ia=(t,e,n,i,s)=>{let r=new ge;return r.position.set(e,n,i),r.rotation.y=s,t.position.y=Xg,t.rotation.z=Wg,r.add(t),r},vc=(t,e,n,i,s)=>{let r=new N(...t).applyAxisAngle(new N(0,0,1),Wg);return r.y+=Xg,r.applyAxisAngle(new N(0,1,0),s),[r.x+e,r.y+n,r.z+i]};var WS=(t)=>new N(...t),qg=(t,e,n,i)=>G(t,new En(new Tn(e.map(WS),!1,"centripetal"),40,n,10),i),nr=(t,e,n,i,s,r,o,a=28)=>{let l=G(t,Yt(e,n,a),i,s,r,o);return l.rotation.x=Nt/2,l},XS=nt(1052692,0.7),qS=[15759900,15759900,7027222,13214266],sa=(t,e)=>[t-3,e,51],ra=(t,e)=>[t-3,e,38],oa=(t,e)=>[t+3,e,55];function aa(t,e,n,i){let s=i==16777215;zt(t+"A",(r)=>{let o=nt(s?15331583:i,0.18,0,{transparent:!0,opacity:s?0.55:0.72,emissive:i,emissiveIntensity:s?0.06:0.18});nr(r,2.9,1,o,e,n,71),nr(r,2.5,5.6,o,e,n,74.2),G(r,new sn(2.5,28,18),o,e,n,77),G(r,mt(1.5,0.5,3.4),le,e-1,n,73.4),G(r,mt(0.9,0.5,4.2),le,e+1,n,73.8),qg(r,[[e-1.27,n,71],[e-1.27,n,68.4],[e-3,n,65],[e-3,n,58],[e-3,n,50.6]],0.32,le),qg(r,[[e+1.27,n,71],[e+1.27,n,68.4],[e+3,n,65],[e+3,n,60],[e+3,n,54.8]],0.32,le)}),zt(t+"R",(r)=>{let o=nt(14205588,0.55);nr(r,0.3,13.6,le,e-3,n,44.6,10),nr(r,1.05,4.4,o,e-3,n,44.6);for(let a of[-1,1])nr(r,1.3,1.5,o,e-3,n,44.6+a*2.4);qS.forEach((a,l)=>nr(r,l==3?1.33:1.09,0.55,nt(a,0.5),e-3,n,[46.5,45.4,44.2,42.2][l]))}),zt(t+"B",(r)=>{let o=G(r,new sn(0.85,18,12),je,...sa(e,n));o.scale.z=1.8}),zt(t+"H",(r)=>[[sa(e,n),5],[ra(e,n),6],[oa(e,n),6]].forEach(([o,a])=>nr(r,1.05,a,XS,o[0],o[1],o[2]-0.4,20))),zt(t+"G",(r)=>{for(let[o,a]of[[4,0.5],[7,0.2]]){let l=G(r,new sn(o,24,16),new cs({color:s?16777215:i,transparent:!0,opacity:a,depthWrite:!1}),e,n,76);l.castShadow=l.receiveShadow=!1}})}var Fn=-9,ir=(t)=>new N(...t),or=(t,e,n,i)=>zt(t,(s)=>{let r=new ge;r.position.set(e,Fn,n),i(r),s.add(r)}),Rd=(t,e,n,i,s,r)=>{let o=G(t,new Un(e,n),nt(16777215,0.6,0,{transparent:!0,map:tn(e,n,s,r)}),0,i,0);return o.rotation.x=-Nt/2,o.castShadow=!1,o};or("holder",-150,-36,(t)=>{G(t,mt(77,2,41,0.6),rn,0,1,0);for(let e of[-20,0,20])G(t,mt(77,14,1.6,0.4),rn,0,8,e);for(let e of[-37.8,37.8])G(t,mt(1.6,14,41,0.4),rn,e,8,0);for(let[e,n]of[[-36,-10],[36,10]])for(let i=0;i<4;i++){let s=G(t,new ds(5.4-i*0.9,0.5,8,24),le,e-Math.sign(e)*i*1.3,10,n);s.rotation.y=Nt/2}for(let[e,n]of[[36,-10],[-36,10]])G(t,Yt(3.6,1.6),Qe,e,10,n).rotation.z=Nt/2;for(let[e,n]of[[39,-10],[39,10],[-39,10]])G(t,Yt(2.6,0.9,6),Qe,e,10,n).rotation.z=Nt/2;G(t,Yt(0.45,20),le,-36,7.5,0).rotation.x=Nt/2,Rd(t,70,38,2.1,(e)=>{e.save(),se(e,"-",14,9,7,"#c9c5dd"),se(e,"+",58,9,7,"#c9c5dd"),se(e,"+",12,29,7,"#c9c5dd"),se(e,"-",56,29,7,"#c9c5dd"),e.restore()})});or("cells",-150,-36,(t)=>{for(let[e,n]of[[-10,1],[10,-1]]){let i=new ge,s=G(i,Yt(9.1,65,40),nt(16777215,0.45,0,{map:tn(57,65,(r)=>{r.fillStyle="#2f9e52",r.fillRect(0,0,57,65);for(let o of[14,42])se(r,"18650",o,26,5,"#fff"),se(r,"3.7V",o,34,5,"#fff")},10)}));G(i,Yt(9.12,0.8,40),nt(15263976,0.5),0,32.6,0),G(i,Yt(3,1.6),le,0,33.6,0),i.rotation.z=-n*Nt/2,i.position.set(0,11.4,e),t.add(i);for(let[r,o]of[["+",n*25],["-",-n*25]]){let a=Rd(t,12,12,20.6,(l)=>{l.fillStyle=r=="+"?"#d42b3a":"#15151a",l.beginPath(),l.arc(6,6,5.4,0,7),l.fill(),se(l,r,6,6.3,9,"#fff")});a.position.x=o,a.position.z=e}}});or("fuse",-92,28,(t)=>{let e=(n,i,s,r)=>{G(t,Yt(n,i,32),s,r,7,0).rotation.z=Nt/2};e(6.4,13,nt(1776416,0.5),11),e(7.6,3,nt(2763312,0.5),3.5),e(7,1.6,nt(10134445,0.5),1),e(5.4,9,nt(1776416,0.5),-4),e(4.6,9,nt(2105382,0.5),-12),G(t,mt(6,0.6,3.6),le,-20,7,0),G(t,mt(4,0.6,6),le,-10,9,5.4)});var Bn={bm:["B-",-18.5,-7.4],mid:["BM",-18.5,0],bp:["B+",-18.5,7.4],pm:["P-",18.5,-4.4],pp:["P+",18.5,4.4]};or("bms",-76,-6,(t)=>{t.position.y=Fn+1.6,wi(t,44,22,1195924,(e)=>{for(let n in Bn){let[i,s,r]=Bn[n];e.fillStyle="#c9ced4",e.fillRect(22+s-2.6,11+r-1.9,5.2,3.8),se(e,i,22+s+(s<0?5.6:-5.6),11+r,3,"#fff")}se(e,"HX-2S-JH20",22,19.4,2.6,"#cfe0ff")},1.6);for(let e of[-3,6])for(let n of[-6.4,1])G(t,mt(6,2.2,6,0.3),Rn,e,1.1,n),G(t,mt(1.4,0.8,5),le,e+3.6,0.5,n)});or("switch",-46,56,(t)=>{G(t,mt(21,2,15,0.6),nt(1776416,0.5),0,13,0),G(t,mt(19,12,12.6,0.6),nt(2105382,0.6),0,6.5,0);let e=G(t,mt(16,4,10,1),nt(2894899,0.4),0,14.4,0);e.rotation.z=0.16,Rd(e,14,8,2.05,(n)=>{se(n,"I",3.4,4,5,"#fff"),se(n,"O",10.6,4,5,"#fff")});for(let n of[-10.5,10.5])G(t,mt(5,0.7,4),le,n+Math.sign(n)*1.6,5,0);G(t,mt(24,1.6,18,0.6),nt(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),0,11.6,0).name="lit"});zt("press",(t)=>{let e=nt(16762967,0.35,0,{emissive:16753183,emissiveIntensity:0.5}),n=G(t,Yt(3.4,8,24,0.1),e,0,4,0);G(t,Yt(1.5,12),e,0,13,0)});var sr={ip:["IN+",-9.3,6.6],im:["IN-",-9.3,-6.6],op:["OUT+",9.3,6.6],om:["OUT-",9.3,-6.6]};or("buck",26,58,(t)=>{t.position.y=Fn+1.6,wi(t,22.1,16.8,1018445,(n)=>{for(let i in sr){let[s,r,o]=sr[i],a=11.05+r,l=Math.sign(o);n.strokeStyle="#f2f5f2",n.lineWidth=0.22,n.strokeRect(a-1.25,8.4+(l>0?2.8:-7.85),2.5,5.05);for(let c of[4.06,6.6]){let h=8.4+l*c;if(n.fillStyle="#d6dade",l>0)n.fillRect(a-0.85,h-0.85,1.7,1.7);else n.beginPath(),n.arc(a,h,0.9,0,7),n.fill();n.fillStyle="#10141a",n.beginPath(),n.arc(a,h,0.5,0,7),n.fill()}se(n,s,a-Math.sign(r)*3.2,8.4+l*7.3,1.35,"#fff")}},1.4),G(t,mt(7.4,3.8,7.4,0.7),nt(9276038,0.5,0.3),3.6,1.9,-1.2);let e=G(t,new Un(6,4),nt(16777215,0.6,0,{transparent:!0,map:tn(6,4,(n)=>se(n,"4R7",3,2.1,2.8,"#26262a"),40)}),3.6,3.83,-1.2);e.rotation.x=-Nt/2,e.castShadow=!1,G(t,mt(4.9,1.5,3.9,0.2),Rn,-3.4,0.75,0.4);for(let n of[-1.8,2.6])for(let i=0;i<4;i++)G(t,mt(0.45,0.3,1),le,-5.3+i*1.27,0.2,n);G(t,mt(4.4,1.6,2.3,0.2),Rn,-3.8,0.8,-3.5);for(let n of[-9.3,9.3]){G(t,mt(1.6,1.2,2),nt(12159578,0.5),n,0.6,0);for(let i of[-1.3,1.3])G(t,mt(1.6,1.25,0.6),je,n,0.6,i)}for(let n of[-5.6,-3,-0.4])Js(t,n,5.2)});var rr={gnd:["GND",17.4,-6.6],bat:["BAT",17.4,6.6]};or("charge",-76,-56,(t)=>{t.position.y=Fn+1.6,wi(t,39,18,1220698,(e)=>{for(let n in rr){let[i,s,r]=rr[n];e.fillStyle="#d6dade",e.beginPath(),e.arc(19.5+s,9+r,1.5,0,7),e.fill(),se(e,i,19.5+s-4.2,9+r,2.3,"#fff")}},1.6),G(t,mt(8,3.2,9,1.2),le,-17.4,1.6,0),G(t,mt(7,4,7,0.5),nt(10396070,0.5),-5,2,4.4),G(t,mt(5,1.5,4),Rn,-2,0.7,-4),G(t,mt(5,1.5,4),Rn,5,0.7,-4)});var Cd=[0,Fn,-6,Nt/2],Kr=na.map((t)=>vc(t,...Cd));zt("mbig",(t)=>t.add(ia(_c(),...Cd)));zt("mbcap",(t)=>t.add(ia(xc(),...Cd)));[["mbred","red",0],["mbblk","black",1]].forEach(([t,e,n])=>zt(t,(i)=>{let[s,r,o]=Kr[n],a=n?1:-1;G(i,new En(new Tn([[s,r+0.3,o],[s+a*4,r+1.6,o+1.5],[s+a*11,r-4,o+6],[s+a*16,Fn+2,o+16],[s+a*15,Fn+1.4,o+44]].map(ir),!1,"centripetal"),70,0.95,12),nt({red:14688300,black:2434348}[e],0.45));let l=new Tn([[s-a*1,r-0.4,o],[s,r+0.3,o],[s+a*1.4,r+1.1,o+0.5]].map(ir));G(i,new En(l,12,0.5,8),ad)}));zt("mbdot",(t)=>Kr.forEach(([e,n,i])=>{let s=G(t,new sn(1.5,18,12),je,e,n+0.3,i);s.scale.y=0.6}));zt("mbglue",(t)=>Kr.forEach(([e,n,i],s)=>{G(t,new sn(4.2,24,16),nt(16774876,0.25,0,{transparent:!0,opacity:0.5}),e+(s?0.8:-0.8),n+0.6,i+0.4).scale.set(0.85,0.55,0.8)}));zt("iron2",(t)=>{let e=new ge;G(e,Yt(1.3,7,20,0.25),nt(13209434,0.35,0.8),0,3.5,0),G(e,Yt(2,16),le,0,15,0),G(e,Yt(3.4,3),nt(2763312,0.6),0,24,0),G(e,Yt(3,34),nt(4156415,0.5),0,42,0),e.scale.setScalar(0.7),t.add(e)});zt("plug",(t)=>{let e=new ge;e.position.set(-97,Fn+3.2,-56),G(e,mt(7,2.6,8.4,1),le,-1.5,0,0),G(e,mt(7,6,11,1.6),nt(15921902,0.5),-8,0,0),G(e,new En(new Tn([[-9,0,-4],[-9,1,-14],[-6,0,-30],[6,-1,-52]].map(ir)),40,1.8,12),nt(15921902,0.5)),t.add(e)});zt("chled",(t)=>G(t,mt(2.4,1.2,1.6),nt(16724016,0.3,0,{emissive:16719904,emissiveIntensity:3}),-66,Fn+2.4,-50));var Mn=(t,e,n)=>{let i=it[t].children[0].position,[,s,r]=e[n];return[i.x+s,Fn+2,i.z+r]},kn=(t)=>{let e=it.switch.children[0];e.children[2].rotation.z=t?0.27:-0.27,e.children.find((n)=>n.name=="lit").visible=!!t},la=(t,e,n,i)=>{it.press.visible=t>e&&t<n+0.7,it.press.position.set(i?-40.5:-51.5,Fn+16+22*(1-Vt(t,e,n))+22*Vt(t,n+0.2,n+0.7),56)};var B=Fn,an=(t)=>t.map((e)=>"w_"+e),kd=(t,e,n)=>{let[i,s,r]=Mn(t,e,n);return[i,s+0.4,r]},Ii={},n0=(t,e,n)=>{let i=G(t,new sn(n,16,12),je,...e);return i.scale.y=0.8,i},we=(t,e,n,i,s,r,o={})=>{Ii[t]={id:t,col:e,from:s,to:r,...o},zt("w_"+t,(a)=>{let l=Ii[t].c=new Tn(i.map(ir),!1,"centripetal",0.5),c=[i[0],i.at(-1)];if(o.board)c.reverse();G(a,new En(l,Math.max(60,Math.round(l.getLength())),n?0.95:0.62,10),nt(xs[e],0.45));for(let h of c)n0(a,h,n?1.2:1);o.more?.(a)})},Pc=(t,e=8)=>{let[n,i]=Sn(t),s=kt(n),r=Lt(i);return[[s,e,r+2],[s,0.4,r],[s,-2.5,r]]};we("mid","white",0,[[-189.8,B+10,-26],[-196,B+6,-16],[-172,B+2,4],[-120,B+2,4],[-104,B+4,-4],Mn("bms",Bn,"mid")],"gold contact outside","BM");we("hp","red",1,[[-111,B+8,-34],[-106,B+6,-26],[-112,B+2,-8],[-122,B+2,12],[-122,B+6,26],[-113,B+7,28]],"red wire of the holder","fuse, end tab");we("fb","red",1,[[-102,B+9.4,34],[-102,B+9,42],[-74,B+3,42],[-70,B+3,18],[-86,B+6,10],Mn("bms",Bn,"bp")],"fuse, side tab","B+");we("hm","black",1,[[-111,B+8,-38],[-104,B+7,-38],[-100,B+4,-24],Mn("bms",Bn,"bm")],"black wire of the holder","B-");we("ps","red",1,[Mn("bms",Bn,"pp"),[-50,B+6,2],[-48,B+2,22],[-66,B+2,40],[-68,B+5,54],[-59,B+5,56]],"P+","switch, first tab");we("cb","red",1,[Mn("charge",rr,"bat"),[-50,B+6,-46],[-46,B+4,-14],[-50,B+6,0],Mn("bms",Bn,"pp")],"BAT","P+");we("cg","black",1,[Mn("charge",rr,"gnd"),[-46,B+6,-60],[-42,B+4,-34],[-48,B+6,-12],Mn("bms",Bn,"pm")],"GND, beside BAT","P-");we("Lsb","red",1,[[-33,B+5,56],[-26,B+6,55],[-23,B+7,40],[-24,4,24],...Pc("D3")],"switch, second tab","D3",{board:1});we("Lpg","black",1,[Mn("bms",Bn,"pm"),[-50,B+7,-4],[-46,B+4,16],[-38,B+7,30],[-28,2,29],...Pc("B3",5)],"P-","B3",{board:1});we("Lip","red",1,[Mn("buck",sr,"ip"),[8,B+6,64],[-6,B+9,50],[-16,3,30],...Pc("D5")],"5V module IN+","D5",{board:1});we("Lim","black",1,[Mn("buck",sr,"im"),[8,B+5,48],[-4,B+7,38],[-16,2,29],...Pc("B5",5)],"5V module IN-","B5",{board:1});var no=Mn("buck",sr,"op"),[$i,,bs]=kg;we("Lop","red",0,[no,[42,B+5,70],[32,B+1.6,78],[4,B+1.6,78],[-16,B+1.6,68],[-28,B+1.4,42],[-42,B+1.4,22],[-47,B+1.4,-4],[-45,B+0.9,-16],[$i,B+1.1,bs],[$i,-5,bs]],"5V module OUT+","pin V5",{more:(t)=>G(t,mt(2.5,14,2.5,0.15),nt(7829388,0.5),$i,1.5,bs)});var ys=9,In=B+1.6,ti=92,i0=nt(4473935,0.5),zd=nt(14258778,0.35,0.8),s0=nt(7039872,0.55),Ji=(t,e,n,i,s)=>{let r=G(t,Yt(e,i-n,14),s,(n+i)/2,0,0);return r.rotation.z=Nt/2,r},r0=(t)=>{G(t,mt(14,2.5,2.5,0.15),i0,-32,0,0),G(t,mt(0.1,1.7,1.7),Qe,-39.02,0,0),G(t,mt(0.12,1,1),nt(328967,0.9),-39.04,0,0),G(t,mt(3.4,0.1,1.1),Qe,-30.5,1.24,0),Ji(t,0.62,-25,-5,nt(xs.red,0.45))},Ki=(t,e)=>{let n=new ge;return n.position.set(ys,In,ti),e(n),t.add(n),n},o0=[no,[42,B+5,68.5],[47,In+0.6,80],[40,In,91.4],[31,In,ti],[22,In,ti],[14,In,ti]];we("Lfree","red",1,o0,"5V module OUT+","the 5V plug",{more:(t)=>{t.children[2].scale.setScalar(0.01),Ki(t,(e)=>{r0(e),Ji(e,1.45,-8,8,s0)})}});we("PA","red",1,o0,"5V module OUT+","its free end",{more:(t)=>{t.children[2].scale.setScalar(0.01),Ki(t,(e)=>Ji(e,0.5,-4,5,zd))}});zt("pIns",(t)=>{Ki(t,(e)=>Ji(e,0.95,-4,5,nt(xs.red,0.45))),Ki(t,(e)=>Ji(e,0.62,-5,3,nt(xs.red,0.45)))});zt("pJ",(t)=>Ki(t,(e)=>{r0(e),Ji(e,0.34,-5,3,zd)}));zt("pOff",(t)=>Ki(t,(e)=>{Ji(e,0.62,3,12,nt(xs.red,0.45)),G(e,mt(8,2.5,2.5,0.15),i0,16,0,0),Ji(e,0.32,20,26,Qe)}));zt("pTw",(t)=>Ki(t,(e)=>{for(let n of[0,1])G(e,new En(new Tn(Array.from({length:40},(i,s)=>new N(-4.5+s*0.23,Math.sin(s*0.55+n*Nt)*0.5,Math.cos(s*0.55+n*Nt)*0.5))),90,0.3,8),zd)}));zt("pSol",(t)=>Ki(t,(e)=>{G(e,new sn(1.1,20,14),je).scale.set(4,0.95,0.95)}));zt("pSl",(t)=>Ki(t,(e)=>Ji(e,1.9,-8,8,s0)));zt("snip",(t)=>{let e=new ge;for(let n of[-1,1]){let i=new ge;G(i,mt(2,3,14,0.4),le,0,0,5),G(i,mt(4,5,34,1.6),nt(14688300,0.5),n*1.5,0,28),e.add(i)}e.scale.setScalar(0.6),t.add(e)});var Gd=-44,a0=54,ma=Gd-22.86,ga=a0-12.7;zt("espT",(t)=>{let e=ta();e.position.set(Gd,0,a0),t.add(e);let n=G(t,new ds(2.3,0.4,10,32),new cs({color:16762967}),ma,-5,ga);n.rotation.x=Nt/2,n.castShadow=!1});zt("ghost",(t)=>{let e=nt(16762967,0.4,0,{transparent:!0,opacity:0.7});G(t,mt(2.5,14,2.5,0.15),e,ma,-7,ga),G(t,Yt(0.62,5),e,ma,-16.5,ga)});var Ec=["holder","fuse","bms","switch","buck","charge"],pa=["mid","hp","fb","hm","ps","cb","cg"],Nd=["Lsb","Lpg","Lip","Lim"];zt("glass",(t)=>{let e=new ge;e.position.set(-88,B+7,28),e.rotation.z=Nt/2,G(e,Yt(2.4,14),nt(14676991,0.1,0,{transparent:!0,opacity:0.45}));for(let n of[-8,8])G(e,Yt(2.6,4),le,0,n,0);G(e,Yt(0.25,13,8),le),t.add(e)});var YS=(t,e)=>{let n=Vt(t,e,e+1),i=Vt(t,e+0.8,e+1.8);it.glass.visible=i<0.99,it.glass.children[0].position.x=-88+46*(1-n),it.fuse.children[0].children[0].position.x=11+58*(1-i)},fa=(t,e,n)=>t.children.forEach((i,s)=>{let r=Math.floor(s/3);i.position.y=(s%3?20.6:11.4)+44*(1-Vt(e,n+r*0.9,n+0.9+r*0.9))}),Ss=([t,e,n])=>[t,13-e,-n],io=(t)=>{t.rotation.x=Nt,t.position.y=13},Ac={holder:[-48,-74],bms:[30,-78],fuse:[16,-104],switch:[74,-70],buck:[62,-34]},Hd=(t,e,[n,i])=>{let s=it[e].children[0].clone();return s.position.x=n,s.position.z=i,s.name=e,t.add(s),s},Ud;zt("uset",(t)=>{io(t);for(let e in Ac){let n=Hd(t,e,Ac[e]);if(e=="switch")Ud=n}});zt("ucells",(t)=>{io(t),Hd(t,"cells",Ac.holder)});zt("upress",(t)=>{io(t);let e=it.press.clone();e.visible=!0,e.position.set(68.5,B+16,-70),t.add(e)});var Vd=(t)=>{Ud.children[2].rotation.z=t?0.27:-0.27,Ud.children.find((e)=>e.name=="lit").visible=!!t},Oe=(t,e,n,i,s)=>we(t,e,n,i.map(Ss),"","",s),Ic=(t,e=5)=>{let[n,i]=Sn(t);return[[kt(n),e,-Lt(i)-3],[kt(n),12.6,-Lt(i)],[kt(n),15.5,-Lt(i)]]};Oe("Umid","white",0,[[-87.8,B+10,-64],[-92,B+5,-56],[-80,B+2,-46],[-20,B+2,-46],[0,B+4,-62],[11.5,B+2,-78]]);Oe("Uhp","red",1,[[-9,B+8,-72],[-4,B+9,-80],[-12,B+6,-96],[-5,B+7,-104]]);Oe("Uhm","black",1,[[-9,B+8,-76],[0,B+7,-82],[11.5,B+2,-85.4]]);Oe("Ufb","red",1,[[6,B+9.4,-98],[4,B+12,-90],[4,B+12,-76],[11.5,B+2,-70.6]]);Oe("Ups","red",1,[[48.5,B+2,-73.6],[54,B+6,-72],[61,B+5,-70]]);Oe("Usb","red",1,[[87,B+5,-70],[94,B+4,-62],[84,B+2,-53],[50,B+2,-51],[10,B+2,-44],[-16,B+6,-34],...Ic("D3")],{board:1});Oe("Upg","black",1,[[48.5,B+2,-82.4],[55,B+8,-84],[54,B+8,-64],[20,B+6,-57],[-20,B+6,-42],...Ic("B3",4)],{board:1});Oe("Uip","red",1,[[52.7,B+2,-27.4],[44,B+5,-28],[20,B+4,-26],[-8,B+6,-20],...Ic("D5")],{board:1});Oe("Uim","black",1,[[52.7,B+2,-40.6],[44,B+4,-40],[14,B+3,-36],[-10,B+6,-29],...Ic("B5",4)],{board:1});Oe("Uplug","red",0,[[71.3,B+2,-27.4],[80,B+5,-26],[98,B+3,-20],[106,B+3,-8],[98,B+2.5,-4]],{more:(t)=>{G(t,mt(14,2.5,2.5,0.15),nt(3881798,0.5),91,13-B-2.5,4),G(t,mt(0.4,1,1),Qe,83.95,13-B-2.5,4)}});Oe("Uv5","red",0,[[71.3,B+2,-27.4],[84,B+4,-20],[84,B+2,14],[52,B+2,34],[0,B+3,38],[-34,B+14,34],[$i-1,21,26],[$i,23.5,-bs],[$i,18,-bs]],{more:(t)=>G(t,mt(2.5,14,2.5,0.15),nt(7829388,0.5),$i,1.5,bs)});var ZS=["Umid","Uhp","Uhm","Ufb","Ups","Usb","Upg","Uip","Uim"],Wd=["uset",...an(ZS)],Xd=[204,200,-42,8],qd={cap:[80,14,-13],good:[80,14,-26]},xa={pg:Ss([48.5,B+2.4,-82.4]),sb:Ss([88.6,B+5.4,-70]),plug:Ss([83.7,B+2.5,-4])},Yd=[["Batteries",-48,13-B-22,74],["Switch",74,13-B-20,84],["5V module",62,13-B,19]],Zd=5.2,Dc=(t)=>{fa(it.ucells.children[0],t,0.3),it.upress.visible=t>2.3&&t<3.9,it.upress.children[0].position.y=B+16+22*(1-Vt(t,2.3,3.1))+22*Vt(t,3.3,3.9),Vd(t>3.1)},l0=()=>Vd(!1),Lc=104,_a=[-16,-48,48,16],$d=["Front left","Front right","Rear left","Rear right"],c0=(t,e)=>zt(t,(n)=>{if(e)io(n);for(let i of _a)for(let s of[_c(),xc()])n.add(ia(s,Lc,B,e?-i:i,0))});c0("motL",0);c0("motU",1);_s.motors.forEach((t,e)=>{let n=e>>1,i=e&1,s=Sn(t.to)[1],r=kt(Sn(t.to)[0]),o=Lt(s),a=s>9?o+0.35:o-0.25;for(let l of[0,1]){let c=vc(na[i],Lc,B,l?-_a[n]:_a[n],0);if(l)c=Ss(c);let h=l?13-B-14:B+2,d=(c[2]+o)/2;we((l?"U":"L")+t.id,t.col,1,[c,[c[0]-8,c[1]+(l?-0.8:0.8),c[2]],[64,h,d+(c[2]-o)*0.22],[50,l?1:B+3,o+(c[2]-o)*0.16],[Pi/2+5,-3.4,o*1.04],[Pi/2-1.7,-2.9,a],[r,-2.8,o]],$d[n]+" motor",t.to,{board:1,more:(u)=>{u.children[1].scale.set(1,0.7,0.8),n0(u,[Pi/2-1.9,-2.5,a],1.5).scale.set(1.15,0.7,0.8)}})}});var $S=$d.map((t,e)=>[t,Lc+8,26,_a[e]]),JS=$d.map((t,e)=>[t,Lc+8,-13,_a[e]]),Yg=_s.motors.map((t)=>({...t,id:"U"+t.id})),KS=_s.motors.map((t)=>"L"+t.id),ce=B+2.9,va=[["w1",-46,16777215],["w2",-30,16777215],["yl",-10,16757760],["yr",8,16757760],["r1",30,16722474],["r2",46,16722474]],jS=[..."ARBHG"];for(let[t,e,n]of va){aa("c"+t,-e,ce,n);for(let i of jS)it["c"+t+i].rotation.y=Nt}aa("cbat",62,ce,16722474);var h0=(t)=>[-t[0],t[1],-t[2]],ya=Object.fromEntries(va.map((t)=>[t[0],t[1]])),Ms=(t)=>h0(ra(-ya[t],ce)),ui=(t)=>h0(oa(-ya[t],ce)),Rc=ce+3.4,ba=(t)=>{let[e,n]=Sn(t),i=kt(e),s=Lt(n);return[[i,2,s-13],[i,6,s-3],[i,0.4,s],[i,-2.4,s],[i,-2.8,Lt(n-1)]]},Nc=(t,e)=>[t,[t[0]+(e[0]-t[0])*0.2,Rc,t[2]-2],[t[0]+(e[0]-t[0])*0.8,Rc,e[2]-2],e],u0=Mn("buck",sr,"om"),d0=[no[0],no[1],62.1];we("Lws2","white",0,Nc(ui("w1"),ui("w2")),"short leg, white 1","short leg, white 2");we("Lws","white",0,[ui("w2"),[ui("w2")[0]+1.5,ce+1,-47],[-31,B+6,-38],...ba("R1")],"short legs of the white lights","R1",{board:1});we("Lwr","red",0,[Ms("w1"),[-41,ce+1,-34],[-31,ce+1,-34],Ms("w2")],"resistor, white 1","resistor, white 2");we("Lw5","red",0,[Ms("w2"),[-22,B+1.6,-33],[0,B+1.4,-33],[40,B+1.4,-32],[49,B+1.4,-20],[50,B+1.4,24],[47,B+3,52],d0],"resistors of the white lights","OUT+");we("Lg3","black",0,Nc(ui("r2"),ui("r1")),"short leg, red 2","short leg, red 1");we("Lg2","black",0,Nc(ui("r1"),ui("yr")),"short leg, red 1","short leg, right yellow");we("Lg1","black",0,Nc(ui("yr"),ui("yl")),"short leg, right yellow","short leg, left yellow");we("Llg","black",0,[ui("yl"),[-15,ce+1,-48],[-21,B+5,-41],...ba("R2")],"short legs of red and yellow","R2",{board:1});we("Lol","orange",0,[Ms("yl"),[-11,B+4,-35],...ba("R3")],"left yellow, resistor","R3",{board:1});we("Lor","blue",0,[Ms("yr"),[2,B+4,-35],[-10,B+7,-33],...ba("R4")],"right yellow, resistor","R4",{board:1});we("Lrr","yellow",0,[Ms("r2"),[47,ce+1,-34],[35,ce+1,-34],Ms("r1")],"resistor, red 2","resistor, red 1");we("Lrs","yellow",0,[Ms("r1"),[26,B+4,-34],[4,B+5,-31],[-9,B+9,-29],...ba("R5")],"resistors of the red lights","R5",{board:1});we("Lb1","red",0,[ra(62,ce),[56,ce+1,34],[48,ce+2,42],[43,ce+1,56],d0],"battery light, resistor","OUT+");we("Lb2","black",0,[oa(62,ce),[62,ce+1.4,50],[50,ce-0.6,48],u0],"battery light, short leg","OUT-");var Pd=["Lwr","Lw5","Lws2","Lws","Lol","Lor","Lrr","Lrs","Lg3","Lg2","Lg1","Llg","Lb1","Lb2"],Zg=[...va.map((t)=>t[0]),"bat"].flatMap((t)=>[..."ARBH"].map((e)=>"c"+t+e)),$g=[["2 white",-38],["2 yellow",-1],["2 red",38]].map(([t,e])=>[t,e,B+4,-92]),f0=[];for(let[t,e,n]of[...va,["bat",92,16722474]]){aa("v"+t,e,ce,n);for(let i of"ARBHG")io(it["v"+t+i]),f0.push("v"+t+i)}zt("ubuck",(t)=>{io(t),Hd(t,"buck",Ac.buck)});var Di=(t)=>ra(t=="bat"?92:ya[t],ce),ei=(t)=>oa(t=="bat"?92:ya[t],ce),Uc=(t,e)=>[t,[t[0]+(e[0]-t[0])*0.2,Rc,t[2]+2],[t[0]+(e[0]-t[0])*0.8,Rc,e[2]+2],e],Sa=(t)=>{let[e,n]=Sn(t),i=kt(e),s=-Lt(n),r=-Lt(n-1);return[[i,1,s+9],[i,7,s+2],[i,12.6,s],[i,15.6,s-0.2],[i,16.1,s-1.3],[i,15.6,r]]},p0=[71.3,B+2,-27.4],QS=[71.3,B+2,-40.6];Oe("Vws2","white",0,Uc(ei("w1"),ei("w2")));Oe("Vws","white",0,[ei("w2"),[-28.6,ce+1,45],...Sa("R1")],{board:1});Oe("Vwr","red",0,[Di("w1"),[-46,ce+1,34],[-36,ce+1,34],Di("w2")]);Oe("Vw5","red",0,[Di("w2"),[-28,B+1.6,33],[0,B+1.4,32],[56,B+1.4,32],[78,B+1.6,20],[81,B+3,-14],p0]);Oe("Vg3","black",0,Uc(ei("r2"),ei("r1")));Oe("Vg2","black",0,Uc(ei("r1"),ei("yr")));Oe("Vg1","black",0,Uc(ei("yr"),ei("yl")));Oe("Vlg","black",0,[ei("yl"),[-15,ce+5,47],[-23,B+7,37],...Sa("R2")],{board:1});Oe("Vol","orange",0,[Di("yl"),[-17,B+4,34],...Sa("R3")],{board:1});Oe("Vor","blue",0,[Di("yr"),[-1,B+4,34],[-13,B+7,32],...Sa("R4")],{board:1});Oe("Vrr","yellow",0,[Di("r2"),[41,ce+1,34],[29,ce+1,34],Di("r1")]);Oe("Vrs","yellow",0,[Di("r1"),[22,B+4,34],[0,B+6,30],[-12,B+9,29],...Sa("R5")],{board:1});Oe("Vb1","red",0,[Di("bat"),[89,ce+1,26],[84,ce+1,-8],p0]);Oe("Vb2","black",0,[ei("bat"),[99,ce+1,44],[101,ce+1,-10],[90,ce+1,-38],QS]);var Od=["Vws2","Vws","Vwr","Vw5","Vg3","Vg2","Vg1","Vlg","Vol","Vor","Vrr","Vrs","Vb1","Vb2"],tM={P:nt(16758333,0.4,0,{emissive:16751135,emissiveIntensity:0.45}),G:nt(10982655,0.4,0,{emissive:8151807,emissiveIntensity:0.45})},eM=Object.fromEntries(Od.map((t)=>[t,it["w_"+t].children[0].material]));for(let[t,e]of[["dotP",16773296],["dotG",15130367]])zt(t,(n)=>{for(let i=0;i<10;i++){let s=G(n,new sn(1.35,18,12),new cs({color:e,transparent:!0,depthTest:!1}));s.renderOrder=10,s.castShadow=s.receiveShadow=!1}});var Fd=[16777215,16777215,16722474,16722474,16757760,16757760,16722474],lr=(t)=>-45+t*15;Fd.forEach((t,e)=>aa("p"+e,lr(e),ce,t));var Jg=2.6,wc=()=>{it.iron2.visible=!1},Tc=(t,e)=>{let n=24*(1-Vt(e,0,0.28))+24*Vt(e,0.78,1),i=it.iron2.children[0];if(it.iron2.visible=e>0&&e<1,!it.iron2.visible)return!1;return i.position.set(t[0]+n*0.5,t[1]+0.6+n,t[2]+n*0.3),js(i,-0.5,-1,-0.3),!0},jr=(t,{t0:e=0,cap:n=[-110,B,70],also:i,also0:s,step:r=Jg,title:o}={})=>({play:{d:e+t.length*r+0.5,f:(a)=>{let l=!1;if(s?.(a),t.forEach((c,h)=>{let d=e+h*r,u=r/Jg,m=it["w_"+c],[x,S,p]=m.children,g=Ii[c].board?p:S,w=Ii[c].board?S:p,T=x.geometry.index.count;m.visible=a>d,x.geometry.setDrawRange(0,Math.floor(T*Vt(a,d+0.4*u,d+1.5*u)/60)*60),g.visible=a>d+0.4*u,w.visible=a>d+1.9*u;for(let[M,C,A]of[[g,d],[w,d+1.6*u,Ii[c].board]])if(!A&&a>C&&a<C+0.9*u)l=Tc(M.position.toArray(),(a-C)/(0.9*u))||l}),!l)wc();i?.(a)}},say:(a)=>{if(a<e)return o?[[o,...n]]:[];let l=Math.min(t.length-1,Math.floor((a-e)/r)),c=Ii[t[l]];return a>=e+t.length*r+0.3?[]:[[`${t.length>1?`${l+1} of ${t.length}: `:""}${c.from} to ${c.to}`,...n]]}}),ws=(t,e,n,i=16)=>[t,e,i,n],Zi=ws("Battery holder",-150,-36,B+8),ca=ws("Fuse, 5A",-92,54,B),ha=ws("Blue board",-72,11,B),ar=ws("Switch",-46,72,0),yc=ws("Charging board",-76,-40,B),ua=ws("5V module",26,79,B),Kg=(t,e)=>()=>[{p:t[0],w:t[1],q:t[2],c:t[3]},{p:e[0],w:e[1],q:e[2]}];zt("pulse",(t)=>{for(let[e,n,i]of[[8,16758062,0.4],[3.6,16773304,1]]){let s=G(t,new sn(e,24,16),new cs({color:n,transparent:!0,opacity:i,depthTest:!1}));s.renderOrder=9+i,s.castShadow=s.receiveShadow=!1}});var Id=[["hp",0,"1. Out of the batteries, on the red wire"],["fb",0,"2. Through the 5A fuse"],["ps",0,"3. Through the blue protection board"],["Lsb",0,"4. Through the switch, to row D of your board"],["Lip",1,"5. From row D to the 5V module"],["Lop",0,"6. As 5 volts to the ESP32"]],Qr=1.9,vs=3.4;zt("cap2",(t)=>{let e=ea();e.rotation.x=-Nt/2,e.position.set(66,B+4.2,70),t.add(e)});var jg=(t)=>[...t,...Ec,"cells",...an([...pa,...Nd])],nM=[["holder","cells"],["fuse"],["bms"],["switch"],["charge"],["buck"]],iM=[350,190,-2,-26],Oc={gold:[-115.4,B+12,-46],spring:[-118,B+14,-26],mid:[-190.4,B+11,-26]},y2=[-58.1,B+5.5,56],sM=[-33.9,B+5.5,56],cr=(t)=>kd("bms",Bn,t),rM=(t,e)=>(n)=>{let[i,,s,,]=t[Math.max(0,Math.min(t.length-1,Math.floor((n-e)/On)))];return[{p:i[0],w:26,q:"Red tip: "+i[1],c:"rd"},{p:s[0],w:26,q:"Black tip: "+s[1]}]},bc=(t,e,n={})=>({hide:1,on:[...e,"dmm"],far:1,view:[206,182,-12,-112],lab:[],zoom:rM(t,n.lead||yn),...Xi(t.map((i)=>[i[0][0],i[2][0],i[4],i[5],an(i[6]||[]),i[7],i[8]]),{plain:1,cap:[-66,B,-80],good:[-66,B,-92],...n})}),oM=[Oc.gold,"gold contact"],aM=[Oc.spring,"spring"],lM=[Oc.mid,"gold contact, other end"],Ue=Object.fromEntries(Object.keys(Bn).map((t)=>[t,[cr(t),Bn[t][0]]]));var Cc=[sM,"second tab"],Bd=[kd("charge",rr,"bat"),"BAT"],cM=[kd("charge",rr,"gnd"),"GND"],to="00.0 to 03.0",Sc="only a 1, or above 50",eo=[[oM,"holder, end with the red wire",Ue.bp,"blue board","00.6",!0,["hp","fb"],"Holder plus to B+, through the fuse",to],[aM,"holder, same end",Ue.bm,"blue board","00.4",!0,["hm"],"Holder minus to B-",to],[lM,"holder, outside, at the end without wires",Ue.mid,"blue board","00.5",!0,["mid"],"White wire to BM",to],[Ue.pp,"blue board",Cc,"switch, the tab for the cable to D3","00.5",!0,["ps"],"P+ through the switch, I pressed",to],[Ue.pp,"blue board",Cc,"switch, the tab for the cable to D3","1",!1,[],"The same, O pressed","only a 1"],[Bd,"charging board",Ue.pp,"blue board","00.4",!0,["cb"],"BAT to P+",to],[cM,"charging board, beside BAT",Ue.pm,"blue board","00.4",!0,["cg"],"GND to P-",to],[Ue.bp,"blue board",Ue.bm,"blue board","1",!1,[],"B+ and B-, not connected",Sc],[Ue.mid,"blue board",Ue.bm,"blue board","1",!1,[],"BM and B-, not connected",Sc],[Ue.bp,"blue board",Ue.mid,"blue board","1",!1,[],"B+ and BM, not connected",Sc],[Ue.pp,"blue board",Ue.pm,"blue board","1",!1,[],"P+ and P-, not connected",Sc]],Qg="3.0 to 4.2 V",Dd="6.4 to 8.4 V",da=[[Ue.mid,"blue board",Ue.bm,"blue board","3.80",!0,[],"Battery 1: BM and B-",Qg],[Ue.bp,"blue board",Ue.mid,"blue board","3.80",!0,[],"Battery 2: B+ and BM",Qg],[Ue.bp,"blue board",Ue.bm,"blue board","7.60",!0,[],"Both together: B+ and B-",Dd],[Ue.pp,"blue board",Ue.pm,"blue board","7.60",!0,[],"After the blue board: P+ and P-",Dd],[Cc,"switch, the tab for the cable to D3",Ue.pm,"blue board","7.60",!0,[],"After the switch, I pressed",Dd],[Cc,"switch, the tab for the cable to D3",Ue.pm,"blue board","0.00",!0,[],"After the switch, O pressed","close to 0"]],Mc=[...Ec.filter((t)=>t!="buck"),...an(pa)],t0=3.4,Ld=(t,e)=>Math.floor((t-e)/On),e0=(t)=>`<b>Batteries out</b>, then test this wire again. ${t} Is the wire good? Then a battery does not touch its contacts: push it down and turn it a little.<a class="fx" href="battery/#check-alone-1">Show me: test one battery alone</a>`,hM=(t,e)=>[[t,"g","ok"],["A minus in front","r","bad","First check your tips: red on the first name, black on the second. Are they right? Then a battery is the wrong way around. Take <b>both batteries out</b> now. The flat end goes to the spring."],["Something else","r","bad",e]];kn(!1);Vd(!1);var m0=Object.keys(Ii).map((t)=>"w_"+t);function g0({b10:t,grow:e}){let n={};n.all={on:[...jg(t),"esp","drv","w_Lop","motL",...an(KS),...Zg,...an(Pd),"pulse"],far:1,view:iM,get lab(){return innerWidth<901?[["Batteries",-160,B+20,-70],["Fuse",-100,B,54],ar,ua,["Lights",0,B+4,-98],["Motors",112,B+30,-80]]:[Zi,ca,ha,ar,yc,ua,ws("Your board",16,34,0),...$S,...$g,["Battery light",62,B+4,84]]},play:{d:vs+Id.length*Qr+0.4,f:(_)=>{nM.forEach((P,L)=>P.forEach((k)=>mn(it[k],46*(1-Vt(_,L*0.35,L*0.35+0.8)))));let R=Math.floor((_-vs)/Qr),I=Vt(_-vs-R*Qr,0.1,Qr-0.15),U=Id[R];if(it.pulse.visible=!!U&&_>vs,U){let P=Ii[U[0]].c.getPointAt(U[1]?1-I:I);it.pulse.position.set(P.x,P.y+1.4,P.z)}kn(_>vs+2.6*Qr)}},say:(_)=>{let R=Id[Math.floor((_-vs)/Qr)];return[[R&&_>vs?R[2]:_<vs?"All parts of your car":"This is the way of the power",-40,B,96]]}},n.holder={on:["holder","bms","w_mid","iron2"],far:1,view:[176,134,-26,-124],lab:[Zi,ha],zoom:Kg([Oc.mid,34,"Gold contact"],[cr("mid"),20,"BM"]),...jr(["mid"],{step:4,cap:[-168,B,24]})},n.fuse={on:["holder","bms","fuse","glass",...an(["mid","hp","fb"]),"iron2"],far:1,view:[176,146,-16,-118],lab:[Zi,ha],zoom:(_)=>_<2.8?[{p:[-82,B+7,28],w:74,q:"The glass fuse goes in, then the cap"}]:[{p:[-112,B+7,28],w:26,q:"End tab"},{p:[-102,B+9,34],w:26,q:"Side tab"}],...jr(["hp","fb"],{t0:2.8,title:"5A fuse in, cap on, turn it closed",cap:[-168,B,24],also0:(_)=>YS(_,0.4)})},n.bms={on:["holder","bms","fuse",...an(["mid","hp","fb","hm"]),"iron2"],far:1,view:[176,146,-16,-118],lab:[Zi,ca],zoom:(_)=>[{p:[cr("mid")[0]+6,cr("mid")[1],cr("mid")[2]+1],w:50,q:"B- black, BM white, B+ red"}],...jr(["hm"],{step:4,cap:[-168,B,24]})},n.switch={on:["holder","cells","bms","fuse","switch","press",...an(["mid","hp","fb","hm","ps"]),"iron2"].filter((_)=>_!="cells"),far:1,view:[184,164,-8,-106],lab:[Zi,ca,ha,ar],zoom:()=>[{p:[-46,B+12,56],w:44,q:"I = ON, O = OFF"}],...jr(["ps"],{step:3,cap:[-168,B,24],also:(_)=>{if(la(_,3.4,4.2),_>5.2)la(_,5.4,6.2,1);kn(_>4.2&&_<6.2)}})},n.switch.play.d=7.2;let i=n.switch.say;n.switch.say=(_)=>_<3.2?i(_):[[_<5.3?"Press I: ON":"Press O: OFF. Leave it like this",-168,B,24]],n.charge={on:["holder","bms","fuse","switch","charge",...an(pa),"iron2"],far:1,view:[184,172,-14,-106],lab:[Zi,ca,ar,yc],zoom:Kg([[Bd[0][0]-2,Bd[0][1],-56],26,"End without USB"],[[cr("pp")[0]-2,cr("pp")[1],-6],26,"P- and P+"]),...jr(["cb","cg"],{cap:[-168,B,24]})},n.charge.play.f=((_)=>(R)=>{kn(!1),_(R)})(n.charge.play.f);let s={before:(_)=>kn(Ld(_,yn)==3)},r={to:Wi,from:gs,lead:t0,before:(_)=>{fa(it.cells.children[0],_,0.8),kn(Ld(_,t0)==4)}};n.testOhm={...bc([eo[0],eo[1],eo[3],eo[7]],Mc,{before:(_)=>kn(Ld(_,yn)==2)}),hide:0},n.testVolt={...bc([da[0],da[2],da[3]],[...Mc,"cells"],{...r,before:(_)=>{fa(it.cells.children[0],_,0.8),kn(!1)}}),hide:0},n.cables={on:[...t,...Ec,...an([...pa,...Nd]),"iron"],far:1,view:[262,196,-14,-74],lab:[Zi,ca,ha,yc,ws("Switch",-46,74,0),ua],zoom:()=>[{p:[-21.6,0,17],w:30,q:"Red in row D, black in row B",marks:[["D3",-1,kt(3),0,Lt(4)],["B3",-1,kt(3),0,Lt(2)],["D5",1,kt(5),0,Lt(4)],["B5",1,kt(5),0,Lt(2)]]}],...e(_s.power.map((_)=>({..._,id:"L"+_.id})),2.8,[-60,B,92])};let o=[[3,"1. Cut a jumper wire. Keep the half with the hole"],[5.4,"2. Take off 5 mm of plastic at both ends"],[7.6,"3. Push heat shrink on the red cable first"],[9.8,"4. Twist the 2 metal ends together"],[12,"5. Solder them"],[14.4,"6. Heat shrink over the joint, then warm it"],[99,"7. Later, in step 33: from below, on pin V5"]];n.cables.play.f=((_)=>(R)=>{kn(!1),_(R)})(n.cables.play.f),n.plug={on:[...t,"buck",...an(["Lip","Lim","PA"]),"pIns","pJ","pOff","pTw","pSol","pSl","snip","espT","ghost","iron2"],far:1,view:[176,186,40,-22],lab:[["5V module",24,B,78],["OUT+",53,B+2,62],["OUT- stays empty",60,B+2,50],["ESP32, still out of the board",Gd,B,76]],say:(_)=>[[o.find((R)=>_<R[0])[1],-12,B,108]],zoom:(_)=>_<3?[{p:[-24,In,ti],w:76,q:"Socket with a hole: keep. Pin: not needed"}]:_<5.4?[{p:[-4,In,ti],w:52,q:"5 mm of bare metal on both"}]:_<7.6?[{p:[20,In,ti],w:46,q:"Heat shrink goes on first"}]:_<12?[{p:[ys,In,ti],w:32,q:_<9.8?"Twist them":"Solder them"}]:_<14.4?[{p:[14,In,ti],w:42,q:"No bare metal may be visible"}]:[{p:[ma+7,9,ga+2],w:46,q:"First pin at the USB end",dir:[-0.9,0.3,-0.8],marks:[["V5",-0.4,ma,17,ga]]}],play:{d:18.5,f:(_)=>{let R=(q)=>it[q].children[0],I=ys-30*(1-Vt(_,7.8,9.2));R("pJ").position.x=I;let U=it.snip.children[0],P=0.24*(1-Vt(_,1.5,1.7));it.snip.visible=_>0.4&&_<2.3,U.position.set(ys-27,In,ti+3+34*(1-Vt(_,0.5,1.3))+34*Vt(_,1.8,2.3)),U.children[0].rotation.y=-P,U.children[1].rotation.y=P,it.pOff.visible=_<3,R("pOff").position.set(ys-30+10*Vt(_,1.7,2.8),In,ti+12*Vt(_,1.7,2.8));let L=Vt(_,3.4,4.8),[k,J]=it.pIns.children;it.pIns.visible=_<4.8,k.position.x=ys-9*L,J.position.x=ys-30+9*L,it.pSl.visible=_>5.5;let z=R("pSl");z.position.x=_<12?-2+28*Vt(_,5.7,7.2):26-17*Vt(_,12.1,13.2);let tt=1-0.24*Vt(_,13.4,14.2);if(z.scale.set(1,tt,tt),it.pTw.visible=_>9.1,it.pSol.visible=_>11,!(_>9.9&&_<11.8&&Tc([ys,In+0.8,ti],(_-9.9)/1.9)))wc();let H=Vt(_,14.5,15.7);mn(it.espT,21*H),it.ghost.visible=_>15.5,mn(it.ghost,21-24*(1-Vt(_,15.7,17.2)))}}},n.motor={on:["mbig","mbcap","mbred","mbblk","mbdot","mbglue","iron2"],far:1,view:[104,80,2],lab:[],say:(_)=>{let[R,I]=Kr,U=[["Tab 1, left",R[0]-13,R[1],R[2]-1],["Tab 2, right",I[0]+13,I[1],I[2]-1]],P=_<1.4?"Logo side up, black end to you":_<3?"1. Capacitor 104 on the clear strap":_<4.6?"2. Red wire in tab 1":_<6.2?"3. Black wire in tab 2":_<9.6?"4. Solder both tabs, 2 seconds each":"5. Hot glue on both tabs";return[...U,[P,0,B,32]]},play:{d:11,f:(_)=>{it.mbcap.visible=_>1.4,mn(it.mbcap,26*(1-Vt(_,1.5,2.6))),[["mbred",3],["mbblk",4.6]].forEach(([I,U])=>{let[P,L]=it[I].children,k=P.geometry.index.count;it[I].visible=_>U,P.geometry.setDrawRange(0,Math.floor(k*Vt(_,U,U+1.2)/72)*72),L.visible=_>U+0.1});let R=!1;if(Kr.forEach((I,U)=>{let P=6.3+U*1.6;if(it.mbdot.children[U].visible=_>P+0.8,_>P&&_<P+1.5)R=Tc(I,(_-P)/1.5)}),!R)wc();it.mbglue.visible=_>9.7}}},n.motors={on:[...t,"motU",...Yg.map((_)=>"w_"+_.id),"iron"],flip:1,far:1,view:[184,142,0,52],lab:JS,...e(Yg,2,[6,-4,40])},n.lamp={on:[...Fd.flatMap((_,R)=>[..."ARBH"].map((I)=>"p"+R+I)),"iron2"],far:1,view:[124,70,58],lab:[["2 white",lr(0.5),B,84],["2 red",lr(2.5),B,84],["2 yellow",lr(4.5),B,84],["Battery light",lr(6),B,84]],say:(_)=>{let R=Math.floor((_-0.8)/1.3);return[[_<0.8?"7 lights, long leg on the left":R<7?`Light ${R+1}: 330 ohm on the long leg`:"Heat shrink over every bare leg",0,B,28]]},zoom:(_)=>{let R=Math.max(0,Math.min(6,Math.floor((_-0.8)/1.3)));return[{p:sa(lr(R),ce),w:24,q:"Long leg and resistor"}]},play:{d:12,f:(_)=>{let R=!1;if(Fd.forEach((I,U)=>{let P=_-0.8-U*1.3,L=(J)=>it["p"+U+J];if(L("R").visible=P>0,L("R").position.z=-24*(1-Vt(P,0,0.5)),L("B").visible=P>0.9,P>0.5&&P<1.3)R=Tc(sa(lr(U),ce),(P-0.5)/0.8)||R;let k=Vt(_,10.1+U*0.08,11+U*0.08);L("H").visible=k>0.01,L("H").position.z=-14*(1-k)}),!R)wc()}}};let a=(_,R,I)=>{let U=[..._,...R.flatMap((L)=>{let k=L[0]=="-",J=Ii[k?L.slice(1):L].c.getSpacedPoints(50);return k?J.reverse():J}),...I],P=new Oo;return U.reduce((L,k)=>L.distanceTo(k)>0.05?(P.add(new Uo(L,k)),k):L),P},l=(_)=>_=="bat"?92:ya[_],c=(_)=>[Di(_),[l(_)-3,ce,58],[l(_)-1.3,ce,68.4],[l(_),ce,74]].map((R)=>ir(Ss(R))),h=(_)=>[[l(_),ce,74],[l(_)+1.3,ce,68.4],[l(_)+3,ce,62],ei(_)].map((R)=>ir(Ss(R))),d=-61,u=[{k:"white",n:"2 white lights",x:-38,from:["OUT+",98,8,31],to:["R1 = pin 13",d,-4,-24],L:{w2:[["-Vw5"],["Vws"]],w1:[["-Vw5","-Vwr"],["Vws2","Vws"]]},z:[0,1]},{k:"yl",n:"Left yellow light",x:-10,from:["R3 = pin 12",d,-4,-18],to:["R2 = GND",d,-4,-29],L:{yl:[["-Vol"],["Vlg"]]},z:[3,2]},{k:"yr",n:"Right yellow light",x:8,from:["R4 = pin 14",d,-4,-18],to:["R2 = GND",d,-4,-29],L:{yr:[["-Vor"],["Vg1","Vlg"]]},z:[4,2]},{k:"red",n:"2 red lights",x:38,from:["R5 = pin 27",d,-4,-18],to:["R2 = GND",d,-4,-29],L:{r1:[["-Vrs"],["Vg2","Vg1","Vlg"]],r2:[["-Vrs","-Vrr"],["Vg3","Vg2","Vg1","Vlg"]]},z:[5,2]},{k:"bat",n:"Battery light",x:92,from:["OUT+",98,8,31],to:["OUT-",86,8,47],L:{bat:[["-Vb1"],["Vb2"]]},z:[0,0]}];for(let _ of u)_.P=[...new Set(Object.values(_.L).flatMap((R)=>R[0]))].map((R)=>R.slice(1)),_.G=[...new Set(Object.values(_.L).flatMap((R)=>R[1]))],_.W=Object.entries(_.L).map(([R,[I,U]])=>[a([],I,c(R)),a(h(R),U,[])]);let m=4.8,x=[...va.map((_)=>_[0]),"bat"],S=t.filter((_)=>!/^w_[frnv]\d/.test(_)),p=(_)=>({p:[kt(3),-3,Lt(18)+1],w:26,q:`Hole R${_}, soldered to leg Q${_}`,marks:[["R"+_,0,kt(_),-3,Lt(18)-3]]}),g=(_)=>({p:Ss([62,B+2,-34]),w:46,q:_}),w=(_,R)=>{let I=(U)=>{let P=Math.min(_.length-1,Math.floor(U/m));return R&&U>_.length*m?[null,0]:[_[P],U-P*m]};return{hide:1,on:[...S,"ubuck",...an(["Uip","Uim",...Od]),...f0,"dotP","dotG"],flip:1,far:1,view:[176,202,22,26],lab:[],zoom:(U)=>{let[P,L]=I(U);if(!P)return[];let k=P.z[L<2.2?0:1];return[k?p(k):g(L<2.2?"Power starts at OUT+":"GND ends at OUT-")]},say:(U)=>{let[P,L]=I(U);if(!P)return[["Power: OUT+, R3, R4, R5",40,8,58,"pwr"],["GND: R1, R2, OUT-",40,8,48,"gnd"],["All 7 lights have power and GND",26,20,-96]];return[["START: "+P.from[0],...P.from.slice(1),"pwr"],["END: "+P.to[0],...P.to.slice(1),"gnd"],[P.n,P.x,18,-85],L<2?[`Power goes from ${P.from[0].split(" ")[0]} ${Object.keys(P.L).length>1?"to both lights":"to the light"}`,26,20,-97,"pwr"]:L<2.5?[Object.keys(P.L).length>1?"Both lights are on":"The light is on",26,20,-97]:[`GND goes back to ${P.to[0].split(" ")[0]}`,26,20,-97,"gnd"]]},play:{d:_.length*m+(R?3:0),f:(U)=>{let[P,L]=I(U);for(let k of Od){let J=it["w_"+k],z=P?P.P.includes(k)?"P":P.G.includes(k)?"G":"":"all";J.visible=!!z,J.children[0].material=tM[z]||eM[k]}it.w_Uip.visible=it.w_Uim.visible=!P;for(let k of x)it["v"+k+"G"].visible=P?k in P.L&&L>2:!0;for(let[k,J,z]of[["dotP",0,0.1],["dotG",1,2.4]])it[k].children.forEach((tt,H)=>{let q=P?.W[H%(P.W.length||1)],yt=(L-z)/1.75*1.32-Math.floor(H/(P?.W.length||1))*0.08;if(tt.visible=!!q&&Math.floor(H/P.W.length)<5&&yt>0&&yt<1,tt.visible){let _t=q[J].getPointAt(yt);tt.position.set(_t.x,_t.y-0.8,_t.z)}})}}}};n.back=w(u,!0),n.backs=Object.fromEntries(u.map((_)=>["b"+_.k,w([_])])),n.lamps={on:[...t,"buck",...an(["Lip","Lim"]),...Zg,...an(Pd),"iron2"],far:1,view:[152,218,-22,8],lab:[...$g,["Battery light",62,B+4,84],["5V module",-14,B,67]],zoom:(_)=>_<19.200000000000003?[{p:[kt(3),6,Lt(18)-2],w:34,q:"Row R, holes 1 to 5",dir:[0,0.8,-0.6],marks:[["1",0,kt(1),1,Lt(18)-4.5],["5",0,kt(5),1,Lt(18)-4.5]]}]:[{p:[30,B+2,60],w:46,q:"OUT+ red, OUT- black",marks:[["OUT+",0.5,...no],["OUT-",0.5,...u0]]}],...jr(Pd,{step:1.6,cap:[-28,B,48]})},n.full={on:[...jg(t),"esp","drv","w_Lop","w_Lfree","press"],far:1,view:[262,196,-14,-74],lab:[Zi,ar,ua],zoom:(_)=>_<3?[{p:[$i+3,4,bs+3],w:52,q:"From below, on pin V5",dir:[-1,0.28,-0.75],marks:[["V5",-0.5,$i,9,bs]]}]:[{p:[kt(21),8,Lt(9.5)],w:60,q:"PWMA side to the ESP32"}],say:(_)=>[[_<1.6?"1. The ESP32, 3V3 in Q15":_<3?"2. The 5V plug on pin V5":_<5.6?"3. The 2 drivers":_<7.8?"4. Batteries in":"5. Press I",-20,B,84]],play:{d:9.6,f:(_)=>{it.esp.position.y=26*(1-Vt(_,0.2,1.5));let R=Vt(_,1.7,2.6),I=it.w_Lop.children;it.w_Lfree.visible=_<1.7,it.w_Lop.visible=_>1.7,I[3].position.y=1.5-9*(1-R),it.drv.children.forEach((U,P)=>{let L=3.1+P*1.2;U.visible=_>L,mn(U,12.5+24*(1-Vt(_,L,L+1.1)))}),it.cells.visible=_>5.6,fa(it.cells.children[0],_,5.7),la(_,7.8,8.6),kn(_>8.6)}}};let T=[["Lsb",0,"Battery power goes to row D"],[0,"cap","Motors pull hard: this capacitor helps"],["Lip",1,"The 5V module makes 5 volts"],["Lop",0,"Now 5 volts skip the board"],[0,"cap2","No 5V row, so this one is a spare"]],M=2.6;n.one={hide:1,on:[...t,"esp","switch","buck",...an([...Nd,"Lop"]),"cap2","pulse"].filter((_)=>_!="w_Lpg"),far:1,view:[170,176,4,6],lab:[ar,ua,["Spare",66,B,84]],zoom:(_)=>_<2*M?[{p:[kt(10),8,Lt(3)],w:34,q:"Stays: battery row, D10 and B10"}]:_<4*M?[{p:[30,B+2,60],w:46,q:"5 volts leave here",marks:[["OUT+",0.5,...no]]}]:[{p:[66,B+4,66],w:44,q:"Old board: it sat on the 5V row"}],say:(_)=>[[T[Math.min(4,Math.floor(_/M))].at(-1),2,B,40]],play:{d:5*M,f:(_)=>{kn(!0);let R=Math.min(4,Math.floor(_/M)),I=Vt(_-R*M,0.15,M-0.5),U=T[R],P=_-R*M;for(let L of["cap","cap2"])mn(it[L],U[1]==L&&P<1.8?Math.abs(Math.sin(P/0.6*Nt))*7:0);if(it.pulse.visible=!!U[0],U[0]){let L=Ii[U[0]].c.getPointAt(U[1]?1-I:I);it.pulse.position.set(L.x,L.y+1.4,L.z)}}}},n.load={on:[...Ec.filter((_)=>_!="buck"),"cells",...an(pa),"plug","chled","press"],far:1,view:[200,184,-16,-112],lab:[Zi,yc,ar],zoom:()=>[{p:[-92,B+3,-56],w:46,q:"USB-C of the charging board"}],say:(_)=>[[_<1.8?"1. Switch on O = OFF":_<4?"2. Charger in the charging board":"The red light: it charges",-168,B,24]],play:{d:5.4,f:(_)=>{fa(it.cells.children[0],9,0),la(_,0.3,1.2,1),kn(_<1.2);let R=Vt(_,2,3.4),I=it.plug.children[0];it.plug.visible=_>1.9,I.position.set(-97-26*(1-R),B+3.2+10*(1-R),-56),it.chled.visible=_>3.6}}};let C=["The <b>fuse</b> first: is a 5A fuse inside, and is the cap turned closed? Take the fuse out and measure it alone: 00.0 to 03.0 is good, only a 1 means it is blown. Fuse good? Then heat the red wires on both fuse tabs and on B+ again.","The black wire from the holder to <b>B-</b> has no contact. Heat both ends again.","The white wire to <b>BM</b> has no contact. Heat both ends again, only 2 seconds on the holder.","Is the switch on <b>I</b>? Then the red wire from <b>P+</b> to the first tab has no contact. Heat both ends again.","","The red wire from <b>BAT</b> to <b>P+</b> has no contact. Heat both ends again.","The black wire from <b>GND</b> to <b>P-</b> has no contact. Heat both ends again."],A=(_)=>({a:[_[0][1],_[1]],b:[_[2][1],_[3]],nm:_[7]}),f=[e0("BM and B- have the white and the black wire."),e0("B+ and BM have the red wire with the fuse, and the white wire."),"Were the first 2 places good? Then press the tips harder on B+ and B-. If one of them was wrong, fix that one first.","Are the first 3 places good? Then the blue board is <b>asleep</b>. That is normal. Plug the charger into the charging board for 10 seconds, pull it out, and measure again.","Is the switch really on <b>I</b>? Then heat the red wire from P+ to the switch again, with the <b>batteries out</b>.","Press <b>O</b> again. Still a voltage? The 2 tabs of the switch are joined, or your cable is on the wrong tab. Take the <b>batteries out</b> first."],b=[{k:"pw",all:1,at:"testOhm",n:"All wires and the fuse, no batteries",g:"Test the power parts",sc:bc(eo,Mc,s),set:"Batteries <b>out</b>, charger out, no ESP32, no drivers. Dial on <b>200 Ω</b>. Touch the 2 tips together first: about 00.4.",end:'<div class="box ok"><b>The fuse and all wires are good</b>Now go to the next step. There you put the batteries in.</div>',items:eo.map((_,R)=>({...A(_),more:R==3?"Press <b>I</b> on the switch.":R==4?"Now press <b>O</b>. Leave it on O after this test.":"",q:R==4?[["Only a 1","g","ok"],["A number","r","bad","Is the switch really on <b>O</b>? Then its 2 tabs are joined. Look for solder or a loose strand between them."]]:R<7?Ei(C[R]):Zo(`<b>${_[0][1]}</b> and <b>${_[2][1]}</b> are joined. Do <b>not</b> put in the batteries. Look for solder or a loose strand between them on the blue board, and send me a photo.`)}))},{k:"pv",all:1,at:"testVolt",n:"The batteries, step by step",g:"Test the power parts",sc:bc(da,[...Mc,"cells"],r),set:"Switch on <b>O</b>. Turn the dial to <b>20 DCV</b> first. Then put both batteries in, opposite ways: the flat end goes to the spring. The 2 tips must never touch each other now.",end:'<div class="box ok"><b>Your batteries, fuse and switch are good</b>Press <b>O</b> and take <b>both batteries out</b> now. Then go to the next step.</div>',items:da.map((_,R)=>({...A(_),more:R==4?"Press <b>I</b> on the switch.":R==5?"Now press <b>O</b>.":"",q:R==5?[["Close to 0","g","ok"],["6 volts or more","r","bad",f[5]]]:hM(R<2?"3.0 to 4.2":"6.4 to 8.4",f[R])}))}];return{S:n,LISTS:b}}var Fc={},E0=[],uM=nt(328966,0.9),A0=(t,e)=>{let n=new ge;e(n,(i,s,r,o,a)=>E0.push([i,s,new N(r,o,a),t])),Fc[t]=n},Kd=(t,e,n,i)=>{let s=new ge;s.position.set(n,0,i);for(let r=0;r<e;r++){let o=(r+0.5)*2.54;G(s,mt(2.44,2.5,8.5),rn,o,1.25,0),G(s,mt(1.1,1.1,0.2),uM,o,1.25,4.2),G(s,mt(0.5,0.3,3.2),Qe,o,1.25,-5.8)}return t.add(s),s};A0("whole",(t,e)=>{let n=ta();n.position.set(78,10,-22),t.add(n),e("ESP32, 38 pins",n,0,6,-19);for(let r of[0,1]){let o=dc();if(o.position.set(-90+r*27,10,-22),t.add(o),r)e("2 motor drivers",o,-13,6,-15)}let i=ea();i.rotation.x=-Nt/2,i.position.set(44,5,76),t.add(i),e("1 capacitor, 330uF",i,0,0,18);let s=Kd(t,40,-104,56);Kd(t,40,-104,74),e("2 socket strips, 40 holes",s,50,4,-12)});var R0=[[15,-58,52],[15,-14,52],[8,30,52],[8,-58,78],[8,-28,78],[8,2,78]],_0=[-52,-11.36,29.28,-52,-29.14,-6.280000000000001];A0("cut",(t,e)=>R0.forEach(([n,i,s])=>e(n+" holes",Kd(t,n,i,s),n*1.27,4,9)));var dM=(t)=>"w_"+t.id,Ts=(t,e=()=>!0)=>Pn[t].filter(e).map(dM),Bc=(t)=>t.bare,kc=(t)=>t.top;var fM=["board","ruler"],C0=[...fM,"sockEsp"],P0=[...C0,"sockDrv"],rf=[...P0,"joints"],I0=[...rf,...Ts("gnd",Bc),...Ts("bat",Bc)],D0=[...I0,...Ts("v33")],L0=[...D0,...Ts("gnd",kc),...Ts("bat",kc)],ji=[...L0,"cap","capDots"],N0=[...ji,...Ts("front")],U0=[...N0,...Ts("rear")],fr=[...U0,"rsense","senseDots",...Ts("sense")],Ea=[96,84,2],hr=[96,88,2],of=[...$r,...uc],pM=(t,e)=>of.findIndex((n)=>n[0]==t&&n[1]==e),O0=[[1,Qn],[qi,Qn],[1,hi],[qi,hi],...Ci.flatMap((t)=>Ri.flatMap((e)=>[[e,t],[e,t-7]]))].map((t)=>pM(...t)),mM=of.map((t,e)=>e).filter((t)=>!O0.includes(t)),jd=[...O0.map((t,e)=>[t,0.3+e*0.45,0.45]),...mM.map((t,e)=>[t,5.9+e*0.16,0.16])],Ma=jd.at(-1)[1]+0.5,gM={d:Ma+0.6,f:(t)=>{let e=jd[0],n=li("joints");for(let r of jd)if(n[r[0]].visible=t>r[1]+r[2]*0.5,t>=r[1]-0.05)e=r;it.iron.visible=t<Ma;let i=n[e[0]].position,s=e[2]>0.3;ld(i.x,i.z,(1-Vt(t,0,0.3))*25+(s?Math.max(0,Math.cos((t-e[1])/e[2]*Nt*2))*3:0)+Vt(t,Ma-0.3,Ma)*25)}},wa=(t)=>t&&t.replace(/^(ESP32 )?G(\d+)$/,"$1pin $2"),_M={GND:"GND",BAT:"battery","3V3":"3.3V"},ur=(t,e=2,n=[0,-8,Lt(10)])=>({play:{d:t.length*e+0.5,f:(i)=>{let s=null;if(t.forEach((r,o)=>{let a=o*e,l=it["w_"+r.id],[c,h,d,...u]=l.children,m=c.geometry.index.count,x="to"in r,S=r.top?0.55:0.62;l.visible=i>a,c.geometry.setDrawRange(0,Math.floor(m*Vt(i,a+0.25,a+e*S)/60)*60);let p=x?[[h,0.66]]:r.top?[[h,0.58],[d,0.76]]:[[h,0.02],[d,0.64]];if(h.visible=i>a+e*p[0][1]+0.1,d.visible=x||i>a+e*p[1][1]+0.1,u.forEach((g,w)=>{g.visible=x||i>a+e*(0.7+0.25*w/Math.max(1,u.length))}),!r.top){for(let[g,w]of p)if(i>a+e*w&&i<a+e*(w+0.22))s=g.position}}),it.iron.visible=!!s,s)ld(s.x,s.z,0,-3)}},say:(i)=>{let s=Math.min(t.length-1,Math.floor(i/e)),r=t[s];return i>=t.length*e+0.3?[]:[[`${s+1} of ${t.length}: `+("to"in r?r.h&&r.h!=r.to?`${r.n}, in ${r.h}, then to ${r.to}`:`${r.n}, ${r.to}`:`${_M[r.net]||wa(r.net)}, hole ${r.a} to ${r.bend||r.b}`),...n]]}}),ze=[{on:fr,flip:1,view:hr,lab:[["ESP32 pins",kt(3),-8,Lt(17)],["ESP32 pins",kt(3),-8,Lt(7)],["Driver 1",kt(21.4),-8,Lt(15.4)],["Driver 2",kt(21.4),-8,Lt(6)]]},{on:["board"],loose:"whole",z:-22,view:[240,150,18],lab:[["Your black board",0,4,-31]],play:{d:2.4,f:(t)=>Fc.whole.children.forEach((e,n)=>{e.userData.y??=e.position.y,mn(e,e.userData.y+(1-Vt(t,n*0.2,n*0.2+0.7))*45)})}},{on:[],loose:"cut",view:[140,78,62],play:{d:3.6,f:(t)=>Fc.cut.children.forEach((e,n)=>{let i=0.5+n*0.45;e.position.x=_0[n]+(R0[n][1]-_0[n])*Vt(t,i,i+0.6)})}},{on:[...C0,"esp","tEsp"],view:[116,92,2,-8],lab:[["USB end hangs over the edge",kt(-2.6),24,Lt(12)],["Row Q, 1 to 15",kt(9),16,Lt(19.6)],["Row G, 1 to 15",kt(9),8,Lt(4.6)]],play:{d:4.2,f:(t)=>{let e=23*(1-Vt(t,1.9,3.7));it.esp.position.y=e,mn(it.sockEsp,e-11*(1-Vt(t,0.4,1.5))),it.tEsp.visible=t<3.5}}},{on:[...P0,"esp","drv","tDrv"],view:[116,92,2,-8],lab:[["Driver 1, front wheels",kt(21),18,Lt(20)],["Driver 2, rear wheels",kt(21),14,Lt(-0.2)]],play:{d:5.4,f:(t)=>[0,1].forEach((e)=>{let n=e*2.3,i=22*(1-Vt(t,n+1.2,n+2.5));mn(li("drv")[e],12.5+i),mn(li("sockDrv")[e],i-11*(1-Vt(t,n+0.2,n+1))),li("tDrv")[e].visible=t<n+2.4,li("drv")[e].visible=li("sockDrv")[e].visible=!e||t>1.9})}},{on:[...rf,"iron"],flip:1,hot:["joints"],view:hr,say:(t)=>[[t<5.8?"First: the 2 ends of every piece":t<Ma?"Then only the glowing legs":of.length+" legs done",0,-9,Lt(12)]],play:gM},null,{on:[...I0,"iron"],flip:1,view:hr,...ur([...Pn.gnd.filter(Bc),...Pn.bat.filter(Bc)],2.8)},{on:[...D0,"iron"],flip:1,view:hr,...ur(Pn.v33,2.2)},{on:[...L0,"iron"],view:Ea,...ur([...Pn.gnd.filter(kc),...Pn.bat.filter(kc)],2.8,[kt(8),14,Lt(12)])},{on:[...ji,"tCap"],view:Ea,lab:[["Long leg, D10",kt(5.6),6,Lt(5.6)],["Stripe side, B10",kt(5.4),6,Lt(1)]],play:{d:2.6,f:(t)=>{let e=li("cap")[0];mn(e,24*(1-Vt(t,0.8,2.1))),e.rotation.y=-Nt*0.9*(1-Vt(t,0.1,1.1)),it.tCap.visible=t<2,it.capDots.visible=t>2.3}}},null,null,{on:[...N0,"iron"],flip:1,view:hr,...ur(Pn.front,2.4,[kt(8),-8,Lt(9.4)])},{on:[...U0,"iron"],flip:1,view:hr,...ur(Pn.rear,2.4,[kt(8),-8,Lt(9.4)])},{on:[...fr,"iron"],view:Ea,lab:[["33k: D1 and C1",kt(5.2),10,Lt(5.4)],["5k: C1 and B1",kt(5),6,Lt(0.6)]],zoom:()=>[{p:[kt(1),5,Lt(3)],w:30,q:"33k at the back, 5k in front"}],play:{d:3.2,f:(t)=>{it.iron.visible=!1,li("rsense").forEach((e,n)=>{let i=n*1.4+0.2;e.visible=t>i,mn(e,26*(1-Vt(t,i+0.1,i+1.2)))})}}},null,null,null,null,null,null],af=[Ti(0.95,1,0.12),Ti(-0.95,1,0.12)],Qd=([t,e])=>Math.hypot(t[0]-e[0],t[2]-e[2])<4,lf=[146,100,5,-22],pr=(t,e,n=yn)=>Math.max(0,Math.min(e-1,Math.floor((t-n)/On))),Ca=(t,e,{ok:n,to:i=gs,extra:s,lead:r=yn,view:o=lf,lab:a=[],...l}={})=>{let c=t.map((d)=>[d[8]||He(d[0]),He(d[2])]),h=t.map((d,u)=>[...c[u],d[5]||(n?"00.4":"1"),n??!0,d[4]||[],d[6]||(n?`${d[0]} to ${d[2]}`:`${d[0]} and ${d[2]}, not connected`),d[7]]);return{on:[...e,"dmm","blob"],flip:1,far:1,view:o,lab:a,zoom:(d)=>{let u=pr(d,t.length,r),[m,x]=c[u],[S,,p]=t[u];return Qd(c[u])?[{p:m.map((g,w)=>(g+x[w])/2),w:24,q:`Red ${S}, black ${p}`,marks:Math.abs(m[0]-x[0])<1?[]:[[S,-1,...m],[p,1,...x]]}]:[{p:m,w:15,q:`Red tip: ${S}`,c:"rd"},{p:x,w:15,q:`Black tip: ${p}`}]},...Xi(h,{plain:1,to:i,lead:r,sg:-1,spot:[-68,22,-12],scale:0.54,size:0.9,halo:0.6,lean:af,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-46,19,-10],[-46,19,-18]],before:(d)=>{let u=pr(d,t.length,r),[m,x]=c[u],S=it.blob.children[0];it.blob.visible=pd()&&n===!1&&Qd([m,x]),S.position.set((m[0]+x[0])/2,-2.9,(m[2]+x[2])/2),S.rotation.y=Math.abs(m[0]-x[0])>1?Nt/2:0,s?.(d)},...l})}},F0={legs:[6,rf],lines:[11,ji],wires:[16,fr]},B0="Nothing is plugged in: no ESP32, no drivers, no cable, no batteries. Turn the board over, front to back, so 1 stays on the left. Dial on <b>200 Ω</b>. Tips together first: about 00.4.",gn=[];for(let t of Sd){let[e,n]=F0[t.at];gn.push({k:t.k,n:t.n,g:t.ok?Eg:Ag,step:e,sc:{hide:1,...Ca(t.p,n,{ok:!!t.ok})},set:B0+(t.ok?"":" Wait until the number stops."),items:t.p.map(([i,s,r,o])=>({a:[i,wa(s)],b:[r,wa(o)],q:t.ok?Ei(`Press the tips harder on bare solder. Still a 1? A joint between <b>${i}</b> and <b>${r}</b> has no contact. Look at the glowing wires in the picture. Heat their joints again and add a little solder.`):Zo(Qd([He(i),He(r)])?`<b>${i}</b> and <b>${r}</b> are joined, but they must be apart. Look for solder or a thin loose strand between them. Clean the iron tip, add flux and pull the tip through the gap. Test again before you go on.`:`The ${wa(s)} and the ${wa(o)} are joined. Do <b>not</b> put in the batteries or the ESP32. Wait 5 seconds and read again, because the capacitor can move the number first. Still below 50? Send me a photo of this side.`)}))})}var tf=kt(10),ef=(Lt(4)+Lt(2))/2,x0="<b>No batteries, no power.</b> It is the wrong way round. Heat its 2 joints underneath and pull it out. Turn it around: the leg on the <b>stripe</b> side goes in <b>B10</b>, the other leg in <b>D10</b>. Did it already get battery power this way? Then take a new one.";gn.push({k:"capway",n:"The capacitor: which way round",g:"Test the capacitor",step:10,sc:{hide:1,on:[...ji,"tCap"],view:Ea,lab:[],zoom:(t)=>pr(t,2)?[{p:[tf,1,ef],w:22,q:"Stripe leg B10, other leg D10"}]:[{p:[tf,20,ef+3],w:22,q:"The light stripe is minus"}],say:(t)=>pr(t,2)?[["Long leg, D10",kt(5.6),6,Lt(5.6)],["Stripe side, B10",kt(5.4),6,Lt(1)]]:[["Stripe to row B, the front edge",kt(8),34,Lt(2)]],play:{d:yn+2*On+0.2,lead:yn,list:[],f:(t)=>{let e=li("cap")[0],n=t-yn-On;mn(e,14*(1-Vt(n,0.3,1.3))),e.rotation.y=-Nt*0.95*(1-Vt(t,0.5,2.2)),it.tCap.visible=n>0&&n<1.3,it.capDots.visible=n>1.4}}},set:"No batteries, no USB cable. Letters up, 1 on the left. You only look, no multimeter yet.",items:[{nm:"The stripe",a:["Stripe","light, with minus signs, from top to bottom"],b:["Row B","side of the board edge, where A is"],lab:["Look for","It must be at"],ask:"Where is the stripe on your capacitor?",q:[["At row B, the board edge","g","ok"],["At row D, the ESP32 side","r","bad",x0],["I see no stripe","","bad","Look at it from all sides, it can face the drivers. The stripe is light and has minus signs. Still nothing? <b>No batteries.</b> Send me a photo."]]},{nm:"The 2 holes",a:["D10","leg without the stripe, battery +"],b:["B10","leg on the stripe side, GND"],lab:["Plus leg","Minus leg"],ask:"Are the 2 legs in D10 and B10?",q:[["Yes","g","ok"],["The other way round","r","bad",x0],["Another hole","","bad","Any hole of <b>row D, 1 to 10</b> is good for the plus leg, and any hole of <b>row B, 1 to 16</b> for the stripe leg, if it is soldered to the bare wire there. Another row? Move that leg."]]}]});var v0=(t,e,n,i)=>(s)=>{let r=t+(e-t)*Math.min(1,Math.max(0,s-0.85)/n)**1.4;return s<0.85||r>=e?"1":(r<0?"-":"")+Math.abs(r).toFixed(i).padStart(4,"0")},en=[He("D10"),He("B10")];gn.push({k:"cap",n:"The capacitor: measure it",g:"Test the capacitor",step:10,sc:{hide:1,on:[...ji,"dmm","blob"],flip:1,far:1,view:lf,lab:[],zoom:(t)=>{let e=pr(t,5),[n,i]=[[en[0],He("D1")],[en[1],He("B1")],en,en,[en[1],en[0]]][e],s=[["D10","D1"],["B10","B1"],["D10","B10"],["D10","B10"],["B10","D10"]][e];return[{p:n,w:15,q:`Red tip: ${s[0]}`,c:"rd"},{p:i,w:15,q:`Black tip: ${s[1]}`}]},...Xi([[en[0],He("D1"),"00.4",!0,["w_p1"],"Plus leg and battery row","00.0 to 03.0"],[en[1],He("B1"),"00.4",!0,["w_g1"],"Stripe leg and GND row","00.0 to 03.0"],[...en,"1",!0,[],"The 2 legs, not joined","only a 1"],[...en,v0(0.4,20,1.5,2),!0,[],"Dial on 20k: it fills up","the number climbs, then a 1",0,12],[en[1],en[0],v0(-9,20,1.5,2),!0,[],"Tips swapped: it moves again","the number moves, then a 1",0,12]],{plain:1,sg:-1,spot:[-68,22,-12],scale:0.54,size:0.9,halo:0.6,lean:af,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-46,19,-10],[-46,19,-18]],before:()=>{it.blob.visible=!1}})},set:B0,end:'<div class="box ok"><b>The capacitor is right</b>The stripe is on GND, both legs have contact, nothing is joined, and it fills up. You can go on.</div>',items:[{nm:"Plus leg to battery row",a:["D10","the end of the leg itself"],b:["D1","battery row"],q:Ei("The plus leg has no contact. Heat D10 again for 2 seconds and add a little solder, until it flows onto the leg <b>and</b> the bare wire.")},{nm:"Stripe leg to GND row",a:["B10","the end of the leg itself"],b:["B1","GND row"],q:Ei("The stripe leg has no contact. Heat B10 again for 2 seconds and add a little solder, until it flows onto the leg <b>and</b> the bare wire.")},{nm:"The 2 legs are not joined",a:["D10","plus leg"],b:["B10","stripe leg"],more:"Dial on <b>200 Ω</b>. It is right when nothing moves: here the capacitor fills up too fast to see.",q:[["Only a 1","g","ok"],["It stays at a number below 50","r","bad","<b>No batteries.</b> Battery and GND are joined. Look for solder between row B and row D, also at C10. Clean it with flux and a clean iron tip. Still the same with clean joints? The capacitor is broken: take a new one."]]},{nm:"It fills up",a:["D10","plus leg"],b:["B10","stripe leg"],more:"Turn the dial to <b>20k</b> in the Ω part. Look at the screen first, then touch both legs and hold.",ask:"What does the number do?",q:[["It climbs, then only a 1","g","ok"],["A 1 at once","","ok"],["It stops at a number and stays","r","bad","Hold it for 30 seconds. Still no 1? If the 2 resistors are not on the board yet, the capacitor leaks: take a new one."]]},{nm:"Swap the tips",a:["B10","stripe leg"],b:["D10","plus leg"],more:"Dial stays on <b>20k</b>. Now red and black change places. Look at the screen in the <b>first second</b>. Every time you swap, it must move again. This is safe for the capacitor.",ask:"Does the number move, before the 1?",q:[["Yes, it moves","g","ok"],["No, always a 1 at once","r","bad","Is the dial really on <b>20k</b>? Press both tips hard on the leg ends, and swap 2 more times. Still no movement? Were the first 2 places of this list good (00.0 to 03.0)? Then the capacitor does not work: take a new one. Were they not good? Then heat that leg again."]]}]});var y0=(t,e,n)=>`<span style="display:block;background:var(--panel);border-top:5px solid ${e?"var(--green)":"#ff8b9b"};padding:10px"><svg viewBox="0 0 120 74" style="width:100%;display:block" aria-hidden="true"><rect y="46" width="120" height="16" fill="#23262e"/><rect x="26" y="42" width="68" height="5" fill="#d9d9e2"/><rect x="54" y="${e?8:4}" width="12" height="66" fill="#a9adb8"/>${n}</svg><span style="display:block;font-size:14px;line-height:1.35;margin-top:6px"><b style="color:${e?"var(--green)":"#ff8b9b"}">${e?"Strong":"Weak"}</b><br>${t}</span></span>`,xM=`<span style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px">${y0("Like a small hill. It lies flat on the ring, and closes all around the leg.",1,'<path d="M26 43Q50 38 53 14H67Q70 38 94 43Z" fill="#c9ccd6"/><path d="M36 40Q52 34 55 18" stroke="#fff" stroke-width="3" fill="none"/>')}${y0("Like a ball on the leg. It does not hold the ring, or you see a dark gap.",0,'<circle cx="60" cy="24" r="16" fill="#8e929e"/><path d="M40 41H80" stroke="#0d0821" stroke-width="4"/>')}</span>`,b0=(t)=>Ei(`The push opened the joint. Heat <b>${t}</b> for 2 seconds, add a little solder, and hold the capacitor still for 5 seconds while it cools.`);gn.push({k:"capfirm",n:"Strong joints: push it",g:"Test the capacitor",step:10,sc:{hide:1,on:ji,view:Ea,lab:[["Push gently",kt(5.2),16,Lt(3)]],zoom:()=>[{p:[tf,5,ef+2],w:26,q:"It must not wobble"}],play:{d:yn+On+0.2,lead:yn,list:[],f:(t)=>{let e=li("cap")[0],n=Math.max(0,t-0.8);e.rotation.z=Math.sin(n*5)*0.035*Math.exp(-(n%1.6*1.2))}}},set:"No batteries, no USB cable. Letters up. Push the capacitor softly with one finger, left and right. Do not pull hard: the legs are thin.",items:[{nm:"Push it gently",a:["Push","softly, with one finger"],b:["Firm","it stands still"],lab:["Do","Good"],ask:"Does it stand still?",q:[["Yes, it is firm","g","ok"],["It wobbles","r","bad","Press the capacitor down onto the board. Turn the board over and heat one leg for 2 seconds, let it cool, then the other leg. A little space under the capacitor is no problem when the 2 joints are good. A drop of <b>hot glue</b> on its side also keeps it still."]]}]});gn.push({k:"capjoin",n:"Strong joints: look and measure",g:"Test the capacitor",step:10,sc:{hide:1,on:[...ji,"dmm","blob"],flip:1,far:1,view:lf,lab:[],zoom:(t)=>[[{p:en[0],w:13,q:"D10: like a small hill"},{p:en[1],w:13,q:"B10: like a small hill"}],[{p:en[0],w:15,q:"Red tip: D10",c:"rd"},{p:He("D1"),w:15,q:"Black tip: D1"}],[{p:en[1],w:15,q:"Red tip: B10",c:"rd"},{p:He("B1"),w:15,q:"Black tip: B1"}]][pr(t,3)],...Xi([[[-26,0,-44],[-18,0,-50],"1",!0,["w_p1","w_g1"],"Look at D10 and B10","",1],[en[0],He("D1"),"00.4",!0,["w_p1"],"Plus leg, after the push","00.0 to 03.0"],[en[1],He("B1"),"00.4",!0,["w_g1"],"Stripe leg, after the push","00.0 to 03.0"]],{plain:1,sg:-1,spot:[-68,22,-12],scale:0.54,size:0.9,halo:0.6,lean:af,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-46,19,-10],[-46,19,-18]],before:()=>{it.blob.visible=!1}})},set:"Nothing is plugged in. Turn the board over, front to back, so 1 stays on the left.",end:'<div class="box ok"><b>The capacitor is strong</b>It stands still, both joints hold the ring and the leg, and the numbers are still good after the push.</div>',items:[{nm:"Look at the 2 joints",more:xM,a:["D10","plus leg"],b:["B10","stripe leg"],lab:["Joint 1","Joint 2"],ask:"What do your 2 joints look like?",q:[["Both like a small hill","g","ok"],["One is a ball, or has a gap","r","bad","Put a little flux on it. Hold the iron on the <b>ring and the leg</b> together for 2 seconds, then touch it with a little solder until it flows flat. Take the iron away and do not move anything for 5 seconds."]]},{nm:"Plus leg, after the push",a:["D10","the end of the leg itself"],b:["D1","battery row"],more:"Dial on <b>200 Ω</b>. Push the capacitor once more, then measure.",q:b0("D10")},{nm:"Stripe leg, after the push",a:["B10","the end of the leg itself"],b:["B1","GND row"],q:b0("B10")}]});gn.push({k:"pol",all:1,n:"Red and black are not swapped",g:"Before the batteries",step:17,sc:{hide:1,...Ca([["P-","blue board","B10","stripe leg",["w_Upg"],"00.4","P- of the blue board and the stripe leg","00.0 to 03.0",xa.pg],["Switch","tab with the cable to D3","D10","plus leg",["w_Usb"],"00.4","Switch tab and the plus leg","00.0 to 03.0",xa.sb],["P-","blue board","D10","plus leg",[],"1","P- and the plus leg, not connected","only a 1, or above 50",xa.pg]],[...fr,...Wd],{view:Xd,lab:Yd.slice(1),extra:l0,...qd})},set:"Batteries <b>out</b>, no USB cable, no ESP32, no drivers. Dial on <b>200 Ω</b>. The red tip goes to the <b>other end</b> of the cable, away from this board.",end:'<div class="box ok"><b>Plus and minus are right</b>The batteries cannot reach the capacitor the wrong way round.</div>',items:[{nm:"P- to the stripe leg",a:["P-","blue protection board"],b:["B10","stripe leg of the capacitor"],q:Ei("The black cable from P- has no contact, or it is not in row <b>B</b>. It must go in <b>B3</b>.")},{nm:"Switch to the plus leg",a:["Switch","the tab with the cable to D3"],b:["D10","plus leg of the capacitor"],q:Ei("The red cable from the switch has no contact, or it is not in row <b>D</b>. It must go in <b>D3</b>.")},{nm:"P- away from the plus leg",a:["P-","blue protection board"],b:["D10","plus leg of the capacitor"],q:Zo("<b>No batteries.</b> Black and red are swapped or joined. Black belongs in <b>B3</b>, red in <b>D3</b>. With batteries the capacitor could burst.")}]});var so=(t)=>(t-3.5)*2.54,S0=(t,e)=>[t?7.62:-7.62,13.6,so(e)],vM=[["VM",1,7,"VCC",1,6],["VCC",1,6,"GND",1,5],["VM",1,7,"GND",1,5],["GND",0,0,"GND",1,0],["GND",0,0,"GND",1,5]];var yM=["Driver 1","Driver 2"],M0=(t,e,n)=>t=="VM"?"corner pin, beside VCC":t=="VCC"?"between VM and GND":n==5?"beside VCC":e?"corner, beside BO1":"corner, beside PWMB",w0=yM.flatMap((t)=>vM.map((e)=>[t,...e]));gn.push({k:"drv",n:"Each red driver alone",g:"Test the old drivers",step:1,sc:{hide:1,on:["drvSolo","dmm"],view:[96,62,2,-20],lab:[["PWMA side",-15,16,0],["VM",14,15,so(7)],["VCC",15,15,so(6)],["GND",15,15,so(5)],["GND",14,15,so(0)],["GND",-14,15,so(0)]],...Xi(w0.map(([t,e,n,i,s,r,o])=>[S0(n,i),S0(r,o),e==s?"00.4":"1",e==s,[],`${t}: ${e} and ${s}`]),{plain:1,spot:[-58,-9,8],scale:0.54,size:0.6,halo:0.5,cap:[2,0,22],good:[2,0,28],rest:[[-32,-6,14],[-32,-6,24]]})},set:"The drivers were in the old board when the ESP32 broke. Take them <b>out</b> and lay one on the table. Dial on <b>200 Ω</b>. Touch the silver points on top. The names are printed underneath.",end:'<div class="box ok"><b>Both drivers are good</b>Write 1 and 2 on them, and go on.</div>',items:w0.map(([t,e,n,i,s,r,o])=>({nm:`${t}: ${e} and ${s}`+(e==s?o?", beside VCC":", 2 corners":""),a:[e,`${t}, ${M0(e,n,i)}`],b:[s,`${t}, ${M0(s,r,o)}`],q:e==s?Ei(`These GND pins must be one metal. If ${t} never shows a number here, do not use it. Tell me.`):[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",`Swap the red and the black tip and read again. Still below 50? <b>${t} is broken</b>. Do not use it: it can break the new ESP32. Buy the same red TB6612FNG with 8 pins on each side.`]]}))});var T0=(t,e)=>[kt(Ai+t),13.6,Lt(e)],bM=[["V5",0],["3V3",18]].reverse().map(([t,e])=>[T0(e,Qn),T0(18,hi),"1",!1,[],t+" and GND"]);gn.push({k:"alone",n:"The ESP32 alone, before it goes in",g:"Test the ESP32",step:12,sc:{hide:1,on:["esp","dmm"],view:[150,90,4,-30],lab:[["3V3",kt(15.4),17,Lt(19.2)],["V5",kt(-3.4),17,Lt(19.2)],["GND",kt(15.4),17,Lt(4.8)]],...Xi(bM,{plain:1,spot:[-84,-9,8],scale:0.54,size:0.9,cap:[6,20,-34],good:[6,20,-26],rest:[[-56,-6,14],[-56,-6,24]]})},set:"The ESP32 lies <b>alone</b> on the table, no cable. Dial on <b>200 Ω</b>. Touch the small silver points on top, beside the names.",items:[["3V3","last pin, antenna end"],["V5","first pin, USB end"]].map(([t,e])=>({a:[t,e],b:["GND","other row, antenna end"],q:[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad","Swap the red and the black tip and read again. Still below 50? This ESP32 has a <b>short inside</b>, like the old one. Do not put it in the board and do not connect USB. Tell me the number."]]}))});var cf=(t,e,n,i)=>({hide:1,...Ca(t,e,{to:Wi,extra:n,...i})}),hf=[...fr,...Wd,"ucells","upress"],uf={lead:Zd,view:Xd,lab:Yd,...qd},dr="B8",k0=[["Close to 0","g","ok"],["1 volt or more","r","bad","Pull the cable out, or press the switch to O, <b>now</b>. Power is where it must not be. Do not put anything in. Send me a photo of the underside and tell me the number."]],nf=[["3.2 to 3.4","g","ok"],["Something else","r","bad","Take the power off: pull the USB cable out, or press the switch to O. Take out the part that you put in last. If the ESP32 was warm, leave it out and tell me the number."]],zn=(t,e,n,i,s,r)=>[t,e,dr,"GND row",[],n,i,s,r],z0=()=>{it.usb.position.set(kt(Ai)-4.6,14.2,Lt(12)),it.usb.visible=!0},SM=[zn("H19","3.3V line","3.30","3.3V line","3.2 to 3.4 V"),zn("D8","BAT row","0.02","BAT row","close to 0")];gn.push({k:"usb",n:"First power, with USB",g:ac,step:12,sc:cf(SM,[...ji,"esp","usb"],z0),set:"Only the ESP32 is in, <b>USB on the left</b> when you look from the top. No drivers, no batteries. Lay the board upside down on something that is not metal, then connect the USB cable. Dial on <b>20 DCV</b>. The black tip stays on the GND row.",items:[{a:["H19","3.3V line"],b:[dr,"GND row"],q:nf},{a:["D8","BAT row"],b:[dr,"GND row"],q:k0}]});var G0=[["6.4 to 8.4","g","ok"],["A minus in front, like -7.6","r","bad","Press the switch to O <b>now</b> and take the batteries out. Are the 2 tips swapped? Black belongs on the GND row. If the tips are right, the red and black cables are swapped, and the capacitor got power the wrong way round: take a new capacitor, and put red in <b>D3</b>, black in <b>B3</b>."],["0","r","bad","Press the switch to O. Test the battery itself first: B+ and B- must show 6.4 to 8.4. Is that good? Then the red cable from the switch to <b>D3</b> has no contact, or the protection board is asleep: plug the charger in for 5 seconds."],["Something else","","bad","Press the switch to O and charge the batteries first. Then test again."]],MM=[["4.8 to 5.2","g","ok"],["Above 5.5","r","bad","Press the switch to O <b>now</b>. IN and OUT of the 5V module are swapped, or the red wires are mixed up. This plug must <b>not</b> go on the ESP32. Send me a photo."],["0","","bad","Press the switch to O. Check the cables of the 5V module: IN+ from <b>D5</b>, IN- from <b>B5</b>, and the plug wire on OUT+."]],ro=[zn("D8","BAT row","7.60","BAT row","6.4 to 8.4 V"),zn("K24","Driver 1, VM","7.60","Driver 1, VM","6.4 to 8.4 V"),zn("L24","Driver 1, VCC","0.00","Driver 1, VCC","close to 0"),zn("B24","Driver 2, VM","7.60","Driver 2, VM","6.4 to 8.4 V"),zn("C24","Driver 2, VCC","0.00","Driver 2, VCC","close to 0"),zn("Q15","ESP32 3V3","0.00","Socket hole for 3V3","close to 0"),zn("C1","the 2 resistors","1.00","Battery check","0.80 to 1.15 V"),zn("Plug","inside the 5V plug","5.02","The 5V plug","4.8 to 5.2 V",xa.plug)];gn.push({k:"batt",n:"Battery power, all sockets empty",g:ac,step:20,sc:cf(ro,[...hf,"w_Uplug"],Dc,uf),set:"ESP32 and both drivers <b>out</b>, the 5V plug hangs free and touches nothing. No USB cable. Board upside down on something that is not metal, wheels in the air. Dial on <b>20 DCV</b>. Batteries in, press <b>I</b>. Each tip touches <b>only one</b> solder point.",end:'<div class="box ok"><b>The board is safe</b>Press the switch to O and take the batteries out. Then go to the last step.</div>',items:ro.map((t)=>({a:[t[0],t[1]],b:[dr,"GND row"],q:t[0]=="C1"?[["0.80 to 1.15","g","ok"],["1.45 to 2.00","","ok"],["Above 2.5","r","bad","Press the switch to O. The 33k and the 5k are swapped, or the 5k has no contact at C1 or B1. Pin 34 must never get more than 3.3 V."],["0","","bad","The 33k has no contact at D1 or C1. Heat both again."]]:/^7/.test(t[5])?G0:/^5/.test(t[5])?MM:k0}))});var wM=[zn("H19","3.3V line","3.30","ESP32 in: 3.3V line","3.2 to 3.4 V"),zn("H19","3.3V line","3.30","Drivers in too: 3.3V line","3.2 to 3.4 V"),zn("D8","BAT row","7.60","Drivers in too: BAT row","6.4 to 8.4 V")];gn.push({k:"final",n:"ESP32 first, then the drivers",g:ac,step:21,sc:cf(wM,[...hf,"esp","drv","w_Uv5"],(t)=>{Dc(t),it.drv.visible=pr(t,3,Zd)>0},uf),set:"Batteries <b>out</b>. Push in only the ESP32, USB on the left from the top. Push the <b>5V plug</b> on its first pin, V5. Then batteries in, press <b>I</b>, dial on <b>20 DCV</b>. Something hot? Press O at once.",items:[{nm:"ESP32 in",a:["H19","3.3V line"],b:[dr,"GND row"],q:nf},{nm:"Drivers in too: 3.3V line",more:"Press <b>O</b>, batteries out. Push in both drivers, <b>PWMA side to the ESP32</b>, GND ends at the back. Batteries in, press <b>I</b>.",a:["H19","3.3V line"],b:[dr,"GND row"],q:nf},{nm:"Drivers in too: BAT row",a:["D8","BAT row"],b:[dr,"GND row"],q:G0}]});var df=(t,e,n)=>Ca(e.map(([i,s])=>Sd.find((r)=>r.k==i).p[s]),F0[t][1],{ok:n});ze[6]=df("legs",[["eback",4],["efront",7],["d1l",0],["d2r",6]],!1);ze[11]=df("lines",[["gnd",0],["gnd",3],["bat",2],["v33",7]],!0);ze[16]=df("wires",[["front",0],["front",1],["rear",0],["sense",0]],!0);ze[12]={on:[...ji,"esp","usb"],view:[140,100,2,-14],lab:[["3V3 in hole Q15",kt(15),20,Lt(19.4)]],play:{d:3,f:(t)=>{it.esp.position.y=24*(1-Vt(t,0.2,1.4)),z0(),it.usb.position.x-=45*(1-Vt(t,1.5,2.6)),it.usb.visible=t>1.3}}};ze[20]=Ca([ro[0],ro[1],ro[2],ro[7]],[...hf,"w_Uplug"],{to:Wi,extra:Dc,...uf});var H0,sf;{let{S:t,LISTS:e}=g0({b10:fr,grow:ur}),n=["all","holder","fuse","bms","switch","charge","testOhm","testVolt","cables","plug","motor","motors","lamp","lamps",20,"full","load"],i=Object.fromEntries(n.map((o,a)=>[o,17+a])),s={17:i.cables,20:i[20],21:i.full};H0=t.one,sf={back:t.back,...t.backs},delete t.backs;let r=ze[20];ze.splice(17,5,...n.map((o)=>o==20?r:t[o]));for(let o of gn)o.step=s[o.step]??o.step;for(let{at:o,...a}of e)gn.push({...a,step:i[o]})}var TM=ze.length,ff={under:ze.length};ze.push({hide:1,on:[...fr,"iron"],flip:1,view:hr,...ur(Pn.sense,3.4,[kt(12),-8,Lt(12)])});ff.one=ze.length;ze.push(H0);for(let t in sf)ff[t]=ze.length,ze.push(sf[t]);gn.sort((t,e)=>t.step-e.step);for(let t of gn)t.s=ze.length,ze.push(t.sc),delete t.sc;if(ze.some((t)=>!t))throw Error("empty step");var Ra={};for(let[t,e]of Object.entries(Pn))for(let n of e)Ra["w_"+n.id]={gnd:"gnd",bat:"bat",v33:"v33"}[t]||"sig";for(let t of m0)Ra[t]="cab";var Ta=new Set,Jd=new Set,Aa=ug({G:od,P:it,loose:Fc,tags:E0,STEPS:ze,onPlay:(t,e)=>dispatchEvent(new CustomEvent("guide",{detail:[t,e]}))}),EM=Aa.onPose;Aa.onPose=(t,e)=>EM((n)=>{for(let i of Jd)it[i].visible=n.includes(i);Jd.clear(),t(n)},()=>{if(e(),!document.body.classList.contains("ckon")){for(let n in Ra)if(Ta.has(Ra[n])&&it[n].visible)it[n].visible=!1,Jd.add(n)}});var AM=(t,e=()=>!0)=>(Pn[t]||_s[t]).filter(e).map((n)=>("to"in n)?{...n}:{id:n.id,col:n.col,net:n.net,bare:n.bare,top:n.top,a:n.a,b:n.b,bend:n.bend,mm:Lg(n)});window.B1=Object.assign(Rg(Aa),{N:TM,SCENE:ff,fault:bg,LEAD:yn,DM:On,CHECKS:gn,rowsOf:AM,LEGS:$r,H:bn,SIDE:["Top: 1 on the left, A in front","Underside: 1 on the left, A at the back"],hidden:Ta,job(t){Ta.has(t)?Ta.delete(t):Ta.add(t),Aa.repose()},jobs:(t)=>[...new Set(ze[t].on.map((e)=>Ra[e]).filter(Boolean))],turn(t){return ze[t].flip=ze[t].flip?0:1,Aa.home(),ze[t].flip}});})();
