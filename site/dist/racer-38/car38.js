(()=>{var kf="188",ji={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},zf=0,jc=1,Gf=2;var po=1,Ha=2,wr=3,Tr=0,cn=1,Gn=2,As=0,mo=1,Qc=2,th=3,eh=4,Hf=5;var Er=100,Vf=101,Wf=102,Xf=103,qf=104,Yf=200,Zf=201,$f=202,Jf=203,Kf=204,jf=205,Qf=206,tp=207,ep=208,np=209,ip=210,sp=211,rp=212,op=213,ap=214,lp=0,cp=1,hp=2,nh=3,up=4,dp=5,fp=6,pp=7,mp=0,gp=1,_p=2,mi=0,ih=1,sh=2,rh=3,go=4,oh=5,ah=6,lh=7;var Rs=301,ts=302,_o=303,xo=304,xp=1000,Va=1001,vp=1002,Pn=1003,Wa=1004;var ch=1005;var Hn=1006,yp=1007;var Ar=1008;var ni=1009,bp=1010,Sp=1011,vo=1012,hh=1013,es=1014,gi=1015,_i=1016,uh=1017,dh=1018,Cs=1020,Mp=35902,wp=35899,Tp=1021,Ep=1022,Ui=1023,Ps=1026,Oi=1027,Ap=1028,fh=1029,Is=1030,ph=1031;var mh=1033,Xa=33776,qa=33777,Ya=33778,Za=33779,gh=35840,_h=35841,xh=35842,vh=35843,yh=36196,bh=37492,Sh=37496,Mh=37488,wh=37489,$a=37490,Th=37491,Eh=37808,Ah=37809,Rh=37810,Ch=37811,Ph=37812,Ih=37813,Dh=37814,Lh=37815,Nh=37816,Uh=37817,Oh=37818,Fh=37819,Bh=37820,kh=37821,zh=36492,Gh=36494,Hh=36495,Vh=36283,Wh=36284,Ja=36285,Xh=36286;var qh=0,Rp=1,Ds="",Ka="srgb",Yh="srgb-linear",Zh="linear",Ce="srgb";var Cp=512,Pp=513,Ip=514,$h=515,Dp=516,Lp=517,Jh=518,Kh=519;var jh="300 es",Qh=2000;function E0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var A0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")A0.Float16Array=Float16Array;function R0(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function lo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Np(){let t=lo("canvas");return t.style.display="block",t}var sf={},br=null;function tu(...t){let e="THREE."+t.shift();if(br)br("log",e,...t);else console.log(e,...t)}function Up(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function jt(...t){t=Up(t);let e="THREE."+t.shift();if(br)br("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Kt(...t){t=Up(t);let e="THREE."+t.shift();if(br)br("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function di(...t){let e=t.join(" ");if(e in sf)return;sf[e]=!0,jt(...t)}function Op(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Fp={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class xi{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rf=1234567,so=Math.PI/180,Sr=180/Math.PI;function Ls(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[t&255]+on[t>>8&255]+on[t>>16&255]+on[t>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[n&63|128]+on[n>>8&255]+"-"+on[n>>16&255]+on[n>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function ae(t,e,n){return Math.max(e,Math.min(n,t))}function eu(t,e){return(t%e+e)%e}function C0(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function P0(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function ro(t,e,n){return(1-n)*t+n*e}function I0(t,e,n,i){return ro(t,e,1-Math.exp(-n*i))}function D0(t,e=1){return e-Math.abs(eu(t,e*2)-e)}function L0(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function N0(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function U0(t,e){return t+Math.floor(Math.random()*(e-t+1))}function O0(t,e){return t+Math.random()*(e-t)}function F0(t){return t*(0.5-Math.random())}function B0(t){if(t!==void 0)rf=t;let e=rf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function k0(t){return t*so}function z0(t){return t*Sr}function G0(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function H0(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function yo(t){return Math.pow(2,Math.floor(Math.log2(t)))}function V0(t,e,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),h=o((e-i)/2),m=r((i-e)/2),_=o((i-e)/2);switch(s){case"XYX":t.set(a*u,l*d,l*h,a*c);break;case"YZY":t.set(l*h,a*u,l*d,a*c);break;case"ZXZ":t.set(l*d,l*h,a*u,a*c);break;case"XZX":t.set(a*u,l*_,l*m,a*c);break;case"YXY":t.set(l*m,a*u,l*_,a*c);break;case"ZYZ":t.set(l*_,l*m,a*u,a*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nu(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bp(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=nu(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function kp(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=nu(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var iu={DEG2RAD:so,RAD2DEG:Sr,generateUUID:Ls,clamp:ae,euclideanModulo:eu,mapLinear:C0,inverseLerp:P0,lerp:ro,damp:I0,pingpong:D0,smoothstep:L0,smootherstep:N0,randInt:U0,randFloat:O0,randFloatSpread:F0,seededRandom:B0,degToRad:k0,radToDeg:z0,isPowerOfTwo:G0,ceilPowerOfTwo:H0,floorPowerOfTwo:yo,setQuaternionFromProperEuler:V0,normalize:kp,denormalize:Bp};class ht{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],d=s[r+0],h=s[r+1],m=s[r+2],_=s[r+3];if(u!==_||a!==d||l!==h||c!==m){let y=a*d+l*h+c*m+u*_;if(y<0)d=-d,h=-h,m=-m,_=-_,y=-y;let p=1-o;if(y<0.9995){let g=Math.acos(y),M=Math.sin(g);p=Math.sin(p*g)/M,o=Math.sin(o*g)/M,a=a*p+d*o,l=l*p+h*o,c=c*p+m*o,u=u*p+_*o}else{a=a*p+d*o,l=l*p+h*o,c=c*p+m*o,u=u*p+_*o;let g=1/Math.sqrt(a*a+l*l+c*c+u*u);a*=g,l*=g,c*=g,u*=g}}t[e]=a,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],u=s[r],d=s[r+1],h=s[r+2],m=s[r+3];return t[e]=o*m+c*u+a*h-l*d,t[e+1]=a*m+c*d+l*u-o*h,t[e+2]=l*m+c*h+o*d-a*u,t[e+3]=c*m-o*u-a*d-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),u=o(s/2),d=a(n/2),h=a(i/2),m=a(s/2);switch(r){case"XYZ":this._x=d*c*u+l*h*m,this._y=l*h*u-d*c*m,this._z=l*c*m+d*h*u,this._w=l*c*u-d*h*m;break;case"YXZ":this._x=d*c*u+l*h*m,this._y=l*h*u-d*c*m,this._z=l*c*m-d*h*u,this._w=l*c*u+d*h*m;break;case"ZXY":this._x=d*c*u-l*h*m,this._y=l*h*u+d*c*m,this._z=l*c*m+d*h*u,this._w=l*c*u-d*h*m;break;case"ZYX":this._x=d*c*u-l*h*m,this._y=l*h*u+d*c*m,this._z=l*c*m-d*h*u,this._w=l*c*u+d*h*m;break;case"YZX":this._x=d*c*u+l*h*m,this._y=l*h*u+d*c*m,this._z=l*c*m-d*h*u,this._w=l*c*u-d*h*m;break;case"XZY":this._x=d*c*u-l*h*m,this._y=l*h*u-d*c*m,this._z=l*c*m+d*h*u,this._w=l*c*u+d*h*m;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10],d=n+o+u;if(d>0){let h=0.5/Math.sqrt(d+1);this._w=0.25/h,this._x=(c-a)*h,this._y=(s-l)*h,this._z=(r-i)*h}else if(n>o&&n>u){let h=2*Math.sqrt(1+n-o-u);this._w=(c-a)/h,this._x=0.25*h,this._y=(i+r)/h,this._z=(s+l)/h}else if(o>u){let h=2*Math.sqrt(1+o-n-u);this._w=(s-l)/h,this._x=(i+r)/h,this._y=0.25*h,this._z=(a+c)/h}else{let h=2*Math.sqrt(1+u-n-o);this._w=(r-i)/h,this._x=(s+l)/h,this._y=(a+c)/h,this._z=0.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:o,_y:a,_z:l,_w:c}=e;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,o=this.dot(t);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-e;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,e=Math.sin(e*l)/c,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(of.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=t,l=2*(r*i-o*n),c=2*(o*e-s*i),u=2*(s*n-r*e);return this.x=e+a*l+r*u-o*c,this.y=n+a*c+o*l-s*u,this.z=i+a*u+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:o,z:a}=e;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tc.copy(this).projectOnVector(t),this.sub(Tc)}reflect(t){return this.sub(Tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Tc=new P,of=new gn;class ie{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l)}set(t,e,n,i,s,r,o,a,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],u=n[7],d=n[2],h=n[5],m=n[8],_=i[0],y=i[3],p=i[6],g=i[1],M=i[4],w=i[7],S=i[2],A=i[5],E=i[8];return s[0]=r*_+o*g+a*S,s[3]=r*y+o*M+a*A,s[6]=r*p+o*w+a*E,s[1]=l*_+c*g+u*S,s[4]=l*y+c*M+u*A,s[7]=l*p+c*w+u*E,s[2]=d*_+h*g+m*S,s[5]=d*y+h*M+m*A,s[8]=d*p+h*w+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],u=c*r-o*l,d=o*a-c*s,h=l*s-r*a,m=e*u+n*d+i*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(i*l-c*n)*_,t[2]=(o*n-i*r)*_,t[3]=d*_,t[4]=(c*e-i*a)*_,t[5]=(i*s-o*e)*_,t[6]=h*_,t[7]=(n*a-l*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+t,-i*l,i*a,-i*(-l*r+a*o)+o+e,0,0,1),this}scale(t,e){return di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ec.makeScale(t,e)),this}rotate(t){return di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ec.makeRotation(-t)),this}translate(t,e){return di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ec.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Ec=new ie,af=new ie().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),lf=new ie().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function W0(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:af,fromXYZ:lf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:af,fromXYZ:lf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var ge=W0();function Ni(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function yr(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var or;class su{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(or===void 0)or=lo("canvas");or.width=t.width,or.height=t.height;let i=or.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=or}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ni(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Ni(e[n]/255)*255);else e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var X0=0;class bo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(Ac(i[r].image));else s.push(Ac(i[r]))}else s=Ac(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function Ac(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return su.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return jt("Texture: Unable to serialize Texture."),{}}var q0=0,Rc=new P;class Qe extends xi{constructor(t=Qe.DEFAULT_IMAGE,e=Qe.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=Qe.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Ls(),this.name="",this.source=new bo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rc).x}get height(){return this.source.getSize(Rc).y}get depth(){return this.source.getSize(Rc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=300;Qe.DEFAULT_ANISOTROPY=1;class Le{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,o=0.1,a=t.elements,l=a[0],c=a[4],u=a[8],d=a[1],h=a[5],m=a[9],_=a[2],y=a[6],p=a[10];if(Math.abs(c-d)<0.01&&Math.abs(u-_)<0.01&&Math.abs(m-y)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(u+_)<0.1&&Math.abs(m+y)<0.1&&Math.abs(l+h+p-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,w=(h+1)/2,S=(p+1)/2,A=(c+d)/4,E=(u+_)/4,f=(m+y)/4;if(M>w&&M>S)if(M<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(M),i=A/n,s=E/n;else if(w>S)if(w<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(w),n=A/i,s=f/i;else if(S<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(S),n=E/s,i=f/s;return this.set(n,i,s,e),this}let g=Math.sqrt((y-m)*(y-m)+(u-_)*(u-_)+(d-c)*(d-c));if(Math.abs(g)<0.001)g=1;return this.x=(y-m)/g,this.y=(u-_)/g,this.z=(d-c)/g,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ru extends xi{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Qe({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=t,a.height=e,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new bo(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vn extends ru{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class ja extends Qe{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ou extends Qe{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ee{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,o,a,l,c,u,d,h,m,_,y){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l,c,u,d,h,m,_,y)}set(t,e,n,i,s,r,o,a,l,c,u,d,h,m,_,y){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=a,p[2]=l,p[6]=c,p[10]=u,p[14]=d,p[3]=h,p[7]=m,p[11]=_,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ar.setFromMatrixColumn(t,0).length(),s=1/ar.setFromMatrixColumn(t,1).length(),r=1/ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=r*c,h=r*u,m=o*c,_=o*u;e[0]=a*c,e[4]=-a*u,e[8]=l,e[1]=h+m*l,e[5]=d-_*l,e[9]=-o*a,e[2]=_-d*l,e[6]=m+h*l,e[10]=r*a}else if(t.order==="YXZ"){let d=a*c,h=a*u,m=l*c,_=l*u;e[0]=d+_*o,e[4]=m*o-h,e[8]=r*l,e[1]=r*u,e[5]=r*c,e[9]=-o,e[2]=h*o-m,e[6]=_+d*o,e[10]=r*a}else if(t.order==="ZXY"){let d=a*c,h=a*u,m=l*c,_=l*u;e[0]=d-_*o,e[4]=-r*u,e[8]=m+h*o,e[1]=h+m*o,e[5]=r*c,e[9]=_-d*o,e[2]=-r*l,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let d=r*c,h=r*u,m=o*c,_=o*u;e[0]=a*c,e[4]=m*l-h,e[8]=d*l+_,e[1]=a*u,e[5]=_*l+d,e[9]=h*l-m,e[2]=-l,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let d=r*a,h=r*l,m=o*a,_=o*l;e[0]=a*c,e[4]=_-d*u,e[8]=m*u+h,e[1]=u,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=h*u+m,e[10]=d-_*u}else if(t.order==="XZY"){let d=r*a,h=r*l,m=o*a,_=o*l;e[0]=a*c,e[4]=-u,e[8]=l*c,e[1]=d*u+_,e[5]=r*c,e[9]=h*u-m,e[2]=m*u-h,e[6]=o*c,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Y0,t,Z0)}lookAt(t,e,n){let i=this.elements;if(Rn.subVectors(t,e),Rn.lengthSq()===0)Rn.z=1;if(Rn.normalize(),Zi.crossVectors(n,Rn),Zi.lengthSq()===0){if(Math.abs(n.z)===1)Rn.x+=0.0001;else Rn.z+=0.0001;Rn.normalize(),Zi.crossVectors(n,Rn)}return Zi.normalize(),da.crossVectors(Rn,Zi),i[0]=Zi.x,i[4]=da.x,i[8]=Rn.x,i[1]=Zi.y,i[5]=da.y,i[9]=Rn.y,i[2]=Zi.z,i[6]=da.z,i[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],u=n[5],d=n[9],h=n[13],m=n[2],_=n[6],y=n[10],p=n[14],g=n[3],M=n[7],w=n[11],S=n[15],A=i[0],E=i[4],f=i[8],b=i[12],C=i[1],N=i[5],I=i[9],V=i[13],O=i[2],F=i[6],X=i[10],Q=i[14],B=i[3],et=i[7],G=i[11],Y=i[15];return s[0]=r*A+o*C+a*O+l*B,s[4]=r*E+o*N+a*F+l*et,s[8]=r*f+o*I+a*X+l*G,s[12]=r*b+o*V+a*Q+l*Y,s[1]=c*A+u*C+d*O+h*B,s[5]=c*E+u*N+d*F+h*et,s[9]=c*f+u*I+d*X+h*G,s[13]=c*b+u*V+d*Q+h*Y,s[2]=m*A+_*C+y*O+p*B,s[6]=m*E+_*N+y*F+p*et,s[10]=m*f+_*I+y*X+p*G,s[14]=m*b+_*V+y*Q+p*Y,s[3]=g*A+M*C+w*O+S*B,s[7]=g*E+M*N+w*F+S*et,s[11]=g*f+M*I+w*X+S*G,s[15]=g*b+M*V+w*Q+S*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],l=t[13],c=t[2],u=t[6],d=t[10],h=t[14],m=t[3],_=t[7],y=t[11],p=t[15],g=a*h-l*d,M=o*h-l*u,w=o*d-a*u,S=r*h-l*c,A=r*d-a*c,E=r*u-o*c;return e*(_*g-y*M+p*w)-n*(m*g-y*S+p*A)+i*(m*M-_*S+p*E)-s*(m*w-_*A+y*E)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],a=t[2],l=t[6],c=t[10];return e*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],u=t[9],d=t[10],h=t[11],m=t[12],_=t[13],y=t[14],p=t[15],g=e*o-n*r,M=e*a-i*r,w=e*l-s*r,S=n*a-i*o,A=n*l-s*o,E=i*l-s*a,f=c*_-u*m,b=c*y-d*m,C=c*p-h*m,N=u*y-d*_,I=u*p-h*_,V=d*p-h*y,O=g*V-M*I+w*N+S*C-A*b+E*f;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/O;return t[0]=(o*V-a*I+l*N)*F,t[1]=(i*I-n*V-s*N)*F,t[2]=(_*E-y*A+p*S)*F,t[3]=(d*A-u*E-h*S)*F,t[4]=(a*C-r*V-l*b)*F,t[5]=(e*V-i*C+s*b)*F,t[6]=(y*w-m*E-p*M)*F,t[7]=(c*E-d*w+h*M)*F,t[8]=(r*I-o*C+l*f)*F,t[9]=(n*C-e*I-s*f)*F,t[10]=(m*A-_*w+p*g)*F,t[11]=(u*w-c*A-h*g)*F,t[12]=(o*b-r*N-a*f)*F,t[13]=(e*N-n*b+i*f)*F,t[14]=(_*M-m*S-y*g)*F,t[15]=(c*S-u*M+d*g)*F,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:o,z:a}=t,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=e,l=s+s,c=r+r,u=o+o,d=s*l,h=s*c,m=s*u,_=r*c,y=r*u,p=o*u,g=a*l,M=a*c,w=a*u,{x:S,y:A,z:E}=n;return i[0]=(1-(_+p))*S,i[1]=(h+w)*S,i[2]=(m-M)*S,i[3]=0,i[4]=(h-w)*A,i[5]=(1-(d+p))*A,i[6]=(y+g)*A,i[7]=0,i[8]=(m+M)*E,i[9]=(y-g)*E,i[10]=(1-(d+_))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=ar.set(i[0],i[1],i[2]).length(),o=ar.set(i[4],i[5],i[6]).length(),a=ar.set(i[8],i[9],i[10]).length();if(s<0)r=-r;jn.copy(this);let l=1/r,c=1/o,u=1/a;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=c,jn.elements[5]*=c,jn.elements[6]*=c,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),h=(n+i)/(n-i),m,_;if(a)m=s/(r-s),_=r*s/(r-s);else if(o===2000)m=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===2001)m=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),h=-(n+i)/(n-i),m,_;if(a)m=1/(r-s),_=r/(r-s);else if(o===2000)m=-2/(r-s),_=-(r+s)/(r-s);else if(o===2001)m=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var ar=new P,jn=new Ee,Y0=new P(0,0,0),Z0=new P(1,1,1),Zi=new P,da=new P,Rn=new P,cf=new Ee,hf=new gn;class pi{constructor(t=0,e=0,n=0,i=pi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],u=i[2],d=i[6],h=i[10];switch(e){case"XYZ":if(this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,h),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ae(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,h),this._z=Math.atan2(a,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-u,h),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(d,h),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ae(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(o,h);break;case"XZY":if(this._z=Math.asin(-ae(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,h),this._y=0;break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hf.setFromEuler(this),this.setFromQuaternion(hf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pi.DEFAULT_ORDER="XYZ";class Qa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var $0=0,uf=new P,lr=new gn,Ri=new Ee,fa=new P,Kr=new P,J0=new P,K0=new gn,df=new P(1,0,0),ff=new P(0,1,0),pf=new P(0,0,1),mf={type:"added"},j0={type:"removed"},cr={type:"childadded",child:null},Cc={type:"childremoved",child:null},Pc=!0,Ic=!0;class mn extends xi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mn.DEFAULT_UP.clone();let t=new P,e=new pi,n=new gn,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ie}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=Pc,this.matrixWorldAutoUpdate=Ic,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(df,t)}rotateY(t){return this.rotateOnAxis(ff,t)}rotateZ(t){return this.rotateOnAxis(pf,t)}translateOnAxis(t,e){return uf.copy(t).applyQuaternion(this.quaternion),this.position.add(uf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(df,t)}translateY(t){return this.translateOnAxis(ff,t)}translateZ(t){return this.translateOnAxis(pf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)fa.copy(t);else fa.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ri.lookAt(Kr,fa,this.up);else Ri.lookAt(fa,Kr,this.up);if(this.quaternion.setFromRotationMatrix(Ri),i)Ri.extractRotation(i.matrixWorld),lr.setFromRotationMatrix(Ri),this.quaternion.premultiply(lr.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Kt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mf),cr.child=t,this.dispatchEvent(cr),cr.child=null;else Kt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(j0),Cc.child=t,this.dispatchEvent(Cc),Cc.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld);return t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mf),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,t,J0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,K0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(t);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let u=a[l];s(t.shapes,u)}else s(t.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),l=r(t.textures),c=r(t.images),u=r(t.shapes),d=r(t.skeletons),h=r(t.animations),m=r(t.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(d.length>0)n.skeletons=d;if(h.length>0)n.animations=h;if(m.length>0)n.nodes=m}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic=t}}mn.DEFAULT_UP=new P(0,1,0);class _e extends mn{constructor(){super();this.isGroup=!0,this.type="Group"}}var Q0={type:"move"};class So{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let _ of t.hand.values()){let y=e.getJointPose(_,n),p=this._getHandJoint(l,_);if(y!==null)p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius;p.visible=y!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),h=0.02,m=0.005;if(l.inputState.pinching&&d>h+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&d<=h-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(a!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(o!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(Q0)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},vs={h:0,s:0,l:0};function Dc(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class ce{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ge.workingColorSpace){if(t=eu(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Dc(r,s,t+0.3333333333333333),this.g=Dc(r,s,t),this.b=Dc(r,s,t-0.3333333333333333)}return ge.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)jt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=zp[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else jt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return ge.workingToColorSpace(an.copy(this),t),Math.round(ae(an.r*255,0,255))*65536+Math.round(ae(an.g*255,0,255))*256+Math.round(ae(an.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(an.copy(this),e);let{r:n,g:i,b:s}=an,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let u=r-o;switch(l=c<=0.5?u/(r+o):u/(2-r-o),r){case n:a=(i-s)/u+(i<s?6:0);break;case i:a=(s-n)/u+2;break;case s:a=(n-i)/u+4;break}a/=6}return t.h=a,t.s=l,t.l=c,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t="srgb"){ge.workingToColorSpace(an.copy(this),t);let{r:e,g:n,b:i}=an;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(Qn),t.getHSL(vs),Qn.s===0)Qn.h=vs.h;if(vs.s===0)vs.h=Qn.h;let n=ro(Qn.h,vs.h,e),i=ro(Qn.s,vs.s,e),s=ro(Qn.l,vs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var an=new ce;ce.NAMES=zp;class Rr extends mn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var ti=new P,Ci=new P,Lc=new P,Pi=new P,hr=new P,ur=new P,gf=new P,Nc=new P,Uc=new P,Oc=new P,Fc=new Le,Bc=new Le,kc=new Le;class Li{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ti.subVectors(t,e),i.cross(ti);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ti.subVectors(i,e),Ci.subVectors(n,e),Lc.subVectors(t,e);let r=ti.dot(ti),o=ti.dot(Ci),a=ti.dot(Lc),l=Ci.dot(Ci),c=Ci.dot(Lc),u=r*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,h=(l*a-o*c)*d,m=(r*c-o*a)*d;return s.set(1-h-m,m,h)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Pi)===null)return!1;return Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,i,s,r,o,a){if(this.getBarycoord(t,e,n,i,Pi)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Pi.x),a.addScaledVector(r,Pi.y),a.addScaledVector(o,Pi.z),a}static getInterpolatedAttribute(t,e,n,i,s,r){return Fc.setScalar(0),Bc.setScalar(0),kc.setScalar(0),Fc.fromBufferAttribute(t,e),Bc.fromBufferAttribute(t,n),kc.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Fc,s.x),r.addScaledVector(Bc,s.y),r.addScaledVector(kc,s.z),r}static isFrontFacing(t,e,n,i){return ti.subVectors(n,e),Ci.subVectors(t,e),ti.cross(Ci).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ti.cross(Ci).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Li.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Li.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Li.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Li.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Li.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;hr.subVectors(i,n),ur.subVectors(s,n),Nc.subVectors(t,n);let a=hr.dot(Nc),l=ur.dot(Nc);if(a<=0&&l<=0)return e.copy(n);Uc.subVectors(t,i);let c=hr.dot(Uc),u=ur.dot(Uc);if(c>=0&&u<=c)return e.copy(i);let d=a*u-c*l;if(d<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),e.copy(n).addScaledVector(hr,r);Oc.subVectors(t,s);let h=hr.dot(Oc),m=ur.dot(Oc);if(m>=0&&h<=m)return e.copy(s);let _=h*l-a*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(ur,o);let y=c*m-h*u;if(y<=0&&u-c>=0&&h-m>=0)return gf.subVectors(s,i),o=(u-c)/(u-c+(h-m)),e.copy(i).addScaledVector(gf,o);let p=1/(y+_+d);return r=_*p,o=d*p,e.copy(n).addScaledVector(hr,r).addScaledVector(ur,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Fi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(t.isMesh===!0)t.getVertexPosition(r,ei);else ei.fromBufferAttribute(s,r);ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();pa.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();pa.copy(n.boundingBox)}pa.applyMatrix4(t.matrixWorld),this.union(pa)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(jr),ma.subVectors(this.max,jr),dr.subVectors(t.a,jr),fr.subVectors(t.b,jr),pr.subVectors(t.c,jr),!zc(t_,dr,fr,pr,ma))return!1;$i.subVectors(fr,dr),Ji.subVectors(pr,fr),ys.subVectors(dr,pr);let e=[0,-$i.z,$i.y,0,-Ji.z,Ji.y,0,-ys.z,ys.y,$i.z,0,-$i.x,Ji.z,0,-Ji.x,ys.z,0,-ys.x,-$i.y,$i.x,0,-Ji.y,Ji.x,0,-ys.y,ys.x,0];if(!zc(e,dr,fr,pr,ma))return!1;return ga.crossVectors($i,Ji),e=[ga.x,ga.y,ga.z],zc(e,dr,fr,pr,ma)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(ei).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Ii=[new P,new P,new P,new P,new P,new P,new P,new P],ei=new P,pa=new Fi,dr=new P,fr=new P,pr=new P,$i=new P,Ji=new P,ys=new P,jr=new P,ma=new P,ga=new P,bs=new P,t_=[1,0,0,0,1,0,0,0,1];function zc(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){bs.fromArray(t,r);let a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=e.dot(bs),c=n.dot(bs),u=i.dot(bs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var He=new P,_a=new ht,e_=0;class fi extends xi{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:e_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?nu(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):kp(t,this.array)}}class tl extends fi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class el extends fi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class De extends fi{constructor(t,e,n){super(new Float32Array(t),e,n)}}var n_=new Fi,Qr=new P,Gc=new P;class Ns{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else n_.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);let e=Qr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(Qr,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Gc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(Gc)),this.expandByPoint(Qr.copy(t.center).sub(Gc));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var i_=0,kn=new Ee,Hc=new mn,mr=new P,Cn=new Fi,to=new Fi,hi=new P,xa=new P,va=new P;class bn extends xi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((E0(t))?el:tl)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ie().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return Hc.lookAt(t),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new De(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Fi;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Cn.setFromBufferAttribute(s),this.morphTargetsRelative)xa.addVectors(this.boundingBox.min,Cn.min),va.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(xa),this.boundingBox.expandByPoint(va);else this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ns;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];if(to.setFromBufferAttribute(o),this.morphTargetsRelative)xa.addVectors(Cn.min,to.min),va.addVectors(Cn.max,to.max),Cn.expandByPoint(xa),Cn.expandByPoint(va);else Cn.expandByPoint(to.min),Cn.expandByPoint(to.max)}Cn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)hi.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(hi));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(hi.fromBufferAttribute(o,l),a)mr.fromBufferAttribute(t,l),hi.add(mr);i=Math.max(i,n.distanceToSquared(hi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new fi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let b=0;b<n.count;b++)o[b]=new P,a[b]=new P;let c=new P,u=new P,d=new P,h=new ht,m=new ht,_=new ht,y=new P,p=new P;function g(b,C,N){l[b]=l[C]=l[N]=1,c.fromBufferAttribute(n,b),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,N),h.fromBufferAttribute(s,b),m.fromBufferAttribute(s,C),_.fromBufferAttribute(s,N),u.sub(c),d.sub(c),m.sub(h),_.sub(h);let I=1/(m.x*_.y-_.x*m.y);if(!isFinite(I))return;y.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(I),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(I),o[b].add(y),o[C].add(y),o[N].add(y),a[b].add(p),a[C].add(p),a[N].add(p)}let M=this.groups;if(M.length===0)M=[{start:0,count:t.count}];for(let b=0,C=M.length;b<C;++b){let N=M[b],{start:I,count:V}=N;for(let O=I,F=Math.min(t.count,I+V);O<F;O+=3)g(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let w=new P,S=new P,A=new P,E=new P;function f(b){A.fromBufferAttribute(i,b),E.copy(A);let C=o[b];if(w.copy(C),w.sub(A.multiplyScalar(A.dot(C))).normalize(),w.lengthSq()===0){if(Math.abs(E.x)<0.9)w.set(1,0,0);else w.set(0,1,0);w.crossVectors(E,w).normalize()}S.crossVectors(E,C);let I=S.dot(a[b])<0?-1:1;r.setXYZW(b,w.x,w.y,w.z,I)}for(let b=0,C=n.count;b<C;++b)if(l[b])f(b);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new P,s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P;if(t)for(let d=0,h=t.count;d<h;d+=3){let m=t.getX(d+0),_=t.getX(d+1),y=t.getX(d+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),o.fromBufferAttribute(n,m),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),o.add(c),a.add(c),l.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let d=0,h=e.count;d<h;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(o,a){let{array:l,itemSize:c,normalized:u}=o,d=new l.constructor(a.length*c),h=0,m=0;for(let _=0,y=a.length;_<y;_++){if(o.isInterleavedBufferAttribute)h=a[_]*o.data.stride+o.offset;else h=a[_]*c;for(let p=0;p<c;p++)d[m++]=l[h++]}return new fi(d,c,u)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new bn,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=t(a,n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,u=l.length;c<u;c++){let d=l[c],h=t(d,n);a.push(h)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)t[l]=a[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let a in n){let l=n[a];t.data.attributes[a]=l.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let u=0,d=l.length;u<d;u++){let h=l[u];c.push(h.toJSON(t.data))}if(c.length>0)i[a]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)t.data.boundingSphere=o.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],u=s[l];for(let d=0,h=u.length;d<h;d++)c.push(u[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=t.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Vc=new P,s_=new P,r_=new ie;class zn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Vc.subVectors(n,e).cross(s_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Vc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||r_.getNormalMatrix(t),i=this.coplanarPoint(Vc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var o_=0;class ns extends xi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new ce().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new zn().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ht().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Di=new P,Wc=new P,ya=new P,ba=new P;class Mo{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){Wc.copy(t).add(e).multiplyScalar(0.5),ya.copy(e).sub(t).normalize(),ba.copy(this.origin).sub(Wc);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(ya),o=ba.dot(this.direction),a=-ba.dot(ya),l=ba.lengthSq(),c=Math.abs(1-r*r),u,d,h,m;if(c>0)if(u=r*a-o,d=r*o-a,m=s*c,u>=0)if(d>=-m)if(d<=m){let _=1/c;u*=_,d*=_,h=u*(u+r*d+2*o)+d*(r*u+d+2*a)+l}else d=s,u=Math.max(0,-(r*d+o)),h=-u*u+d*(d+2*a)+l;else d=-s,u=Math.max(0,-(r*d+o)),h=-u*u+d*(d+2*a)+l;else if(d<=-m)u=Math.max(0,-(-r*s+o)),d=u>0?-s:Math.min(Math.max(-s,-a),s),h=-u*u+d*(d+2*a)+l;else if(d<=m)u=0,d=Math.min(Math.max(-s,-a),s),h=d*(d+2*a)+l;else u=Math.max(0,-(r*s+o)),d=u>0?s:Math.min(Math.max(-s,-a),s),h=-u*u+d*(d+2*a)+l;else d=r>0?-s:s,u=Math.max(0,-(r*d+o)),h=-u*u+d*(d+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(Wc).addScaledVector(ya,d);return h}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),i=Di.dot(Di)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,e);return this.at(o,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;if(l>=0)n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l;else n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l;if(c>=0)s=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c;else s=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)o=(t.min.z-d.z)*u,a=(t.max.z-d.z)*u;else o=(t.max.z-d.z)*u,a=(t.min.z-d.z)*u;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,u=t.x-r.x,d=t.y-r.y,h=t.z-r.z,m=e.x-r.x,_=e.y-r.y,y=e.z-r.z,p=n.x-r.x,g=n.y-r.y,M=n.z-r.z,w=Math.abs(a),S=Math.abs(l),A=Math.abs(c),E,f,b,C,N,I,V,O,F,X,Q,B;if(w>=S&&w>=A)if(b=a,I=u,F=m,B=p,a>=0)E=l,f=c,C=d,N=h,V=_,O=y,X=g,Q=M;else E=c,f=l,C=h,N=d,V=y,O=_,X=M,Q=g;else if(S>=A)if(b=l,I=d,F=_,B=g,l>=0)E=c,f=a,C=h,N=u,V=y,O=m,X=M,Q=p;else E=a,f=c,C=u,N=h,V=m,O=y,X=p,Q=M;else if(b=c,I=h,F=y,B=M,c>=0)E=a,f=l,C=u,N=d,V=m,O=_,X=p,Q=g;else E=l,f=a,C=d,N=u,V=_,O=m,X=g,Q=p;if(b===0)return null;let et=E/b,G=f/b,Y=1/b,Tt=C-et*I,Mt=N-G*I,K=V-et*F,at=O-G*F,Dt=X-et*B,lt=Q-G*B,ut=Dt*at-lt*K,dt=Tt*lt-Mt*Dt,$t=K*Mt-at*Tt;if(i){if(ut<0||dt<0||$t<0)return null}else if((ut<0||dt<0||$t<0)&&(ut>0||dt>0||$t>0))return null;let kt=ut+dt+$t;if(kt===0)return null;let Ut=Y*(ut*I+dt*F+$t*B);if(kt>0?Ut<0:Ut>0)return null;return this.at(Ut/kt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Cr extends ns{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var _f=new Ee,Ss=new Mo,Sa=new Ns,xf=new P,Ma=new P,wa=new P,Ta=new P,vf=new P,yf=new P,bf=new P,Ea=new ht,Aa=new ht,Ra=new ht,Xc=new Le,Ca=new Le,Sf=new P,Pa=new P;class Fe extends mn{constructor(t=new bn,e=new Cr){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ca.setScalar(0);for(let l=0,c=r.length;l<c;l++){let u=a[l];if(u===0)continue;if(Xc.fromBufferAttribute(r[l],e),o)Ca.addScaledVector(Xc,u);else Ca.addScaledVector(Xc.sub(n),u)}n.add(Ca)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Ss.copy(t.ray).recast(t.near),Sa.containsPoint(Ss.origin)===!1){if(Ss.intersectSphere(Sa,xf)===null)return;if(Ss.origin.distanceToSquared(xf)>(t.far-t.near)**2)return}if(_f.copy(s).invert(),Ss.copy(t.ray).applyMatrix4(_f),n.boundingBox!==null){if(Ss.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Ss)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,{groups:d,drawRange:h}=s;if(o!==null)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){let y=d[m],p=r[y.materialIndex],g=Math.max(y.start,h.start),M=Math.min(o.count,Math.min(y.start+y.count,h.start+h.count));for(let w=g,S=M;w<S;w+=3){let A=o.getX(w),E=o.getX(w+1),f=o.getX(w+2);if(i=Ia(this,p,t,n,l,c,u,A,E,f),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=y.materialIndex,e.push(i)}}else{let m=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let y=m,p=_;y<p;y+=3){let g=o.getX(y),M=o.getX(y+1),w=o.getX(y+2);if(i=Ia(this,r,t,n,l,c,u,g,M,w),i)i.faceIndex=Math.floor(y/3),e.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){let y=d[m],p=r[y.materialIndex],g=Math.max(y.start,h.start),M=Math.min(a.count,Math.min(y.start+y.count,h.start+h.count));for(let w=g,S=M;w<S;w+=3){let A=w,E=w+1,f=w+2;if(i=Ia(this,p,t,n,l,c,u,A,E,f),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=y.materialIndex,e.push(i)}}else{let m=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let y=m,p=_;y<p;y+=3){let g=y,M=y+1,w=y+2;if(i=Ia(this,r,t,n,l,c,u,g,M,w),i)i.faceIndex=Math.floor(y/3),e.push(i)}}}}function a_(t,e,n,i,s,r,o,a){let l;if(e.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,e.side===0,a);if(l===null)return null;Pa.copy(a),Pa.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Pa);if(c<n.near||c>n.far)return null;return{distance:c,point:Pa.clone(),object:t}}function Ia(t,e,n,i,s,r,o,a,l,c){t.getVertexAttribute("position",a,Ma),t.getVertexAttribute("position",l,wa),t.getVertexAttribute("position",c,Ta);let u=a_(t,e,n,i,Ma,wa,Ta,Sf);if(u){let d=new P;if(Li.getBarycoord(Sf,Ma,wa,Ta,d),s)t.getVertexAttribute("uv",a,Ea),t.getVertexAttribute("uv",l,Aa),t.getVertexAttribute("uv",c,Ra),u.uv=new ht().addScaledVector(Ea,d.x).addScaledVector(Aa,d.y).addScaledVector(Ra,d.z);if(r)t.getVertexAttribute("uv1",a,Ea),t.getVertexAttribute("uv1",l,Aa),t.getVertexAttribute("uv1",c,Ra),u.uv1=new ht().addScaledVector(Ea,d.x).addScaledVector(Aa,d.y).addScaledVector(Ra,d.z);if(o){if(t.getVertexAttribute("normal",a,vf),t.getVertexAttribute("normal",l,yf),t.getVertexAttribute("normal",c,bf),u.normal=new P().addScaledVector(vf,d.x).addScaledVector(yf,d.y).addScaledVector(bf,d.z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let h={a,b:l,c,normal:new P,materialIndex:0};Li.getNormal(Ma,wa,Ta,h.normal),u.face=h,u.barycoord=d}return u}class nl extends Qe{constructor(t=null,e=1,n=1,i,s,r,o,a,l=1003,c=1003,u,d){super(null,r,o,a,l,c,i,s,u,d);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class za extends fi{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var gr=new Ee,Mf=new Ee,Da=[],wf=new Fi,l_=new Ee,eo=new Fe,no=new Ns;class il extends Fe{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new za(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,l_)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new Fi;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),wf.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ns;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),no.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(no)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(no.copy(this.boundingSphere),no.applyMatrix4(n),t.ray.intersectsSphere(no)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,gr),Mf.multiplyMatrices(n,gr),eo.matrixWorld=Mf,eo.raycast(t,Da);for(let r=0,o=Da.length;r<o;r++){let a=Da[r];a.instanceId=s,a.object=this,e.push(a)}Da.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new za(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new nl(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*t;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Ms=new Ns,c_=new ht(0.5,0.5),La=new P;class Ts{constructor(t=new zn,e=new zn,n=new zn,i=new zn,s=new zn,r=new zn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],d=s[6],h=s[7],m=s[8],_=s[9],y=s[10],p=s[11],g=s[12],M=s[13],w=s[14],S=s[15];if(i[0].setComponents(l-r,h-c,p-m,S-g).normalize(),i[1].setComponents(l+r,h+c,p+m,S+g).normalize(),i[2].setComponents(l+o,h+u,p+_,S+M).normalize(),i[3].setComponents(l-o,h-u,p-_,S-M).normalize(),n)i[4].setComponents(a,d,y,w).normalize(),i[5].setComponents(l-a,h-d,p-y,S-w).normalize();else if(i[4].setComponents(l-a,h-d,p-y,S-w).normalize(),e===2000)i[5].setComponents(l+a,h+d,p+y,S+w).normalize();else if(e===2001)i[5].setComponents(a,d,y,w).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);let e=c_.distanceTo(t.center);return Ms.radius=0.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(La.x=i.normal.x>0?t.max.x:t.min.x,La.y=i.normal.y>0?t.max.y:t.min.y,La.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(La)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Tf=new Ee;class sl{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(Tf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Ts;n[i].setFromProjectionMatrix(Tf,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Ts;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new sl().copy(this)}}class rl extends Qe{constructor(t=[],e=301,n,i,s,r,o,a,l,c){super(t,e,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ol extends Qe{constructor(t,e,n,i,s,r,o,a,l){super(t,e,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class is extends Qe{constructor(t,e,n=1014,i,s,r,o=1003,a=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class al extends is{constructor(t,e=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,o,a,l);this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class ll extends Qe{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Wn extends bn{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],u=[],d=0,h=0;m("z","y","x",-1,-1,n,e,t,r,s,0),m("z","y","x",1,-1,n,e,-t,r,s,1),m("x","z","y",1,1,t,n,e,i,r,2),m("x","z","y",1,-1,t,n,-e,i,r,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(u,2));function m(_,y,p,g,M,w,S,A,E,f,b){let C=w/E,N=S/f,I=w/2,V=S/2,O=A/2,F=E+1,X=f+1,Q=0,B=0,et=new P;for(let G=0;G<X;G++){let Y=G*N-V;for(let Tt=0;Tt<F;Tt++){let Mt=Tt*C-I;et[_]=Mt*g,et[y]=Y*M,et[p]=O,l.push(et.x,et.y,et.z),et[_]=0,et[y]=0,et[p]=A>0?1:-1,c.push(et.x,et.y,et.z),u.push(Tt/E),u.push(1-G/f),Q+=1}}for(let G=0;G<f;G++)for(let Y=0;Y<E;Y++){let Tt=d+Y+F*G,Mt=d+Y+F*(G+1),K=d+(Y+1)+F*(G+1),at=d+(Y+1)+F*G;a.push(Tt,Mt,at),a.push(Mt,K,at),B+=6}o.addGroup(h,B,b),h+=B,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Pr extends bn{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],d=[],h=[],m=0,_=[],y=n/2,p=0;if(g(),r===!1){if(t>0)M(!0);if(e>0)M(!1)}this.setIndex(c),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(h,2));function g(){let w=new P,S=new P,A=0,E=(e-t)/n;for(let f=0;f<=s;f++){let b=[],C=f/s,N=C*(e-t)+t;for(let I=0;I<=i;I++){let V=I/i,O=V*a+o,F=Math.sin(O),X=Math.cos(O);S.x=N*F,S.y=-C*n+y,S.z=N*X,u.push(S.x,S.y,S.z),w.set(F,E,X).normalize(),d.push(w.x,w.y,w.z),h.push(V,1-C),b.push(m++)}_.push(b)}for(let f=0;f<i;f++)for(let b=0;b<s;b++){let C=_[b][f],N=_[b+1][f],I=_[b+1][f+1],V=_[b][f+1];if(t>0||b!==0)c.push(C,N,V),A+=3;if(e>0||b!==s-1)c.push(N,I,V),A+=3}l.addGroup(p,A,0),p+=A}function M(w){let S=m,A=new ht,E=new P,f=0,b=w===!0?t:e,C=w===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,y*C,0),d.push(0,C,0),h.push(0.5,0.5),m++;let N=m;for(let I=0;I<=i;I++){let O=I/i*a+o,F=Math.cos(O),X=Math.sin(O);E.x=b*X,E.y=y*C,E.z=b*F,u.push(E.x,E.y,E.z),d.push(0,C,0),A.x=F*0.5+0.5,A.y=X*0.5*C+0.5,h.push(A.x,A.y),m++}for(let I=0;I<i;I++){let V=S+I,O=N+I;if(w===!0)c.push(O,O+1,V);else c.push(O+1,O,V);f+=3}l.addGroup(p,f,w===!0?1:2),p+=f}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,h=(r-c)/d;return(i+h)/(s-1)}getTangent(t,e){let i=t-0.0001,s=t+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=e||(r.isVector2?new ht:new P);return a.copy(o).sub(r).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],s=[],r=[],o=new P,a=new Ee;for(let h=0;h<=t;h++){let m=h/t;i[h]=this.getTangentAt(m,new P)}s[0]=new P,r[0]=new P;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(u<=l)l=u,n.set(0,1,0);if(d<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),o.crossVectors(i[h-1],i[h]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ae(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(a.makeRotationAxis(o,m))}r[h].crossVectors(i[h],s[h])}if(e===!0){let h=Math.acos(ae(s[0].dot(s[t]),-1,1));if(h/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0)h=-h;for(let m=1;m<=t;m++)s[m].applyMatrix4(a.makeRotationAxis(i[m],h*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class wo extends Xn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(t,e=new ht){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=a-this.aX,h=l-this.aY;a=d*c-h*u+this.aX,l=d*u+h*c+this.aY}return n.set(a,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class au extends wo{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function lu(){let t=0,e=0,n=0,i=0;function s(r,o,a,l){t=r,e=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,m*=u,s(o,a,h,m)},calc:function(r){let o=r*r,a=o*r;return t+e*r+n*o+i*a}}}var Ef=new P,Af=new P,qc=new lu,Yc=new lu,Zc=new lu;class In extends Xn{constructor(t=[],e=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else Af.subVectors(i[0],i[1]).add(i[0]),l=Af;let u=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else Ef.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Ef;if(this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?0.5:0.25,m=Math.pow(l.distanceToSquared(u),h),_=Math.pow(u.distanceToSquared(d),h),y=Math.pow(d.distanceToSquared(c),h);if(_<0.0001)_=1;if(m<0.0001)m=_;if(y<0.0001)y=_;qc.initNonuniformCatmullRom(l.x,u.x,d.x,c.x,m,_,y),Yc.initNonuniformCatmullRom(l.y,u.y,d.y,c.y,m,_,y),Zc.initNonuniformCatmullRom(l.z,u.z,d.z,c.z,m,_,y)}else if(this.curveType==="catmullrom")qc.initCatmullRom(l.x,u.x,d.x,c.x,this.tension),Yc.initCatmullRom(l.y,u.y,d.y,c.y,this.tension),Zc.initCatmullRom(l.z,u.z,d.z,c.z,this.tension);return n.set(qc.calc(a),Yc.calc(a),Zc.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Rf(t,e,n,i,s){let r=(i-e)*0.5,o=(s-n)*0.5,a=t*t,l=t*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*t+n}function h_(t,e){let n=1-t;return n*n*e}function u_(t,e){return 2*(1-t)*t*e}function d_(t,e){return t*t*e}function oo(t,e,n,i){return h_(t,e)+u_(t,n)+d_(t,i)}function f_(t,e){let n=1-t;return n*n*n*e}function p_(t,e){let n=1-t;return 3*n*n*t*e}function m_(t,e){return 3*(1-t)*t*t*e}function g_(t,e){return t*t*t*e}function ao(t,e,n,i,s){return f_(t,e)+p_(t,n)+m_(t,i)+g_(t,s)}class cl extends Xn{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(ao(t,i.x,s.x,r.x,o.x),ao(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class cu extends Xn{constructor(t=new P,e=new P,n=new P,i=new P){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(ao(t,i.x,s.x,r.x,o.x),ao(t,i.y,s.y,r.y,o.y),ao(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hl extends Xn{constructor(t=new ht,e=new ht){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ul extends Xn{constructor(t=new P,e=new P){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dl extends Xn{constructor(t=new ht,e=new ht,n=new ht){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(oo(t,i.x,s.x,r.x),oo(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fl extends Xn{constructor(t=new P,e=new P,n=new P){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(oo(t,i.x,s.x,r.x),oo(t,i.y,s.y,r.y),oo(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pl extends Xn{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Rf(o,a.x,l.x,c.x,u.x),Rf(o,a.y,l.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var Ga=Object.freeze({__proto__:null,ArcCurve:au,CatmullRomCurve3:In,CubicBezierCurve:cl,CubicBezierCurve3:cu,EllipseCurve:wo,LineCurve:hl,LineCurve3:ul,QuadraticBezierCurve:dl,QuadraticBezierCurve3:fl,SplineCurve:pl});class ml extends Xn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ga[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,a=r.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];if(n&&n.equals(c))continue;e.push(c),n=c}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ga[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class co extends ml{constructor(t){super();if(this.type="Path",this.currentPoint=new ht,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new hl(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new dl(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let o=new cl(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new pl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+o,e+a,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,s,r,o,a),this}absellipse(t,e,n,i,s,r,o,a){let l=new wo(t,e,n,i,s,r,o,a);if(this.curves.length>0){let u=l.getPoint(0);if(!u.equals(this.currentPoint))this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ss extends co{constructor(t){super(t);this.uuid=Ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new co().fromJSON(i))}return this}}function __(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=Gp(t,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i)r=S_(t,e,r,n);if(t.length>80*n){a=t[0],l=t[1];let u=a,d=l;for(let h=n;h<s;h+=n){let m=t[h],_=t[h+1];if(m<a)a=m;if(_<l)l=_;if(m>u)u=m;if(_>d)d=_}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return ho(r,o,n,a,l,c,0),o}function Gp(t,e,n,i,s){let r;if(s===L_(t,e,n,i)>0)for(let o=e;o<n;o+=i)r=Cf(o/i|0,t[o],t[o+1],r);else for(let o=n-i;o>=e;o-=i)r=Cf(o/i|0,t[o],t[o+1],r);if(r&&Mr(r,r.next))fo(r),r=r.next;return r}function Es(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(Mr(n,n.next)||Ue(n.prev,n,n.next)===0)){if(fo(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function ho(t,e,n,i,s,r,o){if(!t)return;if(!o&&r)A_(t,i,s,r);let a=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(r?v_(t,i,s,r):x_(t)){e.push(l.i,t.i,c.i),fo(t),t=c.next,a=c.next;continue}if(t=c,t===a){if(!o)ho(Es(t),e,n,i,s,r,1);else if(o===1)t=y_(Es(t),e),ho(t,e,n,i,s,r,2);else if(o===2)b_(t,e,n,i,s,r);break}}}function x_(t){let e=t.prev,n=t,i=t.next;if(Ue(e,n,i)>=0)return!1;let s=e.x,r=n.x,o=i.x,a=e.y,l=n.y,c=i.y,u=Math.min(s,r,o),d=Math.min(a,l,c),h=Math.max(s,r,o),m=Math.max(a,l,c),_=i.next;while(_!==e){if(_.x>=u&&_.x<=h&&_.y>=d&&_.y<=m&&io(s,a,r,l,o,c,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function v_(t,e,n,i){let s=t.prev,r=t,o=t.next;if(Ue(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,h=o.y,m=Math.min(a,l,c),_=Math.min(u,d,h),y=Math.max(a,l,c),p=Math.max(u,d,h),g=Jc(m,_,e,n,i),M=Jc(y,p,e,n,i),{prevZ:w,nextZ:S}=t;while(w&&w.z>=g&&S&&S.z<=M){if(w.x>=m&&w.x<=y&&w.y>=_&&w.y<=p&&w!==s&&w!==o&&io(a,u,l,d,c,h,w.x,w.y)&&Ue(w.prev,w,w.next)>=0)return!1;if(w=w.prevZ,S.x>=m&&S.x<=y&&S.y>=_&&S.y<=p&&S!==s&&S!==o&&io(a,u,l,d,c,h,S.x,S.y)&&Ue(S.prev,S,S.next)>=0)return!1;S=S.nextZ}while(w&&w.z>=g){if(w.x>=m&&w.x<=y&&w.y>=_&&w.y<=p&&w!==s&&w!==o&&io(a,u,l,d,c,h,w.x,w.y)&&Ue(w.prev,w,w.next)>=0)return!1;w=w.prevZ}while(S&&S.z<=M){if(S.x>=m&&S.x<=y&&S.y>=_&&S.y<=p&&S!==s&&S!==o&&io(a,u,l,d,c,h,S.x,S.y)&&Ue(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function y_(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!Mr(i,s)&&Vp(i,n,n.next,s)&&uo(i,s)&&uo(s,i))e.push(i.i,n.i,s.i),fo(n),fo(n.next),n=t=s;n=n.next}while(n!==t);return Es(n)}function b_(t,e,n,i,s,r){let o=t;do{let a=o.next.next;while(a!==o.prev){if(o.i!==a.i&&P_(o,a)){let l=Wp(o,a);o=Es(o,o.next),l=Es(l,l.next),ho(o,e,n,i,s,r,0),ho(l,e,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==t)}function S_(t,e,n,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:t.length,c=Gp(t,a,l,i,!1);if(c===c.next)c.steiner=!0;s.push(C_(c))}s.sort(M_);for(let r=0;r<s.length;r++)n=w_(s[r],n);return n}function M_(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function w_(t,e){let n=T_(t,e);if(!n)return e;let i=Wp(n,t);return Es(i,i.next),Es(n,n.next)}function T_(t,e){let n=e,{x:i,y:s}=t,r=-1/0,o;if(Mr(t,n))return n;do{if(Mr(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,o=n.x<n.next.x?n:n.next,d===i)return o}}n=n.next}while(n!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Hp(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(uo(n,t)&&(d<u||d===u&&(n.x>o.x||n.x===o.x&&E_(o,n))))o=n,u=d}n=n.next}while(n!==a);return o}function E_(t,e){return Ue(t.prev,t,e.prev)<0&&Ue(e.next,t,t.next)<0}function A_(t,e,n,i){let s=t;do{if(s.z===0)s.z=Jc(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,R_(s)}function R_(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let o=i,a=0;for(let c=0;c<n;c++)if(a++,o=o.nextZ,!o)break;let l=n;while(a>0||l>0&&o){if(a!==0&&(l===0||!o||i.z<=o.z))s=i,i=i.nextZ,a--;else s=o,o=o.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=o}r.nextZ=null,n*=2}while(e>1);return t}function Jc(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function C_(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function Hp(t,e,n,i,s,r,o,a){return(s-o)*(e-a)>=(t-o)*(r-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function io(t,e,n,i,s,r,o,a){return!(t===o&&e===a)&&Hp(t,e,n,i,s,r,o,a)}function P_(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!I_(t,e)&&(uo(t,e)&&uo(e,t)&&D_(t,e)&&(Ue(t.prev,t,e.prev)||Ue(t,e.prev,e))||Mr(t,e)&&Ue(t.prev,t,t.next)>0&&Ue(e.prev,e,e.next)>0)}function Ue(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Mr(t,e){return t.x===e.x&&t.y===e.y}function Vp(t,e,n,i){let s=Ua(Ue(t,e,n)),r=Ua(Ue(t,e,i)),o=Ua(Ue(n,i,t)),a=Ua(Ue(n,i,e));if(s!==r&&o!==a)return!0;if(s===0&&Na(t,n,e))return!0;if(r===0&&Na(t,i,e))return!0;if(o===0&&Na(n,t,i))return!0;if(a===0&&Na(n,e,i))return!0;return!1}function Na(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Ua(t){return t>0?1:t<0?-1:0}function I_(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Vp(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function uo(t,e){return Ue(t.prev,t,t.next)<0?Ue(t,e,t.next)>=0&&Ue(t,t.prev,e)>=0:Ue(t,e,t.prev)<0||Ue(t,t.next,e)<0}function D_(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function Wp(t,e){let n=Kc(t.i,t.x,t.y),i=Kc(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Cf(t,e,n,i){let s=Kc(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function fo(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function Kc(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function L_(t,e,n,i){let s=0;for(let r=e,o=n-i;r<n;r+=i)s+=(t[o]-t[r])*(t[r+1]+t[o+1]),o=r;return s}class Xp{static triangulate(t,e,n=2){return __(t,e,n)}}class ws{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return ws.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Pf(t),If(n,t);let r=t.length;e.forEach(Pf);for(let a=0;a<e.length;a++)i.push(r),r+=e[a].length,If(n,e[a]);let o=Xp.triangulate(n,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}}function Pf(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function If(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class gl extends bn{constructor(t=new ss([new ht(0.5,0.5),new ht(-0.5,0.5),new ht(-0.5,-0.5),new ht(0.5,-0.5)]),e={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];r(l)}this.setAttribute("position",new De(i,3)),this.setAttribute("uv",new De(s,2)),this.computeVertexNormals();function r(o){let a=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:0.2,m=e.bevelSize!==void 0?e.bevelSize:h-0.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:N_,M,w=!1,S,A,E,f;if(p){M=p.getSpacedPoints(c),w=!0,d=!1;let tt=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(c,tt),A=new P,E=new P,f=new P}if(!d)y=0,h=0,m=0,_=0;let b=o.extractPoints(l),{shape:C,holes:N}=b;if(!ws.isClockWise(C))C=C.reverse();for(let tt=0,ot=N.length;tt<ot;tt++){let ft=N[tt];if(ws.isClockWise(ft))N[tt]=ft.reverse()}function V(tt){let wt=tt[0];for(let Et=1;Et<=tt.length;Et++){let Ht=Et%tt.length,Vt=tt[Ht],le=Vt.x-wt.x,de=Vt.y-wt.y,ve=le*le+de*de,L=Math.max(Math.abs(Vt.x),Math.abs(Vt.y),Math.abs(wt.x),Math.abs(wt.y)),We=0.000000000000000000010000000000000001*L*L;if(ve<=We){tt.splice(Ht,1),Et--;continue}wt=Vt}}V(C),N.forEach(V);let O=N.length,F=C;for(let tt=0;tt<O;tt++){let ot=N[tt];C=C.concat(ot)}function X(tt,ot,ft){if(!ot)Kt("ExtrudeGeometry: vec does not exist");return tt.clone().addScaledVector(ot,ft)}let Q=C.length;function B(tt,ot,ft){let wt,Et,Ht,Vt=tt.x-ot.x,le=tt.y-ot.y,de=ft.x-tt.x,ve=ft.y-tt.y,L=Vt*Vt+le*le,We=Vt*ve-le*de;if(Math.abs(We)>Number.EPSILON){let re=Math.sqrt(L),Be=Math.sqrt(de*de+ve*ve),vt=ot.x-le/re,Me=ot.y+Vt/re,Jt=ft.x-ve/Be,ne=ft.y+de/Be,Xe=((Jt-vt)*ve-(ne-Me)*de)/(Vt*ve-le*de);wt=vt+Vt*Xe-tt.x,Et=Me+le*Xe-tt.y;let T=wt*wt+Et*Et;if(T<=2)return new ht(wt,Et);else Ht=Math.sqrt(T/2)}else{let re=!1;if(Vt>Number.EPSILON){if(de>Number.EPSILON)re=!0}else if(Vt<-Number.EPSILON){if(de<-Number.EPSILON)re=!0}else if(Math.sign(le)===Math.sign(ve))re=!0;if(re)wt=-le,Et=Vt,Ht=Math.sqrt(L);else wt=Vt,Et=le,Ht=Math.sqrt(L/2)}return new ht(wt/Ht,Et/Ht)}let et=[];for(let tt=0,ot=F.length,ft=ot-1,wt=tt+1;tt<ot;tt++,ft++,wt++){if(ft===ot)ft=0;if(wt===ot)wt=0;et[tt]=B(F[tt],F[ft],F[wt])}let G=[],Y,Tt=et.concat();for(let tt=0,ot=O;tt<ot;tt++){let ft=N[tt];Y=[];for(let wt=0,Et=ft.length,Ht=Et-1,Vt=wt+1;wt<Et;wt++,Ht++,Vt++){if(Ht===Et)Ht=0;if(Vt===Et)Vt=0;Y[wt]=B(ft[wt],ft[Ht],ft[Vt])}G.push(Y),Tt=Tt.concat(Y)}let Mt;if(y===0)Mt=ws.triangulateShape(F,N);else{let tt=[],ot=[];for(let ft=0;ft<y;ft++){let wt=ft/y,Et=h*Math.cos(wt*Math.PI/2),Ht=m*Math.sin(wt*Math.PI/2)+_;for(let Vt=0,le=F.length;Vt<le;Vt++){let de=X(F[Vt],et[Vt],Ht);if(dt(de.x,de.y,-Et),wt===0)tt.push(de)}for(let Vt=0,le=O;Vt<le;Vt++){let de=N[Vt];Y=G[Vt];let ve=[];for(let L=0,We=de.length;L<We;L++){let re=X(de[L],Y[L],Ht);if(dt(re.x,re.y,-Et),wt===0)ve.push(re)}if(wt===0)ot.push(ve)}}Mt=ws.triangulateShape(tt,ot)}let K=Mt.length,at=m+_;for(let tt=0;tt<Q;tt++){let ot=d?X(C[tt],Tt[tt],at):C[tt];if(!w)dt(ot.x,ot.y,0);else E.copy(S.normals[0]).multiplyScalar(ot.x),A.copy(S.binormals[0]).multiplyScalar(ot.y),f.copy(M[0]).add(E).add(A),dt(f.x,f.y,f.z)}for(let tt=1;tt<=c;tt++)for(let ot=0;ot<Q;ot++){let ft=d?X(C[ot],Tt[ot],at):C[ot];if(!w)dt(ft.x,ft.y,u/c*tt);else E.copy(S.normals[tt]).multiplyScalar(ft.x),A.copy(S.binormals[tt]).multiplyScalar(ft.y),f.copy(M[tt]).add(E).add(A),dt(f.x,f.y,f.z)}for(let tt=y-1;tt>=0;tt--){let ot=tt/y,ft=h*Math.cos(ot*Math.PI/2),wt=m*Math.sin(ot*Math.PI/2)+_;for(let Et=0,Ht=F.length;Et<Ht;Et++){let Vt=X(F[Et],et[Et],wt);dt(Vt.x,Vt.y,u+ft)}for(let Et=0,Ht=N.length;Et<Ht;Et++){let Vt=N[Et];Y=G[Et];for(let le=0,de=Vt.length;le<de;le++){let ve=X(Vt[le],Y[le],wt);if(!w)dt(ve.x,ve.y,u+ft);else dt(ve.x,ve.y+M[c-1].y,M[c-1].x+ft)}}}Dt(),lt();function Dt(){let tt=i.length/3;if(d){let ot=0,ft=Q*ot;for(let wt=0;wt<K;wt++){let Et=Mt[wt];$t(Et[2]+ft,Et[1]+ft,Et[0]+ft)}ot=c+y*2,ft=Q*ot;for(let wt=0;wt<K;wt++){let Et=Mt[wt];$t(Et[0]+ft,Et[1]+ft,Et[2]+ft)}}else{for(let ot=0;ot<K;ot++){let ft=Mt[ot];$t(ft[2],ft[1],ft[0])}for(let ot=0;ot<K;ot++){let ft=Mt[ot];$t(ft[0]+Q*c,ft[1]+Q*c,ft[2]+Q*c)}}n.addGroup(tt,i.length/3-tt,0)}function lt(){let tt=i.length/3,ot=0;ut(F,ot),ot+=F.length;for(let ft=0,wt=N.length;ft<wt;ft++){let Et=N[ft];ut(Et,ot),ot+=Et.length}n.addGroup(tt,i.length/3-tt,1)}function ut(tt,ot){let ft=tt.length;while(--ft>=0){let wt=ft,Et=ft-1;if(Et<0)Et=tt.length-1;for(let Ht=0,Vt=c+y*2;Ht<Vt;Ht++){let le=Q*Ht,de=Q*(Ht+1),ve=ot+wt+le,L=ot+Et+le,We=ot+Et+de,re=ot+wt+de;kt(ve,L,We,re)}}}function dt(tt,ot,ft){a.push(tt),a.push(ot),a.push(ft)}function $t(tt,ot,ft){Ut(tt),Ut(ot),Ut(ft);let wt=i.length/3,Et=g.generateTopUV(n,i,wt-3,wt-2,wt-1);Xt(Et[0]),Xt(Et[1]),Xt(Et[2])}function kt(tt,ot,ft,wt){Ut(tt),Ut(ot),Ut(wt),Ut(ot),Ut(ft),Ut(wt);let Et=i.length/3,Ht=g.generateSideWallUV(n,i,Et-6,Et-3,Et-2,Et-1);Xt(Ht[0]),Xt(Ht[1]),Xt(Ht[3]),Xt(Ht[1]),Xt(Ht[2]),Xt(Ht[3])}function Ut(tt){i.push(a[tt*3+0]),i.push(a[tt*3+1]),i.push(a[tt*3+2])}function Xt(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return U_(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new Ga[i.type]().fromJSON(i);return new gl(n,t.options)}}var N_={generateTopUV:function(t,e,n,i,s){let r=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new ht(r,o),new ht(a,l),new ht(c,u)]},generateSideWallUV:function(t,e,n,i,s,r){let o=e[n*3],a=e[n*3+1],l=e[n*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],h=e[s*3],m=e[s*3+1],_=e[s*3+2],y=e[r*3],p=e[r*3+1],g=e[r*3+2];if(Math.abs(a-u)<Math.abs(o-c))return[new ht(o,1-l),new ht(c,1-d),new ht(h,1-_),new ht(y,1-g)];else return[new ht(a,1-l),new ht(u,1-d),new ht(m,1-_),new ht(p,1-g)]}};function U_(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class Dn extends bn{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,u=t/o,d=e/a,h=[],m=[],_=[],y=[];for(let p=0;p<c;p++){let g=p*d-r;for(let M=0;M<l;M++){let w=M*u-s;m.push(w,-g,0),_.push(0,0,1),y.push(M/o),y.push(1-p/a)}}for(let p=0;p<a;p++)for(let g=0;g<o;g++){let M=g+l*p,w=g+l*(p+1),S=g+1+l*(p+1),A=g+1+l*p;h.push(M,w,A),h.push(w,S,A)}this.setIndex(h),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.width,t.height,t.widthSegments,t.heightSegments)}}class _n extends bn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],u=new P,d=new P,h=[],m=[],_=[],y=[];for(let p=0;p<=n;p++){let g=[],M=p/n,w=r+M*o,S=t*Math.cos(w),A=Math.sqrt(t*t-S*S),E=0;if(p===0&&r===0)E=0.5/e;else if(p===n&&a===Math.PI)E=-0.5/e;for(let f=0;f<=e;f++){let b=f/e,C=i+b*s;u.x=-A*Math.cos(C),u.y=S,u.z=A*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),y.push(b+E,1-M),g.push(l++)}c.push(g)}for(let p=0;p<n;p++)for(let g=0;g<e;g++){let M=c[p][g+1],w=c[p][g],S=c[p+1][g],A=c[p+1][g+1];if(p!==0||r>0)h.push(M,w,A);if(p!==n-1||a<Math.PI)h.push(w,S,A)}this.setIndex(h),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Us extends bn{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],u=[],d=new P,h=new P,m=new P;for(let _=0;_<=n;_++){let y=r+_/n*o;for(let p=0;p<=i;p++){let g=p/i*s;h.x=(t+e*Math.cos(y))*Math.cos(g),h.y=(t+e*Math.cos(y))*Math.sin(g),h.z=e*Math.sin(y),l.push(h.x,h.y,h.z),d.x=t*Math.cos(g),d.y=t*Math.sin(g),m.subVectors(h,d).normalize(),c.push(m.x,m.y,m.z),u.push(p/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let y=1;y<=i;y++){let p=(i+1)*_+y-1,g=(i+1)*(_-1)+y-1,M=(i+1)*(_-1)+y,w=(i+1)*_+y;a.push(p,g,w),a.push(g,M,w)}this.setIndex(a),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Us(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Ln extends bn{constructor(t=new fl(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new P,a=new P,l=new ht,c=new P,u=[],d=[],h=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(h,2));function _(){for(let M=0;M<e;M++)y(M);y(s===!1?e:0),g(),p()}function y(M){c=t.getPointAt(M/e,c);let w=r.normals[M],S=r.binormals[M];for(let A=0;A<=i;A++){let E=A/i*Math.PI*2,f=Math.sin(E),b=-Math.cos(E);a.x=b*w.x+f*S.x,a.y=b*w.y+f*S.y,a.z=b*w.z+f*S.z,a.normalize(),d.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,u.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=e;M++)for(let w=1;w<=i;w++){let S=(i+1)*(M-1)+(w-1),A=(i+1)*M+(w-1),E=(i+1)*M+w,f=(i+1)*(M-1)+w;m.push(S,A,f),m.push(A,E,f)}}function g(){for(let M=0;M<=e;M++)for(let w=0;w<=i;w++)l.x=M/e,l.y=w/i,h.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ln(new Ga[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Os(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(Df(s))if(s.isRenderTargetTexture)jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(Df(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function hn(t){let e={};for(let n=0;n<t.length;n++){let i=Os(t[n]);for(let s in i)e[s]=i[s]}return e}function Df(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function O_(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function hu(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return ge.workingColorSpace}var qp={clone:Os,merge:hn},F_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bi extends ns{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F_,this.fragmentShader=B_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=O_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ce().setHex(i.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class uu extends Bi{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Fs extends ns{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ir extends ns{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class du extends ns{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class fu extends ns{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function _r(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function Oa(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Bs{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];if(t<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let o=n+r>>>1;if(t<e[o])r=o;else n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class pu extends Bs{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,o=2*e-n;break;case 2402:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,a=2*n-e;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,m=(n-e)/(i-e),_=m*m,y=_*m,p=-d*y+2*d*_-d*m,g=(1+d)*y+(-1.5-2*d)*_+(-0.5+d)*m+1,M=(-1-h)*y+(1.5+h)*_+0.5*m,w=h*y-h*_;for(let S=0;S!==o;++S)s[S]=p*r[c+S]+g*r[l+S]+M*r[a+S]+w*r[u+S];return s}}class mu extends Bs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=(n-e)/(i-e),u=1-c;for(let d=0;d!==o;++d)s[d]=r[l+d]*u+r[a+d]*c;return s}}class gu extends Bs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class _u extends Bs{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let m=(n-e)/(i-e),_=1-m;for(let y=0;y!==o;++y)s[y]=r[l+y]*_+r[a+y]*m;return s}let d=o*2,h=t-1;for(let m=0;m!==o;++m){let _=r[l+m],y=r[a+m],p=h*d+m*2,g=u[p],M=u[p+1],w=t*d+m*2,S=c[w],A=c[w+1],E=z_(n,e,g,S,i);s[m]=Yp(E,_,M,A,y)}return s}}function Yp(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function k_(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function z_(t,e,n,i,s){let r=(t-e)/(s-e);for(let o=0;o<8;o++){let a=Yp(r,e,n,i,s)-t;if(Math.abs(a)<0.0000000001)break;let l=k_(r,e,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class qn{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_r(e,this.TimeBufferType),this.values=_r(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_r(t.times,Array),values:_r(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(Oa(t.settings))n.settings={inTangents:_r(t.settings.inTangents,Array),outTangents:_r(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _u(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(Oa(this.settings))Lf(this.settings.inTangents,t),Lf(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(Oa(this.settings))Nf(this.settings.inTangents,t),Nf(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Kt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Kt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){Kt("KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){Kt("KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0){if(R0(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){Kt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(!i){let u=o*n,d=u-n,h=u+n;for(let m=0;m!==n;++m){let _=e[u+m];if(_!==e[d+m]||_!==e[h+m]){a=!0;break}}}else a=!0;if(a){if(o!==r){t[r]=t[o];let u=o*n,d=r*n;for(let h=0;h!==n;++h)e[d+h]=e[u+h]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)e[a+l]=e[o+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,Oa(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Lf(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function Nf(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=2301;class ks extends qn{constructor(t,e,n){super(t,e,n)}}ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=2300;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;class xu extends qn{constructor(t,e,n,i){super(t,e,n,i)}}xu.prototype.ValueTypeName="color";class vu extends qn{constructor(t,e,n,i){super(t,e,n,i)}}vu.prototype.ValueTypeName="number";class yu extends Bs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),l=t*o;for(let c=l+o;l!==c;l+=4)gn.slerpFlat(s,0,r,l-o,r,l,a);return s}}class _l extends qn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new yu(this.times,this.values,this.getValueSize(),t)}}_l.prototype.ValueTypeName="quaternion";_l.prototype.InterpolantFactoryMethodSmooth=void 0;class zs extends qn{constructor(t,e,n){super(t,e,n)}}zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=2300;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;class bu extends qn{constructor(t,e,n,i){super(t,e,n,i)}}bu.prototype.ValueTypeName="vector";class Su{constructor(t,e,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let h=l[u],m=l[u+1];if(h.global)h.lastIndex=0;if(h.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Zp=new Su;class Mu{constructor(t){if(this.manager=t!==void 0?t:Zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Mu.DEFAULT_MATERIAL_NAME="__DEFAULT";class xl extends mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}var $c=new Ee,Uf=new P,Of=new P;class vl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uf),Of.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Of),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){$c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix($c,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);e.multiply($c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var Fa=new P,Ba=new gn,ui=new P;class yl extends mn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(Fa,Ba,ui),ui.x===1&&ui.y===1&&ui.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Fa,Ba,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(Fa,Ba,ui),ui.x===1&&ui.y===1&&ui.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Fa,Ba,ui.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Ki=new P,Ff=new ht,Bf=new ht;class ln extends yl{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=Sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(so*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(so*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Ff,Bf),e.subVectors(Bf,Ff)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(so*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,e-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=t*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class $p extends vl{constructor(){super(new ln(90,1,0.5,500));this.isPointLightShadow=!0}}class bl extends xl{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $p}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Sl extends yl{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class Jp extends vl{constructor(){super(new Sl(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Ml extends xl{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Jp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var xr=-90,vr=1;class To extends mn{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ln(xr,vr,t,e);i.layers=this.layers,this.add(i);let s=new ln(xr,vr,t,e);s.layers=this.layers,this.add(s);let r=new ln(xr,vr,t,e);r.layers=this.layers,this.add(r);let o=new ln(xr,vr,t,e);o.layers=this.layers,this.add(o);let a=new ln(xr,vr,t,e);a.layers=this.layers,this.add(a);let l=new ln(xr,vr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,a]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;if(t.isWebGLRenderer===!0)y=t.state.buffers.depth.getReversed();else y=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,3,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,4,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),y&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(u,d,h),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class wu extends ln{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var Tu="\\[\\]\\.:\\/",G_=new RegExp("["+Tu+"]","g"),Eu="[^"+Tu+"]",H_="[^"+Tu.replace("\\.","")+"]",V_=/((?:WC+[\/:])*)/.source.replace("WC",Eu),W_=/(WCOD+)?/.source.replace("WCOD",H_),X_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eu),q_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eu),Y_=new RegExp("^"+V_+W_+X_+q_+"$"),Z_=["material","materials","bones","map"],ka=["__proto__","constructor","prototype"];class Kp{constructor(t,e,n){let i=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class we{constructor(t,e,n){this.path=e,this.parsedPath=n||we.parseTrackName(e),this.node=we.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new we(t,e,n);else return new we.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G_,"")}static parseTrackName(t){let e=Y_.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Z_.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=we.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ka.includes(n)||ka.includes(e.objectIndex)||ka.includes(i)||ka.includes(s)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}we.Composite=Kp;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iM=new Float32Array(1);class Eo{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ae(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){if(this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(t,n),this.phi=Math.acos(ae(e/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class jp{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}class wl extends xi{constructor(t,e=null){super();this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(this.domElement!==null)this.disconnect();this.domElement=t}disconnect(){}dispose(){}update(){}}function Au(t,e,n,i){let s=$_(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function $_(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)jt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function ym(){let t=null,e=!1,n=null,i=null;function s(r,o){i=t.requestAnimationFrame(s),n(r,o)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function J_(t){let e=new WeakMap;function n(l,c){let{array:u,usage:d}=l,h=u.byteLength,m=t.createBuffer();t.bindBuffer(c,m),t.bufferData(c,u,d),l.onUploadCallback();let _;if(u instanceof Float32Array)_=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=t.HALF_FLOAT;else if(u instanceof Uint16Array)_=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=t.SHORT;else if(u instanceof Uint32Array)_=t.UNSIGNED_INT;else if(u instanceof Int32Array)_=t.INT;else if(u instanceof Int8Array)_=t.BYTE;else if(u instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let{array:d,updateRanges:h}=c;if(t.bindBuffer(u,l),h.length===0)t.bufferSubData(u,0,d);else{h.sort(s);let m=0;for(let _=1;_<h.length;_++){let y=h[m],p=h[_];if(p.start<=y.start+y.count+1)y.count=Math.max(y.count,p.start+p.count-y.start);else++m,h[m]=p}h.length=m+1;for(let _=0,y=h.length;_<y;_++){let p=h[_];t.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=e.get(l);if(!d||d.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var K_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j_=`#ifdef USE_ALPHAHASH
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
#endif`,Q_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ex=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ix=`#ifdef USE_AOMAP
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
#endif`,sx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rx=`#ifdef USE_BATCHING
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
#endif`,ox=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ax=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hx=`#ifdef USE_IRIDESCENCE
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
#endif`,ux=`#ifdef USE_BUMPMAP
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
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yx=`#define PI 3.141592653589793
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
} // validated`,bx=`vec3 transformedNormal = objectNormal;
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
#endif`,Sx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fx=`#ifdef USE_GRADIENTMAP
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
}`,Bx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hx=`#ifdef USE_ANISOTROPY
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
#endif`,Vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yx=`PhysicalMaterial material;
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
#endif`,Zx=`uniform sampler2D dfgLUT;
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
}`,$x=`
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
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ev=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ov=`#if defined( USE_POINTS_UV )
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
#endif`,av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hv=`#if defined( USE_MORPHCOLORS )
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
#endif`,uv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dv=`#ifdef USE_MORPHTARGETS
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
#endif`,fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vv=`#ifdef USE_NORMALMAP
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
#endif`,yv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ev=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Av=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uv=`float getShadowMask() {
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
}`,Ov=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fv=`#ifdef USE_SKINNING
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
#endif`,Bv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kv=`#ifdef USE_SKINNING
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
#endif`,zv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wv=`#ifdef USE_TRANSMISSION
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
#endif`,Xv=`#ifdef USE_TRANSMISSION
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
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kv=`uniform sampler2D t2D;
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qv=`uniform float backgroundBlurriness;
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
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`#include <common>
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
}`,iy=`#if DEPTH_PACKING == 3200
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
}`,sy=`#define DISTANCE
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
}`,ry=`#define DISTANCE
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ay=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ly=`uniform float scale;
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
}`,cy=`uniform vec3 diffuse;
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
}`,hy=`#include <common>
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
}`,uy=`uniform vec3 diffuse;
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
}`,dy=`#define LAMBERT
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
}`,fy=`#define LAMBERT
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
}`,py=`#define MATCAP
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
}`,my=`#define MATCAP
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
}`,gy=`#define NORMAL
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
}`,_y=`#define NORMAL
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
}`,xy=`#define PHONG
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
}`,vy=`#define PHONG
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
}`,yy=`#define STANDARD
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
}`,by=`#define STANDARD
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
}`,Sy=`#define TOON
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
}`,My=`#define TOON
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
}`,wy=`uniform float size;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Ey=`#include <common>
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
}`,Ay=`uniform vec3 color;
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
}`,Ry=`uniform float rotation;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:K_,alphahash_pars_fragment:j_,alphamap_fragment:Q_,alphamap_pars_fragment:tx,alphatest_fragment:ex,alphatest_pars_fragment:nx,aomap_fragment:ix,aomap_pars_fragment:sx,batching_pars_vertex:rx,batching_vertex:ox,begin_vertex:ax,beginnormal_vertex:lx,bsdfs:cx,iridescence_fragment:hx,bumpmap_pars_fragment:ux,clipping_planes_fragment:dx,clipping_planes_pars_fragment:fx,clipping_planes_pars_vertex:px,clipping_planes_vertex:mx,color_fragment:gx,color_pars_fragment:_x,color_pars_vertex:xx,color_vertex:vx,common:yx,defaultnormal_vertex:bx,displacementmap_pars_vertex:Sx,displacementmap_vertex:Mx,emissivemap_fragment:wx,emissivemap_pars_fragment:Tx,colorspace_fragment:Ex,colorspace_pars_fragment:Ax,envmap_fragment:Rx,envmap_common_pars_fragment:Cx,envmap_pars_fragment:Px,envmap_pars_vertex:Ix,envmap_physical_pars_fragment:Hx,envmap_vertex:Dx,fog_vertex:Lx,fog_pars_vertex:Nx,fog_fragment:Ux,fog_pars_fragment:Ox,gradientmap_pars_fragment:Fx,lightmap_pars_fragment:Bx,lights_lambert_fragment:kx,lights_lambert_pars_fragment:zx,lights_pars_begin:Gx,lights_toon_fragment:Vx,lights_toon_pars_fragment:Wx,lights_phong_fragment:Xx,lights_phong_pars_fragment:qx,lights_physical_fragment:Yx,lights_physical_pars_fragment:Zx,lights_fragment_begin:$x,lights_fragment_maps:Jx,lights_fragment_end:Kx,lightprobes_pars_fragment:jx,logdepthbuf_fragment:Qx,logdepthbuf_pars_fragment:tv,logdepthbuf_pars_vertex:ev,logdepthbuf_vertex:nv,map_fragment:iv,map_pars_fragment:sv,map_particle_fragment:rv,map_particle_pars_fragment:ov,metalnessmap_fragment:av,metalnessmap_pars_fragment:lv,morphinstance_vertex:cv,morphcolor_vertex:hv,morphnormal_vertex:uv,morphtarget_pars_vertex:dv,morphtarget_vertex:fv,normal_fragment_begin:pv,normal_fragment_maps:mv,normal_pars_fragment:gv,normal_pars_vertex:_v,normal_vertex:xv,normalmap_pars_fragment:vv,clearcoat_normal_fragment_begin:yv,clearcoat_normal_fragment_maps:bv,clearcoat_pars_fragment:Sv,iridescence_pars_fragment:Mv,opaque_fragment:wv,packing:Tv,premultiplied_alpha_fragment:Ev,project_vertex:Av,dithering_fragment:Rv,dithering_pars_fragment:Cv,roughnessmap_fragment:Pv,roughnessmap_pars_fragment:Iv,shadowmap_pars_fragment:Dv,shadowmap_pars_vertex:Lv,shadowmap_vertex:Nv,shadowmask_pars_fragment:Uv,skinbase_vertex:Ov,skinning_pars_vertex:Fv,skinning_vertex:Bv,skinnormal_vertex:kv,specularmap_fragment:zv,specularmap_pars_fragment:Gv,tonemapping_fragment:Hv,tonemapping_pars_fragment:Vv,transmission_fragment:Wv,transmission_pars_fragment:Xv,uv_pars_fragment:qv,uv_pars_vertex:Yv,uv_vertex:Zv,worldpos_vertex:$v,background_vert:Jv,background_frag:Kv,backgroundCube_vert:jv,backgroundCube_frag:Qv,cube_vert:ty,cube_frag:ey,depth_vert:ny,depth_frag:iy,distance_vert:sy,distance_frag:ry,equirect_vert:oy,equirect_frag:ay,linedashed_vert:ly,linedashed_frag:cy,meshbasic_vert:hy,meshbasic_frag:uy,meshlambert_vert:dy,meshlambert_frag:fy,meshmatcap_vert:py,meshmatcap_frag:my,meshnormal_vert:gy,meshnormal_frag:_y,meshphong_vert:xy,meshphong_frag:vy,meshphysical_vert:yy,meshphysical_frag:by,meshtoon_vert:Sy,meshtoon_frag:My,points_vert:wy,points_frag:Ty,shadow_vert:Ey,shadow_frag:Ay,sprite_vert:Ry,sprite_frag:Cy};class Rl extends Vn{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new rl(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Wn(5,5,5),s=new Bi({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:As});s.uniforms.tEquirect.value=e;let r=new Fe(i,s),o=e.minFilter;if(e.minFilter===Ar)e.minFilter=Hn;return new To(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class Iu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new To(1,10,null),this._boxMesh=new Fe(new Wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===Rs||t.mapping===ts){if(this._cubemapMaterial===null)this._cubemapMaterial=tm(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Qp(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=tm(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Qp(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Al(t,e,n){return new Rl(t,{minFilter:Ar,generateMipmaps:e,type:_i,colorSpace:Yh,depthBuffer:n})}function Lr(t,e,n){return new Bi({name:t,uniforms:e,vertexShader:he.cube_vert,fragmentShader:n,side:cn,blending:As,depthTest:!1,depthWrite:!1})}function Qp(t){return Lr(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tm(t){return Lr(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Py=256,em=256,Iy=512;class bm{constructor(t){this._cubeMapGenerator=new Iu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(yo(6/s),16),Py),o=Math.min(2*r,em),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Al(r,!1,!1),n.texture.minFilter=Hn;let u=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=Dy();let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Rs||t.mapping===ts?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(yo(i),em),Iy);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Al(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Dy(){return Lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new ht(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},yi={basic:{uniforms:hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:hn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:hn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new ce(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:hn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:hn([Ct.points,Ct.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:hn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:hn([Ct.common,Ct.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:hn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:hn([Ct.sprite,Ct.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:hn([Ct.common,Ct.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:hn([Ct.lights,Ct.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};yi.physical={uniforms:hn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Tl={r:0,b:0,g:0},Ly=new Ee,Sm=new ie;Sm.set(-1,0,0,0,1,0,0,0,1);function Ny(t,e,n,i,s,r){let o=new ce(0),a=s===!0?0:1,l,c,u=null,d=0,h=null,m=new WeakMap,_=null;function y(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let f=E.mapping;if((f===Rs||f===ts||f===_o||f===xo)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1)E=p(A);else E=e.get(E)}return E}function p(A){let E=A.background,f=m.get(A);if(f===void 0)f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(A,f);let b=A.backgroundBlurriness;if(f.texture!==E||f.version!==E.pmremVersion||f.blurriness!==b){let C=E.image;if(!(C&&(E.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;if(_===null)_=new bm(t);if(f.renderTarget=_.fromTexture(E,b,f.renderTarget),f.texture!==E){if(f.texture!==null)f.texture.removeEventListener("dispose",f.onTextureDispose);E.addEventListener("dispose",f.onTextureDispose),f.texture=E}f.version=E.pmremVersion,f.blurriness=b}return f.renderTarget.texture}function g(A){let E=!1,f=y(A);if(f===null)w(o,a);else if(f&&f.isColor)w(f,1),E=!0;let b=t.xr.getEnvironmentBlendMode();if(b==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(b==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||E)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function M(A,E){let f=y(E);if(f&&f.isCubeTexture){if(c===void 0)c=new Fe(new Wn(1,1,1),new Bi({name:"BackgroundCubeMaterial",uniforms:Os(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(E.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Sm);if(c.material.toneMapped=ge.getTransfer(f.colorSpace)!==Ce,u!==f||d!==f.version||h!==t.toneMapping)c.material.needsUpdate=!0,u=f,d=f.version,h=t.toneMapping;c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)}else if(f&&f.isTexture){if(l===void 0)l=new Fe(new Dn(2,2),new Bi({name:"BackgroundMaterial",uniforms:Os(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ge.getTransfer(f.colorSpace)!==Ce,f.matrixAutoUpdate===!0)f.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(f.matrix),u!==f||d!==f.version||h!==t.toneMapping)l.material.needsUpdate=!0,u=f,d=f.version,h=t.toneMapping;l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)}}function w(A,E){A.getRGB(Tl,hu(t)),n.buffers.color.setClear(Tl.r,Tl.g,Tl.b,E,r)}function S(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(m=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return o},setClearColor:function(A,E=1){o.set(A),a=E,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,w(o,a)},render:g,addToRenderList:M,dispose:S}}function Uy(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(I,V,O,F,X){let Q=!1,B=d(I,F,O,V);if(r!==B)r=B,c(r.object);if(Q=m(I,F,O,X),Q)_(I,F,O,X);if(X!==null)e.update(X,t.ELEMENT_ARRAY_BUFFER);if(Q||o){if(o=!1,S(I,V,O,F),X!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(X).buffer)}}function l(){return t.createVertexArray()}function c(I){return t.bindVertexArray(I)}function u(I){return t.deleteVertexArray(I)}function d(I,V,O,F){let X=F.wireframe===!0,Q=i[V.id];if(Q===void 0)Q={},i[V.id]=Q;let B=I.isInstancedMesh===!0?I.id:0,et=Q[B];if(et===void 0)et={},Q[B]=et;let G=et[O.id];if(G===void 0)G={},et[O.id]=G;let Y=G[X];if(Y===void 0)Y=h(l()),G[X]=Y;return Y}function h(I){let V=[],O=[],F=[];for(let X=0;X<n;X++)V[X]=0,O[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:O,attributeDivisors:F,object:I,attributes:{},index:null}}function m(I,V,O,F){let X=r.attributes,Q=V.attributes,B=0,et=O.getAttributes();for(let G in et)if(et[G].location>=0){let Tt=X[G],Mt=Q[G];if(Mt===void 0){if(G==="instanceMatrix"&&I.instanceMatrix)Mt=I.instanceMatrix;if(G==="instanceColor"&&I.instanceColor)Mt=I.instanceColor}if(Tt===void 0)return!0;if(Tt.attribute!==Mt)return!0;if(Mt&&Tt.data!==Mt.data)return!0;B++}if(r.attributesNum!==B)return!0;if(r.index!==F)return!0;return!1}function _(I,V,O,F){let X={},Q=V.attributes,B=0,et=O.getAttributes();for(let G in et)if(et[G].location>=0){let Tt=Q[G];if(Tt===void 0){if(G==="instanceMatrix"&&I.instanceMatrix)Tt=I.instanceMatrix;if(G==="instanceColor"&&I.instanceColor)Tt=I.instanceColor}let Mt={};if(Mt.attribute=Tt,Tt&&Tt.data)Mt.data=Tt.data;X[G]=Mt,B++}r.attributes=X,r.attributesNum=B,r.index=F}function y(){let I=r.newAttributes;for(let V=0,O=I.length;V<O;V++)I[V]=0}function p(I){g(I,0)}function g(I,V){let O=r.newAttributes,F=r.enabledAttributes,X=r.attributeDivisors;if(O[I]=1,F[I]===0)t.enableVertexAttribArray(I),F[I]=1;if(X[I]!==V)t.vertexAttribDivisor(I,V),X[I]=V}function M(){let I=r.newAttributes,V=r.enabledAttributes;for(let O=0,F=V.length;O<F;O++)if(V[O]!==I[O])t.disableVertexAttribArray(O),V[O]=0}function w(I,V,O,F,X,Q,B){if(B===!0)t.vertexAttribIPointer(I,V,O,X,Q);else t.vertexAttribPointer(I,V,O,F,X,Q)}function S(I,V,O,F){y();let X=F.attributes,Q=O.getAttributes(),B=V.defaultAttributeValues;for(let et in Q){let G=Q[et];if(G.location>=0){let Y=X[et];if(Y===void 0){if(et==="instanceMatrix"&&I.instanceMatrix)Y=I.instanceMatrix;if(et==="instanceColor"&&I.instanceColor)Y=I.instanceColor}if(Y!==void 0){let Tt=Y.normalized,Mt=Y.itemSize,K=e.get(Y);if(K===void 0)continue;let{buffer:at,type:Dt,bytesPerElement:lt}=K,ut=Dt===t.INT||Dt===t.UNSIGNED_INT||Y.gpuType===hh;if(Y.isInterleavedBufferAttribute){let dt=Y.data,$t=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,kt=Y.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Ut=0;Ut<G.locationSize;Ut++)g(G.location+Ut,dt.meshPerAttribute);if(I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=dt.meshPerAttribute*dt.count}else for(let Ut=0;Ut<G.locationSize;Ut++)p(G.location+Ut);t.bindBuffer(t.ARRAY_BUFFER,at);for(let Ut=0;Ut<G.locationSize;Ut++)w(G.location+Ut,Mt/G.locationSize,Dt,Tt,$t*lt,(kt+Mt/G.locationSize*Ut)*lt,ut)}else{if(Y.isInstancedBufferAttribute){for(let dt=0;dt<G.locationSize;dt++)g(G.location+dt,Y.meshPerAttribute);if(I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=Y.meshPerAttribute*Y.count}else for(let dt=0;dt<G.locationSize;dt++)p(G.location+dt);t.bindBuffer(t.ARRAY_BUFFER,at);for(let dt=0;dt<G.locationSize;dt++)w(G.location+dt,Mt/G.locationSize,Dt,Tt,Mt*lt,Mt/G.locationSize*dt*lt,ut)}}else if(B!==void 0){let Tt=B[et];if(Tt!==void 0)switch(Tt.length){case 2:t.vertexAttrib2fv(G.location,Tt);break;case 3:t.vertexAttrib3fv(G.location,Tt);break;case 4:t.vertexAttrib4fv(G.location,Tt);break;default:t.vertexAttrib1fv(G.location,Tt)}}}}M()}function A(){C();for(let I in i){let V=i[I];for(let O in V){let F=V[O];for(let X in F){let Q=F[X];for(let B in Q)u(Q[B].object),delete Q[B];delete F[X]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;let V=i[I.id];for(let O in V){let F=V[O];for(let X in F){let Q=F[X];for(let B in Q)u(Q[B].object),delete Q[B];delete F[X]}}delete i[I.id]}function f(I){for(let V in i){let O=i[V];for(let F in O){let X=O[F];if(X[I.id]===void 0)continue;let Q=X[I.id];for(let B in Q)u(Q[B].object),delete Q[B];delete X[I.id]}}}function b(I){for(let V in i){let O=i[V],F=I.isInstancedMesh===!0?I.id:0,X=O[F];if(X===void 0)continue;for(let Q in X){let B=X[Q];for(let et in B)u(B[et].object),delete B[et];delete X[Q]}if(delete O[F],Object.keys(O).length===0)delete i[V]}}function C(){if(N(),o=!0,r===s)return;r=s,c(r.object)}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:N,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:p,disableUnusedAttributes:M}}function Oy(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,u){if(u===0)return;t.drawArraysInstanced(i,l,c,u),n.update(c,i,u)}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];n.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Fy(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){if(f!==Ui&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(f){let b=f===_i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(f!==ni&&f!==gi&&!b&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(f){if(f==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";f="mediump"}if(f==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);if(u!==c)jt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),g=t.getParameter(t.MAX_VERTEX_ATTRIBS),M=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),w=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:S,maxSamples:A,samples:E}}function By(t){let e=this,n=null,i=0,s=!1,r=!1,o=new zn,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||i!==0||s;return s=h,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){n=u(d,h,0)},this.setState=function(d,h,m){let{clippingPlanes:_,clipIntersection:y,clipShadows:p}=d,g=t.get(d);if(!s||_===null||_.length===0||r&&!p)if(r)u(null);else c();else{let M=r?0:i,w=M*4,S=g.clippingState||null;l.value=S,S=u(_,h,w,m);for(let A=0;A!==w;++A)S[A]=n[A];g.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function u(d,h,m,_){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,_!==!0||p===null){let g=m+y*4,M=h.matrixWorldInverse;if(a.getNormalMatrix(M),p===null||p.length<g)p=new Float32Array(g);for(let w=0,S=m;w!==y;++w,S+=4)o.copy(d[w]).applyMatrix4(M,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var nm=256,ky=3,zy=20,Mm=256,wm=16,Gy=3,Hy=new P,Vy=new ce;class Dr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Iu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:o=Hy}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:d,autoClearDepth:h,autoClearStencil:m}=a,_=t.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null)t.background=a.getClearColor(Vy);let y=new To(n,i,c);if(y.position.copy(o),y.update(a,t),a.autoClear=u,a.autoClearColor=d,a.autoClearDepth=h,a.autoClearStencil=m,t.background=_,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nm,yo(t))}_fromTexture(t,e){if(t.mapping===Rs||t.mapping===ts)this._setSize(t.image.length===0?nm:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Al(t,!1,!1),n=Math.log2(t)-ky;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Al(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=Wy(),this._integrationMaterial=Xy();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/wm);for(let r=0;r<=n;r++){let o=Dr.lodToRoughness(r,n);if(r>n-Gy)s.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let a=o>0?Math.log2(e)+0.5*Math.log2(6/(Mm*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=qy();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function Wy(){return Lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mm}u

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
	`)}function Xy(){return Lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wm}},`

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
	`)}function qy(){return Lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zy}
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
	`)}function Yy(t){let e=new WeakMap,n=new WeakMap,i=null;function s(h,m=!1){if(h===null||h===void 0)return null;if(m)return o(h);return r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===_o||m===xo)if(e.has(h)){let _=e.get(h).texture;return a(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let y=new Rl(_.height);return y.fromEquirectangularTexture(t,h),e.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,_=m===_o||m===xo,y=m===Rs||m===ts;if(_||y){let p=n.get(h),g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g){if(i===null)i=new Dr(t);return p=_?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),p.texture}else if(p!==void 0)return p.texture;else{let M=h.image;if(_&&M&&M.height>0||y&&M&&l(M)){if(i===null)i=new Dr(t);return p=_?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),h.addEventListener("dispose",u),p.texture}else return null}}}return h}function a(h,m){if(m===_o)h.mapping=Rs;else if(m===xo)h.mapping=ts;return h}function l(h){let m=0,_=6;for(let y=0;y<_;y++)if(h[y]!==void 0)m++;return m===_}function c(h){let m=h.target;m.removeEventListener("dispose",c);let _=e.get(m);if(_!==void 0)e.delete(m),_.dispose()}function u(h){let m=h.target;m.removeEventListener("dispose",u);let _=n.get(m);if(_!==void 0)n.delete(m),_.dispose()}function d(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function Zy(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)di("WebGLRenderer: "+i+" extension not supported.");return s}}}function $y(t,e,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((_)=>delete s[_]);function a(_){l(_.target)}function l(_){if(_.index!==null)e.remove(_.index);for(let p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let y=r.get(_);if(y)e.remove(y),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,y){if(s[y.id]!==void 0)return y;return y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),n.memory.geometries++,y}function u(_){let y=_.attributes;for(let p in y)e.update(y[p],t.ARRAY_BUFFER)}function d(_){let y=_.index,p=_.attributes.position,g=0;if(p===void 0)return;let M=y!==null?y.count:p.count-1,S=new(p.count>=65535?el:tl)(Math.ceil(M/3)*6,1),A=S.array;if(y!==null){let f=y.array;g=y.version;for(let b=0,C=0;b<M;b+=3){let N=f[b+0],I=f[b+1],V=f[b+2];A[C++]=N,A[C++]=I,A[C++]=I,A[C++]=V,A[C++]=V,A[C++]=N}}else{g=p.version;for(let f=0,b=0;f<M;f+=3){let C=f+0,N=f+1,I=f+2;A[b++]=C,A[b++]=N,A[b++]=N,A[b++]=I,A[b++]=I,A[b++]=C}}S.version=g;let E=r.get(_);if(E)e.remove(E);r.set(_,S)}function h(_){let y=r.get(_);if(y){let p=_.index;if(p!==null){if(y.version<p.version)d(_)}}else d(_);return r.get(_)}function m(){for(let _ in s){let y=s[_].deref();if(y!==void 0)l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function Jy(t,e,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){t.drawElements(i,h,r,d*o),n.update(h,i,1)}function c(d,h,m){if(m===0)return;t.drawElementsInstanced(i,h,r,d*o,m),n.update(h,i,m)}function u(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,m);let y=0;for(let p=0;p<m;p++)y+=h[p];n.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ky(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function jy(t,e,n){let i=new WeakMap,s=new Le;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let C=function(){f.dispose(),i.delete(a),a.removeEventListener("dispose",C)};if(h!==void 0)h.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;if(m===!0)w=1;if(_===!0)w=2;if(y===!0)w=3;let S=a.attributes.position.count*w,A=1;if(S>e.maxTextureSize)A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize;let E=new Float32Array(S*A*4*d),f=new ja(E,S,A,d);f.type=gi,f.needsUpdate=!0;let b=w*4;for(let N=0;N<d;N++){let I=p[N],V=g[N],O=M[N],F=S*A*4*N;for(let X=0;X<I.count;X++){let Q=X*b;if(m===!0)s.fromBufferAttribute(I,X),E[F+Q+0]=s.x,E[F+Q+1]=s.y,E[F+Q+2]=s.z,E[F+Q+3]=0;if(_===!0)s.fromBufferAttribute(V,X),E[F+Q+4]=s.x,E[F+Q+5]=s.y,E[F+Q+6]=s.z,E[F+Q+7]=0;if(y===!0)s.fromBufferAttribute(O,X),E[F+Q+8]=s.x,E[F+Q+9]=s.y,E[F+Q+10]=s.z,E[F+Q+11]=O.itemSize===4?s.w:1}}h={count:d,texture:f,size:new ht(S,A)},i.set(a,h),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:r}}function Qy(t,e,n,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u)e.update(h),r.set(h,u);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==u){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,u)}}if(c.isSkinnedMesh){let m=c.skeleton;if(r.get(m)!==u)m.update(),r.set(m,u)}return h}function a(){r=new WeakMap}function l(c){let u=c.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:o,dispose:a}}var t1={[ih]:"LINEAR_TONE_MAPPING",[sh]:"REINHARD_TONE_MAPPING",[rh]:"CINEON_TONE_MAPPING",[go]:"ACES_FILMIC_TONE_MAPPING",[ah]:"AGX_TONE_MAPPING",[lh]:"NEUTRAL_TONE_MAPPING",[oh]:"CUSTOM_TONE_MAPPING"};function e1(t,e,n,i,s,r){let o=new Vn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new bn;u.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new De([0,2,0,0,2,0],2));let d=new uu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Fe(u,d),m=new Sl(-1,1,1,-1,0,1),_=null,y=null,p=!1,g,M=null,w=[],S=!1,A=performance.now();this.setSize=function(E,f){if(o.setSize(E,f),a!==null)a.setSize(E,f);if(l!==null)l.setSize(E,f);for(let b=0;b<w.length;b++){let C=w[b];if(C.setSize)C.setSize(E,f)}},this.setEffects=function(E){w=E,S=w.length>0&&w[0].isRenderPass===!0;let{width:f,height:b}=o;if(w.length>0&&a===null)a=new Vn(f,b,{type:_i,depthBuffer:!1,stencilBuffer:!1}),l=new Vn(f,b,{type:_i,depthBuffer:!1,stencilBuffer:!1});let C=s===!0&&w.some((N)=>N.needsDepthTexture===!0);if(C!==(o.depthTexture!==null)){if(C===!0&&c===null){if(c=new is(f,b),r===!0)c.format=Oi,c.type=Cs}o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C}for(let N=0;N<w.length;N++){let I=w[N];if(I.setSize)I.setSize(f,b);if(C&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(E,f){if(p)return!1;if(E.toneMapping===mi&&w.length===0)return!1;if(M=f,f!==null){let{width:b,height:C}=f;if(o.width!==b||o.height!==C)this.setSize(b,C)}if(S===!1)E.setRenderTarget(o);return g=E.toneMapping,E.toneMapping=mi,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=g,p=!0;let f=performance.now(),b=(f-A)/1000;A=f;let C=o,N=a;for(let I=0;I<w.length;I++){let V=w[I];if(V.enabled===!1)continue;if(V.render(E,N,C,b),V.needsSwap!==!1)C=N,N=N===a?l:a}if(_!==E.outputColorSpace||y!==E.toneMapping){if(_=E.outputColorSpace,y=E.toneMapping,d.defines={},ge.getTransfer(_)===Ce)d.defines.SRGB_TRANSFER="";let I=t1[y];if(I)d.defines[I]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(M),E.render(h,m),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();u.dispose(),d.dispose()}}var Tm=new Qe,Em=new is(1,1),Am=new al(1),Rm=new ja,Cm=new ou,Pm=new rl,im=[],sm=[],rm=new Float32Array(16),om=new Float32Array(9),am=new Float32Array(4);function Nr(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=im[s];if(r===void 0)r=new Float32Array(s),im[s]=r;if(e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function Ye(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ze(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Cl(t,e){let n=sm[e];if(n===void 0)n=new Int32Array(e),sm[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function n1(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function i1(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ye(n,e))return;t.uniform2fv(this.addr,e),Ze(n,e)}}function s1(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Ye(n,e))return;t.uniform3fv(this.addr,e),Ze(n,e)}}function r1(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ye(n,e))return;t.uniform4fv(this.addr,e),Ze(n,e)}}function o1(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ye(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ze(n,e)}else{if(Ye(n,i))return;am.set(i),t.uniformMatrix2fv(this.addr,!1,am),Ze(n,i)}}function a1(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ye(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ze(n,e)}else{if(Ye(n,i))return;om.set(i),t.uniformMatrix3fv(this.addr,!1,om),Ze(n,i)}}function l1(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ye(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ze(n,e)}else{if(Ye(n,i))return;rm.set(i),t.uniformMatrix4fv(this.addr,!1,rm),Ze(n,i)}}function c1(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function h1(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ye(n,e))return;t.uniform2iv(this.addr,e),Ze(n,e)}}function u1(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Ye(n,e))return;t.uniform3iv(this.addr,e),Ze(n,e)}}function d1(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ye(n,e))return;t.uniform4iv(this.addr,e),Ze(n,e)}}function f1(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function p1(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ye(n,e))return;t.uniform2uiv(this.addr,e),Ze(n,e)}}function m1(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Ye(n,e))return;t.uniform3uiv(this.addr,e),Ze(n,e)}}function g1(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ye(n,e))return;t.uniform4uiv(this.addr,e),Ze(n,e)}}function Pl(t){if(t.version===0)t.compareFunction=Kh,t.needsUpdate=!0;return t}function _1(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=Pl(Em);else r=Tm;n.setTexture2D(e||r,s)}function x1(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||Cm,s)}function v1(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=Pl(Am);else r=Pm;n.setTextureCube(e||r,s)}function y1(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||Rm,s)}function b1(t){switch(t){case 5126:return n1;case 35664:return i1;case 35665:return s1;case 35666:return r1;case 35674:return o1;case 35675:return a1;case 35676:return l1;case 5124:case 35670:return c1;case 35667:case 35671:return h1;case 35668:case 35672:return u1;case 35669:case 35673:return d1;case 5125:return f1;case 36294:return p1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return y1}}function S1(t,e){t.uniform1fv(this.addr,e)}function M1(t,e){let n=Nr(e,this.size,2);t.uniform2fv(this.addr,n)}function w1(t,e){let n=Nr(e,this.size,3);t.uniform3fv(this.addr,n)}function T1(t,e){let n=Nr(e,this.size,4);t.uniform4fv(this.addr,n)}function E1(t,e){let n=Nr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function A1(t,e){let n=Nr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function R1(t,e){let n=Nr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function C1(t,e){t.uniform1iv(this.addr,e)}function P1(t,e){t.uniform2iv(this.addr,e)}function I1(t,e){t.uniform3iv(this.addr,e)}function D1(t,e){t.uniform4iv(this.addr,e)}function L1(t,e){t.uniform1uiv(this.addr,e)}function N1(t,e){t.uniform2uiv(this.addr,e)}function U1(t,e){t.uniform3uiv(this.addr,e)}function O1(t,e){t.uniform4uiv(this.addr,e)}function F1(t,e,n){let i=this.cache,s=e.length,r=Cl(n,s);if(!Ye(i,r))t.uniform1iv(this.addr,r),Ze(i,r);let o;if(this.type===t.SAMPLER_2D_SHADOW)o=Pl(Em);else o=Tm;for(let a=0;a!==s;++a)n.setTexture2D(e[a]||o,r[a])}function B1(t,e,n){let i=this.cache,s=e.length,r=Cl(n,s);if(!Ye(i,r))t.uniform1iv(this.addr,r),Ze(i,r);for(let o=0;o!==s;++o)n.setTexture3D(e[o]||Cm,r[o])}function k1(t,e,n){let i=this.cache,s=e.length,r=Cl(n,s);if(!Ye(i,r))t.uniform1iv(this.addr,r),Ze(i,r);let o;if(this.type===t.SAMPLER_CUBE_SHADOW)o=Pl(Am);else o=Pm;for(let a=0;a!==s;++a)n.setTextureCube(e[a]||o,r[a])}function z1(t,e,n){let i=this.cache,s=e.length,r=Cl(n,s);if(!Ye(i,r))t.uniform1iv(this.addr,r),Ze(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||Rm,r[o])}function G1(t){switch(t){case 5126:return S1;case 35664:return M1;case 35665:return w1;case 35666:return T1;case 35674:return E1;case 35675:return A1;case 35676:return R1;case 5124:case 35670:return C1;case 35667:case 35671:return P1;case 35668:case 35672:return I1;case 35669:case 35673:return D1;case 5125:return L1;case 36294:return N1;case 36295:return U1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return k1;case 36289:case 36303:case 36311:case 36292:return z1}}class Im{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=b1(e.type)}}class Dm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G1(e.type)}}class Lm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(t,e[o.id],n)}}}var Ru=/(\w+)(\])?(\[|\.)?/g;function lm(t,e){t.seq.push(e),t.map[e.id]=e}function H1(t,e,n){let i=t.name,s=i.length;Ru.lastIndex=0;while(!0){let r=Ru.exec(i),o=Ru.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){lm(n,c===void 0?new Im(a,t,e):new Dm(a,t,e));break}else{let d=n.map[a];if(d===void 0)d=new Lm(a),lm(n,d);n=d}}}class Co{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=t.getActiveUniform(e,r),a=t.getUniformLocation(e,o.name);H1(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let o=e[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function cm(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var V1=37297,W1=0;function X1(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var hm=new ie;function q1(t){ge._getMatrix(hm,ge.workingColorSpace,t);let e=`mat3( ${hm.elements.map((n)=>n.toFixed(4))} )`;switch(ge.getTransfer(t)){case Zh:return[e,"LinearTransferOETF"];case Ce:return[e,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function um(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+X1(t.getShaderSource(e),a)}else return r}function Y1(t,e){let n=q1(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Z1={[ih]:"Linear",[sh]:"Reinhard",[rh]:"Cineon",[go]:"ACESFilmic",[ah]:"AgX",[lh]:"Neutral",[oh]:"Custom"};function $1(t,e){let n=Z1[e];if(n===void 0)return jt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var El=new P;function J1(){ge.getLuminanceCoefficients(El);let t=El.x.toFixed(4),e=El.y.toFixed(4),n=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function K1(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function j1(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function Q1(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;if(r.type===t.FLOAT_MAT2)a=2;if(r.type===t.FLOAT_MAT3)a=3;if(r.type===t.FLOAT_MAT4)a=4;n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Ro(t){return t!==""}function dm(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function fm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pu(t){return t.replace(tb,eb)}function eb(t,e){let n=he[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Pu(n)}var nb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pm(t){return t.replace(nb,ib)}function ib(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mm(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var sb={[po]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function rb(t){return sb[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ob={[ts]:"ENVMAP_MODE_REFRACTION"};function ab(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return ob[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lb={[mp]:"ENVMAP_BLENDING_MULTIPLY",[gp]:"ENVMAP_BLENDING_MIX",[_p]:"ENVMAP_BLENDING_ADD"};function cb(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return lb[t.combine]||"ENVMAP_BLENDING_NONE"}function hb(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=rb(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ab(n),d=cb(n),h=K1(n),m=j1(r),_=s.createProgram(),y,p,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ro).join(`
`),y.length>0)y+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ro).join(`
`),p.length>0)p+=`
`}else y=[mm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),p=[mm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==mi?"#define TONE_MAPPING":"",n.toneMapping!==mi?he.tonemapping_pars_fragment:"",n.toneMapping!==mi?$1("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Y1("linearToOutputTexel",n.outputColorSpace),J1(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ro).join(`
`);if(o=Pu(o),o=dm(o,n),o=fm(o,n),a=Pu(a),a=dm(a,n),a=fm(a,n),o=pm(o),a=pm(a),n.isRawShaderMaterial!==!0)g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",n.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let M=g+y+o,w=g+p+a,S=cm(s,s.VERTEX_SHADER,M),A=cm(s,s.FRAGMENT_SHADER,w);if(s.attachShader(_,S),s.attachShader(_,A),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function E(N){if(t.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(S)||"",O=s.getShaderInfoLog(A)||"",F=I.trim(),X=V.trim(),Q=O.trim(),B=!0,et=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,_,S,A);else{let G=um(s,S,"vertex"),Y=um(s,A,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+F+`
`+G+`
`+Y)}else if(F!=="")jt("WebGLProgram: Program Info Log:",F);else if(X===""||Q==="")et=!1;if(et)N.diagnostics={runnable:B,programLog:F,vertexShader:{log:X,prefix:y},fragmentShader:{log:Q,prefix:p}}}s.deleteShader(S),s.deleteShader(A),f=new Co(s,_),b=Q1(s,_)}let f;this.getUniforms=function(){if(f===void 0)E(this);return f};let b;this.getAttributes=function(){if(b===void 0)E(this);return b};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=s.getProgramParameter(_,V1);return C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=W1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=A,this}var ub=0;class Nm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new Um(t),e.set(t,n);return n}}class Um{constructor(t){this.id=ub++,this.code=t,this.usedTimes=0}}function db(t){return t===Is||t===$a||t===Ja}function fb(t,e,n,i,s,r){let o=new Qa,a=new Nm,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){if(l.add(f),f===0)return"uv";return`uv${f}`}function _(f,b,C,N,I,V){let O=N.fog,F=I.geometry,X=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?N.environment:null,Q=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,B=e.get(f.envMap||X,Q),et=h[f.type],G=i.precision;if(f.precision!==null){if(G=i.getMaxPrecision(f.precision),G!==f.precision)jt("WebGLProgram.getParameters:",f.precision,"not supported, using",G,"instead.")}let Y=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Tt=Y!==void 0?Y.length:0,Mt=0;if(F.morphAttributes.position!==void 0)Mt=1;if(F.morphAttributes.normal!==void 0)Mt=2;if(F.morphAttributes.color!==void 0)Mt=3;let K,at,Dt,lt;if(et){let Rt=yi[et];K=Rt.vertexShader,at=Rt.fragmentShader}else{K=f.vertexShader,at=f.fragmentShader;let Rt=a.getVertexShaderStage(f),fe=a.getFragmentShaderStage(f);a.update(f,Rt,fe),Dt=Rt.id,lt=fe.id}let ut=t.getRenderTarget(),dt=t.state.buffers.depth.getReversed(),$t=I.isInstancedMesh===!0,kt=I.isBatchedMesh===!0,Ut=!!f.map,Xt=!!f.matcap,tt=!!B,ot=tt&&B.isPMREMTexture===!0,ft=!!f.aoMap,wt=!!f.lightMap,Et=!!f.bumpMap&&f.wireframe===!1,Ht=!!f.normalMap,Vt=!!f.displacementMap,le=!!f.emissiveMap,de=!!f.metalnessMap,ve=!!f.roughnessMap,L=f.anisotropy>0,We=f.clearcoat>0,re=f.diffuseRoughness>0,Be=f.dispersion>0,vt=f.retroreflectivity>0,Me=f.iridescence>0,Jt=f.sheen>0,ne=f.transmission>0,Xe=L&&!!f.anisotropyMap,T=We&&!!f.clearcoatMap,x=We&&!!f.clearcoatNormalMap,k=We&&!!f.clearcoatRoughnessMap,st=re&&!!f.diffuseRoughnessMap,nt=Me&&!!f.iridescenceMap,mt=Me&&!!f.iridescenceThicknessMap,yt=Jt&&!!f.sheenColorMap,Z=Jt&&!!f.sheenRoughnessMap,j=!!f.specularMap,_t=!!f.specularColorMap,Yt=!!f.specularIntensityMap,R=ne&&!!f.transmissionMap,J=ne&&!!f.thicknessMap,it=!!f.gradientMap,pt=!!f.alphaMap,At=f.alphaTest>0,Pt=!!f.alphaHash,Lt=!!f.extensions,gt=mi;if(f.toneMapped){if(ut===null||ut.isXRRenderTarget===!0)gt=t.toneMapping}let oe=ot?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Wt={shaderID:et,shaderType:f.type,shaderName:f.name,vertexShader:K,fragmentShader:at,defines:f.defines,customVertexShaderID:Dt,customFragmentShaderID:lt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:G,batching:kt,batchingColor:kt&&I._colorsTexture!==null,instancing:$t,instancingColor:$t&&I.instanceColor!==null,instancingMorph:$t&&I.morphTexture!==null,outputColorSpace:ut===null?t.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ut,matcap:Xt,envMap:tt,envMapMode:tt&&B.mapping,envMapPMREM:ot,envMapMaxLod:ot?oe.length-1:null,envMapSize:ot?oe[0].width:null,aoMap:ft,lightMap:wt,bumpMap:Et,normalMap:Ht,displacementMap:Vt,emissiveMap:le,normalMapObjectSpace:Ht&&f.normalMapType===Rp,normalMapTangentSpace:Ht&&f.normalMapType===qh,packedNormalMap:Ht&&f.normalMapType===qh&&db(f.normalMap.format),metalnessMap:de,roughnessMap:ve,anisotropy:L,anisotropyMap:Xe,clearcoat:We,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:k,diffuseRoughness:re,diffuseRoughnessMap:st,dispersion:Be,retroreflection:vt,iridescence:Me,iridescenceMap:nt,iridescenceThicknessMap:mt,sheen:Jt,sheenColorMap:yt,sheenRoughnessMap:Z,specularMap:j,specularColorMap:_t,specularIntensityMap:Yt,transmission:ne,transmissionMap:R,thicknessMap:J,gradientMap:it,opaque:f.transparent===!1&&f.blending===mo&&f.alphaToCoverage===!1,alphaMap:pt,alphaTest:At,alphaHash:Pt,combine:f.combine,mapUv:Ut&&m(f.map.channel),aoMapUv:ft&&m(f.aoMap.channel),lightMapUv:wt&&m(f.lightMap.channel),bumpMapUv:Et&&m(f.bumpMap.channel),normalMapUv:Ht&&m(f.normalMap.channel),displacementMapUv:Vt&&m(f.displacementMap.channel),emissiveMapUv:le&&m(f.emissiveMap.channel),metalnessMapUv:de&&m(f.metalnessMap.channel),roughnessMapUv:ve&&m(f.roughnessMap.channel),anisotropyMapUv:Xe&&m(f.anisotropyMap.channel),clearcoatMapUv:T&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:Z&&m(f.sheenRoughnessMap.channel),specularMapUv:j&&m(f.specularMap.channel),specularColorMapUv:_t&&m(f.specularColorMap.channel),specularIntensityMapUv:Yt&&m(f.specularIntensityMap.channel),transmissionMapUv:R&&m(f.transmissionMap.channel),thicknessMapUv:J&&m(f.thicknessMap.channel),alphaMapUv:pt&&m(f.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ht||L),vertexNormals:!!F.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Ut||pt),fog:!!O,useFog:f.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||F.attributes.normal===void 0&&Ht===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Mt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter((Rt)=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:gt,decodeVideoTexture:Ut&&f.map.isVideoTexture===!0&&ge.getTransfer(f.map.colorSpace)===Ce,decodeVideoTextureEmissive:le&&f.emissiveMap.isVideoTexture===!0&&ge.getTransfer(f.emissiveMap.colorSpace)===Ce,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Gn,flipSided:f.side===cn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Lt&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&f.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function y(f){let b=[];if(f.shaderID)b.push(f.shaderID);else b.push(f.customVertexShaderID),b.push(f.customFragmentShaderID);if(f.defines!==void 0)for(let C in f.defines)b.push(C),b.push(f.defines[C]);if(f.isRawShaderMaterial===!1)p(b,f),g(b,f);return b.push(f.customProgramCacheKey),b.join()}function p(f,b){f.push(b.precision),f.push(b.outputColorSpace),f.push(b.envMapMode),f.push(b.envMapPMREM),f.push(b.envMapMaxLod),f.push(b.envMapSize),f.push(b.mapUv),f.push(b.alphaMapUv),f.push(b.lightMapUv),f.push(b.aoMapUv),f.push(b.bumpMapUv),f.push(b.normalMapUv),f.push(b.displacementMapUv),f.push(b.emissiveMapUv),f.push(b.metalnessMapUv),f.push(b.roughnessMapUv),f.push(b.anisotropyMapUv),f.push(b.clearcoatMapUv),f.push(b.clearcoatNormalMapUv),f.push(b.clearcoatRoughnessMapUv),f.push(b.diffuseRoughnessMapUv),f.push(b.iridescenceMapUv),f.push(b.iridescenceThicknessMapUv),f.push(b.sheenColorMapUv),f.push(b.sheenRoughnessMapUv),f.push(b.specularMapUv),f.push(b.specularColorMapUv),f.push(b.specularIntensityMapUv),f.push(b.transmissionMapUv),f.push(b.thicknessMapUv),f.push(b.combine),f.push(b.fogExp2),f.push(b.sizeAttenuation),f.push(b.morphTargetsCount),f.push(b.numSunLights),f.push(b.numDirLights),f.push(b.numPointLights),f.push(b.numSpotLights),f.push(b.numSpotLightMaps),f.push(b.numHemiLights),f.push(b.numRectAreaLights),f.push(b.numSunLightShadows),f.push(b.numDirLightShadows),f.push(b.numPointLightShadows),f.push(b.numSpotLightShadows),f.push(b.numSpotLightShadowsWithMaps),f.push(b.numLightProbeGrids),f.push(b.shadowMapType),f.push(b.toneMapping),f.push(b.numClippingPlanes),f.push(b.numClipIntersection),f.push(b.depthPacking)}function g(f,b){if(o.disableAll(),b.instancing)o.enable(0);if(b.instancingColor)o.enable(1);if(b.instancingMorph)o.enable(2);if(b.matcap)o.enable(3);if(b.envMap)o.enable(4);if(b.normalMapObjectSpace)o.enable(5);if(b.normalMapTangentSpace)o.enable(6);if(b.clearcoat)o.enable(7);if(b.iridescence)o.enable(8);if(b.alphaTest)o.enable(9);if(b.vertexColors)o.enable(10);if(b.vertexAlphas)o.enable(11);if(b.vertexUv1s)o.enable(12);if(b.vertexUv2s)o.enable(13);if(b.vertexUv3s)o.enable(14);if(b.vertexTangents)o.enable(15);if(b.anisotropy)o.enable(16);if(b.alphaHash)o.enable(17);if(b.batching)o.enable(18);if(b.dispersion)o.enable(19);if(b.retroreflection)o.enable(24);if(b.diffuseRoughness)o.enable(25);if(b.batchingColor)o.enable(20);if(b.gradientMap)o.enable(21);if(b.packedNormalMap)o.enable(22);if(b.vertexNormals)o.enable(23);if(f.push(o.mask),o.disableAll(),b.fog)o.enable(0);if(b.useFog)o.enable(1);if(b.flatShading)o.enable(2);if(b.logarithmicDepthBuffer)o.enable(3);if(b.reversedDepthBuffer)o.enable(4);if(b.skinning)o.enable(5);if(b.morphTargets)o.enable(6);if(b.morphNormals)o.enable(7);if(b.morphColors)o.enable(8);if(b.premultipliedAlpha)o.enable(9);if(b.shadowMapEnabled)o.enable(10);if(b.doubleSided)o.enable(11);if(b.flipSided)o.enable(12);if(b.useDepthPacking)o.enable(13);if(b.dithering)o.enable(14);if(b.transmission)o.enable(15);if(b.sheen)o.enable(16);if(b.opaque)o.enable(17);if(b.pointsUvs)o.enable(18);if(b.decodeVideoTexture)o.enable(19);if(b.decodeVideoTextureEmissive)o.enable(20);if(b.alphaToCoverage)o.enable(21);if(b.numLightProbeGrids>0)o.enable(22);if(b.hasPositionAttribute)o.enable(23);f.push(o.mask)}function M(f){let b=h[f.type],C;if(b){let N=yi[b];C=qp.clone(N.uniforms)}else C=f.uniforms;return C}function w(f,b){let C=u.get(b);if(C!==void 0)++C.usedTimes;else C=new hb(t,b,f,s),c.push(C),u.set(b,C);return C}function S(f){if(--f.usedTimes===0){let b=c.indexOf(f);c[b]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function A(f){a.remove(f)}function E(){a.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:M,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:E}}function pb(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);if(a===void 0)a={},t.set(o,a);return a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function mb(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function gm(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function _m(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(h){let m=0;if(h.isInstancedMesh)m+=2;if(h.isSkinnedMesh)m+=1;return m}function a(h,m,_,y,p,g){let M=t[e];if(M===void 0)M={id:h.id,object:h,geometry:m,material:_,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:p,group:g},t[e]=M;else M.id=h.id,M.object=h,M.geometry=m,M.material=_,M.materialVariant=o(h),M.groupOrder=y,M.renderOrder=h.renderOrder,M.z=p,M.group=g;return e++,M}function l(h,m,_,y,p,g,M){if(M.reversedDepth===!0)p=-p;let w=a(h,m,_,y,p,g);if(_.transmission>0)i.push(w);else if(_.transparent===!0)s.push(w);else n.push(w)}function c(h,m,_,y,p,g){let M=a(h,m,_,y,p,g);if(_.transmission>0)i.unshift(M);else if(_.transparent===!0)s.unshift(M);else n.unshift(M)}function u(h,m){if(n.length>1)n.sort(h||mb);if(i.length>1)i.sort(m||gm);if(s.length>1)s.sort(m||gm)}function d(){for(let h=e,m=t.length;h<m;h++){let _=t[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function gb(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;if(r===void 0)o=new _m,t.set(i,[o]);else if(s>=r.length)o=new _m,r.push(o);else o=r[s];return o}function n(){t=new WeakMap}return{get:e,dispose:n}}function _b(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new P,color:new ce};break;case"SpotLight":n={position:new P,direction:new P,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new ce,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":n={color:new ce,position:new P,halfWidth:new P,halfHeight:new P};break}return t[e.id]=n,n}}}function xb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var vb=0;function yb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function bb(t){let e=new _b,n=xb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Ee,o=new Ee;function a(c){let u=0,d=0,h=0,m=0,_=0,y=0,p=0,g=0,M=0,w=0,S=0,A=0,E=0,f=0,b=0,C=0;c.sort(yb);for(let I=0,V=c.length;I<V;I++){let O=c[I],{color:F,intensity:X,distance:Q}=O,B=null;if(O.shadow&&O.shadow.map)if(O.shadow.map.texture.format===Is)B=O.shadow.map.texture;else B=O.shadow.map.depthTexture||O.shadow.map.texture;if(O.isAmbientLight)u+=F.r*X,d+=F.g*X,h+=F.b*X;else if(O.isSunLight){let et=e.get(O);if(et.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,Y=n.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[_]=Y,i.sunShadowMap[_]=B;let Tt=G.getViewportCount();for(let Mt=0;Mt<Tt;Mt++)i.sunShadowMatrix[y+Mt]=G.getMatrix(Mt),i.sunShadowCascade[y+Mt]=G._cascadeData[Mt];y+=Tt,_++}i.sun[m]=et,m++}else if(O.isDirectionalLight){let et=e.get(O);if(et.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,Y=n.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.directionalShadow[p]=Y,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=O.shadow.matrix,A++}i.directional[p]=et,p++}else if(O.isSpotLight){let et=e.get(O);et.position.setFromMatrixPosition(O.matrixWorld),et.color.copy(F).multiplyScalar(X),et.distance=Q,et.coneCos=Math.cos(O.angle),et.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),et.decay=O.decay,i.spot[M]=et;let G=O.shadow;if(O.map){if(i.spotLightMap[b]=O.map,b++,G.updateMatrices(O),O.castShadow)C++}if(i.spotLightMatrix[M]=G.matrix,O.castShadow){let Y=n.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.spotShadow[M]=Y,i.spotShadowMap[M]=B,f++}M++}else if(O.isRectAreaLight){let et=e.get(O);et.color.copy(F).multiplyScalar(X),et.halfWidth.set(O.width*0.5,0,0),et.halfHeight.set(0,O.height*0.5,0),i.rectArea[w]=et,w++}else if(O.isPointLight){let et=e.get(O);if(et.color.copy(O.color).multiplyScalar(O.intensity),et.distance=O.distance,et.decay=O.decay,O.castShadow){let G=O.shadow,Y=n.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=O.shadow.matrix,E++}i.point[g]=et,g++}else if(O.isHemisphereLight){let et=e.get(O);et.skyColor.copy(O.color).multiplyScalar(X),et.groundColor.copy(O.groundColor).multiplyScalar(X),i.hemi[S]=et,S++}}if(w>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2;else i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let N=i.hash;if(N.sunLength!==m||N.directionalLength!==p||N.pointLength!==g||N.spotLength!==M||N.rectAreaLength!==w||N.hemiLength!==S||N.numSunShadows!==_||N.numDirectionalShadows!==A||N.numPointShadows!==E||N.numSpotShadows!==f||N.numSpotMaps!==b)i.sun.length=m,i.directional.length=p,i.spot.length=M,i.rectArea.length=w,i.point.length=g,i.hemi.length=S,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,N.sunLength=m,N.directionalLength=p,N.pointLength=g,N.spotLength=M,N.rectAreaLength=w,N.hemiLength=S,N.numSunShadows=_,N.numDirectionalShadows=A,N.numPointShadows=E,N.numSpotShadows=f,N.numSpotMaps=b,i.version=vb++}function l(c,u){let d=0,h=0,m=0,_=0,y=0,p=0,g=u.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let S=c[M];if(S.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),d++}else if(S.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),h++}else if(S.isSpotLight){let A=i.spot[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),_++}else if(S.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(S.width*0.5,0,0),A.halfHeight.set(0,S.height*0.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let A=i.point[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),m++}else if(S.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function xm(t){let e=new bb(t),n=[],i=[],s=[];function r(d){u.camera=d,n.length=0,i.length=0,s.length=0}function o(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function a(d){i.push(d)}function l(){e.setup(n),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(n,d)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Sb(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;if(o===void 0)a=new xm(t),e.set(s,[a]);else if(r>=o.length)a=new xm(t),o.push(a);else a=o[r];return a}function i(){e=new WeakMap}return{get:n,dispose:i}}var Mb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wb=`uniform sampler2D shadow_pass;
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
}`,Tb=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Eb=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],vm=new Ee,Ao=new P,Cu=new P;function Ab(t,e,n){let i=new Ts,s=new ht,r=new ht,o=new Le,a=new du,l=new fu,c={},u=n.maxTextureSize,d={[Tr]:cn,[cn]:Tr,[Gn]:Gn},h=new Bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Mb,fragmentShader:wb}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let _=new bn;_.setAttribute("position",new fi(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new Fe(_,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=po;let g=this.type;this.render=function(E,f,b){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(E.length===0)return;if(this.type===Ha)jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=po;let C=t.getRenderTarget(),N=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),V=t.state;if(V.setBlending(As),V.buffers.depth.getReversed()===!0)V.buffers.color.setClear(0,0,0,0);else V.buffers.color.setClear(1,1,1,1);V.buffers.depth.setTest(!0),V.setScissorTest(!1);let O=g!==this.type;if(O)f.traverse(function(F){if(F.material)if(Array.isArray(F.material))F.material.forEach((X)=>X.needsUpdate=!0);else F.material.needsUpdate=!0});for(let F=0,X=E.length;F<X;F++){let Q=E[F],B=Q.shadow;if(B===void 0){jt("WebGLShadowMap:",Q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let et=B.getFrameExtents();if(s.multiply(et),r.copy(B.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/et.x),s.x=r.x*et.x,B.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/et.y),s.y=r.y*et.y,B.mapSize.y=r.y}let G=t.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||O===!0){if(B.map!==null){if(B.map.depthTexture!==null)B.map.depthTexture.dispose(),B.map.depthTexture=null;B.map.dispose()}if(this.type===wr){if(Q.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Vn(s.x,s.y,{format:Is,type:_i,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),B.map.texture.name=Q.name+".shadowMap",B.map.depthTexture=new is(s.x,s.y,gi),B.map.depthTexture.name=Q.name+".shadowMapDepth",B.map.depthTexture.format=Ps,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Pn,B.map.depthTexture.magFilter=Pn}else{if(Q.isPointLight)B.map=new Rl(s.x),B.map.depthTexture=new al(s.x,es);else B.map=new Vn(s.x,s.y),B.map.depthTexture=new is(s.x,s.y,es);if(B.map.depthTexture.name=Q.name+".shadowMap",B.map.depthTexture.format=Ps,this.type===po)B.map.depthTexture.compareFunction=G?Jh:$h,B.map.depthTexture.minFilter=Hn,B.map.depthTexture.magFilter=Hn;else B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Pn,B.map.depthTexture.magFilter=Pn}B.camera.updateProjectionMatrix()}if(B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y))B.map.setSize(s.x,s.y);let Y=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();if(Q.isPointLight!==!0)B.updateMatrices(Q,b);let Tt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let Mt=0;Mt<Y;Mt++){let K=B.getCamera(Mt);if(Q.isPointLight){let{camera:at,matrix:Dt}=B,lt=Q.distance||at.far;if(lt!==at.far)at.far=lt,at.updateProjectionMatrix();Ao.setFromMatrixPosition(Q.matrixWorld),at.position.copy(Ao),Cu.copy(at.position),Cu.add(Tb[Mt]),at.up.copy(Eb[Mt]),at.lookAt(Cu),at.updateMatrixWorld(),Dt.makeTranslation(-Ao.x,-Ao.y,-Ao.z),vm.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),B._frustum.setFromProjectionMatrix(vm,at.coordinateSystem,at.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)t.setRenderTarget(B.map,Mt),t.clear();else{if(Mt===0)t.setRenderTarget(B.map),t.clear();let at=B.getViewport(Mt);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),V.viewport(o)}i=B.getFrustum(Mt),S(f,b,K,Q,Tt,this.type)}if(B.isPointLightShadow!==!0&&this.type===wr)M(B,b);B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,t.setRenderTarget(C,N,I)};function M(E,f){let b=e.update(y);if(h.defines.VSM_SAMPLES!==E.blurSamples)h.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new Vn(s.x,s.y,{format:Is,type:_i});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(f,null,b,h,y,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(f,null,b,m,y,null)}function w(E,f,b,C){let N=null,I=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)N=I;else if(N=b.isPointLight===!0?l:a,t.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let V=N.uuid,O=f.uuid,F=c[V];if(F===void 0)F={},c[V]=F;let X=F[O];if(X===void 0)X=N.clone(),F[O]=X,f.addEventListener("dispose",A);N=X}if(N.visible=f.visible,N.wireframe=f.wireframe,C===wr)N.side=f.shadowSide!==null?f.shadowSide:f.side;else N.side=f.shadowSide!==null?f.shadowSide:d[f.side];if(N.alphaMap=f.alphaMap,N.alphaTest=f.alphaToCoverage===!0?0.5:f.alphaTest,N.map=f.map,N.clipShadows=f.clipShadows,N.clippingPlanes=f.clippingPlanes,N.clipIntersection=f.clipIntersection,N.displacementMap=f.displacementMap,N.displacementScale=f.displacementScale,N.displacementBias=f.displacementBias,N.wireframeLinewidth=f.wireframeLinewidth,N.linewidth=f.linewidth,b.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let V=t.properties.get(N);V.light=b}return N}function S(E,f,b,C,N,I){if(E.visible===!1)return;if(E.layers.test(N)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&I===wr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let F=e.update(E),X=E.material;if(Array.isArray(X)){let Q=F.groups;for(let B=0,et=Q.length;B<et;B++){let G=Q[B],Y=X[G.materialIndex];if(Y&&Y.visible){let Tt=w(E,Y,C,I);E.onBeforeShadow(t,E,f,b,F,Tt,G),t.renderBufferDirect(b,null,F,Tt,E,G),E.onAfterShadow(t,E,f,b,F,Tt,G)}}}else if(X.visible){let Q=w(E,X,C,I);E.onBeforeShadow(t,E,f,b,F,Q,null),t.renderBufferDirect(b,null,F,Q,E,null),E.onAfterShadow(t,E,f,b,F,Q,null)}}}let O=E.children;for(let F=0,X=O.length;F<X;F++)S(O[F],f,b,C,N,I)}function A(E){E.target.removeEventListener("dispose",A);for(let b in c){let C=c[b],N=E.target.uuid;if(N in C)C[N].dispose(),delete C[N]}}}function Rb(t,e){function n(){let R=!1,J=new Le,it=null,pt=new Le(0,0,0,0);return{setMask:function(At){if(it!==At&&!R)t.colorMask(At,At,At,At),it=At},setLocked:function(At){R=At},setClear:function(At,Pt,Lt,gt,oe){if(oe===!0)At*=gt,Pt*=gt,Lt*=gt;if(J.set(At,Pt,Lt,gt),pt.equals(J)===!1)t.clearColor(At,Pt,Lt,gt),pt.copy(J)},reset:function(){R=!1,it=null,pt.set(-1,0,0,0)}}}function i(){let R=!1,J=!1,it=null,pt=null,At=null;return{setReversed:function(Pt){if(J!==Pt){let Lt=e.get("EXT_clip_control");if(Pt)Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT);else Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT);J=Pt;let gt=At;At=null,this.setClear(gt)}},getReversed:function(){return J},setTest:function(Pt){if(Pt)dt(t.DEPTH_TEST);else $t(t.DEPTH_TEST)},setMask:function(Pt){if(it!==Pt&&!R)t.depthMask(Pt),it=Pt},setFunc:function(Pt){if(J)Pt=Fp[Pt];if(pt!==Pt){switch(Pt){case lp:t.depthFunc(t.NEVER);break;case cp:t.depthFunc(t.ALWAYS);break;case hp:t.depthFunc(t.LESS);break;case nh:t.depthFunc(t.LEQUAL);break;case up:t.depthFunc(t.EQUAL);break;case dp:t.depthFunc(t.GEQUAL);break;case fp:t.depthFunc(t.GREATER);break;case pp:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}pt=Pt}},setLocked:function(Pt){R=Pt},setClear:function(Pt){if(At!==Pt){if(At=Pt,J)Pt=1-Pt;t.clearDepth(Pt)}},reset:function(){R=!1,it=null,pt=null,At=null,J=!1}}}function s(){let R=!1,J=null,it=null,pt=null,At=null,Pt=null,Lt=null,gt=null,oe=null;return{setTest:function(Wt){if(!R)if(Wt)dt(t.STENCIL_TEST);else $t(t.STENCIL_TEST)},setMask:function(Wt){if(J!==Wt&&!R)t.stencilMask(Wt),J=Wt},setFunc:function(Wt,Rt,fe){if(it!==Wt||pt!==Rt||At!==fe)t.stencilFunc(Wt,Rt,fe),it=Wt,pt=Rt,At=fe},setOp:function(Wt,Rt,fe){if(Pt!==Wt||Lt!==Rt||gt!==fe)t.stencilOp(Wt,Rt,fe),Pt=Wt,Lt=Rt,gt=fe},setLocked:function(Wt){R=Wt},setClear:function(Wt){if(oe!==Wt)t.clearStencil(Wt),oe=Wt},reset:function(){R=!1,J=null,it=null,pt=null,At=null,Pt=null,Lt=null,gt=null,oe=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,u={},d={},h={},m=new WeakMap,_=[],y=null,p=!1,g=null,M=null,w=null,S=null,A=null,E=null,f=null,b=new ce(0,0,0),C=0,N=!1,I=null,V=null,O=null,F=null,X=null,Q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,et=0,G=t.getParameter(t.VERSION);if(G.indexOf("WebGL")!==-1)et=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=et>=1;else if(G.indexOf("OpenGL ES")!==-1)et=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=et>=2;let Y=null,Tt={},Mt=t.getParameter(t.SCISSOR_BOX),K=t.getParameter(t.VIEWPORT),at=new Le().fromArray(Mt),Dt=new Le().fromArray(K);function lt(R,J,it,pt){let At=new Uint8Array(4),Pt=t.createTexture();t.bindTexture(R,Pt),t.texParameteri(R,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(R,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Lt=0;Lt<it;Lt++)if(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)t.texImage3D(J,0,t.RGBA,1,1,pt,0,t.RGBA,t.UNSIGNED_BYTE,At);else t.texImage2D(J+Lt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,At);return Pt}let ut={};ut[t.TEXTURE_2D]=lt(t.TEXTURE_2D,t.TEXTURE_2D,1),ut[t.TEXTURE_CUBE_MAP]=lt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[t.TEXTURE_2D_ARRAY]=lt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ut[t.TEXTURE_3D]=lt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(t.DEPTH_TEST),o.setFunc(nh),Ht(!1),Vt(jc),dt(t.CULL_FACE),wt(As);function dt(R){if(u[R]!==!0)t.enable(R),u[R]=!0}function $t(R){if(u[R]!==!1)t.disable(R),u[R]=!1}function kt(R,J){if(R===t.FRAMEBUFFER){if(h[t.DRAW_FRAMEBUFFER]===J&&h[t.READ_FRAMEBUFFER]===J)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,J),h[t.DRAW_FRAMEBUFFER]=J,h[t.READ_FRAMEBUFFER]=J,!0}if(h[R]===J)return!1;return t.bindFramebuffer(R,J),h[R]=J,!0}function Ut(R){if(R===t.FRAMEBUFFER)R=t.DRAW_FRAMEBUFFER;return h[R]||null}function Xt(R,J){let it=_,pt=!1;if(R){if(it=m.get(J),it===void 0)it=[],m.set(J,it);let At=R.textures;if(it.length!==At.length||it[0]!==t.COLOR_ATTACHMENT0){for(let Pt=0,Lt=At.length;Pt<Lt;Pt++)it[Pt]=t.COLOR_ATTACHMENT0+Pt;it.length=At.length,pt=!0}}else if(it[0]!==t.BACK)it[0]=t.BACK,pt=!0;if(pt)t.drawBuffers(it)}function tt(R){if(y!==R)return t.useProgram(R),y=R,!0;return!1}let ot={[Er]:t.FUNC_ADD,[Vf]:t.FUNC_SUBTRACT,[Wf]:t.FUNC_REVERSE_SUBTRACT};ot[Xf]=t.MIN,ot[qf]=t.MAX;let ft={[Yf]:t.ZERO,[Zf]:t.ONE,[$f]:t.SRC_COLOR,[Kf]:t.SRC_ALPHA,[ip]:t.SRC_ALPHA_SATURATE,[ep]:t.DST_COLOR,[Qf]:t.DST_ALPHA,[Jf]:t.ONE_MINUS_SRC_COLOR,[jf]:t.ONE_MINUS_SRC_ALPHA,[np]:t.ONE_MINUS_DST_COLOR,[tp]:t.ONE_MINUS_DST_ALPHA,[sp]:t.CONSTANT_COLOR,[rp]:t.ONE_MINUS_CONSTANT_COLOR,[op]:t.CONSTANT_ALPHA,[ap]:t.ONE_MINUS_CONSTANT_ALPHA};function wt(R,J,it,pt,At,Pt,Lt,gt,oe,Wt){if(R===As){if(p===!0)$t(t.BLEND),p=!1;return}if(p===!1)dt(t.BLEND),p=!0;if(R!==Hf){if(R!==g||Wt!==N){if(M!==Er||A!==Er)t.blendEquation(t.FUNC_ADD),M=Er,A=Er;if(Wt)switch(R){case mo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Qc:t.blendFunc(t.ONE,t.ONE);break;case th:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case eh:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Kt("WebGLState: Invalid blending: ",R);break}else switch(R){case mo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Qc:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case th:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",R);break}w=null,S=null,E=null,f=null,b.set(0,0,0),C=0,g=R,N=Wt}return}if(At=At||J,Pt=Pt||it,Lt=Lt||pt,J!==M||At!==A)t.blendEquationSeparate(ot[J],ot[At]),M=J,A=At;if(it!==w||pt!==S||Pt!==E||Lt!==f)t.blendFuncSeparate(ft[it],ft[pt],ft[Pt],ft[Lt]),w=it,S=pt,E=Pt,f=Lt;if(gt.equals(b)===!1||oe!==C)t.blendColor(gt.r,gt.g,gt.b,oe),b.copy(gt),C=oe;g=R,N=!1}function Et(R,J){R.side===Gn?$t(t.CULL_FACE):dt(t.CULL_FACE);let it=R.side===cn;if(J)it=!it;Ht(it),R.blending===mo&&R.transparent===!1?wt(As):wt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let pt=R.stencilWrite;if(a.setTest(pt),pt)a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass);de(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?dt(t.SAMPLE_ALPHA_TO_COVERAGE):$t(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(R){if(I!==R){if(R)t.frontFace(t.CW);else t.frontFace(t.CCW);I=R}}function Vt(R){if(R!==zf){if(dt(t.CULL_FACE),R!==V)if(R===jc)t.cullFace(t.BACK);else if(R===Gf)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else $t(t.CULL_FACE);V=R}function le(R){if(R!==O){if(B)t.lineWidth(R);O=R}}function de(R,J,it){if(R){if(dt(t.POLYGON_OFFSET_FILL),F!==J||X!==it){if(F=J,X=it,o.getReversed())J=-J,it=-it;t.polygonOffset(J,it)}}else $t(t.POLYGON_OFFSET_FILL)}function ve(R){if(R)dt(t.SCISSOR_TEST);else $t(t.SCISSOR_TEST)}function L(R){if(R===void 0)R=t.TEXTURE0+Q-1;if(Y!==R)t.activeTexture(R),Y=R}function We(R,J,it){if(it===void 0)if(Y===null)it=t.TEXTURE0+Q-1;else it=Y;let pt=Tt[it];if(pt===void 0)pt={type:void 0,texture:void 0},Tt[it]=pt;if(pt.type!==R||pt.texture!==J){if(Y!==it)t.activeTexture(it),Y=it;t.bindTexture(R,J||ut[R]),pt.type=R,pt.texture=J}}function re(){let R=Tt[Y];if(R!==void 0&&R.type!==void 0)t.bindTexture(R.type,null),R.type=void 0,R.texture=void 0}function Be(){try{t.compressedTexImage2D(...arguments)}catch(R){Kt("WebGLState:",R)}}function vt(){try{t.compressedTexImage3D(...arguments)}catch(R){Kt("WebGLState:",R)}}function Me(){try{t.texSubImage2D(...arguments)}catch(R){Kt("WebGLState:",R)}}function Jt(){try{t.texSubImage3D(...arguments)}catch(R){Kt("WebGLState:",R)}}function ne(){try{t.compressedTexSubImage2D(...arguments)}catch(R){Kt("WebGLState:",R)}}function Xe(){try{t.compressedTexSubImage3D(...arguments)}catch(R){Kt("WebGLState:",R)}}function T(){try{t.texStorage2D(...arguments)}catch(R){Kt("WebGLState:",R)}}function x(){try{t.texStorage3D(...arguments)}catch(R){Kt("WebGLState:",R)}}function k(){try{t.texImage2D(...arguments)}catch(R){Kt("WebGLState:",R)}}function st(){try{t.texImage3D(...arguments)}catch(R){Kt("WebGLState:",R)}}function nt(R){if(d[R]!==void 0)return d[R];else return t.getParameter(R)}function mt(R,J){if(d[R]!==J)t.pixelStorei(R,J),d[R]=J}function yt(R){if(at.equals(R)===!1)t.scissor(R.x,R.y,R.z,R.w),at.copy(R)}function Z(R){if(Dt.equals(R)===!1)t.viewport(R.x,R.y,R.z,R.w),Dt.copy(R)}function j(R,J){let it=c.get(J);if(it===void 0)it=new WeakMap,c.set(J,it);let pt=it.get(R);if(pt===void 0)pt=t.getUniformBlockIndex(J,R.name),t.uniformBlockBinding(J,pt,pt),it.set(R,pt)}function _t(R,J,it){let At=c.get(J).get(R);if(l[At]!==it)t.bindBufferBase(t.UNIFORM_BUFFER,At,it),l[At]=it}function Yt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},d={},Y=null,Tt={},h={},l={},m=new WeakMap,_=[],y=null,p=!1,g=null,M=null,w=null,S=null,A=null,E=null,f=null,b=new ce(0,0,0),C=0,N=!1,I=null,V=null,O=null,F=null,X=null,at.set(0,0,t.canvas.width,t.canvas.height),Dt.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:$t,bindFramebuffer:kt,getBoundFramebuffer:Ut,drawBuffers:Xt,useProgram:tt,setBlending:wt,setMaterial:Et,setFlipSided:Ht,setCullFace:Vt,setLineWidth:le,setPolygonOffset:de,setScissorTest:ve,activeTexture:L,bindTexture:We,unbindTexture:re,compressedTexImage2D:Be,compressedTexImage3D:vt,texImage2D:k,texImage3D:st,pixelStorei:mt,getParameter:nt,updateUBOMapping:j,uniformBlockBinding:_t,texStorage2D:T,texStorage3D:x,texSubImage2D:Me,texSubImage3D:Jt,compressedTexSubImage2D:ne,compressedTexSubImage3D:Xe,scissor:yt,viewport:Z,reset:Yt}}function Cb(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,u=new WeakMap,d=new Set,h,m=new WeakMap,_=new Set,y=new FinalizationRegistry((T)=>_.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function g(T,x){return p?new OffscreenCanvas(T,x):lo("canvas")}function M(T,x,k){let st=1,nt=Xe(T);if(nt.width>k||nt.height>k)st=k/Math.max(nt.width,nt.height);if(st<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let mt=Math.floor(st*nt.width),yt=Math.floor(st*nt.height);if(h===void 0)h=g(mt,yt);let Z=x?g(mt,yt):h;return Z.width=mt,Z.height=yt,Z.getContext("2d").drawImage(T,0,0,mt,yt),jt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+mt+"x"+yt+")."),Z}else{if("data"in T)jt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+").");return T}return T}function w(T){if(T.type===gi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return T.generateMipmaps}function S(T){t.generateMipmap(T)}function A(T){if(T.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function E(T,x,k,st,nt,mt=!1){if(T!==null){if(t[T]!==void 0)return t[T];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let yt;if(st){if(yt=e.get("EXT_texture_norm16"),!yt)jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Z=x;if(x===t.RED){if(k===t.FLOAT)Z=t.R32F;if(k===t.HALF_FLOAT)Z=t.R16F;if(k===t.UNSIGNED_BYTE)Z=t.R8;if(k===t.UNSIGNED_SHORT&&yt)Z=yt.R16_EXT;if(k===t.SHORT&&yt)Z=yt.R16_SNORM_EXT}if(x===t.RED_INTEGER){if(k===t.UNSIGNED_BYTE)Z=t.R8UI;if(k===t.UNSIGNED_SHORT)Z=t.R16UI;if(k===t.UNSIGNED_INT)Z=t.R32UI;if(k===t.BYTE)Z=t.R8I;if(k===t.SHORT)Z=t.R16I;if(k===t.INT)Z=t.R32I}if(x===t.RG){if(k===t.FLOAT)Z=t.RG32F;if(k===t.HALF_FLOAT)Z=t.RG16F;if(k===t.UNSIGNED_BYTE)Z=t.RG8;if(k===t.UNSIGNED_SHORT&&yt)Z=yt.RG16_EXT;if(k===t.SHORT&&yt)Z=yt.RG16_SNORM_EXT}if(x===t.RG_INTEGER){if(k===t.UNSIGNED_BYTE)Z=t.RG8UI;if(k===t.UNSIGNED_SHORT)Z=t.RG16UI;if(k===t.UNSIGNED_INT)Z=t.RG32UI;if(k===t.BYTE)Z=t.RG8I;if(k===t.SHORT)Z=t.RG16I;if(k===t.INT)Z=t.RG32I}if(x===t.RGB_INTEGER){if(k===t.UNSIGNED_BYTE)Z=t.RGB8UI;if(k===t.UNSIGNED_SHORT)Z=t.RGB16UI;if(k===t.UNSIGNED_INT)Z=t.RGB32UI;if(k===t.BYTE)Z=t.RGB8I;if(k===t.SHORT)Z=t.RGB16I;if(k===t.INT)Z=t.RGB32I}if(x===t.RGBA_INTEGER){if(k===t.UNSIGNED_BYTE)Z=t.RGBA8UI;if(k===t.UNSIGNED_SHORT)Z=t.RGBA16UI;if(k===t.UNSIGNED_INT)Z=t.RGBA32UI;if(k===t.BYTE)Z=t.RGBA8I;if(k===t.SHORT)Z=t.RGBA16I;if(k===t.INT)Z=t.RGBA32I}if(x===t.RGB){if(k===t.UNSIGNED_SHORT&&yt)Z=yt.RGB16_EXT;if(k===t.SHORT&&yt)Z=yt.RGB16_SNORM_EXT;if(k===t.UNSIGNED_INT_5_9_9_9_REV)Z=t.RGB9_E5;if(k===t.UNSIGNED_INT_10F_11F_11F_REV)Z=t.R11F_G11F_B10F}if(x===t.RGBA){let j=mt?Zh:ge.getTransfer(nt);if(k===t.FLOAT)Z=t.RGBA32F;if(k===t.HALF_FLOAT)Z=t.RGBA16F;if(k===t.UNSIGNED_BYTE)Z=j===Ce?t.SRGB8_ALPHA8:t.RGBA8;if(k===t.UNSIGNED_SHORT&&yt)Z=yt.RGBA16_EXT;if(k===t.SHORT&&yt)Z=yt.RGBA16_SNORM_EXT;if(k===t.UNSIGNED_SHORT_4_4_4_4)Z=t.RGBA4;if(k===t.UNSIGNED_SHORT_5_5_5_1)Z=t.RGB5_A1}if(Z===t.R16F||Z===t.R32F||Z===t.RG16F||Z===t.RG32F||Z===t.RGBA16F||Z===t.RGBA32F)e.get("EXT_color_buffer_float");return Z}function f(T,x){let k;if(T){if(x===null||x===es||x===Cs)k=t.DEPTH24_STENCIL8;else if(x===gi)k=t.DEPTH32F_STENCIL8;else if(x===vo)k=t.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(x===null||x===es||x===Cs)k=t.DEPTH_COMPONENT24;else if(x===gi)k=t.DEPTH_COMPONENT32F;else if(x===vo)k=t.DEPTH_COMPONENT16;return k}function b(T,x){if(w(T)===!0||T.isFramebufferTexture&&T.minFilter!==Pn&&T.minFilter!==Hn)return Math.log2(Math.max(x.width,x.height))+1;else if(T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return x.mipmaps.length;else return 1}function C(T){let x=new WeakRef(T);i.get(T).__ref=x,_.add(x),y.register(T,x,x)}function N(T){let x=i.get(T).__ref;if(x===void 0)return;_.delete(x),y.unregister(x)}function I(T){O(T.target)}function V(T){F(T.target)}function O(T){if(T.removeEventListener("dispose",I),N(T),Q(T),T.isVideoTexture)u.delete(T);if(T.isHTMLTexture)d.delete(T)}function F(T){T.removeEventListener("dispose",V),N(T),et(T)}function X(){for(let T of _){let x=T.deref();if(x===void 0)continue;if(x.isRenderTarget===!0)F(x);else O(x)}_.clear(),d.clear()}function Q(T){let x=i.get(T);if(x.__webglInit===void 0)return;let k=T.source,st=m.get(k);if(st){let nt=st[x.__cacheKey];if(nt.usedTimes--,nt.usedTimes===0)B(T);if(Object.keys(st).length===0)m.delete(k)}i.remove(T)}function B(T){let x=i.get(T);t.deleteTexture(x.__webglTexture);let k=T.source,st=m.get(k);delete st[x.__cacheKey],o.memory.textures--}function et(T){let x=i.get(T);if(x.__depthDisposeCallback)x.__depthDisposeCallback();let k=T.depthTexture;if(k&&k.renderTarget===T)O(k);if(T.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(x.__webglFramebuffer[nt]))for(let mt=0;mt<x.__webglFramebuffer[nt].length;mt++)t.deleteFramebuffer(x.__webglFramebuffer[nt][mt]);else t.deleteFramebuffer(x.__webglFramebuffer[nt]);if(x.__webglDepthbuffer)t.deleteRenderbuffer(x.__webglDepthbuffer[nt])}else{if(Array.isArray(x.__webglFramebuffer))for(let nt=0;nt<x.__webglFramebuffer.length;nt++)t.deleteFramebuffer(x.__webglFramebuffer[nt]);else t.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer)t.deleteRenderbuffer(x.__webglDepthbuffer);if(x.__webglMultisampledFramebuffer)t.deleteFramebuffer(x.__webglMultisampledFramebuffer);if(x.__webglColorRenderbuffer){for(let nt=0;nt<x.__webglColorRenderbuffer.length;nt++)if(x.__webglColorRenderbuffer[nt])t.deleteRenderbuffer(x.__webglColorRenderbuffer[nt])}if(x.__webglDepthRenderbuffer)t.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let st=T.textures;for(let nt=0,mt=st.length;nt<mt;nt++){let yt=i.get(st[nt]);if(yt.__webglTexture)t.deleteTexture(yt.__webglTexture),o.memory.textures--;i.remove(st[nt])}i.remove(T)}let G=0;function Y(){G=0}function Tt(){return G}function Mt(T){G=T}function K(){let T=G;if(T>=s.maxTextures)jt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures);return G+=1,T}function at(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function Dt(T,x){let k=i.get(T);if(T.isVideoTexture)Jt(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){let st=T.image;if(st===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(k,T,x);return}}else if(T.isExternalTexture)k.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,k.__webglTexture,t.TEXTURE0+x)}function lt(T,x){let k=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){wt(k,T,x);return}else if(T.isExternalTexture)k.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,k.__webglTexture,t.TEXTURE0+x)}function ut(T,x){let k=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){wt(k,T,x);return}n.bindTexture(t.TEXTURE_3D,k.__webglTexture,t.TEXTURE0+x)}function dt(T,x){let k=i.get(T);if(T.version>0&&k.__version!==T.version){Et(k,T,x);return}n.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+x)}let $t={[xp]:t.REPEAT,[Va]:t.CLAMP_TO_EDGE,[vp]:t.MIRRORED_REPEAT},kt={[Pn]:t.NEAREST,[Wa]:t.NEAREST_MIPMAP_NEAREST,[ch]:t.NEAREST_MIPMAP_LINEAR,[Hn]:t.LINEAR,[yp]:t.LINEAR_MIPMAP_NEAREST,[Ar]:t.LINEAR_MIPMAP_LINEAR},Ut={[Cp]:t.NEVER,[Kh]:t.ALWAYS,[Pp]:t.LESS,[$h]:t.LEQUAL,[Ip]:t.EQUAL,[Jh]:t.GEQUAL,[Dp]:t.GREATER,[Lp]:t.NOTEQUAL};function Xt(T,x){let{magFilter:k,minFilter:st}=x;if(x.type===gi&&x.format!==Ps&&x.format!==Oi&&e.has("OES_texture_float_linear")===!1){if(k!==Pn||st!==Pn&&st!==Wa)di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");k=Pn,st=st!==Pn&&st!==Hn&&x.mipmaps.length>0?Wa:Pn}if(t.texParameteri(T,t.TEXTURE_WRAP_S,$t[x.wrapS]),t.texParameteri(T,t.TEXTURE_WRAP_T,$t[x.wrapT]),T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)t.texParameteri(T,t.TEXTURE_WRAP_R,$t[x.wrapR]);if(t.texParameteri(T,t.TEXTURE_MAG_FILTER,kt[k]),t.texParameteri(T,t.TEXTURE_MIN_FILTER,kt[st]),x.compareFunction)t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,Ut[x.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Pn)return;if(x.minFilter!==ch&&x.minFilter!==Ar)return;if(x.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let nt=e.get("EXT_texture_filter_anisotropic");t.texParameterf(T,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function tt(T,x){let k=!1;if(T.__webglInit===void 0)T.__webglInit=!0,x.addEventListener("dispose",I),C(x);let st=x.source,nt=m.get(st);if(nt===void 0)nt={},m.set(st,nt);let mt=at(x);if(mt!==T.__cacheKey){if(nt[mt]===void 0)nt[mt]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,k=!0;nt[mt].usedTimes++;let yt=nt[T.__cacheKey];if(yt!==void 0){if(nt[T.__cacheKey].usedTimes--,yt.usedTimes===0)B(x)}T.__cacheKey=mt,T.__webglTexture=nt[mt].texture}return k}function ot(T,x,k){return Math.floor(Math.floor(T/k)/x)}function ft(T,x,k,st){let mt=T.updateRanges;if(mt.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,x.width,x.height,k,st,x.data);else{mt.sort((Yt,R)=>Yt.start-R.start);let yt=0;for(let Yt=1;Yt<mt.length;Yt++){let R=mt[yt],J=mt[Yt],it=R.start+R.count,pt=ot(J.start,x.width,4),At=ot(R.start,x.width,4);if(J.start<=it+1&&pt===At&&ot(J.start+J.count-1,x.width,4)===pt)R.count=Math.max(R.count,J.start+J.count-R.start);else++yt,mt[yt]=J}mt.length=yt+1;let Z=n.getParameter(t.UNPACK_ROW_LENGTH),j=n.getParameter(t.UNPACK_SKIP_PIXELS),_t=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,x.width);for(let Yt=0,R=mt.length;Yt<R;Yt++){let J=mt[Yt],it=Math.floor(J.start/4),pt=Math.ceil(J.count/4),At=it%x.width,Pt=Math.floor(it/x.width),Lt=pt,gt=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,At),n.pixelStorei(t.UNPACK_SKIP_ROWS,Pt),n.texSubImage2D(t.TEXTURE_2D,0,At,Pt,Lt,1,k,st,x.data)}T.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Z),n.pixelStorei(t.UNPACK_SKIP_PIXELS,j),n.pixelStorei(t.UNPACK_SKIP_ROWS,_t)}}function wt(T,x,k){let st=t.TEXTURE_2D;if(x.isDataArrayTexture||x.isCompressedArrayTexture)st=t.TEXTURE_2D_ARRAY;if(x.isData3DTexture)st=t.TEXTURE_3D;let nt=tt(T,x),mt=x.source;n.bindTexture(st,T.__webglTexture,t.TEXTURE0+k);let yt=i.get(mt);if(mt.version!==yt.__version||nt===!0){if(n.activeTexture(t.TEXTURE0+k),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let gt=ge.getPrimaries(ge.workingColorSpace),oe=x.colorSpace===Ds?null:ge.getPrimaries(x.colorSpace),Wt=x.colorSpace===Ds||gt===oe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}n.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment);let j=M(x.image,!1,s.maxTextureSize);j=ne(x,j);let _t=r.convert(x.format,x.colorSpace),Yt=r.convert(x.type),R=E(x.internalFormat,_t,Yt,x.normalized,x.colorSpace,x.isVideoTexture);Xt(st,x);let J,it=x.mipmaps,pt=x.isVideoTexture!==!0,At=yt.__version===void 0||nt===!0,Pt=mt.dataReady,Lt=b(x,j);if(x.isDepthTexture){if(R=f(x.format===Oi,x.type),At)if(pt)n.texStorage2D(t.TEXTURE_2D,1,R,j.width,j.height);else n.texImage2D(t.TEXTURE_2D,0,R,j.width,j.height,0,_t,Yt,null)}else if(x.isDataTexture)if(it.length>0){if(pt&&At)n.texStorage2D(t.TEXTURE_2D,Lt,R,it[0].width,it[0].height);for(let gt=0,oe=it.length;gt<oe;gt++)if(J=it[gt],pt){if(Pt)n.texSubImage2D(t.TEXTURE_2D,gt,0,0,J.width,J.height,_t,Yt,J.data)}else n.texImage2D(t.TEXTURE_2D,gt,R,J.width,J.height,0,_t,Yt,J.data);x.generateMipmaps=!1}else if(pt){if(At)n.texStorage2D(t.TEXTURE_2D,Lt,R,j.width,j.height);if(Pt)ft(x,j,_t,Yt)}else n.texImage2D(t.TEXTURE_2D,0,R,j.width,j.height,0,_t,Yt,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){if(pt&&At)n.texStorage3D(t.TEXTURE_2D_ARRAY,Lt,R,it[0].width,it[0].height,j.depth);for(let gt=0,oe=it.length;gt<oe;gt++)if(J=it[gt],x.format!==Ui)if(_t!==null)if(pt){if(Pt)if(x.layerUpdates.size>0){let Wt=Au(J.width,J.height,x.format,x.type);for(let Rt of x.layerUpdates){let fe=J.data.subarray(Rt*Wt/J.data.BYTES_PER_ELEMENT,(Rt+1)*Wt/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,gt,0,0,Rt,J.width,J.height,1,_t,fe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,gt,0,0,0,J.width,J.height,j.depth,_t,J.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,gt,R,J.width,J.height,j.depth,0,J.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pt){if(Pt)n.texSubImage3D(t.TEXTURE_2D_ARRAY,gt,0,0,0,J.width,J.height,j.depth,_t,Yt,J.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,gt,R,J.width,J.height,j.depth,0,_t,Yt,J.data);if(x.layerUpdates.size>0)x.clearLayerUpdates()}else{if(pt&&At)n.texStorage2D(t.TEXTURE_2D,Lt,R,it[0].width,it[0].height);for(let gt=0,oe=it.length;gt<oe;gt++)if(J=it[gt],x.format!==Ui)if(_t!==null)if(pt){if(Pt)n.compressedTexSubImage2D(t.TEXTURE_2D,gt,0,0,J.width,J.height,_t,J.data)}else n.compressedTexImage2D(t.TEXTURE_2D,gt,R,J.width,J.height,0,J.data);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pt){if(Pt)n.texSubImage2D(t.TEXTURE_2D,gt,0,0,J.width,J.height,_t,Yt,J.data)}else n.texImage2D(t.TEXTURE_2D,gt,R,J.width,J.height,0,_t,Yt,J.data)}else if(x.isDataArrayTexture)if(pt){if(At)n.texStorage3D(t.TEXTURE_2D_ARRAY,Lt,R,j.width,j.height,j.depth);if(Pt)if(x.layerUpdates.size>0){let gt=Au(j.width,j.height,x.format,x.type);for(let oe of x.layerUpdates){let Wt=j.data.subarray(oe*gt/j.data.BYTES_PER_ELEMENT,(oe+1)*gt/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,oe,j.width,j.height,1,_t,Yt,Wt)}x.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,_t,Yt,j.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,R,j.width,j.height,j.depth,0,_t,Yt,j.data);else if(x.isData3DTexture)if(pt){if(At)n.texStorage3D(t.TEXTURE_3D,Lt,R,j.width,j.height,j.depth);if(Pt)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,_t,Yt,j.data)}else n.texImage3D(t.TEXTURE_3D,0,R,j.width,j.height,j.depth,0,_t,Yt,j.data);else if(x.isFramebufferTexture){if(At)if(pt)n.texStorage2D(t.TEXTURE_2D,Lt,R,j.width,j.height);else{let gt=j.width,oe=j.height;for(let Wt=0;Wt<Lt;Wt++)n.texImage2D(t.TEXTURE_2D,Wt,R,gt,oe,0,_t,Yt,null),gt>>=1,oe>>=1}}else if(x.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let gt=t.canvas;if(gt.getAttribute("content")!=="drawable")gt.setAttribute("content","drawable");if(!j.hasAttribute("drawable"))j.setAttribute("drawable","");if(j.parentNode!==gt){gt.appendChild(j),d.add(x),gt.onpaint=(fe)=>{let Ge=fe.changedElements;for(let Bn of d)if(Ge.includes(Bn.image))Bn.needsUpdate=!0},gt.requestPaint();return}let oe;try{oe=gt.getElementImageDefaultSize(j)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;gt.requestPaint();return}let Wt=Math.ceil(oe.width),Rt=Math.ceil(oe.height);if(Wt===0||Rt===0)return;if(At||T.__width!==Wt||T.__height!==Rt)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Wt,Rt,0,t.RGBA,t.UNSIGNED_BYTE,null),T.__width=Wt,T.__height=Rt;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,j,{width:Wt,height:Rt}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(it.length>0){if(pt&&At){let gt=Xe(it[0]);n.texStorage2D(t.TEXTURE_2D,Lt,R,gt.width,gt.height)}for(let gt=0,oe=it.length;gt<oe;gt++)if(J=it[gt],pt){if(Pt)n.texSubImage2D(t.TEXTURE_2D,gt,0,0,_t,Yt,J)}else n.texImage2D(t.TEXTURE_2D,gt,R,_t,Yt,J);x.generateMipmaps=!1}else if(pt){if(At){let gt=Xe(j);n.texStorage2D(t.TEXTURE_2D,Lt,R,gt.width,gt.height)}if(Pt)n.texSubImage2D(t.TEXTURE_2D,0,0,0,_t,Yt,j)}else n.texImage2D(t.TEXTURE_2D,0,R,_t,Yt,j);if(w(x)&&x.mipmapsAutoUpdate===!0)S(st);if(yt.__version=mt.version,x.onUpdate)x.onUpdate(x)}T.__version=x.version}function Et(T,x,k){if(x.image.length!==6)return;let st=tt(T,x),nt=x.source;n.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+k);let mt=i.get(nt);if(nt.version!==mt.__version||st===!0){n.activeTexture(t.TEXTURE0+k);let yt=ge.getPrimaries(ge.workingColorSpace),Z=x.colorSpace===Ds?null:ge.getPrimaries(x.colorSpace),j=x.colorSpace===Ds||yt===Z?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let _t=x.isCompressedTexture||x.image[0].isCompressedTexture,Yt=x.image[0]&&x.image[0].isDataTexture,R=[];for(let Rt=0;Rt<6;Rt++){if(!_t&&!Yt)R[Rt]=M(x.image[Rt],!0,s.maxCubemapSize);else R[Rt]=Yt?x.image[Rt].image:x.image[Rt];R[Rt]=ne(x,R[Rt])}let J=R[0],it=r.convert(x.format,x.colorSpace),pt=r.convert(x.type),At=E(x.internalFormat,it,pt,x.normalized,x.colorSpace),Pt=x.isVideoTexture!==!0,Lt=mt.__version===void 0||st===!0,gt=nt.dataReady,oe=b(x,J);Xt(t.TEXTURE_CUBE_MAP,x);let Wt;if(x.isDepthTexture){if(At=f(x.format===Oi,x.type),Lt)if(Pt)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,At,J.width,J.height);else for(let Rt=0;Rt<6;Rt++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,At,J.width,J.height,0,it,pt,null)}else if(_t){if(Pt&&Lt)n.texStorage2D(t.TEXTURE_CUBE_MAP,oe,At,J.width,J.height);for(let Rt=0;Rt<6;Rt++){Wt=R[Rt].mipmaps;for(let fe=0;fe<Wt.length;fe++){let Ge=Wt[fe];if(x.format!==Ui)if(it!==null)if(Pt){if(gt)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe,0,0,Ge.width,Ge.height,it,Ge.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe,At,Ge.width,Ge.height,0,Ge.data);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Pt){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe,0,0,Ge.width,Ge.height,it,pt,Ge.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe,At,Ge.width,Ge.height,0,it,pt,Ge.data)}}}else{if(Wt=x.mipmaps,Pt&&Lt){if(Wt.length>0)oe++;let Rt=Xe(R[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,oe,At,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(Yt){if(Pt){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,R[Rt].width,R[Rt].height,it,pt,R[Rt].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,At,R[Rt].width,R[Rt].height,0,it,pt,R[Rt].data);for(let fe=0;fe<Wt.length;fe++){let Bn=Wt[fe].image[Rt].image;if(Pt){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe+1,0,0,Bn.width,Bn.height,it,pt,Bn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe+1,At,Bn.width,Bn.height,0,it,pt,Bn.data)}}else{if(Pt){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,it,pt,R[Rt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,At,it,pt,R[Rt]);for(let fe=0;fe<Wt.length;fe++){let Ge=Wt[fe];if(Pt){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe+1,0,0,it,pt,Ge.image[Rt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe+1,At,it,pt,Ge.image[Rt])}}}if(w(x)&&x.mipmapsAutoUpdate===!0)S(t.TEXTURE_CUBE_MAP);if(mt.__version=nt.version,x.onUpdate)x.onUpdate(x)}T.__version=x.version}function Ht(T,x,k,st,nt,mt){let yt=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),j=E(k.internalFormat,yt,Z,k.normalized,k.colorSpace),_t=i.get(x),Yt=i.get(k);if(Yt.__renderTarget=x,!_t.__hasExternalTextures){let R=Math.max(1,x.width>>mt),J=Math.max(1,x.height>>mt);if(nt===t.TEXTURE_3D||nt===t.TEXTURE_2D_ARRAY)n.texImage3D(nt,mt,j,R,J,x.depth,0,yt,Z,null);else n.texImage2D(nt,mt,j,R,J,0,yt,Z,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,T),Me(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,st,nt,Yt.__webglTexture,0,vt(x));else if(nt===t.TEXTURE_2D||nt>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,st,nt,Yt.__webglTexture,mt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Vt(T,x,k){if(t.bindRenderbuffer(t.RENDERBUFFER,T),x.depthBuffer){let st=x.depthTexture,nt=st&&st.isDepthTexture?st.type:null,mt=f(x.stencilBuffer,nt),yt=x.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(Me(x))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,vt(x),mt,x.width,x.height);else if(k)t.renderbufferStorageMultisample(t.RENDERBUFFER,vt(x),mt,x.width,x.height);else t.renderbufferStorage(t.RENDERBUFFER,mt,x.width,x.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,yt,t.RENDERBUFFER,T)}else{let st=x.textures;for(let nt=0;nt<st.length;nt++){let mt=st[nt],yt=r.convert(mt.format,mt.colorSpace),Z=r.convert(mt.type),j=E(mt.internalFormat,yt,Z,mt.normalized,mt.colorSpace);if(Me(x))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,vt(x),j,x.width,x.height);else if(k)t.renderbufferStorageMultisample(t.RENDERBUFFER,vt(x),j,x.width,x.height);else t.renderbufferStorage(t.RENDERBUFFER,j,x.width,x.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function le(T,x,k){let st=x.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(x.depthTexture);nt.__renderTarget=x;let mt=st?x.depthTexture.image[0]:x.depthTexture.image;if(!nt.__webglTexture||mt.width!==x.width||mt.height!==x.height)mt.width=x.width,mt.height=x.height,x.depthTexture.needsUpdate=!0;if(st)dt(x.depthTexture,0);else Dt(x.depthTexture,0);let yt=nt.__webglTexture,Z=vt(x),j=st?t.TEXTURE_CUBE_MAP_POSITIVE_X+k:t.TEXTURE_2D,_t=x.depthTexture.format===Oi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ps)if(Me(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_t,j,yt,0,Z);else t.framebufferTexture2D(t.FRAMEBUFFER,_t,j,yt,0);else if(x.depthTexture.format===Oi)if(Me(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_t,j,yt,0,Z);else t.framebufferTexture2D(t.FRAMEBUFFER,_t,j,yt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(T){let x=i.get(T),k=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let st=T.depthTexture;if(x.__depthDisposeCallback)x.__depthDisposeCallback();if(st){let nt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,st.removeEventListener("dispose",nt)};st.addEventListener("dispose",nt),x.__depthDisposeCallback=nt}x.__boundDepthTexture=st}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(k)for(let st=0;st<6;st++)le(x.__webglFramebuffer[st],T,st);else if(T.texture.mipmaps.length>0)le(x.__webglFramebuffer[0],T,0);else le(x.__webglFramebuffer,T,0);else if(k){x.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[st]),x.__webglDepthbuffer[st]===void 0)x.__webglDepthbuffer[st]=t.createRenderbuffer(),Vt(x.__webglDepthbuffer[st],T,!1);else{let nt=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,mt=x.__webglDepthbuffer[st];t.bindRenderbuffer(t.RENDERBUFFER,mt),t.framebufferRenderbuffer(t.FRAMEBUFFER,nt,t.RENDERBUFFER,mt)}}else{if(T.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer);if(x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=t.createRenderbuffer(),Vt(x.__webglDepthbuffer,T,!1);else{let nt=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,mt=x.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,mt),t.framebufferRenderbuffer(t.FRAMEBUFFER,nt,t.RENDERBUFFER,mt)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ve(T,x,k){let st=i.get(T);if(x!==void 0)Ht(st.__webglFramebuffer,T,T.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(k!==void 0)de(T)}function L(T){let x=T.texture,k=i.get(T),st=i.get(x);T.addEventListener("dispose",V),C(T);let nt=T.textures,mt=T.isWebGLCubeRenderTarget===!0,yt=nt.length>1;if(!yt){if(st.__webglTexture===void 0)st.__webglTexture=t.createTexture();st.__version=x.version,o.memory.textures++}if(mt){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let j=0;j<x.mipmaps.length;j++)k.__webglFramebuffer[Z][j]=t.createFramebuffer()}else k.__webglFramebuffer[Z]=t.createFramebuffer()}else{if(x.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)k.__webglFramebuffer[Z]=t.createFramebuffer()}else k.__webglFramebuffer=t.createFramebuffer();if(yt)for(let Z=0,j=nt.length;Z<j;Z++){let _t=i.get(nt[Z]);if(_t.__webglTexture===void 0)_t.__webglTexture=t.createTexture(),o.memory.textures++}if(T.samples>0&&Me(T)===!1){k.__webglMultisampledFramebuffer=t.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<nt.length;Z++){let j=nt[Z];k.__webglColorRenderbuffer[Z]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let _t=r.convert(j.format,j.colorSpace),Yt=r.convert(j.type),R=E(j.internalFormat,_t,Yt,j.normalized,j.colorSpace,T.isXRRenderTarget===!0),J=vt(T);t.renderbufferStorageMultisample(t.RENDERBUFFER,J,R,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Z,t.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),T.depthBuffer)k.__webglDepthRenderbuffer=t.createRenderbuffer(),Vt(k.__webglDepthRenderbuffer,T,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(mt){n.bindTexture(t.TEXTURE_CUBE_MAP,st.__webglTexture),Xt(t.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)Ht(k.__webglFramebuffer[Z][j],T,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else Ht(k.__webglFramebuffer[Z],T,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);if(w(x))S(t.TEXTURE_CUBE_MAP);else if(x.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}else if(yt){for(let Z=0,j=nt.length;Z<j;Z++){let _t=nt[Z],Yt=i.get(_t),R=t.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)R=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(R,Yt.__webglTexture),Xt(R,_t),Ht(k.__webglFramebuffer,T,_t,t.COLOR_ATTACHMENT0+Z,R,0),w(_t))S(R)}n.unbindTexture()}else{let Z=t.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)Z=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(Z,st.__webglTexture),Xt(Z,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)Ht(k.__webglFramebuffer[j],T,x,t.COLOR_ATTACHMENT0,Z,j);else Ht(k.__webglFramebuffer,T,x,t.COLOR_ATTACHMENT0,Z,0);if(w(x))S(Z);else if(x.mipmaps.length>0)t.texParameteri(Z,t.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}if(T.depthBuffer)de(T)}function We(T){let x=T.textures;for(let k=0,st=x.length;k<st;k++){let nt=x[k];if(w(nt)&&nt.mipmapsAutoUpdate===!0){let mt=A(T),yt=i.get(nt).__webglTexture;n.bindTexture(mt,yt),S(mt),n.unbindTexture()}}}let re=[];function Be(T){if(T.samples>0){if(Me(T)===!1){let{textures:x,width:k,height:st}=T,nt=t.COLOR_BUFFER_BIT,mt=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,yt=i.get(T),Z=x.length>1;if(Z)for(let _t=0;_t<x.length;_t++)n.bindFramebuffer(t.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_t,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,yt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_t,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let _t=0;_t<x.length;_t++){if(T.resolveDepthBuffer){if(T.depthBuffer)nt|=t.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)nt|=t.STENCIL_BUFFER_BIT}if(Z){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let Yt=i.get(x[_t]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Yt,0)}if(t.blitFramebuffer(0,0,k,st,0,0,k,st,nt,t.NEAREST),l===!0){if(re.length=0,re.push(t.COLOR_ATTACHMENT0+_t),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1)re.push(mt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,re)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Z)for(let _t=0;_t<x.length;_t++){n.bindFramebuffer(t.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_t,t.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let Yt=i.get(x[_t]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,yt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_t,t.TEXTURE_2D,Yt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[x])}}}function vt(T){return Math.min(s.maxSamples,T.samples)}function Me(T){let x=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Jt(T){let x=o.render.frame;if(u.get(T)!==x)u.set(T,x),T.update()}function ne(T,x){let{colorSpace:k,format:st,type:nt}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return x;if(k!==Yh&&k!==Ds)if(ge.getTransfer(k)===Ce){if(st!==Ui||nt!==ni)jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Kt("WebGLTextures: Unsupported texture color space:",k);return x}function Xe(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)c.width=T.displayWidth,c.height=T.displayHeight;else c.width=T.width,c.height=T.height;return c}this.allocateTextureUnit=K,this.resetTextureUnits=Y,this.getTextureUnits=Tt,this.setTextureUnits=Mt,this.setTexture2D=Dt,this.setTexture2DArray=lt,this.setTexture3D=ut,this.setTextureCube=dt,this.rebindTextures=ve,this.setupRenderTarget=L,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Ht,this.useMultisampledRTT=Me,this.dispose=X}function Pb(t,e){function n(i,s=Ds){let r,o=ge.getTransfer(s);if(i===ni)return t.UNSIGNED_BYTE;if(i===uh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===dh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Mp)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===wp)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===bp)return t.BYTE;if(i===Sp)return t.SHORT;if(i===vo)return t.UNSIGNED_SHORT;if(i===hh)return t.INT;if(i===es)return t.UNSIGNED_INT;if(i===gi)return t.FLOAT;if(i===_i)return t.HALF_FLOAT;if(i===Tp)return t.ALPHA;if(i===Ep)return t.RGB;if(i===Ui)return t.RGBA;if(i===Ps)return t.DEPTH_COMPONENT;if(i===Oi)return t.DEPTH_STENCIL;if(i===Ap)return t.RED;if(i===fh)return t.RED_INTEGER;if(i===Is)return t.RG;if(i===ph)return t.RG_INTEGER;if(i===mh)return t.RGBA_INTEGER;if(i===Xa||i===qa||i===Ya||i===Za)if(o===Ce)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gh||i===_h||i===xh||i===vh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_h)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yh||i===bh||i===Sh||i===Mh||i===wh||i===$a||i===Th)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yh||i===bh)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Mh)return r.COMPRESSED_R11_EAC;if(i===wh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$a)return r.COMPRESSED_RG11_EAC;if(i===Th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Eh||i===Ah||i===Rh||i===Ch||i===Ph||i===Ih||i===Dh||i===Lh||i===Nh||i===Uh||i===Oh||i===Fh||i===Bh||i===kh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Eh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ah)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ch)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ph)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ih)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zh||i===Gh||i===Hh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===zh)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vh||i===Wh||i===Ja||i===Xh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Cs)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var Ib=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Db=`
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

}`;class Om{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ll(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new Bi({vertexShader:Ib,fragmentShader:Db,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new Dn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fm extends xi{constructor(t,e){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,u=null,d=null,h=null,m=null,_=typeof XRWebGLBinding<"u",y=new Om,p={},g=e.getContextAttributes(),M=null,w=null,S=[],A=[],E=new ht,f=null,b=null,C=new ln;C.viewport=new Le;let N=new ln;N.viewport=new Le;let I=[C,N],V=new wu,O=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let at=S[K];if(at===void 0)at=new So,S[K]=at;return at.getTargetRaySpace()},this.getControllerGrip=function(K){let at=S[K];if(at===void 0)at=new So,S[K]=at;return at.getGripSpace()},this.getHand=function(K){let at=S[K];if(at===void 0)at=new So,S[K]=at;return at.getHandSpace()};function X(K){let at=A.indexOf(K.inputSource);if(at===-1)return;let Dt=S[at];if(Dt!==void 0)Dt.update(K.inputSource,K.frame,l||r),Dt.dispatchEvent({type:K.type,data:K.inputSource})}function Q(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",B);for(let K=0;K<S.length;K++){let at=A[K];if(at===null)continue;A[K]=null,S[K].disconnect(at)}O=null,F=null,y.reset();for(let K in p)delete p[K];if(t.setRenderTarget(M),h=null,d=null,u=null,i=null,w=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(f),t.setSize(E.width,E.height,!1),b!==null){let K=b.camera;K.fov=b.fov,K.zoom=b.zoom,K.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){if(s=K,n.isPresenting===!0)jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){if(o=K,n.isPresenting===!0)jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){if(u===null&&_)u=new XRWebGLBinding(i,e);return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",B),g.xrCompatible!==!0)await e.makeXRCompatible();if(f=t.getPixelRatio(),t.getSize(E),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Dt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,e,Dt),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),w=new Vn(h.framebufferWidth,h.framebufferHeight,{format:Ui,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Dt=null,lt=null,ut=null;if(g.depth)ut=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=g.stencil?Oi:Ps,lt=g.stencil?Cs:es;let dt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(dt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Vn(d.textureWidth,d.textureHeight,{format:Ui,type:ni,depthTexture:new is(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),Mt.setContext(i),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function B(K){for(let at=0;at<K.removed.length;at++){let Dt=K.removed[at],lt=A.indexOf(Dt);if(lt>=0)A[lt]=null,S[lt].disconnect(Dt)}for(let at=0;at<K.added.length;at++){let Dt=K.added[at],lt=A.indexOf(Dt);if(lt===-1){for(let dt=0;dt<S.length;dt++)if(dt>=A.length){A.push(Dt),lt=dt;break}else if(A[dt]===null){A[dt]=Dt,lt=dt;break}if(lt===-1)break}let ut=S[lt];if(ut)ut.connect(Dt)}}function et(K,at){if(at===null)K.matrixWorld.copy(K.matrix);else K.matrixWorld.multiplyMatrices(at.matrixWorld,K.matrix);K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let{near:at,far:Dt}=K;if(y.texture!==null){if(y.depthNear>0)at=y.depthNear;if(y.depthFar>0)Dt=y.depthFar}if(V.near=N.near=C.near=at,V.far=N.far=C.far=Dt,O!==V.near||F!==V.far)i.updateRenderState({depthNear:V.near,depthFar:V.far}),O=V.near,F=V.far;V.layers.mask=K.layers.mask|6,C.layers.mask=V.layers.mask&-5,N.layers.mask=V.layers.mask&-3;let lt=K.parent,ut=V.cameras;et(V,lt);for(let dt=0;dt<ut.length;dt++)et(ut[dt],lt);if(V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),b===null&&K.isPerspectiveCamera)b={camera:K,fov:K.fov,zoom:K.zoom};G(K,V,lt)};function G(K,at,Dt){if(Dt===null)K.matrix.copy(at.matrixWorld);else K.matrix.copy(Dt.matrixWorld),K.matrix.invert(),K.matrix.multiply(at.matrixWorld);if(K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(at.projectionMatrix),K.projectionMatrixInverse.copy(at.projectionMatrixInverse),K.isPerspectiveCamera)K.fov=Sr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1}this.getCamera=function(){return V},this.getFoveation=function(){if(d===null&&h===null)return;return a},this.setFoveation=function(K){if(a=K,d!==null)d.fixedFoveation=K;if(h!==null&&h.fixedFoveation!==void 0)h.fixedFoveation=K},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(V)},this.getCameraTexture=function(K){return p[K]};let Y=null;function Tt(K,at){if(c=at.getViewerPose(l||r),m=at,c!==null){let Dt=c.views;if(h!==null)t.setRenderTargetFramebuffer(w,h.framebuffer),t.setRenderTarget(w);let lt=!1;if(Dt.length!==V.cameras.length)V.cameras.length=0,lt=!0;for(let kt=0;kt<Dt.length;kt++){let Ut=Dt[kt],Xt=null;if(h!==null)Xt=h.getViewport(Ut);else{let ot=u.getViewSubImage(d,Ut);if(Xt=ot.viewport,kt===0)t.setRenderTargetTextures(w,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(w)}let tt=I[kt];if(tt===void 0)tt=new ln,tt.layers.enable(kt),tt.viewport=new Le,I[kt]=tt;if(tt.matrix.fromArray(Ut.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ut.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),kt===0)V.matrix.copy(tt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale);if(lt===!0)V.cameras.push(tt)}let ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let kt=u.getDepthInformation(Dt[0]);if(kt&&kt.isValid&&kt.texture)y.init(kt,i.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let kt=0;kt<Dt.length;kt++){let Ut=Dt[kt].camera;if(Ut){let Xt=p[Ut];if(!Xt)Xt=new ll,p[Ut]=Xt;let tt=u.getCameraImage(Ut);Xt.sourceTexture=tt}}}}for(let Dt=0;Dt<S.length;Dt++){let lt=A[Dt],ut=S[Dt];if(lt!==null&&ut!==void 0)ut.update(lt,at,l||r)}if(Y)Y(K,at);if(at.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:at});m=null}let Mt=new ym;Mt.setAnimationLoop(Tt),this.setAnimationLoop=function(K){Y=K},this.dispose=function(){}}}var Lb=new Ee,Bm=new ie;Bm.set(-1,0,0,0,1,0,0,0,1);function Nb(t,e){function n(p,g){if(p.matrixAutoUpdate===!0)p.updateMatrix();g.value.copy(p.matrix)}function i(p,g){if(g.color.getRGB(p.fogColor.value,hu(t)),g.isFog)p.fogNear.value=g.near,p.fogFar.value=g.far;else if(g.isFogExp2)p.fogDensity.value=g.density}function s(p,g,M,w,S){if(g.isNodeMaterial)g.uniformsNeedUpdate=!1;else if(g.isMeshBasicMaterial)r(p,g);else if(g.isMeshLambertMaterial){if(r(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshToonMaterial)r(p,g),d(p,g);else if(g.isMeshPhongMaterial){if(r(p,g),u(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshStandardMaterial){if(r(p,g),h(p,g),g.isMeshPhysicalMaterial)m(p,g,S)}else if(g.isMeshMatcapMaterial)r(p,g),_(p,g);else if(g.isMeshDepthMaterial)r(p,g);else if(g.isMeshDistanceMaterial)r(p,g),y(p,g);else if(g.isMeshNormalMaterial)r(p,g);else if(g.isLineBasicMaterial){if(o(p,g),g.isLineDashedMaterial)a(p,g)}else if(g.isPointsMaterial)l(p,g,M,w);else if(g.isSpriteMaterial)c(p,g);else if(g.isShadowMaterial)p.color.value.copy(g.color),p.opacity.value=g.opacity;else if(g.isShaderMaterial)g.uniformsNeedUpdate=!1}function r(p,g){if(p.opacity.value=g.opacity,g.color)p.diffuse.value.copy(g.color);if(g.emissive)p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity);if(g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.bumpMap){if(p.bumpMap.value=g.bumpMap,n(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===cn)p.bumpScale.value*=-1}if(g.normalMap){if(p.normalMap.value=g.normalMap,n(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===cn)p.normalScale.value.negate()}if(g.displacementMap)p.displacementMap.value=g.displacementMap,n(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias;if(g.emissiveMap)p.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,p.emissiveMapTransform);if(g.specularMap)p.specularMap.value=g.specularMap,n(g.specularMap,p.specularMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest;let M=e.get(g),{envMap:w,envMapRotation:S}=M;if(w){if(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Lb.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(Bm);p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio}if(g.lightMap)p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,p.lightMapTransform);if(g.aoMap)p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,p.aoMapTransform)}function o(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map)p.map.value=g.map,n(g.map,p.mapTransform)}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,M,w){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=w*0.5,g.map)p.map.value=g.map,n(g.map,p.uvTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function c(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,0.0001)}function d(p,g){if(g.gradientMap)p.gradientMap.value=g.gradientMap}function h(p,g){if(p.metalness.value=g.metalness,g.metalnessMap)p.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=g.roughness,g.roughnessMap)p.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,p.roughnessMapTransform);if(g.envMap)p.envMapIntensity.value=g.envMapIntensity}function m(p,g,M){if(p.ior.value=g.ior,g.diffuseRoughness>0){if(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap)p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(g.sheen>0){if(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap)p.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,p.sheenColorMapTransform);if(g.sheenRoughnessMap)p.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(g.clearcoat>0){if(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap)p.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,p.clearcoatMapTransform);if(g.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(g.clearcoatNormalMap){if(p.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===cn)p.clearcoatNormalScale.value.negate()}}if(g.dispersion>0)p.dispersion.value=g.dispersion;if(g.retroreflectivity>0)p.retroreflectivity.value=g.retroreflectivity;if(g.iridescence>0){if(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap)p.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,p.iridescenceMapTransform);if(g.iridescenceThicknessMap)p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(g.transmission>0){if(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap)p.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=g.thickness,g.thicknessMap)p.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)}if(g.anisotropy>0){if(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap)p.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap)p.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,p.specularColorMapTransform);if(g.specularIntensityMap)p.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,p.specularIntensityMapTransform)}function _(p,g){if(g.matcap)p.matcap.value=g.matcap}function y(p,g){let M=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ub(t,e,n,i){let s={},r={};function o(M,w){let S=w.program;i.uniformBlockBinding(M,S,s[M.id])}function a(M,w){let S=s[M.id];if(S===void 0)_(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",p);let A=w.program;i.updateUBOMapping(M,A);let E=e.render.frame;if(r[M.id]!==E)c(M),r[M.id]=E}function l(M){let w=t.createBuffer(),{__size:S,usage:A}=M;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,S,A),t.bindBuffer(t.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],{uniforms:S,__cache:A}=M;t.bindBuffer(t.UNIFORM_BUFFER,w);for(let E=0,f=S.length;E<f;E++){let b=S[E];if(Array.isArray(b))for(let C=0,N=b.length;C<N;C++)u(b[C],E,C,A);else u(b,E,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(M,w,S,A){if(h(M,w,S,A)===!0){let{__offset:E,value:f}=M;if(Array.isArray(f)){let b=0;for(let C=0;C<f.length;C++){let N=f[C],I=y(N,!0);d(N,M.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,M.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,M.__data)}}function d(M,w,S){if(typeof M==="number"||typeof M==="boolean")w[S]=M;else if(M.isMatrix3)w[S]=M.elements[0],w[S+1]=M.elements[1],w[S+2]=M.elements[2],w[S+3]=0,w[S+4]=M.elements[3],w[S+5]=M.elements[4],w[S+6]=M.elements[5],w[S+7]=0,w[S+8]=M.elements[6],w[S+9]=M.elements[7],w[S+10]=M.elements[8],w[S+11]=0;else if(ArrayBuffer.isView(M))w.set(M.subarray(0,w.length-S),S);else M.toArray(w,S)}function h(M,w,S,A){let E=M.value,f=w+"_"+S;if(Array.isArray(E)){if(A[f]===void 0)A[f]=[];let b=A[f],C=!1;for(let N=0;N<E.length;N++)if(m(E[N],b,N)===!0)C=!0;return C}return m(E,A,f)}function m(M,w,S){if(w[S]===void 0){if(typeof M==="number"||typeof M==="boolean")w[S]=M;else if(ArrayBuffer.isView(M))w[S]=M.slice();else w[S]=M.clone();return!0}else{let A=w[S];if(typeof M==="number"||typeof M==="boolean"){if(A!==M)return w[S]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function _(M){let w=M.uniforms,S=0,A=16;for(let f=0,b=w.length;f<b;f++){let C=Array.isArray(w[f])?w[f]:[w[f]];for(let N=0,I=C.length;N<I;N++){let V=C[N],O=Array.isArray(V.value)?V.value:[V.value],F=Array.isArray(w[f])||Array.isArray(V.value),X=S;for(let B=0,et=O.length;B<et;B++){let G=O[B],Y=y(G,F),Tt=S%A,Mt=Tt%Y.boundary,K=Tt+Mt;if(S+=Mt,K!==0&&A-K<Y.storage)S+=A-K;if(B===0)X=S;S+=Y.storage}let Q=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new Q((S-X)/Float32Array.BYTES_PER_ELEMENT),V.__offset=X}}let E=S%A;if(E>0)S+=A-E;return M.__size=S,M.__cache={},this}function y(M,w){let S={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")S.boundary=4,S.storage=4;else if(M.isVector2)S.boundary=8,S.storage=8;else if(M.isVector3||M.isColor)S.boundary=16,S.storage=12;else if(M.isVector4)S.boundary=16,S.storage=16;else if(M.isMatrix3)S.boundary=16,S.storage=48;else if(M.isMatrix4)S.boundary=16,S.storage=64;else if(M.isTexture)jt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))S.boundary=16,S.storage=M.byteLength;else jt("WebGLRenderer: Unsupported uniform value type.",M);if(w===!0)S.boundary=16,S.storage=Math.ceil(S.storage/16)*16;return S}function p(M){let w=M.target;w.removeEventListener("dispose",p),t.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let M in s)t.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var Ob=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function Fb(){if(vi===null)vi=new nl(Ob,16,16,Is,_i),vi.name="DFG_LUT",vi.minFilter=Hn,vi.magFilter=Hn,vi.wrapS=Va,vi.wrapT=Va,vi.generateMipmaps=!1,vi.needsUpdate=!0;return vi}class Du{constructor(t={}){let{canvas:e=Np(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=ni}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let _=h,y=new Set([mh,ph,fh]),p=new Set([ni,es,vo,Cs,uh,dh]),g=new Uint32Array(4),M=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,A=null,E=[],f=[],b=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,I=null,V=null,O=null,F=null;this._outputColorSpace=Ka;let X=0,Q=0,B=null,et=-1,G=null,Y=new Le,Tt=new Le,Mt=null,K=new ce(0),at=0,{width:Dt,height:lt}=e,ut=1,dt=null,$t=null,kt=new Le(0,0,Dt,lt),Ut=new Le(0,0,Dt,lt),Xt=!1,tt=new Ts,ot=new sl,ft=!1,wt=!1,Et=new Ee,Ht=new P,Vt=new Le,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function ve(){return B===null?ut:1}let L=n;function We(v,D){return e.getContext(v,D)}let re,Be,vt,Me,Jt,ne,Xe,T,x,k,st,nt,mt,yt,Z,j,_t,Yt,R,J,it,pt,At;try{let v={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${kf}`);if(e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),L===null){if(L=We("webgl2",v),L===null)if(We("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(v){throw e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),Kt("WebGLRenderer: "+v.message),v}function Pt(){if(re=new Zy(L),re.init(),it=new Pb(L,re),Be=new Fy(L,re,t,it),vt=new Rb(L,re),Be.reversedDepthBuffer&&d)vt.buffers.depth.setReversed(!0);V=L.createFramebuffer(),O=L.createFramebuffer(),F=L.createFramebuffer(),Me=new Ky(L),Jt=new pb,ne=new Cb(L,re,vt,Jt,Be,it,Me),Xe=new Yy(C),T=new J_(L),pt=new Uy(L,T),x=new $y(L,T,Me,pt),k=new Qy(L,x,T,pt,Me),Yt=new jy(L,Be,ne),Z=new By(Jt),st=new fb(C,Xe,re,Be,pt,Z),nt=new Nb(C,Jt),mt=new gb,yt=new Sb(re),_t=new Ny(C,Xe,vt,k,m,a),j=new Ab(C,k,Be),At=new Ub(L,Me,Be,vt),R=new Oy(L,re,Me),J=new Jy(L,re,Me),Me.programs=st.programs,C.capabilities=Be,C.extensions=re,C.properties=Jt,C.renderLists=mt,C.shadowMap=j,C.state=vt,C.info=Me}if(_!==ni)b=new e1(_,e.width,e.height,o,i,s);let Lt=new Fm(C,L);this.xr=Lt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=re.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=re.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(v){if(v===void 0||v===ut)return;ut=v,this.setSize(Dt,lt,!1)},this.getSize=function(v){return v.set(Dt,lt)},this.setSize=function(v,D,q=!0){if(Lt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Dt=v,lt=D,e.width=Math.floor(v*ut),e.height=Math.floor(D*ut),q===!0)e.style.width=v+"px",e.style.height=D+"px";if(b!==null)b.setSize(e.width,e.height);this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(Dt*ut,lt*ut).floor()},this.setDrawingBufferSize=function(v,D,q){if(Dt=v,lt=D,ut=q,e.width=Math.floor(v*q),e.height=Math.floor(D*q),b!==null)b.setSize(e.width,e.height);this.setViewport(0,0,v,D)},this.setEffects=function(v){if(_===ni){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let D=0;D<v.length;D++)if(v[D].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Y)},this.getViewport=function(v){return v.copy(kt)},this.setViewport=function(v,D,q,H){if(v.isVector4)kt.set(v.x,v.y,v.z,v.w);else kt.set(v,D,q,H);vt.viewport(Y.copy(kt).multiplyScalar(ve()).round())},this.getScissor=function(v){return v.copy(Ut)},this.setScissor=function(v,D,q,H){if(v.isVector4)Ut.set(v.x,v.y,v.z,v.w);else Ut.set(v,D,q,H);vt.scissor(Tt.copy(Ut).multiplyScalar(ve()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(v){vt.setScissorTest(Xt=v)},this.setOpaqueSort=function(v){dt=v},this.setTransparentSort=function(v){$t=v},this.getClearColor=function(v){return v.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(v=!0,D=!0,q=!0){let H=0;if(v){let W=!1;if(B!==null){let bt=B.texture.format;W=y.has(bt)}if(W){let bt=B.texture.type,Ft=p.has(bt),St=_t.getClearColor(),It=_t.getClearAlpha(),{r:Zt,g:te,b:me}=St;if(Ft)g[0]=Zt,g[1]=te,g[2]=me,g[3]=It,L.clearBufferuiv(L.COLOR,0,g);else M[0]=Zt,M[1]=te,M[2]=me,M[3]=It,L.clearBufferiv(L.COLOR,0,M)}else H|=L.COLOR_BUFFER_BIT}if(D)H|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(q)H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(H!==0)L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),I=v},this.dispose=function(){if(e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),b!==null)b.dispose();_t.dispose(),mt.dispose(),yt.dispose(),ne.dispose(),Jt.dispose(),Xe.dispose(),k.dispose(),x.dispose(),pt.dispose(),At.dispose(),st.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",Yd),Lt.removeEventListener("sessionend",Zd),gs.stop()};function gt(v){v.preventDefault(),tu("WebGLRenderer: Context Lost."),N=!0}function oe(){tu("WebGLRenderer: Context Restored."),N=!1;let v=Me.autoReset,D=j.enabled,q=j.autoUpdate,H=j.needsUpdate,W=j.type;Pt(),Me.autoReset=v,j.enabled=D,j.autoUpdate=q,j.needsUpdate=H,j.type=W}function Wt(v){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Rt(v){let D=v.target;D.removeEventListener("dispose",Rt),fe(D)}function fe(v){Ge(v),Jt.remove(v)}function Ge(v){let D=Jt.get(v).programs;if(D!==void 0){if(D.forEach(function(q){st.releaseProgram(q)}),v.isShaderMaterial||v.isNodeMaterial)st.releaseShaderCache(v)}}this.renderBufferDirect=function(v,D,q,H,W,bt){if(D===null)D=le;let Ft=W.isMesh&&W.matrixWorld.determinantAffine()<0,St=M0(v,D,q,H,W);vt.setMaterial(H,Ft);let It=q.index,Zt=1;if(H.wireframe===!0){if(It=x.getWireframeAttribute(q),It===void 0)return;Zt=2}let te=q.drawRange,me=q.attributes.position,zt=te.start*Zt,pe=(te.start+te.count)*Zt;if(bt!==null)zt=Math.max(zt,bt.start*Zt),pe=Math.min(pe,(bt.start+bt.count)*Zt);if(It!==null)zt=Math.max(zt,0),pe=Math.min(pe,It.count);else if(me!==void 0&&me!==null)zt=Math.max(zt,0),pe=Math.min(pe,me.count);let Oe=pe-zt;if(Oe<0||Oe===1/0)return;pt.setup(W,H,St,q,It);let Pe,Re=R;if(It!==null)Pe=T.get(It),Re=J,Re.setIndex(Pe);if(W.isMesh)if(H.wireframe===!0)vt.setLineWidth(H.wireframeLinewidth*ve()),Re.setMode(L.LINES);else Re.setMode(L.TRIANGLES);else if(W.isLine){let sn=H.linewidth;if(sn===void 0)sn=1;if(vt.setLineWidth(sn*ve()),W.isLineSegments)Re.setMode(L.LINES);else if(W.isLineLoop)Re.setMode(L.LINE_LOOP);else Re.setMode(L.LINE_STRIP)}else if(W.isPoints)Re.setMode(L.POINTS);else if(W.isSprite)Re.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(!re.get("WEBGL_multi_draw")){let{_multiDrawStarts:sn,_multiDrawCounts:Bt,_multiDrawCount:pn}=W,ye=It?T.get(It).bytesPerElement:1,_s=Jt.get(H).currentProgram.getUniforms();for(let rn=0;rn<pn;rn++)_s.setValue(L,"_gl_DrawID",rn),Re.render(sn[rn]/ye,Bt[rn])}else Re.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)Re.renderInstances(zt,Oe,W.count);else if(q.isInstancedBufferGeometry){let sn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Bt=Math.min(q.instanceCount,sn);Re.renderInstances(zt,Oe,Bt)}else Re.render(zt,Oe)};function Bn(v,D,q,H){if(I!==null&&v.isNodeMaterial)I.setObject(H,v);if(ft===!0)Z.setState(v,q,!1);if(v.transparent===!0&&v.side===Gn&&v.forceSinglePass===!1)v.side=cn,v.needsUpdate=!0,Jr(v,D,H),v.side=Tr,v.needsUpdate=!0,Jr(v,D,H),v.side=Gn;else Jr(v,D,H)}this.compile=function(v,D,q=null){if(q===null)q=v;if(I!==null)I.renderStart(v,D,q);if(A=yt.get(q),A.init(D),f.push(A),q.traverseVisible(function(W){if(W.isLight&&W.layers.test(D.layers)){if(A.pushLight(W),W.castShadow)A.pushShadow(W)}}),v!==q)v.traverseVisible(function(W){if(W.isLight&&W.layers.test(D.layers)){if(A.pushLight(W),W.castShadow)A.pushShadow(W)}});if(A.setupLights(),I!==null)I.updateLights(A.state.lightsArray);if(wt=this.localClippingEnabled,ft=Z.init(this.clippingPlanes,wt),ft===!0)Z.setGlobalState(this.clippingPlanes,D);if(I!==null)j.render(A.state.shadowsArray,q,D);let H=new Set;if(v.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let bt=W.material;if(bt)if(Array.isArray(bt))for(let Ft=0;Ft<bt.length;Ft++){let St=bt[Ft];Bn(St,q,D,W),H.add(St)}else Bn(bt,q,D,W),H.add(bt)}),A=f.pop(),I!==null)I.renderEnd();return H},this.compileAsync=function(v,D,q=null){let H=this.compile(v,D,q);return new Promise((W)=>{function bt(){if(H.forEach(function(Ft){let It=Jt.get(Ft).currentProgram;if(It===void 0||It.isReady())H.delete(Ft)}),H.size===0){W(v);return}setTimeout(bt,10)}if(re.get("KHR_parallel_shader_compile")!==null)bt();else setTimeout(bt,10)})};let Mc=null;function b0(v){if(Mc)Mc(v)}function Yd(){gs.stop()}function Zd(){gs.start()}let gs=new ym;if(gs.setAnimationLoop(b0),typeof self<"u")gs.setContext(self);this.setAnimationLoop=function(v){Mc=v,Lt.setAnimationLoop(v),v===null?gs.stop():gs.start()},Lt.addEventListener("sessionstart",Yd),Lt.addEventListener("sessionend",Zd),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(I!==null)I.renderStart(v,D);let q=Lt.enabled===!0&&Lt.isPresenting===!0,H=b!==null&&(B===null||q)&&b.begin(C,B);if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(D.parent===null&&D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(Lt.enabled===!0&&Lt.isPresenting===!0&&(b===null||b.isCompositing()===!1)){if(Lt.cameraAutoUpdate===!0)Lt.updateCamera(D);D=Lt.getCamera()}if(v.isScene===!0)v.onBeforeRender(C,v,D,B);if(A=yt.get(v,f.length),A.init(D),A.state.textureUnits=ne.getTextureUnits(),f.push(A),Et.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera)ot.setFromArrayCamera(D);else tt.setFromProjectionMatrix(Et,Qh,D.reversedDepth);if(wt=this.localClippingEnabled,ft=Z.init(this.clippingPlanes,wt),S=mt.get(v,E.length),S.init(),E.push(S),this.info.render.frame++,Lt.enabled===!0&&Lt.isPresenting===!0){let Ft=C.xr.getDepthSensingMesh();if(Ft!==null)wc(Ft,D,-1/0,C.sortObjects)}if(wc(v,D,0,C.sortObjects),S.finish(),I!==null)I.updateLights(A.state.lightsArray);if(C.sortObjects===!0)S.sort(dt,$t);if(de=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,de)_t.addToRenderList(S,v);if(this.info.autoReset===!0)this.info.reset();if(ft===!0)Z.beginShadows();let W=A.state.shadowsArray;if(j.render(W,v,D),ft===!0)Z.endShadows();if((H&&b.hasRenderPass())===!1){let Ft=S.opaque,St=S.transmissive;if(A.setupLights(),D.isArrayCamera){let It=D.cameras;if(St.length>0)for(let Zt=0,te=It.length;Zt<te;Zt++){let me=It[Zt];Jd(Ft,St,v,me)}if(de)_t.render(v);for(let Zt=0,te=It.length;Zt<te;Zt++){let me=It[Zt];$d(S,v,me,me.viewport)}}else{if(St.length>0)Jd(Ft,St,v,D);if(de)_t.render(v);$d(S,v,D)}}if(B!==null&&Q===0)ne.updateMultisampleRenderTarget(B),ne.updateRenderTargetMipmap(B);if(H)b.end(C);if(v.isScene===!0)v.onAfterRender(C,v,D);if(pt.resetDefaultState(),et=-1,G=null,f.pop(),f.length>0){if(A=f[f.length-1],ne.setTextureUnits(A.state.textureUnits),ft===!0)Z.setGlobalState(C.clippingPlanes,A.state.camera)}else A=null;if(E.pop(),E.length>0)S=E[E.length-1];else S=null;if(I!==null)I.renderEnd()};function wc(v,D,q,H){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)q=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(D)}else if(v.isLight){if(A.pushLight(v),v.castShadow)A.pushShadow(v)}else if(v.isSprite){let Ft=D.isArrayCamera?ot:tt;if(!v.frustumCulled||v.intersectsFrustum(Ft)){if(H)Vt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Et);let St=k.update(v),It=v.material;if(It.visible)S.push(v,St,It,q,Vt.z,null,D)}}else if(v.isMesh||v.isLine||v.isPoints){let Ft=D.isArrayCamera?ot:tt;if(!v.frustumCulled||v.intersectsFrustum(Ft)){let St=k.update(v),It=v.material;if(H){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();Vt.copy(v.boundingSphere.center)}else{if(St.boundingSphere===null)St.computeBoundingSphere();Vt.copy(St.boundingSphere.center)}Vt.applyMatrix4(v.matrixWorld).applyMatrix4(Et)}if(Array.isArray(It)){let Zt=St.groups;for(let te=0,me=Zt.length;te<me;te++){let zt=Zt[te],pe=It[zt.materialIndex];if(pe&&pe.visible)S.push(v,St,pe,q,Vt.z,zt,D)}}else if(It.visible)S.push(v,St,It,q,Vt.z,null,D)}}}let bt=v.children;for(let Ft=0,St=bt.length;Ft<St;Ft++)wc(bt[Ft],D,q,H)}function $d(v,D,q,H){let{opaque:W,transmissive:bt,transparent:Ft}=v;if(A.setupLightsView(q),ft===!0)Z.setGlobalState(C.clippingPlanes,q);if(H)vt.viewport(Y.copy(H));if(W.length>0)ha(W,D,q);if(bt.length>0)ha(bt,D,q);if(Ft.length>0)ha(Ft,D,q);vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Jd(v,D,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let zt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new Vn(1,1,{generateMipmaps:!0,type:zt?_i:ni,minFilter:Ar,samples:Math.max(4,Be.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let bt=A.state.transmissionRenderTarget[H.id],Ft=H.viewport||Y;bt.setSize(Ft.z*C.transmissionResolutionScale,Ft.w*C.transmissionResolutionScale);let St=C.getRenderTarget(),It=C.getActiveCubeFace(),Zt=C.getActiveMipmapLevel();if(C.setRenderTarget(bt),C.getClearColor(K),at=C.getClearAlpha(),at<1)C.setClearColor(16777215,0.5);if(C.clear(),de)_t.render(q);let te=C.toneMapping;C.toneMapping=mi;let me=H.viewport;if(H.viewport!==void 0)H.viewport=void 0;if(A.setupLightsView(H),ft===!0)Z.setGlobalState(C.clippingPlanes,H);if(ha(v,q,H),ne.updateMultisampleRenderTarget(bt),ne.updateRenderTargetMipmap(bt),re.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let pe=0,Oe=D.length;pe<Oe;pe++){let Pe=D[pe],{object:Re,geometry:sn,material:Bt,group:pn}=Pe;if(Bt.side===Gn&&Re.layers.test(H.layers)){let ye=Bt.side;Bt.side=cn,Bt.needsUpdate=!0,Kd(Re,q,H,sn,Bt,pn),Bt.side=ye,Bt.needsUpdate=!0,zt=!0}}if(zt===!0)ne.updateMultisampleRenderTarget(bt),ne.updateRenderTargetMipmap(bt)}if(C.setRenderTarget(St,It,Zt),C.setClearColor(K,at),me!==void 0)H.viewport=me;C.toneMapping=te}function ha(v,D,q){let H=D.isScene===!0?D.overrideMaterial:null;for(let W=0,bt=v.length;W<bt;W++){let Ft=v[W],{object:St,geometry:It,group:Zt}=Ft,te=Ft.material;if(te.allowOverride===!0&&H!==null)te=H;if(St.layers.test(q.layers))Kd(St,D,q,It,te,Zt)}}function Kd(v,D,q,H,W,bt){if(I!==null&&W.isNodeMaterial)I.setObject(v,W);if(v.onBeforeRender(C,D,q,H,W,bt),v.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),W.onBeforeRender(C,D,q,H,v,bt),W.transparent===!0&&W.side===Gn&&W.forceSinglePass===!1)W.side=cn,W.needsUpdate=!0,C.renderBufferDirect(q,D,H,W,v,bt),W.side=Tr,W.needsUpdate=!0,C.renderBufferDirect(q,D,H,W,v,bt),W.side=Gn;else C.renderBufferDirect(q,D,H,W,v,bt);v.onAfterRender(C,D,q,H,W,bt)}function jd(v){let D=0;for(let q of v)if(q.texture!==null)D++;return D}function Jr(v,D,q){if(D.isScene!==!0)D=le;let H=Jt.get(v),W=A.state.lights,bt=A.state.shadowsArray,Ft=W.state.version,St=st.getParameters(v,W.state,bt,D,q,A.state.lightProbeGridArray),It=st.getProgramCacheKey(St),Zt=H.programs;H.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let te=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;if(H.envMap=Xe.get(v.envMap||H.environment,te),H.envMapRotation=H.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,Zt===void 0)v.addEventListener("dispose",Rt),Zt=new Map,H.programs=Zt,H.programVariants=new Map;let me=Zt.get(It);if(me!==void 0){if(H.currentProgram===me&&H.lightsStateVersion===Ft)return tf(v,St),me}else{if(St.uniforms=st.getUniforms(v),I!==null&&v.isNodeMaterial)I.build(v,q,St);v.onBeforeCompile(St,C),me=st.acquireProgram(St,It),Zt.set(It,me),H.uniforms=St.uniforms}let zt=H.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)zt.clippingPlanes=Z.uniform;if(tf(v,St),H.needsLights=T0(v),H.lightsStateVersion=Ft,H.needsLights)zt.ambientLightColor.value=W.state.ambient,zt.sunLights.value=W.state.sun,zt.sunLightShadows.value=W.state.sunShadow,zt.directionalLights.value=W.state.directional,zt.directionalLightShadows.value=W.state.directionalShadow,zt.spotLights.value=W.state.spot,zt.spotLightShadows.value=W.state.spotShadow,zt.rectAreaLights.value=W.state.rectArea,zt.ltc_1.value=W.state.rectAreaLTC1,zt.ltc_2.value=W.state.rectAreaLTC2,zt.pointLights.value=W.state.point,zt.pointLightShadows.value=W.state.pointShadow,zt.hemisphereLights.value=W.state.hemi,zt.sunShadowMatrix.value=W.state.sunShadowMatrix,zt.sunShadowCascade.value=W.state.sunShadowCascade,zt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,zt.spotLightMatrix.value=W.state.spotLightMatrix,zt.spotLightMap.value=W.state.spotLightMap,zt.pointShadowMatrix.value=W.state.pointShadowMatrix;return H.numLightProbeGrids=jd(A.state.lightProbeGridArray),H.currentProgram=me,H.uniformsList=null,me}function S0(v,D,q,H,W){let bt=Jt.get(v),Ft=bt.currentProgram.id+","+H+","+W,St=bt.programVariants.get(Ft);if(St===void 0)St=Jr(v,D,q),bt.programVariants.set(Ft,St);else bt.currentProgram=St,bt.uniformsList=null,bt.outputColorSpace=H,bt.toneMapping=W;return St}function Qd(v){if(v.uniformsList===null){let D=v.currentProgram.getUniforms();v.uniformsList=Co.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function tf(v,D){let q=Jt.get(v);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function M0(v,D,q,H,W){if(D.isScene!==!0)D=le;ne.resetTextureUnits();let bt=D.fog,Ft=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,St=B===null?C.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ge.workingColorSpace,It=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Zt=Xe.get(H.envMap||Ft,It),te=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,me=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),zt=!!q.morphAttributes.position,pe=!!q.morphAttributes.normal,Oe=!!q.morphAttributes.color,Pe=mi;if(H.toneMapped){if(B===null||B.isXRRenderTarget===!0)Pe=C.toneMapping}let Re=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,sn=Re!==void 0?Re.length:0,Bt=Jt.get(H),pn=A.state.lights;if(ft===!0){if(wt===!0||v!==G){let Ie=v===G&&H.id===et;Z.setState(H,v,Ie)}}let ye=!1,_s=!1;if(H.version===Bt.__version){if(Bt.needsLights&&Bt.lightsStateVersion!==pn.state.version)ye=!0;else if(W.isBatchedMesh&&Bt.batching===!1)ye=!0;else if(!W.isBatchedMesh&&Bt.batching===!0)ye=!0;else if(W.isBatchedMesh&&Bt.batchingColor===!0&&W._colorsTexture===null)ye=!0;else if(W.isBatchedMesh&&Bt.batchingColor===!1&&W._colorsTexture!==null)ye=!0;else if(W.isInstancedMesh&&Bt.instancing===!1)ye=!0;else if(!W.isInstancedMesh&&Bt.instancing===!0)ye=!0;else if(W.isSkinnedMesh&&Bt.skinning===!1)ye=!0;else if(!W.isSkinnedMesh&&Bt.skinning===!0)ye=!0;else if(W.isInstancedMesh&&Bt.instancingColor===!0&&W.instanceColor===null)ye=!0;else if(W.isInstancedMesh&&Bt.instancingColor===!1&&W.instanceColor!==null)ye=!0;else if(W.isInstancedMesh&&Bt.instancingMorph===!0&&W.morphTexture===null)ye=!0;else if(W.isInstancedMesh&&Bt.instancingMorph===!1&&W.morphTexture!==null)ye=!0;else if(Bt.envMap!==Zt)ye=!0;else if(H.fog===!0&&Bt.fog!==bt)ye=!0;else if(Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==Z.numPlanes||Bt.numIntersection!==Z.numIntersection))ye=!0;else if(Bt.vertexAlphas!==te)ye=!0;else if(Bt.vertexTangents!==me)ye=!0;else if(Bt.morphTargets!==zt)ye=!0;else if(Bt.morphNormals!==pe)ye=!0;else if(Bt.morphColors!==Oe)ye=!0;else if(Bt.morphTargetsCount!==sn)ye=!0;else if(Bt.numLightProbeGrids!==jd(A.state.lightProbeGridArray))ye=!0;else if(Bt.outputColorSpace!==St||Bt.toneMapping!==Pe)_s=!0}else ye=!0,Bt.__version=H.version;let rn=Bt.currentProgram;if(ye===!0||_s===!0){if(rn=_s===!0?S0(H,D,W,St,Pe):Jr(H,D,W),I&&H.isNodeMaterial)I.onUpdateProgram(H,rn,Bt)}let ua=!1,Yi=!1,xs=!1,xe=rn.getUniforms(),Je=Bt.uniforms;if(vt.useProgram(rn.program))ua=!0,Yi=!0,xs=!0;if(H.id!==et)et=H.id,Yi=!0;if(ua||G!==v){if(vt.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();xe.setValue(L,"projectionMatrix",v.projectionMatrix),xe.setValue(L,"viewMatrix",v.matrixWorldInverse);let qe=xe.map.cameraPosition;if(qe!==void 0)qe.setValue(L,Ht.setFromMatrixPosition(v.matrixWorld));if(Be.logarithmicDepthBuffer)xe.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)xe.setValue(L,"isOrthographic",v.isOrthographicCamera===!0);if(G!==v)G=v,Yi=!0,xs=!0}if(Bt.needsLights){if(pn.state.sunShadowMap.length>0)xe.setValue(L,"sunShadowMap",pn.state.sunShadowMap,ne);if(pn.state.directionalShadowMap.length>0)xe.setValue(L,"directionalShadowMap",pn.state.directionalShadowMap,ne);if(pn.state.spotShadowMap.length>0)xe.setValue(L,"spotShadowMap",pn.state.spotShadowMap,ne);if(pn.state.pointShadowMap.length>0)xe.setValue(L,"pointShadowMap",pn.state.pointShadowMap,ne)}if(W.isSkinnedMesh){xe.setOptional(L,W,"bindMatrix"),xe.setOptional(L,W,"bindMatrixInverse");let Ie=W.skeleton;if(Ie){if(Ie.boneTexture===null)Ie.computeBoneTexture();xe.setValue(L,"boneTexture",Ie.boneTexture,ne)}}if(W.isBatchedMesh){if(xe.setOptional(L,W,"batchingTexture"),xe.setValue(L,"batchingTexture",W._matricesTexture,ne),xe.setOptional(L,W,"batchingIdTexture"),xe.setValue(L,"batchingIdTexture",W._indirectTexture,ne),xe.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null)xe.setValue(L,"batchingColorTexture",W._colorsTexture,ne)}let Kn=q.morphAttributes;if(Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)Yt.update(W,q,rn);if(Yi||Bt.receiveShadow!==W.receiveShadow)Bt.receiveShadow=W.receiveShadow,xe.setValue(L,"receiveShadow",W.receiveShadow);if((H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null)Je.envMapIntensity.value=D.environmentIntensity;if(Je.dfgLUT!==void 0)Je.dfgLUT.value=Fb();if(Yi){if(xe.setValue(L,"toneMappingExposure",C.toneMappingExposure),Bt.needsLights)w0(Je,xs);if(bt&&H.fog===!0)nt.refreshFogUniforms(Je,bt);if(nt.refreshMaterialUniforms(Je,H,ut,lt,A.state.transmissionRenderTarget[v.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Ie=w,qe=0;for(let ci of A.state.lightProbeGridArray){if(ci.texture===null)continue;Ie.textures[qe]=ci.texture,Ie.min[qe]=ci.boundingBox.min,Ie.max[qe]=ci.boundingBox.max,Ie.resolution[qe]=ci.resolution,Ie.intensity[qe]=ci.intensity,qe++}for(let ci in Ie)Ie[ci].length=qe;Je.probesSH.value=Ie.textures,Je.probesMin.value=Ie.min,Je.probesMax.value=Ie.max,Je.probesResolution.value=Ie.resolution,Je.probesIntensity.value=Ie.intensity}Co.upload(L,Qd(Bt),Je,ne)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0)Co.upload(L,Qd(Bt),Je,ne),H.uniformsNeedUpdate=!1;if(H.isSpriteMaterial)xe.setValue(L,"center",W.center);if(xe.setValue(L,"modelViewMatrix",W.modelViewMatrix),xe.setValue(L,"normalMatrix",W.normalMatrix),xe.setValue(L,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Ie=H.uniformsGroups;for(let qe=0,ci=Ie.length;qe<ci;qe++){let nf=Ie[qe];At.update(nf,rn),At.bind(nf,rn)}}return rn}function w0(v,D){v.ambientLightColor.needsUpdate=D,v.sunLights.needsUpdate=D,v.sunLightShadows.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function T0(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(v,D,q){let H=Jt.get(v);if(H.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1)H.__useRenderToTexture=!1;Jt.get(v.texture).__webglTexture=D,Jt.get(v.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,D){let q=Jt.get(v);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(v,D=0,q=0){B=v,X=D,Q=q;let H=null,W=!1,bt=!1;if(v){let St=Jt.get(v);if(St.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(L.FRAMEBUFFER,St.__webglFramebuffer),Y.copy(v.viewport),Tt.copy(v.scissor),Mt=v.scissorTest,vt.viewport(Y),vt.scissor(Tt),vt.setScissorTest(Mt),et=-1;return}else if(St.__webglFramebuffer===void 0)ne.setupRenderTarget(v);else if(St.__hasExternalTextures)ne.rebindTextures(v,Jt.get(v.texture).__webglTexture,Jt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let te=v.depthTexture;if(St.__boundDepthTexture!==te){if(te!==null&&Jt.has(te)&&(v.width!==te.image.width||v.height!==te.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(v)}}let It=v.texture;if(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)bt=!0;let Zt=Jt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(Zt[D]))H=Zt[D][q];else H=Zt[D];W=!0}else if(v.samples>0&&ne.useMultisampledRTT(v)===!1)H=Jt.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(Zt))H=Zt[q];else H=Zt;Y.copy(v.viewport),Tt.copy(v.scissor),Mt=v.scissorTest}else Y.copy(kt).multiplyScalar(ut).round(),Tt.copy(Ut).multiplyScalar(ut).round(),Mt=Xt;if(q!==0)H=V;if(vt.bindFramebuffer(L.FRAMEBUFFER,H))vt.drawBuffers(v,H);if(vt.viewport(Y),vt.scissor(Tt),vt.setScissorTest(Mt),W){let St=Jt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,St.__webglTexture,q)}else if(bt){let St=D;for(let It=0;It<v.textures.length;It++){let Zt=Jt.get(v.textures[It]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+It,Zt.__webglTexture,q,St)}}else if(v!==null&&q!==0){let St=Jt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,St.__webglTexture,q)}et=-1};function ef(v){let D=Jt.get(v);if(D.__readFormat!==v.format||D.__readType!==v.type)D.__readFormat=v.format,D.__readType=v.type,D.__formatReadable=Be.textureFormatReadable(v.format),D.__typeReadable=Be.textureTypeReadable(v.type);return D}if(this.readRenderTargetPixels=function(v,D,q,H,W,bt,Ft,St=0){if(!(v&&v.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Jt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ft!==void 0)It=It[Ft];if(Array.isArray(It))It=It[0];if(It){let Zt=vt.getBoundFramebuffer(L.READ_FRAMEBUFFER);vt.bindFramebuffer(L.READ_FRAMEBUFFER,It);try{let te=v.textures[St],{format:me,type:zt}=te;if(v.textures.length>1)L.readBuffer(L.COLOR_ATTACHMENT0+St);let pe=ef(te);if(pe.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(D>=0&&D<=v.width-H&&(q>=0&&q<=v.height-W))L.readPixels(D,q,H,W,it.convert(me),it.convert(zt),bt)}finally{vt.bindFramebuffer(L.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(v,D,q,H,W,bt,Ft,St=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Jt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ft!==void 0)It=It[Ft];if(Array.isArray(It))It=It[0];if(It)if(D>=0&&D<=v.width-H&&(q>=0&&q<=v.height-W)){let Zt=vt.getBoundFramebuffer(L.READ_FRAMEBUFFER);vt.bindFramebuffer(L.READ_FRAMEBUFFER,It);let te=v.textures[St],{format:me,type:zt}=te;if(v.textures.length>1)L.readBuffer(L.COLOR_ATTACHMENT0+St);let pe=ef(te);if(pe.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Oe),L.bufferData(L.PIXEL_PACK_BUFFER,bt.byteLength,L.STREAM_READ),L.readPixels(D,q,H,W,it.convert(me),it.convert(zt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(L.READ_FRAMEBUFFER,Zt);let Pe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Op(L,Pe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Oe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,bt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Oe),L.deleteSync(Pe),bt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,D=null,q=0){let H=Math.pow(2,-q),W=Math.floor(v.image.width*H),bt=Math.floor(v.image.height*H),Ft=D!==null?D.x:0,St=D!==null?D.y:0;ne.setTexture2D(v,0),vt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,Ft,St,W,bt),vt.unbindTexture()},this.copyTextureToTexture=function(v,D,q=null,H=null,W=0,bt=0){let Ft,St,It,Zt,te,me,zt,pe,Oe,Pe=v.isCompressedTexture?v.mipmaps[bt]:v.image;if(q!==null)Ft=q.max.x-q.min.x,St=q.max.y-q.min.y,It=q.isBox3?q.max.z-q.min.z:1,Zt=q.min.x,te=q.min.y,me=q.isBox3?q.min.z:0;else{let xe=Math.pow(2,-W);if(Ft=Math.floor(v.width*xe),St=Math.floor(v.height*xe),v.isDataArrayTexture)It=Pe.depth;else if(v.isData3DTexture)It=Math.floor(Pe.depth*xe);else It=1;Zt=0,te=0,me=0}if(H!==null)zt=H.x,pe=H.y,Oe=H.z;else zt=0,pe=0,Oe=0;let Re=it.convert(D.format),sn=it.convert(D.type),Bt;if(D.isData3DTexture)ne.setTexture3D(D,0),Bt=L.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)ne.setTexture2DArray(D,0),Bt=L.TEXTURE_2D_ARRAY;else ne.setTexture2D(D,0),Bt=L.TEXTURE_2D;vt.activeTexture(L.TEXTURE0),vt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),vt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),vt.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);let pn=vt.getParameter(L.UNPACK_ROW_LENGTH),ye=vt.getParameter(L.UNPACK_IMAGE_HEIGHT),_s=vt.getParameter(L.UNPACK_SKIP_PIXELS),rn=vt.getParameter(L.UNPACK_SKIP_ROWS),ua=vt.getParameter(L.UNPACK_SKIP_IMAGES);vt.pixelStorei(L.UNPACK_ROW_LENGTH,Pe.width),vt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pe.height),vt.pixelStorei(L.UNPACK_SKIP_PIXELS,Zt),vt.pixelStorei(L.UNPACK_SKIP_ROWS,te),vt.pixelStorei(L.UNPACK_SKIP_IMAGES,me);let Yi=v.isDataArrayTexture||v.isData3DTexture,xs=D.isDataArrayTexture||D.isData3DTexture;if(v.isDepthTexture){let xe=Jt.get(v),Je=Jt.get(D),Kn=Jt.get(xe.__renderTarget),Ie=Jt.get(Je.__renderTarget);vt.bindFramebuffer(L.READ_FRAMEBUFFER,Kn.__webglFramebuffer),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let qe=0;qe<It;qe++){if(Yi)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Jt.get(v).__webglTexture,W,me+qe),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Jt.get(D).__webglTexture,bt,Oe+qe);L.blitFramebuffer(Zt,te,Zt+Ft,te+St,zt,pe,zt+Ft,pe+St,L.DEPTH_BUFFER_BIT,L.NEAREST)}vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||v.isRenderTargetTexture||Jt.has(v)){let xe=Jt.get(v),Je=Jt.get(D);vt.bindFramebuffer(L.READ_FRAMEBUFFER,O),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,F);for(let Kn=0;Kn<It;Kn++){if(Yi)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.__webglTexture,W,me+Kn);else L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xe.__webglTexture,W);if(xs)L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Je.__webglTexture,bt,Oe+Kn);else L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Je.__webglTexture,bt);if(W!==0)L.blitFramebuffer(Zt,te,Zt+Ft,te+St,zt,pe,zt+Ft,pe+St,L.COLOR_BUFFER_BIT,L.NEAREST);else if(xs)L.copyTexSubImage3D(Bt,bt,zt,pe,Oe+Kn,Zt,te,Ft,St);else L.copyTexSubImage2D(Bt,bt,zt,pe,Zt,te,Ft,St)}vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(xs)if(v.isDataTexture||v.isData3DTexture)L.texSubImage3D(Bt,bt,zt,pe,Oe,Ft,St,It,Re,sn,Pe.data);else if(D.isCompressedArrayTexture)L.compressedTexSubImage3D(Bt,bt,zt,pe,Oe,Pe.width,Pe.height,It,Re,Pe.data);else L.texSubImage3D(Bt,bt,zt,pe,Oe,Ft,St,It,Re,sn,Pe);else if(v.isDataTexture)L.texSubImage2D(L.TEXTURE_2D,bt,zt,pe,Ft,St,Re,sn,Pe.data);else if(v.isCompressedTexture)L.compressedTexSubImage2D(L.TEXTURE_2D,bt,zt,pe,Pe.width,Pe.height,Re,Pe.data);else L.texSubImage2D(L.TEXTURE_2D,bt,zt,pe,Ft,St,Re,sn,Pe);if(vt.pixelStorei(L.UNPACK_ROW_LENGTH,pn),vt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ye),vt.pixelStorei(L.UNPACK_SKIP_PIXELS,_s),vt.pixelStorei(L.UNPACK_SKIP_ROWS,rn),vt.pixelStorei(L.UNPACK_SKIP_IMAGES,ua),bt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0)L.generateMipmap(Bt);vt.unbindTexture()},this.initRenderTarget=function(v){if(Jt.get(v).__webglFramebuffer===void 0)ne.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)ne.setTextureCube(v,0);else if(v.isData3DTexture)ne.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)ne.setTexture2DArray(v,0);else ne.setTexture2D(v,0);vt.unbindTexture()},this.resetState=function(){X=0,Q=0,B=null,vt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}var km={type:"change"},Nu={type:"start"},Gm={type:"end"},Il=new Mo,zm=new zn,Bb=Math.cos(70*iu.DEG2RAD),$e=new P,Sn=2*Math.PI,be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Lu=0.000001;class Uu extends wl{constructor(t,e=null){super(t,e);if(this.state=be.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ji.ROTATE,MIDDLE:ji.DOLLY,RIGHT:ji.PAN},this.touches={ONE:Qi.ROTATE,TWO:Qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new gn,this._lastTargetPosition=new P,this._quat=new gn().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Eo,this._sphericalDelta=new Eo,this._scale=1,this._panOffset=new P,this._rotateStart=new ht,this._rotateEnd=new ht,this._rotateDelta=new ht,this._panStart=new ht,this._panEnd=new ht,this._panDelta=new ht,this._dollyStart=new ht,this._dollyEnd=new ht,this._dollyDelta=new ht,this._dollyDirection=new P,this._mouse=new ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zb.bind(this),this._onPointerDown=kb.bind(this),this._onPointerUp=Gb.bind(this),this._onContextMenu=Zb.bind(this),this._onMouseWheel=Wb.bind(this),this._onKeyDown=Xb.bind(this),this._onTouchStart=qb.bind(this),this._onTouchMove=Yb.bind(this),this._onMouseDown=Hb.bind(this),this._onMouseMove=Vb.bind(this),this._interceptControlDown=$b.bind(this),this._interceptControlUp=Jb.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(t){if(this._cursorStyle=t,t==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=be.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(km),this.update(),this.state=be.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;if($e.copy(e).sub(this.target),$e.applyQuaternion(this._quat),this._spherical.setFromVector3($e),this.autoRotate&&this.state===be.NONE)this._rotateLeft(this._getAutoRotationAngle(t));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=Sn;else if(n>Math.PI)n-=Sn;if(i<-Math.PI)i+=Sn;else if(i>Math.PI)i-=Sn;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if($e.setFromSpherical(this._spherical),$e.applyQuaternion(this._quatInverse),e.copy(this.target).add($e),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=$e.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=$e.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(Il.origin.copy(this.object.position),Il.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Il.direction))<Bb)this.object.lookAt(this.target);else zm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Il.intersectPlane(zm,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Lu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Lu||this._lastTargetPosition.distanceToSquared(this.target)>Lu)return this.dispatchEvent(km),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(t){if(t!==null)return Sn/60*this.autoRotateSpeed*t;else return Sn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*0.01);return Math.pow(0.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){$e.setFromMatrixColumn(e,0),$e.multiplyScalar(-t),this._panOffset.add($e)}_panUp(t,e){if(this.screenSpacePanning===!0)$e.setFromMatrixColumn(e,1);else $e.setFromMatrixColumn(e,0),$e.crossVectors(this.object.up,$e);$e.multiplyScalar(t),this._panOffset.add($e)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;$e.copy(i).sub(this.target);let s=$e.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){if(this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){if(this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0)this._dollyIn(this._getZoomScale(t.deltaY));else if(t.deltaY>0)this._dollyOut(this._getZoomScale(t.deltaY));this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);e=!0;break;case this.keys.BOTTOM:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);e=!0;break;case this.keys.LEFT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);e=!0;break;case this.keys.RIGHT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);e=!0;break}if(e)t.preventDefault(),this.update()}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enablePan)this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enableRotate)this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=0.5*(t.pageX+n.x),s=0.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(t.pageX+e.x)*0.5,o=(t.pageY+e.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enablePan)this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enableRotate)this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];if(e===void 0)e=new ht,this._pointerPositions[t.pointerId]=e;e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(t.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function kb(t){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(t))return;if(this._addPointer(t),t.pointerType==="touch")this._onTouchStart(t);else this._onMouseDown(t);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function zb(t){if(this.enabled===!1)return;if(t.pointerType==="touch")this._onTouchMove(t);else this._onMouseMove(t)}function Gb(t){switch(this._removePointer(t),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Gm),this.state=be.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function Hb(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ji.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=be.DOLLY;break;case ji.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=be.ROTATE}break;case ji.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=be.PAN}break;default:this.state=be.NONE}if(this.state!==be.NONE)this.dispatchEvent(Nu)}function Vb(t){switch(this.state){case be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function Wb(t){if(this.enabled===!1||this.enableZoom===!1||this.state!==be.NONE)return;t.preventDefault(),this.dispatchEvent(Nu),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Gm)}function Xb(t){if(this.enabled===!1)return;this._handleKeyDown(t)}function qb(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Qi.ROTATE:if(this.enableRotate===!1){this.state=be.NONE;break}this._handleTouchStartRotate(t),this.state=be.TOUCH_ROTATE;break;case Qi.PAN:if(this.enablePan===!1){this.state=be.NONE;break}this._handleTouchStartPan(t),this.state=be.TOUCH_PAN;break;default:this.state=be.NONE}break;case 2:switch(this.touches.TWO){case Qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=be.TOUCH_DOLLY_PAN;break;case Qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=be.TOUCH_DOLLY_ROTATE;break;default:this.state=be.NONE}break;default:this.state=be.NONE}if(this.state!==be.NONE)this.dispatchEvent(Nu)}function Yb(t){switch(this._trackPointer(t),this.state){case be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=be.NONE}}function Zb(t){if(this.enabled===!1)return;t.preventDefault()}function $b(t){if(t.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Jb(t){if(t.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class Ou extends Rr{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let t=new Wn;t.deleteAttribute("uv");let e=new Fs({side:cn}),n=new Fs,i=new bl(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new Fe(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new il(t,n,6),o=new mn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new Fe(t,Ur(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new Fe(t,Ur(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new Fe(t,Ur(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let u=new Fe(t,Ur(43));u.position.set(-0.462,8.89,14.52),u.scale.set(4.38,5.441,0.088),this.add(u);let d=new Fe(t,Ur(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,0.1),this.add(d);let h=new Fe(t,Ur(100));h.position.set(0,20,0),h.scale.set(1,0.1,1),this.add(h)}dispose(){super.dispose();let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function Ur(t){return new Ir({color:0,emissive:16777215,emissiveIntensity:t})}var Po=new P;function Zn(t,e,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Po.copy(e),Po[i]=0,Po.normalize();let c=0.5*o/(o+a),u=1-Po.angleTo(t)/l;if(Math.sign(Po[n])===1)return u*c;else return a/(o+a)+c+c*(1-u)}class Dl extends Wn{constructor(t=1,e=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(t/2,e/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new P,l=new P,c=new P(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,m=u.length/6,_=new P,y=0.5/r;for(let p=0,g=0;p<u.length;p+=3,g+=2)switch(a.fromArray(u,p),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),u[p+0]=c.x*Math.sign(a.x)+l.x*s,u[p+1]=c.y*Math.sign(a.y)+l.y*s,u[p+2]=c.z*Math.sign(a.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:_.set(1,0,0),h[g+0]=Zn(_,l,"z","y",s,n),h[g+1]=1-Zn(_,l,"y","z",s,e);break;case 1:_.set(-1,0,0),h[g+0]=1-Zn(_,l,"z","y",s,n),h[g+1]=1-Zn(_,l,"y","z",s,e);break;case 2:_.set(0,1,0),h[g+0]=1-Zn(_,l,"x","z",s,t),h[g+1]=Zn(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),h[g+0]=1-Zn(_,l,"x","z",s,t),h[g+1]=1-Zn(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),h[g+0]=1-Zn(_,l,"x","y",s,t),h[g+1]=1-Zn(_,l,"y","x",s,e);break;case 5:_.set(0,0,-1),h[g+0]=Zn(_,l,"x","y",s,t),h[g+1]=1-Zn(_,l,"y","x",s,e);break}}static fromJSON(t){return new Dl(t.width,t.height,t.depth,t.segments,t.radius)}}var Ot=Math.PI,rt=(t,e=0.6,n=0,i={})=>new Fs({color:t,roughness:e,metalness:n,...i}),en=rt(1513243,0.55),UE=rt(2368554,0.7),ue=rt(11843775,0.3,0.95),un=rt(14725194,0.3,0.95),Mn=rt(1118484,0.4),tn=rt(11580603,0.35,0.9),Ll=rt(15921902,0.5),xt=(t,e,n,i=0)=>i?new Dl(t,e,n,3,i):new Wn(t,e,n),qt=(t,e,n=32,i=t)=>new Pr(t,i,e,n),z=(t,e,n,i=0,s=0,r=0)=>{let o=new Fe(e,n);return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,t.add(o),o},Kb=24,Ke=(t,e,n,i=Kb)=>{let s=document.createElement("canvas");s.width=t*i,s.height=e*i;let r=s.getContext("2d"),o=new ol(s);return o.userData.go=()=>{r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,t,e),r.textBaseline="middle",n(r,t,e),o.needsUpdate=!0},o.userData.go(),o.colorSpace=Ka,o.anisotropy=8,o},se=(t,e,n,i,s=1.5,r="#f4f4f4",o="center",a=0)=>{t.save(),t.translate(n,i),t.rotate(a),t.fillStyle=r,t.font=`700 ${s}px Cove,Menlo,monospace`,t.textAlign=o,t.fillText(e,0,0),t.restore()},bi=(t,e,n,i,s,r=1.6,o)=>{let a=rt(i,0.5),l=(c)=>rt(16777215,0.45,0.05,{map:Ke(e,n,(u)=>{u.fillStyle="#"+new ce(i).getHexString(),u.fillRect(0,0,e,n),c(u,e,n)})});return z(t,xt(e,r,n),[a,a,s?l(s):a,o?l(o):a,a,a],0,-r/2,0)},Nl=(t,e,n,i=0.85,s="#d8b25a")=>{t.fillStyle=s,t.beginPath(),t.arc(e,n,i,0,7),t.fill(),t.fillStyle="#1a1a1a",t.beginPath(),t.arc(e,n,i*0.5,0,7),t.fill()},Gs=(t,e,n,i=1.6,s=0.8,r=Mn)=>{z(t,xt(i,0.6,s),r,e,0.3,n),z(t,xt(i*0.22,0.64,s),tn,e-i*0.4,0.32,n),z(t,xt(i*0.22,0.64,s),tn,e+i*0.4,0.32,n)},Hm=(t)=>t.traverse((e)=>{for(let n of[].concat(e.material||[]))n.map?.userData.go?.()});function Vm(t=470,e=330){return z(new _e,xt(t,3,e,1.4),[0,0,1,0,0,0].map((n)=>n?rt(16777215,0.85,0,{map:Ke(t/10,e/10,(i,s,r)=>{i.fillStyle="#1d1838",i.fillRect(0,0,s,r);for(let[o,a,l]of[[1,0.035,"#2a2350"],[5,0.08,"#40357a"]]){i.lineWidth=a,i.strokeStyle=l;for(let c=0;c<=s;c+=o)i.beginPath(),i.moveTo(c,0),i.lineTo(c,r),i.stroke();for(let c=0;c<=r;c+=o)i.beginPath(),i.moveTo(0,c),i.lineTo(s,c),i.stroke()}})}):rt(1906744,0.9)),0,-1.5,8)}function Wm(t,e){let n=new Du({antialias:!0,powerPreference:"low-power"});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=Ha,n.toneMapping=go,n.toneMappingExposure=0.82,t.prepend(n.domElement);let i=new Rr;i.background=new ce(1380395),i.environment=new Dr(n).fromScene(new Ou,0.04).texture,i.environmentIntensity=0.55;let s=new ln(30,1,5,4000),r=new Uu(s,n.domElement);r.minDistance=45,r.maxDistance=900,r.maxPolarAngle=1.45,r.zoomToCursor=!0;let o=new Ml(16774114,2.7);return o.position.set(-150,330,140),o.castShadow=!0,o.shadow.mapSize.set(4096,4096),Object.assign(o.shadow.camera,{left:-e,right:e,top:e*0.8,bottom:-e*0.8,near:50,far:800}),o.shadow.bias=-0.0004,o.shadow.normalBias=0.12,o.shadow.radius=4,i.add(o),{ren:n,sc:i,cam:s,ctl:r}}var ee=(t,e,n)=>{let i=Math.max(0,Math.min(1,(t-e)/(n-e)));return i<0.5?4*i**3:1-(2-2*i)**3/2};function Xm({G:t,P:e,loose:n,tags:i,STEPS:s,onPlay:r=()=>{},area:o=130,matSize:a=[300,220]}){let l=document.getElementById("stage"),c=document.getElementById("lay"),{ren:u,sc:d,cam:h,ctl:m}=Wm(l,o),_=Vm(...a);_.position.z=6,d.add(_,t);for(let lt in n)d.add(n[lt]);let y=rt(16762967,0.35,0.3,{emissive:16753183,emissiveIntensity:0.35}),p=new Map,g=new P;t.traverse((lt)=>lt.isMesh&&p.set(lt,lt.material));let M=0,w=0,S=0,A=0,E=!1,f=0,b=!1,C=0,N=()=>s[M],I=()=>N().play?.d||0,V=()=>{let lt=N();for(let ut in e)e[ut].visible=lt.on.includes(ut);for(let ut in n)n[ut].visible=lt.loose==ut;t.traverse((ut)=>{if(ut.isMesh)ut.material=p.get(ut)});for(let ut of lt.hot||[])e[ut].traverse((dt)=>{if(dt.isMesh)dt.material=y})},O=()=>{t.rotation.x=w*Ot,t.position.set(0,9+w*13+Math.sin(w*Ot)*22,N().z||0),t.updateMatrixWorld(!0)},F=()=>{let{clientWidth:lt,clientHeight:ut}=l,dt=[...N().lab||[],...N().say?.(f)||[]].map(([$t,kt,Ut,Xt,tt])=>[$t,t.localToWorld(new P(kt,Ut,Xt)),tt]);for(let[$t,kt,Ut,Xt]of i)if(n[Xt].visible)kt.updateWorldMatrix(!0,!1),dt.push([$t,kt.localToWorld(Ut.clone())]);c.innerHTML=dt.map(([$t,kt,Ut])=>{g.copy(kt).project(h);let Xt=$t.length*4.4+12;return`<span class="${Ut||""}" style="left:${Math.max(Xt,Math.min(lt-Xt,(g.x+1)/2*lt)).toFixed(1)}px;top:${((1-g.y)/2*ut).toFixed(1)}px">${$t}</span>`}).join("")},X=new ln(24,1,5,500),Q=()=>{let lt=N().zoom?.(f);if(!lt?.length)return;let{clientWidth:ut,clientHeight:dt}=l,$t=Math.round(Math.min(190,ut*0.27,dt*0.34)),kt=Math.round($t*0.86),Ut="";u.setScissorTest(!0),lt.forEach((Xt,tt)=>{let ot=lt.length>1?$t:$t*2+10,ft=Xt.right?ut-10-ot:10+tt*(ot+10),wt=Xt.low?dt-kt-98:10,Et=t.localToWorld(new P(...Xt.p));X.aspect=ot/kt,X.position.copy(Et).add(new P(...Xt.dir||[0,0.95,0.3]).normalize().multiplyScalar(Xt.w/X.aspect/2/Math.tan(X.fov*Ot/360))),X.lookAt(Et),X.updateProjectionMatrix(),X.updateMatrixWorld(),u.setViewport(ft,dt-wt-kt,ot,kt),u.setScissor(ft,dt-wt-kt,ot,kt),u.render(d,X),Ut+=`<div class="cu ${Xt.c||""}" style="left:${ft}px;top:${wt}px;width:${ot}px;height:${kt}px"><b>${Xt.q}</b></div>`+(Xt.marks||[]).map(([Ht,Vt,...le])=>(g.copy(t.localToWorld(new P(...le))).project(X),`<span class="mk" style="left:${(ft+(g.x+1)/2*ot+Vt*ot*0.2).toFixed(1)}px;top:${(wt+(1-g.y)/2*kt).toFixed(1)}px">${Ht}</span>`)).join("")}),u.setScissorTest(!1),u.setViewport(0,0,ut,dt),c.insertAdjacentHTML("beforeend",Ut)},B=()=>{A||=requestAnimationFrame(()=>{A=0,u.render(d,h),F(),Q()})};m.addEventListener("change",B),m.addEventListener("start",()=>E=!0);let et=()=>{},G=()=>{},Y=(lt)=>{et(N().on),f=Math.max(0,Math.min(I(),lt)),N().play?.f(f),G(),t.updateMatrixWorld(!0),r(I()?f/I():1,b),B()},Tt=(lt)=>{if(!b)return;let ut=Math.min(0.25,(lt-C)/1000);if(C=lt,f+ut>=I())b=!1;if(Y(f+ut),b)requestAnimationFrame(Tt)},Mt=()=>{if(!I())return;if(f>=I())Y(0);b=!0,C=performance.now(),r(f/I(),b),requestAnimationFrame(Tt)},K=()=>{b=!1,r(I()?f/I():1,b)},at=()=>{let lt=N(),ut=l.clientWidth/l.clientHeight,[dt,$t,kt,Ut=0,Xt=6]=lt.view||[94,84,2],tt=new P(Ut,Xt,kt),ot=Math.max($t,dt/ut)/2/Math.tan(h.fov*Ot/360)*1.06;return[tt.clone().addScaledVector((lt.dir?new P(...lt.dir):new P(0,1,w>0.5?0.34:lt.tilt??0.8)).normalize(),ot),tt]};function Dt(lt=850,ut){cancelAnimationFrame(S);let dt=w,$t=N().flip?1:0;w=$t,O();let[kt,Ut]=at(),Xt=h.position.clone(),tt=m.target.clone(),ot=(Et)=>{w=dt+($t-dt)*Et,O(),h.position.lerpVectors(Xt,kt,Et),m.target.lerpVectors(tt,Ut,Et),m.update(),B()};if(!lt)return ot(1),ut?.();ot(0);let ft=performance.now(),wt=(Et)=>{let Ht=Math.max(0,Math.min(1,(Et-ft)/lt));if(ot(ee(Ht,0,1)),Ht<1)S=requestAnimationFrame(wt);else ut?.()};S=requestAnimationFrame(wt)}return new ResizeObserver(()=>{let{clientWidth:lt,clientHeight:ut}=l;if(!lt||!ut)return;if(u.setSize(lt,ut,!1),h.aspect=lt/ut,h.updateProjectionMatrix(),!E)Dt(0);B()}).observe(l),document.fonts.load("700 20px Cove").then(()=>{Hm(d),B()}),V(),O(),{STEPS:s,onPose(lt,ut){et=lt,G=ut},repose(){Y(f)},info:()=>{let lt=performance.now();return u.render(d,h),u.getContext().finish(),[+(performance.now()-lt).toFixed(1),u.info.render.calls]},at:Y,play:Mt,pause:K,get f(){return w},get t(){return f},get d(){return I()},get on(){return b},toggle(){b?K():Mt()},home(){E=!1,Dt(600)},step(lt,ut=!0){let dt=!!N().loose!=!!s[lt].loose||!!N().far!=!!s[lt].far;K(),N().play?.f(I()),M=lt,E=!1,f=0,V(),Y(ut?0:I()),Dt(dt?0:850,()=>{if(ut&&M==lt)Mt()})}}}var ku="3V3 3V3 RST 4 5 6 7 15 16 17 18 8 3 46 9 10 11 12 13 14 5V GND".split(" "),zu="GND TX RX 1 2 42 41 40 39 38 37 36 35 0 45 48 47 21 20 19 GND GND".split(" "),os=(t)=>(t-12.5)*2.54,as=(t)=>(t-9.5)*2.54,Fu=(t)=>23-t,Se={pinBack:1,sockBack:3,sockFront:13,pinFront:15,extra:16,power:18},Gu={"5V":[1,6],"3V3":[8,11],GND:[13,24]},Zm=[{k:"mic",n:"Microphone",c:16762967,p:{WS:"4",SCK:"5",SD:"6"}},{k:"amp",n:"Amplifier",c:15763770,p:{DIN:"7",BCLK:"15",LRC:"16"}},{k:"blue",n:"Blue button",c:3516392,p:{A:"17"}},{k:"led",n:"Light bar",c:15329774,p:{DIN:"18"}},{k:"knob",n:"Knob press",c:4177762,p:{SW:"8"}},{k:"touch",n:"Touch",c:10124266,p:{T_IRQ:"12",T_DO:"13",T_CS:"14"}},{k:"turn",n:"Knob",c:4177762,p:{CLK:"1",DT:"2"}},{k:"screen",n:"Screen",c:15229108,p:{LED:"42",CS:"41",DC:"40",RESET:"39"}},{k:"red",n:"Red button",c:14826318,p:{A:"38"}},{k:"bus",n:"Screen and touch",c:15229108,p:{SCK:"21",SDI:"47",T_CLK:"21b",T_DIN:"47b"}}],jb=[...new Set(Zm.flatMap((t)=>Object.values(t.p)).map((t)=>t.replace("b","")))],Qb=["21","47"],Bu=(t)=>{let e=ku.indexOf(t);return e>=0?{c:Fu(e),r:Se.pinBack,s:Se.sockBack}:{c:Fu(zu.indexOf(t)),r:Se.pinFront,s:Se.sockFront}},Hu=jb.map((t)=>({v:t,...Bu(t),e:Qb.includes(t)?Se.extra:Bu(t).r})).sort((t,e)=>t.r-e.r||e.c-t.c),tS=[[9,12,Se.pinBack],[3,4,Se.pinBack],[7,14,Se.pinFront],[2,6,Se.pinFront],[2,6,Se.extra],...Object.values(Gu).map(([t,e])=>[e-t+1,t,Se.power])],$m=[Se.sockBack,Se.sockFront].flatMap((t)=>[...new Set([2,23,...t==Se.sockBack?[3]:[],...Hu.filter((e)=>e.s==t).map((e)=>e.c)])].sort((e,n)=>e-n).map((e)=>[e,t])),Jm=[["w_5v","5V",[3,Se.sockBack],[1,Se.power],55],["w_3v3","3V3",[23,Se.sockBack],[11,Se.power],65],["w_gnd","GND",[23,Se.sockFront],[23,Se.power],20]],Hs=(t,e)=>String.fromCharCode(83-e)+t;var Ul=(t,e)=>(e==Se.sockBack?ku:zu)[23-t],Io=(t,e)=>[Hs(t,e),"ESP32 socket, "+(/^\d/.test(Ul(t,e))?"pin ":"")+Ul(t,e)],rs=(t,e)=>[Hs(e,Se.power),t+" row"],eS=(t,e)=>t==e,qm=(t)=>{let e=(i)=>$m.some((s)=>s[0]==i&&s[1]==t),n=[];for(let i=22;i>=2;i--)if((e(i)||e(i+1))&&!eS(Ul(i,t),Ul(i+1,t)))n.push([...Io(i+1,t),...Io(i,t),[]]);return n},Ym=(t)=>Hu.flatMap((e,n)=>e.s!=t?[]:[[...Io(e.c,t),Hs(e.c,e.r),"wire pin "+e.v,["links:"+n]],...e.e!=e.r?[[...Io(e.c,t),Hs(e.c,e.e),"second wire pin "+e.v,["links:"+n]]]:[]]),kE=[{k:"jback",n:"Back row: pin wires",ok:1,step:8,p:Ym(Se.sockBack)},{k:"jfront",n:"Front row: pin wires",ok:1,step:8,p:Ym(Se.sockFront)},{k:"nback",n:"Back row: neighbours",step:8,p:qm(Se.sockBack)},{k:"nfront",n:"Front row: neighbours",step:8,p:qm(Se.sockFront)},{k:"rails",n:"The 3 power rows, end to end",ok:1,step:11,p:Object.entries(Gu).map(([t,[e,n]],i)=>[Hs(e,Se.power),t+" row, first pin",Hs(n,Se.power),t+" row, last pin",["rails:"+i]])},{k:"feeds",n:"ESP32 sockets to the power rows",ok:1,step:11,p:Jm.map(([t,e,[n,i]])=>[...Io(n,i),...rs(e,e=="GND"?13:e=="3V3"?8:6),[t]])},{k:"apart",n:"Power rows apart",step:11,p:[[...rs("5V",5),...rs("GND",16),[]],[...rs("3V3",10),...rs("GND",14),[]],[...rs("5V",6),...rs("3V3",8),[]],[Hs(6,Se.extra),"second wire pin 21",...rs("5V",6),[]]]}];var Vu=new _e,ct={};var Qt=(t,e)=>{let n=new _e;e(n),Vu.add(n),ct[t]=n};var Wu=rt(13666894,0.35,0.85),Km=rt(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8});var Vs=new P(0,-1,0),Or=(t,e,n,i)=>t.quaternion.setFromUnitVectors(Vs,new P(e,n,i).normalize());Qt("iron",(t)=>{let e=new _e;z(e,qt(1.3,7,20,0.25),rt(13209434,0.35,0.8),0,3.5,0),z(e,qt(2,16),ue,0,15,0),z(e,qt(3.4,3),rt(2763312,0.6),0,24,0),z(e,qt(3,34),rt(4156415,0.5),0,42,0),Or(e,0.55,1,0.5),t.add(e);let n=new _e;z(n,qt(0.4,40,10),rt(14672874,0.3,0.9),0,20,0),Or(n,-0.9,1,0.35),t.add(n)});var Ol=(t,e)=>{let n=new _e;return z(n,qt(0.7,9,14,0.12),ue,0,4.5,0),z(n,qt(2.1,26,20,1.6),rt(e,0.5),0,22,0),z(n,qt(2.8,1.6),rt(e,0.5),0,10,0),n.scale.setScalar(0.75),t.add(n),n};Qt("probes",(t)=>{Or(Ol(t,14826318),0.45,-1,-0.25),Or(Ol(t,2434348),-0.45,-1,-0.25)});var wn=(t,e)=>t.position.y=e,ii=(t)=>ct[t].children,Do=ct.iron.children,Xu=(t,e,n,i=-1.9)=>{Do[0].position.set(t,i-n,e),Do[1].position.set(t-0.3,i-0.2-n*1.6,e)};for(let t of Do)t.scale.setScalar(0.6);Do[0].quaternion.setFromUnitVectors(Vs,new P(-0.5,1,0.45).normalize());Do[1].quaternion.setFromUnitVectors(Vs,new P(0.8,1,0.3).normalize());var WE=[[0.45,-1,-0.25],[-0.45,-1,-0.25]].map((t)=>new gn().setFromUnitVectors(Vs,new P(...t).normalize())),XE=[[0.45,1,0.3],[-0.45,1,0.3]].map((t)=>new gn().setFromUnitVectors(Vs,new P(...t).normalize()));var nS=["OFF","750","200","200u","2000u","20m","200m","10A","hFE","","200","2000","20k","200k","2000k","200m","2000m","20","200","1000"],iS=[[1,2,"#e9e9ee"],[3,6,"#4fc06a"],[7,8,"#ff6b6b"],[10,14,"#4fc06a"],[15,19,"#e9e9ee"]],ls=10,ki=17,sS=0,Zu=2,No=(t)=>t*Ot/10,Fl=(t,e)=>[Math.sin(No(t))*e,Zu-Math.cos(No(t))*e],Fr=(t)=>new P(...t),$u={red:[23,38],black:[23,52]},Lo="",Tn,Ws,tg,Bl;Qt("dmm",(t)=>{Tn=new _e,t.add(Tn),z(Tn,xt(70,24,126,5),rt(1710623,0.6),0,12,0);let e=z(Tn,new Dn(66,122),rt(16777215,0.6,0,{map:Ke(66,122,(i)=>{i.fillStyle="#16161a",i.fillRect(0,0,66,122),i.translate(33,61);for(let[s,r,o]of iS)i.strokeStyle=o,i.lineWidth=0.6,i.beginPath(),i.arc(0,Zu,30,No(s)-Ot/2-0.11,No(r)-Ot/2+0.11),i.stroke();nS.forEach((s,r)=>{let[o,a]=Fl(r,24.6);se(i,s,o,a,r==ls||r==ki?4.2:s.length>3?2.3:2.9,r?"#fff":"#ff6b6b"),i.fillStyle="#fff";let[l,c]=Fl(r,20);i.beginPath(),i.arc(l,c,0.5,0,7),i.fill()});{let[s,r]=Fl(9,24.6);i.fillStyle="#ff6b6b",i.beginPath(),i.moveTo(s-1.6,r-1.6),i.lineTo(s+1.2,r),i.lineTo(s-1.6,r+1.6),i.fill(),i.fillRect(s+1.2,r-1.6,0.5,3.2)}se(i,"DCV",-27,-25,3.4,"#fff"),se(i,"ACV",27,-25,3.4,"#fff"),se(i,"Ω",-14,32,4.4,"#4fc06a"),se(i,"DT-830B",-18,42,4,"#fff"),se(i,"DIGITAL",-18,47,2.6,"#cfcfd6"),se(i,"MULTIMETER",-18,50.4,2.6,"#cfcfd6"),se(i,"VΩmA",12.5,38,3.4,"#ff8b8b"),se(i,"COM",12.5,52,3.4,"#fff"),se(i,"10A",26,27.5,2.6,"#ff6b6b")},14)}),0,24.06,0);e.rotation.x=-Ot/2,e.castShadow=!1;for(let[i,s]of[[29,32],...Object.values($u)])z(Tn,qt(3.4,0.8),en,i==29?29:i,24.3,s);let n=z(Tn,new Dn(50,21),rt(16777215,0.35,0,{map:Ke(50,21,(i)=>{if(i.fillStyle="#a9bb9f",i.fillRect(0,0,50,21),!Lo)return;i.fillStyle="#141a14",i.font="700 17px Cove,Menlo,monospace",i.textBaseline="middle";let s=/^-?1$/.test(Lo);i.textAlign=s?"left":"right",i.fillText(Lo,s?5:47,11.6)},10)}),0,24.2,-46);n.rotation.x=-Ot/2,n.castShadow=!1,tg=n.material.map,Ws=new _e,Ws.position.set(0,24,Zu),Tn.add(Ws),z(Ws,qt(17,4,48),rt(986899,0.5),0,2,0),z(Ws,xt(8,5,32,1.5),rt(2105382,0.5),0,5.5,0),z(Ws,xt(1.6,0.5,9),rt(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.7}),0,8.1,-10.5),Bl=z(Tn,new Us(4.3,0.55,10,32),rt(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.9}),0,24.6,0),Bl.rotation.x=Ot/2;for(let[i,s]of[["red",14164783],["black",2434348]]){let[r,o]=$u[i];z(Tn,qt(3,9),rt(s,0.5),r,28,o)}for(let i of[14826318,2434348]){let s=Ol(t,i);s.name="tip"}for(let i of[14164783,2434348])z(t,new bn,rt(i,0.5)).name="lead";for(let i of[0,1]){let s=z(t,new Us(2.6,0.45,8,32),new Cr({color:16762967,depthTest:!1}));s.name="halo",s.renderOrder=9,s.castShadow=!1,s.rotation.x=Ot/2}});var Ju=(t)=>ct.dmm.children.filter((e)=>e.name==t),qu=Ju("tip"),rS=Ju("lead"),oS=Ju("halo"),aS=(t)=>{if(t!=Lo)Lo=t,tg.userData.go()},lS=(t)=>{let e=Math.floor(t);return No(e)+(t-e)*Ot/10},cS=(t)=>{Ws.rotation.y=-lS(t);let[e,n]=Fl(Math.round(t),24.6);Bl.position.set(e,24.6,n),Bl.visible=Math.round(t)!=0};var Si=(t,e,n)=>new gn().setFromUnitVectors(Vs,Fr([t,e,n]).normalize()),hS={1:[Si(0.4,-1,-0.75),Si(-0.4,-1,-0.75)],"-1":[Si(0.4,1,0.75),Si(-0.4,1,0.75)]},Nn=2.8,xn=1.5;function zi(t,{to:e=ls,from:n=e,spot:i=[-166,-9,50],scale:s=0.62,size:r=1.5,sg:o=1,cap:a=[-60,24,-76],rest:l,before:c,plain:u,lean:d,halo:h=1,lead:m=xn,good:_=[i[0],i[1]+o*16,i[2]-o*(63*s+7)]}={}){let y=m+t.length*Nn+0.2,p=e==ki?"0.00":"1",g=l||[[i[0]+34,i[1]+o*3,i[2]+o*6],[i[0]+40,i[1]+o*3,i[2]+o*16]],M=(A)=>{let E=Math.floor((A-m)/Nn);return A<m?[-1,0]:[Math.min(E,t.length-1),A-m-Math.min(E,t.length-1)*Nn]};return{play:{d:y,f:(A)=>{c?.(A),Tn.position.set(...i),Tn.scale.setScalar(s),Tn.rotation.x=o>0?0:Ot;let E=ee(A,0.2,1.1),[f,b]=M(A),C=(G)=>t[G]?.[8]??e,N=C(Math.max(f,0)),I=N==ki+1?"00.0":N>=ls&&N<=ls+4?"1":"0.00";cS(f<1?n+(N-n)*E:C(f-1)+(N-C(f-1))*ee(b,0.1,0.75));let V=f<1?g:t[f-1],O=f<0?g:t[f],F=ee(b,0,0.85),X=f>=0&&b>0.85&&!t[f][7],Q=f<0?"":t[f][2],B=typeof Q=="function"?Q(b):Q;aS(zl&&X?B=="1"?"00.3":I:n==sS&&A<0.5?"":!X?I:b<1.05&&B!="1"&&N==ki?(+B*0.93).toFixed(2):B),qu.forEach((G,Y)=>{if(G.scale.setScalar(r*0.75),G.quaternion.copy((d||hS[o])[Y]),G.position.set(...[0,1,2].map((Tt)=>V[Y][Tt]+(O[Y][Tt]-V[Y][Tt])*F)),V[Y].some((Tt,Mt)=>Math.abs(Tt-O[Y][Mt])>0.1))G.position.y+=o*Math.sin(F*Ot)*14;if(X&&!Y&&t[f][9])G.position.x+=t[f][9]*ee(b,1.1,2.6);G.updateMatrix()}),oS.forEach((G,Y)=>{if(G.visible=X,X){if(G.position.set(...O[Y]),G.position.y+=o*0.3,!Y&&t[f][9])G.position.x+=t[f][9]*ee(b,1.1,2.6);G.scale.setScalar(h*r*(0.75+0.3*Math.abs(Math.sin((b-0.85)*4)))),G.material.color.set(zl?16727536:O[3]===!1?16762967:8188570)}}),Tn.updateMatrix(),rS.forEach((G,Y)=>{let[Tt,Mt]=$u[Y?"black":"red"],K=Fr([Tt,32,Mt]).applyMatrix4(Tn.matrix),at=Fr([0,36,0]).applyMatrix4(qu[Y].matrix),Dt=Fr([0,1,0]).applyQuaternion(qu[Y].quaternion),lt=i[1]+o*3,ut=new In([K,K.clone().add(Fr([5,o*5,0])),Fr([K.x+(at.x-K.x)*0.5,lt+o*(10+Y*3),Math[o>0?"max":"min"](K.z,at.z)+o*(4+Y*5)]),at.clone().addScaledVector(Dt,11),at],!1,"centripetal");G.geometry.dispose(),G.geometry=new Ln(ut,48,0.95*r/1.5,8)});let et=new Set(f>=0&&(X||t[f][7]&&b>1.3)?t[f][4]||[]:[]);for(let G of Yu)if(!et.has(G))jm(G).material=Qm[G],Yu.delete(G);for(let G of et){let Y=jm(G);if(Y.material!=kl)Qm[G]=Y.material,Y.material=kl,Yu.add(G)}},lead:m,list:t},say:(A)=>{let[E,f]=M(A);if(E<0)return[];if(t[E][7])return[[t[E][5],...a]];if(t[E][6]==="")return[[t[E][5],...a]];let b=t[E][6]||(t[E][2]=="1"?"only a 1, or above 50":"00.0 to 03.0");return[[(u?"":`${E+1} of ${t.length}: `)+t[E][5],...a],[`Good: ${b}`,..._,"good"]]}}}var jm=(t)=>{let[e,n]=t.split(":"),i=ct[e];return n?i.children[n].children[0]:i.children[0]},kl=rt(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),Yu=new Set,Qm={};var zl=!1,Ku=()=>zl,eg=(t)=>{zl=!!t,kl.color.set(t?16727536:8188570),kl.emissive.set(t?14684368:4186218)};var Ae=(t,e,n,i,s,r,o)=>({id:t,side:"under",a:e,an:n,b:i,bn:s,col:r,thick:o}),Hl={drvPower:[Ae("v1","K4","BAT row","X11","Driver 1, VM","red",1),Ae("g1","P2","GND row","X13","Driver 1, GND","black",1),Ae("v2","L4","BAT row","X2","Driver 2, VM","red",1),Ae("g2","O2","GND row","X4","Driver 2, GND","black",1)],drv3v3:[Ae("a1","I10","3V3 row","R11","Driver 1, PWMA","orange"),Ae("a2","R11","Driver 1, PWMA","R17","Driver 1, PWMB","orange"),Ae("a3","R11","Driver 1, PWMA","X12","Driver 1, VCC","orange"),Ae("a4","H10","3V3 row","R8","Driver 2, PWMB","orange"),Ae("a5","R8","Driver 2, PWMB","R2","Driver 2, PWMA","orange"),Ae("a6","R2","Driver 2, PWMA","X3","Driver 2, VCC","orange")],standby:[Ae("s1","E6","ESP32 pin 4","R5","Driver 2, STBY","white"),Ae("s2","R5","Driver 2, STBY","R14","Driver 1, STBY","white")],front:[Ae("f1","J16","ESP32 pin 32","R13","Driver 1, AIN1","yellow"),Ae("f2","I16","ESP32 pin 33","R12","Driver 1, AIN2","green"),Ae("f3","H16","ESP32 pin 25","R15","Driver 1, BIN1","blue"),Ae("f4","G16","ESP32 pin 26","R16","Driver 1, BIN2","purple")],rear:[Ae("r1","F6","ESP32 pin 16 (RX2)","R4","Driver 2, AIN1","yellow"),Ae("r2","G6","ESP32 pin 17 (TX2)","R3","Driver 2, AIN2","green"),Ae("r3","K6","ESP32 pin 21","R6","Driver 2, BIN1","blue"),Ae("r4","N6","ESP32 pin 22","R7","Driver 2, BIN2","purple")],motors:[["Front left","X14","AO1","X15","AO2"],["Front right","X17","BO1","X16","BO2"],["Rear left","X5","AO1","X6","AO2"],["Rear right","X8","BO1","X7","BO2"]],sense:[Ae("n1","L3","the 2 resistors","L16","ESP32 pin 34","green")],lights:[Ae("wl","E4","5V row","whiteL","white lights, resistors","red"),Ae("ws","I6","ESP32 pin 18","whiteS","white lights, short legs","white"),Ae("rs","J6","ESP32 pin 19","redL","red lights, resistors","yellow"),Ae("rg","K2","GND row","redS","red lights, short legs","black"),Ae("ol","C16","ESP32 pin 13","leftL","left yellow light, resistor","orange"),Ae("or","O6","ESP32 pin 23","rightL","right yellow light, resistor","blue"),Ae("og","M2","GND row","turnS","yellow lights, short legs","black")]},Uo=(t)=>Hl[t].map((e)=>[e.a,e.an,e.b,e.bn,["w_"+e.id]]),ng=["GND","PWMB","BIN2","BIN1","STBY","AIN1","AIN2","PWMA"],ig=["GND","BO1","BO2","AO2","AO1","GND","VCC","VM"],Gl=(t,e,n,i)=>i.slice(1).map((s,r)=>[n+(e-r),`Driver ${t}, ${i[r]}`,n+(e-r-1),`Driver ${t}, ${s}`,[]]),Br={BAT:["M4","BAT row, row 4"],"5V":["C4","5V row, row 4"],GND:["H2","GND row, row 2"],"3V3":["E10","3V3 row, row 10"]},uS=[{k:"rows",n:"ESP32 to the power rows",ok:1,p:[["A16","ESP32 pin VIN","C4","5V row, row 4",["links:0"]],["B6","ESP32 pin GND","H2","GND row, row 2",["links:1"]],["A6","ESP32 pin 3V3","E10","3V3 row, row 10",["links:2"]]]},{k:"power",n:"Battery power to the drivers",ok:1,p:Uo("drvPower")},{k:"v33",n:"3.3V to the drivers",ok:1,p:Uo("drv3v3")},{k:"stby",n:"The on signal",ok:1,p:Uo("standby")},{k:"front",n:"Signals for the front wheels",ok:1,p:Uo("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,p:Uo("rear")},{k:"apart",n:"Power rows",p:[["BAT","3V3"],["BAT","5V"],["BAT","GND"],["5V","GND"],["3V3","GND"],["5V","3V3"]].map(([t,e])=>Br[t][0]<Br[e][0]?[...Br[t],...Br[e],[]]:[...Br[e],...Br[t],[]])},{k:"d1l",n:"Driver 1, ESP32 side",p:Gl(1,18,"R",ng)},{k:"d1r",n:"Driver 1, motor side",p:Gl(1,18,"X",ig)},{k:"d2l",n:"Driver 2, ESP32 side",p:Gl(2,9,"R",ng)},{k:"d2r",n:"Driver 2, motor side",p:Gl(2,9,"X",ig)},{k:"esp",n:"ESP32 legs",p:[["A16","VIN","B16","GND"],["F16","27","G16","26"],["H16","25","I16","33"],["J16","32","K16","35"],["A6","3V3","B6","GND"],["D6","2","E6","4"],["G6","TX2","H6","5"],["J6","19","K6","21"],["K6","21","L6","RX0"],["M6","TX0","N6","22"],["N6","22","O6","23"]].map(([t,e,n,i])=>[t,"ESP32 pin "+e,n,"ESP32 pin "+i,[]])}],dS="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),fS="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),sg=(t)=>String.fromCharCode(65+t),rg=(t,e)=>t.map((n,i)=>[sg(i)+e,"ESP32 pin "+n,sg(i+1)+e,i<14?"ESP32 pin "+t[i+1]:"empty leg",[]]),kr=(t)=>uS.find((e)=>e.k==t),KE=[{k:"rails",n:"The 4 bare wires, end to end",ok:1,wire:0,p:[["A4","5V row, first end","G4","5V row, other end",[]],["I4","BAT row, first end","P4","BAT row, other end",[]],["A2","GND row, first end","P2","GND row, other end",[]],["B10","3V3 row, first end","I10","3V3 row, other end",[]]]},kr("rows"),kr("apart"),{k:"e16",n:"ESP32 legs, row 16",p:rg(dS,16)},{k:"e6",n:"ESP32 legs, row 6",p:rg(fS,6)},kr("d1l"),kr("d1r"),kr("d2l"),kr("d2r")],jE={k:"motor",n:"The 4 motors",ok:1,p:Hl.motors.map(([t,e,n,i,s],r)=>[e,`${t}, ${n}`,i,`${t}, ${s}`,[]])},QE={k:"mgap",n:"Between the motor wires",p:[["X18","Driver 1, GND","X17","Front right, BO1"],["X16","Front right, BO2","X15","Front left, AO2"],["X14","Front left, AO1","X13","Driver 1, GND"],["X9","Driver 2, GND","X8","Rear right, BO1"],["X7","Rear right, BO2","X6","Rear left, AO2"],["X5","Rear left, AO1","X4","Driver 2, GND"]].map((t)=>[...t,[]])};var Mi=(t,e,n)=>[["A number, 00.0 to 03.0","g","ok"],["Only a 1","r","bad",t,e],["It jumps, or it is above 03.0","","bad",n||"The contact is weak. Press harder on bare metal and test again. The same? Heat both ends of this wire again, until the solder flows onto both parts.",e]],Oo=(t)=>[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",t]];var og="Must be connected",ag="Must not touch",Vl="Measure volts";Qt("blob",(t)=>{z(t,new _n(1,18,12),rt(16727536,0.35,0.2,{emissive:14684368,emissiveIntensity:0.7})).scale.set(0.9,0.7,1.7)});var aA=[Si(0.95,1,0.12),Si(-0.95,1,0.12)];var pS=[["A16","A4"],["B6","B2"],["A6","B10"]],lA=[...pS,...["drvPower","drv3v3","standby","front","rear"].flatMap((t)=>Hl[t].map((e)=>[e.a,e.b]))];function lg(t){let e=[];for(let a in ct)if(a.startsWith("w_")){let[,l,c]=ct[a].children;e.push({id:a,o:[ct[a]],e:[l.position,c.position]})}for(let a of["mbred","mbblk"])if(ct[a])e.push({id:a,o:[ct[a]],e:[]});if(ct.links?.children.forEach((a,l)=>e.push({id:"links:"+l,o:[a],e:[a.children[1].position,a.children[2].position]})),ct.mstub)for(let a=0;a<ct.mstub.children.length;a+=2){let[l,c]=ct.mstub.children.slice(a,a+2);e.push({id:"mstub",o:[l,c],e:[c.position]})}let n=["dmm","probes"].flatMap((a)=>ct[a]?a=="dmm"?ct[a].children.filter((l)=>l.name=="tip"||l.name=="lead"):ct[a].children:[]),i={mode:"all",tips:!0,pts:[],glow:[]},s=new Set,r=new Map(Object.entries(ct).map(([a,l])=>[l,a])),o=(a,l)=>Math.hypot(a.x-l[0],a.z-l[2])<1.3&&Math.abs(a.y-l[1])<5;return t.onPose((a)=>{for(let l of s){let c=r.get(l);l.visible=!c||a.includes(c)}s.clear()},()=>{let a=(l)=>{if(l.visible)l.visible=!1,s.add(l)};if(!i.tips)n.forEach(a);if(i.mode=="all")return;for(let l of e)if(i.mode=="none"||!(i.glow.includes(l.id)||l.e.some((c)=>i.pts.some((u)=>o(c,u)))))l.o.forEach(a)}),t.show=(a)=>{Object.assign(i,a),t.repose()},t.shown=()=>e.filter((a)=>a.o[0].visible&&(!a.id.startsWith("links")||ct.links.visible)&&(a.id!="mstub"||ct.mstub.visible)).map((a)=>a.id),t}var cg=(t,e,n)=>z(t,qt(0.35,1.5,14,0.95),tn,os(e),-2.3,as(n)).rotation.x=Ot,ju=(t,e,n,i,s)=>{for(let r=0;r<n;r++){let o=os(e+r),a=as(i);if(s)z(t,xt(2.44,8.5,2.5),en,o,4.25,a),z(t,xt(1.1,0.2,1.1),rt(328966,0.9),o,8.5,a),z(t,xt(0.6,3.4,0.3),un,o,-1.5,a);else z(t,xt(2.44,2.5,2.5),en,o,1.25,a),z(t,xt(0.64,8.5,0.64),un,o,4.25,a),z(t,xt(0.64,3.2,0.64),un,o,-1.5,a)}},vA=rt(13666894,0.35,0.85);var Wl=24,Xl=18,vn=(t,e)=>String.fromCharCode(64+e)+t,En=(t)=>[+t.slice(1),t.charCodeAt(0)-64],Gt=os,Fo=(t)=>19-t,Nt=(t)=>as(Fo(t)),ed="5V CMD SD3 SD2 G13 GND G12 G14 G27 G26 G25 G33 G32 G35 G34 SN SP EN 3V3".split(" "),nd="CLK SD0 SD1 G15 G2 G0 G4 G16 G17 G5 G18 G19 GND G21 RXD TXD G22 G23 GND".split(" "),wi=-3,Jn=17,ri=7,Gi=15,Bo="GND PWMB BIN2 BIN1 STBY AIN1 AIN2 PWMA".split(" "),id="GND BO1 BO2 AO2 AO1 GND VCC VM".split(" "),Ti=[18,24],Ei=[18,9],Hi={};ed.forEach((t,e)=>wi+e>0&&(Hi[vn(wi+e,Jn)]="ESP32 "+t));nd.forEach((t,e)=>wi+e>0&&(Hi[vn(wi+e,ri)]="ESP32 "+t));Ei.forEach((t,e)=>{Bo.forEach((n,i)=>Hi[vn(Ti[0],t-i)]=`Driver ${e+1}, ${n}`),id.forEach((n,i)=>Hi[vn(Ti[1],t-i)]=`Driver ${e+1}, ${n}`)});var td={GND:[1,16,2],BAT:[1,10,4]};for(let t in td){let[e,n,i]=td[t];for(let s=e;s<=n;s++)Hi[vn(s,i)]=t+" row"}Hi.C1="the 2 resistors";var nn=(t,e,n,i,s,r={})=>({id:t,net:e,col:n,thick:i,a:s[0],b:s.at(-1),way:s.slice(1,-1),...r}),zr=(t,e,n,i)=>nn(t,e,"copper",0,n,{bare:1,dots:i}),An={gnd:[zr("g1","GND",["B1","B16"],["B1","B3","B5","B10","B16"]),zr("g2","GND",["G15","G16","I16","I18"],["G15","G16","I16","I17","I18"]),nn("g3","GND","black",1,["B16","G16"],{top:1}),nn("g4","GND","black",1,["I17","R17"],{top:1,bend:"R18"})],bat:[zr("p1","BAT",["D1","D10"],["D1","D3","D5","D7","D10"]),zr("p2","BAT",["A22","A24","B24"],["A22","A23","A24","B24"]),nn("p3","BAT","red",1,["D7",[7,1.6],[7.8,1],[21,1],"A22"],{top:1}),nn("p4","BAT","red",1,["A23",[21.6,2.4],[21.6,8.6],"J23"],{top:1,bend:"K24"})],v33:[zr("v1","3V3",["Q18","Q19","B19","B18"],["Q18","Q19","N19","L19","K19","H19","E19","C19","B19","B18"]),...["N","K","H","E"].map((t,e)=>zr("v"+(e+2),"3V3",[t+19,t+18],[t+18])),nn("v6","3V3","orange",0,["Q15","Q18"]),nn("v7","3V3","orange",0,["L19","L24"]),nn("v8","3V3","orange",0,["C19","C24"])],front:[nn("f1","G32","yellow",0,["Q9",[9.3,16],[17.3,16],"P18"]),nn("f2","G33","green",0,["Q8",[8,15.6],[8.6,15],[17.3,15],"O18"]),nn("f3","G25","blue",0,["Q7",[7,13.6],[7.6,13],[17.3,13],"M18"]),nn("f4","G26","purple",0,["Q6",[6,12.6],[6.6,12],[17.3,12],"L18"])],rear:[nn("r1","G23","yellow",0,["G14",[14.5,6.1],[17.1,6.1],"G18"]),nn("r2","G22","green",0,["G13",[13.4,5.2],[17.2,5.2],"F18"]),nn("r3","G21","blue",0,["G10",[11.2,6],[12.7,4],[17.3,4],"D18"]),nn("r4","G19","purple",0,["G8",[8.7,6],[10.8,5.5],[12.1,3],[17.3,3],"C18"])],sense:[nn("n1","G34","white",0,["C1",[0,3.7],[0,16.2],[0.2,18.2],[0.8,18.65],[9.8,18.65],[10.7,18.1],"Q11"])]},ko=["D10","B10"],dg=[["D1","C1","33k"],["C1","B1","5k"]],si=(t,e,n,i,s,r,o,a,l)=>({id:t,net:e,h:n,to:i,col:s,thick:r,n:o,old:a,dir:l}),cs={power:[si("sb","BAT","D3","D3","red",1,"Switch, the battery +","J4","f"),si("pg","GND","B3","B3","black",1,"Protection board P-","G2","f"),si("ip","BAT","D5","D5","red",1,"5V module IN+","K4","f"),si("im","GND","B5","B5","black",1,"5V module IN-","J2","f")],motors:[["Front left",14,"AO1",15,"AO2","X14","X15"],["Front right",17,"BO1",16,"BO2","X17","X16"],["Rear left",5,"AO1",6,"AO2","X5","X6"],["Rear right",8,"BO1",7,"BO2","X8","X7"]].flatMap(([t,e,n,i,s,r,o],a)=>[si("m"+a+0,`D${a<2?1:2} ${n}`,null,vn(24,e),"red",1,`${t} motor, tab 1`,r,"r"),si("m"+a+1,`D${a<2?1:2} ${s}`,null,vn(24,i),"black",1,`${t} motor, tab 2`,o,"r")]),lights:[si("ws","G13","R1","Q1","white",0,"White lights, short legs","I6","b"),si("lg","GND","R2","Q2","black",0,"Red and yellow lights, short legs","K2 and M2","b"),si("ol","G12","R3","Q3","orange",0,"Left yellow light, resistor","C16","b"),si("or","G14","R4","Q4","blue",0,"Right yellow light, resistor","O6","b"),si("rs","G27","R5","Q5","yellow",0,"Red lights, resistors","J6","b")]},ql=Object.values(An).flat(),mS=Object.values(cs).flat(),gS=(t)=>typeof t=="string"?En(t):t,sd=(t)=>[t.a,...t.way,t.b].map(gS),fg=(t)=>{let e=sd(t),n=0;for(let i=1;i<e.length;i++)n+=Math.hypot(e[i][0]-e[i-1][0],e[i][1]-e[i-1][1])*2.54;return Math.ceil((n+(t.bare?5:t.top?12:9))/5)*5},_S=new Set([...ql.flatMap((t)=>t.dots||[t.a,t.b]),...mS.map((t)=>t.to)]),Hr=[Jn,ri].flatMap((t)=>Array.from({length:Gi},(e,n)=>n+1).filter((e)=>e==1||e==Gi||_S.has(vn(e,t))).map((e)=>[e,t])),Yl=Ei.flatMap((t)=>Ti.flatMap((e)=>Bo.map((n,i)=>[e,t-i]))),$n=(t,e,n=[])=>[t,Hi[t],e,Hi[e],n.map((i)=>"w_"+i)],Qu=(t)=>An[t].map((e)=>$n(e.a,e.b,[e.id])),hg=(t)=>{let e=(i)=>Hr.some((s)=>s[0]==i&&s[1]==t),n=[];for(let i=1;i<Gi;i++)if(e(i)||e(i+1))n.push($n(vn(i,t),vn(i+1,t)));return n},Gr=(t,e)=>Bo.slice(1).map((n,i)=>$n(vn(e,Ei[t]-i),vn(e,Ei[t]-i-1))),ug=[["D8","B8"],["D8","Q18"],["Q18","R18"],["K24","L24"],["B24","C24"],["K24","I24"]].map(([t,e])=>$n(t,e)),rd=[{k:"eback",n:"ESP32 socket, row Q",at:"legs",p:hg(Jn)},{k:"efront",n:"ESP32 socket, row G",at:"legs",p:hg(ri)},{k:"d1l",n:"Driver 1, number 18",at:"legs",p:Gr(0,18)},{k:"d1r",n:"Driver 1, number 24",at:"legs",p:Gr(0,24)},{k:"d2l",n:"Driver 2, number 18",at:"legs",p:Gr(1,18)},{k:"d2r",n:"Driver 2, number 24",at:"legs",p:Gr(1,24)},{k:"gnd",n:"GND, the black line",ok:1,at:"lines",p:[$n("B1","B16",["g1"]),$n("B8","G15",["g1","g2","g3"]),$n("B8","I18",["g1","g2","g3"]),$n("B8","R18",["g1","g2","g3","g4"])]},{k:"bat",n:"Battery power, the red line",ok:1,at:"lines",p:[$n("D1","D10",["p1"]),$n("D8","B24",["p1","p2","p3"]),$n("D8","K24",["p1","p2","p3","p4"])]},{k:"v33",n:"3.3V, the orange line",ok:1,at:"lines",p:["Q18","N18","L24","K18","H18","E18","C24","B18"].map((t,e)=>$n("Q15",t,["v6","v1",...[[],["v2"],["v7"],["v3"],["v4"],["v5"],["v8"],[]][e]]))},{k:"apart",n:"The 3 lines must be apart",at:"lines",p:ug},{k:"front",n:"Signals for the front wheels",ok:1,at:"wires",p:Qu("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,at:"wires",p:Qu("rear")},{k:"sense",n:"Battery check wire",ok:1,at:"wires",p:Qu("sense")},{k:"again",n:"The 3 lines again",at:"wires",p:ug},{k:"s1",n:"Driver 1, number 18, again",at:"wires",p:Gr(0,18)},{k:"s2",n:"Driver 2, number 18, again",at:"wires",p:Gr(1,18)}];var Ai=70,zo=50,gg=(t)=>String.fromCharCode(64+t),ke=(t)=>{let[e,n]=En(t);return[Gt(e),-2.9,Nt(n)]},ad=(t)=>{let[e,n]=En(t);return[Gt(e),0.4,Nt(n)]},Zl={red:14826318,black:4867680,orange:15763770,white:15658738,yellow:15911244,green:4177762,blue:3516392,purple:10124266},xS={GND:rt(10195908,0.3,0.8),BAT:rt(14715530,0.3,0.8),"3V3":rt(15250042,0.3,0.8)},Go=(t)=>new P(...t),ld=(t,e,n)=>{z(t,new Us(1.15,0.28,8,24),Km,Gt(e),0.3,Nt(n)).rotation.x=Ot/2},pg=(t,e,n,i,s,r,o)=>{t.fillStyle=r,t.beginPath(),t.arc(e,n,i,0,7),t.fill(),t.fillStyle=o,t.beginPath(),t.arc(e,n,s,0,7),t.fill()},mg=(t,e)=>{let n=(i)=>zo/2+(e?-i:i);for(let i=1;i<=Wl;i++)for(let s=1;s<=Xl;s++)pg(t,Ai/2+Gt(i),n(Nt(s)),0.98,0.5,"#dfe5e8","#0a0d12");t.fillStyle="#c3cbce";for(let i of[1.7,Ai-1.7])for(let s=0;s<16;s++)t.beginPath(),t.roundRect(i-1.6,n((s-7.5)*2.7)-1.05,3.2,2.1,1.05),t.fill();for(let i of[1.8,Ai-1.8])for(let s of[1.9,zo-1.9])pg(t,i,s,1.35,1.15,"#59626b","#0a0d12");if(e)return;for(let i=1;i<=Wl;i++)se(t,String(i),Ai/2+Gt(i),48.75,1.2,"#cdd6dc","center",-Ot/2);for(let i=1;i<=Xl;i++)se(t,gg(i),4.35,zo/2+Nt(i),1.15,"#cdd6dc","center",-Ot/2);se(t,"50*70MM",32.3,1.2,1.5,"#e6ecf0")};Qt("board",(t)=>bi(t,Ai,zo,1778219,(e)=>mg(e),1.6,(e)=>mg(e,!0)));Qt("ruler",(t)=>{for(let e of[1,-1]){let n=z(t,new Dn(84,62),rt(16777215,0.6,0,{transparent:!0,map:Ke(84,62,(i)=>{for(let s=1;s<=Wl;s++)for(let r of[2.6,59.4])se(i,String(s),42+Gt(s),r,1.75,"#ffc857");for(let s=1;s<=Xl;s++)for(let r of[3.4,80.6])se(i,gg(s),r,31+e*Nt(s),1.8,"#7cf29a")})}),0,e>0?-0.2:-1.4,0);n.rotation.x=-e*Ot/2,n.castShadow=!1}});var cd=()=>{let t=new _e,e=(o)=>(o-9)*2.54,i=e(0)-4.07,s=(o,a,l,c)=>a.forEach((u,d)=>{Nl(o,e(d)-i,l),se(o,u=="5V"?"V5":u,e(d)-i,l+c*2.8,u.length>2?1.1:1.4,"#fff","center",c>0?0:0)});bi(t,53.9,28.4,1381658,(o)=>{s(o,ed,1.5,1),s(o,nd,26.9,-1)},1.4),z(t,xt(18,3,16.4,0.4),ue,11.6,1.5,0);let r=z(t,new Dn(15,14),rt(16777215,0.4,0.5,{map:Ke(15,14,(o)=>{o.fillStyle="#cfc7ae",o.fillRect(0,0,15,14),se(o,"ESP-32",7.5,4,2.2,"#444"),se(o,"WiFi  CE  FCC",7.5,8,1.2,"#555"),se(o,"XX5R69",7.5,11,1.3,"#555")})}),11.6,3.03,0);r.rotation.x=-Ot/2,z(t,xt(6,0.8,17),rt(3816770,0.6),23.8,0.4,0),z(t,xt(8.2,3.2,9,1.3),ue,i+1.6,1.7,0),z(t,xt(0.3,1.7,6.6,0.1),Mn,i-2.55,1.7,0);for(let o of[-7.4,7.4])z(t,xt(4.2,1.6,3.2,0.3),ue,i+3,0.8,o),z(t,qt(0.9,0.6),en,i+3,1.8,o);z(t,xt(3.6,1.6,6.2),Mn,i+11.8,0.8,-5.6),z(t,xt(1.8,1.7,3.6,0.2),ue,i+14.6,0.85,-5.6),z(t,xt(5,1,5),Mn,i+13,0.5,2.4),z(t,xt(2.8,1.8,4.6,0.3),rt(4165568,0.5),i+18,0.9,-2),z(t,xt(1.8,1.5,4,0.3),rt(4165568,0.5),i+21.6,0.8,-1.6);for(let o=0;o<8;o++)Gs(t,i+25.2,-5.6+o*1.9,2.4,0.9);for(let o of[3.4,7])z(t,xt(1.6,1.1,2.6),Mn,i+21,0.55,o);for(let o of[-12.7,12.7])for(let a=0;a<19;a++)z(t,qt(0.75,0.9,10),tn,e(a),0.4,o),z(t,xt(0.6,8,0.6),un,e(a),-5,o),z(t,xt(2.44,2.5,2.5),en,e(a),-2.65,o);return t},$l=()=>{let t=new _e;bi(t,18.4,21,11735580,(e)=>[[Bo,1.58,1],[id,16.82,-1]].forEach(([n,i,s])=>n.forEach((r,o)=>{let a=10.5+(o-3.5)*2.54;Nl(e,i,a,0.95),se(e,r,i+s*1.35,a,1.05,"#fff",s>0?"left":"right")})),1.4),z(t,xt(4.6,1.1,6.6),Mn,0,0.6,-1.5),z(t,xt(3,1.8,2),rt(13208124,0.5),0,0.9,7.4),Gs(t,1.6,4.6),Gs(t,-1.6,4.6);for(let e of[-7.62,7.62])for(let n=0;n<8;n++){let i=(n-3.5)*2.54;z(t,qt(0.7,0.9,10),tn,e,0.4,i),z(t,xt(0.6,8,0.6),un,e,-5,i),z(t,xt(2.5,2.5,2.44),en,e,-2.65,i)}return t},Ho=()=>{let t=new _e;z(t,qt(4,11.5),rt(16777215,0.45,0,{map:Ke(25,11.5,(n)=>{n.fillStyle="#10131f",n.fillRect(0,0,25,11.5);for(let i of[3.2,15.8])se(n,"330µF",i+3,4.4,2.1),se(n,"25V",i+3,7.4,2.1)})}),0,7,0),z(t,qt(3.7,0.3),ue,0,12.8,0);let e=z(t,new Pr(4.04,4.04,11.3,16,1,!0,-0.4,0.8),rt(15132910,0.5,0,{side:Gn}),0,7,0);e.castShadow=!1;for(let[n,i]of[[-1.8,3.4],[1.8,2.6]])z(t,qt(0.35,i),ue,0,1.3-i/2+0.6,n);return t};Qt("sockEsp",(t)=>{for(let e of[Jn,ri]){let n=new _e;ju(n,1,Gi,Fo(e),1),t.add(n)}});Qt("sockDrv",(t)=>{for(let e of Ei){let n=new _e;for(let i of Ti)for(let s=0;s<8;s++)ju(n,i,1,Fo(e-s),1);t.add(n)}});Qt("joints",(t)=>{for(let[e,n]of[...Hr,...Yl])cg(t,e,Fo(n))});var _g=[Gt(wi+9),12.5,Nt((Jn+ri)/2)];Qt("esp",(t)=>{let e=cd();e.position.set(..._g),t.add(e)});Qt("drv",(t)=>{for(let e of Ei){let n=$l();n.position.set(Gt((Ti[0]+Ti[1])/2),12.5,Nt(e-3.5)),t.add(n)}});Qt("cap",(t)=>{let e=Ho(),[n,i]=En(ko[0]),s=En(ko[1])[1];e.position.set(Gt(n),0,(Nt(i)+Nt(s))/2),t.add(e)});Qt("capDots",(t)=>{for(let e of ko){let[n,,i]=ke(e);z(t,new _n(1.1,16,12),tn,n,-2.5,i).scale.y=0.8}});Qt("usb",(t)=>{z(t,xt(8,2.4,8.4,1),ue,-4,0,0),z(t,xt(17,6,11,1.6),rt(3355451,0.6),-15.5,0,0),z(t,new Ln(new In([[-23,0,0],[-34,-2,0],[-50,-10,8],[-75,-14.5,26]].map(Go)),40,1.7,12),rt(3355451,0.6))});var vS={"33k":[15764012,15764012,1118481,13639712,8014368],"5k":[3120708,8014368,1118481,8014368,8014368]};Qt("rsense",(t)=>dg.forEach(([e,n,i],s)=>{let[r,,o]=ad(e),a=new _e,l=ad(n)[2]-o,c=s?1:0;a.position.set(r,0,o);let u=new _e;u.position.set(0,6,c*l),z(u,qt(1.25,6.4,20),rt(9226208,0.5)),vS[i].forEach((d,h)=>z(u,qt(1.32,0.7,20),rt(d,0.5),0,2.3-h*1.15,0)),a.add(u),z(a,qt(0.3,3),ue,0,1.4,c*l),z(a,new Ln(new In([[0,9,c*l],[0,11,l*0.5],[0,9,(1-c)*l],[0,0,(1-c)*l]].map(Go)),24,0.3,8),ue),t.add(a)}));Qt("senseDots",(t)=>{for(let e of["D1","C1","B1"]){let[n,,i]=ke(e);z(t,new _n(1.05,16,12),tn,n,-2.4,i).scale.y=0.8}});class xg extends ml{constructor(t){super();for(let e=1;e<t.length;e++)this.add(new ul(Go(t[e-1]),Go(t[e])))}}var od=(t,e,n,i,s)=>z(t,new Ln(s?new xg(e):new In(e.map(Go),!1,"centripetal",0.5),s?160:120,i,10),n),Xs=(t,e,n)=>{let i=z(t,new _n(n,16,12),tn,...e);return i.scale.y=0.8,i};for(let t of ql)Qt("w_"+t.id,(e)=>{let n=sd(t),i=ke(t.a),s=ke(t.b);if(t.bare){od(e,n.map(([l,c])=>[Gt(l),-2.35,Nt(c)]),xS[t.net],0.5,!0),Xs(e,[i[0],-2.35,i[2]],1.1),Xs(e,[s[0],-2.35,s[2]],1.1);for(let l of t.dots)if(l!=t.a&&l!=t.b){let c=ke(l);Xs(e,[c[0],-2.35,c[2]],1.1)}return}if(t.top){let l=ke(t.bend||t.b);od(e,[[i[0],-2.4,i[2]],[i[0],0.2,i[2]],...n.slice(1,-1).map(([c,u])=>[Gt(c),1.15,Nt(u)]),...n.length<3?[[i[0],1.15,i[2]+(s[2]-i[2])*0.12],[i[0],1.15,s[2]-(s[2]-i[2])*0.12]]:[],[s[0],0.2,s[2]],[s[0],-2.4,s[2]],...t.bend?[[l[0],-2.7,l[2]]]:[]],rt(Zl[t.col],0.45),0.95),Xs(e,[i[0],-2.6,i[2]],1.25),Xs(e,[l[0],-2.7,l[2]],1.25);return}let r=t.net=="3V3"?-3.5:-3.6,o=n.length<3?[[i[0]+(s[0]-i[0])*0.15,r,i[2]+(s[2]-i[2])*0.15],[s[0]-(s[0]-i[0])*0.15,r,s[2]-(s[2]-i[2])*0.15]]:n.slice(1,-1).map(([a,l])=>[Gt(a),r,Nt(l)]);od(e,[i,...o,s],rt(Zl[t.col],0.45),0.62),Xs(e,i,1),Xs(e,s,1)});var vg=[Gt(wi),8.6,Nt(Jn)];Qt("drvSolo",(t)=>{let e=$l();e.position.set(0,12.5,0),t.add(e)});Qt("tEsp",(t)=>{for(let e of[Jn,ri]){let n=new _e;for(let i=1;i<=Gi;i++)ld(n,i,e);t.add(n)}});Qt("tDrv",(t)=>{for(let e of Ei){let n=new _e;for(let i of Ti)for(let s=0;s<8;s++)ld(n,i,e-s);t.add(n)}});Qt("tCap",(t)=>{for(let e of ko)ld(t,...En(e))});var Vr=new Ir({color:16101376}),yS=new Ir({color:13209344}),Jl=rt(3812352,0.9),hd=rt(1315863,0.38),bS=rt(12172482,0.38,0.75),yg=rt(14262362,0.3,0.85),bg=rt(15331826,0.3,0,{transparent:!0,opacity:0.62,side:Gn}),Mg=(t,e,n)=>new Fe(new gl(t,{depth:e,bevelEnabled:!1,curveSegments:20}),n),Kl=(t,e,n,i,s)=>{let r=Mg(e,n,s);return r.rotation.x=Ot/2,r.position.y=i+n,r.castShadow=r.receiveShadow=!0,t.add(r),r},jl=(t,e,n,i,s)=>{let r=Mg(e,i,s);return r.rotation.y=Ot/2,r.position.set(n,9.4,0),r.castShadow=r.receiveShadow=!0,t.add(r),r},Sg=(t,e,n,i,s)=>{let r=new ss;return r.moveTo(t+i,-n),r.lineTo(e-s,-n),r.quadraticCurveTo(e,-n,e,-n+s),r.lineTo(e,n-s),r.quadraticCurveTo(e,n,e-s,n),r.lineTo(t+i,n),r.quadraticCurveTo(t,n,t,n-i),r.lineTo(t,-n+i),r.quadraticCurveTo(t,-n,t+i,-n),r},Ql=(t,e)=>{let n=new co;return e(n),t.holes.push(n),t},ud=(t,e)=>{let n=new ss,i=Math.asin(e/t);return n.absarc(0,0,t,-i,i,!1),n.absarc(0,0,t,Ot-i,Ot+i,!1),n},Vo=[[-21.2,18.1,-8.9],[-21.2,18.1,8.9]];function tc(){let t=new _e;Kl(t,Sg(0,37.4,11.25,0.6,4),18.8,0,Vr),jl(t,ud(11.4,9.2),-10.5,10.6,Vr),z(t,xt(10,15,19.6,0.8),Vr,-5.2,9.4,0);{let e=Sg(37,42.2,2.8,0.2,1.2);Ql(e,(n)=>n.absarc(39.8,0,1.5,0,Ot*2,!0)),Kl(t,e,2.2,8.3,Vr)}z(t,xt(37.2,0.12,22.7),yS,18.7,9.4,0);for(let e of[18.85,-0.05])for(let n of[-8.8,8.8])z(t,qt(1.6,0.1,20),Jl,5.4,e,n).castShadow=!1;for(let e of[-9.2,9.2])z(t,qt(0.9,0.1,16),Jl,1.6,18.85,e).castShadow=!1,z(t,qt(0.7,0.1,16),Jl,34.6,18.85,e).castShadow=!1,z(t,qt(1.7,0.5,16),ue,2.6,-0.2,e*0.66);z(t,qt(1.9,1.6,20),Vr,14.4,-0.7,0);{let e=z(t,new Dn(6,12),rt(16777215,0.6,0,{transparent:!0,map:Ke(6,12,(n)=>{n.strokeStyle="#d99f00",n.lineWidth=0.5,n.beginPath(),n.roundRect(0.6,0.6,4.8,10.8,1.6),n.stroke(),n.beginPath();for(let[i,s,r,o]of[[1.7,3,4.3,3],[1.7,5,4.3,5],[3,3,3,5],[1.7,7,4.3,7],[1.7,9,4.3,9],[3,7,3,9]])n.moveTo(i,s),n.lineTo(r,o);n.stroke()})}),4.4,18.87,0);e.rotation.x=-Ot/2,e.castShadow=!1}z(t,qt(2.7,37,24),Ll,25.3,9.4,0),z(t,qt(1,0.1,16),Jl,25.3,27.95,0),jl(t,ud(10,7.7),-18.6,8.4,bS),jl(t,ud(10.05,7.75),-23.6,5.2,hd);{let e=z(t,qt(6,1.6,32),hd,-24.2,9.4,0);e.rotation.z=Ot/2;let n=z(t,qt(1,1.6,16),ue,-25.6,9.4,0);n.rotation.z=Ot/2}for(let e of[-9.9,9.9])z(t,xt(3,3.6,0.5),hd,-19.4,9.4,e);for(let e of[18.5,-0.5]){let n=new ss;for(let[i,[s,r]]of[[-25.4,-4.4],[-13.4,-4.4],[-12.2,-6],[-3.4,-6],[-3.4,6],[-12.2,6],[-13.4,4.4],[-25.4,4.4]].entries())n[i?"lineTo":"moveTo"](s,r);Ql(n,(i)=>{i.moveTo(-10.8,-3.2),i.lineTo(-10.8,3.2),i.lineTo(-5.2,3.2),i.lineTo(-5.2,-3.2)}),Kl(t,n,0.8,e,bg).castShadow=!1,z(t,xt(2.6,1.8,4.6,0.3),Vr,-7,e>0?19.2:-0.4,0)}{let e=new ss;e.absellipse(0,0,8,9.9,0,Ot*2,!1),Ql(e,(n)=>n.absellipse(0,0,4.9,6.3,0,Ot*2,!0)),jl(t,e,-26,0.8,bg).castShadow=!1}for(let e of[-1,1]){let n=new ss;n.moveTo(-22.5,e*4.2),n.lineTo(-19.9,e*4.2),n.lineTo(-19.9,e*10.2),n.lineTo(-20.6,e*10.9),n.lineTo(-21.8,e*10.9),n.lineTo(-22.5,e*10.2),Ql(n,(s)=>s.absellipse(-21.2,e*8.9,0.75,1.1,0,Ot*2,!0));let i=Kl(t,n,0.4,17.5,yg);i.material=yg}return t}function ec(){let t=new _e,e=z(t,new _n(3.4,28,18),rt(13202474,0.5),-21.2,21,0);e.scale.y=0.42;let n=z(t,new Dn(5,2.6),rt(16777215,0.6,0,{transparent:!0,map:Ke(5,2.6,(i)=>se(i,"104",2.5,1.3,2,"#2a1408"),24)}),-21.2,22.5,0);n.rotation.set(-Ot/2,0,-Ot/2),n.castShadow=!1;for(let[i,s,r]of Vo)z(t,new Ln(new In([[i,20.6,Math.sign(r)*2.6],[i,20.7,Math.sign(r)*5.4],[i,19.6,r*0.92],[i,s-0.8,r]].map((o)=>new P(...o)),!1,"centripetal"),24,0.3,8),ue);return t}var wg=0.213,Tg=3.5,Wo=(t,e,n,i,s)=>{let r=new _e;return r.position.set(e,n,i),r.rotation.y=s,t.position.y=Tg,t.rotation.z=wg,r.add(t),r},nc=(t,e,n,i,s)=>{let r=new P(...t).applyAxisAngle(new P(0,0,1),wg);return r.y+=Tg,r.applyAxisAngle(new P(0,1,0),s),[r.x+e,r.y+n,r.z+i]};var SS=(t)=>new P(...t),Eg=(t,e,n,i)=>z(t,new Ln(new In(e.map(SS),!1,"centripetal"),40,n,10),i),qs=(t,e,n,i,s,r,o,a=28)=>{let l=z(t,qt(e,n,a),i,s,r,o);return l.rotation.x=Ot/2,l},MS=rt(1052692,0.7),wS=[15759900,15759900,7027222,13214266],Xo=(t,e)=>[t-3,e,51],ic=(t,e)=>[t-3,e,38],sc=(t,e)=>[t+3,e,55];function rc(t,e,n,i){let s=i==16777215;Qt(t+"A",(r)=>{let o=rt(s?15331583:i,0.18,0,{transparent:!0,opacity:s?0.55:0.72,emissive:i,emissiveIntensity:s?0.06:0.18});qs(r,2.9,1,o,e,n,71),qs(r,2.5,5.6,o,e,n,74.2),z(r,new _n(2.5,28,18),o,e,n,77),z(r,xt(1.5,0.5,3.4),ue,e-1,n,73.4),z(r,xt(0.9,0.5,4.2),ue,e+1,n,73.8),Eg(r,[[e-1.27,n,71],[e-1.27,n,68.4],[e-3,n,65],[e-3,n,58],[e-3,n,50.6]],0.32,ue),Eg(r,[[e+1.27,n,71],[e+1.27,n,68.4],[e+3,n,65],[e+3,n,60],[e+3,n,54.8]],0.32,ue)}),Qt(t+"R",(r)=>{let o=rt(14205588,0.55);qs(r,0.3,13.6,ue,e-3,n,44.6,10),qs(r,1.05,4.4,o,e-3,n,44.6);for(let a of[-1,1])qs(r,1.3,1.5,o,e-3,n,44.6+a*2.4);wS.forEach((a,l)=>qs(r,l==3?1.33:1.09,0.55,rt(a,0.5),e-3,n,[46.5,45.4,44.2,42.2][l]))}),Qt(t+"B",(r)=>{let o=z(r,new _n(0.85,18,12),tn,...Xo(e,n));o.scale.z=1.8}),Qt(t+"H",(r)=>[[Xo(e,n),5],[ic(e,n),6],[sc(e,n),6]].forEach(([o,a])=>qs(r,1.05,a,MS,o[0],o[1],o[2]-0.4,20))),Qt(t+"G",(r)=>{for(let[o,a]of[[4,0.5],[7,0.2]]){let l=z(r,new _n(o,24,16),new Cr({color:s?16777215:i,transparent:!0,opacity:a,depthWrite:!1}),e,n,76);l.castShadow=l.receiveShadow=!1}})}var Un=-9,qo=(t)=>new P(...t),Zs=(t,e,n,i)=>Qt(t,(s)=>{let r=new _e;r.position.set(e,Un,n),i(r),s.add(r)}),dd=(t,e,n,i,s,r)=>{let o=z(t,new Dn(e,n),rt(16777215,0.6,0,{transparent:!0,map:Ke(e,n,s,r)}),0,i,0);return o.rotation.x=-Ot/2,o.castShadow=!1,o};Zs("holder",-150,-36,(t)=>{z(t,xt(77,2,41,0.6),en,0,1,0);for(let e of[-20,0,20])z(t,xt(77,14,1.6,0.4),en,0,8,e);for(let e of[-37.8,37.8])z(t,xt(1.6,14,41,0.4),en,e,8,0);for(let[e,n]of[[-36,-10],[36,10]])for(let i=0;i<4;i++){let s=z(t,new Us(5.4-i*0.9,0.5,8,24),ue,e-Math.sign(e)*i*1.3,10,n);s.rotation.y=Ot/2}for(let[e,n]of[[36,-10],[-36,10]])z(t,qt(3.6,1.6),un,e,10,n).rotation.z=Ot/2;for(let[e,n]of[[39,-10],[39,10],[-39,10]])z(t,qt(2.6,0.9,6),un,e,10,n).rotation.z=Ot/2;z(t,qt(0.45,20),ue,-36,7.5,0).rotation.x=Ot/2,dd(t,70,38,2.1,(e)=>{e.save(),se(e,"-",14,9,7,"#c9c5dd"),se(e,"+",58,9,7,"#c9c5dd"),se(e,"+",12,29,7,"#c9c5dd"),se(e,"-",56,29,7,"#c9c5dd"),e.restore()})});Zs("cells",-150,-36,(t)=>{for(let[e,n]of[[-10,1],[10,-1]]){let i=new _e,s=z(i,qt(9.1,65,40),rt(16777215,0.45,0,{map:Ke(57,65,(r)=>{r.fillStyle="#2f9e52",r.fillRect(0,0,57,65);for(let o of[14,42])se(r,"18650",o,26,5,"#fff"),se(r,"3.7V",o,34,5,"#fff")},10)}));z(i,qt(9.12,0.8,40),rt(15263976,0.5),0,32.6,0),z(i,qt(3,1.6),ue,0,33.6,0),i.rotation.z=-n*Ot/2,i.position.set(0,11.4,e),t.add(i);for(let[r,o]of[["+",n*25],["-",-n*25]]){let a=dd(t,12,12,20.6,(l)=>{l.fillStyle=r=="+"?"#d42b3a":"#15151a",l.beginPath(),l.arc(6,6,5.4,0,7),l.fill(),se(l,r,6,6.3,9,"#fff")});a.position.x=o,a.position.z=e}}});Zs("fuse",-92,28,(t)=>{let e=(n,i,s,r)=>{z(t,qt(n,i,32),s,r,7,0).rotation.z=Ot/2};e(6.4,13,rt(1776416,0.5),11),e(7.6,3,rt(2763312,0.5),3.5),e(7,1.6,rt(10134445,0.5),1),e(5.4,9,rt(1776416,0.5),-4),e(4.6,9,rt(2105382,0.5),-12),z(t,xt(6,0.6,3.6),ue,-20,7,0),z(t,xt(4,0.6,6),ue,-10,9,5.4)});var On={bm:["B-",-18.5,-7.4],mid:["BM",-18.5,0],bp:["B+",-18.5,7.4],pm:["P-",18.5,-4.4],pp:["P+",18.5,4.4]};Zs("bms",-76,-6,(t)=>{t.position.y=Un+1.6,bi(t,44,22,1195924,(e)=>{for(let n in On){let[i,s,r]=On[n];e.fillStyle="#c9ced4",e.fillRect(22+s-2.6,11+r-1.9,5.2,3.8),se(e,i,22+s+(s<0?5.6:-5.6),11+r,3,"#fff")}se(e,"HX-2S-JH20",22,19.4,2.6,"#cfe0ff")},1.6);for(let e of[-3,6])for(let n of[-6.4,1])z(t,xt(6,2.2,6,0.3),Mn,e,1.1,n),z(t,xt(1.4,0.8,5),ue,e+3.6,0.5,n)});Zs("switch",-46,56,(t)=>{z(t,xt(21,2,15,0.6),rt(1776416,0.5),0,13,0),z(t,xt(19,12,12.6,0.6),rt(2105382,0.6),0,6.5,0);let e=z(t,xt(16,4,10,1),rt(2894899,0.4),0,14.4,0);e.rotation.z=0.16,dd(e,14,8,2.05,(n)=>{se(n,"I",3.4,4,5,"#fff"),se(n,"O",10.6,4,5,"#fff")});for(let n of[-10.5,10.5])z(t,xt(5,0.7,4),ue,n+Math.sign(n)*1.6,5,0);z(t,xt(24,1.6,18,0.6),rt(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),0,11.6,0).name="lit"});Qt("press",(t)=>{let e=rt(16762967,0.35,0,{emissive:16753183,emissiveIntensity:0.5}),n=z(t,qt(3.4,8,24,0.1),e,0,4,0);z(t,qt(1.5,12),e,0,13,0)});var hs={ip:["IN+",-9.3,6.6],im:["IN-",-9.3,-6.6],op:["OUT+",9.3,6.6],om:["OUT-",9.3,-6.6]};Zs("buck",26,58,(t)=>{t.position.y=Un+1.6,bi(t,22.1,16.8,1018445,(n)=>{for(let i in hs){let[s,r,o]=hs[i],a=11.05+r,l=Math.sign(o);n.strokeStyle="#f2f5f2",n.lineWidth=0.22,n.strokeRect(a-1.25,8.4+(l>0?2.8:-7.85),2.5,5.05);for(let c of[4.06,6.6]){let u=8.4+l*c;if(n.fillStyle="#d6dade",l>0)n.fillRect(a-0.85,u-0.85,1.7,1.7);else n.beginPath(),n.arc(a,u,0.9,0,7),n.fill();n.fillStyle="#10141a",n.beginPath(),n.arc(a,u,0.5,0,7),n.fill()}se(n,s,a-Math.sign(r)*3.2,8.4+l*7.3,1.35,"#fff")}},1.4),z(t,xt(7.4,3.8,7.4,0.7),rt(9276038,0.5,0.3),3.6,1.9,-1.2);let e=z(t,new Dn(6,4),rt(16777215,0.6,0,{transparent:!0,map:Ke(6,4,(n)=>se(n,"4R7",3,2.1,2.8,"#26262a"),40)}),3.6,3.83,-1.2);e.rotation.x=-Ot/2,e.castShadow=!1,z(t,xt(4.9,1.5,3.9,0.2),Mn,-3.4,0.75,0.4);for(let n of[-1.8,2.6])for(let i=0;i<4;i++)z(t,xt(0.45,0.3,1),ue,-5.3+i*1.27,0.2,n);z(t,xt(4.4,1.6,2.3,0.2),Mn,-3.8,0.8,-3.5);for(let n of[-9.3,9.3]){z(t,xt(1.6,1.2,2),rt(12159578,0.5),n,0.6,0);for(let i of[-1.3,1.3])z(t,xt(1.6,1.25,0.6),tn,n,0.6,i)}for(let n of[-5.6,-3,-0.4])Gs(t,n,5.2)});var Ys={gnd:["GND",17.4,-6.6],bat:["BAT",17.4,6.6]};Zs("charge",-76,-56,(t)=>{t.position.y=Un+1.6,bi(t,39,18,1220698,(e)=>{for(let n in Ys){let[i,s,r]=Ys[n];e.fillStyle="#d6dade",e.beginPath(),e.arc(19.5+s,9+r,1.5,0,7),e.fill(),se(e,i,19.5+s-4.2,9+r,2.3,"#fff")}},1.6),z(t,xt(8,3.2,9,1.2),ue,-17.4,1.6,0),z(t,xt(7,4,7,0.5),rt(10396070,0.5),-5,2,4.4),z(t,xt(5,1.5,4),Mn,-2,0.7,-4),z(t,xt(5,1.5,4),Mn,5,0.7,-4)});var fd=[0,Un,-6,Ot/2],Wr=Vo.map((t)=>nc(t,...fd));Qt("mbig",(t)=>t.add(Wo(tc(),...fd)));Qt("mbcap",(t)=>t.add(Wo(ec(),...fd)));[["mbred","red",0],["mbblk","black",1]].forEach(([t,e,n])=>Qt(t,(i)=>{let[s,r,o]=Wr[n],a=n?1:-1;z(i,new Ln(new In([[s,r+0.3,o],[s+a*4,r+1.6,o+1.5],[s+a*11,r-4,o+6],[s+a*16,Un+2,o+16],[s+a*15,Un+1.4,o+44]].map(qo),!1,"centripetal"),70,0.95,12),rt({red:14688300,black:2434348}[e],0.45));let l=new In([[s-a*1,r-0.4,o],[s,r+0.3,o],[s+a*1.4,r+1.1,o+0.5]].map(qo));z(i,new Ln(l,12,0.5,8),Wu)}));Qt("mbdot",(t)=>Wr.forEach(([e,n,i])=>{let s=z(t,new _n(1.5,18,12),tn,e,n+0.3,i);s.scale.y=0.6}));Qt("mbglue",(t)=>Wr.forEach(([e,n,i],s)=>{z(t,new _n(4.2,24,16),rt(16774876,0.25,0,{transparent:!0,opacity:0.5}),e+(s?0.8:-0.8),n+0.6,i+0.4).scale.set(0.85,0.55,0.8)}));Qt("iron2",(t)=>{let e=new _e;z(e,qt(1.3,7,20,0.25),rt(13209434,0.35,0.8),0,3.5,0),z(e,qt(2,16),ue,0,15,0),z(e,qt(3.4,3),rt(2763312,0.6),0,24,0),z(e,qt(3,34),rt(4156415,0.5),0,42,0),e.scale.setScalar(0.7),t.add(e)});Qt("plug",(t)=>{let e=new _e;e.position.set(-97,Un+3.2,-56),z(e,xt(7,2.6,8.4,1),ue,-1.5,0,0),z(e,xt(7,6,11,1.6),rt(15921902,0.5),-8,0,0),z(e,new Ln(new In([[-9,0,-4],[-9,1,-14],[-6,0,-30],[6,-1,-52]].map(qo)),40,1.8,12),rt(15921902,0.5)),t.add(e)});Qt("chled",(t)=>z(t,xt(2.4,1.2,1.6),rt(16724016,0.3,0,{emissive:16719904,emissiveIntensity:3}),-66,Un+2.4,-50));var oc=(t,e)=>{let n=24*(1-ee(e,0,0.28))+24*ee(e,0.78,1),i=ct.iron2.children[0];if(ct.iron2.visible=e>0&&e<1,!ct.iron2.visible)return!1;return i.position.set(t[0]+n*0.5,t[1]-0.6-n,t[2]+n*0.25),Or(i,-0.5,1,-0.3),!0},dn=(t,e,n)=>{let i=ct[t].children[0].position,[,s,r]=e[n];return[i.x+s,Un+2,i.z+r]},oi=(t)=>{let e=ct.switch.children[0];e.children[2].rotation.z=t?0.27:-0.27,e.children.find((n)=>n.name=="lit").visible=!!t},Yo=(t,e,n,i)=>{ct.press.visible=t>e&&t<n+0.7,ct.press.position.set(i?-40.5:-51.5,Un+16+22*(1-ee(t,e,n))+22*ee(t,n+0.2,n+0.7),56)};var U=Un,yn=(t)=>t.map((e)=>"w_"+e),wd=(t,e,n)=>{let[i,s,r]=dn(t,e,n);return[i,s+0.4,r]},Wi={},Fg=(t,e,n)=>{let i=z(t,new _n(n,16,12),tn,...e);return i.scale.y=0.8,i},Te=(t,e,n,i,s,r,o={})=>{Wi[t]={id:t,col:e,from:s,to:r,...o},Qt("w_"+t,(a)=>{let l=Wi[t].c=new In(i.map(qo),!1,"centripetal",0.5),c=[i[0],i.at(-1)];if(o.board)c.reverse();z(a,new Ln(l,Math.max(60,Math.round(l.getLength())),n?0.95:0.62,10),rt(Zl[e],0.45));for(let u of c)Fg(a,u,n?1.2:1);o.more?.(a)})},fc=(t,e=8)=>{let[n,i]=En(t),s=Gt(n),r=Nt(i);return[[s,e,r+2],[s,0.4,r],[s,-2.5,r]]};Te("mid","white",0,[[-189.8,U+10,-26],[-196,U+6,-16],[-172,U+2,4],[-120,U+2,4],[-104,U+4,-4],dn("bms",On,"mid")],"gold contact outside","BM");Te("hp","red",1,[[-111,U+8,-34],[-106,U+6,-26],[-112,U+2,-8],[-122,U+2,12],[-122,U+6,26],[-113,U+7,28]],"red wire of the holder","fuse, end tab");Te("fb","red",1,[[-102,U+9.4,34],[-102,U+9,42],[-74,U+3,42],[-70,U+3,18],[-86,U+6,10],dn("bms",On,"bp")],"fuse, side tab","B+");Te("hm","black",1,[[-111,U+8,-38],[-104,U+7,-38],[-100,U+4,-24],dn("bms",On,"bm")],"black wire of the holder","B-");Te("ps","red",1,[dn("bms",On,"pp"),[-50,U+6,2],[-48,U+2,22],[-66,U+2,40],[-68,U+5,54],[-59,U+5,56]],"P+","switch, first tab");Te("cb","red",1,[dn("charge",Ys,"bat"),[-50,U+6,-46],[-46,U+4,-14],[-50,U+6,0],dn("bms",On,"pp")],"BAT","P+");Te("cg","black",1,[dn("charge",Ys,"gnd"),[-46,U+6,-60],[-42,U+4,-34],[-48,U+6,-12],dn("bms",On,"pm")],"GND, beside BAT","P-");Te("Lsb","red",1,[[-33,U+5,56],[-26,U+6,55],[-23,U+7,40],[-24,4,24],...fc("D3")],"switch, second tab","D3",{board:1});Te("Lpg","black",1,[dn("bms",On,"pm"),[-50,U+7,-4],[-46,U+4,16],[-38,U+7,30],[-28,2,29],...fc("B3",5)],"P-","B3",{board:1});Te("Lip","red",1,[dn("buck",hs,"ip"),[8,U+6,64],[-6,U+9,50],[-16,3,30],...fc("D5")],"5V module IN+","D5",{board:1});Te("Lim","black",1,[dn("buck",hs,"im"),[8,U+5,48],[-4,U+7,38],[-16,2,29],...fc("B5",5)],"5V module IN-","B5",{board:1});var tr=dn("buck",hs,"op"),[Xi,,ds]=vg;Te("Lop","red",0,[tr,[42,U+5,70],[32,U+1.6,78],[4,U+1.6,78],[-16,U+1.6,68],[-28,U+1.4,42],[-42,U+1.4,22],[-47,U+1.4,-4],[-45,U+0.9,-16],[Xi,U+1.1,ds],[Xi,-5,ds]],"5V module OUT+","pin V5",{more:(t)=>z(t,xt(2.5,14,2.5,0.15),rt(7829388,0.5),Xi,1.5,ds)});Te("Lfree","red",0,[tr,[42,U+5,70],[34,U+1.6,80],[12,U+1.6,80],[-4,U+1.6,77]],"5V module OUT+","the 5V plug",{more:(t)=>{z(t,xt(14,2.5,2.5,0.15),rt(3881798,0.5),-11,U+1.6,77),z(t,xt(0.4,1,1),un,-18.05,U+1.6,77)}});var uc=["holder","fuse","bms","switch","buck","charge"],jo=["mid","hp","fb","hm","ps","cb","cg"],xd=["Lsb","Lpg","Lip","Lim"];Qt("glass",(t)=>{let e=new _e;e.position.set(-88,U+7,28),e.rotation.z=Ot/2,z(e,qt(2.4,14),rt(14676991,0.1,0,{transparent:!0,opacity:0.45}));for(let n of[-8,8])z(e,qt(2.6,4),ue,0,n,0);z(e,qt(0.25,13,8),ue),t.add(e)});var TS=(t,e)=>{let n=ee(t,e,e+1),i=ee(t,e+0.8,e+1.8);ct.glass.visible=i<0.99,ct.glass.children[0].position.x=-88+46*(1-n),ct.fuse.children[0].children[0].position.x=11+58*(1-i)},Ko=(t,e,n)=>t.children.forEach((i,s)=>{let r=Math.floor(s/3);i.position.y=(s%3?20.6:11.4)+44*(1-ee(e,n+r*0.9,n+0.9+r*0.9))}),Qo=([t,e,n])=>[t,13-e,-n],pc=(t)=>{t.rotation.x=Ot,t.position.y=13},vd={holder:[-48,-74],bms:[30,-78],fuse:[16,-104],switch:[74,-70],buck:[62,-34]},Bg=(t,e,[n,i])=>{let s=ct[e].children[0].clone();return s.position.x=n,s.position.z=i,s.name=e,t.add(s),s},yd;Qt("uset",(t)=>{pc(t);for(let e in vd){let n=Bg(t,e,vd[e]);if(e=="switch")yd=n}});Qt("ucells",(t)=>{pc(t),Bg(t,"cells",vd.holder)});Qt("upress",(t)=>{pc(t);let e=ct.press.clone();e.visible=!0,e.position.set(68.5,U+16,-70),t.add(e)});var kg=(t)=>{yd.children[2].rotation.z=t?0.27:-0.27,yd.children.find((e)=>e.name=="lit").visible=!!t},li=(t,e,n,i,s)=>Te(t,e,n,i.map(Qo),"","",s),mc=(t,e=5)=>{let[n,i]=En(t);return[[Gt(n),e,-Nt(i)-3],[Gt(n),12.6,-Nt(i)],[Gt(n),15.5,-Nt(i)]]};li("Umid","white",0,[[-87.8,U+10,-64],[-92,U+5,-56],[-80,U+2,-46],[-20,U+2,-46],[0,U+4,-62],[11.5,U+2,-78]]);li("Uhp","red",1,[[-9,U+8,-72],[-4,U+9,-80],[-12,U+6,-96],[-5,U+7,-104]]);li("Uhm","black",1,[[-9,U+8,-76],[0,U+7,-82],[11.5,U+2,-85.4]]);li("Ufb","red",1,[[6,U+9.4,-98],[4,U+12,-90],[4,U+12,-76],[11.5,U+2,-70.6]]);li("Ups","red",1,[[48.5,U+2,-73.6],[54,U+6,-72],[61,U+5,-70]]);li("Usb","red",1,[[87,U+5,-70],[94,U+4,-62],[84,U+2,-53],[50,U+2,-51],[10,U+2,-44],[-16,U+6,-34],...mc("D3")],{board:1});li("Upg","black",1,[[48.5,U+2,-82.4],[55,U+8,-84],[54,U+8,-64],[20,U+6,-57],[-20,U+6,-42],...mc("B3",4)],{board:1});li("Uip","red",1,[[52.7,U+2,-27.4],[44,U+5,-28],[20,U+4,-26],[-8,U+6,-20],...mc("D5")],{board:1});li("Uim","black",1,[[52.7,U+2,-40.6],[44,U+4,-40],[14,U+3,-36],[-10,U+6,-29],...mc("B5",4)],{board:1});li("Uplug","red",0,[[71.3,U+2,-27.4],[80,U+5,-26],[98,U+3,-20],[106,U+3,-8],[98,U+2.5,-4]],{more:(t)=>{z(t,xt(14,2.5,2.5,0.15),rt(3881798,0.5),91,13-U-2.5,4),z(t,xt(0.4,1,1),un,83.95,13-U-2.5,4)}});li("Uv5","red",0,[[71.3,U+2,-27.4],[84,U+4,-20],[84,U+2,14],[52,U+2,34],[0,U+3,38],[-34,U+14,34],[Xi-1,21,26],[Xi,23.5,-ds],[Xi,18,-ds]],{more:(t)=>z(t,xt(2.5,14,2.5,0.15),rt(7829388,0.5),Xi,1.5,ds)});var ES=["Umid","Uhp","Uhm","Ufb","Ups","Usb","Upg","Uip","Uim"],Td=["uset",...yn(ES)],Ed=[204,200,-42,8],Ad={cap:[80,14,-13],good:[80,14,-26]},ea={pg:Qo([48.5,U+2.4,-82.4]),sb:Qo([88.6,U+5.4,-70]),plug:Qo([83.7,U+2.5,-4])},Rd=[["Batteries",-48,13-U-22,74],["Switch",74,13-U-20,84],["5V module",62,13-U-8,20]],Cd=5.2,gc=(t)=>{Ko(ct.ucells.children[0],t,0.3),ct.upress.visible=t>2.3&&t<3.9,ct.upress.children[0].position.y=U+16+22*(1-ee(t,2.3,3.1))+22*ee(t,3.3,3.9),kg(t>3.1)},zg=()=>kg(!1),_c=104,ta=[-16,-48,48,16],Pd=["Front left","Front right","Rear left","Rear right"],Gg=(t,e)=>Qt(t,(n)=>{if(e)pc(n);for(let i of ta)for(let s of[tc(),ec()])n.add(Wo(s,_c,U,e?-i:i,0))});Gg("motL",0);Gg("motU",1);cs.motors.forEach((t,e)=>{let n=e>>1,i=e&1,s=En(t.to)[1],r=Gt(En(t.to)[0]),o=Nt(s),a=s>9?o+0.35:o-0.25;for(let l of[0,1]){let c=nc(Vo[i],_c,U,l?-ta[n]:ta[n],0);if(l)c=Qo(c);let u=l?13-U-14:U+2,d=(c[2]+o)/2;Te((l?"U":"L")+t.id,t.col,1,[c,[c[0]-8,c[1]+(l?-0.8:0.8),c[2]],[64,u,d+(c[2]-o)*0.22],[50,l?1:U+3,o+(c[2]-o)*0.16],[Ai/2+5,-3.4,o*1.04],[Ai/2-1.7,-2.9,a],[r,-2.8,o]],Pd[n]+" motor",t.to,{board:1,more:(h)=>{h.children[1].scale.set(1,0.7,0.8),Fg(h,[Ai/2-1.9,-2.5,a],1.5).scale.set(1.15,0.7,0.8)}})}});var AS=Pd.map((t,e)=>[t,_c+8,26,ta[e]]),RS=Pd.map((t,e)=>[t,_c+8,-13,ta[e]]),Ag=cs.motors.map((t)=>({...t,id:"U"+t.id})),CS=cs.motors.map((t)=>"L"+t.id),ze=U+2.9,Id=[["w1",-46,16777215],["w2",-30,16777215],["yl",-10,16757760],["yr",8,16757760],["r1",30,16722474],["r2",46,16722474]],PS=[..."ARBHG"];for(let[t,e,n]of Id){rc("c"+t,-e,ze,n);for(let i of PS)ct["c"+t+i].rotation.y=Ot}rc("cbat",62,ze,16722474);var Hg=(t)=>[-t[0],t[1],-t[2]],Vg=Object.fromEntries(Id.map((t)=>[t[0],t[1]])),fs=(t)=>Hg(ic(-Vg[t],ze)),ai=(t)=>Hg(sc(-Vg[t],ze)),Rg=ze+3.4,na=(t)=>{let[e,n]=En(t),i=Gt(e),s=Nt(n);return[[i,2,s-13],[i,6,s-3],[i,0.4,s],[i,-2.4,s],[i,-2.8,Nt(n-1)]]},xc=(t,e)=>[t,[t[0]+(e[0]-t[0])*0.2,Rg,t[2]-2],[t[0]+(e[0]-t[0])*0.8,Rg,e[2]-2],e],Wg=dn("buck",hs,"om"),Xg=[tr[0],tr[1],62.1];Te("Lws2","white",0,xc(ai("w1"),ai("w2")),"short leg, white 1","short leg, white 2");Te("Lws","white",0,[ai("w2"),[ai("w2")[0]+1.5,ze+1,-47],[-31,U+6,-38],...na("R1")],"short legs of the white lights","R1",{board:1});Te("Lwr","red",0,[fs("w1"),[-41,ze+1,-34],[-31,ze+1,-34],fs("w2")],"resistor, white 1","resistor, white 2");Te("Lw5","red",0,[fs("w2"),[-22,U+1.6,-33],[0,U+1.4,-33],[40,U+1.4,-32],[49,U+1.4,-20],[50,U+1.4,24],[47,U+3,52],Xg],"resistors of the white lights","OUT+");Te("Lg3","black",0,xc(ai("r2"),ai("r1")),"short leg, red 2","short leg, red 1");Te("Lg2","black",0,xc(ai("r1"),ai("yr")),"short leg, red 1","short leg, right yellow");Te("Lg1","black",0,xc(ai("yr"),ai("yl")),"short leg, right yellow","short leg, left yellow");Te("Llg","black",0,[ai("yl"),[-15,ze+1,-48],[-21,U+5,-41],...na("R2")],"short legs of red and yellow","R2",{board:1});Te("Lol","orange",0,[fs("yl"),[-11,U+4,-35],...na("R3")],"left yellow, resistor","R3",{board:1});Te("Lor","blue",0,[fs("yr"),[2,U+4,-35],[-10,U+7,-33],...na("R4")],"right yellow, resistor","R4",{board:1});Te("Lrr","yellow",0,[fs("r2"),[47,ze+1,-34],[35,ze+1,-34],fs("r1")],"resistor, red 2","resistor, red 1");Te("Lrs","yellow",0,[fs("r1"),[26,U+4,-34],[4,U+5,-31],[-9,U+9,-29],...na("R5")],"resistors of the red lights","R5",{board:1});Te("Lb1","red",0,[ic(62,ze),[56,ze+1,34],[48,ze+2,42],[43,ze+1,56],Xg],"battery light, resistor","OUT+");Te("Lb2","black",0,[sc(62,ze),[62,ze+1.4,50],[50,ze-0.6,48],Wg],"battery light, short leg","OUT-");var pd=["Lwr","Lw5","Lws2","Lws","Lol","Lor","Lrr","Lrs","Lg3","Lg2","Lg1","Llg","Lb1","Lb2"],Cg=[...Id.map((t)=>t[0]),"bat"].flatMap((t)=>[..."ARBH"].map((e)=>"c"+t+e)),Pg=[["2 white",-38],["2 yellow",-1],["2 red",38]].map(([t,e])=>[t,e,U+4,-92]),bd=[16777215,16777215,16722474,16722474,16757760,16757760,16722474],js=(t)=>-45+t*15;bd.forEach((t,e)=>rc("p"+e,js(e),ze,t));var Ig=2.6,Sd=()=>{ct.iron2.visible=!1},$s=(t,{t0:e=0,cap:n=[-110,U,70],also:i,also0:s,step:r=Ig,title:o}={})=>({play:{d:e+t.length*r+0.5,f:(a)=>{let l=!1;if(s?.(a),t.forEach((c,u)=>{let d=e+u*r,h=r/Ig,m=ct["w_"+c],[_,y,p]=m.children,g=Wi[c].board?p:y,M=Wi[c].board?y:p,w=_.geometry.index.count;m.visible=a>d,_.geometry.setDrawRange(0,Math.floor(w*ee(a,d+0.4*h,d+1.5*h)/60)*60),g.visible=a>d+0.4*h,M.visible=a>d+1.9*h;for(let[S,A,E]of[[g,d],[M,d+1.6*h,Wi[c].board]])if(!E&&a>A&&a<A+0.9*h)l=oc(S.position.toArray(),(a-A)/(0.9*h))||l}),!l)Sd();i?.(a)}},say:(a)=>{if(a<e)return o?[[o,...n]]:[];let l=Math.min(t.length-1,Math.floor((a-e)/r)),c=Wi[t[l]];return a>=e+t.length*r+0.3?[]:[[`${t.length>1?`${l+1} of ${t.length}: `:""}${c.from} to ${c.to}`,...n]]}}),ps=(t,e,n,i=16)=>[t,e,i,n],Vi=ps("Battery holder",-150,-36,U+8),Zo=ps("Fuse, 5A",-92,54,U),$o=ps("Blue board",-72,11,U),Js=ps("Switch",-46,72,0),ac=ps("Charging board",-76,-40,U),Ks=ps("5V module",26,72,0),Dg=(t,e)=>()=>[{p:t[0],w:t[1],q:t[2],c:t[3]},{p:e[0],w:e[1],q:e[2]}];Qt("pulse",(t)=>{for(let[e,n,i]of[[8,16758062,0.4],[3.6,16773304,1]]){let s=z(t,new _n(e,24,16),new Cr({color:n,transparent:!0,opacity:i,depthTest:!1}));s.renderOrder=9+i,s.castShadow=s.receiveShadow=!1}});var md=[["hp",0,"1. Out of the batteries, on the red wire"],["fb",0,"2. Through the 5A fuse"],["ps",0,"3. Through the blue protection board"],["Lsb",0,"4. Through the switch, to row D of your board"],["Lip",1,"5. From row D to the 5V module"],["Lop",0,"6. As 5 volts to the ESP32"]],Xr=1.9,us=3.4;Qt("cap2",(t)=>{let e=Ho();e.rotation.x=-Ot/2,e.position.set(66,U+4.2,70),t.add(e)});var Lg=(t)=>[...t,...uc,"cells",...yn([...jo,...xd])],IS=[["holder","cells"],["fuse"],["bms"],["switch"],["charge"],["buck"]],DS=[350,190,-2,-26],vc={gold:[-115.4,U+12,-46],spring:[-118,U+14,-26],mid:[-190.4,U+11,-26]},$A=[-58.1,U+5.5,56],LS=[-33.9,U+5.5,56],Qs=(t)=>wd("bms",On,t),NS=(t,e)=>(n)=>{let[i,,s,,]=t[Math.max(0,Math.min(t.length-1,Math.floor((n-e)/Nn)))];return[{p:i[0],w:26,q:"Red tip: "+i[1],c:"rd"},{p:s[0],w:26,q:"Black tip: "+s[1]}]},lc=(t,e,n={})=>({hide:1,on:[...e,"dmm"],far:1,view:[206,182,-12,-112],lab:[],zoom:NS(t,n.lead||xn),...zi(t.map((i)=>[i[0][0],i[2][0],i[4],i[5],yn(i[6]||[]),i[7],i[8]]),{plain:1,cap:[-66,U,-80],good:[-66,U,-92],...n})}),US=[vc.gold,"gold contact"],OS=[vc.spring,"spring"],FS=[vc.mid,"gold contact, other end"],Ne=Object.fromEntries(Object.keys(On).map((t)=>[t,[Qs(t),On[t][0]]]));var dc=[LS,"second tab"],Md=[wd("charge",Ys,"bat"),"BAT"],BS=[wd("charge",Ys,"gnd"),"GND"],qr="00.0 to 03.0",cc="only a 1, or above 50",Yr=[[US,"holder, end with the red wire",Ne.bp,"blue board","00.6",!0,["hp","fb"],"Holder plus to B+, through the fuse",qr],[OS,"holder, same end",Ne.bm,"blue board","00.4",!0,["hm"],"Holder minus to B-",qr],[FS,"holder, outside, at the end without wires",Ne.mid,"blue board","00.5",!0,["mid"],"White wire to BM",qr],[Ne.pp,"blue board",dc,"switch, the tab for the cable to D3","00.5",!0,["ps"],"P+ through the switch, I pressed",qr],[Ne.pp,"blue board",dc,"switch, the tab for the cable to D3","1",!1,[],"The same, O pressed","only a 1"],[Md,"charging board",Ne.pp,"blue board","00.4",!0,["cb"],"BAT to P+",qr],[BS,"charging board, beside BAT",Ne.pm,"blue board","00.4",!0,["cg"],"GND to P-",qr],[Ne.bp,"blue board",Ne.bm,"blue board","1",!1,[],"B+ and B-, not connected",cc],[Ne.mid,"blue board",Ne.bm,"blue board","1",!1,[],"BM and B-, not connected",cc],[Ne.bp,"blue board",Ne.mid,"blue board","1",!1,[],"B+ and BM, not connected",cc],[Ne.pp,"blue board",Ne.pm,"blue board","1",!1,[],"P+ and P-, not connected",cc]],Ng="3.0 to 4.2 V",gd="6.4 to 8.4 V",Jo=[[Ne.mid,"blue board",Ne.bm,"blue board","3.80",!0,[],"Battery 1: BM and B-",Ng],[Ne.bp,"blue board",Ne.mid,"blue board","3.80",!0,[],"Battery 2: B+ and BM",Ng],[Ne.bp,"blue board",Ne.bm,"blue board","7.60",!0,[],"Both together: B+ and B-",gd],[Ne.pp,"blue board",Ne.pm,"blue board","7.60",!0,[],"After the blue board: P+ and P-",gd],[dc,"switch, the tab for the cable to D3",Ne.pm,"blue board","7.60",!0,[],"After the switch, I pressed",gd],[dc,"switch, the tab for the cable to D3",Ne.pm,"blue board","0.00",!0,[],"After the switch, O pressed","close to 0"]],hc=[...uc.filter((t)=>t!="buck"),...yn(jo)],Ug=3.4,_d=(t,e)=>Math.floor((t-e)/Nn),Og=(t)=>`<b>Batteries out</b>, then test this wire again. ${t} Is the wire good? Then a battery does not touch its contacts: push it down and turn it a little.<a class="fx" href="battery/#check-alone-1">Show me: test one battery alone</a>`,kS=(t,e)=>[[t,"g","ok"],["A minus in front","r","bad","First check your tips: red on the first name, black on the second. Are they right? Then a battery is the wrong way around. Take <b>both batteries out</b> now. The flat end goes to the spring."],["Something else","r","bad",e]],qg=Object.keys(Wi).map((t)=>"w_"+t);function Yg({b10:t,grow:e}){let n={};n.all={on:[...Lg(t),"esp","drv","w_Lop","motL",...yn(CS),...Cg,...yn(pd),"pulse"],far:1,view:DS,get lab(){return innerWidth<901?[["Batteries",-160,U+20,-70],["Fuse",-100,U,54],Js,Ks,["Lights",0,U+4,-98],["Motors",112,U+30,-80]]:[Vi,Zo,$o,Js,ac,Ks,ps("Your board",16,34,0),...AS,...Pg,["Battery light",62,U+4,84]]},play:{d:us+md.length*Xr+0.4,f:(h)=>{IS.forEach((p,g)=>p.forEach((M)=>wn(ct[M],46*(1-ee(h,g*0.35,g*0.35+0.8)))));let m=Math.floor((h-us)/Xr),_=ee(h-us-m*Xr,0.1,Xr-0.15),y=md[m];if(ct.pulse.visible=!!y&&h>us,y){let p=Wi[y[0]].c.getPointAt(y[1]?1-_:_);ct.pulse.position.set(p.x,p.y+1.4,p.z)}oi(h>us+2.6*Xr)}},say:(h)=>{let m=md[Math.floor((h-us)/Xr)];return[[m&&h>us?m[2]:h<us?"All parts of your car":"This is the way of the power",-40,U,96]]}},n.holder={on:["holder","bms","w_mid","iron2"],far:1,view:[176,134,-26,-124],lab:[Vi,$o],zoom:Dg([vc.mid,34,"Gold contact"],[Qs("mid"),20,"BM"]),...$s(["mid"],{step:4,cap:[-168,U,24]})},n.fuse={on:["holder","bms","fuse","glass",...yn(["mid","hp","fb"]),"iron2"],far:1,view:[176,146,-16,-118],lab:[Vi,$o],zoom:(h)=>h<2.8?[{p:[-82,U+7,28],w:74,q:"The glass fuse goes in, then the cap"}]:[{p:[-112,U+7,28],w:26,q:"End tab"},{p:[-102,U+9,34],w:26,q:"Side tab"}],...$s(["hp","fb"],{t0:2.8,title:"5A fuse in, cap on, turn it closed",cap:[-168,U,24],also0:(h)=>TS(h,0.4)})},n.bms={on:["holder","bms","fuse",...yn(["mid","hp","fb","hm"]),"iron2"],far:1,view:[176,146,-16,-118],lab:[Vi,Zo],zoom:(h)=>[{p:[Qs("mid")[0]+6,Qs("mid")[1],Qs("mid")[2]+1],w:50,q:"B- black, BM white, B+ red"}],...$s(["hm"],{step:4,cap:[-168,U,24]})},n.switch={on:["holder","cells","bms","fuse","switch","press",...yn(["mid","hp","fb","hm","ps"]),"iron2"].filter((h)=>h!="cells"),far:1,view:[184,164,-8,-106],lab:[Vi,Zo,$o,Js],zoom:()=>[{p:[-46,U+12,56],w:44,q:"I = ON, O = OFF"}],...$s(["ps"],{step:3,cap:[-168,U,24],also:(h)=>{if(Yo(h,3.4,4.2),h>5.2)Yo(h,5.4,6.2,1);oi(h>4.2&&h<6.2)}})},n.switch.play.d=7.2;let i=n.switch.say;n.switch.say=(h)=>h<3.2?i(h):[[h<5.3?"Press I: ON":"Press O: OFF. Leave it like this",-168,U,24]],n.charge={on:["holder","bms","fuse","switch","charge",...yn(jo),"iron2"],far:1,view:[184,172,-14,-106],lab:[Vi,Zo,Js,ac],zoom:Dg([[Md[0][0]-2,Md[0][1],-56],26,"End without USB"],[[Qs("pp")[0]-2,Qs("pp")[1],-6],26,"P- and P+"]),...$s(["cb","cg"],{cap:[-168,U,24]})},n.charge.play.f=((h)=>(m)=>{oi(!1),h(m)})(n.charge.play.f);let s={before:(h)=>oi(_d(h,xn)==3)},r={to:ki,from:ls,lead:Ug,before:(h)=>{Ko(ct.cells.children[0],h,0.8),oi(_d(h,Ug)==4)}};n.testOhm={...lc([Yr[0],Yr[1],Yr[3],Yr[7]],hc,{before:(h)=>oi(_d(h,xn)==2)}),hide:0},n.testVolt={...lc([Jo[0],Jo[2],Jo[3]],[...hc,"cells"],{...r,before:(h)=>{Ko(ct.cells.children[0],h,0.8),oi(!1)}}),hide:0},n.cables={on:[...t,...uc,...yn([...jo,...xd]),"iron"],far:1,view:[262,196,-14,-74],lab:[Vi,Zo,$o,ac,ps("Switch",-46,74,0),Ks],zoom:()=>[{p:[-21.6,0,17],w:30,q:"Red in row D, black in row B",marks:[["D3",-1,Gt(3),0,Nt(4)],["B3",-1,Gt(3),0,Nt(2)],["D5",1,Gt(5),0,Nt(4)],["B5",1,Gt(5),0,Nt(2)]]}],...e(cs.power.map((h)=>({...h,id:"L"+h.id})),2.8,[-60,U,92])},n.plug={on:[...t,"buck",...yn(["Lip","Lim","Lfree"]),"iron2"],far:1,view:[130,164,34,0],lab:[Ks,["The plug",-11,U,86]],zoom:()=>[{p:[27,U+2,60],w:46,q:"Red cable on OUT+",marks:[["OUT+",0.5,...tr],["IN+",-0.5,...dn("buck",hs,"ip")]]}],...$s(["Lfree"],{step:3.6,cap:[-30,U,50]})},n.plug.play.f=((h)=>(m)=>{h(m),ct.w_Lfree.children.slice(3).forEach((_)=>{_.visible=m>2})})(n.plug.play.f),n.motor={on:["mbig","mbcap","mbred","mbblk","mbdot","mbglue","iron2"],far:1,view:[104,80,2],lab:[],say:(h)=>{let[m,_]=Wr,y=[["Tab 1, left",m[0]-13,m[1],m[2]-1],["Tab 2, right",_[0]+13,_[1],_[2]-1]],p=h<1.4?"Logo side up, black end to you":h<3?"1. Capacitor 104 on the clear strap":h<4.6?"2. Red wire in tab 1":h<6.2?"3. Black wire in tab 2":h<9.6?"4. Solder both tabs, 2 seconds each":"5. Hot glue on both tabs";return[...y,[p,0,U,32]]},play:{d:11,f:(h)=>{ct.mbcap.visible=h>1.4,wn(ct.mbcap,26*(1-ee(h,1.5,2.6))),[["mbred",3],["mbblk",4.6]].forEach(([_,y])=>{let[p,g]=ct[_].children,M=p.geometry.index.count;ct[_].visible=h>y,p.geometry.setDrawRange(0,Math.floor(M*ee(h,y,y+1.2)/72)*72),g.visible=h>y+0.1});let m=!1;if(Wr.forEach((_,y)=>{let p=6.3+y*1.6;if(ct.mbdot.children[y].visible=h>p+0.8,h>p&&h<p+1.5)m=oc(_,(h-p)/1.5)}),!m)Sd();ct.mbglue.visible=h>9.7}}},n.motors={on:[...t,"motU",...Ag.map((h)=>"w_"+h.id),"iron"],flip:1,far:1,view:[184,142,0,52],lab:RS,...e(Ag,2,[6,-4,40])},n.lamp={on:[...bd.flatMap((h,m)=>[..."ARBH"].map((_)=>"p"+m+_)),"iron2"],far:1,view:[124,70,58],lab:[["2 white",js(0.5),U,84],["2 red",js(2.5),U,84],["2 yellow",js(4.5),U,84],["Battery light",js(6),U,84]],say:(h)=>{let m=Math.floor((h-0.8)/1.3);return[[h<0.8?"7 lights, long leg on the left":m<7?`Light ${m+1}: 330 ohm on the long leg`:"Heat shrink over every bare leg",0,U,28]]},zoom:(h)=>{let m=Math.max(0,Math.min(6,Math.floor((h-0.8)/1.3)));return[{p:Xo(js(m),ze),w:24,q:"Long leg and resistor"}]},play:{d:12,f:(h)=>{let m=!1;if(bd.forEach((_,y)=>{let p=h-0.8-y*1.3,g=(w)=>ct["p"+y+w];if(g("R").visible=p>0,g("R").position.z=-24*(1-ee(p,0,0.5)),g("B").visible=p>0.9,p>0.5&&p<1.3)m=oc(Xo(js(y),ze),(p-0.5)/0.8)||m;let M=ee(h,10.1+y*0.08,11+y*0.08);g("H").visible=M>0.01,g("H").position.z=-14*(1-M)}),!m)Sd()}}},n.lamps={on:[...t,"buck",...Cg,...yn(pd),"iron2"],far:1,view:[152,218,-22,8],lab:[...Pg,["Battery light",62,U+4,84],Ks],zoom:(h)=>h<19.200000000000003?[{p:[Gt(3),6,Nt(18)-2],w:34,q:"Row R, holes 1 to 5",dir:[0,0.8,-0.6],marks:[["1",0,Gt(1),1,Nt(18)-4.5],["5",0,Gt(5),1,Nt(18)-4.5]]}]:[{p:[30,U+2,60],w:46,q:"OUT+ red, OUT- black",marks:[["OUT+",0.5,...tr],["OUT-",0.5,...Wg]]}],...$s(pd,{step:1.6,cap:[-28,U,48]})},n.full={on:[...Lg(t),"esp","drv","w_Lop","w_Lfree","press"],far:1,view:[262,196,-14,-74],lab:[Vi,Js,Ks],zoom:(h)=>h<3?[{p:[Xi+3,4,ds+3],w:52,q:"From below, on pin V5",dir:[-1,0.28,-0.75],marks:[["V5",-0.5,Xi,9,ds]]}]:[{p:[Gt(21),8,Nt(9.5)],w:60,q:"PWMA side to the ESP32"}],say:(h)=>[[h<1.6?"1. The ESP32, 3V3 in Q15":h<3?"2. The 5V plug on pin V5":h<5.6?"3. The 2 drivers":h<7.8?"4. Batteries in":"5. Press I",-20,U,84]],play:{d:9.6,f:(h)=>{ct.esp.position.y=26*(1-ee(h,0.2,1.5));let m=ee(h,1.7,2.6),_=ct.w_Lop.children;ct.w_Lfree.visible=h<1.7,ct.w_Lop.visible=h>1.7,_[3].position.y=1.5-9*(1-m),ct.drv.children.forEach((y,p)=>{let g=3.1+p*1.2;y.visible=h>g,wn(y,12.5+24*(1-ee(h,g,g+1.1)))}),ct.cells.visible=h>5.6,Ko(ct.cells.children[0],h,5.7),Yo(h,7.8,8.6),oi(h>8.6)}}};let o=[["Lsb",0,"Battery power goes to row D"],[0,"cap","Motors pull hard: this capacitor helps"],["Lip",1,"The 5V module makes 5 volts"],["Lop",0,"Now 5 volts skip the board"],[0,"cap2","No 5V row, so this one is a spare"]],a=2.6;n.one={hide:1,on:[...t,"esp","switch","buck",...yn([...xd,"Lop"]),"cap2","pulse"].filter((h)=>h!="w_Lpg"),far:1,view:[170,176,4,6],lab:[Js,Ks,["Spare",66,U,84]],zoom:(h)=>h<2*a?[{p:[Gt(10),8,Nt(3)],w:34,q:"Stays: battery row, D10 and B10"}]:h<4*a?[{p:[30,U+2,60],w:46,q:"5 volts leave here",marks:[["OUT+",0.5,...tr]]}]:[{p:[66,U+4,66],w:44,q:"Old board: it sat on the 5V row"}],say:(h)=>[[o[Math.min(4,Math.floor(h/a))].at(-1),2,U,40]],play:{d:5*a,f:(h)=>{oi(!0);let m=Math.min(4,Math.floor(h/a)),_=ee(h-m*a,0.15,a-0.5),y=o[m],p=h-m*a;for(let g of["cap","cap2"])wn(ct[g],y[1]==g&&p<1.8?Math.abs(Math.sin(p/0.6*Ot))*7:0);if(ct.pulse.visible=!!y[0],y[0]){let g=Wi[y[0]].c.getPointAt(y[1]?1-_:_);ct.pulse.position.set(g.x,g.y+1.4,g.z)}}}},n.load={on:[...uc.filter((h)=>h!="buck"),"cells",...yn(jo),"plug","chled","press"],far:1,view:[200,184,-16,-112],lab:[Vi,ac,Js],zoom:()=>[{p:[-92,U+3,-56],w:46,q:"USB-C of the charging board"}],say:(h)=>[[h<1.8?"1. Switch on O = OFF":h<4?"2. Charger in the charging board":"The red light: it charges",-168,U,24]],play:{d:5.4,f:(h)=>{Ko(ct.cells.children[0],9,0),Yo(h,0.3,1.2,1),oi(h<1.2);let m=ee(h,2,3.4),_=ct.plug.children[0];ct.plug.visible=h>1.9,_.position.set(-97-26*(1-m),U+3.2+10*(1-m),-56),ct.chled.visible=h>3.6}}};let l=["The <b>fuse</b> first: is a 5A fuse inside, and is the cap turned closed? Take the fuse out and measure it alone: 00.0 to 03.0 is good, only a 1 means it is blown. Fuse good? Then heat the red wires on both fuse tabs and on B+ again.","The black wire from the holder to <b>B-</b> has no contact. Heat both ends again.","The white wire to <b>BM</b> has no contact. Heat both ends again, only 2 seconds on the holder.","Is the switch on <b>I</b>? Then the red wire from <b>P+</b> to the first tab has no contact. Heat both ends again.","","The red wire from <b>BAT</b> to <b>P+</b> has no contact. Heat both ends again.","The black wire from <b>GND</b> to <b>P-</b> has no contact. Heat both ends again."],c=(h)=>({a:[h[0][1],h[1]],b:[h[2][1],h[3]],nm:h[7]}),u=[Og("BM and B- have the white and the black wire."),Og("B+ and BM have the red wire with the fuse, and the white wire."),"Were the first 2 places good? Then press the tips harder on B+ and B-. If one of them was wrong, fix that one first.","Are the first 3 places good? Then the blue board is <b>asleep</b>. That is normal. Plug the charger into the charging board for 10 seconds, pull it out, and measure again.","Is the switch really on <b>I</b>? Then heat the red wire from P+ to the switch again, with the <b>batteries out</b>.","Press <b>O</b> again. Still a voltage? The 2 tabs of the switch are joined, or your cable is on the wrong tab. Take the <b>batteries out</b> first."],d=[{k:"pw",all:1,at:"testOhm",n:"All wires and the fuse, no batteries",g:"Test the power parts",sc:lc(Yr,hc,s),set:"Batteries <b>out</b>, charger out, no ESP32, no drivers. Dial on <b>200 Ω</b>. Touch the 2 tips together first: about 00.4.",end:'<div class="box ok"><b>The fuse and all wires are good</b>Now go to the next step. There you put the batteries in.</div>',items:Yr.map((h,m)=>({...c(h),more:m==3?"Press <b>I</b> on the switch.":m==4?"Now press <b>O</b>. Leave it on O after this test.":"",q:m==4?[["Only a 1","g","ok"],["A number","r","bad","Is the switch really on <b>O</b>? Then its 2 tabs are joined. Look for solder or a loose strand between them."]]:m<7?Mi(l[m]):Oo(`<b>${h[0][1]}</b> and <b>${h[2][1]}</b> are joined. Do <b>not</b> put in the batteries. Look for solder or a loose strand between them on the blue board, and send me a photo.`)}))},{k:"pv",all:1,at:"testVolt",n:"The batteries, step by step",g:"Test the power parts",sc:lc(Jo,[...hc,"cells"],r),set:"Switch on <b>O</b>. Turn the dial to <b>20 DCV</b> first. Then put both batteries in, opposite ways: the flat end goes to the spring. The 2 tips must never touch each other now.",end:'<div class="box ok"><b>Your batteries, fuse and switch are good</b>Press <b>O</b> and take <b>both batteries out</b> now. Then go to the next step.</div>',items:Jo.map((h,m)=>({...c(h),more:m==4?"Press <b>I</b> on the switch.":m==5?"Now press <b>O</b>.":"",q:m==5?[["Close to 0","g","ok"],["6 volts or more","r","bad",u[5]]]:kS(m<2?"3.0 to 4.2":"6.4 to 8.4",u[m])}))}];return{S:n,LISTS:d}}var yc={},i0=[],zS=rt(328966,0.9),s0=(t,e)=>{let n=new _e;e(n,(i,s,r,o,a)=>i0.push([i,s,new P(r,o,a),t])),yc[t]=n},Ld=(t,e,n,i)=>{let s=new _e;s.position.set(n,0,i);for(let r=0;r<e;r++){let o=(r+0.5)*2.54;z(s,xt(2.44,2.5,8.5),en,o,1.25,0),z(s,xt(1.1,1.1,0.2),zS,o,1.25,4.2),z(s,xt(0.5,0.3,3.2),un,o,1.25,-5.8)}return t.add(s),s};s0("whole",(t,e)=>{let n=cd();n.position.set(78,10,-22),t.add(n),e("ESP32, 38 pins",n,0,6,-19);for(let r of[0,1]){let o=$l();if(o.position.set(-90+r*27,10,-22),t.add(o),r)e("2 motor drivers",o,-13,6,-15)}let i=Ho();i.rotation.x=-Ot/2,i.position.set(44,5,76),t.add(i),e("1 capacitor, 330uF",i,0,0,18);let s=Ld(t,40,-104,56);Ld(t,40,-104,74),e("2 socket strips, 40 holes",s,50,4,-12)});var r0=[[15,-58,52],[15,-14,52],[8,30,52],[8,-58,78],[8,-28,78],[8,2,78]],Zg=[-52,-11.36,29.28,-52,-29.14,-6.280000000000001];s0("cut",(t,e)=>r0.forEach(([n,i,s])=>e(n+" holes",Ld(t,n,i,s),n*1.27,4,9)));var GS=(t)=>"w_"+t.id,ms=(t,e=()=>!0)=>An[t].filter(e).map(GS),bc=(t)=>t.bare,Sc=(t)=>t.top;var HS=["board","ruler"],o0=[...HS,"sockEsp"],a0=[...o0,"sockDrv"],kd=[...a0,"joints"],l0=[...kd,...ms("gnd",bc),...ms("bat",bc)],c0=[...l0,...ms("v33")],h0=[...c0,...ms("gnd",Sc),...ms("bat",Sc)],qi=[...h0,"cap","capDots"],u0=[...qi,...ms("front")],d0=[...u0,...ms("rear")],sr=[...d0,"rsense","senseDots",...ms("sense")],oa=[96,84,2],er=[96,88,2],zd=[...Hr,...Yl],VS=(t,e)=>zd.findIndex((n)=>n[0]==t&&n[1]==e),f0=[[1,Jn],[Gi,Jn],[1,ri],[Gi,ri],...Ei.flatMap((t)=>Ti.flatMap((e)=>[[e,t],[e,t-7]]))].map((t)=>VS(...t)),WS=zd.map((t,e)=>e).filter((t)=>!f0.includes(t)),Nd=[...f0.map((t,e)=>[t,0.3+e*0.45,0.45]),...WS.map((t,e)=>[t,5.9+e*0.16,0.16])],ia=Nd.at(-1)[1]+0.5,XS={d:ia+0.6,f:(t)=>{let e=Nd[0],n=ii("joints");for(let r of Nd)if(n[r[0]].visible=t>r[1]+r[2]*0.5,t>=r[1]-0.05)e=r;ct.iron.visible=t<ia;let i=n[e[0]].position,s=e[2]>0.3;Xu(i.x,i.z,(1-ee(t,0,0.3))*25+(s?Math.max(0,Math.cos((t-e[1])/e[2]*Ot*2))*3:0)+ee(t,ia-0.3,ia)*25)}},sa=(t)=>t&&t.replace(/^(ESP32 )?G(\d+)$/,"$1pin $2"),qS={GND:"GND",BAT:"battery","3V3":"3.3V"},nr=(t,e=2,n=[0,-8,Nt(10)])=>({play:{d:t.length*e+0.5,f:(i)=>{let s=null;if(t.forEach((r,o)=>{let a=o*e,l=ct["w_"+r.id],[c,u,d,...h]=l.children,m=c.geometry.index.count,_="to"in r,y=r.top?0.55:0.62;l.visible=i>a,c.geometry.setDrawRange(0,Math.floor(m*ee(i,a+0.25,a+e*y)/60)*60);let p=_?[[u,0.66]]:r.top?[[u,0.58],[d,0.76]]:[[u,0.02],[d,0.64]];if(u.visible=i>a+e*p[0][1]+0.1,d.visible=_||i>a+e*p[1][1]+0.1,h.forEach((g,M)=>{g.visible=_||i>a+e*(0.7+0.25*M/Math.max(1,h.length))}),!r.top){for(let[g,M]of p)if(i>a+e*M&&i<a+e*(M+0.22))s=g.position}}),ct.iron.visible=!!s,s)Xu(s.x,s.z,0,-3)}},say:(i)=>{let s=Math.min(t.length-1,Math.floor(i/e)),r=t[s];return i>=t.length*e+0.3?[]:[[`${s+1} of ${t.length}: `+("to"in r?r.h&&r.h!=r.to?`${r.n}, in ${r.h}, then to ${r.to}`:`${r.n}, ${r.to}`:`${qS[r.net]||sa(r.net)}, hole ${r.a} to ${r.bend||r.b}`),...n]]}}),Ve=[{on:sr,flip:1,view:er,lab:[["ESP32 pins",Gt(3),-8,Nt(17)],["ESP32 pins",Gt(3),-8,Nt(7)],["Driver 1",Gt(21.4),-8,Nt(15.4)],["Driver 2",Gt(21.4),-8,Nt(6)]]},{on:["board"],loose:"whole",z:-22,view:[240,150,18],lab:[["Your black board",0,4,-31]],play:{d:2.4,f:(t)=>yc.whole.children.forEach((e,n)=>{e.userData.y??=e.position.y,wn(e,e.userData.y+(1-ee(t,n*0.2,n*0.2+0.7))*45)})}},{on:[],loose:"cut",view:[140,78,62],play:{d:3.6,f:(t)=>yc.cut.children.forEach((e,n)=>{let i=0.5+n*0.45;e.position.x=Zg[n]+(r0[n][1]-Zg[n])*ee(t,i,i+0.6)})}},{on:[...o0,"esp","tEsp"],view:[116,92,2,-8],lab:[["USB end hangs over the edge",Gt(-2.6),24,Nt(12)],["Row Q, 1 to 15",Gt(9),16,Nt(19.6)],["Row G, 1 to 15",Gt(9),8,Nt(4.6)]],play:{d:4.2,f:(t)=>{let e=23*(1-ee(t,1.9,3.7));ct.esp.position.y=e,wn(ct.sockEsp,e-11*(1-ee(t,0.4,1.5))),ct.tEsp.visible=t<3.5}}},{on:[...a0,"esp","drv","tDrv"],view:[116,92,2,-8],lab:[["Driver 1, front wheels",Gt(21),18,Nt(20)],["Driver 2, rear wheels",Gt(21),14,Nt(-0.2)]],play:{d:5.4,f:(t)=>[0,1].forEach((e)=>{let n=e*2.3,i=22*(1-ee(t,n+1.2,n+2.5));wn(ii("drv")[e],12.5+i),wn(ii("sockDrv")[e],i-11*(1-ee(t,n+0.2,n+1))),ii("tDrv")[e].visible=t<n+2.4,ii("drv")[e].visible=ii("sockDrv")[e].visible=!e||t>1.9})}},{on:[...kd,"iron"],flip:1,hot:["joints"],view:er,say:(t)=>[[t<5.8?"First: the 2 ends of every piece":t<ia?"Then only the glowing legs":zd.length+" legs done",0,-9,Nt(12)]],play:XS},null,{on:[...l0,"iron"],flip:1,view:er,...nr([...An.gnd.filter(bc),...An.bat.filter(bc)],2.8)},{on:[...c0,"iron"],flip:1,view:er,...nr(An.v33,2.2)},{on:[...h0,"iron"],view:oa,...nr([...An.gnd.filter(Sc),...An.bat.filter(Sc)],2.8,[Gt(8),14,Nt(12)])},{on:[...qi,"tCap"],view:oa,lab:[["Long leg, D10",Gt(5.6),6,Nt(5.6)],["Stripe side, B10",Gt(5.4),6,Nt(1)]],play:{d:2.6,f:(t)=>{let e=ii("cap")[0];wn(e,24*(1-ee(t,0.8,2.1))),e.rotation.y=-Ot*0.9*(1-ee(t,0.1,1.1)),ct.tCap.visible=t<2,ct.capDots.visible=t>2.3}}},null,null,{on:[...u0,"iron"],flip:1,view:er,...nr(An.front,2.4,[Gt(8),-8,Nt(9.4)])},{on:[...d0,"iron"],flip:1,view:er,...nr(An.rear,2.4,[Gt(8),-8,Nt(9.4)])},{on:[...sr,"iron"],view:oa,lab:[["33k: D1 and C1",Gt(5.2),10,Nt(5.4)],["5k: C1 and B1",Gt(5),6,Nt(0.6)]],zoom:()=>[{p:[Gt(1),5,Nt(3)],w:30,q:"33k at the back, 5k in front"}],play:{d:3.2,f:(t)=>{ct.iron.visible=!1,ii("rsense").forEach((e,n)=>{let i=n*1.4+0.2;e.visible=t>i,wn(e,26*(1-ee(t,i+0.1,i+1.2)))})}}},null,null,null,null,null,null],Gd=[Si(0.95,1,0.12),Si(-0.95,1,0.12)],Ud=([t,e])=>Math.hypot(t[0]-e[0],t[2]-e[2])<4,Hd=[146,100,5,-22],rr=(t,e,n=xn)=>Math.max(0,Math.min(e-1,Math.floor((t-n)/Nn))),ca=(t,e,{ok:n,to:i=ls,extra:s,lead:r=xn,view:o=Hd,lab:a=[],...l}={})=>{let c=t.map((d)=>[d[8]||ke(d[0]),ke(d[2])]),u=t.map((d,h)=>[...c[h],d[5]||(n?"00.4":"1"),n??!0,d[4]||[],d[6]||(n?`${d[0]} to ${d[2]}`:`${d[0]} and ${d[2]}, not connected`),d[7]]);return{on:[...e,"dmm","blob"],flip:1,far:1,view:o,lab:a,zoom:(d)=>{let h=rr(d,t.length,r),[m,_]=c[h],[y,,p]=t[h];return Ud(c[h])?[{p:m.map((g,M)=>(g+_[M])/2),w:24,q:`Red ${y}, black ${p}`,marks:Math.abs(m[0]-_[0])<1?[]:[[y,-1,...m],[p,1,..._]]}]:[{p:m,w:15,q:`Red tip: ${y}`,c:"rd"},{p:_,w:15,q:`Black tip: ${p}`}]},...zi(u,{plain:1,to:i,lead:r,sg:-1,spot:[-68,22,-12],scale:0.54,size:0.9,halo:0.6,lean:Gd,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-46,19,-10],[-46,19,-18]],before:(d)=>{let h=rr(d,t.length,r),[m,_]=c[h],y=ct.blob.children[0];ct.blob.visible=Ku()&&n===!1&&Ud([m,_]),y.position.set((m[0]+_[0])/2,-2.9,(m[2]+_[2])/2),y.rotation.y=Math.abs(m[0]-_[0])>1?Ot/2:0,s?.(d)},...l})}},p0={legs:[6,kd],lines:[11,qi],wires:[16,sr]},m0="Nothing is plugged in: no ESP32, no drivers, no cable, no batteries. Turn the board over, front to back, so 1 stays on the left. Dial on <b>200 Ω</b>. Tips together first: about 00.4.",fn=[];for(let t of rd){let[e,n]=p0[t.at];fn.push({k:t.k,n:t.n,g:t.ok?og:ag,step:e,sc:{hide:1,...ca(t.p,n,{ok:!!t.ok})},set:m0+(t.ok?"":" Wait until the number stops."),items:t.p.map(([i,s,r,o])=>({a:[i,sa(s)],b:[r,sa(o)],q:t.ok?Mi(`Press the tips harder on bare solder. Still a 1? A joint between <b>${i}</b> and <b>${r}</b> has no contact. Look at the glowing wires in the picture. Heat their joints again and add a little solder.`):Oo(Ud([ke(i),ke(r)])?`<b>${i}</b> and <b>${r}</b> are joined, but they must be apart. Look for solder or a thin loose strand between them. Clean the iron tip, add flux and pull the tip through the gap. Test again before you go on.`:`The ${sa(s)} and the ${sa(o)} are joined. Do <b>not</b> put in the batteries or the ESP32. Wait 5 seconds and read again, because the capacitor can move the number first. Still below 50? Send me a photo of this side.`)}))})}var Od=Gt(10),Fd=(Nt(4)+Nt(2))/2,$g="<b>No batteries, no power.</b> It is the wrong way round. Heat its 2 joints underneath and pull it out. Turn it around: the leg on the <b>stripe</b> side goes in <b>B10</b>, the other leg in <b>D10</b>. Did it already get battery power this way? Then take a new one.";fn.push({k:"capway",n:"The capacitor: which way round",g:"Test the capacitor",step:10,sc:{hide:1,on:[...qi,"tCap"],view:oa,lab:[],zoom:(t)=>rr(t,2)?[{p:[Od,1,Fd],w:22,q:"Stripe leg B10, other leg D10"}]:[{p:[Od,20,Fd+3],w:22,q:"The light stripe is minus"}],say:(t)=>rr(t,2)?[["Long leg, D10",Gt(5.6),6,Nt(5.6)],["Stripe side, B10",Gt(5.4),6,Nt(1)]]:[["Stripe to row B, the front edge",Gt(8),34,Nt(2)]],play:{d:xn+2*Nn+0.2,lead:xn,list:[],f:(t)=>{let e=ii("cap")[0],n=t-xn-Nn;wn(e,14*(1-ee(n,0.3,1.3))),e.rotation.y=-Ot*0.95*(1-ee(t,0.5,2.2)),ct.tCap.visible=n>0&&n<1.3,ct.capDots.visible=n>1.4}}},set:"No batteries, no USB cable. Letters up, 1 on the left. You only look, no multimeter yet.",items:[{nm:"The stripe",a:["Stripe","light, with minus signs, from top to bottom"],b:["Row B","side of the board edge, where A is"],lab:["Look for","It must be at"],ask:"Where is the stripe on your capacitor?",q:[["At row B, the board edge","g","ok"],["At row D, the ESP32 side","r","bad",$g],["I see no stripe","","bad","Look at it from all sides, it can face the drivers. The stripe is light and has minus signs. Still nothing? <b>No batteries.</b> Send me a photo."]]},{nm:"The 2 holes",a:["D10","leg without the stripe, battery +"],b:["B10","leg on the stripe side, GND"],lab:["Plus leg","Minus leg"],ask:"Are the 2 legs in D10 and B10?",q:[["Yes","g","ok"],["The other way round","r","bad",$g],["Another hole","","bad","Any hole of <b>row D, 1 to 10</b> is good for the plus leg, and any hole of <b>row B, 1 to 16</b> for the stripe leg, if it is soldered to the bare wire there. Another row? Move that leg."]]}]});var Jg=(t,e,n,i)=>(s)=>{let r=t+(e-t)*Math.min(1,Math.max(0,s-0.85)/n)**1.4;return s<0.85||r>=e?"1":(r<0?"-":"")+Math.abs(r).toFixed(i).padStart(4,"0")},je=[ke("D10"),ke("B10")];fn.push({k:"cap",n:"The capacitor: measure it",g:"Test the capacitor",step:10,sc:{hide:1,on:[...qi,"dmm","blob"],flip:1,far:1,view:Hd,lab:[],zoom:(t)=>{let e=rr(t,5),[n,i]=[[je[0],ke("D1")],[je[1],ke("B1")],je,je,[je[1],je[0]]][e],s=[["D10","D1"],["B10","B1"],["D10","B10"],["D10","B10"],["B10","D10"]][e];return[{p:n,w:15,q:`Red tip: ${s[0]}`,c:"rd"},{p:i,w:15,q:`Black tip: ${s[1]}`}]},...zi([[je[0],ke("D1"),"00.4",!0,["w_p1"],"Plus leg and battery row","00.0 to 03.0"],[je[1],ke("B1"),"00.4",!0,["w_g1"],"Stripe leg and GND row","00.0 to 03.0"],[...je,"1",!0,[],"The 2 legs, not joined","only a 1"],[...je,Jg(0.4,20,1.5,2),!0,[],"Dial on 20k: it fills up","the number climbs, then a 1",0,12],[je[1],je[0],Jg(-9,20,1.5,2),!0,[],"Tips swapped: it moves again","the number moves, then a 1",0,12]],{plain:1,sg:-1,spot:[-68,22,-12],scale:0.54,size:0.9,halo:0.6,lean:Gd,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-46,19,-10],[-46,19,-18]],before:()=>{ct.blob.visible=!1}})},set:m0,end:'<div class="box ok"><b>The capacitor is right</b>The stripe is on GND, both legs have contact, nothing is joined, and it fills up. You can go on.</div>',items:[{nm:"Plus leg to battery row",a:["D10","the end of the leg itself"],b:["D1","battery row"],q:Mi("The plus leg has no contact. Heat D10 again for 2 seconds and add a little solder, until it flows onto the leg <b>and</b> the bare wire.")},{nm:"Stripe leg to GND row",a:["B10","the end of the leg itself"],b:["B1","GND row"],q:Mi("The stripe leg has no contact. Heat B10 again for 2 seconds and add a little solder, until it flows onto the leg <b>and</b> the bare wire.")},{nm:"The 2 legs are not joined",a:["D10","plus leg"],b:["B10","stripe leg"],more:"Dial on <b>200 Ω</b>. It is right when nothing moves: here the capacitor fills up too fast to see.",q:[["Only a 1","g","ok"],["It stays at a number below 50","r","bad","<b>No batteries.</b> Battery and GND are joined. Look for solder between row B and row D, also at C10. Clean it with flux and a clean iron tip. Still the same with clean joints? The capacitor is broken: take a new one."]]},{nm:"It fills up",a:["D10","plus leg"],b:["B10","stripe leg"],more:"Turn the dial to <b>20k</b> in the Ω part. Look at the screen first, then touch both legs and hold.",ask:"What does the number do?",q:[["It climbs, then only a 1","g","ok"],["A 1 at once","","ok"],["It stops at a number and stays","r","bad","Hold it for 30 seconds. Still no 1? If the 2 resistors are not on the board yet, the capacitor leaks: take a new one."]]},{nm:"Swap the tips",a:["B10","stripe leg"],b:["D10","plus leg"],more:"Dial stays on <b>20k</b>. Now red and black change places. Look at the screen in the <b>first second</b>. Every time you swap, it must move again. This is safe for the capacitor.",ask:"Does the number move, before the 1?",q:[["Yes, it moves","g","ok"],["No, always a 1 at once","r","bad","Is the dial really on <b>20k</b>? Press both tips hard on the leg ends, and swap 2 more times. Still no movement? Were the first 2 places of this list good (00.0 to 03.0)? Then the capacitor does not work: take a new one. Were they not good? Then heat that leg again."]]}]});var Kg=(t,e,n)=>`<span style="display:block;background:var(--panel);border-top:5px solid ${e?"var(--green)":"#ff8b9b"};padding:10px"><svg viewBox="0 0 120 74" style="width:100%;display:block" aria-hidden="true"><rect y="46" width="120" height="16" fill="#23262e"/><rect x="26" y="42" width="68" height="5" fill="#d9d9e2"/><rect x="54" y="${e?8:4}" width="12" height="66" fill="#a9adb8"/>${n}</svg><span style="display:block;font-size:14px;line-height:1.35;margin-top:6px"><b style="color:${e?"var(--green)":"#ff8b9b"}">${e?"Strong":"Weak"}</b><br>${t}</span></span>`,YS=`<span style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px">${Kg("Like a small hill. It lies flat on the ring, and closes all around the leg.",1,'<path d="M26 43Q50 38 53 14H67Q70 38 94 43Z" fill="#c9ccd6"/><path d="M36 40Q52 34 55 18" stroke="#fff" stroke-width="3" fill="none"/>')}${Kg("Like a ball on the leg. It does not hold the ring, or you see a dark gap.",0,'<circle cx="60" cy="24" r="16" fill="#8e929e"/><path d="M40 41H80" stroke="#0d0821" stroke-width="4"/>')}</span>`,jg=(t)=>Mi(`The push opened the joint. Heat <b>${t}</b> for 2 seconds, add a little solder, and hold the capacitor still for 5 seconds while it cools.`);fn.push({k:"capfirm",n:"Strong joints: push it",g:"Test the capacitor",step:10,sc:{hide:1,on:qi,view:oa,lab:[["Push gently",Gt(5.2),16,Nt(3)]],zoom:()=>[{p:[Od,5,Fd+2],w:26,q:"It must not wobble"}],play:{d:xn+Nn+0.2,lead:xn,list:[],f:(t)=>{let e=ii("cap")[0],n=Math.max(0,t-0.8);e.rotation.z=Math.sin(n*5)*0.035*Math.exp(-(n%1.6*1.2))}}},set:"No batteries, no USB cable. Letters up. Push the capacitor softly with one finger, left and right. Do not pull hard: the legs are thin.",items:[{nm:"Push it gently",a:["Push","softly, with one finger"],b:["Firm","it stands still"],lab:["Do","Good"],ask:"Does it stand still?",q:[["Yes, it is firm","g","ok"],["It wobbles","r","bad","Press the capacitor down onto the board. Turn the board over and heat one leg for 2 seconds, let it cool, then the other leg. A little space under the capacitor is no problem when the 2 joints are good. A drop of <b>hot glue</b> on its side also keeps it still."]]}]});fn.push({k:"capjoin",n:"Strong joints: look and measure",g:"Test the capacitor",step:10,sc:{hide:1,on:[...qi,"dmm","blob"],flip:1,far:1,view:Hd,lab:[],zoom:(t)=>[[{p:je[0],w:13,q:"D10: like a small hill"},{p:je[1],w:13,q:"B10: like a small hill"}],[{p:je[0],w:15,q:"Red tip: D10",c:"rd"},{p:ke("D1"),w:15,q:"Black tip: D1"}],[{p:je[1],w:15,q:"Red tip: B10",c:"rd"},{p:ke("B1"),w:15,q:"Black tip: B1"}]][rr(t,3)],...zi([[[-26,0,-44],[-18,0,-50],"1",!0,["w_p1","w_g1"],"Look at D10 and B10","",1],[je[0],ke("D1"),"00.4",!0,["w_p1"],"Plus leg, after the push","00.0 to 03.0"],[je[1],ke("B1"),"00.4",!0,["w_g1"],"Stripe leg, after the push","00.0 to 03.0"]],{plain:1,sg:-1,spot:[-68,22,-12],scale:0.54,size:0.9,halo:0.6,lean:Gd,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-46,19,-10],[-46,19,-18]],before:()=>{ct.blob.visible=!1}})},set:"Nothing is plugged in. Turn the board over, front to back, so 1 stays on the left.",end:'<div class="box ok"><b>The capacitor is strong</b>It stands still, both joints hold the ring and the leg, and the numbers are still good after the push.</div>',items:[{nm:"Look at the 2 joints",more:YS,a:["D10","plus leg"],b:["B10","stripe leg"],lab:["Joint 1","Joint 2"],ask:"What do your 2 joints look like?",q:[["Both like a small hill","g","ok"],["One is a ball, or has a gap","r","bad","Put a little flux on it. Hold the iron on the <b>ring and the leg</b> together for 2 seconds, then touch it with a little solder until it flows flat. Take the iron away and do not move anything for 5 seconds."]]},{nm:"Plus leg, after the push",a:["D10","the end of the leg itself"],b:["D1","battery row"],more:"Dial on <b>200 Ω</b>. Push the capacitor once more, then measure.",q:jg("D10")},{nm:"Stripe leg, after the push",a:["B10","the end of the leg itself"],b:["B1","GND row"],q:jg("B10")}]});fn.push({k:"pol",all:1,n:"Red and black are not swapped",g:"Before the batteries",step:17,sc:{hide:1,...ca([["P-","blue board","B10","stripe leg",["w_Upg"],"00.4","P- of the blue board and the stripe leg","00.0 to 03.0",ea.pg],["Switch","tab with the cable to D3","D10","plus leg",["w_Usb"],"00.4","Switch tab and the plus leg","00.0 to 03.0",ea.sb],["P-","blue board","D10","plus leg",[],"1","P- and the plus leg, not connected","only a 1, or above 50",ea.pg]],[...sr,...Td],{view:Ed,lab:Rd.slice(1),extra:zg,...Ad})},set:"Batteries <b>out</b>, no USB cable, no ESP32, no drivers. Dial on <b>200 Ω</b>. The red tip goes to the <b>other end</b> of the cable, away from this board.",end:'<div class="box ok"><b>Plus and minus are right</b>The batteries cannot reach the capacitor the wrong way round.</div>',items:[{nm:"P- to the stripe leg",a:["P-","blue protection board"],b:["B10","stripe leg of the capacitor"],q:Mi("The black cable from P- has no contact, or it is not in row <b>B</b>. It must go in <b>B3</b>.")},{nm:"Switch to the plus leg",a:["Switch","the tab with the cable to D3"],b:["D10","plus leg of the capacitor"],q:Mi("The red cable from the switch has no contact, or it is not in row <b>D</b>. It must go in <b>D3</b>.")},{nm:"P- away from the plus leg",a:["P-","blue protection board"],b:["D10","plus leg of the capacitor"],q:Oo("<b>No batteries.</b> Black and red are swapped or joined. Black belongs in <b>B3</b>, red in <b>D3</b>. With batteries the capacitor could burst.")}]});var Zr=(t)=>(t-3.5)*2.54,Qg=(t,e)=>[t?7.62:-7.62,13.6,Zr(e)],ZS=[["VM",1,7,"VCC",1,6],["VCC",1,6,"GND",1,5],["VM",1,7,"GND",1,5],["GND",0,0,"GND",1,0],["GND",0,0,"GND",1,5]];var $S=["Driver 1","Driver 2"],t0=(t,e,n)=>t=="VM"?"corner pin, beside VCC":t=="VCC"?"between VM and GND":n==5?"beside VCC":e?"corner, beside BO1":"corner, beside PWMB",e0=$S.flatMap((t)=>ZS.map((e)=>[t,...e]));fn.push({k:"drv",n:"Each red driver alone",g:"Test the old drivers",step:1,sc:{hide:1,on:["drvSolo","dmm"],view:[96,62,2,-20],lab:[["PWMA side",-15,16,0],["VM",14,15,Zr(7)],["VCC",15,15,Zr(6)],["GND",15,15,Zr(5)],["GND",14,15,Zr(0)],["GND",-14,15,Zr(0)]],...zi(e0.map(([t,e,n,i,s,r,o])=>[Qg(n,i),Qg(r,o),e==s?"00.4":"1",e==s,[],`${t}: ${e} and ${s}`]),{plain:1,spot:[-58,-9,8],scale:0.54,size:0.6,halo:0.5,cap:[2,0,22],good:[2,0,28],rest:[[-32,-6,14],[-32,-6,24]]})},set:"The drivers were in the old board when the ESP32 broke. Take them <b>out</b> and lay one on the table. Dial on <b>200 Ω</b>. Touch the silver points on top. The names are printed underneath.",end:'<div class="box ok"><b>Both drivers are good</b>Write 1 and 2 on them, and go on.</div>',items:e0.map(([t,e,n,i,s,r,o])=>({nm:`${t}: ${e} and ${s}`+(e==s?o?", beside VCC":", 2 corners":""),a:[e,`${t}, ${t0(e,n,i)}`],b:[s,`${t}, ${t0(s,r,o)}`],q:e==s?Mi(`These GND pins must be one metal. If ${t} never shows a number here, do not use it. Tell me.`):[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",`Swap the red and the black tip and read again. Still below 50? <b>${t} is broken</b>. Do not use it: it can break the new ESP32. Buy the same red TB6612FNG with 8 pins on each side.`]]}))});var n0=(t,e)=>[Gt(wi+t),13.6,Nt(e)],JS=[["V5",0],["3V3",18]].reverse().map(([t,e])=>[n0(e,Jn),n0(18,ri),"1",!1,[],t+" and GND"]);fn.push({k:"alone",n:"The ESP32 alone, before it goes in",g:"Test the ESP32",step:12,sc:{hide:1,on:["esp","dmm"],view:[150,90,4,-30],lab:[["3V3",Gt(15.4),17,Nt(19.2)],["V5",Gt(-3.4),17,Nt(19.2)],["GND",Gt(15.4),17,Nt(4.8)]],...zi(JS,{plain:1,spot:[-84,-9,8],scale:0.54,size:0.9,cap:[6,20,-34],good:[6,20,-26],rest:[[-56,-6,14],[-56,-6,24]]})},set:"The ESP32 lies <b>alone</b> on the table, no cable. Dial on <b>200 Ω</b>. Touch the small silver points on top, beside the names.",items:[["3V3","last pin, antenna end"],["V5","first pin, USB end"]].map(([t,e])=>({a:[t,e],b:["GND","other row, antenna end"],q:[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad","Swap the red and the black tip and read again. Still below 50? This ESP32 has a <b>short inside</b>, like the old one. Do not put it in the board and do not connect USB. Tell me the number."]]}))});var Vd=(t,e,n,i)=>({hide:1,...ca(t,e,{to:ki,extra:n,...i})}),Wd=[...sr,...Td,"ucells","upress"],Xd={lead:Cd,view:Ed,lab:Rd,...Ad},ir="B8",g0=[["Close to 0","g","ok"],["1 volt or more","r","bad","Pull the cable out, or press the switch to O, <b>now</b>. Power is where it must not be. Do not put anything in. Send me a photo of the underside and tell me the number."]],Bd=[["3.2 to 3.4","g","ok"],["Something else","r","bad","Take the power off: pull the USB cable out, or press the switch to O. Take out the part that you put in last. If the ESP32 was warm, leave it out and tell me the number."]],Fn=(t,e,n,i,s,r)=>[t,e,ir,"GND row",[],n,i,s,r],_0=()=>{ct.usb.position.set(Gt(wi)-4.6,14.2,Nt(12)),ct.usb.visible=!0},KS=[Fn("H19","3.3V line","3.30","3.3V line","3.2 to 3.4 V"),Fn("D8","BAT row","0.02","BAT row","close to 0")];fn.push({k:"usb",n:"First power, with USB",g:Vl,step:12,sc:Vd(KS,[...qi,"esp","usb"],_0),set:"Only the ESP32 is in, <b>USB on the left</b> when you look from the top. No drivers, no batteries. Lay the board upside down on something that is not metal, then connect the USB cable. Dial on <b>20 DCV</b>. The black tip stays on the GND row.",items:[{a:["H19","3.3V line"],b:[ir,"GND row"],q:Bd},{a:["D8","BAT row"],b:[ir,"GND row"],q:g0}]});var x0=[["6.4 to 8.4","g","ok"],["A minus in front, like -7.6","r","bad","Press the switch to O <b>now</b> and take the batteries out. Are the 2 tips swapped? Black belongs on the GND row. If the tips are right, the red and black cables are swapped, and the capacitor got power the wrong way round: take a new capacitor, and put red in <b>D3</b>, black in <b>B3</b>."],["0","r","bad","Press the switch to O. Test the battery itself first: B+ and B- must show 6.4 to 8.4. Is that good? Then the red cable from the switch to <b>D3</b> has no contact, or the protection board is asleep: plug the charger in for 5 seconds."],["Something else","","bad","Press the switch to O and charge the batteries first. Then test again."]],jS=[["4.8 to 5.2","g","ok"],["Above 5.5","r","bad","Press the switch to O <b>now</b>. IN and OUT of the 5V module are swapped, or the red wires are mixed up. This plug must <b>not</b> go on the ESP32. Send me a photo."],["0","","bad","Press the switch to O. Check the cables of the 5V module: IN+ from <b>D5</b>, IN- from <b>B5</b>, and the plug wire on OUT+."]],$r=[Fn("D8","BAT row","7.60","BAT row","6.4 to 8.4 V"),Fn("K24","Driver 1, VM","7.60","Driver 1, VM","6.4 to 8.4 V"),Fn("L24","Driver 1, VCC","0.00","Driver 1, VCC","close to 0"),Fn("B24","Driver 2, VM","7.60","Driver 2, VM","6.4 to 8.4 V"),Fn("C24","Driver 2, VCC","0.00","Driver 2, VCC","close to 0"),Fn("Q15","ESP32 3V3","0.00","Socket hole for 3V3","close to 0"),Fn("C1","the 2 resistors","1.00","Battery check","0.80 to 1.15 V"),Fn("Plug","inside the 5V plug","5.02","The 5V plug","4.8 to 5.2 V",ea.plug)];fn.push({k:"batt",n:"Battery power, all sockets empty",g:Vl,step:20,sc:Vd($r,[...Wd,"w_Uplug"],gc,Xd),set:"ESP32 and both drivers <b>out</b>, the 5V plug hangs free and touches nothing. No USB cable. Board upside down on something that is not metal, wheels in the air. Dial on <b>20 DCV</b>. Batteries in, press <b>I</b>. Each tip touches <b>only one</b> solder point.",end:'<div class="box ok"><b>The board is safe</b>Press the switch to O and take the batteries out. Then go to the last step.</div>',items:$r.map((t)=>({a:[t[0],t[1]],b:[ir,"GND row"],q:t[0]=="C1"?[["0.80 to 1.15","g","ok"],["1.45 to 2.00","","ok"],["Above 2.5","r","bad","Press the switch to O. The 33k and the 5k are swapped, or the 5k has no contact at C1 or B1. Pin 34 must never get more than 3.3 V."],["0","","bad","The 33k has no contact at D1 or C1. Heat both again."]]:/^7/.test(t[5])?x0:/^5/.test(t[5])?jS:g0}))});var QS=[Fn("H19","3.3V line","3.30","ESP32 in: 3.3V line","3.2 to 3.4 V"),Fn("H19","3.3V line","3.30","Drivers in too: 3.3V line","3.2 to 3.4 V"),Fn("D8","BAT row","7.60","Drivers in too: BAT row","6.4 to 8.4 V")];fn.push({k:"final",n:"ESP32 first, then the drivers",g:Vl,step:21,sc:Vd(QS,[...Wd,"esp","drv","w_Uv5"],(t)=>{gc(t),ct.drv.visible=rr(t,3,Cd)>0},Xd),set:"Batteries <b>out</b>. Push in only the ESP32, USB on the left from the top. Push the <b>5V plug</b> on its first pin, V5. Then batteries in, press <b>I</b>, dial on <b>20 DCV</b>. Something hot? Press O at once.",items:[{nm:"ESP32 in",a:["H19","3.3V line"],b:[ir,"GND row"],q:Bd},{nm:"Drivers in too: 3.3V line",more:"Press <b>O</b>, batteries out. Push in both drivers, <b>PWMA side to the ESP32</b>, GND ends at the back. Batteries in, press <b>I</b>.",a:["H19","3.3V line"],b:[ir,"GND row"],q:Bd},{nm:"Drivers in too: BAT row",a:["D8","BAT row"],b:[ir,"GND row"],q:x0}]});var qd=(t,e,n)=>ca(e.map(([i,s])=>rd.find((r)=>r.k==i).p[s]),p0[t][1],{ok:n});Ve[6]=qd("legs",[["eback",4],["efront",7],["d1l",0],["d2r",6]],!1);Ve[11]=qd("lines",[["gnd",0],["gnd",3],["bat",2],["v33",7]],!0);Ve[16]=qd("wires",[["front",0],["front",1],["rear",0],["sense",0]],!0);Ve[12]={on:[...qi,"esp","usb"],view:[140,100,2,-14],lab:[["3V3 in hole Q15",Gt(15),20,Nt(19.4)]],play:{d:3,f:(t)=>{ct.esp.position.y=24*(1-ee(t,0.2,1.4)),_0(),ct.usb.position.x-=45*(1-ee(t,1.5,2.6)),ct.usb.visible=t>1.3}}};Ve[20]=ca([$r[0],$r[1],$r[2],$r[7]],[...Wd,"w_Uplug"],{to:ki,extra:gc,...Xd});var v0;{let{S:t,LISTS:e}=Yg({b10:sr,grow:nr}),n=["all","holder","fuse","bms","switch","charge","testOhm","testVolt","cables","plug","motor","motors","lamp","lamps",20,"full","load"],i=Object.fromEntries(n.map((o,a)=>[o,17+a])),s={17:i.cables,20:i[20],21:i.full};v0=t.one;let r=Ve[20];Ve.splice(17,5,...n.map((o)=>o==20?r:t[o]));for(let o of fn)o.step=s[o.step]??o.step;for(let{at:o,...a}of e)fn.push({...a,step:i[o]})}var tM=Ve.length,y0={under:Ve.length};Ve.push({hide:1,on:[...sr,"iron"],flip:1,view:er,...nr(An.sense,3.4,[Gt(12),-8,Nt(12)])});y0.one=Ve.length;Ve.push(v0);fn.sort((t,e)=>t.step-e.step);for(let t of fn)t.s=Ve.length,Ve.push(t.sc),delete t.sc;if(Ve.some((t)=>!t))throw Error("empty step");var la={};for(let[t,e]of Object.entries(An))for(let n of e)la["w_"+n.id]={gnd:"gnd",bat:"bat",v33:"v33"}[t]||"sig";for(let t of qg)la[t]="cab";var ra=new Set,Dd=new Set,aa=Xm({G:Vu,P:ct,loose:yc,tags:i0,STEPS:Ve,onPlay:(t,e)=>dispatchEvent(new CustomEvent("guide",{detail:[t,e]}))}),eM=aa.onPose;aa.onPose=(t,e)=>eM((n)=>{for(let i of Dd)ct[i].visible=n.includes(i);Dd.clear(),t(n)},()=>{if(e(),!document.body.classList.contains("ckon")){for(let n in la)if(ra.has(la[n])&&ct[n].visible)ct[n].visible=!1,Dd.add(n)}});var nM=(t,e=()=>!0)=>(An[t]||cs[t]).filter(e).map((n)=>("to"in n)?{...n}:{id:n.id,col:n.col,net:n.net,bare:n.bare,top:n.top,a:n.a,b:n.b,bend:n.bend,mm:fg(n)});window.B1=Object.assign(lg(aa),{N:tM,SCENE:y0,fault:eg,LEAD:xn,DM:Nn,CHECKS:fn,rowsOf:nM,LEGS:Hr,H:vn,SIDE:["Top: 1 on the left, A in front","Underside: 1 on the left, A at the back"],hidden:ra,job(t){ra.has(t)?ra.delete(t):ra.add(t),aa.repose()},jobs:(t)=>[...new Set(Ve[t].on.map((e)=>la[e]).filter(Boolean))],turn(t){return Ve[t].flip=Ve[t].flip?0:1,aa.home(),Ve[t].flip}});})();
